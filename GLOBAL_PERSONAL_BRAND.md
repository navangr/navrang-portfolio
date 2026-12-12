# GLOBAL_PERSONAL_BRAND.md
# Global Personal Brand & Website Implementation Specification
**Owner:** Navrang Panchal  
**Version:** 1.1 — 12 December 2026ndependent Vercel preview:** https://navrang-portfolio-preview.vercel.app/  
**Existing domain — excluded:** https://www.navrangpanchal.com/ (do not connect, modify, hotlink, upload to, or reference as an asset host).  
**Status:** Active working specification — black-only monochrome visual system; Apple-style system sans; independent Vercel Preview only.ng specification — independent Vercel-hosted portfolio preview; existing domain remains excluded.

---

## 0. Implementation mandate

Build a distinctive, premium, evidence-led personal website for Navrang Panchal. This is a senior product designer's professional brand and portfolio, not a generic portfolio template, healthcare clinic site, SaaS marketing page, or student showcase.

The website must communicate how Navrang thinks about complex product problems, demonstrate the quality of his work, and create a low-friction path for recruiters, hiring managers, product/design leaders, founders, and collaborators to contact him.

**Deployment boundary:** Navrang has authorized updates to the independent GitHub/Vercel portfolio at the `.vercel.app` address. Do not connect, modify, upload to, hotlink, or send portfolio visitor requests to `navrangpanchal.com`. A custom-domain connection, public contact form, or use of private assets requires separate explicit approval.

Use the accompanying `PORTFOLIO_PREVIEW.html` as the visual prototype reference. It is a self-contained, responsive concept, not a production deployment. The latest explicit user direction (12 December 2026) supersedes earlier colour and type recommendations: use a black-only monochrome palette and one Apple-style system sans-serif stack across every page.

## 1A. Current visual system — controlling decision (12 December 2026)\n\n- Canvas: `#050505`; elevated surfaces: `#101010` and `#181818`.\n- Primary text: `#F5F5F7`; supporting text: `#A1A1A6`; muted text: `#77777D`; borders: `#29292D`.\n- Actions and hover states use white, charcoal and greys only. No blue, mint, lime, yellow, teal, gradients or coloured accent system.\n- One font stack everywhere: `-apple-system, BlinkMacSystemFont, \\\"SF Pro Display\\\", \\\"SF Pro Text\\\", \\\"Helvetica Neue\\\", Arial, sans-serif`.\n- No externally loaded font services. Use local platform fonts and sensible fallbacks.\n- Keep responsive layout, content hierarchy, evidence limits, asset permissions and accessibility requirements.\n- Earlier palette/font decisions in this document and historical decision files are superseded by this section.\n\n## 1. Source-of-truth and evidence policy

Use this hierarchy when sources conflict:
1. Navrang's latest explicit correction or approval in this project.
2. Latest approved resume, project source, completed questionnaire, or approved asset.
3. Current project files.
4. Earlier conversations and historical files.
5. Design recommendations, clearly identified as recommendations.

Never silently reconcile conflicting facts. Preserve uncertainty as a visible editorial note in the CMS/content model and keep unsupported claims out of public-facing copy.

### Evidence labels
- **Confirmed:** explicitly approved or consistently established.
- **Resume-supported:** present in a supplied resume; still subject to latest-version check.
- **User-reported / verify:** stated by Navrang but needs primary evidence before detailed public claims.
- **Concept / exploration:** not represented as a shipped or clinically validated product.
- **To verify:** do not publish until checked.
- **Private / restricted:** never publish without explicit permission.
- **Placeholder:** design-only content; must be removed or replaced before launch.

### Never invent
Employment dates, employers, titles, clients, team sizes, project ownership, user research sample sizes, test results, user quotes, metrics, conversion or retention changes, time savings, error reductions, business impact, awards, certifications, endorsements, production AI functionality, clinical validation, or project outcomes.

Do not expose salary, financial details, interview rehearsal notes, private contact information beyond specifically approved public contact channels, internal employer/client information, patient/customer data, credentials, API keys, or system identifiers.

## 2. Brand foundation

### Identity
- Public name: **Navrang Panchal**
- Location: Ahmedabad, India (show only if useful)
- Positioning: **Senior Product Designer**
- Experience statement: **18+ years of design experience** — latest user-requested figure; validate detailed chronology and latest resume before publishing a career timeline.
- Target roles: Senior Product Designer / Lead Product Designer.
- Primary domains: Healthcare / HealthTech, Enterprise SaaS, complex workflows.
- Brand attributes: **Minimal · Human-Centred · Strategic**
- Working brand idea: **A product designer who makes complexity clear.**
- Working brand promise: **Designing clearer digital experiences for real human problems.**

### P09 · Colour direction (confirmed 28 November 2026)

Navrang selected **Yellow + Sapphire**, with the background atmosphere taking inspiration from the supplied reference URL, https://divyanshgupta.net/. The reference returned HTTP 403 during automated inspection, so this implementation does not claim a pixel-level recreation. It applies an original, airy editorial interpretation of the requested background style.

**Palette tokens**
- Sapphire: `#1646A0` — primary links, navigation states, key actions, selected headings and focus indicators.
- Warm yellow: `#F2C94C` — brand marker, small accents, highlight panels, decorative shapes and high-contrast button surfaces with dark text.
- Ivory canvas: `#FFFCF2` — main background.
- White surface: `#FFFFFF` — cards and content panels.
- Pale butter: `#FFF4CC` — soft section and project surfaces.
- Ink: `#14213D` — primary text.
- Muted slate: `#52617A` — secondary text.
- Pale sapphire: `#E7EEFF` — low-intensity cool gradient endpoint and selected surfaces.
- Warm line: `#E8E0CC` — quiet dividers and borders.

**Background treatment**
- Use a very subtle, broad radial glow: warm yellow from the upper-left and pale sapphire from the upper-right, fading into ivory.
- Keep gradients low-intensity, spacious and atmospheric; avoid hard bands, noisy patterns and neon.
- Use sapphire for functional emphasis and yellow for selective warmth. Do not use yellow for small body text or low-contrast text on white.
- Keep paragraphs on ivory/white with dark ink; yellow surfaces must use dark ink.

**Emotion:** optimistic, calm, distinctive, confident and human.  
**Avoid:** fluorescent yellow, harsh full-page saturated fills, low-contrast yellow typography and excessive gradients.

**Asset / permission:** no palette photograph supplied. The reference URL is inspiration only; do not copy its assets or source code.

### Positioning statement
Navrang is a Senior Product Designer focused on making complex healthcare and enterprise workflows easier to understand, navigate, and act on. His experience spans web and graphic design through UI/UX and product work across service and product environments. His portfolio should show product thinking, workflow reasoning, interaction design, design systems, research-informed decisions, accessibility awareness, and delivery collaboration—not just polished screens.

Do not imply that concept portfolio work is equivalent to commercial healthcare employment.

### Audience and conversion
**Primary:** recruiters, hiring managers, Heads of Product, Design Directors, UX Leads, design managers in SaaS/HealthTech.  
**Secondary:** product managers, engineers, founders, potential clients, design peers and collaborators.

Primary conversion: relevant Senior/Lead Product Designer conversations and interviews.  
Secondary conversion: credible consulting and collaboration enquiries.

Every major page should answer: who Navrang is; what problems/domains he works on; what he personally contributed; what evidence supports the work; and how to contact him.

## 3. Information architecture

Retain the user's three-part conceptual architecture as the top-level brand experience, but make it intuitive for recruiter scanning:

1. **PERSONAL** — identity, career story, values, philosophy, selected personal details.
2. **PASSION** — sketching, travel, gaming; use only authentic, approved examples and media.
3. **DESIGN** — selected work, detailed case studies, capabilities, design approach.

Recommended page/section model:
- `/` — Home with Personal / Passion / Design as anchor sections or clear tabs.
- `/#personal` — About and professional story.
- `/#passion` — Personal interests; optional until authentic content is supplied.
- `/#design` — Work index and design approach.
- `/work/telehealth-video-call` — flagship case study.
- `/work/my-glucose` — supporting case study.
- `/work/roomcool` — supporting case study.
- `/#contact` — contact.
- `/resume` and downloadable PDF/DOCX are now supplied; use the latest files listed in Section 10.

Navigation should remain compact: Personal, Passion, Design, Contact. Keep LinkedIn and Dribbble as secondary links. Resume CTA is active in the preview and links to the user-supplied final PDF and editable DOCX. Keep both files beside the HTML for local testing; upload them to production asset storage before launch.

## 4. Homepage narrative and copy direction

### Recommended hero
Eyebrow: `SENIOR PRODUCT DESIGNER · HEALTHCARE / HEALTHTECH · ENTERPRISE SAAS`

H1: **I make complex product experiences feel clear.**

Supporting copy:  
`I'm Navrang Panchal, a Senior Product Designer working across healthcare, HealthTech and enterprise products. I bring a human-centred lens to complex workflows—connecting user needs, interaction design and system behaviour to make the next step easier to understand.`

Primary CTA: `Explore selected work`  
Secondary CTA: `Let's connect`

Supporting brand line: `Minimal · Human-Centred · Strategic`

This is recommended copy, not a verbatim statement from the source. Keep 18+ years as a separate proof line only after resume chronology is validated.

### Personal story
Source-supported story arc:
- Began with work in an educational institution and learning design.
- Moved into web and graphic design.
- Progressed through UI/UX and product design work in service and product environments, including startup and multinational contexts.
- Creativity and solving real problems are stated motivations.
- Current direction: Senior Product Designer / Lead Product Designer, with a strong Healthcare / HealthTech and Enterprise SaaS focus.

Do not manufacture a dramatic hardship story or a specific turning point. Keep exact employer chronology in a separate, verified experience timeline.

### Design philosophy
Use the evidence-supported point of view:
- Good product design reduces uncertainty.
- A useful interface helps people understand the next step, not merely consume more information.
- Think beyond screens: workflows, data relationships, edge cases, trust, accessibility, system behaviour and delivery realities.
- Explain the reasoning behind design decisions.
- Distinguish assumptions, concepts and validated evidence.

## 5. Project portfolio hierarchy and STAR case studies

All three case studies should use an editorial long-form template with a clear project snapshot, STAR narrative, design reasoning, visual evidence, limitations and learning. The preview includes carefully labelled content placeholders; these must not be mistaken for completed evidence.

### 5.1 Flagship — Telehealth Video Call

**Known source facts**
- Original Dribbble project reference: [Telehealth Application Video Call Function](https://dribbble.com/shots/22163142-Telehealth-Application-Video-Call-Function). The public Dribbble search listing identifies the shot title and publisher as “NAVRANG | Product & Experience Designer”; use this as the original visual/project reference.
- Healthcare domain.
- Telehealth / doctor-patient consultation.
- Codex describes a team project and a three-month duration; another historical script source says two months. This conflict is unresolved. Do not publish duration until reconciled.
- Codex lists research, ideation, information architecture, wireframing, design system, prototyping, usability testing and iteration as activities. Resume calls it a team-based UX/UI concept.
- Source material describes desktop/web and mobile, with appointment booking, one-to-one call and chat.
- Intended audience/context includes patients across age groups; the Codex includes 40–70 as a specific age band in one response and other ages elsewhere. Treat target age as unverified.
- Source describes pandemic-era access constraints and interaction difficulties.
- Trust/security concerns are noted.
- Current product status is inconsistent across source snapshots (In Development / concept). Verify before publication.
- AI/agent features are exploratory/proposed only unless production evidence is supplied.

**STAR — safe draft**
- **Situation:** The project explored how patients and doctors could maintain consultation and communication when in-person access was constrained, with interaction and trust as important concerns.
- **Task:** Shape a clear digital consultation experience for patients and clinicians, covering the key steps around appointments and live interaction.
- **Action:** The Codex records research, ideation, information architecture, wireframes, design-system work, prototyping, usability testing and iteration. Resume/source material describes web and mobile experiences and a team-based concept. Confirm Navrang's exact ownership and which deliverables he personally led.
- **Result:** The available source confirms that web and mobile experience concepts were created, but does not provide verified usability outcomes, deployment status, user quotes or business metrics. Present the outcome as design deliverables and learning—not measured impact.

**Before publication collect:** inspect and select the final approved visuals from the original Dribbble shot; confirm that the displayed screens are your work and that you retain permission to reuse them on your website. Also collect exact product name; business/product context; problem statement; role and ownership; team size if publishable; project dates; target users; research methods and sample; key findings; constraints; approved screens and flows; usability test records; current status; outcome evidence; permission to display.

### 5.2 Supporting — My Glucose / CareBuddy

**Known source facts**
- Healthcare / Type 2 diabetes product concept.
- A supplied PDF is titled `CareBuddy – 58 Mobile Screens`.
- Concept connects glucose, meals, sleep, activity and medication data.
- The broader Care Loop / CareBuddy source describes a research hypothesis: people may have multiple health data streams but find it difficult to interpret patterns and translate them into everyday action.
- Research methods discussed include interviews, surveys, diary studies, contextual observation and secondary research. Do not imply these were completed unless participant records and findings are supplied.
- Explainable AI and possible contributing factors are concept directions. Example AI explanations must state uncertainty and must not imply medical diagnosis or treatment recommendations.
- A screen example explicitly notes that the available information cannot determine a single cause.
- Do not use fictional personas, sample diary entries, generated quotes, or illustrative charts as real research findings.

**STAR — safe draft**
- **Situation:** The concept addresses a design hypothesis around fragmented glucose and lifestyle information and the difficulty of understanding context behind glucose patterns.
- **Task:** Explore a mobile experience that brings glucose, meals, sleep, activity and medication into a more understandable view.
- **Action:** The available source documents a 58-screen mobile concept and CareBuddy interaction patterns, including contextual explanations and evidence visibility. Attribute specific work to Navrang only after confirming ownership and scope.
- **Result:** The current evidence supports the existence of a concept and screen set, not clinical validation, user outcomes or health improvements. Describe the design exploration and the questions it is intended to help users investigate.

**Before publication collect:** final public project name (My Glucose vs CareBuddy vs Care Loop); scope and status; concept/client/production classification; exact personal contribution; approved screen set; research completion evidence; medical review status; permissions; safe wording for AI capability.

### 5.3 Supporting — Room Cool

**Source:** https://navrangpanchal.com/design/room-cool  
**Live concept:** https://air-comfort-lab.lovable.app/  
**Project type:** One-day design research and product concept  
**Role:** Product design research — framing, research questions, journey, experiment protocol and success measures  
**Duration:** One day  
**Status:** Validation pending

**Project framing**
Room Cool is a room-cooling investigation and decision-support experience — not an AC remote-control app. It helps people understand uneven indoor temperatures, explore possible causes, test airflow adjustments, and compare comfort observations.

The investigation asks why a bedroom can feel unevenly cooled even when an AC is running. Rather than assuming the appliance is faulty, it examines how airflow, room layout, windows, furniture, settings and daily usage could affect comfort.

**Recorded context**
- Bedroom dimensions: 13′4″ × 10′ × 10′ (approximately 133 sq ft).
- AC: Panasonic CS/CU-KU18YKY-1, 1.5-ton inverter split AC, 2022.
- Five supplied zone readings: AC zone 24°C; floor 24°C; room centre 25°C; window/wall 26°C; bed/sofa 26°C.
- Observed spread across supplied readings: 2°C (24–26°C).
- Position, height, time and instrument for the readings are not yet documented in the source.
- These are user-supplied observations, not a calibrated heat map or proof of a specific cause.

**Users**
- Primary: bedroom occupant, seeking stable comfort where time is actually spent.
- Secondary: household members with different airflow and temperature preferences.
- Expert stakeholder: qualified HVAC technician, consulted only when evidence justifies it.

**STAR — source-grounded**
- **Situation:** A bedroom felt unevenly cooled, with a 2°C spread across five zones, even while the AC was running. The easy assumption would be that the AC was defective.
- **Task:** Understand the room as a system before assuming the appliance was faulty or needed replacement.
- **Action:** Framed research questions, mapped the use journey, listed testable hypotheses, defined success measures and wrote a safe one-day field protocol. The research questions cover measurement locations, time of day, sunlight, occupancy, airflow direction, furniture, curtains, windows, heat gain and settings.
- **Result:** Produced a structured, ready-to-run investigation plan. No final placement decision has been made; evidence is insufficient and requires controlled testing. Numeric result remains “Metric to be validated.”

**Design reasoning and method**
The project reframes “uneven cooling means the AC is defective” into a question about the combination of airflow, heat gain, room geometry, furniture, windows, occupancy, settings and installation.

The mapped journey is: Enter → Set → Cool → Occupy → Sleep / dwell → Review. This avoids treating a brief cold blast as proof of sustained comfort.

Opportunity areas are hypotheses to validate, not established solutions:
- Air path: vane angle, fan speed and safe circulation.
- Heat boundary: window shading at matched times.
- Spatial blockers: furniture or fabric in the air path.
- Control context: settings, doors and occupancy held constant.
- Placement: alternative position only after technician review.
- System condition: expert check only if controlled trials remain uneven.

**Experiment protocol**
1. Observe and question: record the room, AC and five zone readings; reframe the problem.
2. Research and hypothesize: use thermal-comfort standards and airflow studies to decide what to test, not to prove the cause.
3. Baseline: measure the same five named zones at the same time and setpoint.
4. Experiment: change one variable at a time — vane/fan settings, window shade open versus closed, visible obstructions, and with/without a safe portable fan.
5. Analyze and decide: compare conditions rather than isolated numbers; prefer the lowest-risk change that repeatedly improves the occupied zone.
6. Safety boundary: stop at observation and remote settings. Relocation, refrigerant, wiring and mounting work belong to a qualified technician.

**Success measures**
- Smaller spread across the same fixed zones.
- Occupied-zone comfort without drafts.
- Time to stability.
- Repeatability.
- Recorded and controlled context.
- Safe feasibility.

Numeric thresholds are intentionally not invented; they will be set after measurement repeatability is established.

**Interface and design decisions**
- Investigation dashboard: foregrounds the measured spread, study stage, room geometry and zone observations so the next action is visible.
- Thermal map: explicitly labels the display as observed user measurements, not a calibrated heat field; hypotheses remain separate from facts.
- Floor-plan builder: allows room/furniture layout and louver-pitch exploration; the simulation is labelled a conceptual proxy, not an engineered prediction.
- Experiment runner: fixes variables, runs a timed cycle, records comfort and draft manually, and compares the delta against baseline.

**Available visual assets from the live case study**
- Cover: `https://navrangpanchal.com/__l5e/assets-v1/50ec67c6-d708-406f-839b-81b2d0f1ca14/room-cool-cover.jpg`
- Design flow board: `https://navrangpanchal.com/__l5e/assets-v1/31178dce-f088-4e84-8aec-94dc6e6bf11d/room-cool-board.jpg`
- Investigation dashboard: `https://navrangpanchal.com/__l5e/assets-v1/3927fe17-0713-4716-9c72-b928108e1ef4/room-cool-s1.jpg`
- Thermal map: `https://navrangpanchal.com/__l5e/assets-v1/918c81fa-d90d-425f-8943-f3d007bb82bb/room-cool-s2.jpg`
- Floor-plan builder: `https://navrangpanchal.com/__l5e/assets-v1/84319d57-f8e0-4593-95b1-0302b9db82e1/room-cool-s3.jpg`
- Airflow experiment runner: `https://navrangpanchal.com/__l5e/assets-v1/8ef99091-711a-4b80-9bd8-edfa4c602545/room-cool-s4.jpg`

**Learning and next steps**
- Learning: do not optimize the appliance in isolation; understand the room as a thermal-experience system.
- Improvement: document reading position, height, time and instrument so measurements are comparable.
- Next: run controlled trials, record the spread for each option, and escalate equipment questions to a qualified technician.
- Future opportunity: compare current, alternative and proposed AC positions with measured evidence, then choose the lowest-risk change that works repeatedly.

**Before/after integrity**
The live case study labels before-state and after-state visuals “To be added.” Do not fabricate a before/after outcome or imply the experiment has been completed.

**Publication note:** The live case study contains a telephone CTA. Do not copy that number into the new personal-brand website without separate public-contact approval.

## 6. Four supplied video embeds

The user supplied four actual YouTube embed URLs on 2026-11-28. These replace the previously missing-video placeholders. Preserve the supplied order and project mapping:

1. **Landing Page Video** — homepage / Personal hero introduction  
   Embed: `https://www.youtube.com/embed/CyYU6rV1ajs`
2. **Project 01: RoomCool** — RoomCool case-study walkthrough  
   Embed: `https://www.youtube.com/embed/qiSAP6hxzCE`
3. **Project 02: Telehealth Video Call** — flagship Telehealth case-study walkthrough  
   Embed: `https://www.youtube.com/embed/ZFYXFApNgU0`
4. **Project 03: AssistU** — AssistU hackathon project walkthrough  
   Embed: `https://www.youtube.com/embed/0WNZgTmM-gE`

Use responsive 16:9 iframe embeds with descriptive `title`, `loading="lazy"`, `allowfullscreen`, and appropriate `allow` and `referrerpolicy` attributes. Do not autoplay. Provide accessible captions/transcripts where available and verify each video’s public visibility, playback, ownership/permission and caption quality before production launch.

**Content architecture update:** AssistU is now represented by a supplied project video. Do not invent a full AssistU case study, role, team contribution, hackathon result or outcomes from the video URL alone; review the video and supporting project evidence before writing those claims. My Glucose remains a case-study candidate but no video URL was supplied for it.

## 7. Visual design system

### Art direction
Premium editorial, minimal, calm, human, strategic, trustworthy, modern and thoughtful. Show craft through composition, typography, rhythm and case-study storytelling—not decoration.

Avoid: dominant black/dark mode, excessive electric blue, sterile clinic imagery, generic SaaS landing-page style, generic three-column cards, glassmorphism, noisy gradients, cursor glow, heavy parallax, giant type, circular avatar template, and copied reference layouts.

### Colour tokens
Use CSS variables. Suggested starting values (recommendations, not previously user-specified exact hex values):
```css
:root {
  --color-canvas: #F5F3EE;
  --color-surface: #FFFFFF;
  --color-surface-soft: #ECEAE4;
  --color-ink: #242A31;
  --color-ink-muted: #606A73;
  --color-ink-subtle: #7B858D;
  --color-brand: #315FEA;
  --color-brand-soft: #E8EDFF;
  --color-border: #DCDDD8;
  --color-success: #2E765D;
  --color-warning: #A56A25;
  --color-danger: #B64C4C;
}
```
Electric blue is a selective accent, not a dominant page fill. Avoid pure black as the dominant surface or text colour.

### Typography
Recommendation: `Manrope` for headings and `Inter` for body/UI, with robust system fallbacks. If licensing/network dependency is a concern, self-host licensed font files or use system fallbacks. Keep type editorial but restrained.
- Display: 56–72px desktop, 40–48px mobile; use sparingly.
- H1: 52–64px desktop, 38–44px mobile.
- H2: 36–44px desktop, 30–34px mobile.
- H3: 22–28px.
- Body: 16–18px, line-height 1.55–1.7.
- Caption: 12–14px.
- Use readable measure, strong hierarchy and left-aligned long-form text.

### Geometry and components
Recommendations:
- Content max width: 1200–1280px.
- Main grid: 12 columns desktop; 6 tablet; 4 mobile.
- Spacing base: 4px; common steps 8, 12, 16, 24, 32, 48, 64, 96, 120.
- Card radius: 18–24px; media frame radius 20–28px; buttons 999px or 12px depending on visual hierarchy.
- Borders: 1px subtle neutral.
- Shadows: very soft and rare; prefer tonal separation.
- Shapes: clean rectangles with occasional rounded media frames; no arbitrary blobs or circles as decorative filler.
- Layout: asymmetric editorial compositions, large project media, deliberate negative space, clear grid alignment.

### Motion
- 160–240ms transitions, ease-out.
- Subtle reveal/opacity/translate only when it supports orientation.
- Respect `prefers-reduced-motion`.
- No scroll hijacking, cursor glow, heavy parallax, or autoplaying background video.

## 8. Content and media system

CMS project schema:
- `slug`, `title`, `shortDescription`, `domain`, `projectType`
- `role`, `timeframe`, `status`, `teamContext`
- `situation`, `task`, `actions[]`, `resultOrLearning`
- `users`, `constraints`, `researchMethods`, `evidence[]`
- `designDecisions[]`, `deliverables[]`, `media[]`
- `permissions`, `sourceRefs`, `lastVerifiedAt`, `publicationStatus`

Each claim should have a source reference, evidence status, permission state and approval date in the editorial workflow.

Media:
- Use only supplied/approved project visuals.
- Strip patient/customer data, internal URLs, credentials, API keys and confidential details.
- Mark reconstructions and concept screens accurately.
- Use descriptive filenames, responsive image sizes, modern formats and meaningful alt text.
- No synthetic portrait resembling Navrang.

## 9. Personal photography and passion content

The personal portrait supplied on 28 November 2026 is **private by default and not approved for public use**. Do not use it in the public prototype, mockups, or production site unless Navrang explicitly approves it.

Do not generate a substitute human portrait that could be mistaken for Navrang.

Passion topics recorded in the Codex:
- Sketching
- Travel
- Gaming

The Codex does not provide public-ready stories, quotes, photographs or videos for these interests. Use typographic text and a restrained “more soon”/editorial placeholder, or hide the section until authentic media and copy are supplied. Do not invent anecdotes.

## 10. Resume, social links and contact

### Social
- Website: https://www.navrangpanchal.com/
- LinkedIn: https://www.linkedin.com/in/navrangpanchal-idea/
- Dribbble: https://dribbble.com/navrangpanchal/

Links are supplied by Navrang but must be checked before publication.

### Resume
A one-page healthcare-focused resume was found in the Library: `Navrang_Panchal_Resume_Healthcare_Updated.pdf` (14 Nov 2026). It includes a public phone number and email. A later resume-audit conversation/file may supersede it; the latest approved public PDF and permission to distribute must be confirmed. Do not embed the older resume automatically. Use a disabled/hidden Resume CTA until a final approved file is selected.

### Contact
A contact email appears in the 14 Nov resume (`nine.colour@gmail.com`) and a phone number appears there, but do not publish either until Navrang explicitly approves them for public website use. Do not activate a form until its destination, privacy notice, spam protection and notification workflow are configured and tested. Recommended fields: name, email, company (optional), project type (optional), message. Phone should remain optional or omitted.

## 11. LinkedIn and professional brand alignment

Accessible LinkedIn strategy deck (12 Nov 2026) defines the unifying positioning:
**“I make complex healthcare and enterprise workflows easier to understand, navigate and act on.”**

Three-part trust system:
- Who I am: senior product designer focused on healthcare UX, SaaS and complex workflows.
- How I think: beyond screens to workflows, data relationships, edge cases and the people using the system.
- Why I matter: connect usability, system behaviour and delivery realities to create clearer product experiences.

Content pillars:
1. How I think — workflow reasoning, trade-offs, prioritisation and decision logic.
2. What I notice — friction in EHRs, connected health, data-rich interfaces and handoffs.
3. What I build — case-study fragments from Telehealth, My Glucose, RoomCool and enterprise UI.
4. What I experiment with — AI-assisted insights, wearable data, haptic support and explainability.
5. What I believe — accessibility, clarity, human oversight and design-to-delivery alignment.

The deck states no account-specific LinkedIn analytics or historical post URLs were available. Do not claim reach, engagement or audience growth. Keep website copy aligned with the latest approved LinkedIn headline/About and resume.

## 12. Technical implementation requirements

Recommended stack: semantic HTML/CSS/JS for a static prototype; for production, use a maintainable component-based framework such as React/Next.js or equivalent, with a lightweight CMS only if ongoing case-study editing requires it. The platform is not yet selected.

Requirements:
- Responsive mobile-first layout.
- Semantic landmarks and logical heading order.
- Keyboard-operable navigation, menus and controls.
- Visible focus indicators.
- WCAG 2.2 AA contrast target.
- Proper labels, validation and error states.
- Touch targets appropriate for mobile.
- Reduced-motion support.
- Optimised images, lazy loading and minimal JS.
- Unique title/meta description per page.
- Open Graph metadata, canonical URLs, sitemap.xml and robots.txt.
- Structured data only for accurate facts.
- Privacy-aware analytics only after approval.
- No external embeds loaded until consent/privacy policy is decided where required.

## 13. SEO foundations

Suggested homepage title:
`Navrang Panchal — Senior Product Designer | Healthcare UX & SaaS`

Suggested meta description:
`Navrang Panchal is a Senior Product Designer focused on healthcare, HealthTech and enterprise SaaS. Explore selected work, product thinking and case studies.`

Primary terms to use naturally:
- Senior Product Designer
- Healthcare UX
- HealthTech Product Design
- Enterprise SaaS UX
- Complex Workflow Design
- Telehealth UX
- Interaction Design
- Design Systems

Do not keyword-stuff or claim expertise beyond resume and project evidence.

## 14. Publication gates and unresolved inputs

The following items remain open and must be collected or approved before launch:
1. Upload the supplied final PDF and DOCX to production asset storage and verify both downloads.
2. Confirmed career chronology and role titles against that resume.
3. Telehealth project duration conflict (three months in completed Codex vs two months in a later historical script), exact role, current status, product naming and evidence.
4. My Glucose / CareBuddy / Care Loop final public name, scope, role, research completion and asset permissions.
5. RoomCool is now source-verified from its live case study. The five readings are supplied observations; position/height/time/instrument remain undocumented. Controlled validation, repeatability, before/after visuals and any final placement decision remain pending.
6. Four final video files or URLs and captions/transcripts; only video-script briefs are currently available for hero and Telehealth, not verified embeds.
7. Authentic passion stories/photos/videos.
8. Approved portrait decision (currently private / not approved).
9. Approved public email/contact destination and form workflow.
10. Verification of LinkedIn, Dribbble and project URLs.
11. Domain registrar/hosting/build platform access and deployment permissions.
12. Analytics, privacy and cookie requirements.

### Explicitly inaccessible / not found in the audited sources
- No verified video embed URLs were found.
- Final resume supplied in PDF and DOCX on 28 November 2026; website download permission is established by the user's request.
- The completed 15-answer Codex is accessible. Telehealth has partial detail; My Glucose has separate supporting source material; RoomCool's live case study has now been reviewed and its research framing, readings, protocol, decisions and six image assets are available.
- A dedicated standalone My Glucose and RoomCool questionnaire pair was not located in the search results. Their source files/previous conversations may exist elsewhere, but are not established as accessible in this audit.
- The latest LinkedIn profile live content and account-specific analytics were not accessible; the brand strategy deck is available.
- No approved portrait or public passion media are available.

## 15. Build and approval workflow

**Stage A — Preview:** use the HTML prototype; video embeds are supplied; resume PDF/DOCX downloads are supplied; only remaining media/contact items without approval stay placeholders or inactive.  
**Stage B — Review:** Navrang requests design/copy changes. Update this specification and preview.  
**Stage C — Approval:** obtain explicit written approval of design, content, assets and build target.  
**Stage D — Implementation:** send one consolidated implementation brief to the selected authorized builder (Lovable or equivalent) to minimize iterations.  
**Stage E — QA:** verify desktop/tablet/mobile, accessibility, links, downloads, forms, SEO, performance and privacy.  
**Stage F — Publish:** only after separate explicit publication authorization.

Never interpret “build my prototype” as permission to publish externally.