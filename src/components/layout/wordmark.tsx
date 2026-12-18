import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type WordmarkProps = {
  className?: string;
  onClick?: () => void;
  /** Compact mark for tight chrome (header, admin). Default is header-sized. */
  size?: "sm" | "md" | "lg";
};

/** Fills the taller header slot so the wordmark stays readable. */
const sizeClass = {
  sm: "h-12 w-auto md:h-14",
  md: "h-16 w-auto md:h-[4.5rem]",
  lg: "h-20 w-auto md:h-24",
} as const;

export function Wordmark({ className, onClick, size = "md" }: WordmarkProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("group inline-flex shrink-0 items-center", className)}
      aria-label={`${siteConfig.brand.name} — home`}
    >
      <Image
        src={siteConfig.brand.logo}
        alt={siteConfig.brand.name}
        width={1024}
        height={753}
        priority
        className={cn(sizeClass[size], "object-contain")}
      />
    </Link>
  );
}
