# Product Requirements — Dr. Patel Patient Management System

## 1. Product vision
A bilingual, branch-aware patient and clinic workflow application that replaces spreadsheet-based record keeping for a general physician. The core differentiator is a reliable longitudinal patient record that remains consistent across all clinic branches.

## 2. Users and operating assumptions
- Primary role: Doctor (single-user operation in the initial release).
- Clinic staff may participate in treatment catalogue maintenance and price updates only where the clinic's final access policy explicitly permits it. The current latest discovery answer says the software user is the doctor; therefore staff login is not assumed in MVP.
- Platforms: desktop-first web, responsive on tablet and mobile.
- Languages: English and Gujarati.
- Scale target: 50–100 visits/day, 1,000–5,000 migrated patient records, 5+ branches.
- Payment methods: cash, UPI, debit/credit card, bank transfer, cheque.
- Existing records: full Excel import.
- Prescriptions: digital.

## 3. MVP modules
1. Authentication and session management.
2. Dashboard with today's visits, collections, outstanding balances and branch filters.
3. Patient directory with search, filters, create/edit and duplicate detection.
4. Patient profile with demographics, contact/address, branch visits, treatment, prescriptions, payments and follow-up.
5. New visit workflow: select patient, branch, date, symptoms/notes (optional), treatment(s), amount and follow-up date.
6. Treatment catalogue: create/edit treatment, default price, active/inactive status and price history.
7. Digital prescription editor and printable prescription view.
8. Payment ledger: charge, payment, debit/credit adjustment, method, reference and balance.
9. Branch management: branch identity, address/contact, active state and report filters.
10. Reports: daily/weekly/monthly/yearly visits, treatment, collections, outstanding balances and branch comparisons.
11. Excel import wizard: upload, map columns, preview, validate, identify duplicates, confirm import and provide results/error report.
12. Settings: language, clinic profile, data export and backup controls.

## 4. Key workflows
### A. Patient registration
Search existing patients first using patient number, name and mobile number. Present likely matches before allowing creation. Generate a stable internal patient ID; patient number may be imported or assigned according to the clinic's chosen convention.

### B. Daily visit
Choose branch → find/create patient → record visit date → add treatments → calculate total → record payment or balance → create prescription → schedule follow-up → save and show confirmation. The workflow must allow saving a visit without a payment where clinically/operationally appropriate.

### C. Patient history across branches
One patient identity links all visits across branches. Each visit retains its branch attribution. Show chronological history with filters and a clear branch label. Do not create a new patient record simply because the patient visits another branch.

### D. Excel migration
Upload file → inspect sheet/headers → map fields → validate required values and formats → show duplicate candidates → preview accepted/rejected rows → explicit confirmation → import → summary and downloadable error list. Never overwrite existing patient records silently. Keep import batch metadata for traceability and rollback planning.

### E. Digital prescription
Select patient and visit → enter clinician-provided instructions → preview → print/download. Prescription content must be authored and approved by the doctor. The application must not generate diagnosis or medication advice autonomously.

## 5. Suggested information architecture
- Dashboard
- Patients
- New Visit
- Treatments
- Prescriptions
- Payments
- Reports
- Branches
- Settings

## 6. Core data entities
- Clinic: id, name, locale, timezone, contact details.
- Branch: id, clinic_id, name, address, phone, active.
- User: id, clinic_id, display_name, login identifier, password hash, status.
- Patient: id, clinic_id, patient_number, full_name, date_of_birth (optional), sex (optional), mobile (optional), address (optional), created_at, updated_at.
- Visit: id, patient_id, branch_id, visit_date, previous_visit_date (derived/display), next_follow_up_date, notes, created_by, created_at.
- Treatment: id, clinic_id, name_en, name_gu, default_price, active, created_at, updated_at.
- VisitTreatment: id, visit_id, treatment_id, quantity, unit_price_snapshot, line_total.
- Prescription: id, visit_id, prescription_number, content, issued_at, status.
- Payment: id, visit_id, amount, method, transaction_reference, payment_date, direction (payment/refund/adjustment), notes.
- ImportBatch: id, clinic_id, filename, imported_by, started_at, completed_at, status, row_counts, error_report_location.
- AuditEvent: id, actor_id, entity_type, entity_id, action, before_snapshot, after_snapshot, timestamp.

## 7. Business rules
- Every patient belongs to a clinic, not an individual branch; visits belong to a branch.
- Patient history is unified across all branches in the clinic.
- Patient matching uses a combination of patient number, name and mobile; mobile alone is not a guaranteed unique identifier.
- Visit treatment price is stored as a snapshot so later catalogue price changes do not rewrite historical bills.
- Payment totals and balances are calculated from ledger entries, not manually overwritten.
- Changes to payments, prescriptions and imported records should be auditable.
- Soft-delete/archive where possible; avoid destructive deletion of clinical or financial history.
- Date/time stored consistently and displayed in clinic timezone.
- Gujarati and English strings must be externalized for localization.

## 8. Non-functional requirements
- Responsive layouts; accessible keyboard operation and visible focus.
- Input validation on client and server.
- Passwords hashed using a modern password-hashing function; secure sessions and CSRF protection.
- Enforce authorization on the server for every protected operation.
- Use HTTPS in deployment; encrypted backups and controlled retention.
- Audit critical create/update/import/payment/prescription actions.
- Database backups and restore procedure must be tested.
- Avoid logging patient health or personal information unnecessarily.
- Never use real patient information in sample data, demos, screenshots, issue reports or public commits.

## 9. MVP acceptance criteria
- Doctor can create, find and edit a patient without accidental duplicates.
- Doctor can record a visit at any configured branch and see it in the same patient's unified history.
- Visit line items preserve the price applied on the visit date.
- Payments support all specified methods and correctly calculate balance.
- Doctor can create and print a digital prescription from a visit.
- Reports filter by date range and branch.
- Excel import provides mapping, validation, duplicate review, preview and a completion report.
- English/Gujarati switching works across all primary screens.
- Application works at desktop and mobile breakpoints.
- Authentication, access control, audit trail, backup and restore are tested before real clinic use.

## 10. Out of scope for initial MVP
- Direct integration with hospital information systems.
- Autonomous diagnosis, treatment recommendations or medication selection.
- Patient-facing portal or appointment marketplace.
- Insurance claims and complex billing integrations.
- Multi-tenant SaaS billing until the clinic workflow is validated.

## 11. Open decisions for clinic sign-off
- Exact patient number format and whether it is globally unique across branches.
- Which branch is the default for a new visit.
- Required patient fields and consent/privacy notice text.
- Prescription layout, clinic branding and required signature/seal.
- Tax/discount rules, refunds and partial payments.
- Excel source formats, actual header mapping and date formats.
- Hosting provider, backup retention, data residency and recovery objectives.
- Whether staff accounts are required later and their permission matrix.

## 12. Safety and privacy
This repository must contain only synthetic data and implementation documentation. The system handles sensitive health and identity information. A qualified implementation team must perform privacy, security, legal and applicable regulatory review before real patient deployment.