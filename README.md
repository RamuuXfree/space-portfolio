# Ramoo Kachhee — Space Portfolio

Personal portfolio for **Ramoo Kachhee** (`AI/ML Student & Full Stack Developer`), redesigned with a dark cosmic identity (`#020305`), fluid typography, interactive WebGL star-field backdrop, sticky GSAP scroll sequences, Lenis smooth scrolling, and WCAG 2.2 AA accessibility.

Live site: [https://space-portfolio-nine.vercel.app](https://space-portfolio-nine.vercel.app)

---

## Tech Stack

- **Framework:** React 19 + TypeScript (strict mode) + Vite
- **Styling:** Tailwind CSS + CSS design tokens (`src/styles/tokens.css`)
- **3D / WebGL:** Three.js via `@react-three/fiber` (lazy-mounted, DPR capped at 2, visibility/offscreen paused, static gradient fallback)
- **Motion:** Framer Motion, GSAP + ScrollTrigger, Lenis smooth scrolling (with `prefers-reduced-motion` support)
- **Self-Hosted Fonts:** `@fontsource/space-grotesk` & `@fontsource/inter` (`font-display: swap` + preloaded display font)
- **Contact:** Vercel Serverless Function (`api/contact.ts` with Resend) + EmailJS fallback + `mailto:` fallback
- **Quality:** Oxlint + ESLint + Prettier

---

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:5173`.

---

## Scripts

| Command                | Description                                       |
| ---------------------- | ------------------------------------------------- |
| `npm run dev`          | Start Vite development server                     |
| `npm run build`        | Type-check (`tsc -b`) and build production bundle |
| `npm run preview`      | Preview production build locally                  |
| `npm run lint`         | Run Oxlint and ESLint checks                      |
| `npm run typecheck`    | Run TypeScript type check without emitting        |
| `npm run format`       | Format codebase with Prettier                     |
| `npm run format:check` | Verify formatting with Prettier                   |

---

## Environment Variables

Copy `.env.example` to `.env.local` for local development or configure in Vercel Project Settings:

| Variable                   | Scope                      | Purpose                                                             |
| -------------------------- | -------------------------- | ------------------------------------------------------------------- |
| `RESEND_API_KEY`           | Server (`api/contact.ts`)  | Enables server-side email delivery via Resend                       |
| `CONTACT_FROM_EMAIL`       | Server (`api/contact.ts`)  | Verified sender email address (defaults to `onboarding@resend.dev`) |
| `CONTACT_TO_EMAIL`         | Server (`api/contact.ts`)  | Recipient address (defaults to `ramookachhee@gmail.com`)            |
| `VITE_EMAILJS_SERVICE_ID`  | Client (optional fallback) | EmailJS service ID if Resend is not configured                      |
| `VITE_EMAILJS_TEMPLATE_ID` | Client (optional fallback) | EmailJS template ID                                                 |
| `VITE_EMAILJS_PUBLIC_KEY`  | Client (optional fallback) | EmailJS public key                                                  |
| `VITE_SITE_URL`            | Client                     | Canonical site URL (`https://space-portfolio-nine.vercel.app`)      |

> Never commit `.env` or `.env.local`. If neither Resend nor EmailJS is configured, the contact form gracefully falls back to opening a prefilled `mailto:` draft.

---

## Editing Portfolio Content

All copy, links, bio, skills, education, experience, process steps, and projects live in a single typed file:

- `src/data/content.ts`

Update `personalInfo`, `craftSection`, `processSection`, `selectedWorkSection`, `moreWorkSection`, `educationEntries`, or `experienceEntries` directly in `src/data/content.ts` without touching any React components.

### Replacing Screenshot Placeholders

1. Place real project screenshots (`.webp` or `.avif` recommended) in `src/assets/projects/` or `public/projects/`.
2. In `src/data/content.ts`, find the project's `previews` array.
3. Add `imageSrc: '/projects/my-screenshot.webp'` (or an imported asset) and set `isPlaceholder: false`, then update `caption` and `alt`.

### Adding a New Project

- **Featured row (`Selected Work`)**: Append a `ProjectItem` object to `selectedWorkSection.projects` in `src/data/content.ts` with 3 `previews` frames.
- **Compact grid (`More Work`)**: Append or replace a `CompactProjectItem` entry in `moreWorkSection.items` in `src/data/content.ts`.

---

## Deploying on Vercel

1. Push the repository to GitHub.
2. Import the project in Vercel (framework preset: **Vite**, build command: `npm run build`, output directory: `dist`).
3. Add `RESEND_API_KEY` (and optional `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL`) in **Project Settings → Environment Variables**.
4. `vercel.json` automatically applies immutable asset caching, CSP/security headers, and SPA/404 routing.
