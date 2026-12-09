# Nusrat Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A single-page job-hunting portfolio for Nusrat Jahan Ankhi, led by "Full-Stack Developer", deployed free.

**Architecture:** Laravel serves one route (`/`) that renders an Inertia React page. All content is one PHP array in `config/portfolio.php`, passed as props. No database. Tailwind for styling. Docker image deployed on Render's free tier.

**Tech Stack:** Laravel (latest), inertiajs/inertia-laravel, React + `@inertiajs/react`, Vite, Tailwind CSS, PHPUnit (Laravel default) for feature tests.

**Spec:** `docs/superpowers/specs/2026-12-09-portfolio-design.md`

## Global Constraints

- Project root is `d:\Nusrat Portfolio`; scaffold into it (the `docs/` folder already exists, keep it).
- No database: `.env` uses `SESSION_DRIVER=file`, `CACHE_STORE=file`, `QUEUE_CONNECTION=sync`; no migrations are needed to boot.
- Content only from the CV, the GitHub profile and the user's statements. Nothing invented.
- Do NOT publish phone number or home address anywhere.
- Do NOT show company/client projects; only the role at Sky Tech Solutions (Marketorr) is shown.
- Headline identity: "Full-Stack Developer".
- Public email: nusratj.ankhi@gmail.com. Links: github.com/Nussssu, linkedin.com/in/nusrat-jahan-ankhi-853290382/, Instagram `nusrat_ankhi`, Facebook share link `https://www.facebook.com/share/1KwRu5hW1h/`.
- Publications exact: DenseViT (DOI 10.1109/QPAIN69676.2026.11546357); CNN-BiLSTM (IDAA 2025).
- Respect `prefers-reduced-motion`; dark/light toggle persists in `localStorage`.
- Free hosting target: Render (Docker). Hosting login steps are done by the user.

## Review Focus

- Photo missing: hero must render a monogram ("NA"), not a broken image.
- Optional links missing (project live link, certificate link): no empty `<a>`; the link is simply omitted.
- Very narrow (320px) screens: nav collapses to a menu; no horizontal scroll.
- JavaScript-disabled / first paint: dark-mode flash must be avoided (theme applied before React mounts).
- Render cold start: `/up` health route responds 200 without touching a DB.

---

### Task 1: Scaffold Laravel + Inertia + React + Tailwind

**Files:**
- Create: whole Laravel skeleton in `d:\Nusrat Portfolio` (via Composer), `resources/js/app.jsx`, `resources/views/app.blade.php`, `app/Http/Middleware/HandleInertiaRequests.php`, `resources/js/Pages/Home.jsx`
- Modify: `bootstrap/app.php` (register Inertia middleware), `routes/web.php`, `vite.config.js`, `.env`
- Test: `tests/Feature/HomePageTest.php`

**Interfaces:**
- Produces: route `GET /` named `home` rendering Inertia component `Home` with prop `content` (array); `.env` without DB dependence.

- [ ] **Step 1: Write the failing test** `HomePageTest::test_home_renders_inertia_home_component`: GET `/` -> 200, `assertInertia(fn ($p) => $p->component('Home')->has('content'))`.
- [ ] **Step 2: Scaffold** with `composer create-project laravel/laravel` into a temp dir, then move its contents into the project root (do not delete `docs/`). `git init`.
- [ ] **Step 3: Run test, expect FAIL** (`php artisan test --filter=HomePageTest`).
- [ ] **Step 4: Install Inertia** (`composer require inertiajs/inertia-laravel`, `php artisan inertia:middleware`, register it in `bootstrap/app.php`), `npm i react react-dom @inertiajs/react @vitejs/plugin-react tailwindcss @tailwindcss/vite`; configure `vite.config.js`; `app.blade.php` with `@viteReactRefresh @vite @inertiaHead @inertia`; `app.jsx` resolves `./Pages/**/*.jsx`. Route `/` returns `Inertia::render('Home', ['content' => config('portfolio')])` (config file arrives in Task 2; use `[]` until then).
- [ ] **Step 5: Run test, expect PASS**; run `npm run build` and expect success.
- [ ] **Step 6: Commit** `chore: scaffold laravel inertia react tailwind`.

### Task 2: Content file and typed props

**Files:**
- Create: `config/portfolio.php`
- Modify: `routes/web.php`
- Test: `tests/Feature/PortfolioContentTest.php`

**Interfaces:**
- Produces: `config('portfolio')` array with keys `name`, `role`, `company`, `tagline`, `email`, `socials` (list of `{label,url}`), `experience` (list of `{title,org,period,summary}`), `skills` (list of `{group,items[]}`), `projects` (list of `{title,stack[],points[],url?}`), `research` (list of `{title,venue,doi?,points[]}`), `certifications` (list of `{title,issuer,url?}`), `education` (list of `{school,degree,period,result}`), `awards` (list of string), `cvUrl`.

- [ ] **Step 1: Write failing tests** in `PortfolioContentTest`: `name === 'Nusrat Jahan Ankhi'`; `role === 'Full-Stack Developer'`; no value anywhere in the array or rendered page matches a Bangladeshi mobile-number pattern or the home-address words (stored rot13 in the test so the repo never contains them); `research[0].doi === '10.1109/QPAIN69676.2026.11546357'`; no project title is any of `HomeTech, SKy-Square, Meena-IVF-Redesign, PTI_Development, Freelencer-Summit-Bangladesh2026, Summit_bd, marketorr`; `experience[0].org` contains `Sky Tech`.
- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Write `config/portfolio.php`** from the CV exactly as in the spec's section order. Experience: Full-Stack Developer, permanent from December 2026; earlier 3-month internship. Projects: Book Reads Archive, Intelligent Healthcare Appointment System, 4mC Site Prediction Web Application, Diabetes Classification using Machine Learning, Web Application Testing - Rokomari.com (bullets paraphrased from the CV, same facts). Certification: "Machine Learning with Python", issuer "EDGE", no url yet. Point route `/` at `config('portfolio')`.
- [ ] **Step 4: Run, expect PASS.**
- [ ] **Step 5: Commit** `feat: portfolio content config`.

### Task 3: Layout, theme, nav, hero

**Files:**
- Create: `resources/js/Layouts/Site.jsx`, `resources/js/Components/Nav.jsx`, `Hero.jsx`, `ThemeToggle.jsx`, `Monogram.jsx`, `resources/css/app.css`
- Modify: `resources/views/app.blade.php` (inline script sets `dark` class from `localStorage` before paint), `resources/js/Pages/Home.jsx`
- Test: `tests/Feature/HomePageTest.php` (add), plus a browser check (below)

**Interfaces:**
- Consumes: `content` prop from Task 2.
- Produces: `Site` layout wrapping children with sticky `Nav` (links to `#experience #skills #projects #research #education #contact`) and `ThemeToggle`; `Hero({content})` shows name, role headline "Full-Stack Developer", "at {company}", buttons Contact (mailto), GitHub, CV; `Monogram({name})` returns initials.

- [ ] **Step 1: Add failing test**: rendered page props include `content.cvUrl`; `GET /cv.pdf` returns 200 `application/pdf` (copy a `public/cv/Nusrat-Jahan-Ankhi-CV.pdf` placeholder is NOT allowed: the route must 404 until the user supplies the file, and the Hero hides the CV button when `cvUrl` is null). Test both states.
- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Implement** the components. Editorial style: large heading, numbered section labels via a `SectionHeading({n,title})` helper used from Task 4. Reduced-motion: wrap transitions in `motion-safe:`. Palette: warm neutral background, one teal accent, both modes. Fonts via system stack + one Google font loaded with `font-display: swap`.
- [ ] **Step 4: Run tests, expect PASS; `npm run build` OK.**
- [ ] **Step 5: Browser check** (use browser-automation skill): load the page at 1280px and 320px; no console errors, no horizontal scroll, toggle persists after reload.
- [ ] **Step 6: Commit** `feat: layout, nav, hero, theme`.

### Task 4: Content sections

**Files:**
- Create: `resources/js/Components/Section.jsx`, `Experience.jsx`, `Skills.jsx`, `Projects.jsx`, `Research.jsx`, `Education.jsx`, `Contact.jsx`
- Modify: `resources/js/Pages/Home.jsx`
- Test: `tests/Feature/PortfolioContentTest.php` (add rendering-level assertions through props), browser check

**Interfaces:**
- Consumes: `content.*` lists from Task 2; `SectionHeading` from Task 3.
- Produces: each component takes `{items}` (or `{content}` for Contact) and renders nothing for an empty list; a link element renders only when its `url`/`doi` exists (DOI link is `https://doi.org/{doi}`).

- [ ] **Step 1: Failing test**: add a research item with no `doi` in a test config override and assert page still returns 200 (props shape tolerant). Run, expect FAIL only if components are missing from the build; otherwise treat the browser check below as the real test.
- [ ] **Step 2: Implement** sections in the spec order. Experience as a vertical timeline. Skills grouped (Full-stack first, ML second). Projects as cards. Research shows DenseViT first.
- [ ] **Step 3: Browser check**: every section anchor scrolls into view; DOI link opens `https://doi.org/10.1109/QPAIN69676.2026.11546357`; no empty links; no console errors.
- [ ] **Step 4: Commit** `feat: portfolio sections`.

### Task 5: SEO, health route, production build config

**Files:**
- Modify: `resources/views/app.blade.php` (title, description, Open Graph tags from `content`), `.env.example`
- Create: `public/robots.txt` update (allow all)
- Test: `tests/Feature/HomePageTest.php` (add)

- [ ] **Step 1: Failing test**: `GET /up` returns 200 (Laravel default health route) and the home HTML contains `<title>Nusrat Jahan Ankhi | Full-Stack Developer</title>` and an `og:title` meta.
- [ ] **Step 2: Run, expect FAIL; implement; run, expect PASS.**
- [ ] **Step 3: Commit** `feat: seo and health`.

### Task 6: Docker and Render config

**Files:**
- Create: `Dockerfile`, `docker/nginx.conf` (or use `php artisan serve`-free option: PHP-FPM + nginx), `docker/start.sh`, `render.yaml`, `.dockerignore`
- Test: `docker build` if Docker is available locally; otherwise static review

**Interfaces:**
- Produces: image that builds assets (`npm ci && npm run build`), installs Composer deps with `--no-dev`, runs `php artisan config:cache route:cache`, listens on `$PORT`; `render.yaml` defines a free web service with env `APP_ENV=production`, `APP_DEBUG=false`, `APP_KEY` generated (`generateValue: true` is not valid for Laravel keys: the user sets `APP_KEY` from `php artisan key:generate --show`), `SESSION_DRIVER=file`, `CACHE_STORE=file`, `LOG_CHANNEL=stderr`, health check path `/up`.

- [ ] **Step 1: Write the files.**
- [ ] **Step 2: If `docker` exists locally, build and `curl localhost:$PORT/up` expecting 200.** If not, say so in the hand-off and mark unverified.
- [ ] **Step 3: Commit** `chore: docker and render config`.

### Task 7: Final verification and hand-off

- [ ] **Step 1:** `php artisan test` all green; `npm run build` OK.
- [ ] **Step 2:** Run the app locally and re-run the browser checks from Tasks 3-4 against the final build.
- [ ] **Step 3:** Print the user's hand-off steps: create a GitHub repo and push (the user's account; `gh` is not installed), connect it to Render as a Blueprint, set `APP_KEY` and `APP_URL`, first deploy; optionally supply photo, EDGE certificate link, CV PDF.
- [ ] **Step 4:** Do not push or deploy without the user's go-ahead.

---

## Self-review notes
- Spec coverage: sections (T3-4), privacy and no-company-projects (T2 tests), stack/no DB (T1), hosting (T6), SEO/health (T5), monogram fallback and optional links (T3-4).
- Open items from the spec (photo, EDGE link, project links) are optional and handled by omission, not by blocking.
