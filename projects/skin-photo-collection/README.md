# Skin Photo Collection

An independent healthcare/research-operations product design concept based on the Mindrift Skin Photo Collection invitation supplied by the user.

## Live prototype

- **Participant prototype:** https://skin-photo-collection.vercel.app
- **Deployment status at last inspection:** READY (production deployment)
- **Vercel project:** `skin-photo-collection`
- **Deployment commit:** the latest verified deployment was built from `navangr/navrang-portfolio` branch `main`.
- **SSO:** Vercel Authentication is enabled for default Vercel domains. Public visitor access has not been confirmed.

## Project contents

- `README.md` — project overview, source requirements, current implementation and production-readiness boundary.
- `participant-flow.html` — participant-facing interactive prototype.
- `index.html` — same participant prototype entry point for the Vercel deployment.
- `case-study.md` — UX/product case study and implementation considerations.

## Prototype flow

1. Eligibility (age 18–65; India; current listed condition).
2. Identity-verification hand-off (demo only; no real identity verification).
3. Consent and privacy information.
4. Selection from 15 conditions in the source invitation.
5. Selection of four image files and one short video (local browser demo only).
6. Submission review and participant confirmation.
7. Simulated submission receipt and synthetic reviewer actions.

## Source-derived requirements

- Intended participants: adults aged 18–65 in India who currently have one of the 15 specified skin conditions.
- Participant task: capture four photos and one short video of their own skin condition using the Mindrift app.
- Exclusions include eyes/nose, genitals, female breasts/buttocks, fingerprints/palm prints, tattoos, jewellery, text/screens, other people, and anything that reveals location.
- The invitation states that in-app captures carry no location/device data.
- A submitted case is linked to the task until reviewed and paid; the link is then deleted.
- Reward stated in the invitation: US$6 for an accepted case, payable after review.
- A single retake is allowed within 48 hours when a submission can be fixed.
- Estimated completion time: 10–15 minutes; one case per person.

## Conditions listed in the invitation

1. Psoriasis
2. Atopic dermatitis (eczema)
3. Contact dermatitis
4. Fungal or parasitic skin infection (not ringworm)
5. Ringworm (tinea)
6. Viral skin rash (not cold sores/shingles)
7. Rosacea
8. Cold sores (herpes simplex)
9. Bacterial skin infection (impetigo, boils, folliculitis)
10. Acne scars
11. Seborrheic dermatitis
12. Alopecia areata (patchy hair loss)
13. Vitiligo
14. Perioral dermatitis
15. Hives (urticaria)

## Important implementation boundary

This repository folder is an independent design concept derived from the invitation. It is not affiliated with or endorsed by Mindrift. The deployed prototype is a front-end demonstration, not a production data-collection service. Selected files remain in local browser memory only; nothing is uploaded or saved. It does not implement identity verification, backend storage, metadata stripping, encryption, deletion, clinical assessment, real reviewer operations, or payment processing. No participant research, clinical validation, production readiness, or outcome metrics are claimed.

## Privacy and safety

Do not place real participant skin photos, videos, identity documents, personal health information, or other sensitive data in this public repository. Use synthetic examples only. Before production, implement explicit informed consent, verified metadata removal, authenticated encrypted storage, least-privilege access, audit trails, retention/deletion controls (including backups), privacy/security review, and appropriate data-controller/processor disclosures.
