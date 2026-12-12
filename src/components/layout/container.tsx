import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Width system
 * - Section backgrounds always bleed full viewport (put bg on the section, not inside Container)
 * - Container: default content rail, max 1760px with fluid side padding
 * - Prose: readable measure for paragraphs only (~60–68ch), used inside wide grids
 */

type PolymorphicProps<T extends ElementType> = {
  as?: T;
  className?: string;
  children?: ReactNode;
};

export function Container({
  as: Tag = "div",
  className,
  children,
  narrow = false,
}: PolymorphicProps<"div" | "header" | "footer" | "nav" | "main"> & {
  /** Slightly tighter rail for forms / legal bodies that shouldn't stretch endlessly */
  narrow?: boolean;
}) {
  return (
    <Tag
      className={cn(
        "site-container w-full",
        narrow ? "site-container--narrow" : null,
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export function Prose({
  as: Tag = "div",
  className,
  children,
}: PolymorphicProps<"div" | "p" | "article">) {
  return <Tag className={cn("site-prose", className)}>{children}</Tag>;
}

/** 12-column fluid grid used inside Container */
export function Grid({
  as: Tag = "div",
  className,
  children,
}: PolymorphicProps<"div" | "ul" | "ol">) {
  return <Tag className={cn("site-grid", className)}>{children}</Tag>;
}
