import { hero } from "@/content/site";

export function SplitLines() {
  return (
    <h1 className="font-display text-[clamp(1.95rem,5.1vw,5.2rem)] leading-[0.98] tracking-[-0.04em] text-text">
      <span className="block max-w-[16ch] overflow-hidden pb-[0.08em]">
        <span data-line className="block font-semibold">
          {hero.title}
        </span>
      </span>
      <span className="mt-[0.04em] block overflow-hidden pb-[0.28em]">
        <span
          data-line
          className="inline-block whitespace-nowrap font-serif text-[1em] font-normal italic leading-[1.08] tracking-[-0.01em] text-brand-gradient"
        >
          {hero.accent}
        </span>
      </span>
    </h1>
  );
}
