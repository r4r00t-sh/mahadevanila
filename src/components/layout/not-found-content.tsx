import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { PageHero } from "./page-hero";

const suggestions = [
  { href: "/stay", label: "The bamboo huts" },
  { href: "/about", label: "About us" },
  { href: "/experiences", label: "Experiences" },
  { href: "/getting-here", label: "Getting here" },
  { href: "/contact", label: "Contact us" },
];

export function NotFoundContent() {
  return (
    <>
      <PageHero
        size="compact"
        eyebrow="Page not found"
        title="This trail fades into the undergrowth"
        intro="The page you were looking for has moved or never existed. Let's get you back on a marked path."
      />
      <Section className="pt-10 md:pt-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <Link href="/" className={buttonVariants({ size: "lg" })}>
            Back to the home page
          </Link>
          <nav aria-label="Suggested pages">
            <ul className="space-y-3">
              {suggestions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-display text-2xl text-forest-900 underline decoration-moss-500/30 underline-offset-[6px] hover:decoration-clay-500"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Section>
    </>
  );
}
