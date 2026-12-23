"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";

export function HeroSpatial() {
  const lenis = useLenis();

  const handlePlayShowreel = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lenis?.scrollTo("#showreel", { duration: reduce ? 0 : 0.9 });
  };

  return (
    <div className="relative flex flex-col items-end gap-3.5 select-none">
      {/* Top Floating Spatial HUD Pill */}
      <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md shadow-sm">
        <span className="flex h-1.5 w-1.5 rounded-full bg-accent-data animate-pulse" />
        <span className="font-mono text-[0.65rem] tracking-[0.18em] uppercase text-white/60">
          3D Sphere Active · Cursor Reactive
        </span>
      </div>

      {/* Floating Lightweight Studio Disciplines (No opaque cards - 100% translucent & floating) */}
      <div className="flex flex-col items-end gap-2">
        <Link
          href="/services/"
          className="group flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0e1016]/40 px-4 py-2 backdrop-blur-xl transition-all duration-300 hover:border-accent hover:bg-accent/15 hover:scale-[1.02]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="text-xs font-medium tracking-wide text-white/80 group-hover:text-white">
            Full-Stack Web &amp; SaaS Platforms
          </span>
          <span className="text-xs text-white/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white">
            ↗
          </span>
        </Link>

        <Link
          href="/services/"
          className="group flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0e1016]/40 px-4 py-2 backdrop-blur-xl transition-all duration-300 hover:border-accent-data hover:bg-accent-data/15 hover:scale-[1.02]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent-data" />
          <span className="text-xs font-medium tracking-wide text-white/80 group-hover:text-white">
            Headless Commerce &amp; Shopify Plus
          </span>
          <span className="text-xs text-white/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white">
            ↗
          </span>
        </Link>

        <Link
          href="/services/"
          className="group flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0e1016]/40 px-4 py-2 backdrop-blur-xl transition-all duration-300 hover:border-[#8E82FF] hover:bg-[#8E82FF]/15 hover:scale-[1.02]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#8E82FF]" />
          <span className="text-xs font-medium tracking-wide text-white/80 group-hover:text-white">
            CRM Workflows &amp; AI Automation
          </span>
          <span className="text-xs text-white/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white">
            ↗
          </span>
        </Link>

        <Link
          href="/services/"
          className="group flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0e1016]/40 px-4 py-2 backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:scale-[1.02]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
          <span className="text-xs font-medium tracking-wide text-white/80 group-hover:text-white">
            Performance SEO &amp; GEO Scaling
          </span>
          <span className="text-xs text-white/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white">
            ↗
          </span>
        </Link>
      </div>

      {/* Floating Showreel Cinema Capsule with Sound Equalizer */}
      <button
        type="button"
        onClick={handlePlayShowreel}
        className="group flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-white/35 hover:bg-white/[0.09] hover:scale-[1.02]"
      >
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[0.62rem] text-black transition-transform duration-300 group-hover:scale-110">
          ▶
        </span>
        <span className="text-xs font-medium tracking-wide text-white">
          Watch 2026 Showreel
        </span>
        <span className="font-mono text-[0.68rem] text-white/50">00:48</span>

        {/* Animated Audio Equalizer */}
        <div className="flex items-end gap-0.5 pl-1" aria-hidden>
          <span className="h-1.5 w-0.5 rounded-full bg-accent animate-pulse" />
          <span className="h-3.5 w-0.5 rounded-full bg-accent-data animate-pulse" style={{ animationDelay: "120ms" }} />
          <span className="h-2 w-0.5 rounded-full bg-accent animate-pulse" style={{ animationDelay: "240ms" }} />
        </div>
      </button>
    </div>
  );
}

