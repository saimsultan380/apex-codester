"use client";

import { nav, site } from "@/content/site";
import { cx } from "@/lib/cx";
import type Lenis from "lenis";
import { useLenis } from "lenis/react";
import MenuIcon from "lucide-react/icons/menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { MenuOverlay } from "@/components/layout/menu-overlay";
import { ServicesMenu } from "@/components/layout/services-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { BrandLogo } from "@/components/ui/brand-logo";
import { ButtonLink } from "@/components/ui/button-link";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const [condensed, setCondensed] = useState(false);
  const [hidden, setHidden] = useState(false);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }
  const menuWasOpen = useRef(false);
  const closeMenu = useCallback(() => setOpen(false), []);
  const onScroll = useCallback((instance: Lenis) => {
    const nextCondensed = instance.scroll > 24;
    const nextHidden = instance.direction === 1 && instance.scroll > 140;
    setCondensed((current) => (current === nextCondensed ? current : nextCondensed));
    setHidden((current) => (current === nextHidden ? current : nextHidden));
  }, []);
  const lenis = useLenis(onScroll, []);

  useEffect(() => {
    if (!lenis) return;
    if (open) {
      lenis.stop();
      menuWasOpen.current = true;
    } else if (menuWasOpen.current) {
      lenis.start();
      menuWasOpen.current = false;
    }
    document.documentElement.classList.toggle("menu-open", open);
    return () => {
      document.documentElement.classList.remove("menu-open");
      if (menuWasOpen.current) lenis.start();
    };
  }, [lenis, open]);

  return (
    <>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-40 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div
          className={cx(
            "mx-auto flex w-full max-w-[1600px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-5 md:px-10",
            "relative",
            condensed ? "h-14 border-b border-border bg-bg/80 shadow-[inset_0_1px_0_var(--highlight)] backdrop-blur-md" : "h-20 border-b border-transparent",
          )}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-3 font-display text-sm font-semibold tracking-[0.2em] sm:text-[0.95rem]"
            aria-label={`${site.name}, home`}
          >
            <BrandLogo className="h-8 w-8 shrink-0 drop-shadow-[0_0_12px_rgba(109,94,248,0.45)] sm:h-9 sm:w-9" />
            <span className="hidden min-[420px]:inline max-sm:text-xs max-sm:tracking-[0.12em]">
              APEX
              <span className="text-muted"> CODESTER</span>
            </span>
          </Link>
          <nav aria-label="Primary" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 lg:flex xl:gap-8">
            {nav.primary.map((item) => {
              if (item.href === "/services/") {
                return <ServicesMenu key={item.href} active={pathname.startsWith("/services")} />;
              }
              const active = pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "text-sm tracking-wide",
                    active ? "text-accent" : "text-text/90 hover:text-text",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <button
              type="button"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-3 text-sm sm:px-4"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-haspopup="dialog"
              onClick={() => setOpen(true)}
            >
              <MenuIcon aria-hidden size={16} strokeWidth={1.75} />
              <span className="hidden sm:inline">Menu</span>
              <span className="sr-only sm:hidden">{nav.menuOpen}</span>
            </button>
            <ButtonLink href={nav.talk.href} variant="header" className="shrink-0 whitespace-nowrap max-sm:px-3 lg:hidden">
              {nav.talk.label}
            </ButtonLink>
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onClose={closeMenu} />
    </>
  );
}
