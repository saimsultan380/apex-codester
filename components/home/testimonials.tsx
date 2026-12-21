"use client";

import { testimonials } from "@/content/home";
import { cx } from "@/lib/cx";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const AUTOPLAY_MS = 5500;

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(3);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const total = testimonials.items.length;
  const maxIndex = Math.max(0, total - perView);
  const safeIndex = Math.min(index, maxIndex);

  useEffect(() => {
    const syncPerView = () => {
      const w = window.innerWidth;
      setPerView(w >= 1024 ? 3 : w >= 768 ? 2 : 1);
    };
    syncPerView();
    window.addEventListener("resize", syncPerView);

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener("change", syncMotion);

    const el = sectionRef.current;
    const io =
      el && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: 0.15 },
          )
        : null;
    if (el && io) io.observe(el);

    return () => {
      window.removeEventListener("resize", syncPerView);
      mq.removeEventListener("change", syncMotion);
      io?.disconnect();
    };
  }, []);

  const next = useCallback(() => {
    setIndex((curr) => (curr >= maxIndex ? 0 : curr + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setIndex((curr) => (curr <= 0 ? maxIndex : curr - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (hovered || !inView || reducedMotion || maxIndex === 0) return;
    const timer = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [hovered, inView, reducedMotion, maxIndex, next]);

  return (
    <section
      ref={sectionRef}
      className="border-t border-border px-5 py-24 md:px-10 md:py-28"
      aria-labelledby="quotes-title"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header + Navigation Controls */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-data">
              {testimonials.eyebrow}
            </p>
            <h2
              id="quotes-title"
              className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.96] tracking-[-0.045em] text-text"
            >
              Trusted by founders{" "}
              <span className="font-serif font-normal italic text-brand-gradient">
                who ship.
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-sm text-muted md:text-base">
              {testimonials.note}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label={testimonials.previous}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-1 text-muted transition-colors hover:border-white/30 hover:text-text"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={testimonials.next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-1 text-muted transition-colors hover:border-white/30 hover:text-text"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Review Cards Slider */}
        <div
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="mt-12 overflow-hidden"
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translate3d(-${(safeIndex * 100) / perView}%, 0, 0)`,
            }}
          >
            {testimonials.items.map((item) => (
              <div
                key={item.name}
                className="shrink-0 px-2.5 first:pl-0 last:pr-0"
                style={{ width: `${100 / perView}%` }}
              >
                <article className="flex h-full flex-col justify-between rounded-3xl border border-border bg-surface-1/90 p-6 shadow-[inset_0_1px_0_var(--highlight)] transition-colors duration-200 hover:border-white/20 md:p-7">
                  <div>
                    {/* Rating Stars & Service Tag */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.14em] text-muted">
                        {item.service}
                      </span>
                    </div>

                    {/* Review Quote */}
                    <blockquote className="mt-6 text-sm leading-relaxed text-text/90 md:text-[0.95rem]">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  {/* Author Metadata */}
                  <figcaption className="mt-7 flex items-center justify-between gap-3 border-t border-border pt-5">
                    <div className="flex items-center gap-3 min-w-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="h-10 w-10 shrink-0 rounded-full border border-white/15 object-cover"
                        loading="lazy"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-medium text-text">
                          {item.name}
                        </p>
                        <p className="truncate text-xs text-muted">
                          {item.role}, {item.company}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">
                      {item.country}
                    </span>
                  </figcaption>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Minimal Static Pagination Dots */}
        {maxIndex > 0 ? (
          <div className="mt-7 flex items-center justify-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                aria-label={`Show review group ${dotIdx + 1}`}
                onClick={() => setIndex(dotIdx)}
                className={cx(
                  "h-1.5 rounded-full transition-all duration-300",
                  dotIdx === safeIndex
                    ? "w-7 bg-white"
                    : "w-1.5 bg-white/25 hover:bg-white/50",
                )}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
