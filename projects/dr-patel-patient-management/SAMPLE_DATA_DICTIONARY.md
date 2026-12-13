# Synthetic Sample Data — Data Dictionary

All records in `sample-data/` are fictional placeholders created for interface design and workflow testing. They do not represent real patients. Mobile numbers use demo-style values and must not be used to contact anyone.

## patients.csv

| Field | Description |
|---|---|
| patient_number | Stable clinic patient identifier |
| patient_name | Fictional patient display name |
| mobile_number | Synthetic placeholder number |
| address | Fictional Ahmedabad locality |
| preferred_language | `en` or `gu` |
| home_branch | Patient's originating/home branch |
| created_at | Record creation date |

## visits.csv

| Field | Description |
|---|---|
| visit_id | Unique visit identifier |
| patient_number | Links to `patients.csv` |
| visit_date | Date of clinic visit |
| branch | Branch where the visit occurred |
| treatment | Demonstration treatment label |
| amount | Visit charge in INR |
| debit | Amount charged/posted to patient ledger |
| credit | Amount paid/credited |
| payment_method | Cash, UPI, card, bank transfer or cheque |
| next_follow_up | Demonstration follow-up date |
| prescription_reference | Synthetic reference only; no medicine or clinical instructions |

## Implementation notes

- Treat `patient_number` and `visit_id` as unique identifiers.
- Keep one immutable visit record per encounter.
- Preserve longitudinal patient history across branches and record the branch for each visit.
- Reconcile debit, credit and balances from transaction records; do not treat sample values as a production accounting model.
- Validate imported Excel rows before committing them to a live database.
- Never use real patient names, contact details, addresses, prescriptions or health information in public repositories or prototype datasets.
