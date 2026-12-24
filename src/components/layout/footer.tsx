import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { flattenNav, siteConfig } from "@/config/site";
import { liveEmail, livePhone, liveWhatsapp } from "@/lib/contact";
import { Container } from "./container";
import { OrganicDivider } from "./organic-divider";

function FooterLinkGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group border-b border-mist-50/15 open:pb-3 md:border-0 md:pb-0">
      <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-display text-base text-sage-200 md:mb-4 md:cursor-default md:py-0 [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden className="text-mist-50/50 transition-transform group-open:rotate-45 md:hidden">
          +
        </span>
      </summary>
      <ul className="space-y-2.5 pb-3 text-sm md:pb-0">{children}</ul>
    </details>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const { brand, address, contact } = siteConfig;
  const phone = livePhone(contact.phone);
  const whatsapp = liveWhatsapp(contact.whatsapp);
  const email = liveEmail(contact.email);

  return (
    <footer className="relative overflow-hidden bg-forest-900 text-mist-50">
      <OrganicDivider className="hidden bg-mist-50 text-forest-900 md:block" />
      <Container className="grid gap-6 pt-10 pb-8 md:grid-cols-12 md:gap-10 md:pt-24 md:pb-16">
        <div className="md:col-span-5 lg:col-span-4">
          <Image
            src={brand.logo}
            alt={brand.name}
            width={1024}
            height={753}
            className="h-32 w-auto object-contain md:h-40"
          />
          <address className="mt-4 space-y-1 text-sm leading-relaxed text-mist-50/70 not-italic md:mt-8">
            <span className="block">{address.line1}</span>
            <span className="block">{address.line2}</span>
            <span className="block">
              {address.state}, {address.country}
            </span>
            <span className="block pt-2">Access via {address.accessVia}</span>
          </address>
        </div>

        <nav aria-label="Footer" className="text-sm md:col-span-4 md:grid md:grid-cols-2 md:gap-10 lg:col-span-5 lg:grid-cols-3">
          <FooterLinkGroup title="Explore">
            {flattenNav().map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-mist-50/80 transition-colors hover:text-mist-50">
                  {item.label}
                </Link>
              </li>
            ))}
          </FooterLinkGroup>
          <FooterLinkGroup title="Good to know">
            {siteConfig.footerLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-mist-50/80 transition-colors hover:text-mist-50">
                  {item.label}
                </Link>
              </li>
            ))}
          </FooterLinkGroup>
          <FooterLinkGroup title="Get in touch">
            {phone && (
              <li>
                <a href={`tel:${phone}`} className="text-mist-50/80 transition-colors hover:text-mist-50">
                  {phone}
                </a>
              </li>
            )}
            {whatsapp && (
              <li>
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-mist-50/80 transition-colors hover:text-mist-50"
                >
                  WhatsApp us
                </a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`} className="break-all text-mist-50/80 transition-colors hover:text-mist-50">
                  {email}
                </a>
              </li>
            )}
            {!phone && !whatsapp && !email && (
              <li>
                <Link href="/contact/" className="text-mist-50/80 transition-colors hover:text-mist-50">
                  Contact form
                </Link>
              </li>
            )}
          </FooterLinkGroup>
        </nav>

        <div className="md:col-span-3 lg:col-span-3 lg:pt-2">
          <p className="font-display text-sm leading-relaxed text-sage-200/80 italic">{siteConfig.sustainabilityLine}</p>
          <p className="mt-4 text-xs leading-relaxed text-mist-50/50 md:mt-6">
            © {year} {brand.legalEntity}. All rights reserved.
          </p>
        </div>
      </Container>

      <div aria-hidden className="pointer-events-none hidden overflow-hidden pb-4 select-none md:block">
        <p
          className="whitespace-nowrap text-center font-display text-[clamp(4rem,14vw,14rem)] leading-none"
          style={{
            color: "transparent",
            WebkitTextStroke: "1px color-mix(in srgb, var(--color-sage-200) 22%, transparent)",
          }}
        >
          {brand.name}
        </p>
      </div>
    </footer>
  );
}
