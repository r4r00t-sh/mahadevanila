import { Section } from "@/components/ui/section";

const SAMPLE_REVIEWS = [
  {
    id: "r1",
    quote: "The quietest three days we have had in years — mist, birds, and a fire at dusk.",
    guestName: "Asha M.",
    location: "Bengaluru",
    rating: 5,
  },
  {
    id: "r2",
    quote: "The 4x4 arrival felt like the start of the adventure. Food from the estate was wonderful.",
    guestName: "Rohan P.",
    location: "Chennai",
    rating: 5,
  },
  {
    id: "r3",
    quote: "Perfect for our kids — screen-free, muddy boots, and early mornings with the hornbills.",
    guestName: "Priya N.",
    location: "Kochi",
    rating: 4,
  },
];

/** Desktop home only — sample quotes for the design preview. */
export function GuestVoices() {
  return (
    <Section id="guest-voices" tone="sage" eyebrow="In their words" title="From guests who have stayed">
      <p className="mb-6 text-xs text-forest-900/50">Sample quotes for design preview</p>
      <ul className="grid gap-6 md:grid-cols-2 md:gap-(--site-gap) xl:grid-cols-3">
        {SAMPLE_REVIEWS.map((review) => (
          <li key={review.id} className="flex flex-col rounded-[1.75rem] bg-white/60 p-7 md:p-9">
            <figure className="flex flex-1 flex-col">
              <p className="mb-4 text-sm tracking-[0.2em] text-spice-400" aria-label={`Rated ${review.rating} out of 5`}>
                {"★".repeat(review.rating)}
                <span className="text-forest-900/15">{"★".repeat(5 - review.rating)}</span>
              </p>
              <blockquote className="flex-1 font-display text-xl leading-snug text-forest-900 md:text-2xl">
                <p>&ldquo;{review.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-6 text-sm text-forest-900/65">
                <span className="font-medium text-forest-900">{review.guestName}</span>
                {review.location && <span> · {review.location}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
