# P09 · Colour Decision
**Owner:** Navrang Panchal  
**Updated:** 29 November 2026  
**Website:** Independent GitHub/Vercel portfolio preview

## Current direction
A mobile-first, editorial portfolio using a deep blue-black canvas, warm off-white light theme, charcoal ink and one defining accent: Royal Blue. The full site supports a persistent light/dark theme preference.

## Core palette
| Token | Dark theme | Light theme | Application |
|---|---|---|---|
| Main background | #0C1729 | #F4F2ED | Page canvas |
| Secondary surface | #142238 | #FFFFFF | Navigation, cards and reading surfaces |
| Raised surface | #1B2B41 | #E9E7E1 | Secondary cards, chips and inset areas |
| Primary text | #F4F2ED | #1A1C1C | Headings and body emphasis |
| Secondary text | #CCD4DE | #454D55 | Paragraphs and supporting content |
| Muted text | #A5B1C0 | #66717B | Captions and metadata |
| Brand accent | #1E50FF | #1E50FF | Primary CTAs, active nav marker, links, focus and interaction states |
| Divider | #2B3B50 | #D8D8D2 | Borders and separators |

## Colour rule
- Royal Blue **#1E50FF** is the only brand accent across the complete website, including all page backgrounds, footer treatments, SVG case-study graphics, navigation states and interaction accents.
- Retire the previous lime/yellow-green accent. Do not introduce a second lime token or restore a lime footer.
- Use white text on Royal Blue surfaces. Use Royal Blue for small text only on light backgrounds; on the dark canvas use readable light text and reserve Royal Blue for fills, borders, focus rings and non-text accents.
- Use charcoal **#1A1C1C** as the primary ink on light surfaces and deep navy **#0C1729** for dark CTA surfaces where needed.
- Keep contrast, visible keyboard focus, 44px minimum touch targets and reduced-motion support.

## Header and information architecture
Follow the homepage sequence in the primary navigation:
1. About — personal design perspective and background
2. Interests — sketching, travel and gaming
3. Work — flagship Telehealth Video Call, My Glucose / CareBuddy, and RoomCool
4. Videos — supplied project and introduction videos
5. Approach — understand, structure, explore and refine
6. Capabilities — product/workflow design, research/structure, systems/delivery and tools
7. Experience — separate career and education page
8. Contact — high-emphasis “Let's talk” CTA

Keep the logo as the home link, use a responsive menu on tablet/mobile, and keep the theme switch in the persistent header. The mobile drawer must close after a selection, outside click or Escape key.

## Theme behaviour
- Persist the selected theme as `navrang-theme` in local browser storage.
- If no saved preference exists, initialise in light mode to match the supplied full-page reference. The user can switch to dark mode at any time.
- Keep the selected theme when navigating between homepage and Experience page.
- Update the colour-scheme metadata and toggle's accessible label/state when switching.
- Ensure shared components and section styles change together; the Royal Blue contact footer remains consistent in both themes.
- Respect `prefers-reduced-motion`.

## Interaction direction
- Site-wide motion language: reference the movement, hover feedback, cursor response and magnetic control feel of https://www.art-yakushev.com/ without copying its content, visuals or identity.
- Intro presentation: use a chaptered, scroll-led narrative progression informed by https://opportunity.waltonfamilyfoundation.org/; use https://podium.global/ as a secondary reference for concise hover and active states.
- Footer interactions: subtle button lift, arrow-disc rotation, and social-link lift; all effects are disabled or reduced under reduced motion.
- Keep all interaction behaviour original to the portfolio, keyboard accessible and mobile-safe.

## Photography / permission
- Existing site assets remain unchanged.
- Do not add, replace, expose or externally host personal images without separate approval.

## Deployment boundary
This update applies only to the independent GitHub/Vercel portfolio. Do not connect, modify, upload to, hotlink, or send requests to navrangpanchal.com.
