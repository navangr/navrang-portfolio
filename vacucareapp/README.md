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
- Display headings: Georgia / Times New Roman serif
- Body: Arial / Helvetica sans-serif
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
Sample appointments are seeded once into localStorage and are marked DEMO. Appointment and profile data remain in this browser/device. No real authentication, server database, notifications, payment processing, location search, AI model/API or clinic synchronization is connected. Do not submit real patient information.

The assistant is a scripted educational prototype, not a clinical decision tool. It does not diagnose or recommend stopping treatment. All privacy, terms, pricing and refund wording must be reviewed and approved by the clinic before production.