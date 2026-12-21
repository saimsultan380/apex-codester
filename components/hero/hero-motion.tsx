"use client";

import { easeOut } from "@/lib/ease";
import { gsap } from "gsap";
import { useLayoutEffect, useRef, type ReactNode } from "react";

export function HeroMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-line]",
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 0.9,
          ease: easeOut,
          stagger: 0.1,
          delay: 0.08,
        },
      );
      gsap.fromTo(
        "[data-hero]",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: easeOut,
          stagger: 0.08,
          delay: 0.28,
        },
      );
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div ref={ref} className="flex flex-1 flex-col">
      {children}
    </div>
  );
}
