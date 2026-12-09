# Nusrat Jahan Ankhi: Portfolio Design

Date: 2026-12-09 | Status: awaiting approval | Size: small project

## Intent and why
A personal portfolio for **job applications**, led by the identity **Full-Stack Developer**. Reference feel: mskc.iam.bd and sarthak-sharma-portfolio (editorial, numbered sections, sticky nav). Recruiters should see "full-stack developer, works at Sky Tech Solutions (Marketorr)" first, then proof (projects), then research and learning.

## Goals
- Full-stack developer is the loudest message on the page.
- Fast to scan; works on mobile; CV downloadable.
- Live on a free URL.
- Built on Laravel + Inertia (the user's chosen stack).

## Non-goals / anti-goals
- No company/client project showcase (user's decision). Only the **role** at Sky Tech is shown, not its projects.
- No phone number or home address published (privacy; in the CV only).
- No admin panel, database, or auth.
- Must not look like a generic template.

## Constraints
- Local: PHP 8.4, Composer 2.10, Node 24.
- Free hosting; Vercel/Netlify/GitHub Pages cannot run PHP.
- Content must come only from the CV, the GitHub profile and what the user said. Nothing invented.

## Approaches considered
1. **Render free tier, Docker, full Laravel + Inertia** (default, my pick). Full stack works; free URL; cold start of about 30-50 s after 15 min idle.
2. Free PHP shared host (InfinityFree-style). No cold start, but slow, no SSH, limits, fiddly deploys.
3. Static export. Inertia does not static-host properly; defeats the point of the stack.
The user did not pick; option 1 applied as the declared default.

## Design (my calls, changeable)
- **Stack:** Laravel + Inertia + React + Tailwind. No DB; content lives in one PHP data file served as Inertia props. Single page with anchor sections.
- **Section order:** Hero (name, "Full-Stack Developer at Sky Tech Solutions", Contact / GitHub / CV buttons) -> Experience (Intern, 3 months -> Full-Stack Developer, permanent from December 2026) -> Skills (Laravel, Inertia, PHP, JavaScript, TypeScript, Vue, Python/Flask, MySQL, SQLite, Git; ML stack grouped separately) -> Projects (Book Reads Archive, Healthcare Appointment System, 4mC Prediction Web App, Diabetes Classification, Rokomari manual testing) -> Research (DenseViT, IEEE DOI 10.1109/QPAIN69676.2026.11546357; CNN-BiLSTM, IDAA 2025) -> Certification (Machine Learning with Python, EDGE) -> Education and awards -> Contact + social links (LinkedIn, GitHub, Facebook, Instagram, email).
- **Look:** editorial, numbered sections (01, 02...), sticky nav, dark/light toggle, subtle motion with a reduce-motion respect. Palette and fonts are my choice.
- **Hosting:** Dockerfile + render.yaml; the user connects the GitHub repo to Render (needs her login).
- **Contact:** email link plus social links; no form, so no mail setup.

## Left to the builder
Exact palette, typography, animation details, Dockerfile specifics, SEO/OG tags.

## Open items needed from the user (not blocking the build)
- Profile photo (else a tasteful initials/monogram hero).
- EDGE certificate year/link.
- Live/GitHub links for the listed academic projects (only the public repos found: MRI_Brain_Tumor_Prediction, Diabetes-Classification-with-ML).
- Whether to put the Sky Tech employment start/permanent dates on the page exactly as stated.
