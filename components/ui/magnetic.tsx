"use client";

import { cx } from "@/lib/cx";

export function ArrowSlide({ className }: { className?: string }) {
  return (
    <span className={cx("relative block h-4 w-4 overflow-hidden", className)} aria-hidden>
      <svg
        viewBox="0 0 24 24"
        className="absolute inset-0 h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-4 group-focus-visible:translate-x-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="absolute inset-0 h-4 w-4 -translate-x-4 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}
