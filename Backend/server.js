
// ============================================================
// backend/server.js
// This is the ENGINE of the whole system.
// It connects the frontend, admin, and database together.
// Run it with: node server.js
// ============================================================

const express = require('express');
const session = require('express-session');
const bcrypt  = require('bcryptjs');
const crypto  = require('crypto');
const path    = require('path');
const mysql   = require('mysql2/promise');

const app  = express();
const PORT = 3000;
const MANDERA_WARDS = [
  'Arabia Ward',
  'Khalalio Ward',
  'Libehia Ward',
  'Neboi Ward',
  'Township Ward'
];

// ── Step 1: Connect to MySQL database ───────────────────────
const db = mysql.createPool({
  host:     process.env.DB_HOST || 'localhost',
  user:     process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'fgm_system',
  charset:  'utf8mb4'
});

async function getWardCounts() {
  const [rows] = await db.query(
    'SELECT Ward, COUNT(*) AS cnt FROM reports WHERE Ward IN (?) GROUP BY Ward',
    [MANDERA_WARDS]
  );
  const counts = new Map(rows.map(row => [row.Ward, Number(row.cnt)]));
  return MANDERA_WARDS.map(Ward => ({ Ward, cnt: counts.get(Ward) || 0 }));
}

const sessionSecret = process.env.SESSION_SECRET ||
  (process.env.NODE_ENV === 'production' ? '' : crypto.randomBytes(32).toString('hex'));

if (!sessionSecret) {
  throw new Error('SESSION_SECRET must be set when NODE_ENV is production.');
}

// ── Step 2: Tell the server where to find the HTML files ─────
// /frontend → serves frontend/ folder
// /admin    → serves admin/ folder
app.use('/frontend', express.static(path.join(__dirname, '..', 'frontend')));
app.use('/admin',    express.static(path.join(__dirname, '..', 'admin')));

// ── Step 3: Allow the server to read JSON and form data ──────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Step 4: Session (remembers who is logged in) ─────────────
app.use(session({
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 8 } // 8 hours
}));

// ── Home page redirect ───────────────────────────────────────
app.get('/', (req, res) => {
  res.redirect('/frontend/home.html');
});

// ── Auth guard: blocks non-admins from admin API ─────────────
function requireAdmin(req, res, next) {
  if (!req.session.adminId) {
    return res.status(401).json({ error: 'Please log in first.' });
  }
  next();
}

// ============================================================
// AUTH ROUTES
// ============================================================

// Admin login
app.post('/api/auth/admin-login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const [rows] = await db.query('SELECT * FROM admins WHERE Email = ?', [email]);
    if (!rows.length) return res.status(401).json({ error: 'Wrong email or password.' });
    const match = await bcrypt.compare(password, rows[0].Password);
    if (!match)   return res.status(401).json({ error: 'Wrong email or password.' });
    req.session.adminId   = rows[0].AdminID;
    req.session.adminName = rows[0].AdminName;
    req.session.adminRole = rows[0].Role;
    res.json({ success: true, name: rows[0].AdminName, role: rows[0].Role });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// User login
app.post('/api/auth/user-login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const [rows] = await db.query('SELECT * FROM users WHERE Username = ?', [username]);
    if (!rows.length) return res.status(401).json({ error: 'Wrong username or password.' });
    const match = await bcrypt.compare(password, rows[0].Password);
    if (!match)   return res.status(401).json({ error: 'Wrong username or password.' });
    req.session.userId   = rows[0].UserID;
    req.session.userName = rows[0].Username;
    res.json({ success: true, name: rows[0].Username });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Register new user
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, phone, password } = req.body;
    if (!username || !password || password.length < 6)
      return res.status(400).json({ error: 'Username and password (min 6 chars) are required.' });
    const [exists] = await db.query('SELECT UserID FROM users WHERE Username = ?', [username]);
    if (exists.length) return res.status(400).json({ error: 'Username already taken.' });
    const hash = await bcrypt.hash(password, 10);
    await db.query('INSERT INTO users (Username, PhoneNum, Password, JoinDate) VALUES (?,?,?,CURDATE())', [username, phone||null, hash]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Get current session info
app.get('/api/auth/me', (req, res) => {
  res.json({
    admin:    req.session.adminId ? { id: req.session.adminId, name: req.session.adminName, role: req.session.adminRole } : null,
    user:     req.session.userId  ? { id: req.session.userId,  name: req.session.userName  } : null,
    loggedIn: !!(req.session.adminId || req.session.userId)
  });
});

// Logout
app.post('/api/auth/logout', (req, res) => {
  req.session.destroy(() => res.json({ success: true }));
});

// ============================================================
// REPORTS ROUTES
// ============================================================

// Submit a report (public — no login needed)
app.post('/api/reports', async (req, res) => {
  try {
    const { incident_date, location, ward, victim_age, report_type, description, is_anonymous } = req.body;
    if (!incident_date || !location || !description || description.length < 20)
      return res.status(400).json({ error: 'Please fill all required fields.' });
    const userId = req.session.userId || null;
    const [result] = await db.query(
      'INSERT INTO reports (UserID,IncidentDate,Location,Ward,VictimAge,Description,ReportType,IsAnonymous) VALUES (?,?,?,?,?,?,?,?)',
      [userId, incident_date, location, ward||null, victim_age||null, description, report_type||'FGM Witnessed', is_anonymous ? 1 : 0]
    );
    res.json({ success: true, refCode: 'FGM-' + String(result.insertId).padStart(5, '0') });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Get all reports (admin only)
app.get('/api/reports', requireAdmin, async (req, res) => {
  try {
    const { status, type, ward } = req.query;
    let sql = 'SELECT r.*, u.Username FROM reports r LEFT JOIN users u ON r.UserID=u.UserID WHERE 1=1';
    const params = [];
    if (status) { sql += ' AND r.Status=?';     params.push(status); }
    if (type)   { sql += ' AND r.ReportType=?'; params.push(type); }
    if (ward)   { sql += ' AND r.Ward=?';       params.push(ward); }
    sql += ' ORDER BY r.CreatedAt DESC';
    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Get single report (admin only)
app.get('/api/reports/:id', requireAdmin, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT r.*, u.Username FROM reports r LEFT JOIN users u ON r.UserID=u.UserID WHERE r.ReportID=?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'Report not found.' });
    res.json(rows[0]);
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Update report status (admin only)
app.put('/api/reports/:id', requireAdmin, async (req, res) => {
  try {
    const { status, admin_notes } = req.body;
    await db.query('UPDATE reports SET Status=?, AdminNotes=?, AdminID=? WHERE ReportID=?',
      [status, admin_notes||null, req.session.adminId, req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// ============================================================
// STATS ROUTE (public dashboard)
// ============================================================
app.get('/api/stats', async (req, res) => {
  try {
    const [[counts]] = await db.query(`SELECT COUNT(*) AS total, SUM(Status='Pending') AS pending, SUM(Status='Under Review') AS under_review, SUM(Status='Resolved') AS resolved, SUM(Status='Dismissed') AS dismissed, SUM(IsAnonymous=1) AS anonymous FROM reports`);
    const byWard     = await getWardCounts();
    const [byType]   = await db.query(`SELECT ReportType, COUNT(*) cnt FROM reports GROUP BY ReportType ORDER BY cnt DESC`);
    const [monthly]  = await db.query(`SELECT DATE_FORMAT(CreatedAt,'%b %Y') mo, COUNT(*) cnt FROM reports WHERE CreatedAt >= DATE_SUB(NOW(),INTERVAL 6 MONTH) GROUP BY YEAR(CreatedAt),MONTH(CreatedAt) ORDER BY YEAR(CreatedAt),MONTH(CreatedAt)`);
    const [recent]   = await db.query(`SELECT ReportID, Ward, Location, ReportType, Status, CreatedAt FROM reports ORDER BY CreatedAt DESC LIMIT 10`);
    res.json({ counts, byWard, byType, monthly, recent });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// ============================================================
// AWARENESS ROUTES
// ============================================================

// Get published articles (public)
app.get('/api/awareness', async (req, res) => {
  try {
    const { category } = req.query;
    let sql = 'SELECT * FROM awareness_content WHERE IsPublished=1';
    const params = [];
    if (category) { sql += ' AND Category=?'; params.push(category); }
    sql += ' ORDER BY Category, ContentID ASC';
    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Get all articles including hidden (admin only)
app.get('/api/awareness/all', requireAdmin, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT a.*, ad.AdminName FROM awareness_content a LEFT JOIN admins ad ON a.AdminID=ad.AdminID ORDER BY a.ContentID DESC');
    res.json(rows);
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Add new article (admin only)
app.post('/api/awareness', requireAdmin, async (req, res) => {
  try {
    const { title, category, body } = req.body;
    if (!title || !category || !body || body.length < 30)
      return res.status(400).json({ error: 'Please fill all fields (body min 30 chars).' });
    await db.query('INSERT INTO awareness_content (Title,Category,Body,AdminID) VALUES (?,?,?,?)', [title, category, body, req.session.adminId]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Toggle article visibility (admin only)
app.put('/api/awareness/:id/toggle', requireAdmin, async (req, res) => {
  try {
    await db.query('UPDATE awareness_content SET IsPublished = 1 - IsPublished WHERE ContentID=?', [req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Delete article (admin only)
app.delete('/api/awareness/:id', requireAdmin, async (req, res) => {
  try {
    await db.query('DELETE FROM awareness_content WHERE ContentID=?', [req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// ============================================================
// USERS & OFFICERS ROUTES
// ============================================================

// Get all users (admin only)
app.get('/api/users', requireAdmin, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT u.*, COUNT(r.ReportID) report_count FROM users u LEFT JOIN reports r ON u.UserID=r.UserID GROUP BY u.UserID ORDER BY u.CreatedAt DESC');
    res.json(rows);
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Delete user (admin only)
app.delete('/api/users/:id', requireAdmin, async (req, res) => {
  try {
    await db.query('DELETE FROM users WHERE UserID=?', [req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Get all officers/admins
app.get('/api/officers', requireAdmin, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT AdminID, AdminName, Email, Role, CreatedAt FROM admins ORDER BY Role, AdminName');
    res.json(rows);
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Add new officer (admin only)
app.post('/api/officers', requireAdmin, async (req, res) => {
  try {
    if (req.session.adminRole !== 'admin') return res.status(403).json({ error: 'Only admins can add officers.' });
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || password.length < 6)
      return res.status(400).json({ error: 'Fill all fields (password min 6 chars).' });
    const [exists] = await db.query('SELECT AdminID FROM admins WHERE Email=?', [email]);
    if (exists.length) return res.status(400).json({ error: 'Email already in use.' });
    const hash = await bcrypt.hash(password, 10);
    await db.query('INSERT INTO admins (AdminName,Email,Password,Role) VALUES (?,?,?,?)', [name, email, hash, role||'officer']);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Delete officer (admin only, cannot delete self)
app.delete('/api/officers/:id', requireAdmin, async (req, res) => {
  try {
    if (req.session.adminRole !== 'admin') return res.status(403).json({ error: 'Only admins can delete officers.' });
    if (parseInt(req.params.id) === req.session.adminId)
      return res.status(400).json({ error: 'You cannot delete your own account.' });
    await db.query('DELETE FROM admins WHERE AdminID=?', [req.params.id]);
    res.json({ success: true });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// Admin dashboard summary
app.get('/api/admin/summary', requireAdmin, async (req, res) => {
  try {
    const [[counts]]  = await db.query(`SELECT COUNT(*) total, SUM(Status='Pending') pending, SUM(Status='Under Review') under_review, SUM(Status='Resolved') resolved FROM reports`);
    const [[users]]   = await db.query('SELECT COUNT(*) total FROM users');
    const [[content]] = await db.query("SELECT COUNT(*) total FROM awareness_content WHERE IsPublished=1");
    const [recent]    = await db.query('SELECT r.*, u.Username FROM reports r LEFT JOIN users u ON r.UserID=u.UserID ORDER BY r.CreatedAt DESC LIMIT 8');
    const byWard      = await getWardCounts();
    res.json({ counts, users: users.total, content: content.total, recent, byWard });
  } catch (e) { res.status(500).json({ error: 'Server error.' }); }
});

// ── Start the server ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('✅ FGM System is running!');
  console.log('');
  console.log('   Open this in your browser:');
  console.log('   👉 http://localhost:3000');
  console.log('');
  console.log('   Public site:  http://localhost:3000/frontend/home.html');
  console.log('   Admin panel:  http://localhost:3000/admin/home.html');
  console.log('');
  console.log('   Press CTRL + C to stop the server');
  console.log('');
});
