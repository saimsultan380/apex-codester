import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";
import { ServiceContact } from "./service-contact";

export const googleAdsManagement = {
  slug: "google-ads-management",
  title: "Google Ads Management & PPC Services | Apex Codester",
  description: "Improve Google Ads campaigns with search term reviews, verified conversion tracking, and landing page checks. Request a Google Ads review from Apex Codester.",
  image: "/services/google-ads-management.webp",
};

const scope = [
  ["Search and account structure", "Group campaigns by offer, geography and intent. Review keywords, actual search terms and exclusions to keep spend aligned with the customers you want."],
  ["Shopping and Performance Max", "Review product feed quality, availability and assets before launch. Agree which products to promote and review order value and sales performance where measurement supports it."],
  ["Conversion tracking", "Test lead submissions, calls or purchase events in the agreed setup. Where a CRM supports it, compare leads sent with qualified opportunities or booked sales."],
  ["Bids, budget and landing pages", "Review pacing, bids and destinations together. Prioritize changes that address the cause of weak results, whether that is traffic intent, page messaging or lead handling."],
] as const;

const questions = [
  ["Can you review an account we already have?", "Yes. We review the account structure, search terms, conversion settings and landing pages, then recommend a prioritized set of changes."],
  ["What budget should we start with?", "We look at the target market, roughly what clicks cost, which conversion signals are available and how much volume you can handle. We agree on a test budget and limits before launch."],
  ["How do you measure lead quality?", "We agree with your sales team on what qualifies a lead and compare available CRM feedback with campaign data. Where possible, we use qualified outcomes alongside form and call counts."],
  ["Do we own the Google Ads account?", "Yes. The account and billing stay with your organisation. We work through approved account access."],
] as const;

export function GoogleAdsManagement({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero breadcrumbs={breadcrumbs} title="Google Ads Management Services for"
        accent="Qualified Leads and Measurable Sales"
        description="Reach people searching for your product or service. We check which searches trigger your ads, where clicks land and whether those clicks lead to enquiries or orders your business can use."
        image={googleAdsManagement.image} action="Request a Google Ads review" scopeLabel="See what we manage" />

      <section id="scope" className="grid scroll-mt-24 gap-7 border-t border-border py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-20">
        <div><p className={seoEyebrow}>Google Ads scope</p><h2 className={`mt-3 ${seoHeading}`}>What we review and manage</h2></div>
        <dl className="divide-y divide-border border-y border-border">
          {scope.map(([title, body]) => (
            <div key={title} className="py-5"><dt className="font-display text-xl">{title}</dt><dd className="mt-2 leading-relaxed text-muted">{body}</dd></div>
          ))}
        </dl>
      </section>

      <section className="mb-14 rounded-3xl bg-surface-2 p-6 md:mb-20 md:p-10">
        <p className={seoEyebrow}>Illustrative lead comparison</p>
        <h2 className={`mt-3 ${seoHeading}`}>Compare the cost of an accepted opportunity</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            ["Campaign A", "$600 spend, 30 enquiries, 3 accepted opportunities", "$200 per accepted opportunity"],
            ["Campaign B", "$600 spend, 12 enquiries, 6 accepted opportunities", "$100 per accepted opportunity"],
          ].map(([title, inputs, result]) => (
            <div key={title} className="rounded-2xl border border-border bg-surface-1 p-5"><h3 className="font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{inputs}</p><p className="mt-3 font-medium tabular-nums">{result}</p></div>
          ))}
        </div>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted">Campaign A has a lower cost per enquiry. Campaign B produces more accepted opportunities for the same spend. Review why sales accepted or rejected each enquiry before moving budget.</p>
      </section>

      <SeoServiceFaq title="Google Ads management FAQs" questions={questions} />
      <ServiceContact title="Which searches matter to your business?" description="Share your priority products or services, selling regions and what counts as a useful lead or order."
        action="Discuss your Google Ads campaigns" related={{ href: "/services/ad-copywriting/", label: "Explore ad copywriting" }} />
    </article>
  );
}
