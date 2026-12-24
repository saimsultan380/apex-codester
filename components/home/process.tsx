"use client";

import { processPage } from "@/content/about";
import { processSection } from "@/content/home";
import { registerScroll } from "@/lib/scroll";
import Blocks from "lucide-react/icons/blocks";
import PenTool from "lucide-react/icons/pen-tool";
import Rocket from "lucide-react/icons/rocket";
import Route from "lucide-react/icons/route";
import Search from "lucide-react/icons/search";
import TrendingUp from "lucide-react/icons/trending-up";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";

const stepIcons = [Search, Route, PenTool, Blocks, Rocket, TrendingUp];

export function Process() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = root.current;
    if (!section) return;
    const cards = Array.from(section.querySelectorAll<HTMLElement>("[data-step]"));
    const line = section.querySelector<HTMLElement>("[data-line]");
    const dot = section.querySelector<HTMLElement>("[data-dot]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const paint = (progress: number) => {
      const amount = reduce ? 1 : progress;
      if (line) line.style.transform = `scaleX(${amount})`;
      if (dot) dot.style.left = `${amount * 100}%`;
      cards.forEach((card, index) => {
        const on = reduce || amount >= index / cards.length;
        card.dataset.on = on ? "true" : "false";
      });
    };

    if (reduce) {
      paint(1);
      return;
    }

    const trigger = registerScroll().create({
      trigger: section,
      start: "top 72%",
      end: "bottom 55%",
      scrub: 0.45,
      onUpdate: (self) => paint(self.progress),
    });
    paint(trigger.progress);

    return () => trigger.kill();
  }, []);

  return (
    <section ref={root} id={processSection.id} className="px-5 py-24 md:px-10 md:py-32" aria-labelledby="process-title">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] border border-border bg-surface-1 shadow-[inset_0_1px_0_var(--highlight)]">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_40%_at_50%_0%,rgba(109,94,248,0.16),transparent_70%)]"
          aria-hidden
        />
        <div className="relative px-6 py-12 md:px-12 md:py-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted">{processSection.eyebrow}</p>
              <h2 id="process-title" className="mt-3 max-w-[14ch] font-display text-[clamp(2.4rem,4.5vw,4rem)] leading-[0.95] tracking-[-0.045em]">
                {processSection.title}
              </h2>
              <p className="mt-4 max-w-xl text-muted">{processSection.lede}</p>
            </div>
            <Link href="/process/" className="text-sm text-text hover:text-accent">
              Read the full process
            </Link>
          </div>

          <div className="relative mt-14">
            <div className="relative mb-8 h-px bg-border" aria-hidden>
              <span data-line className="absolute inset-y-0 left-0 w-full origin-left scale-x-0 bg-accent" />
              <span data-dot className="process-dot absolute top-1/2 left-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
            </div>
          <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {processSection.steps.map((step, index) => {
              const Icon = stepIcons[index];
              return (
                <li key={step.name} data-step data-on="true" className="process-card rounded-2xl border border-border bg-bg/70 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="relative inline-grid text-muted">
                      <Icon className="col-start-1 row-start-1" aria-hidden size={26} strokeWidth={1.75} />
                      <span className="icon-wave col-start-1 row-start-1 text-text">
                        <Icon aria-hidden size={26} strokeWidth={1.75} />
                      </span>
                    </span>
                    <span className="font-display text-sm tracking-[0.16em] text-accent">0{index + 1}</span>
                  </div>
                  <h3 className="mt-4 font-display text-3xl tracking-[-0.04em]">{step.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.sentence}</p>
                  <p className="mt-4 text-sm text-text">{processPage.stages[step.name].review}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {step.deliverables.map((item) => (
                      <li key={item} className="rounded-full border border-border px-3 py-1 text-xs text-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
