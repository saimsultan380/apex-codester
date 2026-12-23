import { hero } from "@/content/site";

export function SplitLines() {
  return (
    <h1 className="font-display text-[clamp(2.5rem,5.1vw,5.2rem)] leading-[0.96] tracking-[-0.04em] text-text">
      <span className="block max-w-[16ch] overflow-hidden pb-[0.06em]">
        <span data-line className="block font-semibold">
          {hero.title}
        </span>
      </span>
      <span className="mt-[0.06em] block overflow-hidden pb-[0.14em]">
        <span
          data-line
          className="block font-serif text-[0.7em] font-normal italic leading-[1] tracking-[-0.01em] text-brand-gradient"
        >
          {hero.accent}
        </span>
      </span>
    </h1>
  );
}
