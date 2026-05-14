# FRAME

Personal photography business operating system — React (Vite), Tailwind CSS v4, Supabase, Claude via secured `/api/messages`, PWA caching for offline shell + Supabase `NetworkFirst` cache.

## Setup

```bash
cd frame
npm install
cp .env.example .env
```

Fill:

- `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- **Local dev:** `ANTHROPIC_API_KEY` or `VITE_ANTHROPIC_API_KEY` (Vite middleware proxies `/api/messages` → Anthropic)
- **Vercel production:** set `ANTHROPIC_API_KEY` in project settings (never `VITE_*` for Anthropic in production)

Optional: `VITE_OPENWEATHER_API_KEY` for City Planner weather.

## Database

Run SQL in order from `supabase/migrations/` in the Supabase SQL editor (or use Supabase CLI migrations):

1. `001_initial_schema.sql`
2. `002_disable_rls.sql`
3. `003_seed_core.sql`
4. `004_seed_locations_top25.sql`
5. `005_seed_locations_generated.sql` (fills ranks 26–500 with placeholders)
6. `006_extended_features.sql` (museums, festivals, grants, collectives, residencies, milestones, presets, email templates, portfolio reviews)

Create Storage buckets `frame-images` and `frame-documents` (private). Add policies so **anon** can `insert/select` where appropriate for this single-user deployment, or use authenticated service role from edge functions later.

## Develop

```bash
npm run dev
```

## Audits

```bash
npm run lint
npm run audit
npm run build
```

## Deploy (Vercel)

Connect the GitHub repo, framework preset **Vite**, output `dist`, set env vars, ensure `api/messages.js` deploys as a serverless function at `/api/messages`.

`vercel.json` rewrites non-`/api/*` routes to `index.html` so client-side routing works after refresh or deep links.

### Blank page in production

1. Confirm the Vercel project is this repo (not another app). The document title should be **FRAME**.
2. Hard refresh or **clear site data** for the origin; if you installed the PWA, uninstall or unregister the service worker (an old SW can serve a stale shell).
3. Open DevTools → **Console** for JS errors. If the app throws during render, the in-app **ErrorBoundary** shows a short message instead of a white screen.
4. Run `npm run build` locally; fix any build errors before relying on the Vercel build.
