import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";

const tones = {
  mist: "bg-mist-50 text-forest-900",
  sage: "bg-sage-100 text-forest-900",
  forest: "bg-forest-900 text-mist-50",
  bark: "bg-bark-700 text-mist-50",
} as const;

type SectionProps = {
  id?: string;
  eyebrow?: ReactNode;
  title?: ReactNode;
  intro?: ReactNode;
  tone?: keyof typeof tones;
  align?: "start" | "center" | "spread";
  as?: "h2" | "h3";
  className?: string;
  containerClassName?: string;
  /** When true, children manage their own Container (for edge-bleeding galleries) */
  bleed?: boolean;
  headerAction?: ReactNode;
  children?: ReactNode;
};

export function Section({
  id,
  eyebrow,
  title,
  intro,
  tone = "mist",
  align = "start",
  as: Heading = "h2",
  className,
  containerClassName,
  bleed = false,
  headerAction,
  children,
}: SectionProps) {
  const dark = tone === "forest" || tone === "bark";
  const hasHeader = Boolean(eyebrow || title || intro || headerAction);
  const headingId = id && title ? `${id}-title` : undefined;

  const header = hasHeader ? (
    <header
      className={cn(
        "mb-8 md:mb-16",
        align === "center" && "mx-auto text-center",
        align === "spread" && "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between",
        align !== "spread" && align !== "center" && "max-w-[42rem]",
      )}
    >
      <div className={align === "spread" ? "max-w-[48rem]" : undefined}>
        {eyebrow && (
          <p className={cn("mb-4 font-display text-base italic md:text-lg", dark ? "text-sage-200" : "text-moss-500")}>
            {eyebrow}
          </p>
        )}
        {title && (
          <Heading
            id={headingId}
            className={cn(
              "font-display text-[clamp(1.85rem,3.4vw,3.75rem)] leading-[1.08] font-light text-balance",
              dark ? "text-mist-50" : "text-forest-900",
            )}
          >
            {title}
          </Heading>
        )}
        {intro && (
          <div
            className={cn(
              "mt-5 text-[clamp(1.05rem,1.15vw,1.2rem)] leading-relaxed",
              dark ? "text-mist-50/80" : "text-forest-900/75",
              align === "center" ? "mx-auto site-prose" : "site-prose",
            )}
          >
            {intro}
          </div>
        )}
      </div>
      {headerAction}
    </header>
  ) : null;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("relative py-[clamp(3rem,6vw,8rem)]", tones[tone], className)}
    >
      {bleed ? (
        <>
          {hasHeader && <Container className={containerClassName}>{header}</Container>}
          {children}
        </>
      ) : (
        <Container className={containerClassName}>
          {header}
          {children}
        </Container>
      )}
    </section>
  );
}
