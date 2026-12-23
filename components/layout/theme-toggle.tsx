"use client";

import {
  getDefaultTheme,
  readTheme,
  subscribeToTheme,
  THEME_COLORS,
  THEME_STORAGE_KEY,
} from "@/lib/theme";
import Moon from "lucide-react/icons/moon";
import Sun from "lucide-react/icons/sun";
import { useRef, useSyncExternalStore } from "react";

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, getDefaultTheme);
  const transitioning = useRef(false);

  function toggleTheme() {
    if (transitioning.current) return;
    const next = readTheme() === "light" ? "dark" : "light";
    const apply = () => {
      document.documentElement.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[next]);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // The current tab can still switch themes if storage is blocked.
      }
    };

    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }

    transitioning.current = true;
    const transition = document.startViewTransition(apply);
    void transition.finished.catch(() => {}).finally(() => {
      transitioning.current = false;
    });
  }

  return (
    <button
      type="button"
      aria-label="Dark theme"
      aria-pressed={theme === "dark"}
      title={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      onClick={toggleTheme}
      className="theme-toggle relative inline-grid size-10 shrink-0 place-items-center rounded-full border border-border bg-surface-1/80 text-text hover:border-text/30"
    >
      <Sun className="theme-toggle-sun absolute size-[18px]" aria-hidden="true" />
      <Moon className="theme-toggle-moon absolute size-[18px]" aria-hidden="true" />
    </button>
  );
}
