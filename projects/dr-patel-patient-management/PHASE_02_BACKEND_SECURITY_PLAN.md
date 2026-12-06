# Phase 02 — Backend, Database and Security Implementation

**Status:** Planning baseline — not production-ready  
**Data policy:** Synthetic data only until the release gate in this document is passed.

## 1. Architecture baseline

The approved project documents specify **PHP + MySQL**. Preserve that stack rather than silently converting the application to Node.js/PostgreSQL.

- Backend: PHP application using PDO and prepared statements.
- Database: MySQL with InnoDB and `utf8mb4` (Gujarati support).
- Frontend: retain the existing responsive web prototype; connect it to authenticated server endpoints only after the API contract is reviewed.
- Hosting: **not yet selected**. The existing Vercel project currently serves a static frontend and has no working API. Select PHP-compatible hosting before deployment. Do not assume the static Vercel deployment can execute PHP.
- Environments: isolated development, staging and production; no production credentials in Git.
- Initial user model: doctor-only login. Staff accounts remain disabled unless the doctor explicitly approves a role/permission matrix.

## 2. Backend implementation sequence

1. Confirm PHP/MySQL versions, hosting, database region, backup provider, domain and recovery objectives.
2. Establish environment-based configuration outside the public web root; create separate environment secrets.
3. Implement PDO database access, schema migrations and clinic/branch ownership constraints.
4. Implement authentication, secure sessions, CSRF protection, login throttling and logout/session revocation.
5. Implement patient and branch services, with server-side authorization on every request.
6. Implement visit, treatment, prescription and payment services with transaction boundaries and audit events.
7. Implement reports and synthetic-data seed fixtures.
8. Implement Excel import as a quarantined, staged workflow with mapping, validation, duplicate review, explicit confirmation and rollback/reconciliation.
9. Add English/Gujarati localization and responsive integration.
10. Complete security, privacy, backup-restore and workflow testing in staging.

## 3. Security baseline

- HTTPS only; secure, HttpOnly and SameSite session cookies.
- Passwords hashed with PHP `password_hash()` using a current supported algorithm; verify with `password_verify()`.
- Regenerate session IDs after authentication and privilege changes; enforce idle and absolute session expiry.
- CSRF tokens for state-changing browser requests.
- Parameterized PDO queries; never concatenate untrusted values into SQL.
- Context-aware output encoding; strict input validation and allowlists.
- Login throttling, generic authentication errors and monitoring for repeated failures.
- Server-side authorization and clinic/branch scoping on every patient, visit, prescription, payment, report and import request.
- Least-privilege database account; secrets outside the repository and public web root.
- Audit log critical reads/changes where appropriate, and all create/update/archive/import/payment/prescription actions; avoid recording unnecessary health details in logs.
- Upload quarantine outside public web root; file type/size validation, safe parsing and malware scanning where supported.
- Encrypted backups, restricted backup access, retention policy and a documented restore drill.
- Dependency and runtime patching; security headers and rate limits.
- No real patient data in development, test fixtures, screenshots, logs, public repository or portfolio assets.

## 4. API capability groups

The final route names and payload schemas must be versioned and reviewed before frontend integration.

- `/auth`: login, logout, current session, password change.
- `/branches`: list and branch configuration.
- `/patients`: search, create, read, update, archive.
- `/visits`: create, read and patient/branch history.
- `/treatments`: list, create, update, activate/deactivate, price history.
- `/prescriptions`: draft, issue, print view and void with audit trail.
- `/payments`: ledger entries, refunds/adjustments and receipts.
- `/reports`: date/branch-scoped aggregates.
- `/imports`: upload, inspect, map, validate, preview, confirm, reconcile and reverse where safe.
- `/health`: non-sensitive service readiness only; must not expose configuration or secrets.

All endpoints must validate ownership and permissions on the server. Hiding a UI control is not authorization.

## 5. Database safeguards and model review

Use the existing MySQL starter schema as a baseline, then review before migrations:
- Add clinic ownership to every tenant-scoped record and enforce clinic-consistent foreign-key relationships.
- Ensure visits, payments, prescriptions and treatment rows cannot reference records from another clinic.
- Define patient-number uniqueness and matching rules with the doctor.
- Preserve historical treatment prices on visit line items.
- Store monetary values as fixed-precision decimals; calculate balances from ledger entries.
- Define prescription revision/void rules and immutable issued-prescription history.
- Define audit retention and avoid placing full sensitive snapshots in audit rows unless justified.
- Define import-batch source metadata, validation results, actor and reconciliation totals.

## 6. Required verification

### Functional and data integrity
- Patient search, duplicate detection and archive behaviour.
- Cross-branch patient identity and branch-specific visit attribution.
- Visit/treatment/payment transaction rollback on partial failure.
- Historical price snapshots and correct outstanding balances.
- Prescription draft/issue/void permissions and print output.
- Reports by date range and branch.
- Excel import mapping, malformed rows, duplicates, rollback and reconciliation.
- English and Gujarati content, including PDF/print rendering.

### Security
- Authentication and session lifecycle tests.
- CSRF, SQL injection, XSS, file-upload and input-validation tests.
- Authorization tests for every endpoint and cross-branch/clinic access attempts.
- Rate limiting and account/session abuse tests.
- Secret exposure, error-message and log-content review.
- Dependency/runtime vulnerability scan and configuration review.

### Operations
- Encrypted backup verification and successful restore drill.
- Monitoring and alerting for application/database failures.
- Documented incident response, access revocation and recovery procedures.

## 7. Production release gate

**Real patient information remains prohibited** until all of the following are true:
- Hosting, database, data residency and backup arrangements are approved.
- Authentication and server-side authorization are implemented and independently tested.
- Database isolation, audit logging, encryption in transit and secure backup/restore are verified.
- All critical functional and security tests pass with synthetic data.
- Excel migration is rehearsed using synthetic or properly de-identified data and reconciled.
- The doctor approves workflows and data handling.
- A qualified reviewer signs off applicable privacy, security and legal requirements.

A successful deployment or an HTTP 200 response alone does not satisfy this gate.

## 8. Decisions still required before infrastructure provisioning

- PHP and MySQL versions supported by the selected host.
- PHP-compatible hosting provider and whether the frontend remains on Vercel.
- Database region, backup retention, recovery point objective and recovery time objective.
- Production domain and HTTPS configuration.
- Doctor account provisioning and recovery process.
- Final branch rules, patient-number format, prescription template and Excel mapping.
- Any staff permissions beyond the doctor-only MVP.

**Current operational status:** Static prototype only; no connected database, authenticated API or production security approval.


## 9. Confirmed deployment decision

The project owner has approved this split deployment approach:
- Keep **Vercel** for the existing frontend prototype.
- Host the **PHP + MySQL backend** on a PHP-compatible hosting provider.
- Connect the frontend to the backend only after the API, authentication, authorization and secure configuration are implemented and tested.
- Continue to display **synthetic sample data only** in the prototype and all demonstrations.
- Do not collect, import, enter, or expose real patient information in the current prototype.

This approval does not authorize provisioning paid hosting, purchasing a domain, creating a production database, or importing clinic records. Those actions require separate approval and a completed security release gate.
