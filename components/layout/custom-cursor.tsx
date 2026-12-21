"use client";

import { cx } from "@/lib/cx";
import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "link" | "view";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);
  const modeRef = useRef<CursorMode>("default");
  const visibleRef = useRef(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      const on = fine.matches;
      setEnabled(on);
      document.documentElement.classList.toggle("has-custom-cursor", on);
    };
    sync();
    fine.addEventListener("change", sync);

    const onMove = (event: MouseEvent) => {
      document.documentElement.style.setProperty("--cx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cy", `${event.clientY}px`);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      const target = event.target instanceof Element ? event.target : null;
      const next: CursorMode = target?.closest("[data-cursor='view']")
        ? "view"
        : target?.closest("a, button")
          ? "link"
          : "default";
      if (modeRef.current !== next) {
        modeRef.current = next;
        setMode(next);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      fine.removeEventListener("change", sync);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className={cx(
        "pointer-events-none fixed top-0 left-0 z-[80] transition-opacity duration-300",
        visible ? "opacity-100" : "opacity-0",
      )}
      style={{ transform: "translate3d(var(--cx), var(--cy), 0)" }}
    >
      <span className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-text" />
      <span
        className={cx(
          "absolute flex h-8 w-8 items-center justify-center rounded-full border border-text/70 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
          mode === "view" && "bg-bg/40",
        )}
        style={{
          transform: `translate3d(-50%, -50%, 0) scale(${mode === "view" ? 2 : mode === "link" ? 1.75 : 1})`,
        }}
      >
        {mode === "view" ? (
          <span className="text-[10px] uppercase tracking-[0.16em]">View</span>
        ) : null}
      </span>
    </div>
  );
}
