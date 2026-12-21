"use client";

import { ScrollTop } from "@/components/layout/scroll-top";
import { BrandLogo } from "@/components/ui/brand-logo";
import { footer } from "@/content/home";
import { services } from "@/content/services";
import { nav, site } from "@/content/site";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";

function PeakIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m3 20 9-16 9 16H3z" />
      <path d="m9 20 3-5.5 3 5.5" />
    </svg>
  );
}

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function XIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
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

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative w-full px-3 pb-4 pt-10 sm:px-6 sm:pb-6 md:px-8 md:pb-10 lg:px-12">
      {/* Outer Card with Rounded Corners and Atmospheric Border */}
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[2.2rem] border border-white/10 bg-[#07080b] shadow-[0_20px_80px_rgba(0,0,0,0.85)] md:rounded-[3rem] lg:rounded-[3.5rem]">
        {/* Background Image: Panoramic Misty Mountain Ridges */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/footer-bg.jpg"
            alt="Apex mountain twilight background"
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            priority={false}
            className="pointer-events-none object-cover object-[center_35%] select-none opacity-85"
          />

          {/* Smooth Vertical Gradient Mask: Ethereal sky at top, deep obsidian base for legibility */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07080b]/70 via-[#07080b]/40 to-[#07080b]/95" />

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
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          {/* Architectural Topographic Contour Lines SVG (Summit Contours) */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14] stroke-white select-none"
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
            <h2 className="font-display text-[clamp(2.4rem,5.5vw,4.8rem)] font-normal leading-[1.05] tracking-[-0.035em] text-white">
              Take the <span className="font-serif italic font-normal text-white">first step</span> with Apex today.
            </h2>
            <p className="mt-4 max-w-xl text-base text-white/75 sm:text-lg">
              Software, design, and growth systems engineered to endure. One conversation away.
            </p>

            {/* Pill CTA Button with White Fill and Circular Arrow Icon */}
            <div className="mt-8">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3.5 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black shadow-xl shadow-black/40 transition-all duration-300 hover:scale-[1.03] hover:bg-neutral-100 active:scale-[0.98]"
              >
                <span>Contact Studio</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
              </Link>
            </div>
          </div>

          {/* Divider between CTA & Navigation */}
          <div className="my-16 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent md:my-20" />

          {/* Footer Directory Grid */}
          <div className="grid gap-10 lg:grid-cols-6 lg:gap-8">
            {/* Column 1 & 2: Brand Identity, Newsletter & Coordinates */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-flex items-center gap-3.5 text-white transition hover:opacity-90">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] p-2 shadow-[0_0_24px_rgba(109,94,248,0.28)] sm:h-14 sm:w-14 sm:p-2.5">
                  <BrandLogo className="h-full w-full" />
                </span>
                <div>
                  <span className="block font-display text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                    {site.name}
                  </span>
                  <span className="block text-[0.68rem] uppercase tracking-[0.18em] text-accent-data">
                    Software &amp; Growth Studio
                  </span>
                </div>
              </Link>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
                {footer.blurb}
              </p>

              {/* Newsletter subscribe form */}
              <div className="mt-6 max-w-sm">
                <p className="text-xs uppercase tracking-[0.16em] text-white/50">Stay Connected</p>
                {subscribed ? (
                  <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300">
                    <Check className="h-4 w-4 flex-shrink-0" />
                    <span>You are subscribed. We reply in writing.</span>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="mt-2.5">
                    <div className="group relative flex items-center border-b border-white/20 pb-2 transition-colors focus-within:border-white">
                      <Mail className="mr-2.5 h-4 w-4 flex-shrink-0 text-white/40 transition-colors group-focus-within:text-white" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full bg-transparent text-sm text-white placeholder-white/40 outline-none"
                      />
                      <button
                        type="submit"
                        aria-label="Subscribe to updates"
                        className="ml-2 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-white text-black transition-all hover:bg-accent hover:text-white"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Location & Legal credentials */}
              <div className="mt-6 text-xs text-white/45">
                <p>{footer.legalName}</p>
                <p className="mt-0.5">{footer.regNo}</p>
                <p className="mt-1">{footer.address}</p>
              </div>
            </div>

            {/* Columns 3, 4 & 5: Visit, Services & Legal — Balanced 3-column row on mobile */}
            <div className="grid grid-cols-[0.78fr_1.42fr_0.8fr] gap-3 sm:grid-cols-3 sm:gap-8 lg:col-span-3">
              {/* Visit */}
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.16em] text-white/50 sm:text-xs sm:tracking-[0.18em]">
                  {footer.columns.visit}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {nav.overlay.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-xs text-white/70 transition-colors hover:text-white sm:text-sm"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Services */}
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.16em] text-white/50 sm:text-xs sm:tracking-[0.18em]">
                  {footer.columns.services}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {services.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}`}
                        className="text-xs text-white/70 transition-colors hover:text-white sm:text-sm"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Legal */}
              <div className="min-w-0">
                <p className="text-[0.68rem] uppercase tracking-[0.16em] text-white/50 sm:text-xs sm:tracking-[0.18em]">
                  {footer.columns.legal}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {footer.legalLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-xs text-white/70 transition-colors hover:text-white sm:text-sm"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-1.5 break-all text-[0.7rem] text-white/50 sm:text-xs">
                  <p className="text-white/80">{footer.email}</p>
                  <p>{footer.whatsapp}</p>
                </div>
              </div>
            </div>

            {/* Column 6: Social */}
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-white/50">Social</p>
              <ul className="mt-4 flex flex-wrap gap-4 lg:block lg:space-y-3">
                {site.socials.map((social) => {
                  let Icon: React.ComponentType<{ className?: string }> = ArrowUpRight;
                  if (social.label.toLowerCase().includes("linkedin")) Icon = LinkedInIcon;
                  else if (social.label.toLowerCase().includes("instagram")) Icon = InstagramIcon;
                  else if (social.label.toLowerCase().includes("x") || social.label.toLowerCase().includes("twitter"))
                    Icon = XIcon;

                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2.5 text-sm text-white/70 transition-colors hover:text-white"
                      >
                        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:border-white/30 hover:bg-white/15">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span>{social.label}</span>
                      </a>
                    </li>
                  );
                })}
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
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45">
            <p>
              {footer.legalName} · {footer.rights}
            </p>
            <div className="flex items-center gap-4">
              <ScrollTop />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
