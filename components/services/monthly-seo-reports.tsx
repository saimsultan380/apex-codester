import { ButtonLink } from "@/components/ui/button-link";
import { ArrowUpRight, ClipboardList, MousePointer2, Search, Target } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";

export const monthlySeoReports = {
  slug: "monthly-seo-reports",
  title: "Monthly SEO Reporting Services | Apex Codester",
  description: "See how organic search contributes to traffic, leads and sales with monthly SEO reports, clear comparisons and next steps. Request a plan from Apex Codester.",
  image: "/services/monthly-seo-reports.webp",
};

const signals = [
  { icon: Search, title: "Search visibility", body: "Track Google Search Console impressions, clicks, click-through rate and average position for priority pages and queries. Separate brand and discovery searches where query data supports it." },
  { icon: MousePointer2, title: "Organic landing pages", body: "Review which pages bring in organic sessions and which groups gained or lost visits. Compare like-for-like dates and annotate seasonal shifts or major releases." },
  { icon: Target, title: "Enquiries and sales", body: "Use agreed GA4 key events to report actions such as quote requests or purchases. Compare with qualified leads or booked sales when your tracking can link them." },
  { icon: ClipboardList, title: "Actions and owners", body: "Review what shipped, what stayed blocked and what needs another check. Assign the next actions with an owner and a measure of progress." },
];

const example = [
  ["Google Search clicks", "1,200", "1,440", "+20%"],
  ["Organic quote requests", "18", "18", "No change"],
] as const;

const questions = [
  ["What is included in a monthly SEO report?", "You receive a performance summary, comparisons for agreed metrics and page groups, commentary on important changes and an action list for the next reporting period."],
  ["What access do you need?", "We usually request read access to Google Search Console and GA4. For qualified leads, sales or bookings, we agree on any additional data needed and check how it is attributed before using it."],
  ["Why don’t Search Console clicks match GA4 sessions?", "Search Console measures clicks from Google search results. GA4 records sessions on the site under its own collection and attribution rules. Consent, geography and other search engines can also affect comparisons."],
  ["Can you report on different locations or service lines?", "Yes. We can segment by landing pages, markets or location groups where the data supports a meaningful split. The report flags small samples and tracking gaps."],
  ["Can we get reports if another team manages our SEO?", "Yes. Access to the agreed data and a record of recent releases help us interpret results and hand recommendations back to the right people."],
] as const;

export function MonthlySeoReports({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero
        breadcrumbs={breadcrumbs}
        title="Monthly SEO Reports That Connect Search Performance to"
        accent="Your Next Business Decision"
        description="See which pages gained visibility, which visits led to action and what your team should do next. We explain meaningful changes and give each recommendation an owner."
        image={monthlySeoReports.image}
        action="Request an SEO reporting plan"
        scopeLabel="See what we measure"
      />

      <section className="grid gap-7 rounded-3xl border border-border bg-surface-2 p-6 md:grid-cols-[0.88fr_1.12fr] md:gap-12 md:p-10">
        <div>
          <p className={seoEyebrow}>Illustrative monthly report</p>
          <h2 className={`mt-3 ${seoHeading}`}>Search clicks rise. Quote requests hold steady.</h2>
          <p className="mt-4 leading-relaxed text-muted">Check which pages and queries drove the increase. If most new clicks went to a DIY guide, check whether readers can reach the professional installation page and track qualified enquiries separately.</p>
        </div>
        <div className="self-center rounded-2xl border border-border bg-surface-1 px-4 sm:px-6">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Illustrative month-to-month organic search metrics</caption>
            <thead className="border-b border-border"><tr>
              <th scope="col" className="py-4 pr-2 font-medium">Metric</th>
              <th scope="col" className="py-4 pr-2 font-medium">Prior</th>
              <th scope="col" className="py-4 pr-2 font-medium">Current</th>
              <th scope="col" className="py-4 font-medium">Change</th>
            </tr></thead>
            <tbody className="divide-y divide-border">
              {example.map(([metric, prior, current, change]) => (
                <tr key={metric}>
                  <th scope="row" className="py-4 pr-2 font-medium">{metric}</th>
                  <td className="py-4 pr-2 tabular-nums">{prior}</td>
                  <td className="py-4 pr-2 tabular-nums">{current}</td>
                  <td className="py-4 text-accent-data">{change}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="scope" className="scroll-mt-24 py-14 md:py-20">
        <p className={seoEyebrow}>Reporting coverage</p>
        <h2 className={`mt-3 ${seoHeading}`}>What we measure each month</h2>
        <div className="mt-7 grid gap-x-9 border-t border-border md:grid-cols-2">
          {signals.map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex items-start gap-4 border-b border-border py-5">
              <Icon aria-hidden className="mt-1 size-5 shrink-0 text-accent-data" />
              <div><h3 className="font-display text-xl tracking-tight">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14 border-y border-border py-8 md:mb-20 md:py-12">
        <h2 className={seoHeading}>How we close the reporting loop</h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            ["Agree on the baseline", "Choose outcomes, markets and comparison periods. Check which events fire and where tracking is incomplete."],
            ["Explain the movement", "Review query and page groups, seasonal effects and releases before drawing conclusions about the change."],
            ["Decide what happens next", "Review last month’s actions and agree which changes to make, who owns them and what to measure after release."],
          ].map(([title, body]) => (
            <li key={title}><h3 className="font-display text-xl tracking-tight">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl leading-relaxed text-muted"><strong className="text-text">Why work with Apex Codester?</strong> We connect the report to specific page edits and technical releases. When the evidence is incomplete, we show what would confirm the finding and identify what to track next.</p>
      </section>

      <SeoServiceFaq title="Monthly SEO reporting FAQs" questions={questions} />
      <section className="border-t border-border pt-8">
        <h2 className={seoHeading}>What should your next SEO report answer?</h2>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">Tell us which services, markets or sales outcomes you need to understand and what you currently track.</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <ButtonLink href="/contact/" variant="contrast">Discuss your reporting goals</ButtonLink>
          <Link href="/services/seo-audit-strategy/" className="inline-flex items-center gap-2 font-medium text-accent hover:underline">Explore SEO audit and strategy <ArrowUpRight aria-hidden className="size-4" /></Link>
        </div>
      </section>
    </article>
  );
}
