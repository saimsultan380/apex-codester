"use client";

import { cx } from "@/lib/cx";
import { useEffect, useRef, useState } from "react";

export interface TechItem {
  name: string;
  src: string;
  lightSrc?: string;
}

export const TECH_STACK: TechItem[] = [
  { name: "WordPress", src: "/tech/wordpress.svg" },
  { name: "Shopify", src: "/tech/shopify.svg" },
  { name: "Custom Development", src: "/tech/custom.svg" },
  { name: "Next.js", src: "/tech/nextjs-white.svg", lightSrc: "/tech/nextjs.svg" },
  { name: "React", src: "/tech/react.svg" },
  { name: "HTML5", src: "/tech/html5.svg" },
  { name: "CSS3", src: "/tech/css3.svg" },
  { name: "JavaScript", src: "/tech/javascript.svg" },
  { name: "TypeScript", src: "/tech/typescript.svg" },
  { name: "Tailwind CSS", src: "/tech/tailwind.svg" },
  { name: "Node.js", src: "/tech/nodejs.svg" },
  { name: "PHP", src: "/tech/php.svg" },
  { name: "Supabase", src: "/tech/supabase.svg" },
  { name: "Firebase", src: "/tech/firebase.svg" },
  { name: "Vercel", src: "/tech/vercel-white.svg", lightSrc: "/tech/vercel.svg" },
  { name: "Android", src: "/tech/android.svg" },
];

interface SamplePoint {
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  sr: number;
  sg: number;
  sb: number;
  tr: number;
  tg: number;
  tb: number;
  r: number;
  g: number;
  b: number;
  size: number;
  angle: number;
  spin: number;
  radius: number;
}

const HOLD_MS = 1500;
const EXPLODE_MS = 650;
const SWIRL_MS = 1350;
const SETTLE_MS = 380;
const TOTAL_CYCLE_MS = HOLD_MS + EXPLODE_MS + SWIRL_MS + SETTLE_MS;

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function sampleLogoPoints(
  img: HTMLImageElement,
  sampleBox: number,
  logoSize: number,
  count: number,
): SamplePoint[] {
  const off = document.createElement("canvas");
  off.width = sampleBox;
  off.height = sampleBox;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];

  const nw = img.naturalWidth || logoSize;
  const nh = img.naturalHeight || logoSize;
  const scale = Math.min(logoSize / nw, logoSize / nh);
  const drawW = nw * scale;
  const drawH = nh * scale;
  const dx = (sampleBox - drawW) / 2;
  const dy = (sampleBox - drawH) / 2;

  ctx.clearRect(0, 0, sampleBox, sampleBox);
  ctx.drawImage(img, dx, dy, drawW, drawH);

  const data = ctx.getImageData(0, 0, sampleBox, sampleBox).data;
  const opaque: SamplePoint[] = [];

  for (let y = 0; y < sampleBox; y += 2) {
    for (let x = 0; x < sampleBox; x += 2) {
      const idx = (y * sampleBox + x) * 4;
      const a = data[idx + 3];
      if (a > 40) {
        opaque.push({
          x: x - sampleBox / 2,
          y: y - sampleBox / 2,
          r: data[idx],
          g: data[idx + 1],
          b: data[idx + 2],
        });
      }
    }
  }

  if (opaque.length === 0) {
    return Array.from({ length: count }, () => ({
      x: 0,
      y: 0,
      r: 244,
      g: 245,
      b: 247,
    }));
  }

  const out: SamplePoint[] = new Array(count);
  const step = opaque.length / count;
  for (let i = 0; i < count; i += 1) {
    const pick = opaque[Math.floor((i * step) % opaque.length)];
    out[i] = {
      x: pick.x + (Math.random() - 0.5) * 1.6,
      y: pick.y + (Math.random() - 0.5) * 1.6,
      r: pick.r,
      g: pick.g,
      b: pick.b,
    };
  }
  return out;
}

export function TechShowcase({
  items = TECH_STACK,
  className,
}: {
  items?: TechItem[];
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [index, setIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(0);
  const [phase, setPhase] = useState<"hold" | "explode" | "swirl" | "settle">("hold");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [reducedMotion, setReducedMotion] = useState(false);

  // Track dark/light theme for Next.js & Vercel SVGs
  useEffect(() => {
    const read = () => {
      setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  // Track prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Reduced motion fallback: swap sharp logos cleanly without particles
  useEffect(() => {
    if (!reducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((curr) => (curr + 1) % items.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [reducedMotion, items.length]);

  // Full 60fps HTML5 Canvas Particle Morph Loop
  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    let inView = true;
    let tabVisible = !document.hidden;

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 1100 : 2500;
    const logoSize = isMobile ? 160 : 220;
    const sampleBox = isMobile ? 200 : 260;

    let width = canvas.clientWidth || 540;
    let height = canvas.clientHeight || 540;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.clientWidth || 540;
      height = canvas.clientHeight || 540;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.01 },
    );
    io.observe(container);

    const onVis = () => {
      tabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    const resolvedSrcs = items.map((it) =>
      theme === "light" && it.lightSrc ? it.lightSrc : it.src,
    );

    const pointCache: (SamplePoint[] | null)[] = new Array(items.length).fill(null);

    const ensureSampled = async (idx: number) => {
      if (pointCache[idx]) return pointCache[idx]!;
      try {
        const img = await loadImage(resolvedSrcs[idx]);
        if (cancelled) return [];
        const pts = sampleLogoPoints(img, sampleBox, logoSize, particleCount);
        pointCache[idx] = pts;
        return pts;
      } catch {
        return [];
      }
    };

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      sx: 0,
      sy: 0,
      tx: 0,
      ty: 0,
      sr: 255,
      sg: 255,
      sb: 255,
      tr: 255,
      tg: 255,
      tb: 255,
      r: 255,
      g: 255,
      b: 255,
      size: isMobile ? 1.8 : 1.75,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() > 0.5 ? 1 : -1) * (1.2 + Math.random() * 2.2),
      radius: 40 + Math.random() * (isMobile ? 85 : 130),
    }));

    let currentIdx = 0;
    let upcomingIdx = 1 % items.length;
    let cycleStart = performance.now();
    let lastTime = cycleStart;
    let explodedPrepared = false;
    let swirlPrepared = false;

    const assignSourceFromPoints = (pts: SamplePoint[]) => {
      if (pts.length === 0) return;
      for (let i = 0; i < particleCount; i += 1) {
        const p = particles[i];
        const s = pts[i];
        p.x = s.x;
        p.y = s.y;
        p.sx = s.x;
        p.sy = s.y;
        p.r = s.r;
        p.g = s.g;
        p.b = s.b;
        p.sr = s.r;
        p.sg = s.g;
        p.sb = s.b;
      }
    };

    const prepareExplosion = (pts: SamplePoint[]) => {
      if (pts.length > 0) assignSourceFromPoints(pts);
      for (let i = 0; i < particleCount; i += 1) {
        const p = particles[i];
        const dist = Math.hypot(p.x, p.y) || 1;
        const speed = (isMobile ? 90 : 120) + Math.random() * (isMobile ? 105 : 155);
        const tangent = (Math.random() - 0.5) * 1.4;
        const nx = p.x / dist;
        const ny = p.y / dist;
        p.vx = (nx - ny * tangent) * speed;
        p.vy = (ny + nx * tangent) * speed;
        p.angle = Math.atan2(p.y, p.x);
      }
    };

    const prepareSwirlTarget = (targetPts: SamplePoint[]) => {
      if (targetPts.length === 0) return;
      for (let i = 0; i < particleCount; i += 1) {
        const p = particles[i];
        const t = targetPts[i];
        p.sx = p.x;
        p.sy = p.y;
        p.sr = p.r;
        p.sg = p.g;
        p.sb = p.b;
        p.tx = t.x;
        p.ty = t.y;
        p.tr = t.r;
        p.tg = t.g;
        p.tb = t.b;
      }
    };

    const start = async () => {
      const firstPts = await ensureSampled(0);
      if (cancelled) return;
      assignSourceFromPoints(firstPts);
      // Pre-warm next logo in background
      void ensureSampled(1 % items.length);

      cycleStart = performance.now();
      lastTime = cycleStart;

      const tick = (now: number) => {
        if (cancelled) return;
        rafId = requestAnimationFrame(tick);

        if (!inView || !tabVisible) {
          lastTime = now;
          return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        const elapsed = now - cycleStart;

        const cx = width / 2;
        const cy = height / 2 - 14;

        if (elapsed < HOLD_MS) {
          // Stage 1: Sharp SVG visible
          if (phase !== "hold") setPhase("hold");
          ctx.clearRect(0, 0, width, height);
        } else if (elapsed < HOLD_MS + EXPLODE_MS) {
          // Stage 2: Explode into colored dots
          if (!explodedPrepared) {
            explodedPrepared = true;
            setPhase("explode");
            const pts = pointCache[currentIdx] ?? [];
            prepareExplosion(pts);
            void ensureSampled(upcomingIdx);
          }

          const t = (elapsed - HOLD_MS) / EXPLODE_MS;
          const drag = 1 - 2.3 * dt;

          ctx.clearRect(0, 0, width, height);
          for (let i = 0; i < particleCount; i += 1) {
            const p = particles[i];
            p.vx *= drag;
            p.vy *= drag;
            // Gentle curl swirl during explosion
            const swirlForce = 1.6 * dt;
            const px = p.x;
            p.x += p.vx * dt - p.y * swirlForce * 0.4;
            p.y += p.vy * dt + px * swirlForce * 0.4;

            ctx.fillStyle = `rgba(${p.r | 0},${p.g | 0},${p.b | 0},${0.95 - t * 0.05})`;
            ctx.fillRect(cx + p.x, cy + p.y, p.size, p.size);
          }
        } else if (elapsed < HOLD_MS + EXPLODE_MS + SWIRL_MS) {
          // Stage 3: Swirl and reassemble into next logo
          if (!swirlPrepared) {
            swirlPrepared = true;
            setPhase("swirl");
            setNextIndex(upcomingIdx);
            const targetPts = pointCache[upcomingIdx] ?? [];
            prepareSwirlTarget(targetPts);
            void ensureSampled((upcomingIdx + 1) % items.length);
          }

          const rawT = (elapsed - HOLD_MS - EXPLODE_MS) / SWIRL_MS;
          const ease = easeInOutCubic(Math.min(1, Math.max(0, rawT)));
          const vortex = Math.sin(rawT * Math.PI) * (isMobile ? 22 : 34);

          ctx.clearRect(0, 0, width, height);
          for (let i = 0; i < particleCount; i += 1) {
            const p = particles[i];
            const bx = p.sx + (p.tx - p.sx) * ease;
            const by = p.sy + (p.ty - p.sy) * ease;
            const angle = p.angle + rawT * p.spin * 2.2;
            p.x = bx + Math.cos(angle) * vortex;
            p.y = by + Math.sin(angle) * vortex;

            p.r = p.sr + (p.tr - p.sr) * ease;
            p.g = p.sg + (p.tg - p.sg) * ease;
            p.b = p.sb + (p.tb - p.sb) * ease;

            ctx.fillStyle = `rgb(${p.r | 0},${p.g | 0},${p.b | 0})`;
            ctx.fillRect(cx + p.x, cy + p.y, p.size, p.size);
          }
        } else if (elapsed < TOTAL_CYCLE_MS) {
          // Stage 4: Settle & fade particles into sharp SVG
          if (phase !== "settle") {
            setPhase("settle");
            setIndex(upcomingIdx);
          }

          const rawT = (elapsed - HOLD_MS - EXPLODE_MS - SWIRL_MS) / SETTLE_MS;
          const alpha = 1 - easeOutCubic(Math.min(1, Math.max(0, rawT)));

          ctx.clearRect(0, 0, width, height);
          if (alpha > 0.02) {
            for (let i = 0; i < particleCount; i += 1) {
              const p = particles[i];
              ctx.fillStyle = `rgba(${p.tr | 0},${p.tg | 0},${p.tb | 0},${alpha})`;
              ctx.fillRect(cx + p.tx, cy + p.ty, p.size, p.size);
            }
          }
        } else {
          // Advance to next cycle
          currentIdx = upcomingIdx;
          upcomingIdx = (upcomingIdx + 1) % items.length;
          explodedPrepared = false;
          swirlPrepared = false;
          cycleStart = now;
          setIndex(currentIdx);
          setPhase("hold");
        }
      };

      rafId = requestAnimationFrame(tick);
    };

    void start();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, reducedMotion, items]);

  const activeItem = items[index];
  const displaySrc =
    theme === "light" && activeItem.lightSrc ? activeItem.lightSrc : activeItem.src;
  const showSharpSvg = reducedMotion || phase === "hold" || phase === "settle";
  const labelIndex = phase === "swirl" || phase === "settle" ? nextIndex : index;
  const labelItem = items[labelIndex] ?? activeItem;

  return (
    <div
      ref={containerRef}
      className={cx(
        "relative flex h-[320px] w-full max-w-[480px] flex-col items-center justify-center select-none sm:h-[380px] lg:h-[440px]",
        className,
      )}
      aria-label={`Technology stack: ${labelItem.name}`}
    >
      {/* Transparent 60fps Particle Canvas with generous bleed so particles never clip */}
      {!reducedMotion ? (
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute -inset-24 h-[calc(100%+12rem)] w-[calc(100%+12rem)]"
          aria-hidden="true"
        />
      ) : null}

      {/* Sharp Official SVG Overlay */}
      <div className="relative z-10 flex -translate-y-3.5 items-center justify-center">
        <div
          className={cx(
            "relative flex h-[160px] w-[160px] items-center justify-center transition-opacity md:h-[220px] md:w-[220px]",
            phase === "settle" ? "duration-300" : "duration-150",
            showSharpSvg ? "opacity-100" : "opacity-0",
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={displaySrc}
            alt={activeItem.name}
            className="max-h-full max-w-full object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
            draggable={false}
          />
        </div>
      </div>

      {/* Technology Name Below */}
      <div className="relative z-10 mt-4 flex flex-col items-center text-center">
        <p className="font-display text-base font-medium tracking-[0.04em] text-text transition-opacity duration-300 sm:text-lg">
          {labelItem.name}
        </p>
      </div>
    </div>
  );
}
