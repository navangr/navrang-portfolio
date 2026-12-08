# Jayesh Solanki — Website Project

Dedicated workspace for the redesign and development of [jayeshsolanki.in](https://jayeshsolanki.in/).

## Deployment
This folder contains a static responsive website. It can be deployed on Vercel with the project Root Directory set to `projects/jayesh-solanki`. No build command is required; `index.html` is the entry point.

## Project scope
- Responsive personal-brand website
- Biography and professional positioning
- Selected technology initiatives
- Research and publications
- Social contribution and contact links

## Positioning
**SocialPreneur** — Academic Leadership | Technology | Research | Social Impact

## Design direction
Editorial visual system with deep navy, warm gold and ivory; Playfair Display and DM Sans typography; responsive layouts and accessible interactive navigation.

## Content verification required
The content is based on information previously listed on the public website. Confirm before production:
- Ph.D. status and completion date
- L. D. Arts College appointment start date
- CSI Ahmedabad Chapter chairmanship dates
- Gujarat University board appointment dates
- Experience-duration claims
- Publication metadata, DOI and proceedings details
- Project contribution, role, scope and outcome metrics
- Image and trademark permissions

## Files
- `index.html` — website content and structure
- `styles.css` — responsive visual system
- `script.js` — mobile navigation interaction

## Prototype
MagicPath prototype: https://designs.magicpath.ai/v1/wise-ocean-7908

## Source
Public website: https://jayeshsolanki.in/

No enquiry form is included in this first deployable version; connect a privacy-conscious form backend after requirements and data handling are agreed.


## Contact form configuration
The contact form posts to `/api/contact` and validates the submitted fields on the server.
To enable email delivery:
1. Create/verify a sender identity or domain in Resend.
2. Add `RESEND_API_KEY` as a **Production** environment variable in the Vercel project.
3. Optionally set `CONTACT_FROM_EMAIL` to a verified sender, such as `Website Contact <contact@your-verified-domain>`.
4. Redeploy production and test a real submission.
Messages are addressed to `solankijayesh@gmail.com`; submitted email is used as Reply-To. The endpoint deliberately returns a service-unavailable response while the provider key is absent. Do not put provider credentials in client-side code or GitHub.
