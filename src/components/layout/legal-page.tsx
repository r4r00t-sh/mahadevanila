import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { Container, Grid } from "./container";
import { PageHero } from "./page-hero";

/** Preview: show neutral sample placeholders (no [CONFIRM] markers). */
export function Confirm({ children }: { children?: ReactNode }) {
  if (!children) return <span className="text-forest-900/70">sample</span>;
  return <span className="text-forest-900/80">{children}</span>;
}

type LegalPageProps = {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
};

export function LegalPage({ title, intro, children }: LegalPageProps) {
  return (
    <>
      <PageHero size="compact" eyebrow="Policies" title={title} intro={intro} />
      <div className="bg-mist-50 py-14 md:py-20">
        <Container>
          <Grid>
            <article className="prose-forest col-span-12 lg:col-span-9 xl:col-span-8 [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-forest-900 [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
              <p className="mt-0! text-sm text-forest-900/60">
                Last updated: <Confirm>1 April 2026 (sample)</Confirm>
              </p>
              <p className="text-xs text-forest-900/50">
                Design preview — legal wording below uses sample placeholders, not final counsel-approved text.
              </p>
              {children}
              <h2>Contact</h2>
              <p>
                {siteConfig.brand.legalEntity}
                <br />
                {siteConfig.address.full}
                <br />
                Email: <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
                <br />
                Phone: <a href={`tel:${siteConfig.contact.phone}`}>{siteConfig.contact.phone}</a>
              </p>
            </article>
          </Grid>
        </Container>
      </div>
    </>
  );
}
