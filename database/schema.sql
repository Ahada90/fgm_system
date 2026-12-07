-- ============================================================
-- FILE: database/schema.sql
-- FGM Awareness & Reporting System
-- HOW TO USE: mysql -u root -p < database/schema.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS fgm_system
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE fgm_system;

-- TABLE 1: Admin and Officer accounts
CREATE TABLE IF NOT EXISTS admins (
  AdminID   INT AUTO_INCREMENT PRIMARY KEY,
  AdminName VARCHAR(100) NOT NULL,
  Email     VARCHAR(100) NOT NULL UNIQUE,
  Password  VARCHAR(255) NOT NULL,            -- stored as bcrypt hash
  Role      ENUM('admin','officer') DEFAULT 'officer',
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- TABLE 2: Community user accounts (optional — reporting is always anonymous)
CREATE TABLE IF NOT EXISTS users (
  UserID    INT AUTO_INCREMENT PRIMARY KEY,
  Username  VARCHAR(50)  NOT NULL UNIQUE,
  PhoneNum  VARCHAR(15),
  Password  VARCHAR(255) NOT NULL,
  JoinDate  DATE NOT NULL,
  CreatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- TABLE 3: FGM incident reports
CREATE TABLE IF NOT EXISTS reports (
  ReportID     INT AUTO_INCREMENT PRIMARY KEY,
  UserID       INT,                           -- NULL if submitted anonymously
  IncidentDate DATE NOT NULL,
  Location     VARCHAR(255) NOT NULL,
  Ward         VARCHAR(100),
  VictimAge    VARCHAR(20),
  Description  TEXT NOT NULL,
  ReportType   ENUM('FGM Witnessed','FGM Risk','Request Help','Other') DEFAULT 'FGM Witnessed',
  Status       ENUM('Pending','Under Review','Resolved','Dismissed') DEFAULT 'Pending',
  AdminID      INT,
  AdminNotes   TEXT,
  IsAnonymous  TINYINT(1) DEFAULT 1,
  CreatedAt    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UpdatedAt    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (UserID)  REFERENCES users(UserID)  ON DELETE SET NULL,
  FOREIGN KEY (AdminID) REFERENCES admins(AdminID) ON DELETE SET NULL
) ENGINE=InnoDB;

-- TABLE 4: Educational awareness articles
CREATE TABLE IF NOT EXISTS awareness_content (
  ContentID   INT AUTO_INCREMENT PRIMARY KEY,
  Title       VARCHAR(200) NOT NULL,
  Category    ENUM('Health Risks','Legal Framework','Community Support','Statistics','FAQs') NOT NULL,
  Body        TEXT NOT NULL,
  IsPublished TINYINT(1) DEFAULT 1,
  AdminID     INT,
  CreatedAt   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (AdminID) REFERENCES admins(AdminID) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Sample awareness articles
INSERT INTO awareness_content (Title, Category, Body, AdminID) VALUES
('What is FGM?', 'Health Risks', 'Female Genital Mutilation (FGM) is any procedure that removes or injures the female genitalia for non-medical reasons. It is practiced in many communities but causes serious harm and has zero health benefits. The WHO recognizes all forms of FGM as a violation of human rights. In Mandera, the most common form is Type III (Infibulation) — the most severe type.', NULL),
('FGM is Illegal in Kenya', 'Legal Framework', 'The Prohibition of Female Genital Mutilation Act (2011) makes FGM illegal across Kenya. Key penalties: Performing FGM = up to 3 years in prison + KES 200,000 fine. Parents who consent = criminal prosecution. If the victim dies = life imprisonment. Cultural tradition or religious belief is NOT a legal defence. The law applies to everyone in Kenya.', NULL),
('How to Get Help', 'Community Support', 'If you know a girl at risk: (1) Use this system to report anonymously — no name needed. (2) Call 116 — National Helpline, free and available 24 hours every day. (3) Call 1195 — Gender Violence helpline. (4) Contact your nearest health facility or NGO. (5) Call 999 for police emergency. You will NOT be punished for reporting.', NULL),
('FGM Statistics in Mandera', 'Statistics', 'Mandera County has one of Kenya''s highest FGM prevalence rates at 95.9% among women aged 15-49 (DHS 2014). Nationally, Kenya''s rate has declined from 38% (1998) to 21% (2014) — but Mandera has seen little change. The SDG 5.3 global goal calls for elimination of FGM by 2030. Without urgent action in Mandera, this goal will not be met.', NULL),
('Common Questions About FGM', 'FAQs', 'Q: Does Islam require FGM? A: No. No major religion requires it. Islamic scholars confirm it has no religious basis. Q: Will I be punished for reporting? A: No — reporting is legally protected. You can also report completely anonymously. Q: Can FGM be treated? A: Yes. Deinfibulation surgery can relieve pain and improve health. Counselling is also available.', NULL);
