-- ============================================================
--  CPNS Master 2026 — Database Setup
--  Jalankan file ini di phpMyAdmin atau MySQL CLI XAMPP
-- ============================================================

CREATE DATABASE IF NOT EXISTS cpns_master
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE cpns_master;

CREATE TABLE IF NOT EXISTS users (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(150)  NOT NULL,
  email      VARCHAR(255)  NOT NULL UNIQUE,
  phone      VARCHAR(20)   NOT NULL,
  provinsi   VARCHAR(100)  NOT NULL,
  instansi   VARCHAR(100)  DEFAULT '',
  password   VARCHAR(255)  NOT NULL,
  status     ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  role       ENUM('user','admin')                  NOT NULL DEFAULT 'user',
  join_date  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Migrasi: tambah kolom jika tabel sudah ada
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS status ENUM('pending','approved','rejected') NOT NULL DEFAULT 'pending' AFTER password;
ALTER TABLE users
  ADD COLUMN IF NOT EXISTS role ENUM('user','admin') NOT NULL DEFAULT 'user' AFTER status;

-- Akun demo admin (password: admin123) — langsung approved, role admin
INSERT IGNORE INTO users (id, name, email, phone, provinsi, instansi, password, status, role, join_date)
VALUES (1, 'Admin CPNS', 'admin@cpns.id', '08123456789', 'DKI Jakarta', 'BKN',
        'admin123', 'approved', 'admin', '2026-01-01 00:00:00');

-- Pastikan admin@cpns.id selalu role admin & approved
UPDATE users SET role='admin', status='approved' WHERE email='admin@cpns.id';
