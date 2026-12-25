import { ButtonLink } from "@/components/ui/button-link";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";

export const keywordResearch = {
  slug: "keyword-research",
  title: "SEO Keyword Research & Page Mapping | Apex Codester",
  description: "Find the searches your customers use and map them to the matching pages. Get keyword clusters, competitor insights and content priorities from Apex Codester.",
  image: "/services/keyword-research.webp",
};

const sample = [
  { query: "How to run payroll for a small business", intent: "Learn the basics and prepare the required records.", page: "Write a practical guide with a preparation checklist." },
  { query: "Small business payroll software pricing", intent: "Compare costs before contacting a provider.", page: "Update the pricing page with examples by team size." },
  { query: "Switch payroll providers mid-year", intent: "Check whether existing records can move safely.", page: "Build a migration page with requirements and a consultation link." },
];

const process = [
  ["Collect customer language", "Use product details, sales questions and available Search Console data. Review competitor pages and account for location, terminology and seasonality where they matter."],
  ["Group by search intent", "Compare live search results to see which formats and offers match each query. Group related phrases and flag when existing pages compete for the same intent."],
  ["Map topics and prioritize work", "Give each cluster a target URL. Recommend an update, a new page or consolidation. Set the order by business fit, demand, existing visibility and effort."],
] as const;

const deliverables = [
  ["Keyword and intent clusters", "Primary topics and related queries with demand estimates and notes on what searchers expect."],
  ["Competitor and content gaps", "Relevant competing pages, useful formats we observed and questions your site could answer better."],
  ["URL-level page map", "Existing or proposed destinations for priority clusters, plus a recommendation to update, create or consolidate."],
  ["Publishing priorities", "An ordered list of page changes and content briefs with the evidence your team needs to start writing."],
] as const;

const questions = [
  ["What is in the keyword map?", "Each priority cluster includes a topic, related searches, intent, a recommended page type, a target URL and a reason for its priority. Available demand estimates come with context."],
  ["Can you do keyword research for a new website?", "Yes. We use your offer, customer questions and current search results to build the first map. Once the site has search history, you can use Search Console data to check those assumptions."],
  ["How do you decide if two keywords belong on one page?", "We compare the search results and the decision a visitor needs to make. If both searches call for the same answer, one useful page can cover them. Distinct tasks often need different destinations."],
  ["Do you prioritize keywords by search volume?", "We consider demand alongside business fit, search intent, competition, current visibility and the effort to publish. A more specific query can come first when it brings buyers closer to a decision."],
  ["Do you write the pages as part of the research?", "The research engagement delivers the map and agreed briefs. Writing and publishing are scoped separately based on the pages you want to produce or improve."],
  ["Can you research separate countries or cities?", "Yes. We agree on the locations and languages in scope, check search results in those markets and flag where the page strategy should differ."],
] as const;

export function KeywordResearch({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero
        breadcrumbs={breadcrumbs}
        title="SEO Keyword Research Services That Turn Search Demand Into"
        accent="a Clear Content Plan"
        description="Find out what your customers search for, which pages should answer them and what to publish first. Get an intent-led keyword map your writers, developers and marketing team can use."
        image={keywordResearch.image}
        action="Request a keyword research plan"
        scopeLabel="See the deliverables"
      />

      <section className="rounded-3xl border border-border bg-surface-2 p-6 md:p-10" aria-labelledby="keyword-map-title">
        <p className={seoEyebrow}>Illustrative keyword map</p>
        <h2 id="keyword-map-title" className={`mt-3 ${seoHeading}`}>Three searches, three page decisions</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">A payroll provider might see similar language across guides, pricing searches and migration questions. Each search calls for a different next step.</p>
        <div className="mt-7 grid gap-3 md:grid-cols-3">
          {sample.map(({ query, intent, page }) => (
            <div key={query} className="rounded-2xl border border-border bg-surface-1 p-5">
              <h3 className="font-display text-xl tracking-tight">{query}</h3>
              <dl className="mt-4 space-y-4 text-sm leading-relaxed">
                <div><dt className="font-medium">Search intent</dt><dd className="mt-1 text-muted">{intent}</dd></div>
                <div><dt className="font-medium">Page recommendation</dt><dd className="mt-1 text-muted">{page}</dd></div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section id="scope" className="scroll-mt-24 py-14 md:py-20">
        <p className={seoEyebrow}>Research deliverables</p>
        <h2 className={`mt-3 ${seoHeading}`}>What your team gets</h2>
        <div className="mt-7 grid gap-x-10 border-t border-border md:grid-cols-2">
          {deliverables.map(([title, body]) => (
            <div key={title} className="border-b border-border py-6">
              <h3 className="flex items-start gap-3 font-display text-xl tracking-tight"><Check aria-hidden className="mt-1 size-5 shrink-0 text-accent-data" />{title}</h3>
              <p className="mt-2 max-w-lg leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14 grid gap-7 border-y border-border py-9 md:mb-20 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-14">
        <div>
          <p className={seoEyebrow}>The research process</p>
          <h2 className={`mt-3 ${seoHeading}`}>How we decide what to publish first</h2>
        </div>
        <ol className="space-y-5">
          {process.map(([title, body], index) => (
            <li key={title} className="grid grid-cols-[auto_1fr] gap-4">
              <span aria-hidden className="mt-1 text-sm font-medium text-accent-data">0{index + 1}</span>
              <div><h3 className="font-display text-xl tracking-tight">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-14 grid gap-6 rounded-3xl bg-surface-2 p-6 md:mb-20 md:grid-cols-2 md:p-10">
        <h2 className={seoHeading}>Why work with Apex Codester?</h2>
        <div className="space-y-4 leading-relaxed text-muted">
          <p><strong className="text-text">Business fit before volume.</strong> We start with the offers you can sell and support, then weigh search demand against buyer intent and effort.</p>
          <p><strong className="text-text">A map your team can implement.</strong> Each recommendation connects a topic to a URL and explains the proposed change, so writers and developers can act on it.</p>
        </div>
      </section>

      <SeoServiceFaq title="Keyword research FAQs" questions={questions} />

      <section className="border-t border-border pt-8">
        <h2 className={seoHeading}>Which topics deserve a page?</h2>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">Share your main offers, customer questions and the markets you want to reach.</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <ButtonLink href="/contact/" variant="contrast">Discuss your content priorities</ButtonLink>
          <Link href="/services/on-page-seo/" className="inline-flex items-center gap-2 font-medium text-accent hover:underline">Explore on-page SEO <ArrowUpRight aria-hidden className="size-4" /></Link>
        </div>
      </section>
    </article>
  );
}
