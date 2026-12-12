import { Leaf } from "lucide-react";
import Link from "next/link";
import { Container, Prose } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { ForestImage } from "@/components/ui/forest-image";
import { cn } from "@/lib/utils";

const ingredients = ["Black pepper", "Cloves", "Coffee", "Coconut", "Arecanut"];

const badgeText = "Kerala · Tamil Nadu · Homestyle · ";

function DietMark({ veg }: { veg: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-4 items-center justify-center rounded-[3px] border-[1.5px]",
        veg ? "border-moss-400" : "border-clay-400",
      )}
    >
      {veg ? (
        <span className="size-2 rounded-full bg-moss-400" />
      ) : (
        <span className="size-0 border-x-[4px] border-b-[7px] border-x-transparent border-b-clay-400" />
      )}
    </span>
  );
}

export function DiningTeaser() {
  return (
    <section
      id="dining"
      aria-labelledby="dining-title"
      className="relative isolate overflow-hidden bg-bark-700 py-[clamp(5rem,9vw,9rem)] text-mist-50"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_20%_45%,rgba(217,164,65,0.28),transparent_65%),radial-gradient(ellipse_50%_60%_at_95%_100%,rgba(181,112,63,0.35),transparent_60%)]"
      />
      <Container>
        <div className="site-grid items-center gap-y-16">
          <div className="relative col-span-12 mx-auto w-full max-w-[34rem] md:col-span-8 md:col-start-3 lg:col-span-5 lg:col-start-1 lg:max-w-none">
            <ForestImage
              slot="diningMeal"
              className="aspect-square rounded-full shadow-lift ring-[14px] ring-bark-600/70"
              sizes="(min-width: 1024px) 40vw, 90vw"
            />
            <div
              aria-hidden
              className="absolute -top-6 -right-2 flex size-36 items-center justify-center rounded-full bg-spice-400 text-bark-700 shadow-lift md:-top-4 md:right-4 md:size-44"
            >
              <svg viewBox="0 0 200 200" className="rotate-slow absolute inset-0 size-full">
                <defs>
                  <path id="dining-badge-circle" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
                </defs>
                <text className="fill-current font-sans text-[15px] font-semibold uppercase">
                  <textPath href="#dining-badge-circle" textLength={462} lengthAdjust="spacing">
                    {badgeText}
                  </textPath>
                </text>
              </svg>
              <Leaf className="size-8 md:size-10" strokeWidth={1.4} />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <p className="mb-5 font-display text-base text-spice-300 italic md:text-lg">From earth to table</p>
            <h2 id="dining-title" className="type-section font-display font-light text-balance">
              A true taste of Kerala &amp; Tamil Nadu
            </h2>
            <Prose className="mt-8 space-y-4 text-lg leading-relaxed text-mist-50/80">
              <p>
                Enjoy authentic South Indian cuisine featuring a delicious variety of traditional vegetarian and
                non-vegetarian dishes.
              </p>
              <p>
                Prepared with fresh local ingredients, aromatic spices and homestyle recipes, every meal carries the
                region&apos;s rich culinary heritage.
              </p>
            </Prose>

            <ul className="mt-8 flex flex-wrap gap-3" aria-label="Menus">
              <li className="flex items-center gap-2.5 rounded-full bg-mist-50/10 px-4 py-2 text-sm">
                <DietMark veg />
                Vegetarian
              </li>
              <li className="flex items-center gap-2.5 rounded-full bg-mist-50/10 px-4 py-2 text-sm">
                <DietMark veg={false} />
                Non-vegetarian
              </li>
            </ul>

            <div className="mt-10 border-t border-mist-50/15 pt-8">
              <p className="text-sm text-mist-50/60">Grown on the estate</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {ingredients.map((ingredient) => (
                  <li
                    key={ingredient}
                    className="rounded-full border border-spice-300/40 px-5 py-2 font-display text-lg text-spice-300"
                  >
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>

            <Link href="/dining" className={cn(buttonVariants({ variant: "inverse" }), "mt-10")}>
              About dining
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
