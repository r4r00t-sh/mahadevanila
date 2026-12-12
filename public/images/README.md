# Image slots

Every photo on the site is referenced by a named slot in `src/config/images.ts`.
Until real photography is supplied, each slot renders a muted SVG placeholder from
`public/images/placeholders/`.

## Replacing a placeholder

1. Export the photo as JPG or WebP, at least 2400 px on the long edge for hero/full-bleed
   slots and 1600 px for everything else. Keep files under ~600 KB.
2. Save it at the **target path** listed below (relative to `public/`).
3. In `src/config/images.ts`, set that slot's `src` to the same path as its `photo`.
4. Review the slot's `alt` text so it describes the actual photo.

`next/image` handles resizing and modern formats automatically for JPG/WebP files.

## Shot list

| Slot            | Target path                                      | Ratio      | Used on                          | Brief                                                                      |
| --------------- | ------------------------------------------------ | ---------- | -------------------------------- | -------------------------------------------------------------------------- |
| `heroCanopy`    | `images/hero/forest-canopy.jpg`                  | 16:9 / 3:4 | Home hero, Stay hero, 404        | Wide forest canopy or misty ridgeline; calm, room for text on the left     |
| `retreatHills`  | `images/retreat/emerald-hills.jpg`               | 4:5        | Home intro, Contact              | Emerald hills meeting spice plantations                                    |
| `hutExterior`   | `images/stay/bamboo-hut-exterior.jpg`            | 4:5        | Home stay teaser, Stay, Gallery  | Bamboo hut among the trees, daylight                                       |
| `hutInterior`   | `images/stay/bamboo-hut-interior.jpg`            | 4:3        | Stay, Gallery                    | Hut interior with the forest visible through the window                    |
| `hutFamily`     | `images/stay/family-hut.jpg`                     | 4:3        | Stay, Gallery                    | Family-sized hut, showing space                                            |
| `canopyMorning` | `images/stay/misty-morning.jpg`                  | 3:2        | Stay, Gallery                    | Misty mountain view at dawn from a hut                                     |
| `waterfall`     | `images/experiences/waterfall-cascade.jpg`       | 3:4        | Home strip, Experiences, Gallery | Hidden cascade on a mountain stream                                        |
| `streamBath`    | `images/experiences/stream-bath.jpg`             | 4:3        | Experiences, Gallery             | Guests in a stream pool (model releases required)                          |
| `naturalPool`   | `images/experiences/natural-pool.jpg`            | 3:2        | Home strip, Experiences, Gallery | Natural-water swimming pool with surrounding greenery                      |
| `spiceWalk`     | `images/experiences/spice-walk.jpg`              | 3:4        | Home strip, Experiences, Gallery | Pepper vines, cloves, coffee, coconut or arecanut groves                   |
| `organicFarm`   | `images/experiences/organic-farm.jpg`            | 4:3        | Experiences, Gallery             | Hands-on farming, ideally with children                                    |
| `estateDairy`   | `images/experiences/estate-dairy.jpg`            | 3:2        | Experiences, Gallery             | Farm animals grazing (brochure page 10)                                    |
| `campfire`      | `images/experiences/campfire.jpg`                | 3:4        | Home strip, Experiences, Gallery | Evening campfire, starry sky                                               |
| `forestTrek`    | `images/experiences/forest-trek.jpg`             | 3:4        | Home strip, Experiences, Gallery | Guided trek on a forest trail                                              |
| `hornbill`      | `images/wildlife/hornbill.jpg`                   | 4:3        | Wildlife Safety, Gallery         | Indian hornbill or emerald dove (own photography only — no stock wildlife) |
| `offRoadJeep`   | `images/getting-here/4x4-trail.jpg`              | 16:9       | Home off-road, Getting Here      | Estate 4x4 jeep on the forest trail                                        |
| `diningMeal`    | `images/dining/south-indian-meal.jpg`            | 4:5        | Home dining, Dining, Gallery     | Traditional South Indian meal, natural light                               |
| `diningSpices`  | `images/dining/estate-spices.jpg`                | 4:3        | Dining, Gallery                  | Fresh estate spices: pepper, cloves                                        |
| `seasonPeak`    | `images/seasons/october-february.jpg`            | 4:3        | Season strip, Plan Your Visit    | Clear, crisp morning; waterfalls full                                      |
| `seasonMonsoon` | `images/seasons/june-september.jpg`              | 4:3        | Season strip, Plan Your Visit    | Monsoon mist through bamboo                                                |
| `seasonSummer`  | `images/seasons/march-may.jpg`                   | 4:3        | Season strip, Plan Your Visit    | Shaded canopy, cool stream                                                 |

## Also needed

- **Logo / wordmark** — SVG preferred (`images/brand/logo.svg`). The header currently uses a typeset wordmark.
- **Open Graph image** — 1200×630 JPG for link previews. Until supplied, a text-only default is generated by
  `src/app/opengraph-image.tsx`; to use a photo, replace that file with `src/app/opengraph-image.jpg`.
- **Favicon set** — replace `src/app/favicon.ico` with the brand mark.

## Guidelines

- Use the estate's own photography only. Do not use stock images of wildlife or other properties.
- Obtain model releases for any identifiable guests or staff, and parental consent for children.
- Favour natural light and muted, earthy grading so photos sit well with the forest palette.
