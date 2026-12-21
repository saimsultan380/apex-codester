"use client";

import { statement } from "@/content/home";
import { registerScroll } from "@/lib/scroll";
import { gsap } from "gsap";
import { useLayoutEffect, useRef } from "react";

export function Statement() {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const words = root.querySelectorAll<HTMLElement>("[data-word]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const trigger = registerScroll();
    const context = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.4 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger: root,
            start: "top 70%",
            end: "bottom 45%",
            scrub: true,
          },
        },
      );
    }, root);

    trigger.refresh();
    return () => context.revert();
  }, []);

  const parts = statement.text.split(/(\s+)/);

  return (
    <section
      ref={ref}
      id={statement.id}
      className="border-b border-border px-5 py-20 md:px-10 md:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1440px] gap-8 lg:grid-cols-[11rem_1fr] lg:gap-16">
        <p className="text-xs uppercase tracking-[0.2em] text-accent">The studio</p>
        <p className="w-full max-w-none font-display text-[clamp(1.65rem,2.7vw,2.85rem)] leading-[1.2] tracking-[-0.035em]">
          {parts.map((part, index) =>
            part.trim() ? (
              <span key={`${part}-${index}`} data-word className="word-dim">
                {part}
              </span>
            ) : (
              <span key={`space-${index}`}>{part}</span>
            ),
          )}
        </p>
      </div>
    </section>
  );
}
