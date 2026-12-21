"use client";

import { projects, workFilters, type WorkFilter } from "@/content/home";
import { cx } from "@/lib/cx";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const AUTOPLAY_MS = 5000;

export function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<WorkFilter>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const visible = projects.filter(
    (project) => filter === "All" || project.category === filter,
  );
  const safeIndex = visible.length > 0 ? activeIndex % visible.length : 0;
  const activeProject = visible[safeIndex];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const nextSlide = useCallback(() => {
    if (visible.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % visible.length);
  }, [visible.length]);

  const prevSlide = useCallback(() => {
    if (visible.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + visible.length) % visible.length);
  }, [visible.length]);

  useEffect(() => {
    if (hovered || !inView || reducedMotion || visible.length <= 1) {
      return;
    }
    const timer = window.setInterval(nextSlide, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [hovered, inView, reducedMotion, visible.length, nextSlide]);

  const handleFilterChange = (nextFilter: WorkFilter) => {
    setFilter(nextFilter);
    setActiveIndex(0);
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="px-5 py-24 md:px-10 md:py-28"
      aria-labelledby="work-title"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header + Filter Chips + Prev/Next */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-data">
              Selected Work
            </p>
            <h2
              id="work-title"
              className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.96] tracking-[-0.045em] text-text"
            >
              Built for{" "}
              <span className="font-serif font-normal italic text-brand-gradient">
                production.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Category Filter Chips */}
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects">
              {workFilters.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={filter === item}
                  onClick={() => handleFilterChange(item)}
                  className={cx(
                    "h-9 rounded-full border px-4 text-xs font-medium transition-colors",
                    filter === item
                      ? "border-accent bg-accent text-white"
                      : "border-border bg-surface-1 text-muted hover:border-white/25 hover:text-text",
                  )}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Clean Prev / Next Controls */}
            {visible.length > 1 ? (
              <div className="flex items-center gap-2 border-l border-border pl-3">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous project"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-1 text-muted transition-colors hover:border-white/30 hover:text-text"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next project"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-1 text-muted transition-colors hover:border-white/30 hover:text-text"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </div>
        </div>

        {/* Clean Editorial Project Showcase */}
        {visible.length === 0 || !activeProject ? (
          <div className="mt-12 rounded-3xl border border-border bg-surface-1 p-12 text-center text-muted">
            No projects in this category yet.
          </div>
        ) : (
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="mt-10"
          >
            <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-1 shadow-[inset_0_1px_0_var(--highlight)]">
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeProject.id}
                  data-cursor="view"
                  initial={reducedMotion ? false : { opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, x: -18 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="grid min-h-[440px] md:grid-cols-[1.3fr_0.7fr] lg:min-h-[540px]"
                >
                  {/* Visual Preview */}
                  <div className="relative min-h-[260px] overflow-hidden border-b border-border bg-[#07080b] md:border-r md:border-b-0">
                    {activeProject.image ? (
                      <Image
                        src={activeProject.image}
                        alt={`${activeProject.client} website`}
                        fill
                        sizes="(min-width: 768px) 60vw, 100vw"
                        className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="relative flex h-full flex-col justify-between p-8 md:p-12">
                        <span className="font-mono text-xs text-white/40">
                          {activeProject.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                        </span>
                        <p className="font-display text-[clamp(2.2rem,4.5vw,4.2rem)] leading-[0.95] tracking-[-0.045em] text-white/90">
                          {activeProject.client}
                        </p>
                        <span className="text-xs uppercase tracking-[0.16em] text-muted">
                          {activeProject.industry}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Project Details */}
                  <div className="flex flex-col justify-between p-6 md:p-10 lg:p-12">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs uppercase tracking-[0.18em] text-accent-data">
                        {activeProject.category}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {String(safeIndex + 1).padStart(2, "0")} /{" "}
                        {String(visible.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="my-8">
                      <h3 className="font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-[0.98] tracking-[-0.04em] text-text">
                        {activeProject.client}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                        {activeProject.summary}
                      </p>

                      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5 text-xs">
                        <div>
                          <dt className="uppercase tracking-[0.14em] text-muted">Industry</dt>
                          <dd className="mt-1 text-sm font-medium text-text">
                            {activeProject.industry}
                          </dd>
                        </div>
                        <div>
                          <dt className="uppercase tracking-[0.14em] text-muted">Region</dt>
                          <dd className="mt-1 text-sm font-medium text-text">
                            {activeProject.place || "Global"}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href={activeProject.href}
                        className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-black transition-transform duration-200 hover:scale-[1.02]"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                      <a
                        href={activeProject.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-5 py-2.5 text-xs font-medium text-text transition-colors hover:border-white/25 hover:bg-white/[0.08]"
                      >
                        <span>Visit live site</span>
                        <ExternalLink className="h-3.5 w-3.5 text-muted" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            {/* Minimal Pagination Dots (No cards, no moving border lines) */}
            {visible.length > 1 ? (
              <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Project slides">
                {visible.map((project, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show ${project.client}`}
                      onClick={() => setActiveIndex(idx)}
                      className={cx(
                        "h-1.5 rounded-full transition-all duration-300",
                        isActive ? "w-7 bg-white" : "w-1.5 bg-white/25 hover:bg-white/50",
                      )}
                    />
                  );
                })}
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
