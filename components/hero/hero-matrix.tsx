"use client";

import { useLenis } from "lenis/react";
import Link from "next/link";

const pillars = [
  {
    num: "01",
    title: "Engineering",
    spec: "Cloud & SaaS Platforms",
    badge: "99.9% Uptime",
    accent: "bg-accent",
    borderHover: "hover:border-accent hover:shadow-[0_0_20px_rgba(109,94,248,0.2)]",
    href: "/services/web-development/",
  },
  {
    num: "02",
    title: "Commerce",
    spec: "Shopify Plus & Headless",
    badge: "Global Checkout",
    accent: "bg-accent-data",
    borderHover: "hover:border-accent-data hover:shadow-[0_0_20px_rgba(61,224,194,0.18)]",
    href: "/services/commerce/",
  },
  {
    num: "03",
    title: "Automation",
    spec: "Autonomous CRM & APIs",
    badge: "Zero Friction",
    accent: "bg-[#9E90FF]",
    borderHover: "hover:border-[#9E90FF] hover:shadow-[0_0_20px_rgba(158,144,255,0.2)]",
    href: "/services/automation/",
  },
  {
    num: "04",
    title: "Growth",
    spec: "SEO, GEO & Paid Scale",
    badge: "14+ Markets",
    accent: "bg-white",
    borderHover: "hover:border-white/40 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]",
    href: "/services/growth/",
  },
] as const;

export function HeroMatrix() {
  const lenis = useLenis();

  const handlePlayShowreel = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lenis?.scrollTo("#showreel", { duration: reduce ? 0 : 0.9 });
  };

  return (
    <div className="relative w-full max-w-[460px] select-none">
      {/* Ambient background glow behind the console */}
      <div
        className="pointer-events-none absolute -inset-4 -z-10 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(109,94,248,0.16), transparent 70%)",
        }}
        aria-hidden
      />

      {/* Main Glass Console Frame */}
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0e1016]/80 p-3.5 shadow-[0_20px_60px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)] sm:p-4">
        {/* Top Header Bar */}
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5 text-[0.65rem] tracking-[0.16em] uppercase">
          <div className="flex items-center gap-2">
            <span className="flex h-1.5 w-1.5 rounded-full bg-accent-data animate-pulse" />
            <span className="font-mono text-white/70">Apex Studio Spec</span>
          </div>
          <span className="font-mono text-white/40">37.77° N · 122.41° W</span>
        </div>

        {/* 2x2 Modular Discipline Grid */}
        <div className="grid grid-cols-2 gap-2">
          {pillars.map((item) => (
            <Link
              key={item.num}
              href={item.href}
              className={`group relative flex flex-col justify-between rounded-xl border border-white/5 bg-white/[0.02] p-2.5 transition-all duration-300 hover:bg-white/[0.06] ${item.borderHover}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${item.accent}`} />
                  <span className="font-mono text-[0.65rem] text-white/40">{item.num}</span>
                </div>
                <span className="text-[0.68rem] text-white/30 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white">
                  ↗
                </span>
              </div>

              <div className="mt-2.5">
                <p className="font-display text-xs font-medium text-white group-hover:text-white">
                  {item.title}
                </p>
                <p className="mt-0.5 truncate text-[0.65rem] text-white/50">
                  {item.spec}
                </p>
              </div>

              <div className="mt-2 flex items-center justify-between pt-1 border-t border-white/5">
                <span className="font-mono text-[0.6rem] text-white/40 uppercase tracking-wider">
                  {item.badge}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Integrated Showreel Cinema Bar */}
        <button
          type="button"
          onClick={handlePlayShowreel}
          className="group mt-2.5 flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.08]"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[0.6rem] text-black shadow-md transition-transform duration-300 group-hover:scale-110">
              ▶
            </span>
            <div className="text-left">
              <span className="block text-xs font-medium text-white">
                Watch 2026 Showreel
              </span>
              <span className="block text-[0.62rem] text-white/50">
                A short film of the work
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[0.68rem] text-white/50">00:48</span>
            {/* Animated Equalizer Waveform */}
            <div className="flex items-end gap-0.5" aria-hidden>
              <span className="h-1.5 w-0.5 rounded-full bg-accent animate-pulse" />
              <span className="h-3.5 w-0.5 rounded-full bg-accent-data animate-pulse" style={{ animationDelay: "120ms" }} />
              <span className="h-2 w-0.5 rounded-full bg-accent animate-pulse" style={{ animationDelay: "240ms" }} />
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}

