import Image from "next/image";
import type { ReactNode } from "react";

export function OverviewHero({ eyebrow, title, accent, description, image, children }: {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  image: string;
  children: ReactNode;
}) {
  return (
    <header className="grid items-center gap-10 pb-14 pt-28 md:pt-36 lg:grid-cols-[1.16fr_1fr] lg:gap-16 lg:pb-20">
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-data">{eyebrow}</p>
        <h1 className="mt-4 max-w-[18ch] text-balance font-display text-[clamp(2.6rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.055em]">
          {title}{" "}
          <span className="block font-serif font-normal italic leading-[1.06] tracking-[-0.015em] text-brand-gradient">{accent}</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>
      </div>
      <Image
        src={image}
        alt=""
        width={1000}
        height={1000}
        sizes="(max-width: 539px) 88vw, 460px"
        loading="eager"
        className="mx-auto h-auto w-[92%] max-w-[460px] rounded-3xl border border-border shadow-xl shadow-black/10"
      />
    </header>
  );
}
