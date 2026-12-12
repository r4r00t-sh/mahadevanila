# Client Confirmation Checklist — Maha Devanila

Everything in the brief and codebase marked `[CONFIRM]`, collected in one place. Nothing here should go live
until the client has answered it.

**Status key**

| Status                   | Meaning                                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------ |
| **Unconfirmed**          | A real-looking value or wording is in the site, but the client has not signed it off.                  |
| **Placeholder in seed**  | An invented value in `prisma/seed.ts` (rooms flagged `isPlaceholder`). Edit in Admin or change the seed. |
| **Needs client**         | We have nothing usable. The client must supply it (text, numbers, files, or a legal decision).         |

**How to apply an answer**

- **Admin → Rooms / Add-ons / Settings** for hut and add-on data, prices, GST, deposit, check-in/out times, contact details.
  The seed only creates rows when they are missing, so Admin edits are never overwritten.
- **`.env` / Vercel env vars** for contact details, social links, coordinates (see `.env.example`).
- **`src/config/site.ts`** for brand and estate naming.
- **Legal pages** under `src/app/(site)/legal/*` for counsel-approved text. Each gap is rendered as a visible `[CONFIRM: …]` highlight.
- Once a placeholder price is confirmed, uncheck "Placeholder pricing" on the hut or add-on in Admin. That removes the
  "Indicative rate [CONFIRM]" notice shown to guests.

---

## 1. Brand and naming

| #   | Item                                                                                                                                                                              | Where it lives                                               | Status         |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | -------------- |
| 1.1 | **Estate name:** the brochure says "Chengamal" / "Chengamal Estate" in places; the site brands as **Maha Devanila** (alt: "Maha Deva Nila"). Which is the public name? Is "Chengamal" shown at all, for example "Maha Devanila at Chengamal Estate"? | `siteConfig.brand` (`name`, `estateName`, `brochureEstateAliases`, `alternateNames`) | Unconfirmed    |
| 1.2 | Spelling and casing of the brand: "Maha Devanila" vs "Maha Deva Nila" vs "MahaDevaNila". Used in titles, JSON-LD, emails, Razorpay checkout name.                                  | `siteConfig.brand`, `src/emails/*`, `review-step.tsx`        | Unconfirmed    |
| 1.3 | Legal entity name: "Mahimaha Deva Nila Gurukulam Pvt. Ltd." Exact registered name, CIN and GSTIN.                                                                                 | `siteConfig.brand.legalEntity`, Terms page                   | Unconfirmed    |
| 1.4 | Tagline ("Forest retreat") and the site description / SEO copy.                                                                                                                   | `siteConfig.brand.tagline`, `siteConfig.description`         | Unconfirmed    |
| 1.5 | Official domain (`NEXT_PUBLIC_SITE_URL`) for canonical URLs, sitemap, Open Graph and Razorpay webhook.                                                                            | `.env`, Vercel                                               | Needs client   |
| 1.6 | Logo / wordmark (SVG), favicon set, default Open Graph image. A text-only OG image is generated until a real one is supplied.                                                     | `public/images/README.md` ("Also needed"), `src/app/opengraph-image.tsx` | Needs client   |

## 2. Huts: names, counts, capacity, amenities, photos, prices

Seed rows are all flagged `isPlaceholder` and show "Indicative rate [CONFIRM]" to guests.

| #   | Item                                                                                                                                 | Current value                                                                       | Status                 |
| --- | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- | ---------------------- |
| 2.1 | Hut / room **type names and taglines** (Canopy Couple Hut, Family Bamboo Hut). Brochure names?                                       | `prisma/seed.ts` `ROOM_TYPES`                                                       | Placeholder in seed    |
| 2.2 | **Number of units per type** (the seed assumes 2 + 2, and the unit names "Canopy Hut 1", …). Real unit names for housekeeping.        | 2 × Canopy Couple, 2 × Family                                                       | Placeholder in seed    |
| 2.3 | **Capacity** per type (adults / children, extra beds, infants, child age cut-off).                                                   | Couple: 2 adults + 0 children. Family: 2 adults + 2 children                        | Placeholder in seed    |
| 2.4 | **Nightly base price** per type (incl. or excl. GST, weekend / peak-season rates, minimum stay, blackout dates).                     | ₹8,500 / ₹12,000 per night, no seasonal rates, min stay 1 night                     | Placeholder in seed    |
| 2.5 | **Descriptions** for each hut (the seed text carries a `[CONFIRM]` marker).                                                          | Short generic text                                                                  | Placeholder in seed    |
| 2.6 | **Amenities** per hut: bathroom type, hot water, bedding, power / charging, fans, mosquito nets, balcony, kettle, and so on.         | "Handcrafted bamboo hut", "Forest views", "Screen-free stay" / "Room for two children" | Placeholder in seed |
| 2.7 | **Hut photos** (exterior, interior, family hut, misty-morning view).                                                                 | SVG placeholders. See `public/images/README.md` (`hutExterior`, `hutInterior`, `hutFamily`, `canopyMorning`) | Needs client |
| 2.8 | Are there other accommodation types (dorm, camping, whole-estate buy-out, larger-group arrangements)? Online search is capped at 12 guests and 14 nights. | `siteConfig.booking.maxGuestsPerSearch / maxStayNights` | Unconfirmed |
| 2.9 | Extra-person / extra-bed charges and the child pricing policy. Not modelled yet.                                                     | n/a                                                                                 | Needs client           |

## 3. Add-ons and meal plans: prices, included vs bookable

All add-on rows are `isPlaceholder: true` and show "[CONFIRM] price" in the extras step.

| #    | Add-on (slug)                                                                              | Seed price                  | Questions                                                                                       | Status              |
| ---- | ------------------------------------------------------------------------------------------ | --------------------------- | ----------------------------------------------------------------------------------------------- | ------------------- |
| 3.1  | Breakfast (`meal-breakfast`)                                                               | ₹400 per guest per night    | Menu, price, children's rate                                                                    | Placeholder in seed |
| 3.2  | All meals / full board (`meal-full-board`)                                                 | ₹1,500 per guest per night  | What "all meals" includes (tea / snacks?), menu, price, children's rate                         | Placeholder in seed |
| 3.3  | **Meal plans overall:** is the room rate room-only, or breakfast-included? Half board? Veg / non-veg or Jain options? Dietary-request handling. | Room only / Breakfast / Full board | Which plans exist, and are meals mandatory (remote location)?                  | Unconfirmed         |
| 3.4  | Guided forest trek (`guided-trek`)                                                         | ₹800 per person             | Duration, group size, naturalist fee, age limits                                                | Placeholder in seed |
| 3.5  | Spice plantation walk (`spice-walk`)                                                       | ₹500 per person             | Price, duration                                                                                 | Placeholder in seed |
| 3.6  | Farm and dairy visit (`farm-dairy-visit`)                                                  | ₹400 per person             | Price                                                                                           | Placeholder in seed |
| 3.7  | Evening campfire (`campfire`)                                                              | ₹1,500 per booking          | Price, availability (season / weather), is it complimentary?                                    | Placeholder in seed |
| 3.8  | 4x4 pickup from base point (`4x4-pickup`)                                                  | ₹2,000 per booking          | Per vehicle or per booking, return or one way, seats per jeep. See §9 for complimentary vs paid. | Placeholder in seed |
| 3.9  | Airport cab (`airport-cab`), Thiruvananthapuram                                            | ₹3,500 per booking          | Price, vehicle type, is the cab a service we actually offer?                                    | Placeholder in seed |
| 3.10 | Station cab (`station-cab`), Nagercoil                                                     | ₹1,500 per booking          | Price, is the cab a service we actually offer?                                                  | Placeholder in seed |
| 3.11 | **Included vs bookable:** which experiences are included in the stay (`isIncluded`) and which are paid extras (`isBookable`)? Natural pool, stream baths, campfire, breakfast? | All seeded as bookable extras | Per-item decision | Needs client |
| 3.12 | Promo code `FOREST10` (10% off): keep, change, or remove before launch.                    | Placeholder launch promo    | Delete or replace in Admin                                                                      | Placeholder in seed |

## 4. GST rate and invoice requirements

| #   | Item                                                                                                                                                       | Current value                                     | Status       |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- | ------------ |
| 4.1 | **GST rate and slab:** a single rate is applied to rooms and extras alike. Accommodation GST varies by tariff, and food, activities and transport can be taxed differently. | 12% (`gstRatePercent`, `quote.ts` "[CONFIRM] GST treatment") | Unconfirmed  |
| 4.2 | Are listed prices GST-exclusive (tax added at checkout, as today) or inclusive?                                                                            | Exclusive                                         | Unconfirmed  |
| 4.3 | **GSTIN**, registered business address and the HSN / SAC codes for the invoice.                                                                            | None. The Terms page has `[CONFIRM: GST registration number]` | Needs client |
| 4.4 | **Invoice requirements:** is a GST tax invoice required per booking (`pdfkit` is installed but no invoice is generated yet)? Guest GSTIN capture for business travellers? Invoice numbering format? | Not implemented                  | Needs client |
| 4.5 | Whether GST is split CGST / SGST / IGST on invoices and how it should read on the confirmation email.                                                      | Single "tax" line                                 | Needs client |

## 5. Deposit and balance timing

| #   | Item                                                                                                                                                                | Current value                                              | Status       |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------ |
| 5.1 | **Deposit %** at booking (0 or 100 = pay in full). The guest can also choose to pay in full.                                                                        | 50% (`depositPercent`)                                     | Unconfirmed  |
| 5.2 | **When is the balance due?** On arrival, or N days before check-in? How is it collected (Razorpay payment link, UPI, cash on arrival)? Shown as "[CONFIRM when]" in the review step, booking summary and confirmation email. | Unspecified | Needs client |
| 5.3 | **Payment hold window** (minutes a hut is held while the guest pays).                                                                                               | 15 minutes (`BOOKING_HOLD_MINUTES` / `holdMinutes`)        | Unconfirmed  |
| 5.4 | Reminder emails or WhatsApp messages for the balance. WhatsApp notifications are a stub (`WHATSAPP_NOTIFICATIONS_ENABLED=false`); which provider?                    | Stub                                                       | Needs client |

## 6. Check-in / check-out and policies

| #   | Item                                                                                                                                                                 | Current value                                       | Status       |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | ------------ |
| 6.1 | **Check-in and check-out times**, early check-in / late check-out policy, and whether they differ for 4x4 transfer timing. Also a cut-off arrival time (4x4 trail after dark?). | 14:00 / 11:00 (`checkInTime`, `checkOutTime`) | Unconfirmed |
| 6.2 | **Cancellation policy:** refund tiers by days before check-in (N / M), deposit refundable or not, processing-fee retention, date-change rules, early-departure and unused-night refunds, force majeure / weather cancellations by the estate, refund timeline in business days. See §14. | All `[CONFIRM]` on `/legal/cancellation` | Needs client |
| 6.3 | **Minimum age** of the lead guest, and the **ID requirements** at check-in (including foreign nationals).                                                             | `[CONFIRM]` on `/legal/terms`                       | Needs client |
| 6.4 | House rules: alcohol, smoking, music / noise, visitors, drones, quiet hours.                                                                                         | `[CONFIRM]` on `/legal/terms`                       | Needs client |
| 6.5 | Weather, landslide and road-closure policy (4x4 trail).                                                                                                              | `[CONFIRM]` force majeure on `/legal/terms`         | Needs client |

## 7. Contact details and social

All are placeholders from `.env.example`. They appear in the header / footer, contact page, mobile action bar, legal pages, emails, JSON-LD and WhatsApp deep links.

| #   | Item                                                                                          | Current value                          | Status       |
| --- | --------------------------------------------------------------------------------------------- | -------------------------------------- | ------------ |
| 7.1 | **Phone number** (`NEXT_PUBLIC_PHONE`; also Admin → Settings `contactPhone`)                   | `+91XXXXXXXXXX`                        | Needs client |
| 7.2 | **WhatsApp number**, digits only with country code (`NEXT_PUBLIC_WHATSAPP`; `contactWhatsapp`) | `91XXXXXXXXXX`                         | Needs client |
| 7.3 | **Public email** (`NEXT_PUBLIC_EMAIL`; `contactEmail`)                                         | `stay@mahadevanila.example`            | Needs client |
| 7.4 | **Contact-form notification inbox** (`CONTACT_NOTIFY_EMAIL`), **sender domain** for Resend (`RESEND_FROM_EMAIL`, verified domain) and `RESEND_REPLY_TO` | Placeholders | Needs client |
| 7.5 | **Instagram and Facebook URLs** (`NEXT_PUBLIC_INSTAGRAM`, `NEXT_PUBLIC_FACEBOOK`), plus any YouTube / Google Business listing. | Empty (not shown) | Needs client |
| 7.6 | Office / reception hours for calls and WhatsApp replies.                                       | Not stated                             | Needs client |
| 7.7 | Registered / postal address wording (currently "Mahendragiri Thidal, Thovalai Taluk, Kanyakumari District, Tamil Nadu"), and a street-level address or PIN code for JSON-LD and Google Business. | `siteConfig.address` | Unconfirmed |

## 8. Map coordinates

| #   | Item                                                                                                                                         | Current value                                   | Status       |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ------------ |
| 8.1 | **Estate coordinates** (`NEXT_PUBLIC_ESTATE_LAT/LNG`): used for the map on Getting Here and the JSON-LD `geo`. Should the exact pin be public, or only an approximate one? | 8.35, 77.55 (placeholder) | Needs client |
| 8.2 | **4x4 base point coordinates** (`NEXT_PUBLIC_BASE_POINT_LAT/LNG`) and a Google Maps link for guests.                                         | 8.34, 77.53 (placeholder)                       | Needs client |
| 8.3 | **Base point location and name:** where do taxis and cars park? Is the parking safe, covered, free? Landmarks, and how far from Panagudi / Rosemiarpuram? The label reads "4x4 Pickup Base Point [CONFIRM location]". | Unspecified | Needs client |
| 8.4 | Driving directions from Nagercoil, Kanyakumari and Thiruvananthapuram (distances and times on the site are approximations from the brochure). | `siteConfig.travel`                             | Unconfirmed  |

## 9. 4x4 pickup: complimentary or paid?

| #   | Item                                                                                                                                                                                               | Current value                              | Status       |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------------ |
| 9.1 | **Is the estate 4x4 pickup complimentary or paid?** The brochure heading reads "Complimentary / Arranged Estate 4x4 Pickup". The site copy is neutral, and the seed makes it a ₹2,000 per-booking add-on that is auto-added when the guest picks "regular car, need pickup". | Paid placeholder (`4x4-pickup`) | Needs client |
| 9.2 | If paid: price, per vehicle or per booking, return or one way, luggage limit, passengers per jeep, and how larger groups are handled.                                                              | See 3.8                                    | Needs client |
| 9.3 | Operating hours for transfers and the last pickup time.                                                                                                                                            | Not stated                                 | Needs client |
| 9.4 | Guests driving their own 4x4: any fee, guidance, or vehicle requirements, and the liability wording (Terms: "liability for estate 4x4 …").                                                          | `[CONFIRM]` on `/legal/terms`              | Needs client |

## 10. Network, Wi-Fi, pets and accessibility (FAQ copy)

| #    | Item                                                                                                                                                       | Where it lives                                             | Status       |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------ |
| 10.1 | **Mobile network and Wi-Fi:** which carriers have signal? Is there Wi-Fi anywhere on the estate? Can guests work remotely? The FAQ currently says "screen-free, contact us". | `plan-your-visit` FAQ ("Will I be able to work remotely?") | Needs client |
| 10.2 | **Electricity and charging:** is there 24-hour power, solar, or a generator? Is there a charging point in every hut?                                       | Not stated                                                 | Needs client |
| 10.3 | **Pets:** allowed or not, with any fee and rules. JSON-LD currently says `petsAllowed: false`, a guess that must be confirmed.                             | Terms `[CONFIRM]`, `json-ld.tsx`                           | Needs client |
| 10.4 | **Accessibility:** wheelchair access, mobility limits on the 4x4 trail and trekking paths, steps / terrain at the huts, support for elderly guests and infants. | Not stated (special-requests placeholder mentions it) | Needs client |
| 10.5 | Suitability limits: minimum age for treks and stream baths, medical or pregnancy advice, nearest hospital / emergency plan.                                | Not stated                                                 | Needs client |
| 10.6 | Wildlife safety copy (`/wildlife-safety`): is the content accurate for the actual site, such as the wildlife corridor, species, and the emergency contact? | `src/app/(site)/wildlife-safety/page.tsx`                | Unconfirmed  |
| 10.7 | Food FAQ: is it pure South Indian? Do we need to ask for allergens? Is the kitchen vegetarian-only on certain days? Is outside food allowed?              | `plan-your-visit` FAQ, `/dining`                           | Unconfirmed  |

## 11. Photos needed

All photo slots currently render SVG placeholders. The full shot list, target paths, aspect ratios and briefs live in
**[`public/images/README.md`](public/images/README.md)** (22 image slots: hero, huts, experiences, wildlife, 4x4 trail, dining, seasons).

| #    | Item                                                                                                                                                  | Status       |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 11.1 | Supply every photo in the shot list (JPG / WebP, ≥ 2400 px for hero slots, ≥ 1600 px otherwise), then point each slot in `src/config/images.ts` to its file. | Needs client |
| 11.2 | **Model releases** for identifiable guests or staff (for example the stream-bath photo) and parental consent for children.                             | Needs client |
| 11.3 | Wildlife photos must be the estate's own. No stock images.                                                                                            | Needs client |
| 11.4 | Logo, favicon set and a 1200 × 630 Open Graph image (see 1.6).                                                                                        | Needs client |
| 11.5 | Alt text review once real photos land (written for the placeholders).                                                                                 | Unconfirmed  |

## 12. Experiences and site copy

| #    | Item                                                                                                                                           | Where it lives                                  | Status      |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ----------- |
| 12.1 | Verify the **natural-water swimming pool** exists and is open to all guests. It is featured in the home strip, Experiences and Gallery.        | `src/content/experiences.ts`                    | Unconfirmed |
| 12.2 | Experience descriptions, durations, seasonal availability and age limits (trekking, waterfalls, stream baths, campfire, farm / dairy).        | `src/content/experiences.ts`                    | Unconfirmed |
| 12.3 | Season descriptions and month ranges (Oct to Feb, Jun to Sep, Mar to May), plus the packing list.                                              | `src/content/seasons.ts`, `src/content/packing.ts` | Unconfirmed |
| 12.4 | Distances to airports and railheads (TRV approx. 80–90 km, TCR approx. 105 km, NCJ, CAPE), and the off-road length ("4 km").                   | `siteConfig.travel`                             | Unconfirmed |

## 13. Payments and integrations (account owners)

| #    | Item                                                                                                                                                              | Status       |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 13.1 | **Razorpay live account:** KYC, live `RAZORPAY_KEY_ID` / `KEY_SECRET`, webhook secret, and enabled methods (UPI, cards, netbanking). Refund policy settings.     | Needs client |
| 13.2 | **Resend** account and verified sending domain (emails are logged, not sent, without `RESEND_API_KEY`).                                                           | Needs client |
| 13.3 | **Google Analytics 4** measurement ID (`NEXT_PUBLIC_GA_MEASUREMENT_ID`) and sign-off on the consent banner wording.                                                | Needs client |
| 13.4 | Cloudflare Turnstile (optional spam protection). Site key and secret.                                                                                              | Needs client |
| 13.5 | **Admin accounts:** who gets access, and a strong password to replace the seed default (`ChangeMeNow!`).                                                          | Needs client |
| 13.6 | WhatsApp notification provider for guest / owner alerts (stub only).                                                                                              | Needs client |

## 14. Legal counsel text (Terms, Privacy, Cancellation, Shipping)

Draft pages exist, but every `[CONFIRM: …]` highlight needs counsel-approved text. All pages show a
`Last updated: [CONFIRM: effective date]` line.

| #    | Page / topic                                                                                                                                                                  | Status       |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| 14.1 | **Terms** (`/legal/terms`): CIN, GSTIN, lead-guest minimum age, GST applicability, deposit and balance clause, check-in times and ID rules, 4x4 liability, assumption-of-risk and waiver wording, house rules (alcohol, smoking, noise, pets, visitors), limitation of liability, force majeure, governing law and jurisdiction (Nagercoil? Chennai?). | Needs client |
| 14.2 | **Privacy** (`/legal/privacy`): applicable law (DPDP Act 2023 position), analytics tools and cookies (GA4 only after consent), marketing practices, full list of processors (Razorpay, Resend, Vercel, hosting DB) and any cross-border transfers, retention periods, grievance officer name and contact. | Needs client |
| 14.3 | **Cancellation and refunds** (`/legal/cancellation`): N / M day tiers, refund amounts, deposit refundability, processing fee, date-change policy, unused-nights refund, refund-approval commitment and timeline in business days. | Needs client |
| 14.4 | **Shipping / delivery** (`/legal/shipping`, a Razorpay-mandated page for a service business): confirmation-delivery timeline and wording.                                      | Needs client |
| 14.5 | Effective date and version on every policy page, and a decision on whether guests must re-accept updated terms.                                                               | Needs client |
| 14.6 | **Booking acknowledgements:** wording of the three mandatory checkboxes in the booking flow (wildlife safety, terms, cancellation). The flow blocks payment until all are ticked. | Unconfirmed |

---

### Quick sign-off summary

| Area                              | Count | Blocking for launch?                                  |
| --------------------------------- | ----- | ----------------------------------------------------- |
| Brand and naming                  | 6     | Yes (1.1, 1.3, 1.5)                                   |
| Huts, prices, capacity            | 9     | Yes                                                   |
| Add-ons and meal plans            | 12    | Yes                                                   |
| GST and invoicing                 | 5     | Yes                                                   |
| Deposit and balance               | 4     | Yes (5.2)                                             |
| Check-in / out, policies          | 5     | Yes                                                   |
| Contact and social                | 7     | Yes (7.1–7.4)                                         |
| Coordinates and base point        | 4     | Yes                                                   |
| 4x4 free or paid                  | 4     | Yes (9.1)                                             |
| Network, pets, accessibility      | 7     | No, but guests will ask                               |
| Photos                            | 5     | Yes (placeholders are visible)                        |
| Experiences copy                  | 4     | No                                                    |
| Payments and integrations         | 6     | Yes (13.1, 13.2, 13.5)                                |
| Legal text                        | 6     | Yes. Razorpay and consumer law need real policies.    |
