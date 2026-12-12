# Route audit (source Maha Devanila → UI preview)

## Public
- `/` Home
- `/stay` Stay
- `/experiences` Experiences
- `/dining` Dining
- `/getting-here` Getting Here
- `/plan-your-visit` Plan Your Visit
- `/gallery` Gallery
- `/contact` Contact
- `/wildlife-safety` Wildlife Safety
- `/legal/terms` `/legal/privacy` `/legal/cancellation` `/legal/shipping`
- `/book` Booking search + flow
- `/booking` Manage booking lookup
- `/booking/[reference]` Manage booking detail → preview uses query/static
- `/booking/confirmation/[reference]` → preview uses `?ref=`
- 404 / error

## Admin (filesystem `/admin`, was rewritten from `/ops-desk-k7m2`)
- `/admin/login` (+ forgot/reset/verify/continue — demo-simplified)
- `/admin` Dashboard
- `/admin/bookings` `/admin/bookings/[id]`
- `/admin/requests` `/admin/calendar` `/admin/rates` `/admin/rooms` `/admin/rooms/new` `/admin/rooms/[id]`
- `/admin/add-ons` `/admin/promos` `/admin/payments` `/admin/messages` `/admin/reviews`
- `/admin/settings` `/admin/content-checklist`

## Demo-only
- `/demo/emails` Email template previews

## Removed in preview
- All `/api/*`, Auth.js, Prisma, Redis, Razorpay webhooks, cron, Docker, Playwright backend tests
