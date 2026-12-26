# Project memory

## Product intent & audience

- Digital agency portfolio site ("VectorVibe") focused on websites and business building; targets potential clients evaluating the agency.
- Sections include: hero, projects showcase, "Concept Labs", "OpsIntegrity Labs" (case-study style work), and a contact section (section 5) with an email link.

## Brand personality & voice

- Brand name "VectorVibe" with tagline "Websites & Business Building" (brand uses pipe separator: `VectorVibe | Websites & Business Building`).
- Studio identity: dark, editorial, cinematic — bold and experimental rather than corporate.

## Visual design & UX direction

- Full-site dark editorial look: black background with hot-pink accent color (from a user-provided reference design), replacing an earlier monochrome developer-directory style.
- Vertical navigation; cinematic hero with orbiting portrait visual.
- Animated project showcases: projects use animated mockup previews; Concept Labs cards feature continuously moving visual systems; OpsIntegrity Labs has animated "scanning" details with selectable case studies.
- Responsive layouts across breakpoints; production-grade polish, non-cookie-cutter.

## Decisions, constraints & rationale

- Rebuilt the entire site's presentation around the user-supplied reference (black + hot-pink editorial studio aesthetic) while keeping existing project and audit content.
- Tab title is "VectorVibe | Websites & Business Building"; no other code overrides the document title, so it applies globally.
- Contact email updated to `vectorvibe101@gmail.com` in section 5 (contact section) and footer, including clickable mailto links; replaces the earlier hello@vectorvibe.in.
- Spelling quirk: user once wrote "Buisness"; normalized to "Business" — prefer the user's exact spelling if corrected back.
- Stack per `.bolt/prompt`: Vite + React, JSX, Tailwind, lucide-react, `@/` alias; no extra UI/icon packages added.

## Open questions & assumptions

- Assumed the pipe-separated title format is intended site-wide branding; favicon and meta description not yet updated.
- Whether other branding surfaces (logo, footer, og:title) should match the new name is unconfirmed.
- Exact pink shade and motion timing are inferred from the reference image; user hasn't confirmed specific values.
- Whether the new Gmail address should also appear in metadata (e.g. og/email meta) or other pages is unconfirmed.