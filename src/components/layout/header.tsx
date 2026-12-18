"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Suspense,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { buttonVariants } from "@/components/ui/button";
import { isNavMenu, siteConfig, type NavEntry, type NavMenu } from "@/config/site";
import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Wordmark } from "./wordmark";

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function getScrollState() {
  const y = window.scrollY;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  return { scrolled: y > 24, progress: Math.min(1, y / max) };
}

let cached = { scrolled: false, progress: 0 };
const getScrolled = () => {
  cached = getScrollState();
  return cached.scrolled;
};
const getProgress = () => cached.progress;
const getServerFalse = () => false;
const getServerZero = () => 0;

function subscribeHeroState(onChange: () => void) {
  const obs = new MutationObserver(onChange);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-hero-state"] });
  return () => obs.disconnect();
}
const getHeroState = () => document.documentElement.dataset.heroState ?? null;
const getServerHeroState = () => null;

function normalizePath(pathname: string) {
  return pathname.replace(/\/+$/, "") || "/";
}

function pathMatches(pathname: string, href: string) {
  const path = normalizePath(pathname);
  const target = normalizePath(href);
  return path === target || path.startsWith(`${target}/`);
}

function navEntryActive(pathname: string, item: NavEntry) {
  if (isNavMenu(item)) return item.items.some((child) => pathMatches(pathname, child.href));
  return pathMatches(pathname, item.href);
}

type NavItemProps = {
  href: string;
  label: string;
  className?: string;
  activeClassName?: string;
  onNavigate?: () => void;
};

function NavAnchor({
  href,
  label,
  className,
  activeClassName,
  onNavigate,
  active = false,
}: NavItemProps & { active?: boolean }) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(className, active && activeClassName)}
    >
      {label}
    </Link>
  );
}

function ActiveNavAnchor(props: NavItemProps) {
  const pathname = usePathname();
  const active = pathMatches(pathname, props.href);
  return <NavAnchor {...props} active={active} />;
}

function NavItem(props: NavItemProps) {
  return (
    <Suspense fallback={<NavAnchor {...props} />}>
      <ActiveNavAnchor {...props} />
    </Suspense>
  );
}

function DesktopNavMenu({
  item,
  solid,
  onNavigate,
}: {
  item: NavMenu;
  solid: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const menuId = useId();
  const rootRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<number>(0);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const active = navEntryActive(pathname, item);

  const clearCloseTimer = () => {
    window.clearTimeout(closeTimer.current);
  };

  const closeSoon = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setOpenPath(null), 140);
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpenPath(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <li
      ref={rootRef}
      className="relative"
      onMouseEnter={() => {
        clearCloseTimer();
        setOpenPath(pathname);
      }}
      onMouseLeave={closeSoon}
    >
      <button
        type="button"
        className={cn(
          "relative inline-flex items-center gap-1 py-2 opacity-85 transition-opacity hover:opacity-100",
          (open || active) && "opacity-100",
          active && "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-current",
        )}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={menuId}
        onClick={() => setOpenPath(pathname)}
      >
        {item.label}
        <ChevronDown
          aria-hidden
          className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
          strokeWidth={1.75}
        />
      </button>
      <div
        id={menuId}
        hidden={!open}
        className={cn(
          "absolute top-full left-1/2 z-50 mt-3 min-w-[13.5rem] -translate-x-1/2 rounded-2xl px-2 py-2 shadow-[0_18px_40px_rgba(15,42,30,0.18)]",
          solid ? "bg-mist-50 text-forest-900" : "bg-forest-900/95 text-mist-50 backdrop-blur-md",
        )}
      >
        <ul className="space-y-0.5">
          {item.items.map((child) => {
            const childActive = pathMatches(pathname, child.href);
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  onClick={() => {
                    setOpenPath(null);
                    onNavigate?.();
                  }}
                  aria-current={childActive ? "page" : undefined}
                  className={cn(
                    "block rounded-xl px-3 py-2 text-[0.9rem] transition-colors",
                    solid
                      ? childActive
                        ? "bg-sage-100 text-forest-900"
                        : "text-forest-900/80 hover:bg-sage-100 hover:text-forest-900"
                      : childActive
                        ? "bg-mist-50/10 text-mist-50"
                        : "text-mist-50/85 hover:bg-mist-50/10 hover:text-mist-50",
                  )}
                >
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}

function DesktopNavMenuFallback({ item }: { item: NavMenu }) {
  return (
    <li>
      <span className="inline-flex items-center gap-1 py-2 opacity-85">
        {item.label}
        <ChevronDown aria-hidden className="size-3.5" strokeWidth={1.75} />
      </span>
    </li>
  );
}

function DesktopNavEntry({ item, solid }: { item: NavEntry; solid: boolean }) {
  if (isNavMenu(item)) {
    return (
      <Suspense fallback={<DesktopNavMenuFallback item={item} />}>
        <DesktopNavMenu item={item} solid={solid} />
      </Suspense>
    );
  }

  return (
    <li>
      <NavItem
        href={item.href}
        label={item.label}
        className="relative py-2 opacity-85 transition-opacity hover:opacity-100"
        activeClassName="opacity-100 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-current"
      />
    </li>
  );
}

function MobileNavGroup({
  item,
  onNavigate,
}: {
  item: NavMenu;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const active = navEntryActive(pathname, item);

  return (
    <details className="group" open={active || undefined}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 font-display text-[clamp(2rem,8vw,3.25rem)] text-mist-50/85 transition-colors hover:text-mist-50 [&::-webkit-details-marker]:hidden">
        <span className={active ? "text-spice-300" : undefined}>{item.label}</span>
        <ChevronDown
          aria-hidden
          className="size-6 shrink-0 text-mist-50/60 transition-transform group-open:rotate-180"
          strokeWidth={1.5}
        />
      </summary>
      <ul className="mb-3 ml-1 space-y-1 border-l border-mist-50/15 pl-5">
        {item.items.map((child) => (
          <li key={child.href}>
            <NavItem
              href={child.href}
              label={child.label}
              onNavigate={onNavigate}
              className="block py-2 text-lg text-mist-50/75 transition-colors hover:text-mist-50"
              activeClassName="text-spice-300"
            />
          </li>
        ))}
      </ul>
    </details>
  );
}

function MobileNavEntry({
  item,
  onNavigate,
}: {
  item: NavEntry;
  onNavigate: () => void;
}): ReactNode {
  if (isNavMenu(item)) {
    return (
      <Suspense
        fallback={
          <span className="block py-3 font-display text-[clamp(2rem,8vw,3.25rem)] text-mist-50/85">{item.label}</span>
        }
      >
        <MobileNavGroup item={item} onNavigate={onNavigate} />
      </Suspense>
    );
  }

  return (
    <NavItem
      href={item.href}
      label={item.label}
      onNavigate={onNavigate}
      className="block py-3 font-display text-[clamp(2rem,8vw,3.25rem)] text-mist-50/85 transition-colors hover:text-mist-50"
      activeClassName="text-spice-300"
    />
  );
}

export function Header() {
  const scrolled = useSyncExternalStore(subscribeToScroll, getScrolled, getServerFalse);
  const progress = useSyncExternalStore(subscribeToScroll, getProgress, getServerZero);
  const heroState = useSyncExternalStore(subscribeHeroState, getHeroState, getServerHeroState);
  const [menuOpen, setMenuOpen] = useState(false);
  const solid = scrolled || menuOpen;
  const onWhiteHero = !solid && heroState === "white";
  const onOpenHero = !solid && heroState === "open";
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-300",
          solid
            ? "bg-mist-50/95 text-forest-900 shadow-[0_1px_0_rgba(15,42,30,0.08)] backdrop-blur-md"
            : onWhiteHero
              ? "bg-transparent text-forest-900"
              : "bg-transparent text-mist-50",
          onOpenHero && "[&_img]:drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]",
        )}
      >
        <Container className="flex h-[5rem] items-center justify-between gap-6 md:h-[5.75rem]">
          <Wordmark onClick={closeMenu} className="shrink-0" />

          <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 xl:block">
            <ul className="flex items-center gap-6 text-[0.9375rem] tracking-[0.01em] xl:gap-7 2xl:gap-8">
              {siteConfig.nav.map((item) => (
                <DesktopNavEntry key={item.label} item={item} solid={solid || onWhiteHero} />
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link href="/book" className={cn(buttonVariants({ variant: "primary", size: "sm" }), "min-h-11")}>
              Book
            </Link>
            <button
              type="button"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "text-current hover:bg-current/10 xl:hidden",
              )}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-5!" /> : <Menu className="size-5!" />}
            </button>
          </div>
        </Container>

        <div
          aria-hidden
          className="h-px w-full bg-current/10"
          style={{ opacity: solid ? 1 : 0 }}
        />
        <div
          aria-hidden
          className="scroll-progress h-0.5 bg-clay-500"
          style={{ ["--scroll-progress" as string]: String(progress) }}
        />
      </header>

      {/* Outside the header: backdrop-filter on the bar creates a containing block
          that would otherwise collapse this full-screen overlay to the header height. */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-0 top-[5rem] z-[45] overflow-y-auto bg-forest-900 pb-14 text-mist-50 md:top-[5.75rem] xl:hidden"
      >
        <nav aria-label="Mobile" className="site-container flex min-h-full flex-col py-10">
          <ul className="space-y-1">
            {siteConfig.nav.map((item) => (
              <li key={item.label}>
                <MobileNavEntry item={item} onNavigate={closeMenu} />
              </li>
            ))}
          </ul>
          <Link
            href="/book"
            onClick={closeMenu}
            className={cn(buttonVariants({ variant: "primary", size: "lg" }), "mt-12 w-full sm:w-auto")}
          >
            Book now
          </Link>
          <p className="mt-auto pt-16 text-sm leading-relaxed text-mist-50/55">{siteConfig.address.full}</p>
        </nav>
      </div>
    </>
  );
}
