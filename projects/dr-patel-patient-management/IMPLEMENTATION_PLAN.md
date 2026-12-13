# Implementation Plan

## Delivery phases

### Phase 0 — Confirm foundations
- Confirm PHP version, MySQL version, hosting, backup provider and deployment environment.
- Confirm patient-number convention, branch rules, prescription template and import Excel samples.
- Create separate development/staging/production environments.
- Establish access control and secret-management approach.

### Phase 1 — Foundation
- PHP application structure with routing, configuration outside web root and environment variables.
- MySQL connection using PDO prepared statements.
- Authentication, session regeneration, secure cookies, CSRF tokens and rate limiting.
- Clinic and branch setup.
- Audit logging for critical actions.

### Phase 2 — Patient records
- Patient create/edit/search/list.
- Search-first duplicate prevention.
- Unified patient identity across branches.
- Patient profile and chronological visit history.
- Archive rather than destructive delete.

### Phase 3 — Visits and treatments
- New visit workflow.
- Treatment catalogue and price management.
- Price snapshot on each visit line.
- Follow-up date and branch association.
- Keyboard-friendly quick-entry UX.

### Phase 4 — Prescriptions and payments
- Doctor-authored prescription editor and print layout.
- Payment ledger for all listed methods.
- Partial payments, refunds and adjustments as signed-off business rules.
- Receipt view and outstanding-balance reporting.

### Phase 5 — Reports and import
- Date/branch filters and summary reports.
- Excel/CSV upload in a quarantine area outside public web root.
- Column mapping, format validation and duplicate review.
- Import preview, explicit confirmation, transaction-safe batches and error export.
- Reconciliation against source workbook totals.

### Phase 6 — Localization and responsive QA
- English/Gujarati translation catalogue.
- Desktop, tablet and mobile layouts.
- Keyboard-only navigation, focus visibility, contrast and screen-reader checks.
- Verify Gujarati font rendering and PDF/print output.

### Phase 7 — Security and deployment readiness
- Threat modelling and code review.
- Authorization tests for every endpoint.
- Input validation, output encoding, CSRF and SQL injection tests.
- Encryption in transit and encrypted backups.
- Backup restore drill and disaster-recovery runbook.
- Dependency updates and vulnerability scanning.
- Legal/privacy review before real patient data is imported.

## Definition of done
A feature is not complete until its primary, validation, failure and permission states are tested. A release is not production-ready until restore, access control, audit, privacy, and deployment checks pass.

## Release gate
No real patient data until the doctor approves workflows, a controlled migration rehearsal is reconciled, and a qualified reviewer signs off security/privacy readiness.
