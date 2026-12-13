# Database Schema — MySQL Starter

This is a logical starting schema, not a production migration. Review field lengths, retention, indexing, privacy and applicable legal requirements before deployment. Use utf8mb4 for Gujarati and other Unicode text.

```sql
CREATE TABLE clinics (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(190) NOT NULL,
  timezone VARCHAR(64) NOT NULL DEFAULT 'Asia/Kolkata',
  default_locale VARCHAR(5) NOT NULL DEFAULT 'en',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE branches (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  clinic_id BIGINT UNSIGNED NOT NULL,
  name VARCHAR(190) NOT NULL,
  address TEXT NULL,
  phone VARCHAR(32) NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_branch_name (clinic_id, name),
  CONSTRAINT fk_branch_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE users (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  clinic_id BIGINT UNSIGNED NOT NULL,
  name VARCHAR(190) NOT NULL,
  email VARCHAR(190) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_user_email (clinic_id, email),
  CONSTRAINT fk_user_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE patients (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  clinic_id BIGINT UNSIGNED NOT NULL,
  patient_number VARCHAR(64) NOT NULL,
  full_name VARCHAR(190) NOT NULL,
  date_of_birth DATE NULL,
  sex VARCHAR(30) NULL,
  mobile VARCHAR(32) NULL,
  address TEXT NULL,
  archived_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_patient_number (clinic_id, patient_number),
  KEY ix_patient_name (clinic_id, full_name),
  KEY ix_patient_mobile (clinic_id, mobile),
  CONSTRAINT fk_patient_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE treatments (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  clinic_id BIGINT UNSIGNED NOT NULL,
  name_en VARCHAR(190) NOT NULL,
  name_gu VARCHAR(190) NULL,
  default_price DECIMAL(12,2) NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY ix_treatment_clinic (clinic_id, is_active),
  CONSTRAINT fk_treatment_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE visits (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  patient_id BIGINT UNSIGNED NOT NULL,
  branch_id BIGINT UNSIGNED NOT NULL,
  visit_date DATETIME NOT NULL,
  next_follow_up_date DATE NULL,
  notes TEXT NULL,
  created_by BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY ix_visit_patient_date (patient_id, visit_date),
  KEY ix_visit_branch_date (branch_id, visit_date),
  CONSTRAINT fk_visit_patient FOREIGN KEY (patient_id) REFERENCES patients(id),
  CONSTRAINT fk_visit_branch FOREIGN KEY (branch_id) REFERENCES branches(id),
  CONSTRAINT fk_visit_user FOREIGN KEY (created_by) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE visit_treatments (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  visit_id BIGINT UNSIGNED NOT NULL,
  treatment_id BIGINT UNSIGNED NOT NULL,
  quantity DECIMAL(10,2) NOT NULL DEFAULT 1,
  unit_price_snapshot DECIMAL(12,2) NOT NULL,
  line_total DECIMAL(12,2) NOT NULL,
  CONSTRAINT fk_vt_visit FOREIGN KEY (visit_id) REFERENCES visits(id),
  CONSTRAINT fk_vt_treatment FOREIGN KEY (treatment_id) REFERENCES treatments(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE prescriptions (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  visit_id BIGINT UNSIGNED NOT NULL,
  prescription_number VARCHAR(64) NOT NULL,
  content LONGTEXT NOT NULL,
  status ENUM('draft','issued','void') NOT NULL DEFAULT 'draft',
  issued_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_prescription_number (prescription_number),
  CONSTRAINT fk_prescription_visit FOREIGN KEY (visit_id) REFERENCES visits(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE payments (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  visit_id BIGINT UNSIGNED NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  method ENUM('cash','upi','debit_card','credit_card','bank_transfer','cheque') NOT NULL,
  transaction_reference VARCHAR(120) NULL,
  direction ENUM('payment','refund','adjustment') NOT NULL DEFAULT 'payment',
  payment_date DATETIME NOT NULL,
  notes TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY ix_payment_date (payment_date),
  CONSTRAINT fk_payment_visit FOREIGN KEY (visit_id) REFERENCES visits(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE import_batches (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  clinic_id BIGINT UNSIGNED NOT NULL,
  filename VARCHAR(255) NOT NULL,
  status ENUM('uploaded','validated','importing','completed','failed','reversed') NOT NULL DEFAULT 'uploaded',
  total_rows INT UNSIGNED NOT NULL DEFAULT 0,
  accepted_rows INT UNSIGNED NOT NULL DEFAULT 0,
  rejected_rows INT UNSIGNED NOT NULL DEFAULT 0,
  started_at DATETIME NULL,
  completed_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_import_clinic FOREIGN KEY (clinic_id) REFERENCES clinics(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE audit_events (
  id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  actor_id BIGINT UNSIGNED NULL,
  entity_type VARCHAR(80) NOT NULL,
  entity_id BIGINT UNSIGNED NOT NULL,
  action VARCHAR(80) NOT NULL,
  before_snapshot JSON NULL,
  after_snapshot JSON NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY ix_audit_entity (entity_type, entity_id, created_at),
  CONSTRAINT fk_audit_user FOREIGN KEY (actor_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

## Implementation notes
- Wrap multi-table visit/payment writes in database transactions.
- Validate clinic ownership for every related record in application queries.
- Add row-level constraints/validation in PHP; do not trust browser input.
- Compute balances from visit treatment totals minus net ledger entries.
- Store historical unit price in `visit_treatments`; never recalculate old visits from current catalogue price.
- Consider a dedicated prescription_items table if structured medication rows are required.
- Add indexes based on measured query plans and data volume.
- Add migration/version tooling before production schema changes.
