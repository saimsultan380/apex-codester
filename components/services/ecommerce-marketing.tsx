import type { ReactNode } from "react";
import { CommerceContact, CommerceFaq, CommerceHero, commerceArticle, commerceEyebrow, commerceHeading } from "./commerce-service-layout";

export const ecommerceMarketing = {
  slug: "ecommerce-marketing",
  title: "E-commerce Marketing for Shopify Stores | Apex Codester",
  description: "Plan e-commerce campaigns around product margins, landing pages, measurement and repeat orders. Request a Shopify growth marketing review from Apex Codester.",
  image: "/services/ecommerce-marketing.webp",
};

const channels = [
  ["Offers and acquisition", "Choose products with available stock and room for acquisition costs. Review product feeds for shopping campaigns and match paid search or social creative to the offer."],
  ["Product and campaign landing pages", "Check whether customers can see the bundle, available variants, delivery terms and the price promised by the campaign."],
  ["Email and repeat purchases", "Plan welcome, post-purchase or replenishment emails around the product and consented audience. Choose follow-ups that reflect how people actually buy again."],
  ["Measurement and planning", "Review orders, new-customer acquisition cost, repeat orders and contribution where data supports it. Compare platform reporting with store data and explain attribution differences."],
] as const;

const questions = [
  ["Which channels should we use first?", "We evaluate search demand, creative needs, margins, inventory and the data you have. The proposal identifies which channel or landing page to test first."],
  ["Do you manage ads and email as part of the engagement?", "We agree on the channels and deliverables in the proposal. Work can include campaign planning, landing pages, advertising or lifecycle email depending on the agreed scope."],
  ["How do you measure results beyond revenue?", "We agree on costs and conversion definitions first. Where the data supports it, we review customer acquisition cost, contribution and repeat purchase behavior alongside revenue."],
  ["Can we start before all tracking is set up?", "Yes. We can review the catalog and offer while checking the measurement gaps. Before using a metric to guide spend, we agree on how to collect and verify it."],
] as const;

export function EcommerceMarketing({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={commerceArticle}>
      <CommerceHero breadcrumbs={breadcrumbs} title="E-commerce Marketing Services for Better Campaigns and"
        accent="More Repeat Orders" description="Promote products you can fulfill at a sensible cost. We connect campaigns, product pages and lifecycle email to what shoppers buy and what each order contributes."
        image={ecommerceMarketing.image} action="Request an e-commerce marketing review" scopeLabel="See campaign coverage" />

      <section id="scope" className="grid scroll-mt-24 gap-7 border-t border-border py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-20">
        <div><p className={commerceEyebrow}>Campaign coverage</p><h2 className={`mt-3 ${commerceHeading}`}>Connect acquisition to the next order</h2></div>
        <dl className="divide-y divide-border border-y border-border">
          {channels.map(([title, body]) => (
            <div key={title} className="py-5"><dt className="font-display text-xl">{title}</dt><dd className="mt-2 leading-relaxed text-muted">{body}</dd></div>
          ))}
        </dl>
      </section>

      <section className="mb-14 grid gap-6 rounded-3xl bg-surface-2 p-6 md:mb-20 md:grid-cols-[0.85fr_1.15fr] md:p-10">
        <div><p className={commerceEyebrow}>Illustrative order economics</p><h2 className={`mt-3 ${commerceHeading}`}>What can the offer afford?</h2><p className="mt-4 leading-relaxed text-muted">At these costs, a further $10 discount would consume the remaining contribution. We confirm actual fees, returns and assumptions before recommending an offer.</p></div>
        <dl className="divide-y divide-border rounded-2xl border border-border bg-surface-1 px-5">
          {[
            ["Order revenue", "$100"],
            ["Product and other variable costs", "−$70"],
            ["Customer acquisition cost", "−$20"],
            ["Contribution before overhead", "$10"],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-4"><dt className="text-muted">{label}</dt><dd className="font-medium tabular-nums">{value}</dd></div>
          ))}
        </dl>
      </section>

      <CommerceFaq title="E-commerce marketing FAQs" questions={questions} />
      <CommerceContact title="Which products are you ready to promote?" description="Send your store, typical order value, available stock and current channels. We’ll look at which offer or journey should be tested first."
        action="Discuss your e-commerce campaigns" related={{ href: "/services/ads-management/", label: "Explore ads management" }} />
    </article>
  );
}
