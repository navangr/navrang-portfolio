# V Acucare Patient App — Updated reference implementation

Mobile-first responsive PWA for V Acucare, based on the supplied December 2026 reference screenshots and the V Acucare website screenshot.

## Updated visual system
- Primary forest green: #24463D
- Secondary green: #31594D
- Deep sage: #42695A
- Warm ivory background: #F7F5EF
- White surfaces: #FFFFFF
- Text: #46554D; secondary text: #727D74
- Restrained muted-gold accent: #D8C786
- Typography: Roboto only (all headings, body text, controls and dynamically injected UI)
- Cards: 14px radius; pill buttons; 4px spacing scale
- Mobile layout: compact header, full-width content, fixed bottom navigation
- Dark assistant conversation area: forest/charcoal tint with gold send control

## Included screens and flows
- Home / therapy discovery (Acupressure and Reiki)
- Appointment request with date selector, selectable time grid, notes, request confirmation
- Pending / Completed / Cancelled appointments with status actions and CSV export
- Patient profile and browser-local storage
- Demo clinic dashboard and sample appointment data
- Nearby acupuncturist discovery layout (clearly labelled sample provider entries; not live search)
- Educational assistant with safety boundary and urgent-care redirection copy
- Language selection: English, Hindi, Marathi, Tamil, Telugu, Kannada, Malayalam, Gujarati
- Privacy, Terms & Conditions, Pricing Policy, Refund Policy, Compliance & Safety
- PWA manifest and service worker

## Demo data and security boundary
Sample appointments are seeded once into localStorage and are marked DEMO. Appointment and profile data in the current UI remain in this browser/device. A Supabase Edge API scaffold and database health endpoint now exist, but patient records, login, appointments, notifications, payment processing, location search, AI model/API and clinic synchronization are not yet connected to the UI. Do not submit real patient information.

The assistant is a scripted educational prototype, not a clinical decision tool. It does not diagnose or recommend stopping treatment. All privacy, terms, pricing and refund wording must be reviewed and approved by the clinic before production.

## AcuFind-inspired practitioner workspace (V Acucare implementation)

This workspace uses the public AcuFind Google Play listing as a feature benchmark. It does not reuse AcuFind's source code, branding, proprietary point content, diagrams, or other protected assets.

Reference research:
- Google Play: https://play.google.com/store/apps/details?id=com.acufind.android
- AppBrain listing and release metadata: https://www.appbrain.com/app/acufind/com.acufind.android

### Publicly described benchmark capabilities

- Symptom Finder with meridian-based point matching and a separate electro-acupressure mode.
- Common Problems reference catalogue.
- Personal wellness plans: Today, Weekly and Chronic; day-wise plan tracking and morning/evening reminders.
- Doctor / Patient Planner for patient records and assigned treatment plans.
- Courses from BAYC instructors.
- Book store with checkout and order tracking.
- Premium membership for advanced finder, planners, patient management and reminders.
- Account/profile, mobile OTP sign-in, orders, subscription and settings.

### V Acucare prototype modules added

- AcuFind-style practitioner dashboard and quick links.
- Searchable Symptom Finder, Meridianology / Electro Acupressure tabs and selectable symptom chips.
- Searchable Common Problems reference list.
- Searchable All Points sample index.
- Courses catalogue cards.
- Book catalogue search and sample listings.
- Personal Planner with Today / Weekly / Chronic plan type and morning/evening reminder-time fields; saved routines are browser-local.
- Doctor / Patient Planner with local demo patient records.
- Account & Membership preview with explicit placeholders for authentication, subscriptions and order history.

### Implementation status and production requirements

The added practitioner modules are a front-end prototype. Browser-local storage is not a secure patient record system. Real deployment requires:
- Secure backend, database, encryption, role-based access and audit trail for patient data.
- Verified acupressure content reviewed by qualified practitioners; point images and symptom-to-point mappings must be sourced and licensed.
- Real OTP authentication and session management.
- Server-backed personal and practitioner plans, scheduled notification service and progress tracking.
- Course CMS / learning platform integration.
- Product catalogue, payment gateway, order management and fulfilment integration.
- Subscription billing, entitlements and account settings.
- Privacy notice, consent, data-retention and deletion workflows reviewed for applicable Indian law.
- Clinical safety review; educational content must not be represented as diagnosis, treatment efficacy, or emergency care.

The Google Play listing currently describes the app as free to download with in-app purchases. Any third-party prices mentioned in research are not V Acucare prices and must not be reused without independently verifying current commercial terms.

## Deployment note
This repository is maintained on GitHub. Vercel deployment status and account quota messages are operational platform details and are not part of the application's feature documentation.

## Supabase server foundation

The project now includes a Node/Vercel Edge API foundation for the existing Supabase project.

- Dependency declared: `@supabase/server ^1.9.2` (Node.js 20+).
- `api/db-health.js`: publishable-key-protected diagnostic endpoint that checks Data API access to the published-course catalogue and returns only service/database status. It does not read patient records.
- `.env.example`: variable names and placeholders only. Never put a secret key in this file.
- `.gitignore`: excludes local environment files, `node_modules` and Vercel build metadata.

Install dependencies locally from this folder with:

```bash
npm install
```

Configure these variables in the Vercel project's server environment: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY`, and `SUPABASE_JWKS_URL`. The secret key must be a newly rotated key and must remain server-side only; never prefix it with a public-client variable name or put it in browser code.

This is a backend scaffold, not a completed app/database integration. Run the installation, verify `/api/db-health` after configuring Vercel environment variables, and complete the outstanding RLS/function-permission review before storing real patient data.

