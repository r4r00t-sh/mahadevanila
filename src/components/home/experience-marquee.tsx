import { experiences } from "@/content/experiences";
import { cn } from "@/lib/utils";

function Leaf() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5 shrink-0 text-moss-500" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M5 19C5 10 11 5 20 4c-.5 9-5.5 15-15 15Z" />
      <path d="M5 19 13 11" strokeLinecap="round" />
    </svg>
  );
}

/** Slow ribbon of experience names. The list is repeated so the -50% loop is seamless. */
export function ExperienceMarquee({ className }: { className?: string }) {
  const names = experiences.map((experience) => experience.title);
  return (
    <div className={cn("overflow-hidden border-y border-forest-900/10 py-5 md:py-7", className)}>
      <p className="sr-only">{names.join(", ")}</p>
      <div aria-hidden className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {names.map((name) => (
              <li
                key={name}
                className="flex items-center gap-8 pr-8 font-display text-[clamp(1.5rem,3vw,2.75rem)] leading-none font-light whitespace-nowrap text-forest-900 italic md:gap-12 md:pr-12"
              >
                {name}
                <Leaf />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
