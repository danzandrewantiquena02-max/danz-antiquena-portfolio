# Danz Andrew Antiqueña — Personal Developer Portfolio Platform

A modern, dark-first full-stack developer portfolio and private content management platform built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Zod**, and optional **Supabase** + **Resend** integrations.

## Features

- **Editorial Dark-First & Light Mode Design System**: Custom `#080B12` / `#0F1420` / `#151B29` surfaces with `#60A5FA` / `#8B5CF6` / `#2DD4BF` accents, `Space Grotesk` + `Inter` + `JetBrains Mono` typography, architectural grid textures, and reduced-motion accessibility.
- **Verified Personal & Project Content**: Pre-populated with Danz Andrew Antiqueña's real Computer Engineering background, LGU production systems, and published GitHub repositories (`antigravity-agent-quota-tracker`, `pixel-quality-enhancer`, `aethertone-studio`, `timeflow-alarm-system`), clearly distinguishing deployed, open-source, and planned projects.
- **Dedicated Project Case Studies (`/projects/[slug]`)**: Problem statement, solution architecture, responsibilities, core features, development timeline, challenges & resolutions, screenshot lightbox gallery, and related projects.
- **Interactive & Print-Ready Résumé (`/resume`)**: Recruiter-friendly web CV, print layout, and direct download of the designed PDF résumé (`/resume/Danz-Andrew-Antiquena-Resume.pdf`).
- **Private Administration Dashboard (`/admin`)**: Protected by server-side HMAC-SHA256 HttpOnly cookie authentication (public registration disabled). Manage profile, portrait & résumé PDF uploads, projects, case studies, screenshots, experience, education, SEO metadata, and contact inquiries without editing code.
- **Validated Contact Form (`/api/contact`)**: React Hook Form + Zod validation, honeypot spam protection, rate limiting, Admin Inbox persistence, and optional real email delivery via Resend.
- **SEO Ready**: Dynamic metadata, `sitemap.xml`, `robots.txt`, and `Person` JSON-LD structured data.

## Local Development

1. Copy `.env.example` to `.env.local` and configure your credentials:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) for the public portfolio, and [http://localhost:3000/admin](http://localhost:3000/admin) for the private Admin Dashboard.

> **Local Dev Default Admin Login** *(when `ADMIN_EMAIL` / `ADMIN_PASSWORD` are not set in `.env.local`)*:
> - Email: `danzandrewantiquena@gmail.com`
> - Password: `DanzAdmin2026!`
>
> **Always override these in `.env.local` before deploying to production.**

## Optional Cloud Integrations

### 1. Supabase Database Persistence
Out of the box, edits persist to `data/portfolio-store.json` and uploads save to `public/uploads/`. To enable Supabase PostgreSQL persistence:
1. Run `supabase/migrations/001_initial_schema.sql` in your Supabase SQL Editor.
2. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local`.

### 2. Real Contact Email Delivery (Resend)
To forward contact form inquiries directly to your email inbox:
1. Create an API key at [resend.com](https://resend.com).
2. Add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` to `.env.local`.
When omitted, inquiries are stored in the `/admin` Inquiries Inbox and the UI clearly communicates this rather than simulating email delivery.

## Production Build & Deployment (Vercel)

```bash
npm run lint
npm run build
npm start
```

Deploy directly to **Vercel** by connecting your GitHub repository and adding the environment variables from `.env.example` in Vercel Project Settings.
