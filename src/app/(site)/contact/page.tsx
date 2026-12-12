import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Grid } from "@/components/layout/container";
import { PageHero } from "@/components/layout/page-hero";
import { ForestImage } from "@/components/ui/forest-image";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Maha Devanila by phone, WhatsApp, email or the contact form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { contact, address, brand } = siteConfig;

  return (
    <>
      <PageHero
        image="retreatHills"
        size="compact"
        title="Write to us"
        intro="Questions about dates, getting here, or planning a family stay? We're happy to help."
      />

      <Section className="pt-10 md:pt-14">
        <Grid className="gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <ContactForm />
          </div>

          <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
            <ul className="space-y-6">
              <li className="flex gap-4">
                <Phone aria-hidden className="mt-0.5 size-5 shrink-0 text-moss-500" strokeWidth={1.6} />
                <div>
                  <p className="text-sm text-forest-900/60">Call</p>
                  <a href={`tel:${contact.phone}`} className="text-lg text-forest-900 hover:underline">
                    {contact.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MessageCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-moss-500" strokeWidth={1.6} />
                <div>
                  <p className="text-sm text-forest-900/60">WhatsApp</p>
                  <a
                    href={`https://wa.me/${contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg text-forest-900 hover:underline"
                  >
                    Message us
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail aria-hidden className="mt-0.5 size-5 shrink-0 text-moss-500" strokeWidth={1.6} />
                <div>
                  <p className="text-sm text-forest-900/60">Email</p>
                  <a href={`mailto:${contact.email}`} className="text-lg break-all text-forest-900 hover:underline">
                    {contact.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-moss-500" strokeWidth={1.6} />
                <div>
                  <p className="text-sm text-forest-900/60">Address</p>
                  <address className="leading-relaxed text-forest-900 not-italic">
                    {brand.legalEntity}
                    <br />
                    {address.line1}
                    <br />
                    {address.line2}
                    <br />
                    {address.state}, {address.country}
                  </address>
                </div>
              </li>
            </ul>
            <ForestImage
              slot="retreatHills"
              className="mt-10 hidden aspect-[4/3] rounded-[2rem_5rem_2rem_2rem] lg:block"
              sizes="33vw"
            />
          </aside>
        </Grid>
      </Section>
    </>
  );
}
