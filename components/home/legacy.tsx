import { legacy } from "@/content/home";

const STAT_ACCENTS = [
  "from-accent/70 via-accent/20 to-transparent",
  "from-accent-data/70 via-accent-data/20 to-transparent",
  "from-white/50 via-white/15 to-transparent",
] as const;

export function Legacy() {
  return (
    <section className="px-5 py-24 md:px-10 md:py-28" aria-labelledby="legacy-title">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        {/* Left Column: Editorial Intro & Realistic Metric Cards */}
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-accent-data">
            {legacy.eyebrow}
          </p>
          <h2
            id="legacy-title"
            className="mt-3 max-w-[14ch] font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.96] tracking-[-0.045em] text-text"
          >
            The studio, in{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              numbers and years.
            </span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
            {legacy.intro}
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {legacy.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-2xl border border-border bg-surface-1/90 p-5 shadow-[inset_0_1px_0_var(--highlight)] transition-colors duration-200 hover:border-white/25 hover:bg-surface-1"
              >
                <span
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${STAT_ACCENTS[idx % STAT_ACCENTS.length]}`}
                />
                <dt className="text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                  {stat.label}
                </dt>
                <dd className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-text">
                  {stat.value}
                </dd>
                <p className="mt-2 text-xs text-muted">{stat.note}</p>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Column: Vertical Studio Timeline */}
        <ol className="relative overflow-hidden rounded-3xl border border-border bg-surface-1/90 p-6 shadow-[inset_0_1px_0_var(--highlight)] md:p-9">
          {legacy.timeline.map((item, index) => {
            const isCurrent = index === legacy.timeline.length - 1;
            return (
              <li key={item.when} className="relative pb-8 pl-9 last:pb-0">
                {!isCurrent ? (
                  <span
                    className="absolute top-3 bottom-0 left-[6px] w-px bg-gradient-to-b from-accent/60 via-border to-border"
                    aria-hidden
                  />
                ) : null}

                <span
                  aria-hidden
                  className={`absolute top-1.5 left-0 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                    isCurrent
                      ? "border-accent-data/60 bg-accent-data/20"
                      : "border-accent/60 bg-accent/20"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isCurrent ? "bg-accent-data animate-pulse" : "bg-accent"
                    }`}
                  />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-text">
                    <span className="text-muted">0{index + 1}</span>
                    <span className="mx-2 text-border">/</span>
                    <span className={isCurrent ? "text-accent-data" : "text-accent"}>
                      {item.when}
                    </span>
                  </p>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] text-muted">
                    {item.status}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-text/90 md:text-base">
                  {item.label}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
