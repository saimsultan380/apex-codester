"use client";

import { cx } from "@/lib/cx";
import { getDefaultTheme, readTheme, subscribeToTheme } from "@/lib/theme";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export interface TechItem {
  name: string;
  src: string;
  lightSrc?: string;
}

export const TECH_STACK: TechItem[] = [
  { name: "WordPress", src: "/tech/wordpress.svg" },
  { name: "Shopify", src: "/tech/shopify.svg" },
  { name: "Stripe", src: "/tech/stripe.svg" },
  { name: "Custom Development", src: "/tech/custom.svg", lightSrc: "/tech/custom-light.svg" },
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
  color: string;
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
}

const HOLD_MS = 1500;
const EXPLODE_MS = 650;
const SWIRL_MS = 1350;
const SETTLE_MS = 420;
const HANDOFF_MS = 200;
const TOTAL_CYCLE_MS = HOLD_MS + EXPLODE_MS + SWIRL_MS + SETTLE_MS;

function smoothstep(value: number) {
  const t = Math.max(0, Math.min(value, 1));
  return t * t * (3 - 2 * t);
}

function logoSizeFor(img: HTMLImageElement, edge: number) {
  const scale = edge / Math.max(img.naturalWidth, img.naturalHeight);
  return { width: img.naturalWidth * scale, height: img.naturalHeight * scale };
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => img.decode().then(() => resolve(img), reject);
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

  const { width: drawW, height: drawH } = logoSizeFor(img, logoSize);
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

type LogoFrame = {
  image: HTMLImageElement;
  points: SamplePoint[];
};

export function TechShowcase({
  items = TECH_STACK,
  className,
}: {
  items?: TechItem[];
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);
  const currentIndex = useRef(0);
  const [index, setIndex] = useState(0);
  const [compact, setCompact] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, getDefaultTheme);

  useEffect(() => {
    const width = window.matchMedia("(max-width: 767px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setCompact(width.matches);
      setReducedMotion(motion.matches);
    };
    sync();
    width.addEventListener("change", sync);
    motion.addEventListener("change", sync);
    return () => {
      width.removeEventListener("change", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const fallbackElement = fallbackRef.current;
    if (reducedMotion || items.length < 2 || !canvas || !container || !fallbackElement) return;
    const fallback = fallbackElement;
    const context = canvas.getContext("2d");
    if (!context) return;
    const ctx = context;

    let cancelled = false;
    let rafId = 0;
    let inView = true;
    let width = 0;
    let height = 0;
    let needsPaint = true;
    let phase: "hold" | "explode" | "swirl" | "settle" = "hold";
    let elapsed = 0;
    let lastTime = 0;
    let activeIdx = Math.min(currentIndex.current, items.length - 1);
    let nextIdx = (activeIdx + 1) % items.length;
    let nextFrame: LogoFrame | null = null;
    const count = compact ? 900 : 1800;
    const logoEdge = compact ? 160 : 220;
    const cache = new Map<number, Promise<LogoFrame | null>>();

    function getFrame(idx: number) {
      const cached = cache.get(idx);
      if (cached) return cached;
      const item = items[idx];
      const src = theme === "light" && item.lightSrc ? item.lightSrc : item.src;
      const promise = loadImage(src)
        .then((image) => {
          if (cancelled) return null;
          const points = sampleLogoPoints(image, logoEdge + 40, logoEdge, count);
          return points.length ? { image, points } : null;
        })
        .catch(() => null);
      cache.set(idx, promise);
      return promise;
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      needsPaint = true;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    observer.observe(container);

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: 0, y: 0, vx: 0, vy: 0, sx: 0, sy: 0, tx: 0, ty: 0,
      sr: 255, sg: 255, sb: 255, tr: 255, tg: 255, tb: 255,
      r: 255, g: 255, b: 255, color: "white",
      size: compact ? 1.8 : 1.75,
      angle: 0,
      spin: (Math.random() > 0.5 ? 1 : -1) * (1.2 + Math.random() * 2.2),
    }));

    function prepareExplosion(points: SamplePoint[]) {
      for (let i = 0; i < count; i += 1) {
        const p = particles[i];
        const point = points[i];
        p.x = point.x;
        p.y = point.y;
        p.r = point.r;
        p.g = point.g;
        p.b = point.b;
        p.color = `rgb(${point.r},${point.g},${point.b})`;
        const distance = Math.hypot(p.x, p.y) || 1;
        const speed = (compact ? 90 : 120) + Math.random() * (compact ? 105 : 155);
        const tangent = (Math.random() - 0.5) * 1.4;
        p.vx = ((p.x - p.y * tangent) / distance) * speed;
        p.vy = ((p.y + p.x * tangent) / distance) * speed;
        p.angle = Math.atan2(p.y, p.x);
      }
    }

    function prepareSwirl(points: SamplePoint[]) {
      for (let i = 0; i < count; i += 1) {
        const p = particles[i];
        const target = points[i];
        p.sx = p.x;
        p.sy = p.y;
        p.sr = p.r;
        p.sg = p.g;
        p.sb = p.b;
        p.tx = target.x;
        p.ty = target.y;
        p.tr = target.r;
        p.tg = target.g;
        p.tb = target.b;
      }
    }

    async function queueNext() {
      // Skip an unavailable asset and keep showing the current logo if none load.
      for (let offset = 1; offset < items.length; offset += 1) {
        const candidate = (activeIdx + offset) % items.length;
        const frame = await getFrame(candidate);
        if (cancelled) return;
        if (frame) {
          nextIdx = candidate;
          nextFrame = frame;
          return;
        }
      }
    }

    async function start() {
      const first = await getFrame(activeIdx);
      if (cancelled || !first) return;
      let active = first;
      void queueNext();

      const tick = (now: number) => {
        if (cancelled) return;
        rafId = requestAnimationFrame(tick);
        const dt = lastTime ? Math.min(now - lastTime, 34) : 0;
        lastTime = now;
        if (!inView || document.hidden) return;

        elapsed += dt;
        if (!nextFrame) elapsed = Math.min(elapsed, HOLD_MS);
        const x = width / 2;
        const y = height / 2 - 14;
        const paintLogo = (frame: LogoFrame, alpha: number) => {
          const size = logoSizeFor(frame.image, logoEdge);
          ctx.globalAlpha = alpha;
          ctx.drawImage(frame.image, x - size.width / 2, y - size.height / 2, size.width, size.height);
        };

        if (elapsed <= HOLD_MS || !nextFrame) {
          if (needsPaint) {
            ctx.clearRect(0, 0, width, height);
            paintLogo(active, 1);
            fallback.style.visibility = "hidden";
            needsPaint = false;
          }
          return;
        }

        ctx.clearRect(0, 0, width, height);
        if (elapsed < HOLD_MS + EXPLODE_MS) {
          if (phase !== "explode") {
            phase = "explode";
            prepareExplosion(active.points);
          }
          const blend = smoothstep((elapsed - HOLD_MS) / HANDOFF_MS);
          paintLogo(active, 1 - blend);
          ctx.globalAlpha = blend;
          const seconds = dt / 1000;
          const drag = 1 - 2.3 * seconds;
          for (const p of particles) {
            const previousX = p.x;
            p.vx *= drag;
            p.vy *= drag;
            p.x += (p.vx - p.y * 0.64) * seconds * blend;
            p.y += (p.vy + previousX * 0.64) * seconds * blend;
            ctx.fillStyle = p.color;
            ctx.fillRect(x + p.x, y + p.y, p.size, p.size);
          }
        } else if (elapsed < HOLD_MS + EXPLODE_MS + SWIRL_MS) {
          if (phase !== "swirl") {
            phase = "swirl";
            prepareSwirl(nextFrame.points);
          }
          const t = (elapsed - HOLD_MS - EXPLODE_MS) / SWIRL_MS;
          const ease = easeInOutCubic(t);
          const vortex = Math.sin(t * Math.PI) * (compact ? 22 : 34);

          ctx.globalAlpha = 1;
          for (const p of particles) {
            const angle = p.angle + t * p.spin * 2.2;
            p.x = p.sx + (p.tx - p.sx) * ease + Math.cos(angle) * vortex;
            p.y = p.sy + (p.ty - p.sy) * ease + Math.sin(angle) * vortex;
            const red = (p.sr + (p.tr - p.sr) * ease) | 0;
            const green = (p.sg + (p.tg - p.sg) * ease) | 0;
            const blue = (p.sb + (p.tb - p.sb) * ease) | 0;
            ctx.fillStyle = `rgb(${red},${green},${blue})`;
            ctx.fillRect(x + p.x, y + p.y, p.size, p.size);
          }
        } else if (elapsed < TOTAL_CYCLE_MS) {
          if (phase !== "settle") {
            phase = "settle";
            currentIndex.current = nextIdx;
            setIndex(nextIdx);
            for (const p of particles) p.color = `rgb(${p.tr},${p.tg},${p.tb})`;
          }
          const blend = smoothstep((elapsed - TOTAL_CYCLE_MS + SETTLE_MS) / SETTLE_MS);
          ctx.globalAlpha = 1 - blend;
          for (const p of particles) {
            ctx.fillStyle = p.color;
            ctx.fillRect(x + p.tx, y + p.ty, p.size, p.size);
          }
          paintLogo(nextFrame, blend);
        } else {
          activeIdx = nextIdx;
          active = nextFrame;
          nextFrame = null;
          phase = "hold";
          elapsed = 0;
          needsPaint = false;
          paintLogo(active, 1);
          void queueNext();
        }
        ctx.globalAlpha = 1;
      };

      rafId = requestAnimationFrame(tick);
    }

    void start();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      observer.disconnect();
      ctx.clearRect(0, 0, width, height);
      fallback.style.visibility = "";
    };
  }, [theme, compact, reducedMotion, items]);

  const active = items[index] ?? items[0];
  if (!active) return null;
  const src = theme === "light" && active.lightSrc ? active.lightSrc : active.src;

  return (
    <div
      ref={containerRef}
      className={cx("relative h-[320px] w-full max-w-[480px] select-none sm:h-[380px] lg:h-[440px]", className)}
      role="img"
      aria-label={`Technology stack: ${active.name}`}
    >
      {!reducedMotion && (
        <canvas ref={canvasRef} aria-hidden="true"
          className="pointer-events-none absolute -inset-24 h-[calc(100%+12rem)] w-[calc(100%+12rem)]" />
      )}
      <div ref={fallbackRef} aria-hidden="true" className="absolute top-[calc(50%-14px)] left-1/2 grid size-40 -translate-x-1/2 -translate-y-1/2 place-items-center md:size-[220px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt="" className="max-h-full max-w-full object-contain" draggable={false} />
      </div>
      <p aria-hidden="true" className="absolute inset-x-0 top-[calc(50%+82px)] text-center font-display text-base font-medium tracking-[0.04em] text-text sm:text-lg md:top-[calc(50%+112px)]">
        {active.name}
      </p>
    </div>
  );
}
