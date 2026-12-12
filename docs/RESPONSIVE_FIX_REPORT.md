# Hero booking bar + responsive / mobile condense — report

**Date:** 2026-04-12  
**Status:** Acceptance items A–C largely met; Lighthouse not re-run in this pass.

## A. Booking bar clipping — root cause & fix

**Root cause:** The bar lived inside (or flush against) the hero while the next section (`#retreat`) used an opaque `bg-mist-50` and painted over the bar’s lower half. Combined with overflow clipping on decorative hero layers and a fixed bottom action bar covering the CTA on mobile, the bar looked horizontally sliced.

**Fix:**
- Booking bar is a sibling **between** hero and intro: `relative z-30` wrapper with negative top margin (`-mt-8 md:-mt-20`).
- Intro is `relative z-0` so it never stacks above the bar.
- `overflow: hidden` applies only to the hero **background** layer (hills / mist / particles), not the content stack.
- Native date/selects replaced with `DateRangeField` (popover / mobile sheet, `DD MMM`, past dates disabled) and `GuestsField` (+/− steppers).
- Overlay styling: border, soft shadow, 52px-tall controls.
- Mobile action bar hides while the availability form overlaps the bottom chrome.

**Proof:** Playwright hit-tests at form corners + CTA (`tests/responsive.spec.ts`). Screenshots in `docs/responsive-shots/` (`hero-bar-BEFORE.png` vs `bar-proof-*`, `hero-bar-*`).

## B. Responsive pass

- Automated: **no horizontal scroll** on `/`, `/stay`, `/experiences`, `/dining`, `/getting-here`, `/plan-your-visit`, `/contact`, `/book` at **360** and **390** — 16/16 passed.
- Compact header + full-screen menu (existing); slim 56px bottom action bar; hidden on `/book` and booking routes.
- Booking flow: step chips, **sticky mobile summary bar** (`MobileFlowBar`) with expand-to-breakdown + Continue; desktop aside unchanged.
- Floating **Back to top** after ~1.5 viewports.
- Footer: accordion link groups on mobile; giant stroke wordmark desktop-only.

## C. Mobile home length

| Metric (390×844) | Before (this effort) | After |
| --- | ---: | ---: |
| `scrollHeight` | ~7269–8500+ px (earlier ~10–15 screens) | **5030 px** |
| Screens | ~10+ | **5.96** |

**Hidden / merged on `< md`:**
| Desktop section | Mobile treatment |
| --- | --- |
| Journey trail + marquee | Hidden; experiences carousel only |
| Sounds of nature | Merged into dining card |
| Dining teaser (long) | `MobileDiningSounds` |
| Off-road + route map + day timeline | `MobileGettingHereCard` (3 steps + link) |
| Season strip + pack teaser | `MobileSeasonPack` (chips + packing link) |
| Gallery teaser | `MobileGalleryGrid` 2×2 |
| Guest voices | Hidden |
| Organic dividers | Mostly desktop-only |
| Intro second image / long copy | Read more; compact 2×2 stats |
| Wildlife grid | Swipe row of 5 |

## D. Checklist

| Item | Result |
| --- | --- |
| Bar fully visible / clickable (hit-test) | Pass @ 1280×700 and sampled widths |
| Date range + guests pickers | Implemented |
| No horizontal scroll @ 360 / 390 | Pass (Playwright) |
| Mobile home ~5–6 screens | **5.96** @ 390 |
| Booking sticky summary (mobile) | `MobileFlowBar` |
| Screenshots Home / Stay / Book | `docs/responsive-shots/` |
| Lighthouse 90+ / CLS | **Not run this pass** — client or CI follow-up |
| Inner pages ≤3–4 screens / admin cards | Partial — home + booking prioritized; Stay/Experiences/Dining/admin still need a dedicated trim if required |

## Files touched (high level)

- `src/app/(site)/page.tsx` — bar wrapper; mobile hide/merge
- `src/components/home/hero.tsx`, `intro-retreat.tsx`, `stay-teaser.tsx`, `experience-strip.tsx`, `wildlife-strip.tsx`, `closing-cta.tsx`, `mobile-home-condensed.tsx`
- `src/components/booking/booking-bar.tsx`, `date-range-field.tsx`, `guests-field.tsx`, `booking-flow.tsx`, `mobile-flow-bar.tsx`
- `src/components/layout/footer.tsx`, `site-shell.tsx`, `mobile-action-bar.tsx`, `back-to-top.tsx`
- `tests/responsive.spec.ts`
- `docs/responsive-shots/*`

## Needs a client decision

1. Confirm whether guest voices should appear anywhere on mobile home (currently hidden).
2. Confirm mobile home section order / copy shortening (shorter intro headline on mobile).
3. Whether inner pages (Stay, Experiences, Getting Here, Plan) must hit the same ~3–4 screen budget in a follow-up.
4. Lighthouse budget run on staging before launch.
