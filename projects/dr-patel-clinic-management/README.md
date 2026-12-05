# Dr. Patel Clinic Management

This folder is the deployment root reserved for the Dr. Patel Clinic Management project.

## Current status
This is a deployment-root placeholder and product implementation workspace, not a completed clinic application. The detailed product discovery, requirements, MySQL logical schema, implementation roadmap and synthetic sample data currently live in the sibling folder:

- `../dr-patel-patient-management/README.md`
- `../dr-patel-patient-management/PRODUCT_REQUIREMENTS.md`
- `../dr-patel-patient-management/DATABASE_SCHEMA.md`
- `../dr-patel-patient-management/IMPLEMENTATION_PLAN.md`
- `../dr-patel-patient-management/sample-data/patients.csv`

## Deployment note
The Vercel project `dr-patel-clinic-management` points to this directory. A real application entry point and supported runtime must be added before the project can produce a working application. The original implementation requirement is PHP + MySQL; traditional PHP hosting is generally a better fit than Vercel for a full PHP/MySQL application.

## Privacy
Do not commit real patient records, prescriptions, phone numbers, addresses, credentials, secrets or other personal health information. Only synthetic sample data belongs in this public repository.
