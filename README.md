# Maha Devanila — UI preview (static)

Design-only copy of the Maha Devanila site for client review. **No database, Redis, email, payments, or environment variables.** All bookings and admin actions are mock / localStorage.

> Original project: `../MahaDevanila` (unchanged).

## Run locally

```bash
cd maha-devanila-ui-preview
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build static files

```bash
npm run build          # writes to out/
npm start              # serves out/ on :3000
npm run preview:zip    # build + zip out/ for drag-and-drop hosts
```

## Deploy (free, no env)

Upload the `out/` folder:

- **Netlify** — Drag & drop `out/`, or connect the folder. Optional: enable password protection in site settings.
- **Cloudflare Pages** — Upload assets / connect repo; build command `npm run build`, output `out`.
- **GitHub Pages** — Publish `out/` (enable trailing slashes). 
- **Vercel** — Import the GitHub repo. Framework Preset must be **Next.js** (this repo’s `vercel.json` sets that). Build command `npm run build`. Do not set Framework to Other: Vercel would serve `public/`, which has no homepage, and every URL returns `404 NOT_FOUND`. After changing the preset, Redeploy. Optional password protection via deployment protection.

A static site has **no server-side auth** — use the host’s password / access control if you need a private link.

## What’s mock vs real

| Real (UI) | Mock / disabled |
| --- | --- |
| Layout, copy, animations, responsive home | Prisma / Auth.js / Redis |
| Booking flow clicks + client pricing | Razorpay charges, webhooks |
| Date range + guests pickers | Email sending (see `/demo/emails/`) |
| Admin screens + toasts | Real login, OTP, passkeys |
| `.ics` calendar download in browser | PDF invoices, cron, Turnstile |

Promo code **DEMO10** = 10% off (sample). Sold-out demo check-ins: **2026-12-24, 2026-12-25, 2026-12-31**.

Admin: `/admin/login/` — any email/password. Reset demo storage from the admin sidebar.

Online payment UI: `/book/?pay=online` (fake success button).

## Main routes

**Public:** `/` `/stay/` `/about/` `/experiences/` `/dining/` `/getting-here/` `/plan-your-visit/` `/gallery/` `/contact/` `/wildlife-safety/` `/legal/*`

**Booking:** `/book/` `/booking/` `/booking/confirmation/?ref=MDN-2026-DEMO01`

**Demo:** `/demo/emails/`

**Admin:** `/admin/` `/admin/bookings/` `/admin/requests/` `/admin/calendar/` `/admin/rooms/` `/admin/rates/` `/admin/add-ons/` `/admin/promos/` `/admin/payments/` `/admin/messages/` `/admin/reviews/` `/admin/settings/` `/admin/content-checklist/`

`robots.txt` disallows all crawlers. Pages are `noindex`.
