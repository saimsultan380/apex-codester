"use client";

import { nav, site } from "@/content/site";
import { services } from "@/content/services";
import { SocialIcon } from "@/components/ui/social-icon";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import XIcon from "lucide-react/icons/x";
import Link from "next/link";
import { useEffect, useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function MenuOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const root = panelRef.current;
    if (!root) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusable = () =>
      Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
    focusable()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="site-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-bg/85 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.15 : 0.45, ease }}
        >
          <div className="grain pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto flex min-h-svh w-full max-w-[1600px] flex-col px-5 py-6 md:px-10">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border px-4 text-sm"
              >
                <XIcon aria-hidden size={16} strokeWidth={1.75} />
                {nav.menuClose}
              </button>
            </div>
            <div className="grid flex-1 items-start gap-8 py-6 md:gap-12 md:py-10 lg:grid-cols-[1.35fr_0.85fr] lg:items-center">
              <motion.nav
                aria-label="Sections"
                className="min-w-0"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: {
                    transition: {
                      staggerChildren: reduce ? 0 : 0.06,
                      delayChildren: reduce ? 0 : 0.05,
                    },
                  },
                }}
              >
                <ul>
                  {[{ label: "Home", href: "/" }, ...nav.overlay].map((item) => (
                    <li key={item.href} className="overflow-hidden">
                      <motion.div
                        variants={{
                          hidden: { opacity: 0, y: reduce ? 0 : 32 },
                          show: {
                            opacity: 1,
                            y: 0,
                            transition: { duration: reduce ? 0.15 : 0.6, ease },
                          },
                        }}
                      >
                        <Link
                          href={item.href}
                          className="block font-display text-[clamp(2.1rem,5.5vw,5.4rem)] leading-[1.02] tracking-[-0.045em] hover:text-accent"
                          onClick={onClose}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    </li>
                  ))}
                </ul>
              </motion.nav>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-[0.18em] text-muted">Services</p>
                <ul className="mt-4 divide-y divide-border border-y border-border md:mt-5">
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}/`}
                        onClick={onClose}
                        className="flex items-baseline justify-between gap-4 py-3 hover:text-accent md:py-4"
                      >
                        <span className="font-display text-lg tracking-[-0.03em] md:text-xl">{service.label}</span>
                        <span className="shrink-0 text-right text-xs text-muted sm:text-sm">{service.items.length} offers</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 grid gap-6 sm:grid-cols-2 md:mt-8">
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted">Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-2 inline-block break-all text-base text-text hover:text-accent sm:text-lg"
                    >
                      {site.email}
                    </a>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted">Social</p>
                    <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                      {site.socials.map((social) => (
                        <li key={social.label}>
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="group inline-flex min-h-10 items-center gap-2 rounded-full pr-2 text-sm text-text transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                          >
                            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-surface-1 group-hover:border-accent/40">
                              <SocialIcon label={social.label} />
                            </span>
                            <span className="truncate">{social.label}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
