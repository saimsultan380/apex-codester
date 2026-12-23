"use client";

import { serviceBlocks } from "@/content/home";
import { cx } from "@/lib/cx";
import Link from "next/link";
import { useEffect, useState } from "react";

const LIVE_MS = 3800;
const LEAVE_MS = 6800;
const NEXT_MS = 7600;

const glows = [
  "bg-accent/25",
  "bg-[#8D7CFF]/20",
  "bg-accent-data/20",
  "bg-accent/20",
];

export function ServiceBuild() {
  const [index, setIndex] = useState(0);
  const [live, setLive] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [paused, setPaused] = useState(false);
  const service = serviceBlocks[index];

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const liveAt = reduce ? 1600 : LIVE_MS;
    const leaveAt = reduce ? 3400 : LEAVE_MS;
    const nextAt = reduce ? 4000 : NEXT_MS;

    const timers = [
      window.setTimeout(() => setLive(true), liveAt),
      window.setTimeout(() => setLeaving(true), leaveAt),
      window.setTimeout(() => {
        setIndex((current) => (current + 1) % serviceBlocks.length);
        setLive(false);
        setLeaving(false);
      }, nextAt),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [index, paused]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full"
    >
      {/* Ambient background glow matching the active pillar */}
      <div
        className={`pointer-events-none absolute -inset-6 -z-10 rounded-full blur-3xl transition-colors duration-700 ${glows[index]}`}
        aria-hidden
      />

      {/* Pro Glassmorphism Studio Console */}
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0e1016]/85 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:p-6">
        {/* Console Header Bar */}
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-3.5">
          {/* macOS Style Traffic Dots */}
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>

          {/* Interactive Service Pill Tabs */}
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
            {serviceBlocks.map((block, i) => (
              <button
                key={block.label}
                type="button"
                onClick={() => {
                  setIndex(i);
                  setLive(true);
                  setLeaving(false);
                }}
                className={cx(
                  "rounded-full px-2.5 py-1 text-[0.68rem] font-medium tracking-wider uppercase transition-all duration-200",
                  index === i
                    ? "bg-white text-black shadow-sm"
                    : "text-white/60 hover:text-white"
                )}
              >
                {block.label}
              </button>
            ))}
          </div>

          {/* Live Status indicator */}
          <div className="flex items-center gap-1.5 text-[0.68rem] tracking-wider uppercase">
            <span
              className={cx(
                "h-1.5 w-1.5 rounded-full",
                live ? "bg-accent-data animate-pulse" : "bg-white/40"
              )}
            />
            <span className={live ? "text-accent-data" : "text-white/50"}>
              {live ? "Live" : "Building"}
            </span>
          </div>
        </div>

        {/* Meter progress bar */}
        <div className="mb-4 h-0.5 overflow-hidden rounded-full bg-white/10">
          <div
            key={`meter-${service.label}`}
            className="sb-meter h-full w-full bg-gradient-to-r from-accent via-[#8D7CFF] to-accent-data"
          />
        </div>

        {/* Visual Architecture Stage */}
        <div className={`sb-stage ${leaving ? "is-leaving" : ""}`}>
          <div
            key={service.label}
            className="overflow-hidden rounded-[20px] border border-white/10 bg-[#07080b]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
          >
            <svg viewBox="0 0 420 320" className="h-auto w-full" fill="none">
              <Gradients />
              {index === 0 ? <Engineering /> : null}
              {index === 1 ? <Commerce /> : null}
              {index === 2 ? <Automation /> : null}
              {index === 3 ? <Growth /> : null}
            </svg>
          </div>

          {/* Capability Tags */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <ul className="flex flex-wrap gap-1.5">
              {service.tags.map((tag, tagIndex) => (
                <li key={tag}>
                  <Link
                    href="/services/"
                    className="sb-in inline-block rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.7rem] tracking-wide text-white/80 transition-all duration-200 hover:border-accent hover:bg-accent/15 hover:text-white"
                    style={{ animationDelay: `${0.8 + tagIndex * 0.1}s` }}
                  >
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/services/"
              className="text-[0.72rem] tracking-wider text-accent-data hover:underline"
            >
              Explore service →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function Gradients() {
  return (
    <defs>
      <linearGradient id="photo" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#6D5EF8" />
        <stop offset="0.55" stopColor="#3A2FA8" />
        <stop offset="1" stopColor="#151822" />
      </linearGradient>
      <linearGradient id="photo-b" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8E82FF" />
        <stop offset="1" stopColor="#1A1D28" />
      </linearGradient>
      <linearGradient id="photo-c" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor="#3DE0C2" stopOpacity="0.8" />
        <stop offset="1" stopColor="#6D5EF8" />
      </linearGradient>
      <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6D5EF8" stopOpacity="0.55" />
        <stop offset="1" stopColor="#6D5EF8" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="orb" cx="50%" cy="40%" r="60%">
        <stop offset="0" stopColor="#F4F5F7" stopOpacity="0.9" />
        <stop offset="0.4" stopColor="#6D5EF8" />
        <stop offset="1" stopColor="#6D5EF8" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function Shell() {
  return (
    <>
      <rect x="14" y="14" width="392" height="292" rx="22" fill="#151822" />
      <rect x="14" y="14" width="392" height="292" rx="22" className="sb-draw" stroke="rgba(244,245,247,0.42)" strokeWidth="1.4" />
    </>
  );
}

function Engineering() {
  return (
    <>
      <Shell />
      <rect x="30" y="30" width="9" height="9" rx="4.5" className="sb-pop" fill="#6D5EF8" style={{ animationDelay: "0.25s" }} />
      <rect x="46" y="30" width="9" height="9" rx="4.5" className="sb-pop" fill="rgba(244,245,247,0.35)" style={{ animationDelay: "0.35s" }} />
      <rect x="62" y="30" width="9" height="9" rx="4.5" className="sb-pop" fill="rgba(244,245,247,0.16)" style={{ animationDelay: "0.45s" }} />
      <rect x="30" y="54" width="168" height="214" rx="16" className="sb-in" fill="url(#photo)" style={{ animationDelay: "0.45s" }} />
      <circle cx="114" cy="140" r="36" className="sb-pop" fill="url(#orb)" style={{ animationDelay: "0.8s" }} />
      <rect x="214" y="54" width="172" height="64" rx="14" className="sb-in" fill="#151822" stroke="rgba(244,245,247,0.12)" style={{ animationDelay: "0.7s" }} />
      <rect x="230" y="72" width="96" height="10" rx="5" className="sb-in" fill="rgba(244,245,247,0.8)" style={{ animationDelay: "0.9s" }} />
      <rect x="230" y="90" width="64" height="8" rx="4" className="sb-in" fill="rgba(244,245,247,0.28)" style={{ animationDelay: "1.05s" }} />
      <rect x="214" y="130" width="80" height="64" rx="12" className="sb-in" fill="#151822" stroke="rgba(244,245,247,0.12)" style={{ animationDelay: "1.15s" }} />
      <rect x="306" y="130" width="80" height="64" rx="12" className="sb-in" fill="#151822" stroke="rgba(109,94,248,0.45)" style={{ animationDelay: "1.3s" }} />
      <rect x="228" y="148" width="36" height="8" rx="4" className="sb-in" fill="#6D5EF8" style={{ animationDelay: "1.4s" }} />
      <rect x="320" y="148" width="36" height="8" rx="4" className="sb-in" fill="rgba(244,245,247,0.35)" style={{ animationDelay: "1.5s" }} />
      <rect x="214" y="206" width="172" height="62" rx="14" className="sb-in" fill="#12141C" stroke="rgba(244,245,247,0.1)" style={{ animationDelay: "1.55s" }} />
      <path d="M230 228 H300" pathLength="1" className="sb-draw" stroke="rgba(61,224,194,0.8)" strokeWidth="1.4" style={{ animationDelay: "1.75s" }} />
      <path d="M230 244 H274" pathLength="1" className="sb-draw" stroke="rgba(244,245,247,0.35)" strokeWidth="1.2" style={{ animationDelay: "1.9s" }} />
    </>
  );
}

function Commerce() {
  return (
    <>
      <Shell />
      <rect x="30" y="32" width="110" height="12" rx="6" className="sb-in" fill="rgba(244,245,247,0.75)" style={{ animationDelay: "0.3s" }} />
      <rect x="292" y="28" width="94" height="22" rx="11" className="sb-in" fill="#6D5EF8" style={{ animationDelay: "0.45s" }} />
      <rect x="30" y="62" width="230" height="206" rx="18" className="sb-in" fill="url(#photo)" style={{ animationDelay: "0.5s" }} />
      <circle cx="128" cy="150" r="42" className="sb-pop" fill="url(#orb)" style={{ animationDelay: "0.85s" }} />
      <rect x="48" y="220" width="72" height="22" rx="11" className="sb-in" fill="#07080B" style={{ animationDelay: "1.15s" }} />
      <rect x="274" y="62" width="112" height="96" rx="14" className="sb-in" fill="url(#photo-b)" style={{ animationDelay: "0.9s" }} />
      <rect x="274" y="168" width="112" height="100" rx="14" className="sb-in" fill="url(#photo-c)" style={{ animationDelay: "1.1s" }} />
      <rect x="286" y="78" width="48" height="8" rx="4" className="sb-in" fill="rgba(244,245,247,0.7)" style={{ animationDelay: "1.2s" }} />
      <rect x="286" y="184" width="48" height="8" rx="4" className="sb-in" fill="#07080B" style={{ animationDelay: "1.35s" }} />
    </>
  );
}

function Automation() {
  const cards = [
    { x: 36, y: 48, delay: "0.35s", title: 54 },
    { x: 230, y: 48, delay: "0.7s", title: 48 },
    { x: 132, y: 176, delay: "1.15s", title: 62 },
  ];
  return (
    <>
      <Shell />
      <path d="M150 96 H230" pathLength="1" className="sb-draw" stroke="rgba(244,245,247,0.4)" strokeWidth="1.4" style={{ animationDelay: "0.9s" }} />
      <path d="M286 116 V176 H204" pathLength="1" className="sb-draw" stroke="#6D5EF8" strokeWidth="1.5" style={{ animationDelay: "1.35s" }} />
      {cards.map((card) => (
        <g key={card.x} className="sb-in" style={{ animationDelay: card.delay }}>
          <rect x={card.x} y={card.y} width="150" height="88" rx="16" fill="#12141C" stroke="rgba(244,245,247,0.16)" />
          <circle cx={card.x + 22} cy={card.y + 28} r="5" fill="#6D5EF8" />
          <rect x={card.x + 36} y={card.y + 24} width={card.title} height="8" rx="4" fill="rgba(244,245,247,0.75)" />
          <rect x={card.x + 18} y={card.y + 48} width="96" height="7" rx="3.5" fill="rgba(244,245,247,0.18)" />
          <rect x={card.x + 18} y={card.y + 62} width="64" height="7" rx="3.5" fill="rgba(244,245,247,0.1)" />
        </g>
      ))}
      <circle cx="204" cy="220" r="7" className="sb-pop" fill="#3DE0C2" style={{ animationDelay: "1.7s" }} />
    </>
  );
}

function Growth() {
  return (
    <>
      <Shell />
      <path
        d="M48 230 H372"
        pathLength="1"
        className="sb-draw"
        stroke="rgba(244,245,247,0.2)"
        strokeWidth="1.2"
        style={{ animationDelay: "0.3s" }}
      />
      <path
        d="M64 230 L110 180 L156 196 L210 132 L262 150 L318 78 L360 96 L360 230 Z"
        className="sb-in"
        fill="url(#area)"
        style={{ animationDelay: "0.7s" }}
      />
      <path
        d="M64 230 L110 180 L156 196 L210 132 L262 150 L318 78 L360 96"
        pathLength="1"
        className="sb-draw"
        stroke="#F4F5F7"
        strokeWidth="2.6"
        style={{ animationDelay: "0.85s" }}
      />
      <circle cx="318" cy="78" r="6" className="sb-pop" fill="#3DE0C2" style={{ animationDelay: "1.7s" }} />
      <rect x="48" y="40" width="120" height="46" rx="12" className="sb-in" fill="#12141C" stroke="rgba(244,245,247,0.12)" style={{ animationDelay: "0.4s" }} />
      <rect x="64" y="54" width="72" height="10" rx="5" className="sb-in" fill="rgba(244,245,247,0.8)" style={{ animationDelay: "0.6s" }} />
      <rect x="64" y="70" width="40" height="6" rx="3" className="sb-in" fill="#6D5EF8" style={{ animationDelay: "0.75s" }} />
    </>
  );
}
