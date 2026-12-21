"use client";

import { ButtonLink } from "@/components/ui/button-link";
import { hero } from "@/content/site";
import { useLenis } from "lenis/react";

export function HeroActions() {
  return (
    <div className="mt-5 flex flex-col gap-3.5 sm:mt-6">
      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-3.5">
        <ButtonLink href={hero.primaryCta.href} variant="white">
          {hero.primaryCta.label}
        </ButtonLink>
        <ButtonLink href="/#work" variant="glass">
          {hero.secondaryCta.label}
        </ButtonLink>
      </div>

      {/* Social Proof / Trust Endorsement */}
      <div className="flex flex-wrap items-center gap-3.5 pt-1">
        <div className="flex -space-x-2">
          {[
            { src: "/avatars/founder-1.jpg", alt: "Founder portrait" },
            { src: "/avatars/founder-2.jpg", alt: "Product leader portrait" },
            { src: "/avatars/founder-3.jpg", alt: "Tech executive portrait" },
            { src: "/avatars/founder-4.jpg", alt: "Startup founder portrait" },
          ].map((avatar) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={avatar.src}
              src={avatar.src}
              alt={avatar.alt}
              className="h-8 w-8 rounded-full border-2 border-[#07080b] object-cover shadow-md"
              loading="eager"
            />
          ))}
        </div>

        <div className="text-xs">
          <div className="flex items-center gap-1.5">
            <div className="flex text-[0.72rem] text-amber-400">
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </div>
            <span className="font-mono text-[0.7rem] font-semibold text-white">5.0</span>
          </div>
          <p className="mt-0.5 text-[0.7rem] text-white/60">
            Trusted by founders and product leaders worldwide
          </p>
        </div>
      </div>
    </div>
  );
}

export function ScrollHint() {
  const lenis = useLenis();

  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        lenis?.scrollTo("#clients", { duration: reduce ? 0 : 0.9 });
      }}
      className="group inline-flex items-center gap-2.5 text-[0.7rem] uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
    >
      <span className="flex h-6 w-4 items-start justify-center rounded-full border border-white/20 p-0.5 transition-colors group-hover:border-white/50">
        <span className="h-1.5 w-1 rounded-full bg-accent animate-bounce" />
      </span>
      <span>{hero.scroll}</span>
    </button>
  );
}
