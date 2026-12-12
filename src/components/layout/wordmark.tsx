import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type WordmarkProps = {
  className?: string;
  onClick?: () => void;
};

export function Wordmark({ className, onClick }: WordmarkProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("group inline-flex flex-col leading-none", className)}
      aria-label={`${siteConfig.brand.name} — home`}
    >
      <span className="font-display text-[1.4rem] font-medium tracking-tight md:text-2xl">
        {siteConfig.brand.name}
      </span>
      <span className="mt-1 text-[0.7rem] font-medium tracking-[0.18em] opacity-70">
        {siteConfig.brand.tagline.toLowerCase()}
      </span>
    </Link>
  );
}
