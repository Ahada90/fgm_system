# 🌿 FGM Awareness & Reporting System

## Bilingual: English + Somali (Af Soomaali)

### Mandera East Sub-County, Kenya

---

## 📂 Folder Structure

```
fgm_system/
│
├── 📁 database/              ← DATABASE FILES ONLY
│   └── schema.sql            Import this into MySQL to set up the DB
│
├── 📁 frontend/              ← HTML + CSS + JS (public pages)
│   ├── home.html            Home page
│   ├── learn.html            Learn About FGM (education)
│   ├── report.html           Anonymous report form
│   ├── awareness.html        Awareness articles
│   ├── dashboard.html        Public statistics dashboard
│   ├── login.html            Login + Register
│   ├── css/
│   │   └── style.css         ← ALL frontend styles (separate file)
│   ├── images/                ← Campaign posters and local illustrations
│   │   ├── community-care.svg ← Homepage community-support illustration
│   │   ├── community-action.png
│   │   ├── campaign-no-fgm.png
│   │   ├── community-support.png
│   │   └── ...                ← Awareness campaign images
│   └── js/
│       └── lang.js           ← Language translations (English + Somali)
│
└── 📁 admin/                 ← ADMIN PANEL (HTML + CSS)
    ├── home.html            Admin dashboard
    ├── reports.html          Manage reports
    ├── awareness.html        Manage awareness articles
    ├── users.html            Manage community users
    ├── officers.html         Manage admin/officer accounts
    └── css/
        └── admin.css         ← Admin-specific styles

NOTE: Each HTML file contains its own JavaScript (embedded in the file).
      CSS is always in a SEPARATE file as requested.
      lang.js is the only shared JS file (loaded where needed).
```

---

## 🌐 Bilingual Feature

The system supports **English (default)** and **Somali (Af Soomaali)**.

### How it works:

1. Every HTML element that needs translation has a `data-i18n="key"` attribute
2. All translations are stored in `frontend/js/lang.js`
3. When user clicks the 🌿 language button in the navbar, the language switches
4. The choice is saved in the browser (localStorage) and persists between pages

### To switch language:

- Click **"Somali"** button in the navbar → switches to Somali
- Click **"English"** → switches back to English

### To add more translations:

Open `frontend/js/lang.js` and add your key to both the `en` and `so` objects.

---

## 🚀 Setup Instructions

### Step 1: Import the Database

Use phpMyAdmin to import `database/schema.sql`. It creates the database tables and sample awareness articles. It does not create login accounts or seed incident reports.

### Step 2: Set Up the Backend (Node.js)

Install and run the existing backend from the `Backend/` folder:

```bash
cd Backend
npm install
```

In PowerShell, configure your local MySQL connection and a temporary development session key, then start the server:

```powershell
$env:DB_HOST = "localhost"
$env:DB_USER = "root"
$env:DB_PASSWORD = ""
$env:DB_NAME = "fgm_system"
$env:SESSION_SECRET = node -e "process.stdout.write(require('crypto').randomBytes(32).toString('hex'))"
node server.js
```

If your MySQL account has a password, set `DB_PASSWORD` to it. Do not commit credentials or session keys.

### Step 3: Open in Browser

```
Public site:  http://localhost:3000/frontend/home.html
Admin panel:  http://localhost:3000/admin/home.html
```

There are no default login accounts or sample incident reports. Do not use real case information in a demo or public repository.

## 🌐 Public Hosting

GitHub Pages can host static HTML, CSS, JavaScript, and images; it cannot run this Node.js backend or MySQL database. Login, reporting, and database-powered pages will not work on Pages unless a separately hosted backend is configured.

This project concerns highly sensitive reports. Do not collect real reports or publish real case data through a demo deployment. A production service requires a separately hosted, secured backend and a privacy/security review.

To publish the static preview, push the project to the `main` branch, then open the repository's **Settings → Pages** and set the source to **GitHub Actions**. The workflow deploys only the `frontend/` folder. When the workflow completes, the site URL is `https://ahada90.github.io/fgm_system/`.

Vercel can host the same frontend. Import `Ahada90/fgm_system` from GitHub, set **Framework Preset** to **Other**, **Root Directory** to `frontend`, leave the build command empty, and use `.` as the output directory. Vercel also hosts only static files in this setup; the public preview disables report and login forms on GitHub Pages and Vercel.

---

## 📄 Page Summary

| File                      | Description                                            |
| ------------------------- | ------------------------------------------------------ |
| `frontend/home.html`      | Home page with live stats and article preview          |
| `frontend/learn.html`     | Full FGM education guide (10 sections, both languages) |
| `frontend/report.html`    | Anonymous report submission form                       |
| `frontend/awareness.html` | Filterable awareness article library                   |
| `frontend/dashboard.html` | Charts + ward bars + recent reports table              |
| `frontend/login.html`     | Admin + User login and registration                    |
| `admin/home.html`         | Admin dashboard with summaries                         |
| `admin/reports.html`      | View, filter, and update all reports                   |
| `admin/awareness.html`    | Add, hide, or delete awareness articles                |
| `admin/users.html`        | View and delete community users                        |
| `admin/officers.html`     | Add and delete admin/officer accounts                  |

---

## 🗣️ Language Keys Reference

To add a translation, open `frontend/js/lang.js`.
Add the key in both `en:` and `so:` sections.

Example:

```javascript
en: {
  my_new_key: "Hello";
}
so: {
  my_new_key: "Salaan";
}
```

In HTML:

```html
<p data-i18n="my_new_key">Hello</p>
```

---

_Ahada Mohamud Abdi · DIT-5008-1/2024 · KeMU TVET Institute_
