import type { ReactNode } from "react";
import { ForestImage } from "@/components/ui/forest-image";
import type { ImageSlot } from "@/config/images";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { OrganicDivider } from "./organic-divider";

type PageHeroProps = {
  title: ReactNode;
  intro?: ReactNode;
  eyebrow?: ReactNode;
  image?: ImageSlot;
  size?: "default" | "compact";
  children?: ReactNode;
};

/** Dark opening band for inner pages; sits under the transparent header. */
export function PageHero({ title, intro, eyebrow, image, size = "default", children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-900 text-mist-50">
      {image && (
        <>
          <ForestImage slot={image} className="absolute inset-0 -z-20" sizes="100vw" preload />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-t from-forest-900 via-forest-900/70 to-forest-900/40"
          />
        </>
      )}
      <div aria-hidden className="light-rays absolute inset-0 -z-10" />
      <Container
        className={cn(
          size === "compact" ? "pt-36 pb-14 md:pt-44 md:pb-20" : "pt-40 pb-20 md:pt-52 md:pb-28",
        )}
      >
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8 lg:col-span-9">
            {eyebrow && <p className="mb-5 font-display text-lg text-sage-200 italic">{eyebrow}</p>}
            <h1
              className={cn(
                "font-display leading-[1.05] font-light text-balance",
                size === "compact"
                  ? "text-[clamp(2.25rem,5vw,4rem)]"
                  : "text-[clamp(2.75rem,6.5vw,5.75rem)]",
              )}
            >
              {title}
            </h1>
          </div>
          {intro && (
            <div className="site-prose text-lg leading-relaxed text-mist-50/80 md:col-span-4 lg:col-span-3 md:pb-2">
              {intro}
            </div>
          )}
        </div>
        {children}
      </Container>
      <OrganicDivider className="text-mist-50" />
    </section>
  );
}
