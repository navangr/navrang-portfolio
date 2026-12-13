# Skin Photo Collection — Product Design Case Study

**Project type:** Independent product concept derived from a Mindrift project invitation supplied by the user  
**Source date:** 3 December 2026  
**Status:** Product concept and interactive front-end prototype; not affiliated with or endorsed by Mindrift  
**Evidence classification:** Source-derived requirements + clearly labelled design proposals  
**Portfolio placement:** Navrang Panchal → Design → Healthcare / Research Operations

## 1. Project overview

Skin Photo Collection is a proposed participant-facing digital workflow for collecting a consistent set of skin-condition photographs and a short video for a research/data-collection task. The supplied invitation asks eligible participants in India, aged 18–65 and currently experiencing one of 15 listed skin conditions, to provide four photos and a short video of their own skin condition.

The invitation describes an estimated completion time of 10–15 minutes, one case per person, ID verification if not already completed, a consent form and short questions. It states a reward of $6 for an accepted case, paid after review. If a photo can be fixed, one retake opportunity is offered within 48 hours.

**Important:** This case study documents a design concept based on the supplied invitation. It does not claim access to Mindrift's internal systems, actual users, clinical reviewers, payment infrastructure or production app.

## 2. Source requirements (verbatim meaning preserved)

### Participant eligibility and geography
- Country: India.
- Age: 18 to 65 inclusive.
- Participant must currently have one of the listed skin conditions.
- One case per person.

### Required submission
- Four photographs of the participant's own skin condition.
- One short video of the participant's own skin condition.
- ID verification if not already completed.
- Consent form and a few short questions.
- Estimated time: about 10–15 minutes, on the participant's own schedule.

### Listed conditions
1. Psoriasis
2. Atopic dermatitis (eczema)
3. Contact dermatitis
4. Fungal or parasitic skin infection (not ringworm)
5. Ringworm (tinea)
6. Viral skin rash (not cold sores, not shingles)
7. Rosacea
8. Cold sores (herpes simplex)
9. Bacterial skin infection (impetigo, boils, folliculitis)
10. Acne scars
11. Seborrheic dermatitis
12. Alopecia areata (patchy hair loss)
13. Vitiligo
14. Perioral dermatitis (rash around the mouth)
15. Hives (urticaria)

### Prohibited content in images/video
Never photograph:
- Eyes or nose.
- Genitals, female breasts or buttocks.
- Fingerprints or palm prints.
- Tattoos or jewellery.
- Text or screens.
- Other people.
- Anything that shows where the participant is.

### Privacy and handling statements in the invitation
The invitation says capture occurs in the Mindrift app, so photos carry no location or device data. It also says the case is linked to the task only until it is reviewed and paid, after which the link is deleted. These are source claims, not controls implemented or verified in this independent prototype.

### Review and reward
- $6 for an accepted case, paid after review.
- If a photo can be fixed, one retake opportunity within 48 hours.

## 3. Problem framing — design hypothesis

The invitation contains multiple eligibility, privacy, capture and submission restrictions. A participant could miss a requirement, submit incomplete media, or accidentally include prohibited or identifying content if instructions are presented only as a long block of text.

**Design hypothesis:** A staged, checklist-led experience with explicit consent, condition selection, guided capture slots and a pre-submission review can make the task easier to understand and reduce avoidable incomplete or non-compliant submissions.

This is a design hypothesis, not a validated research finding. No participant interviews, usability tests, operational data or conversion metrics were supplied.

## 4. Proposed product goals

1. Make eligibility and task requirements understandable before a participant begins.
2. Obtain informed consent before collecting sensitive skin imagery.
3. Make the 15 source-listed conditions selectable without implying diagnosis.
4. Guide the participant through four distinct photo slots and one short video slot.
5. Surface prohibited-content rules at the point of capture and again before submission.
6. Show a clear submission state, review status, retake deadline and reward condition.
7. Give authorised reviewers a structured checklist that evaluates submission compliance and media quality—not medical diagnosis.

## 5. End-to-end participant journey

1. **Project overview:** Explain purpose, time estimate, location, age range, one-case rule and conditional reward.
2. **Eligibility:** Check age 18–65, India participation and participant confirmation that a listed condition is current.
3. **Identity verification:** Route to an approved identity verification provider if verification has not already occurred. The prototype only simulates a completed state.
4. **Consent:** Explain collection, use, privacy, retention, review, retake and reward terms before consent.
5. **Condition selection:** Select one of the 15 conditions from the invitation. Selection is not a diagnosis.
6. **Short questions:** Capture only the minimum additional information necessary. Avoid collecting names, addresses or unnecessary health details.
7. **Four photos:** Provide four separate capture slots with concise guidance and a checklist.
8. **Short video:** Provide one video slot with safe framing guidance.
9. **Pre-submit review:** Confirm all required files are present and ask the participant to attest that files are their own and contain no prohibited content.
10. **Submission receipt:** Provide a case reference and explain that acceptance and payment remain subject to review.
11. **Review status:** Show submitted, in review, accepted, rejected or retake requested.
12. **Retake:** If offered, allow one retake within the source-stated 48-hour window.
13. **Reward:** Show $6 only when the case is accepted; do not imply guaranteed payment before acceptance.
14. **Deletion / unlinking:** Expose a clear explanation of the source-stated unlinking after review and payment; production implementation must prove this behavior technically.

## 6. Proposed reviewer workflow

- Open a case with a pseudonymous case identifier.
- Confirm eligibility and required submission completeness.
- Review each of the four photos and the video against the task instructions.
- Check image/video clarity, relevance to the selected collection category and prohibited-content compliance.
- Record a reason code when a file needs correction.
- Choose accept, reject or request retake.
- Enforce a single retake opportunity and 48-hour deadline when applicable.
- Trigger payment only after acceptance, according to the actual payment process.
- Confirm the task-to-case linkage is deleted after review and payment, if that remains the approved data-retention policy.

Reviewer scope must not include diagnosis, treatment recommendations or clinical interpretation unless a separate, qualified clinical process is explicitly established. The source invitation does not specify reviewer roles, review criteria, rejection rules, payment rails or an appeal process; these remain open requirements.

## 7. Screen architecture

### Participant application
- Project landing / task details
- Eligibility screening
- Identity verification hand-off
- Consent and privacy explanation
- Condition selection
- Short questionnaire
- Photo capture guide
- Photo capture slots 1–4
- Video capture guide and capture
- Submission checklist
- Submission receipt
- Participant status dashboard
- Retake instructions and replacement capture
- Accepted / rejected / payment status

### Reviewer / operations console (proposed)
- Review queue
- Case detail
- Media viewer
- Compliance checklist
- Review reason / notes
- Accept / reject / request-retake actions
- Retake timer and history
- Payment status
- Retention / unlinking audit record

## 8. Prototype scope

The supplied HTML prototype demonstrates:
- Age and India eligibility gate.
- Current-condition attestation.
- Identity verification completion placeholder.
- Consent screen and prohibited-content rules.
- All 15 condition options.
- Four photo file-selection slots and one video file-selection slot.
- Submission review and confirmation.
- Reviewer demo with accept, reject and request-retake actions.
- One-retake guard in the demo state.

The prototype is local and simulated. It does not upload files, call an identity provider, authenticate users, persist cases, run a 48-hour timer, process payments, remove metadata, encrypt storage or delete case links. The reviewer queue uses sample placeholders only.

## 9. Privacy, security and sensitive-data requirements for production

Skin photographs and related health information are sensitive personal data. A production implementation must be designed and reviewed for applicable privacy, security and data-protection obligations before launch.

Minimum engineering requirements to validate:
- Explicit, purpose-specific informed consent before capture.
- Data minimisation: collect only what is required for the task.
- Secure in-app capture rather than relying on arbitrary camera-roll uploads where the operating model requires it.
- Strip EXIF/location/device metadata and verify the output server-side; do not merely promise metadata removal in copy.
- Encrypt data in transit and at rest.
- Restrict media access by role and case assignment; log reviewer access.
- Separate participant identity from media and task records using controlled pseudonymous identifiers.
- Define retention and deletion rules, including backups, derived files and audit logs.
- Verify deletion/unlinking after review and payment.
- Prevent accidental public exposure, indexing, analytics capture or third-party tracking of skin media.
- Establish incident response, access revocation and breach handling.
- Provide accessible instructions and a safe way to withdraw before submission, subject to the actual research terms.

The source invitation does not provide a privacy notice, controller/processor identity, legal basis, retention schedule, data hosting location, vendor list or contact for data requests. These must be obtained before production.

## 10. Accessibility and content design

- Use plain language and short, sequential instructions.
- Do not rely on colour alone for status.
- Make controls keyboard accessible and screen-reader labelled.
- Provide high contrast and visible focus states.
- Use large tap targets and responsive layouts.
- Explain photo framing without requiring a participant to expose prohibited body areas.
- Offer error messages that state what to fix without shaming or diagnosing.
- Do not force a participant to continue if the capture instruction feels unsafe or uncomfortable.

## 11. Product states and edge cases to specify

- Participant under 18 or over 65.
- Participant outside India.
- Participant does not currently have a listed condition.
- ID verification pending, failed or unavailable.
- Consent declined or withdrawn.
- Condition not listed / participant unsure which condition applies.
- Photo upload/capture permission denied.
- Unsupported file format, oversized file, corrupt file or interrupted upload.
- One or more photos missing; video missing.
- Prohibited content detected by participant or reviewer.
- Duplicate participant / duplicate case.
- Submission interrupted or network unavailable.
- Reviewer requests a retake; participant misses the 48-hour window.
- Retake already used.
- Case rejected; rejection reason and appeal policy unknown.
- Case accepted; payment pending, failed or completed.
- Case-to-task unlinking and media deletion verification.

## 12. Success measures — proposed, not measured

Potential operational metrics to define after the real workflow is known:
- Eligibility completion rate.
- Consent completion rate.
- Capture completion rate for four photos and video.
- First-pass acceptance rate.
- Retake request rate.
- Retake completion within 48 hours.
- Median completion time compared with the source estimate of 10–15 minutes.
- Upload failure rate.
- Participant support/contact rate.
- Confirmed deletion/unlinking completion rate.

No baseline, target or outcome metric is available in the supplied source. Do not publish numerical impact claims until measured.

## 13. STAR case study draft for portfolio

### Situation
A research invitation asked eligible participants to submit four photographs and a short video of their own current skin condition. The task included age and geography restrictions, 15 eligible condition categories, strict prohibited-content rules, identity verification, consent, review and conditional payment.

### Task
Translate the invitation into a clear end-to-end digital product experience that helps participants understand eligibility, consent to collection, submit the required media safely and track the review outcome.

### Action
I translated the source requirements into a staged participant journey, screen architecture and reviewer workflow. The prototype includes eligibility, identity-verification hand-off, consent, condition selection, four photo slots, a video slot, a submission checklist, status states and a reviewer decision demo. Privacy and prohibited-content requirements are surfaced before and during capture.

### Result
The current deliverable is an interactive front-end concept and documented product blueprint. No live deployment, user testing, operational result, payment processing, clinical validation or measured impact is claimed. The next validation step is to test comprehension and task completion with eligible participants using a privacy-approved research protocol.

## 14. Open questions before a real build

1. Who is the actual data controller and who is the processor?
2. Is this product intended to be an independent research platform or a branded Mindrift workflow? Permission and affiliation must be confirmed.
3. What is the exact purpose and permitted downstream use of the photos/video?
4. What is the approved consent language and privacy notice?
5. Which identity-verification provider and minimum data fields are required?
6. Are camera-only captures mandatory, or are existing gallery files allowed?
7. What exact video duration, file formats, resolution and file-size limits are required?
8. What are the formal acceptance and rejection criteria?
9. Who reviews the files, and what training/access controls apply?
10. What is the retake notification mechanism and exact deadline calculation?
11. Which payment provider, currency conversion and payment-status states apply?
12. What are the data retention, deletion, backup and audit requirements?
13. What is the participant support and appeal route?
14. What backend, authentication, hosting and operational integrations are approved?

## 15. Source and attribution

Primary source: Gmail invitation screenshot supplied by the user on 3 December 2026, titled “You're invited to a new project on Mindrift: Skin photo collection.” All task-specific eligibility, collection, prohibited-content, privacy, reward and timing facts in this document are derived from that screenshot.

The personal portfolio's editorial direction follows the supplied `GLOBAL_PERSONAL_BRAND.md`: premium, minimal, human-centred, strategic, evidence-led; no invented project metrics; distinguish concept work from shipped work; and do not publish without explicit approval.
