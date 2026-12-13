# Dr. Patel Clinic Management System — Complete User Flow

## Product context

A bilingual (English/Gujarati), responsive desktop-web application for a General Physician operating across 5+ clinic branches. The first-release primary user is the doctor. The system replaces manual Excel-based patient records and provides a unified patient history across branches.

## 1. Application entry and authentication

1. Launch application.
2. Choose English or Gujarati.
3. Login with email and password.
4. If credentials are invalid, show an inline error and allow retry.
5. Forgot password:
   - Enter registered email.
   - Request a one-time verification code.
   - Verify OTP with expiry and attempt limits.
   - Set and confirm a new password.
   - Return to login with a success confirmation.
6. On successful authentication, create a secure server-side session.
7. If multiple branches exist, select an active branch; otherwise use the only available branch.
8. Enter dashboard.

Security note: OTP delivery, credential verification, password reset, and session handling must be implemented server-side. The current HTML preview's authentication screens are a client-side demonstration, not production authentication.

## 2. Dashboard

Display:
- Today's patient visits.
- Today's collections.
- Total outstanding balance.
- Follow-ups due.
- Recent patient visits.
- Quick actions: register patient, create visit, record payment, add follow-up.
- Active branch selector and date context.

Dashboard filters should scope branch-specific operational metrics to the selected branch. Patient master records and complete patient history remain clinic-wide.

## 3. Patient directory and registration

Patient directory:
1. Search by patient number, name, or mobile number.
2. Filter and sort patient list.
3. Open a patient profile or start registration.

New patient:
1. Enter patient name, mobile number, address and required demographic details.
2. Validate required fields and mobile format.
3. Check likely duplicates using mobile number, name and other configured matching fields.
4. If a match is found, let the doctor open the existing profile instead of creating a duplicate.
5. If no match exists, create a clinic-level patient record and assign a unique patient number.
6. Save and open the patient profile.

Patient profile:
- Patient identity and contact information.
- Unified chronological visit history across all branches.
- Treatments and consultation notes.
- Prescriptions.
- Invoices, payments and outstanding balance.
- Follow-up dates and status.
- Filters by branch, date range and record type.

## 4. Daily visit and consultation

1. Start from dashboard quick action or patient profile.
2. Find and select an existing patient, or register a new patient.
3. Confirm patient identity.
4. Confirm visit date and active clinic branch.
5. Enter consultation details, symptoms and clinical notes.
6. Select one or more treatments from the treatment catalogue.
7. Capture quantity, price, discount/adjustment if permitted, and line total.
8. Preserve the applied price as a visit-level historical snapshot.
9. Review consultation and charges.
10. Save visit as draft or finalize according to the workflow policy.
11. Continue to prescription and billing.

A visit belongs to a specific branch; the patient master record does not. A patient's previous visits from every branch must remain visible.

## 5. Treatment catalogue

1. Open treatment catalogue.
2. Search existing treatment.
3. Select treatment for a visit.
4. If treatment is missing, add a new treatment with name, description, category and current price.
5. Edit treatment details or current price when authorized.
6. Record price changes in an audit history.
7. Never retroactively change prices on previously saved visits.

Discovery notes mention doctor and staff may manage treatments, but the first-release user model is doctor-only. Additional staff permissions can be introduced later.

## 6. Digital prescription

1. Open prescription from the active visit.
2. Enter medicine name, strength, dosage, route, frequency, duration and instructions as applicable.
3. Add clinical advice and follow-up instructions.
4. Review all prescription details.
5. Doctor explicitly approves and saves the prescription.
6. Generate a printable/downloadable prescription with clinic and doctor details.
7. Store the prescription against the visit and patient history.

Prescription content is authored and approved by the doctor. The product must not autonomously diagnose or prescribe medication.

## 7. Billing, payment and receipt

1. Pull consultation and treatment charges from the visit.
2. Calculate subtotal, permitted discounts/adjustments and total payable.
3. Show prior outstanding balance separately from current visit charges.
4. Enter amount received.
5. Select payment method: cash, UPI, debit/credit card, bank transfer or cheque.
6. Capture transaction reference/details when relevant.
7. Calculate remaining balance automatically.
8. Save payment as a ledger transaction.
9. Generate receipt and show payment status: paid, partially paid or unpaid.
10. Allow later additional payments without overwriting previous transactions.

Financial rule: patient balance is derived from invoices/charges and ledger transactions, not manually overwritten. Corrections should use auditable reversal/adjustment entries.

## 8. Follow-up management

1. Set next visit date during consultation or from patient profile.
2. Add follow-up reason and notes.
3. Save follow-up linked to patient and visit.
4. Dashboard shows due and overdue follow-ups.
5. Open follow-up to review patient history.
6. Complete, reschedule or cancel with an audit trail.

## 9. Multi-branch operations

1. Doctor selects active branch.
2. New visit and branch-level collection are assigned to that branch.
3. Patient records remain shared across all branches.
4. Patient history can be viewed across branches.
5. Reports can be filtered by one branch or all branches.
6. Branch changes must not create duplicate patient profiles.
7. Branch-specific configuration (address, contact details, receipt header) is used for visit documents.

## 10. Reports

Provide date filters and branch filters for:
- Daily, weekly, monthly and yearly patient visits.
- Collections by payment method.
- Outstanding balances and payment history.
- Treatment utilization and revenue.
- Follow-ups due/completed/overdue.
- Branch-wise performance.

Allow authorized export to CSV/Excel/PDF as appropriate. Report totals must reconcile with visit charges and payment ledger entries.

## 11. Excel data migration

1. Open migration wizard.
2. Upload supported Excel/CSV file.
3. Select worksheet and header row.
4. Map source columns to application fields.
5. Validate formats and required fields.
6. Identify duplicate candidates against existing patient records.
7. Show row-level errors and warnings.
8. Let the doctor review duplicate matches and choose merge/skip/create where appropriate.
9. Preview final import.
10. Require explicit confirmation.
11. Import in a controlled transaction/batch with an import identifier.
12. Show imported, skipped, duplicate and failed counts; provide an error report.
13. Preserve source data and an audit record of the migration.

Never silently overwrite existing patient data. Test migration using synthetic data before importing live clinic records.

## 12. Settings and data management

- Doctor profile and clinic details.
- Branch setup and branch-specific contact information.
- Language preference (English/Gujarati).
- Treatment catalogue and price history.
- User/session security settings.
- Data export and backup status.
- Audit log and import history.

## 13. Logout and session expiry

1. Doctor selects logout.
2. Server invalidates session.
3. Clear sensitive client-side session state.
4. Return to login.
5. Expired sessions redirect to login and preserve no sensitive page content.

## Primary navigation

- Dashboard
- Patients
- Visits
- Prescriptions
- Payments
- Follow-ups
- Treatments
- Branches
- Reports
- Excel Import
- Settings

## Critical product rules

1. Patient master records are clinic-wide; visits are branch-specific.
2. Every visit retains a snapshot of the treatment price applied at that time.
3. Balance is calculated from charges and ledger transactions.
4. All branches share one patient history.
5. Duplicate detection must happen before creating a new patient.
6. Prescription is approved by the doctor.
7. Financial and clinical record corrections must be auditable.
8. All sample data must be synthetic; never use real patient information in demos.
9. The current deployed HTML prototype is client-side only. Forms and authentication must not be represented as production persistence/security until PHP/MySQL APIs and server-side controls are implemented.

## Recommended implementation sequence

1. Database schema and PHP/MySQL API foundation.
2. Server-side authentication, sessions and branch context.
3. Patient master, duplicate detection and patient directory.
4. Visits, treatment catalogue and price snapshots.
5. Prescriptions and printable documents.
6. Invoices, payment ledger, receipts and balances.
7. Follow-ups and unified cross-branch history.
8. Reports and exports.
9. Excel migration wizard and reconciliation.
10. Audit logs, backup/restore, security testing, bilingual QA and responsive QA.
