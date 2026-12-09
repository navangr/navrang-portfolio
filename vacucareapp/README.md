# V Acucare Web Application — `vacucareapp`

Mobile-first responsive Progressive Web App for V Acucare, guided by the live brand website: https://v-acucare.vercel.app/.

## Verified brand guidelines (scraped from live website)
- Brand: V Acucare
- Practitioner: Dr. Vikram Dabhi
- Services: Acupressure and Reiki
- Primary forest green: `#24463D`
- Warm off-white background: `#F7F5EF`
- Text colour: `#46554D`
- Link / accent colour: `#24463D`
- Body typography: Arial / Helvetica / sans-serif
- Heading typography: Georgia / Times New Roman / serif
- Reference typography sizes: H1 48px, H2 34px, body 18px
- Base spacing unit: 4px
- Card / component radius: 14px
- Primary and secondary buttons: pill-shaped (999px), no shadow
- Theme: light, restrained, warm natural palette

## Source brand language carried into the app
- “A calmer path to holistic wellbeing.”
- “Care that starts with a conversation.”
- Therapy descriptions and complementary-care disclaimer follow the live website's wording and intent.
- Clinic: 80, Gopal Dham Society, opposite Arjun Ashram Road, near Tulsi Residency, Nirnay Nagar, Ahmedabad – 382481, Gujarat, India.
- Administrative office: F-75, Aryavilla Apartment, New Ranip, Ahmedabad, Gujarat – 382470, India. This is not listed as a clinic.
- Contact: +91 63592 00048.

## Included app flows
- Home and therapy discovery (Acupressure and Reiki)
- Appointment request form with preferred date/time
- Pending / Completed / Cancelled appointment tabs
- Patient profile editing
- Clinic information and map navigation
- Privacy and terms information
- Responsive navigation and PWA manifest/service worker

## Run locally
Open `index.html` in a browser or serve this directory using a static web server. For PWA installation and offline caching, serve over HTTPS.

## Prototype limitation
This is a front-end prototype. Appointment and profile data are stored only in browser `localStorage` on the current device. There is no authentication, clinic dashboard, database, server-side booking, notification, payment or confirmation workflow. Do not collect real patient information until secure backend services, the clinic-approved privacy policy and clinic operations are implemented.

## Deployment
Vercel project: `vacucareapp`
Repository: `navangr/navrang-portfolio`
Project root directory: `vacucareapp/`
Branch: `main`
