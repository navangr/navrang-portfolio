# Dr. Patel Clinic Management

The project now contains a Vercel-hosted frontend and a separate PHP + MySQL backend implementation.

## Project components

- `index.html` — responsive clinic application frontend.
- `api-config.js` — API origin configuration. Set `window.CLINIC_API_BASE` to the HTTPS PHP API origin before connecting a live database.
- `backend/database/schema.sql` — MySQL schema. Creates clinic and Main Branch only; no patient records.
- `backend/public/index.php` — PHP JSON API for authentication, branches, patients, visits, treatments, prescriptions, payments, follow-ups and dashboard.
- `backend/README.md` — deployment and provisioning guide.

## Deployment architecture

The frontend remains on Vercel. The PHP API and MySQL database must be hosted on a separate PHP 8.2+/MySQL 8 provider. Configure the API CORS origin to the exact Vercel production URL, configure `api-config.js` with the API HTTPS origin, and redeploy the frontend.

## Current connection status

The frontend has API integration points, and the backend/schema are committed. A live database is **not yet connected**: no PHP host, database instance, server credentials, or API domain have been provisioned in this project. The app will intentionally refuse demo credentials; create the first doctor account using the CLI script described in `backend/README.md`.

## Safety

No real patient data or production credentials are stored in this repository. Do not import identifiable health information until HTTPS, least-privilege database access, tested backups, authentication controls, access logging and applicable privacy requirements have been verified.
