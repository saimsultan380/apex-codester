"use client";

import { ArrowSlide } from "@/components/ui/magnetic";
import { EASE_CSS } from "@/lib/ease";
import { cx } from "@/lib/cx";
import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";

const variants = {
  primary:
    "bg-accent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] hover:bg-accent/90",
  secondary:
    "border border-border bg-surface-1/50 text-text shadow-[inset_0_1px_0_var(--highlight)] hover:border-white/20",
  header: "bg-accent text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]",
  white:
    "bg-white text-black hover:bg-neutral-100 shadow-[0_0_30px_rgba(255,255,255,0.2)]",
  glass:
    "border border-white/15 bg-white/[0.05] text-white hover:border-white/30 hover:bg-white/[0.09] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]",
} as const;

type Variant = keyof typeof variants;

function useFinePointer() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduce.matches);
    sync();
    fine.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  return enabled;
}

function shiftMagnet(el: HTMLElement, event: MouseEvent<HTMLElement>, enabled: boolean) {
  if (!enabled) return;
  const rect = el.getBoundingClientRect();
  const x = event.clientX - (rect.left + rect.width / 2);
  const y = event.clientY - (rect.top + rect.height / 2);
  el.style.transition = "none";
  el.style.transform = `translate3d(${x * 0.28}px, ${y * 0.34}px, 0)`;
}

function resetMagnet(el: HTMLElement) {
  el.style.transition = `transform 500ms ${EASE_CSS}`;
  el.style.transform = "translate3d(0, 0, 0)";
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: string;
  variant?: Variant;
  className?: string;
}) {
  const enabled = useFinePointer();

  return (
    <Link
      href={href}
      onMouseMove={(event) => shiftMagnet(event.currentTarget, event, enabled)}
      onMouseLeave={(event) => resetMagnet(event.currentTarget)}
      className={cx(
        "group inline-flex items-center gap-3 rounded-full font-medium will-change-transform",
        variant === "header" ? "h-10 px-4 text-sm" : "h-12 px-6 text-[0.95rem]",
        variants[variant],
        className,
      )}
    >
      <span>{children}</span>
      <ArrowSlide />
    </Link>
  );
}

export function ButtonAction({
  children,
  onClick,
  className,
}: {
  children: string;
  onClick: () => void;
  className?: string;
}) {
  const enabled = useFinePointer();

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseMove={(event) => shiftMagnet(event.currentTarget, event, enabled)}
      onMouseLeave={(event) => resetMagnet(event.currentTarget)}
      className={cx(
        "group inline-flex h-12 items-center gap-3 rounded-full border border-border bg-surface-1/50 px-6 text-[0.95rem] font-medium text-text shadow-[inset_0_1px_0_var(--highlight)] will-change-transform",
        className,
      )}
    >
      <span>{children}</span>
      <ArrowSlide />
    </button>
  );
}
