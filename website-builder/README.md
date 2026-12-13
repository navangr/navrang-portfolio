# Navrang Work — Website Workspace

This is the isolated source workspace for the `navrang.work` personal brand website.

## Scope
- Vercel project: `navrang-work`
- Vercel root directory: `website-builder`
- GitHub branch: `website/navrang-work`
- Existing `www.navrangpanchal.com` website and its hosting configuration are out of scope.

## Files
- `index.html` — standalone website preview / implementation entry point.
- `GLOBAL_PERSONAL_BRAND.md` — approved brand direction and content foundations.
- `ASSET_PERMISSION_CHECKLIST.md` — asset and publication permissions.
- `PROJECT_EVIDENCE_GUARDRAILS.md` — case-study evidence and claims guardrails.

No DNS changes or custom-domain attachment are performed by this workspace setup.

## Responsive layout standards
The homepage uses a mobile-first sizing pass with these reference widths:
- Small mobile: 320–380px
- Mobile: 381–640px
- Tablet: 641–850px
- Compact desktop: 851–1024px
- Desktop: 1025px and above

Layout rules:
- Fluid content gutters and section spacing; maximum content width remains 1200px.
- Single-column hero and project cards at tablet/mobile widths.
- Two-column content grids collapse to one column on narrow mobile.
- Responsive typography uses `clamp()`; images and media stay within their containers.
- Interactive links and controls retain at least 44px target height, with 48px primary buttons on mobile.
- Visible keyboard focus and reduced-motion handling are retained.

## GitHub review and commit hygiene
To keep future changes reviewable in GitHub:
1. Commit one logical concern at a time (for example, responsive layout, content, assets, or a distinct component).
2. Avoid mixing generated assets, content rewrites, and CSS refactors in one commit.
3. Prefer focused file-level changes and descriptive commit messages.
4. For large files, use the changed-files list and diff search to inspect relevant selectors or sections; GitHub may collapse large diffs automatically.
5. Do not split a single atomic file change into artificial commits solely to reduce the displayed diff.
6. Keep all work for this site on `website/navrang-work` and inside `website-builder/`. Do not merge to `main` or alter the existing `www.navrangpanchal.com` project.
