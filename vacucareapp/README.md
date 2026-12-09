# V Acucare Patient App — Feature Expansion

Mobile-first responsive Progressive Web App for V Acucare, aligned with the warm ivory and forest-green brand identity.

## App modules
- Patient home and Acupressure/Reiki information
- Appointment requests with preferred date/time
- Pending, Completed and Cancelled appointment management
- Demo clinic login/register experience and a sample clinic dashboard
- Patient profile and profile management
- Nearby provider discovery with clearly marked sample data
- Pricing enquiry, refund policy, privacy and terms pages
- Compliance/safety information
- Local demo data, CSV export and offline PWA support

## Demo data and prototype boundaries
On first load, the app seeds three clearly labelled demonstration appointment records (one Pending, one Completed and one Cancelled). Data is stored in browser localStorage on the current device and can be cleared from the profile controls. Demo credentials and provider results are illustrative only.

This is a front-end prototype. It does not have a live database, real authentication, server-side appointment processing, payment gateway, SMS/email notifications, real-time provider search, or clinic synchronization. Do not enter real patient information. Connect a secure backend, configure roles and audit logging, and obtain clinic-approved legal/privacy content before production use.

## Run
Serve this directory over HTTPS for PWA installation and service-worker caching.