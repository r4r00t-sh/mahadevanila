import Link from "next/link";
import type { CSSProperties } from "react";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { liveWhatsapp } from "@/lib/contact";

// Fixed positions so the field renders identically on server and client
const fireflies = [
  { left: "8%", top: "22%", delay: "0s", size: 6 },
  { left: "17%", top: "58%", delay: "1.4s", size: 4 },
  { left: "26%", top: "34%", delay: "2.8s", size: 5 },
  { left: "38%", top: "70%", delay: "0.6s", size: 4 },
  { left: "47%", top: "18%", delay: "3.6s", size: 6 },
  { left: "58%", top: "62%", delay: "2.1s", size: 5 },
  { left: "66%", top: "30%", delay: "4.4s", size: 4 },
  { left: "74%", top: "52%", delay: "1s", size: 6 },
  { left: "83%", top: "24%", delay: "3.1s", size: 5 },
  { left: "91%", top: "64%", delay: "0.3s", size: 4 },
  { left: "12%", top: "80%", delay: "4.9s", size: 5 },
  { left: "86%", top: "82%", delay: "2.5s", size: 4 },
];

export function ClosingCta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="relative isolate overflow-hidden bg-mist-50 pt-10 pb-14 md:pt-[clamp(6rem,11vw,11rem)] md:pb-[clamp(8rem,14vw,14rem)]"
    >
      <svg
        aria-hidden
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 -z-10 h-[55%] w-full [mask-image:linear-gradient(to_bottom,black_35%,transparent)]"
      >
        <path
          className="fill-sage-200/50"
          d="M0 170 C140 110 260 150 380 118 S620 40 780 92 S1040 168 1180 112 S1380 70 1440 96 V320 H0Z"
        />
        <path
          className="fill-sage-100"
          d="M0 230 C180 180 300 214 460 190 S760 136 920 178 S1200 236 1320 204 S1420 188 1440 192 V320 H0Z"
        />
      </svg>

      <div aria-hidden className="absolute inset-0 -z-10 hidden md:block">
        {fireflies.map((fly) => (
          <span
            key={`${fly.left}-${fly.top}`}
            className="firefly absolute rounded-full bg-spice-400 shadow-[0_0_14px_4px_rgba(217,164,65,0.45)]"
            style={
              {
                left: fly.left,
                top: fly.top,
                width: fly.size,
                height: fly.size,
                animationDelay: fly.delay,
              } satisfies CSSProperties
            }
          />
        ))}
      </div>

      <Container>
        <div className="site-grid gap-y-6 md:gap-y-12">
          <h2
            id="cta-title"
            className="col-span-12 font-display text-[clamp(1.85rem,6.5vw,8.5rem)] leading-[0.98] font-light tracking-[-0.02em] text-balance text-forest-900 xl:col-span-10"
          >
            Your quiet reset begins where the pavement ends.
          </h2>
          <div className="col-span-12 flex flex-col gap-2.5 sm:flex-row lg:col-span-6 lg:col-start-7 lg:justify-end xl:col-span-5 xl:col-start-8">
            <Link href="/book" className={buttonVariants({ size: "lg" })}>
              Check availability
            </Link>
            {liveWhatsapp(siteConfig.contact.whatsapp) ? (
              <a
                href={`https://wa.me/${liveWhatsapp(siteConfig.contact.whatsapp)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Ask us on WhatsApp
              </a>
            ) : (
              <Link href="/contact" className={buttonVariants({ variant: "outline", size: "lg" })}>
                Ask us
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
