"use client";

import { ButtonLink } from "@/components/ui/button-link";
import { projects } from "@/content/home";
import { projectGalleries } from "@/content/project-galleries";
import { cx } from "@/lib/cx";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const AUTOPLAY_MS = 5500;
const controlClass = "grid size-10 shrink-0 place-items-center rounded-full border border-border bg-surface-1 text-text transition-colors enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-40";

export function SelectedWork() {
  const track = useRef<HTMLUListElement>(null);
  const autoplayDirection = useRef(1);
  const [perPage, setPerPage] = useState(1);
  const [activeCard, setActiveCard] = useState(0);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const pageCount = Math.max(1, projects.length - perPage + 1);
  const currentPage = Math.min(activeCard, pageCount - 1);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setPerPage(desktop.matches ? 2 : 1);
      setReducedMotion(motion.matches);
    };
    sync();
    desktop.addEventListener("change", sync);
    motion.addEventListener("change", sync);

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    if (track.current) observer.observe(track.current);

    return () => {
      desktop.removeEventListener("change", sync);
      motion.removeEventListener("change", sync);
      observer.disconnect();
    };
  }, []);

  const goToPage = useCallback((page: number) => {
    const element = track.current;
    const card = element?.children.item(page);
    if (element && card instanceof HTMLElement) {
      element.scrollTo({ left: card.offsetLeft, behavior: reducedMotion ? "instant" : "smooth" });
    }
  }, [reducedMotion]);

  useEffect(() => {
    if (!playing || !inView || hovered || focused || reducedMotion || pageCount < 2) return;
    const timer = window.setTimeout(() => {
      if (currentPage === 0) autoplayDirection.current = 1;
      if (currentPage === pageCount - 1) autoplayDirection.current = -1;
      goToPage(currentPage + autoplayDirection.current);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [playing, inView, hovered, focused, reducedMotion, pageCount, currentPage, goToPage]);

  function syncActiveCard() {
    const element = track.current;
    const first = element?.children.item(0);
    const second = element?.children.item(1);
    if (element && first instanceof HTMLElement && second instanceof HTMLElement) {
      const step = second.offsetLeft - first.offsetLeft;
      if (step > 0) setActiveCard(Math.round(element.scrollLeft / step));
    }
  }

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 px-5 py-24 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-data">Selected work</p>
            <h2 id="work-title" className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[1.03] tracking-[-0.045em]">
              A closer look at{" "}
              <span className="font-serif font-normal italic text-brand-gradient">our projects.</span>
            </h2>
          </div>
          <ButtonLink href="/work/" variant="secondary">Explore the portfolio</ButtonLink>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected projects"
          className="mt-8"
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
        >
          <ul
            ref={track}
            id="work-carousel"
            onScroll={syncActiveCard}
            onFocusCapture={() => setFocused(true)}
            onBlurCapture={(event) => setFocused(event.currentTarget.contains(event.relatedTarget))}
            className="relative flex snap-x snap-mandatory gap-[var(--work-gap)] overflow-x-auto py-1 [--work-gap:1.25rem] [scrollbar-width:none] lg:[--work-gap:1.75rem]"
          >
            {projects.map((project) => {
              const cover = projectGalleries[project.id]?.[0];
              return (
                <li key={project.id}
                  className="min-w-0 shrink-0 basis-full snap-start md:basis-[calc((100%-var(--work-gap))/2)]">
                  <Link href={project.href}
                    className="group flex h-full flex-col rounded-3xl border border-border bg-surface-1 p-3 shadow-[inset_0_1px_0_var(--highlight)] transition-colors hover:border-accent/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-4">
                    {(cover || project.image) && (
                      <Image
                        src={cover?.src || project.image}
                        alt=""
                        width={cover?.width ?? 1400}
                        height={cover?.height ?? 1050}
                        sizes="(min-width: 1440px) 645px, (min-width: 768px) 46vw, 92vw"
                        className="block h-auto w-full"
                      />
                    )}
                    <div className="flex flex-1 items-center justify-between gap-4 px-2 pt-5 pb-3 sm:px-3 sm:pt-6">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-accent-data">{project.industry}</p>
                        <h3 className="mt-1.5 font-display text-[clamp(1.45rem,2.7vw,2.45rem)] leading-[1.08] tracking-[-0.04em]">{project.client}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                      </div>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-surface-2 text-text transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white sm:size-12">
                        <ArrowUpRight aria-hidden className="size-5" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>

          {pageCount > 1 && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a project slide">
                {Array.from({ length: pageCount }, (_, page) => (
                  <button
                    key={page}
                    type="button"
                    aria-label={`Go to slide ${page + 1}`}
                    aria-current={currentPage === page ? "true" : undefined}
                    aria-controls="work-carousel"
                    onClick={() => goToPage(page)}
                    className="grid h-10 min-w-8 place-items-center rounded-full px-1.5"
                  >
                    <span className={cx("h-1.5 rounded-full transition-all motion-reduce:transition-none", currentPage === page ? "w-6 bg-accent" : "w-2 bg-text/25")} />
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                {!reducedMotion && (
                  <button type="button" aria-label={playing ? "Pause autoplay" : "Play slideshow"} onClick={() => setPlaying(!playing)} className={controlClass}>
                    {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}
                  </button>
                )}
                <button type="button" aria-label="Previous project slide" aria-controls="work-carousel" disabled={currentPage === 0} onClick={() => goToPage(currentPage - 1)} className={controlClass}>
                  <ArrowLeft aria-hidden className="size-4" />
                </button>
                <button type="button" aria-label="Next project slide" aria-controls="work-carousel" disabled={currentPage === pageCount - 1} onClick={() => goToPage(currentPage + 1)} className={controlClass}>
                  <ArrowRight aria-hidden className="size-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
