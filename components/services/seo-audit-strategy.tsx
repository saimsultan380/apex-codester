import { ButtonLink } from "@/components/ui/button-link";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";

export const seoAuditStrategy = {
  slug: "seo-audit-strategy",
  title: "SEO Audit & Strategy Services | Apex Codester",
  description: "Find what limits organic search growth with a site audit, competitor review, and a roadmap that prioritizes fixes. Request your SEO audit from Apex Codester.",
  image: "/services/seo-audit-strategy.webp",
};

const coverage = [
  ["Technical access and performance", "Review how priority templates are discovered, rendered and indexed. Check redirects, canonical tags, sitemaps and performance signals for patterns worth investigating."],
  ["Content and search intent", "Compare important landing pages with the queries and decisions they serve. Flag weak positioning, overlapping pages, missing answers and internal link gaps."],
  ["Competitor and market opportunities", "Review the sites and page types competing in search. Identify topics your business can cover with useful evidence and a clear offer."],
  ["Measurement and business goals", "Review organic entry pages and agreed conversion events. Document seasonality, tracking gaps and other limits before making recommendations."],
] as const;

const roadmap = [
  ["First", "Remove confirmed obstacles", "Prioritize issues affecting valuable URLs. Each recommendation includes evidence, an owner and a check that proves the change shipped."],
  ["Next", "Improve pages with demand", "Update the content and internal links for relevant pages that already have visibility. Define what you’ll compare after publication."],
  ["Then", "Plan new content and expansion", "Turn meaningful gaps into briefs. Order them by relevance to the business, likely reach, effort and available expertise."],
] as const;

const questions = [
  ["What comes with an SEO audit and strategy?", "You receive a summary for decision-makers, findings with representative URLs and a prioritized action plan with owners and verification criteria. The scope identifies the markets and sections we’ll review."],
  ["How is this different from a technical SEO audit?", "A technical audit focuses on crawlability, indexing, rendering and site performance. This service also looks at search intent, competitors, measurement and which content or technical work to prioritize together."],
  ["What access does the audit need?", "A public crawl can start the review. Read-only access to Google Search Console and analytics helps confirm patterns. Release notes or access to staging can help when we’re investigating a recent change."],
  ["Can you audit a new or redesigned site?", "Yes. For a new site, we assess launch readiness and establish what to measure. For a redesign, we compare key URLs and available performance data before and after launch."],
  ["Do you implement the recommendations?", "The audit delivers the plan and verification criteria. Your team can implement it, or we can scope individual content and development changes after agreeing on priorities."],
] as const;

export function SeoAuditStrategy({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero
        breadcrumbs={breadcrumbs}
        title="SEO Audit and Strategy Services for a Prioritized"
        accent="Organic Search Growth Plan"
        description="Find out what is holding your site back and what to do first. We connect search data, technical findings and competitor evidence to a roadmap your team can execute."
        image={seoAuditStrategy.image}
        action="Request an SEO audit"
        scopeLabel="See what we review"
      />

      <section className="rounded-3xl border border-border bg-surface-2 p-6 md:p-10">
        <p className={seoEyebrow}>Audit deliverable</p>
        <h2 className={`mt-3 ${seoHeading}`}>A roadmap your team can work through</h2>
        <ol className="mt-6 divide-y divide-border rounded-2xl border border-border bg-surface-1 px-5 md:px-7">
          {roadmap.map(([stage, title, body]) => (
            <li key={stage} className="grid gap-2 py-5 md:grid-cols-[5rem_1fr_1.4fr] md:gap-5">
              <span className="text-sm font-medium text-accent-data">{stage}</span>
              <h3 className="font-display text-xl tracking-tight">{title}</h3>
              <p className="leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="scope" className="scroll-mt-24 py-14 md:py-20">
        <p className={seoEyebrow}>What we investigate</p>
        <h2 className={`mt-3 ${seoHeading}`}>Four areas that shape the strategy</h2>
        <dl className="mt-7 grid gap-4 md:grid-cols-2">
          {coverage.map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-border bg-surface-1 p-6">
              <dt className="font-display text-xl tracking-tight">{title}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mb-14 grid gap-6 border-y border-border py-8 md:mb-20 md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:py-12">
        <div><p className={seoEyebrow}>Illustrative diagnosis</p><h2 className={`mt-3 ${seoHeading}`}>Product traffic drops after a theme release</h2></div>
        <div className="space-y-4 leading-relaxed text-muted">
          <p>Search traffic falls on product pages while the blog holds steady. We check whether analytics changed, then compare the affected product templates with a healthy group. If crawler access or rendered links changed, we trace that issue to the release and define a test for the fix.</p>
          <p><strong className="text-text">Why work with Apex Codester?</strong> We show which findings we confirmed, what still needs evidence and how to verify the first round of fixes. That gives your leads, developers and editors a shared starting point.</p>
          <Link href="/services/technical-seo/" className="inline-flex items-center gap-2 font-medium text-accent hover:underline">See what a technical SEO audit checks <ArrowUpRight aria-hidden className="size-4" /></Link>
        </div>
      </section>

      <SeoServiceFaq title="SEO audit and strategy FAQs" questions={questions} />
      <section className="border-t border-border pt-8">
        <h2 className={seoHeading}>What do you need an audit to answer?</h2>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">Share your site, priority services and anything that changed recently. We’ll identify where the investigation should start.</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <ButtonLink href="/contact/" variant="contrast">Discuss your SEO priorities</ButtonLink>
          <Link href="/services/monthly-seo-reports/" className="inline-flex items-center gap-2 font-medium text-accent hover:underline">Explore monthly SEO reports <ArrowUpRight aria-hidden className="size-4" /></Link>
        </div>
      </section>
    </article>
  );
}
