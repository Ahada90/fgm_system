const bcrypt = require('bcryptjs');
const mysql  = require('mysql2/promise');

async function resetPasswords() {

  console.log('Connecting to database...');

  const newPassword = process.env.FGM_RESET_PASSWORD;
  if (!newPassword || newPassword.length < 12) {
    throw new Error('Set FGM_RESET_PASSWORD to a password with at least 12 characters.');
  }

  const db = await mysql.createConnection({
    host:     process.env.DB_HOST || 'localhost',
    user:     process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'fgm_system'
  });

  console.log('✅ Connected to database');

  const hash = await bcrypt.hash(newPassword, 10);

  console.log('✅ New password hash created');

  await db.query(
    "UPDATE admins SET Password = ? WHERE Email = 'admin@fgmsystem.ke'",
    [hash]
  );
  console.log('✅ Admin password updated');

  await db.query(
    "UPDATE admins SET Password = ? WHERE Email = 'officer@fgmsystem.ke'",
    [hash]
  );
  console.log('✅ Officer password updated');

  await db.query(
    "UPDATE users SET Password = ? WHERE Username = 'community_user'",
    [hash]
  );
  console.log('✅ Community user password updated');

  await db.end();

  console.log('Password reset completed for matching accounts.');
}

resetPasswords().catch(function(error) {
  console.log('');
  console.log('❌ ERROR:', error.message);
  console.log('');
  if (error.message.includes('Access denied')) {
    console.log('Fix: Your MySQL has a password.');
    console.log('Set DB_PASSWORD in your environment and run the script again.');
  }
  if (error.message.includes('Unknown database')) {
    console.log('Fix: Database fgm_system does not exist.');
    console.log('Go to phpMyAdmin and import database/schema.sql first');
  }
  if (error.message.includes('ECONNREFUSED')) {
    console.log('Fix: MySQL is not running.');
    console.log('Open XAMPP and click Start next to MySQL');
  }
});