"use client";

import { PRELOADER_STORAGE_KEY, preloaderCopy } from "@/content/site";
import { cx } from "@/lib/cx";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";

export function Preloader() {
  const [line, setLine] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (document.documentElement.dataset.preloader === "done") return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    if (!reduce) {
      timers.push(
        window.setInterval(() => {
          setLine((current) => (current + 1) % preloaderCopy.lines.length);
        }, 450),
      );
    }
    timers.push(window.setTimeout(() => setLeaving(true), reduce ? 280 : 1100));
    timers.push(
      window.setTimeout(() => {
        try {
          sessionStorage.setItem(PRELOADER_STORAGE_KEY, "1");
          document.cookie = `${PRELOADER_STORAGE_KEY}=1; Path=/; SameSite=Lax`;
        } catch {
          /* private mode */
        }
        document.documentElement.dataset.preloader = "done";
      }, reduce ? 520 : 1550),
    );

    return () => {
      timers.forEach((timer) => window.clearInterval(timer));
    };
  }, []);

  useEffect(() => {
    if (!lenis) return;
    if (document.documentElement.dataset.preloader === "done") return;
    lenis.stop();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const unlock = window.setTimeout(() => lenis.start(), reduce ? 520 : 1550);
    return () => {
      window.clearTimeout(unlock);
      lenis.start();
    };
  }, [lenis]);

  return (
    <div
      className={cx(
        "preloader fixed inset-0 z-[70] flex items-center justify-center bg-bg transition-opacity duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
        leaving && "pointer-events-none opacity-0",
      )}
      aria-hidden
    >
      <div className="text-center">
        <p className="font-display text-[clamp(1.2rem,2.2vw,1.7rem)] tracking-[0.28em]">
          {preloaderCopy.wordmark}
        </p>
        <p className="mt-4 min-h-6 text-sm text-muted">{preloaderCopy.lines[line]}</p>
      </div>
    </div>
  );
}
