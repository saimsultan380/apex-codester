"use client";

import { ScrollTop } from "@/components/layout/scroll-top";
import { SocialIcon } from "@/components/ui/social-icon";
import { BrandLogo } from "@/components/ui/brand-logo";
import { footer } from "@/content/home";
import { services } from "@/content/services";
import { nav, site } from "@/content/site";
import { ArrowUpRight, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

export function SiteFooter() {
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const wordmarkBaseRef = useRef<HTMLParagraphElement>(null);
  const wordmarkGlowRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const wrap = wordmarkWrapRef.current;
    const base = wordmarkBaseRef.current;
    const glow = wordmarkGlowRef.current;
    if (!wrap || !base || !glow) return;

    const fit = () => {
      const targetWidth = wrap.clientWidth;
      if (!targetWidth) return;
      base.style.fontSize = "100px";
      const measured = base.scrollWidth;
      if (!measured) return;
      const nextSize = `${(targetWidth / measured) * 100}px`;
      base.style.fontSize = nextSize;
      glow.style.fontSize = nextSize;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    document.fonts?.ready.then(fit);

    return () => ro.disconnect();
  }, []);

  return (
    <footer className="relative w-full px-3 pb-4 pt-10 sm:px-6 sm:pb-6 md:px-8 md:pb-10 lg:px-12">
      {/* Outer Card with Rounded Corners and Atmospheric Border */}
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[2.2rem] border border-border bg-surface-1 shadow-[var(--footer-shadow)] md:rounded-[3rem] lg:rounded-[3.5rem]">
        {/* Background Image: Panoramic Misty Mountain Ridges */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/footer-bg.jpg"
            alt=""
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            priority={false}
            className="pointer-events-none object-cover object-[center_35%] select-none opacity-85"
          />

          {/* Smooth Vertical Gradient Mask: Ethereal sky at top, deep obsidian base for legibility */}
          <div className="pointer-events-none absolute inset-0 footer-photo-overlay" />

          {/* Ambient Brand Color Glows */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_0%,rgba(109,94,248,0.22),transparent_70%)]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_35%_at_50%_45%,rgba(61,224,194,0.08),transparent_65%)]"
            aria-hidden
          />

          {/* Top Inset Highlight Line */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-text/25 to-transparent" />

          {/* Architectural Topographic Contour Lines SVG (Summit Contours) */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14] stroke-text select-none"
            viewBox="0 0 1440 900"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              d="M-50 420 C 320 380, 560 480, 840 430 C 1120 380, 1320 460, 1500 440"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
            <path
              d="M-50 470 C 280 430, 520 530, 820 490 C 1150 440, 1340 520, 1500 500"
              strokeWidth="1"
            />
            <path
              d="M-50 530 C 340 490, 620 580, 920 540 C 1200 500, 1380 570, 1500 560"
              strokeWidth="0.8"
            />
            <path
              d="M-50 600 C 400 560, 700 640, 1000 600 C 1260 565, 1400 620, 1500 610"
              strokeWidth="0.8"
              strokeDasharray="6 8"
            />
          </svg>

          {/* Film Grain Texture Overlay */}
          <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 px-6 pt-16 pb-10 sm:px-10 md:px-16 md:pt-24 md:pb-12 lg:px-20 lg:pt-28">
          {/* Top CTA Block — In the exact spirit of the reference */}
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <h2 className="font-display text-[clamp(2.4rem,5.5vw,4.8rem)] font-normal leading-[1.05] tracking-[-0.035em] text-text">
              Take the <span className="font-serif italic font-normal text-text">first step</span> with Apex today.
            </h2>
            <p className="mt-4 max-w-xl text-base text-muted sm:text-lg">
              Software, design, and growth systems engineered to endure. One conversation away.
            </p>

            {/* Pill CTA Button with White Fill and Circular Arrow Icon */}
            <div className="mt-8">
              <Link
                href="/contact/"
                className="group inline-flex items-center gap-3.5 rounded-full bg-text px-7 py-3.5 text-sm font-medium text-bg shadow-lg transition-all duration-300 hover:scale-[1.03] hover:bg-text/90 active:scale-[0.98]"
              >
                <span>Contact Studio</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-bg text-text transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
              </Link>
            </div>
          </div>

          {/* Divider between CTA & Navigation */}
          <div className="my-16 h-px w-full bg-gradient-to-r from-transparent via-text/15 to-transparent md:my-20" />

          {/* Footer Directory Grid */}
          <div className="grid gap-10 lg:grid-cols-6 lg:gap-8">
            {/* Column 1 & 2: Brand Identity, Newsletter & Coordinates */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-3.5 text-text transition hover:opacity-90">
                <BrandLogo className="size-8 shrink-0 drop-shadow-[0_0_12px_rgba(109,94,248,0.28)] sm:size-9" />
                <div>
                  <span className="block font-display text-xl font-semibold tracking-[-0.02em] text-text sm:text-2xl">
                    {site.name}
                  </span>
                  <span className="block text-[0.68rem] uppercase tracking-[0.18em] text-accent-data">
                    Software &amp; Growth Studio
                  </span>
                </div>
              </Link>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                {footer.blurb}
              </p>

              <a
                href={`mailto:${site.email}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium hover:text-accent"
              >
                <Mail className="size-4" />{site.email}
              </a>

              {/* Location & Legal credentials */}
              <div className="mt-6 text-xs text-muted">
                <p>{footer.legalName}</p>
                <p className="mt-0.5">{footer.regNo}</p>
                <p className="mt-1">{footer.address}</p>
              </div>
            </div>

            {/* Columns 3, 4 & 5: Visit, Services & Legal — Balanced 3-column row on mobile */}
            <div className="grid grid-cols-[0.78fr_1.42fr_0.8fr] gap-3 sm:grid-cols-3 sm:gap-8 lg:col-span-3">
              {/* Visit */}
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.16em] text-muted sm:text-xs sm:tracking-[0.18em]">
                  {footer.columns.visit}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {nav.overlay.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-xs text-muted transition-colors hover:text-text sm:text-sm"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Services */}
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.16em] text-muted sm:text-xs sm:tracking-[0.18em]">
                  {footer.columns.services}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {services.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}/`}
                        className="text-xs text-muted transition-colors hover:text-text sm:text-sm"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-muted">Start here</p>
                <Link href="/contact/" className="mt-4 block text-sm hover:text-accent">Send a brief</Link>
                <Link href="/#faq" className="mt-3 block text-sm hover:text-accent">Project FAQs</Link>
              </div>
            </div>

            {/* Column 6: Social */}
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">Social</p>
              <ul className="mt-4 flex flex-wrap gap-4 lg:block lg:space-y-3">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2.5 text-sm text-muted transition-colors hover:text-text"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-text/5 text-text transition-colors hover:border-text/30 hover:bg-text/15">
                        <SocialIcon label={social.label} className="h-3.5 w-3.5" />
                      </span>
                      <span>{social.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Grand Outline Wordmark with Electric Border Light */}
          <div ref={wordmarkWrapRef} className="mt-16 w-full overflow-hidden pt-4 pb-2 select-none">
            <div className="relative inline-block">
              <p
                ref={wordmarkBaseRef}
                className="wordmark font-display whitespace-nowrap"
              >
                {footer.wordmark}
              </p>
              <p
                ref={wordmarkGlowRef}
                aria-hidden="true"
                className="wordmark-electric pointer-events-none absolute inset-0 font-display whitespace-nowrap"
              >
                {footer.wordmark}
              </p>
            </div>
          </div>

          {/* Bottom Copyright & Back-to-Top Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted">
            <p>
              {footer.legalName} · {footer.rights}
            </p>
            <div className="hidden items-center gap-4 sm:flex">
              <ScrollTop />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
