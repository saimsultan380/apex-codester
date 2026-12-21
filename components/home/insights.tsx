import { insightsSection } from "@/content/home";
import Link from "next/link";

export function Insights() {
  return (
    <section className="px-5 py-24 md:px-10" aria-labelledby="insights-title">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">{insightsSection.eyebrow}</p>
        <h2 id="insights-title" className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.045em]">
          {insightsSection.title}
        </h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {insightsSection.articles.map((article) => (
            <article key={article.slug} className="flex flex-col justify-between rounded-3xl border border-border bg-surface-1 p-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-muted">{article.date}</p>
                <h3 className="mt-4 font-display text-2xl tracking-[-0.04em]">
                  <Link href={`/insights/${article.slug}`} className="hover:text-accent">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-4 text-muted">{article.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
