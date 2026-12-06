# Danz Andrew Antiqueña — Personal Developer Portfolio

A modern, dark-first full-stack developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Zod**.

**Live Site:** https://danz-antiquena-portfolio.vercel.app

## Highlights

- **Obsidian Dark-First & Light Mode Design System**: Specular glass surfaces, zero-rerender GPU hairline border spotlights, custom glassmorphic dropdowns, `Space Grotesk` + `Inter` + `JetBrains Mono` typography, and reduced-motion accessibility.
- **Interactive Engineering Lab (`#engineering-lab`)**:
  - **Bago City GIS Geotagging Radar**: Interactive SVG spatial coordinate viewport with live cursor `LAT / LNG` telemetry and clickable LGU project waypoints.
  - **AetherTone Mini Web Audio DSP**: Browser-native oscillator synth (`Sine`, `Triangle`, `Sawtooth`, `Square`, Binaural Alpha `+10 Hz`) with a live 60fps Oscilloscope & FFT Spectrum Canvas.
- **`Ctrl+K` / `⌘K` Recruiter Command Palette**: Instant keyboard navigation across projects, verified skills, one-click email copy, PDF résumé download, and theme toggle.
- **Interactive Skill-to-Project Proof Matrix**: Click any skill to inspect the exact LGU systems and open-source GitHub repositories where it was used—no fake percentage bars.
- **Dedicated Project Case Studies (`/projects/[slug]`)**: Problem statement, solution architecture, responsibilities, core features, development process, challenges, and verified outcomes.
- **Interactive & Print-Ready Résumé (`/resume`)**: Web CV, print layout, and direct PDF download.
- **Centralized Content Config**: Edit all personal info, projects, skills, and experience cleanly in `src/data/default-portfolio.ts`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Optional Email Delivery (Resend)

To enable direct email delivery on the Contact Form:
1. Create a free API key at [resend.com](https://resend.com).
2. Add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in `.env.local` (or Vercel Project Settings).

## Production Build & Deployment

```bash
npm run lint
npm run build
npx vercel deploy --prod --yes
```
