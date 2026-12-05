-- Dr. Patel Clinic Management — MySQL 8.0+
-- Empty schema only. No real or synthetic patient records are inserted.
SET NAMES utf8mb4;
SET time_zone = '+05:30';

CREATE TABLE clinics (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(190) NOT NULL,
  timezone VARCHAR(64) NOT NULL DEFAULT 'Asia/Kolkata',
  default_locale VARCHAR(5) NOT NULL DEFAULT 'en',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE branches (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  clinic_id BIGINT UNSIGNED NOT NULL,
  code VARCHAR(32) NULL,
  name VARCHAR(190) NOT NULL,
  address TEXT NULL,
  phone VARCHAR(32) NULL,
  email VARCHAR(190) NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_branch_name (clinic_id,name),
  CONSTRAINT fk_branches_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  clinic_id BIGINT UNSIGNED NOT NULL,
  default_branch_id BIGINT UNSIGNED NULL,
  full_name VARCHAR(190) NOT NULL,
  email VARCHAR(190) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('doctor','staff','admin') NOT NULL DEFAULT 'doctor',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  last_login_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_user_email (clinic_id,email),
  CONSTRAINT fk_users_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id),
  CONSTRAINT fk_users_branch FOREIGN KEY (default_branch_id) REFERENCES branches(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE api_tokens (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_token_hash (token_hash),
  KEY idx_token_expiry (expires_at),
  CONSTRAINT fk_tokens_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE patients (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  clinic_id BIGINT UNSIGNED NOT NULL,
  registration_branch_id BIGINT UNSIGNED NULL,
  patient_number VARCHAR(32) NOT NULL,
  full_name VARCHAR(190) NOT NULL,
  preferred_name VARCHAR(190) NULL,
  dob DATE NULL,
  age SMALLINT UNSIGNED NULL,
  gender VARCHAR(32) NULL,
  preferred_language VARCHAR(16) NULL,
  mobile VARCHAR(32) NOT NULL,
  alternate_mobile VARCHAR(32) NULL,
  address TEXT NULL,
  city VARCHAR(100) NULL,
  pincode VARCHAR(12) NULL,
  referrer VARCHAR(190) NULL,
  notes TEXT NULL,
  created_by BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_patient_number (clinic_id,patient_number),
  KEY idx_patient_mobile (clinic_id,mobile),
  KEY idx_patient_name (clinic_id,full_name),
  CONSTRAINT fk_patients_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id),
  CONSTRAINT fk_patients_branch FOREIGN KEY (registration_branch_id) REFERENCES branches(id),
  CONSTRAINT fk_patients_creator FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE treatments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  clinic_id BIGINT UNSIGNED NOT NULL,
  code VARCHAR(32) NULL,
  treatment_name VARCHAR(190) NOT NULL,
  category VARCHAR(80) NULL,
  description TEXT NULL,
  duration_minutes SMALLINT UNSIGNED NULL,
  current_price DECIMAL(12,2) NOT NULL DEFAULT 0,
  tax_percent DECIMAL(5,2) NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_by BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_treatment_name (clinic_id,treatment_name),
  CONSTRAINT fk_treatments_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id),
  CONSTRAINT fk_treatments_creator FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE visits (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  clinic_id BIGINT UNSIGNED NOT NULL,
  branch_id BIGINT UNSIGNED NOT NULL,
  patient_id BIGINT UNSIGNED NOT NULL,
  visit_number VARCHAR(32) NOT NULL,
  visit_date DATE NOT NULL,
  visit_type VARCHAR(50) NOT NULL DEFAULT 'Consultation',
  previous_visit_date DATE NULL,
  complaint TEXT NOT NULL,
  clinical_notes TEXT NULL,
  blood_pressure VARCHAR(32) NULL,
  pulse VARCHAR(32) NULL,
  temperature VARCHAR(32) NULL,
  weight VARCHAR(32) NULL,
  treatment_name VARCHAR(190) NULL,
  charged_amount DECIMAL(12,2) NOT NULL DEFAULT 0,
  created_by BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_visit_number (clinic_id,visit_number),
  KEY idx_visit_patient_date (patient_id,visit_date),
  KEY idx_visit_branch_date (branch_id,visit_date),
  CONSTRAINT fk_visits_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id),
  CONSTRAINT fk_visits_branch FOREIGN KEY (branch_id) REFERENCES branches(id),
  CONSTRAINT fk_visits_patient FOREIGN KEY (patient_id) REFERENCES patients(id),
  CONSTRAINT fk_visits_creator FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE prescriptions (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  clinic_id BIGINT UNSIGNED NOT NULL,
  patient_id BIGINT UNSIGNED NOT NULL,
  visit_id BIGINT UNSIGNED NOT NULL,
  prescription_date DATE NOT NULL,
  doctor_name VARCHAR(190) NOT NULL,
  assessment TEXT NULL,
  advice TEXT NULL,
  medicine VARCHAR(190) NULL,
  strength VARCHAR(80) NULL,
  dosage VARCHAR(120) NULL,
  route VARCHAR(50) NULL,
  frequency VARCHAR(120) NULL,
  duration VARCHAR(80) NULL,
  instructions TEXT NULL,
  review_date DATE NULL,
  status ENUM('Draft','Doctor approved') NOT NULL DEFAULT 'Draft',
  created_by BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_prescription_patient (patient_id,prescription_date),
  CONSTRAINT fk_prescriptions_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id),
  CONSTRAINT fk_prescriptions_patient FOREIGN KEY (patient_id) REFERENCES patients(id),
  CONSTRAINT fk_prescriptions_visit FOREIGN KEY (visit_id) REFERENCES visits(id),
  CONSTRAINT fk_prescriptions_creator FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE payments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  clinic_id BIGINT UNSIGNED NOT NULL,
  branch_id BIGINT UNSIGNED NOT NULL,
  patient_id BIGINT UNSIGNED NOT NULL,
  visit_id BIGINT UNSIGNED NULL,
  receipt_number VARCHAR(32) NOT NULL,
  transaction_date DATE NOT NULL,
  transaction_type ENUM('credit','debit') NOT NULL DEFAULT 'credit',
  amount DECIMAL(12,2) NOT NULL,
  payment_method ENUM('Cash','UPI','Debit card','Credit card','Bank transfer','Cheque') NOT NULL,
  reference_number VARCHAR(120) NULL,
  payment_status ENUM('Completed','Pending','Failed') NOT NULL DEFAULT 'Completed',
  notes TEXT NULL,
  created_by BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_receipt_number (clinic_id,receipt_number),
  KEY idx_payment_patient_date (patient_id,transaction_date),
  CONSTRAINT fk_payments_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id),
  CONSTRAINT fk_payments_branch FOREIGN KEY (branch_id) REFERENCES branches(id),
  CONSTRAINT fk_payments_patient FOREIGN KEY (patient_id) REFERENCES patients(id),
  CONSTRAINT fk_payments_visit FOREIGN KEY (visit_id) REFERENCES visits(id),
  CONSTRAINT fk_payments_creator FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE followups (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  clinic_id BIGINT UNSIGNED NOT NULL,
  branch_id BIGINT UNSIGNED NOT NULL,
  patient_id BIGINT UNSIGNED NOT NULL,
  visit_id BIGINT UNSIGNED NULL,
  followup_date DATE NOT NULL,
  followup_time TIME NULL,
  followup_type VARCHAR(80) NOT NULL DEFAULT 'Routine review',
  status ENUM('Scheduled','Confirmed','Completed','Missed','Cancelled') NOT NULL DEFAULT 'Scheduled',
  reminder_preference VARCHAR(80) NULL,
  notes TEXT NULL,
  created_by BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_followup_date (clinic_id,followup_date,status),
  CONSTRAINT fk_followups_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id),
  CONSTRAINT fk_followups_branch FOREIGN KEY (branch_id) REFERENCES branches(id),
  CONSTRAINT fk_followups_patient FOREIGN KEY (patient_id) REFERENCES patients(id),
  CONSTRAINT fk_followups_visit FOREIGN KEY (visit_id) REFERENCES visits(id),
  CONSTRAINT fk_followups_creator FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE audit_logs (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  clinic_id BIGINT UNSIGNED NOT NULL,
  user_id BIGINT UNSIGNED NULL,
  action VARCHAR(80) NOT NULL,
  entity_type VARCHAR(80) NOT NULL,
  entity_id BIGINT UNSIGNED NULL,
  ip_address VARCHAR(45) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_audit_clinic_time (clinic_id,created_at),
  CONSTRAINT fk_audit_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id),
  CONSTRAINT fk_audit_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO clinics (name,timezone,default_locale) VALUES ('Dr. Patel Clinic','Asia/Kolkata','en');
INSERT INTO branches (clinic_id,code,name) VALUES (1,'BR-001','Main Branch');
