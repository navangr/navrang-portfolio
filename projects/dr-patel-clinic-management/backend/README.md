# Dr. Patel Clinic Management — PHP + MySQL backend

This folder contains a PHP 8.2+ REST API for the Vercel-hosted clinic frontend. The PHP API must run on separate PHP/MySQL hosting; Vercel does not execute this conventional PHP backend.

## Included

- `backend/database/schema.sql` — MySQL 8 schema (empty of patient records).
- `backend/public/index.php` — JSON REST API.
- `backend/config.example.php` — safe configuration template.
- `backend/scripts/create_admin.php` — CLI-only doctor account creation.

## Deployment

1. Provision PHP 8.2+ hosting with MySQL 8, HTTPS, PDO MySQL, JSON and mbstring extensions.
2. Create a new empty database and a database user with privileges limited to that database.
3. Import `backend/database/schema.sql` using phpMyAdmin or the MySQL CLI. It creates the clinic and a single `Main Branch` record; it does not insert patients.
4. Upload the contents of `backend/` to your PHP host. Set the web document root to `backend/public/`. Keep `config.php` one directory above the public document root.
5. Copy `config.example.php` to `config.php` on the server. Set the database host, name, user, password and exact Vercel production origin. Never commit `config.php`.
6. Create the first doctor account from the server CLI. Set `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in the process environment (password minimum 12 characters), then run `php scripts/create_admin.php`. Defaults are clinic ID 1 and branch ID 1. Do not use the old browser-demo credentials.
7. Test `https://YOUR-API-HOST/health`. It should return `{"ok":true,"service":"dr-patel-clinic-api","database":"connected"}`.
8. Set `window.CLINIC_API_BASE` in `api-config.js` to the API origin, for example `https://api.yourclinicdomain.com`, then deploy the frontend to Vercel.

## API endpoints

All endpoints except `GET /health` and `POST /auth/login` require `Authorization: Bearer <token>`.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/health` | API/database health |
| POST | `/auth/login` | Verify doctor credentials and issue an 8-hour token |
| GET | `/auth/me` | Current account |
| POST | `/auth/logout` | Revoke current token |
| GET/POST | `/branches` | List/create clinic branches |
| GET/POST | `/patients` | Search/list and register patients |
| GET | `/patients/{id}` | Read a patient record |
| PUT | `/patients/{id}` | Update a patient record |
| GET | `/patients/{id}/history` | Unified cross-branch visits, prescriptions, payments and follow-ups |
| GET/POST | `/treatments` | List/create treatment catalogue entries |
| GET/POST | `/visits` | List/create consultation visits |
| POST | `/prescriptions` | Save doctor-entered prescription |
| GET/POST | `/payments` | List/create payment ledger entries |
| GET/POST | `/followups` | List/create follow-up records |
| GET | `/dashboard` | Database-backed dashboard counts |

Patient identity is clinic-wide; visits, follow-ups and payments retain a branch reference. Visit charges are stored as snapshots. Balances should be derived from the payment ledger, not manually edited.

## Security and production checklist

- Use HTTPS only; restrict CORS to the exact frontend origin.
- Use a unique, least-privilege database account and rotate credentials.
- Use a strong doctor password; passwords are stored with PHP `password_hash()`.
- API tokens are random, hashed at rest and expire after 8 hours. The current frontend stores the bearer token in browser storage; for a higher-assurance production rollout, serve frontend and API under the same site and move to secure HttpOnly cookies.
- Add rate limiting/WAF controls at the host for login attempts.
- Configure encrypted, tested backups and a retention policy.
- Complete privacy/legal review and access audit before storing identifiable health data.
- Do not upload real patient records to GitHub or use them in development fixtures.

## Current implementation boundary

The backend source and frontend API integration are deployable artifacts, not a live database service. A real database connection is only established after the operator provisions PHP/MySQL hosting, imports the schema, supplies server-side secrets, creates the doctor account and configures the API origin. No hosting credentials or patient data are included in this repository.
