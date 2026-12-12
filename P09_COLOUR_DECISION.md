# Portfolio visual system decision
**Owner:** Navrang Panchal  
**Updated:** 12 December 2026  
**Applies to:** independent GitHub/Vercel portfolio, branch `project/personal-brand-website-workspace`

## Current approved direction
The controlling direction is a **black-only monochrome theme** with a single Apple-style sans-serif font system across the complete website. This is the latest explicit user instruction and supersedes all earlier light editorial, blue/mint, navy/lime, serif/sans pairings and theme-toggle experiments.

## Colour tokens
| Token | Value | Use |
|---|---|---|
| Canvas | `#050505` | Main page background |
| Surface | `#101010` | Cards and content surfaces |
| Raised surface | `#181818` | Secondary panels and controls |
| Primary text | `#F5F5F7` | Headlines and primary UI text |
| Supporting text | `#A1A1A6` | Paragraphs and descriptions |
| Muted text | `#77777D` | Captions and metadata |
| Border | `#29292D` | Dividers and borders |
| Focus / high-contrast action | `#F5F5F7` | Visible keyboard focus and primary action |

No chromatic accent colours, coloured gradients, blue/mint/lime/yellow/teal states or light-theme surfaces. Project photography and source artefacts remain authentic; the interface chrome and typography are monochrome.

## Typography
Use one system stack everywhere:

```css
font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif;
```

Do not load Google Fonts, Fontshare or other remote font files. Headings, body text, labels, controls and navigation all use the same stack; hierarchy comes from size, weight, spacing and line-height rather than a second typeface.

## Interaction and accessibility
- Keep the theme permanently monochrome; do not offer a light/dark colour toggle.
- Preserve keyboard-operable navigation and controls.
- Maintain a high-contrast visible focus outline.
- Respect `prefers-reduced-motion`.
- Keep existing responsive behaviour and semantic structure.

## Scope and deployment boundary
This decision applies only to the independent GitHub/Vercel portfolio and its Preview deployment. Do not connect, modify, upload to, hotlink, or route requests to `navrangpanchal.com`. Do not deploy to Production.

## Superseded decisions
The 28 November navy/lime palette and 30 November light blue-to-mint editorial palette, including DM Serif Display/Manrope and any theme toggle, are historical and no longer controlling. This 12 December 2026 decision is the single source of truth for the visual system.
