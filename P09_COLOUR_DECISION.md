# Screenshot-led portfolio theme decision
**Owner:** Navrang Panchal  
**Updated:** 30 November 2026  
**Applies to:** independent GitHub/Vercel portfolio, branch `project/personal-brand-website-workspace`

## Current approved direction
The latest visual direction is a **light editorial portfolio by default**, based on the user-supplied 30 November 2026 reference screenshot. The palette uses a cool blue-to-mint background, charcoal typography, muted grey supporting text, a dark primary action, a white secondary action, and a minimal outlined crescent theme control.

This 30 November decision supersedes the earlier P09 dark-navy / lime default recorded on 28 November. Dark mode remains available as an explicit user preference; it is not the default.

## Light theme tokens
| Token | Value | Use |
|---|---|---|
| Canvas | `#EAF0F8` | Base canvas |
| Background glow | `rgba(216,231,248,.85)` | Cool blue upper-left atmosphere |
| Background glow | `rgba(220,243,236,.76)` | Soft mint upper-right atmosphere |
| Surface | `#F9FBFD` | Cards and content surfaces |
| Secondary surface | `#DDE8F0` | Secondary surfaces |
| Primary text | `#18181B` | Headlines and primary UI text |
| Supporting text | `#52525B` | Paragraphs and descriptions |
| Muted text | `#71717A` | Eyebrows, captions and metadata |
| Border | `#D7E0E7` | Subtle dividers and borders |
| Primary button | `#18181B` / `#FAFAFA` | Charcoal fill / white label |
| Secondary button | `#FFFFFF` / `#18181B` | White surface / charcoal label |

## Dark theme tokens
| Token | Value | Use |
|---|---|---|
| Canvas | `#09090B` | Dark canvas |
| Surface | `#18181B` | Cards and controls |
| Secondary surface | `#27272A` | Secondary panels |
| Primary text | `#F4F4F5` | Headlines and primary text |
| Supporting text | `#A1A1AA` | Paragraphs and descriptions |
| Muted text | `#71717A` | Captions and metadata |
| Border | `#3F3F46` | Borders and dividers |
| Primary button | `#F4F4F5` / `#18181B` | Pale fill / charcoal label |

## Typography
- Display headings: **DM Serif Display**, with Georgia/serif fallback, used for the main hero and case-study hero titles.
- Body and interface: **Manrope**, with system sans-serif fallbacks.
- Preserve the existing type scale, spacing, responsive layout and content hierarchy.

## Theme control behaviour
- Light mode shows a fine outlined crescent moon.
- Dark mode shows a sun symbol.
- The control is circular, understated and keyboard-focusable.
- Theme choice persists with local-storage key `navrang-theme`.
- The document theme-colour meta tag updates to match the selected theme.
- Light mode is the default when no saved preference exists.

## Reference and reuse boundary
The supplied screenshot is the primary visual reference for palette, contrast, button treatment, editorial display type and moon icon. The supplied URL `https://divyanshgupta.net/` is for visual inspection only. Do not copy the reference person's identity, name, biography, writing, project content or proprietary assets.

## Asset and privacy boundary
This styling decision does not grant new permission for personal photography, project screenshots, client materials or employer assets. Keep the existing asset and permission register authoritative.

## Deployment boundary
This decision applies only to the independent GitHub/Vercel portfolio. Do not connect, modify, upload to, hotlink, or send requests to `navrangpanchal.com` as part of this change.
