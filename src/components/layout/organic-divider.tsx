import { cn } from "@/lib/utils";

type OrganicDividerProps = {
  /**
   * `ridge`: layered hill silhouette that rises into the next section. Set the
   * background to the section above and the text colour to the section below,
   * e.g. `className="bg-forest-900 text-mist-50"`.
   * `leaf`: a quiet in-section break — a hairline with a small leaf.
   */
  variant?: "ridge" | "leaf";
  flip?: boolean;
  className?: string;
};

export function OrganicDivider({ variant = "ridge", flip = false, className }: OrganicDividerProps) {
  if (variant === "leaf") {
    return (
      <div aria-hidden className={cn("flex items-center gap-4 text-moss-500", className)}>
        <span className="h-px flex-1 bg-linear-to-r from-transparent to-current opacity-40" />
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M5 19C5 10 11 5 20 4c-.5 9-5.5 15-15 15Z" />
          <path d="M5 19 13 11" strokeLinecap="round" />
        </svg>
        <span className="h-px flex-1 bg-linear-to-l from-transparent to-current opacity-40" />
      </div>
    );
  }

  return (
    <div aria-hidden className={cn("relative -mb-px leading-[0]", flip && "rotate-180", className)}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-12 w-full md:h-20"
        fill="currentColor"
      >
        <path
          opacity="0.35"
          d="M0 70 C120 40 220 58 330 44 S560 12 700 34 S960 70 1090 46 S1330 18 1440 40 V120 H0Z"
        />
        <path d="M0 96 C160 70 280 92 420 78 S690 52 830 72 S1100 100 1240 82 S1390 70 1440 76 V120 H0Z" />
      </svg>
    </div>
  );
}
