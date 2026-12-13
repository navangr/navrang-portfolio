# Dr. Dasharathbhai Patel — Patient Management System

Project workspace for the clinic patient-management product discovery and UX design.

## Product overview
A desktop-first web application with mobile-responsive layouts for a general physician. The primary user is the doctor. The interface is planned in English and Gujarati.

## Confirmed discovery decisions
- Clinic type: General Physician
- Primary user: Doctor only
- Platforms: Desktop Web + Mobile Responsive Web
- Languages: English + Gujarati
- Existing patient data: Complete Excel import
- Prescription: Digital prescription
- Patient volume: Plan for approximately 50–100 visits per day
- Existing records: Plan for migration of approximately 1,000–5,000 patient records
- Clinic operations: Multiple branches (5 or more)
- Payments: Cash, UPI, debit/credit card, bank transfer and cheque
- Treatment catalogue: Doctor and clinic staff may add treatments
- Treatment pricing: Doctor and clinic staff may update prices
- Key validated problem: Maintaining patient records and patient history consistently across branches

## Core product areas
1. Authentication and access management
2. Dashboard and daily clinic overview
3. Patient directory, search and patient profiles
4. Daily visit and consultation entry
5. Treatment catalogue and pricing
6. Digital prescriptions
7. Payments, debit/credit ledger and balances
8. Patient history and follow-up
9. Branch-aware patient records
10. Daily, weekly, monthly and yearly reports
11. Excel import, validation and migration review
12. Settings, language preferences and data backup

## UX and product principles
- Keep the doctor’s daily workflow fast, low-friction and keyboard-friendly.
- Make the patient’s identity and longitudinal history clear across branches.
- Prevent duplicate records during Excel import and patient registration.
- Keep financial transactions auditable; distinguish debit, credit and outstanding balance.
- Use clear confirmation and error states for prescriptions, payments and data imports.
- Design responsive layouts for practical use on desktop, tablet and mobile.
- Support English and Gujarati content without breaking layout or readability.

## Suggested initial navigation
- Dashboard
- Patients
- New Visit
- Treatments
- Prescriptions
- Payments
- Reports
- Branches
- Settings

## Important implementation note
This file records product discovery and UX direction only. It is not a deployed application, does not contain patient data, and does not claim production-ready clinical, security, privacy or compliance functionality. Use synthetic sample records for prototypes and demos. Do not commit real patient information, prescriptions, phone numbers, addresses, credentials or other personal health information.

## Next build milestones
1. Confirm the final patient and visit data model, including branch association and unique patient matching.
2. Define Excel import mapping, validation, duplicate handling and rollback.
3. Complete low-fidelity flows for registration, visit entry, prescription and payment.
4. Build the high-fidelity responsive prototype in English and Gujarati.
5. Implement authentication, database persistence, audit history, backup and role controls.
6. Test end-to-end workflows with synthetic data before any clinic deployment.
