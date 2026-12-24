import type { ReactNode } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { liveEmail, livePhone } from "@/lib/contact";
import { Container, Grid } from "./container";
import { PageHero } from "./page-hero";

type LegalPageProps = {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
};

export function LegalPage({ title, intro, children }: LegalPageProps) {
  const email = liveEmail(siteConfig.contact.email);
  const phone = livePhone(siteConfig.contact.phone);

  return (
    <>
      <PageHero size="compact" eyebrow="Policies" title={title} intro={intro} />
      <div className="bg-mist-50 py-14 md:py-20">
        <Container>
          <Grid>
            <article className="prose-forest col-span-12 lg:col-span-9 xl:col-span-8 [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-forest-900 [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
              <p className="mt-0! text-sm text-forest-900/60">Last updated: 24 December 2026</p>
              {children}
              <h2>Contact</h2>
              <p>
                {siteConfig.brand.legalEntity}
                <br />
                {siteConfig.address.full}
                {email && (
                  <>
                    <br />
                    Email: <a href={`mailto:${email}`}>{email}</a>
                  </>
                )}
                {phone && (
                  <>
                    <br />
                    Phone: <a href={`tel:${phone}`}>{phone}</a>
                  </>
                )}
                <br />
                <Link href="/contact/">Write to us through the contact form</Link>
              </p>
            </article>
          </Grid>
        </Container>
      </div>
    </>
  );
}
