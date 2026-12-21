"use client";

import { footer } from "@/content/home";
import { useLenis } from "lenis/react";

export function ScrollTop() {
  const lenis = useLenis();

  return (
    <button
      type="button"
      className="text-sm text-muted"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        lenis?.scrollTo(0, { duration: reduce ? 0 : 0.9 });
      }}
    >
      {footer.toTop}
    </button>
  );
}
