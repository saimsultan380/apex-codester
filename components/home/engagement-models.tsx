import { engagementModels } from "@/content/home";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

export function EngagementModels() {
  return (
    <section
      id="engagement"
      className="border-t border-border px-5 py-24 md:px-10 md:py-28"
      aria-labelledby="engagement-title"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-data">
              {engagementModels.eyebrow}
            </p>
            <h2
              id="engagement-title"
              className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.96] tracking-[-0.045em] text-text"
            >
              Built around{" "}
              <span className="font-serif font-normal italic text-brand-gradient">
                how you ship.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted md:text-base">
            {engagementModels.body}
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {engagementModels.models.map((model, idx) => (
            <article
              key={model.num}
              className={`group flex flex-col justify-between rounded-3xl border p-7 shadow-[inset_0_1px_0_var(--highlight)] transition-colors duration-200 md:p-8 ${
                idx === 1
                  ? "border-accent/40 bg-surface-2/80"
                  : "border-border bg-surface-1/90 hover:border-white/25"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.18em] text-muted">
                    {model.num}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 text-[0.68rem] uppercase tracking-[0.14em] ${
                      idx === 1
                        ? "border-accent/40 bg-accent/15 text-[#b8afff]"
                        : "border-white/10 bg-white/[0.03] text-muted"
                    }`}
                  >
                    {model.tag}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.03em] text-text md:text-3xl">
                  {model.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {model.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                  {model.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-sm text-text/90"
                    >
                      <Check className="h-4 w-4 shrink-0 text-accent-data" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${
                    idx === 1
                      ? "bg-white text-black hover:bg-neutral-200"
                      : "border border-border bg-white/[0.03] text-text hover:border-white/30 hover:bg-white/[0.08]"
                  }`}
                >
                  <span>{model.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
