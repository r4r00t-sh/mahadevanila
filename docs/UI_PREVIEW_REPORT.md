# UI preview — verification report

**Folder:** `/home/r4r00t/work/maha-devanila-ui-preview`  
**Source:** copy of `MahaDevanila` (original untouched)  
**Build:** `npm run build` → static `out/` (Next.js `output: "export"`)  
**Smoke:** `npx playwright test tests/smoke.spec.ts` — **37 passed** @ 390 & 1440 (served on :3010)

## Commands

```bash
cd /home/r4r00t/work/maha-devanila-ui-preview
npm install
npm run build
npm start                 # serves out/ on :3010 (avoids clash with original :3000)
npm run preview:zip
npm run test:smoke        # after build; uses :3010
```

No `.env` required.

## Routes generated (from build)

Public: `/` `/stay/` `/experiences/` `/dining/` `/getting-here/` `/plan-your-visit/` `/gallery/` `/contact/` `/wildlife-safety/` `/legal/{terms,privacy,cancellation,shipping}/`

Booking: `/book/` `/booking/` `/booking/confirmation/` `/booking/detail/`

Demo: `/demo/emails/`

Admin: `/admin/` `/admin/login/` (+ forgot/reset/verify/continue stubs) `/admin/bookings/` (+ bk-1..3) `/admin/requests/` `/admin/calendar/` `/admin/rooms/` (+ room ids + new) `/admin/rates/` `/admin/add-ons/` `/admin/promos/` `/admin/payments/` `/admin/messages/` `/admin/reviews/` `/admin/settings/` `/admin/content-checklist/`

## Removed / stubbed

- Prisma, Auth.js, Redis, Razorpay SDK, Resend/Nodemailer, WebAuthn, PDFKit, Docker, API routes, cron, Turnstile verification, `src/proxy.ts` admin cloaking
- Server actions; DB-backed admin pages replaced with mock client UIs
- Dynamic confirmation `[reference]` → `/booking/confirmation/?ref=`
- Admin secret path → plain `/admin/`

## Intentionally non-functional

- No real payments (offline UI + `?pay=online` fake Razorpay)
- No email send (templates at `/demo/emails/`)
- Admin login accepts any credentials; actions only toast
- Contact / waitlist validate then show success locally
- Analytics: consent banner kept; GA loads only if a measurement ID were set (default none)
- Maps: existing placeholders / Open in Google Maps links

## Mock highlights

- Huts: Canopy Couple, Family Bamboo, Ridge View (sample ₹)
- Promo `DEMO10` · sold-out check-ins `2026-12-24/25/31`
- Client pricing: nights, meals, add-ons, GST, deposit (`src/lib/pricing.ts`)
- Demo ribbon + footer note; `robots.txt` Disallow all; `noindex` metadata

## Screenshots

`docs/shots/home-desktop.png` · `home-mobile.png` · `book-flow.png` · `confirmation.png` · `admin-dashboard.png`

## Follow-up from route audit

Audit ([Audit server-dependent pages](09022e5a-ef44-4777-b991-6c7c56edbe6d)) confirmed: no `/stay/[slug]`; admin was cloaked at `/ops-desk-k7m2` in the original (preview uses `/admin/`). Remaining public `[CONFIRM]` marks on legal pages and `geo.basePoint.label` were replaced with sample wording; added `src/app/error.tsx`.

## Client decisions

1. Whether to password-protect the static host before sharing
2. Whether sample guest quotes on desktop home are acceptable for the deck
3. Preferred public URL for the preview (Netlify / Cloudflare / Vercel)
