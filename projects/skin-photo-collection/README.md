# Skin Photo Collection

An independent healthcare/research-operations product design concept based on the Mindrift Skin Photo Collection invitation supplied by the user.

## Live prototype

- **Participant prototype:** https://skin-photo-collection.vercel.app
- **Reviewer form:** available from the “Reviewer form” tab in the same prototype.
- **Deployment status at last verified commit:** production deployment status will be recorded after this commit completes.
- **Vercel project:** `skin-photo-collection`
- **SSO:** Vercel Authentication is enabled for default Vercel domains. Public visitor access has not been confirmed.

## Project contents

- `README.md` — overview, source requirements, implementation boundaries and privacy requirements.
- `participant-flow.html` — participant intake and submission prototype.
- `index.html` — deployed participant and reviewer form experience.
- `case-study.md` — product case study and implementation considerations.

## Included form architecture

1. **Eligibility form:** age and current-condition eligibility check.
2. **Identity hand-off:** demo acknowledgement only; no identity documents are collected.
3. **Consent and privacy form:** source invitation information, prohibited-content guidance and consent acknowledgement.
4. **Condition selection:** one of the 15 conditions listed in the source invitation.
5. **Media submission form:** four image inputs and one video input with accepted file types and capture guidance.
6. **Submission review:** participant confirmation before simulated submission.
7. **Reviewer decision form:** accept, request retake or reject; reason, optional deadline and reviewer notes.

## Prototype flow

The participant flow uses seven steps: eligibility, identity-verification hand-off, consent, condition selection, media selection, review and simulated receipt. A separate Reviewer form tab supports structured decision capture. Selected files stay in browser memory and are not transmitted.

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

This repository folder is an independent design concept derived from the invitation. It is not affiliated with or endorsed by Mindrift. The deployed prototype is a front-end demonstration, not a production data-collection service. Selected files remain in local browser memory only; nothing is uploaded or saved. It does not implement identity verification, backend storage, metadata stripping, encryption, deletion, clinical assessment, real reviewer operations, notifications, or payment processing. Reviewer decisions are local demo state only. No participant research, clinical validation, production readiness, or outcome metrics are claimed.

## Privacy and safety

Do not place real participant skin photos, videos, identity documents, personal health information, or other sensitive data in this public repository. Use synthetic examples only. Before production, implement explicit informed consent, verified metadata removal, authenticated encrypted storage, least-privilege access, audit trails, retention/deletion controls (including backups), privacy/security review, and appropriate data-controller/processor disclosures.
