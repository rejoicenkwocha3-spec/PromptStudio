# PromptStudio

A personal AI assistant for busywork: public marketing site + authenticated workspace.
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind 3 · Supabase (Auth, Postgres, RLS) · Gemini · Stripe Payment Links.

## What works (and what doesn't)

| Area | Status |
|---|---|
| Public site: home, product (+4 sub-pages), downloads, pricing, resources (blog/guides/docs/changelog), compare (3), community, about, contact, legal | Built |
| Auth: sign up, sign in, sign out, forgot/reset password, protected `/app/*` (middleware) | Built; needs Supabase schema applied |
| Workspace: overview, chat with memory, tasks (run via AI), memory, integrations notes, usage log, billing, settings | Built; needs schema + `GEMINI_API_KEY` for AI |
| Credits: server-enforced per-plan monthly limits (`consume_credit` RPC) | Built |
| Payments: 3 Stripe Payment Links; plan upgraded **only** by signed webhook | Built; needs `STRIPE_WEBHOOK_SECRET` + `SUPABASE_SERVICE_ROLE_KEY` |
| Contact form | Needs `SUPABASE_SERVICE_ROLE_KEY` |
| Scheduled (daily/weekly) task execution | **Not built**: schedules are stored only. Needs a cron hitting a route (e.g. Hostinger cron job). |
| Live OAuth integrations (Gmail, Slack, …) | **Not built**: Integrations page records your tool stack only. |
| Blog/guide articles | List pages only; full articles not written. |
| File uploads / Supabase Storage | Not built (no product feature needs it yet). |

Not verified: the reference site (vellum.ai) could not be fetched from the build sandbox; the design was matched to screenshots supplied by the owner, and section order beyond those screenshots is inferred. Compare against the live site before launch.

## Setup

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in values.
3. Supabase Dashboard → SQL Editor → run `supabase/schema.sql` (once).
4. Supabase → Authentication → URL Configuration: set Site URL to your domain and add `https://YOUR-DOMAIN/auth/callback` to Redirect URLs.
5. `npm run dev`

## Environment variables

| Name | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | public | Canonical URL |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Supabase client (anon key is safe in browsers; RLS protects data) |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER` / `_PLUS` / `_STUDIO` | public | Payment Links ($47 / $57 / $97) |
| `SUPABASE_SERVICE_ROLE_KEY` | **secret** | Webhook + contact form writes |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | **secret** | AI |
| `STRIPE_WEBHOOK_SECRET` | **secret** | Verifies Stripe webhook signatures |

`NEXT_PUBLIC_*` values are baked in at **build** time: set them before building.

## Stripe

Create a webhook endpoint `https://YOUR-DOMAIN/api/stripe/webhook` for the `checkout.session.completed` event and copy its signing secret to `STRIPE_WEBHOOK_SECRET`.
The Billing page appends `client_reference_id=<user id>` to each Payment Link so the webhook can credit the right user. Plans are matched by amount (4700/5700/9700 cents). A redirect alone never changes a plan. The links provided are **test-mode** links; replace them with live links for production. Prices are assumed monthly: confirm the recurrence on each Payment Link.

## Deploy on Hostinger (Node.js hosting)

Requires a Hostinger plan with **Node.js Web Apps** (Business/Cloud). Not shared PHP hosting.

1. hPanel → Websites → Add website → **Node.js Apps** → Import Git repository → select this repo, branch `main`.
2. Framework: Next.js. Node version: 20 or 22. Build command: `npm run build`. Start command: `npm start`. (Hostinger supplies `PORT`; the start script honours it.)
3. Add every variable from the table above under the app's Environment Variables, **before** the first build.
4. Deploy. Point your domain at the app and enable SSL, then update `NEXT_PUBLIC_SITE_URL`, Supabase redirect URLs and the Stripe webhook URL to the final domain.
5. For scheduled tasks later: add a Hostinger cron job that calls a protected route (not yet implemented).
