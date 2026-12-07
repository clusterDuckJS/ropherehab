# Rophe Rehab — Belleville Physiotherapy Clinic

Official React + Vite website for **Rophe Rehab** (`415 Maitland Drive, Unit 3, Belleville ON K8N 0N4`), built with a calm pastel brand system derived from the official Rophe Rehab SVG logo, technical SEO, accessible forms, free GitHub Pages hosting, and ready-to-enable Supabase integration.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Free Hosting on GitHub Pages

1. Push this repository to GitHub (default branch `main`).
2. In GitHub **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. The included workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) automatically builds `dist/` and deploys to GitHub Pages on every push to `main`.
4. `vite.config.ts` uses `base: './'`, so assets and the SVG logo work cleanly on both `https://<username>.github.io/<repo>/` and a custom domain like `https://ropherehab.ca/`.

## Email Appointment Delivery (Web3Forms / Formspree)

The **Request Appointment** form supports direct email delivery to `info@ropherehab.ca` on static GitHub Pages without a backend:

1. Create a free access key at [web3forms.com](https://web3forms.com/#start) using `info@ropherehab.ca` (or create a form at [formspree.io](https://formspree.io)).
2. In GitHub **Settings → Secrets and variables → Actions**, add a repository Variable (or Secret):
   - `VITE_WEB3FORMS_ACCESS_KEY` (your Web3Forms access key), **or**
   - `VITE_FORMSPREE_ENDPOINT` (e.g. `https://formspree.io/f/your_form_id`)
3. Re-run the GitHub Pages workflow (or push to `main`).

## Future Supabase Integration

1. Create a free project at [supabase.com](https://supabase.com).
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor to create the `appointment_requests` and `testimonials` tables with Row Level Security (RLS) policies.
3. Copy `.env.example` to `.env.local` for local testing, or configure GitHub repository Variables/Secrets:
   - Variable: `VITE_SUPABASE_URL`
   - Secret: `VITE_SUPABASE_ANON_KEY`
4. When those values are absent, the appointment form gracefully runs in static fallback mode with instant `mailto:` and phone confirmation options.
