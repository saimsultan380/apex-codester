"use client";

import { serviceBlocks } from "@/content/home";
import { useLenis } from "lenis/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type Tab = "showreel" | "featured" | "capabilities";

export function HeroShowcase() {
  const [activeTab, setActiveTab] = useState<Tab>("showreel");
  const lenis = useLenis();

  const handlePlayShowreel = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lenis?.scrollTo("#showreel", { duration: reduce ? 0 : 0.9 });
  };

  return (
    <div className="relative w-full">
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-accent/20 blur-3xl"
        aria-hidden
      />

      {/* Main Frosted Glass Studio Console */}
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0e1016]/80 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:p-6">
        {/* Console Header Bar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          {/* Tab Switcher */}
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
            <button
              type="button"
              onClick={() => setActiveTab("showreel")}
              className={`rounded-full px-3 py-1 text-[0.7rem] font-medium tracking-wider uppercase transition-all duration-200 ${
                activeTab === "showreel"
                  ? "bg-white text-black shadow-sm"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Showreel
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("featured")}
              className={`rounded-full px-3 py-1 text-[0.7rem] font-medium tracking-wider uppercase transition-all duration-200 ${
                activeTab === "featured"
                  ? "bg-white text-black shadow-sm"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Work Spotlight
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("capabilities")}
              className={`rounded-full px-3 py-1 text-[0.7rem] font-medium tracking-wider uppercase transition-all duration-200 ${
                activeTab === "capabilities"
                  ? "bg-white text-black shadow-sm"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Pillars
            </button>
          </div>

          {/* Live Studio Feed Indicator with Audio Equalizer */}
          <div className="flex items-center gap-2 text-[0.68rem] tracking-wider uppercase text-white/60">
            <span className="flex h-1.5 w-1.5 rounded-full bg-accent-data animate-pulse" />
            <span className="hidden text-white/50 sm:inline">Studio Feed</span>
            <div className="flex items-end gap-0.5" aria-hidden>
              <span className="h-2 w-0.5 rounded-full bg-accent animate-pulse" />
              <span className="h-3.5 w-0.5 rounded-full bg-accent-data animate-pulse" style={{ animationDelay: "150ms" }} />
              <span className="h-2.5 w-0.5 rounded-full bg-accent animate-pulse" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        </div>

        {/* TAB 1: Showreel Cinema Preview */}
        {activeTab === "showreel" && (
          <div className="space-y-4">
            <div
              onClick={handlePlayShowreel}
              className="group relative flex aspect-[16/10] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#07080b] p-5 transition-all duration-300 hover:border-white/30"
            >
              {/* Cinematic Backdrop Image */}
              <Image
                src="/footer-bg.jpg"
                alt="Studio showreel frame"
                fill
                className="object-cover object-center opacity-60 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-[#07080b]/50 to-transparent" />

              {/* Top Meta */}
              <div className="relative z-10 flex items-center justify-between text-xs">
                <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[0.65rem] uppercase tracking-wider text-white backdrop-blur-md">
                  Film 01 · 4K Master
                </span>
                <span className="font-mono text-[0.7rem] text-white/80">00:48</span>
              </div>

              {/* Center Magnetic Play Button */}
              <div className="relative z-10 flex items-center justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black shadow-xl shadow-black/50 transition-transform duration-300 group-hover:scale-110">
                  <span className="ml-0.5 text-base">▶</span>
                </div>
              </div>

              {/* Bottom Legend */}
              <div className="relative z-10 flex items-end justify-between">
                <div>
                  <p className="font-display text-lg font-medium text-white">
                    A Short Film of the Work
                  </p>
                  <p className="mt-0.5 text-xs text-white/60">
                    Engineering, commerce, and automated growth systems
                  </p>
                </div>
                <span className="hidden text-xs text-accent-data group-hover:underline sm:inline">
                  Play reel →
                </span>
              </div>
            </div>

            {/* Quick Reel Highlights */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5">
                <p className="text-[0.65rem] uppercase tracking-wider text-white/40">Direction</p>
                <p className="mt-0.5 font-medium text-white/90">Bespoke</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5">
                <p className="text-[0.65rem] uppercase tracking-wider text-white/40">Soundtrack</p>
                <p className="mt-0.5 font-medium text-white/90">Original Score</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5">
                <p className="text-[0.65rem] uppercase tracking-wider text-white/40">Format</p>
                <p className="mt-0.5 font-medium text-white/90">UltraHD 60fps</p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Work Spotlight */}
        {activeTab === "featured" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-[#07080b]/90 p-5">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[0.65rem] uppercase tracking-wider text-accent">
                  Featured Deployment
                </span>
                <span className="text-xs text-white/50">2026 Engagement</span>
              </div>

              <h3 className="mt-3 font-display text-xl text-white">
                Enterprise Cloud &amp; Growth Architecture
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/70">
                Engineered for cross-border transaction scale, sub-50ms global latency, and automated customer acquisition pipelines.
              </p>

              {/* Metrics Grid */}
              <div className="mt-4 grid grid-cols-2 gap-3 border-y border-white/10 py-3">
                <div>
                  <p className="font-display text-2xl font-semibold text-accent-data">+340%</p>
                  <p className="text-[0.68rem] uppercase tracking-wider text-white/50">Throughput Scale</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-white">&lt; 38ms</p>
                  <p className="text-[0.68rem] uppercase tracking-wider text-white/50">Edge Latency</p>
                </div>
              </div>

              {/* Stack Chips */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["Next.js 16", "Three.js", "Cloudflare", "Automation", "TypeScript"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[0.68rem] text-white/75"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between pt-1">
                <Link
                  href="/work/"
                  className="inline-flex items-center gap-1.5 text-xs text-white/80 transition-colors hover:text-white"
                >
                  <span>Explore all case studies</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/work/project-01/"
                  className="rounded-full bg-white px-4 py-1.5 text-xs font-medium text-black transition-all hover:bg-neutral-200"
                >
                  View Case Study
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Studio Pillars */}
        {activeTab === "capabilities" && (
          <div className="space-y-2.5">
            {serviceBlocks.map((block, i) => (
              <Link
                key={block.label}
                href="/services/"
                className="group flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] p-3 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-accent">0{i + 1}</span>
                    <p className="text-sm font-medium text-white group-hover:text-accent-data">
                      {block.label}
                    </p>
                  </div>
                  <p className="mt-0.5 text-[0.72rem] text-white/50">
                    {block.tags.join(" · ")}
                  </p>
                </div>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs text-white/60 transition-transform duration-200 group-hover:translate-x-1 group-hover:border-white/30 group-hover:text-white">
                  ↗
                </span>
              </Link>
            ))}

            <div className="pt-2 text-center">
              <Link
                href="/services/"
                className="text-xs text-accent-data hover:underline"
              >
                View full capability matrix →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

