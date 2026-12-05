# Doctor workspace — product notes

## Primary user
The clinic doctor. Initial product access is doctor-only.

## Core workflow areas
1. Daily overview and clinic activity
2. Patient search and longitudinal patient history
3. Visit entry and treatment selection
4. Digital prescriptions
5. Payment and transaction records
6. Follow-up management
7. Branch-aware record continuity

## Design priorities
- Fast patient lookup across clinic branches
- Clear patient identity and visit chronology
- Low-friction daily visit entry for 50–100 visits
- Responsive desktop and mobile web
- English and Gujarati localization
- Accessible contrast and readable labels

## Data and safety
- Use synthetic data for design and testing.
- Enforce authentication and least-privilege access server-side.
- Apply clinic/branch scoping to every patient query.
- Maintain audit trails for clinical and financial record changes.
- Test backups and restore procedures.
- Do not move real patient data into this preview.

## Open dependencies
- PHP hosting and HTTPS API domain
- MySQL provisioning and migration
- Doctor account provisioning and authentication tests
- Excel import and historical data migration
- Gujarati translation review
- Privacy/security review before real-world use
