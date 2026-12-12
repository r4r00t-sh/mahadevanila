import { ArrowUpRight, Backpack, Baby, Flashlight, Footprints, Shirt, Umbrella, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { packingList } from "@/content/packing";

type PackingId = (typeof packingList)[number]["id"];

const icons: Record<PackingId, LucideIcon> = {
  footwear: Footprints,
  clothing: Shirt,
  "stream-rain": Umbrella,
  trail: Backpack,
  evening: Flashlight,
  kids: Baby,
};

export function PackTeaser() {
  return (
    <section id="pack" aria-labelledby="pack-title" className="relative bg-mist-50 py-[clamp(4.5rem,8vw,8rem)]">
      <Container>
        <div className="site-grid items-end gap-y-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="mb-5 font-display text-base text-moss-500 italic md:text-lg">Plan your visit</p>
            <h2 id="pack-title" className="type-section font-display font-light text-balance text-forest-900">
              What to pack for your forest escape
            </h2>
          </div>
          <p className="site-prose col-span-12 text-lg leading-relaxed text-forest-900/75 lg:col-span-4 lg:col-start-9">
            Sturdy shoes, quick-dry towels, a torch for after dusk — and leave the work laptop behind.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3 lg:gap-5">
          {packingList.map((group) => {
            const Icon = icons[group.id];
            return (
              <li key={group.id}>
                <Link
                  href="/plan-your-visit#packing"
                  className="group flex h-full flex-col rounded-[1.75rem] border border-forest-900/10 bg-white/50 p-7 transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-forest-900/20 hover:bg-sage-100 md:p-8"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center rounded-full bg-sage-100 text-moss-500 transition-colors group-hover:bg-mist-50">
                      <Icon aria-hidden className="size-5" strokeWidth={1.5} />
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 text-forest-900/30 transition-colors group-hover:text-clay-500"
                    />
                  </div>
                  <h3 className="mt-8 font-display text-2xl text-forest-900">{group.title}</h3>
                  <p className="mt-2 leading-relaxed text-forest-900/70">{group.items[0].label}</p>
                  <p className="mt-auto pt-6 text-sm text-forest-900/50">
                    {group.items.length} items on the list
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
