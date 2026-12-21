"use client";

import { showreelSection } from "@/content/home";
import { useLenis } from "lenis/react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

export function Showreel() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <section id={showreelSection.id} className="px-5 py-24 md:px-10" aria-labelledby="showreel-title">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">{showreelSection.eyebrow}</p>
        <h2 id="showreel-title" className="mt-4 max-w-[12ch] font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.045em]">
          {showreelSection.title}
        </h2>
        <p className="mt-6 max-w-xl text-muted">{showreelSection.body}</p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative mt-10 flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-border bg-surface-1 text-left"
        >
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(109,94,248,0.28),transparent_58%)]" aria-hidden />
          <span className="relative grid h-20 w-20 place-items-center rounded-full bg-white text-black shadow-[0_0_40px_rgba(109,94,248,0.45)]">
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden>
              <path d="M8 5.5v13l11-6.5-11-6.5z" />
            </svg>
          </span>
          <span className="relative mt-6 text-sm font-medium">{showreelSection.play}</span>
          <span className="relative mt-2 text-xs uppercase tracking-[0.16em] text-muted">{showreelSection.status}</span>
        </button>
      </div>
      {open ? <ShowreelLightbox onClose={close} /> : null}
    </section>
  );
}

function ShowreelLightbox({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    closeRef.current?.focus();
    lenis?.stop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [lenis, onClose]);

  return (
    <div className="fixed inset-0 z-[65] flex items-center justify-center bg-bg/90 p-4 backdrop-blur-md">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex h-[min(80vh,720px)] w-full max-w-5xl flex-col justify-between rounded-3xl border border-border bg-surface-1 p-6 md:p-10"
      >
        <div>
          <h2 id={titleId} className="font-display text-4xl tracking-[-0.04em]">
            {showreelSection.eyebrow}
          </h2>
          <p className="mt-4 max-w-lg text-muted">{showreelSection.body}</p>
          <p className="mt-8 text-xs uppercase tracking-[0.16em] text-accent">{showreelSection.status}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled
            aria-describedby="showreel-mute-note"
            className="h-11 rounded-full border border-border px-5 text-sm text-muted"
          >
            {showreelSection.mute}
          </button>
          <p id="showreel-mute-note" className="text-sm text-muted">
            {showreelSection.muteNote}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="ml-auto h-11 rounded-full bg-accent px-5 text-sm font-medium text-white"
          >
            {showreelSection.close}
          </button>
        </div>
      </div>
    </div>
  );
}
