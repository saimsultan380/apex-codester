import type { ReactNode } from "react";
import { CommerceContact, CommerceFaq, CommerceHero, commerceArticle, commerceEyebrow, commerceHeading } from "./commerce-service-layout";

export const shopifyStoreManagement = {
  slug: "shopify-store-management",
  title: "Shopify Store Management Services | Apex Codester",
  description: "Keep your Shopify catalog, collections, and promotions ready for customers. Get scheduled releases, live checks, and a store support plan from Apex Codester.",
  image: "/services/shopify-store-management.webp",
};

const operations = [
  ["Products and collections", "Apply approved product details, images, prices and variant updates. Review collection rules, labels and navigation as the range changes."],
  ["Promotions and product drops", "Schedule storefront changes, landing pages and discounts. Verify timing, eligible products, links and the offer shown at checkout."],
  ["Storefront and app checks", "Check agreed customer journeys after changes. Record storefront errors, broken links or app conflicts and route larger fixes to the right owner."],
  ["Approvals and change history", "Assign a point of contact for each release. Record what changed, what passed, what remains open and who owns the next action."],
] as const;

const questions = [
  ["What is included in recurring store support?", "We agree on the work, capacity and response schedule in advance. Typical work includes product and collection updates, promotional changes and post-release checks."],
  ["Do you handle fulfillment or customer service?", "The store owner’s team normally handles orders and customer support. If you need help with a specific workflow, we clarify access, approval rules and the scope before taking it on."],
  ["Can you publish a product launch at a specific time?", "We agree on the launch time zone, sign-off deadline and availability before scheduling. The release checklist identifies what can be scheduled and what needs a live check."],
  ["What happens if a live change causes a problem?", "We reproduce the issue, flag the impact and use the agreed recovery steps where appropriate. We retest the affected journey and record any follow-up."],
] as const;

export function ShopifyStoreManagement({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={commerceArticle}>
      <CommerceHero breadcrumbs={breadcrumbs} title="Shopify Store Management Services for Product Launches and"
        accent="Live Store Updates" description="Keep the catalog, collections and promotions in sync while your store is trading. We schedule agreed changes, verify important customer journeys and keep a record your team can follow."
        image={shopifyStoreManagement.image} action="Request a store support plan" scopeLabel="Explore recurring support" />

      <section className="rounded-3xl border border-border bg-surface-2 p-6 md:p-10">
        <p className={commerceEyebrow}>Example release schedule</p>
        <h2 className={`mt-3 ${commerceHeading}`}>Run a product drop from sign-off to close</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Before", "Confirm images, variant data, inventory, prices and the release time zone."],
            ["At launch", "Release the collection, update navigation and check promotional links and the first order."],
            ["While live", "Review agreed low-stock thresholds and route substitutions or storefront issues for approval."],
            ["After", "End the discount, remove dated banners and record exceptions for the next release."],
          ].map(([title, body]) => (
            <li key={title} className="rounded-2xl border border-border bg-surface-1 p-5"><h3 className="font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></li>
          ))}
        </ol>
      </section>

      <section id="scope" className="scroll-mt-24 py-14 md:py-20">
        <p className={commerceEyebrow}>Recurring support</p>
        <h2 className={`mt-3 ${commerceHeading}`}>What we manage in the live store</h2>
        <dl className="mt-7 grid gap-x-10 border-t border-border md:grid-cols-2">
          {operations.map(([title, body]) => (
            <div key={title} className="border-b border-border py-5"><dt className="font-display text-xl">{title}</dt><dd className="mt-2 leading-relaxed text-muted">{body}</dd></div>
          ))}
        </dl>
        <p className="mt-6 max-w-3xl leading-relaxed text-muted"><strong className="text-text">Agree on ownership before work starts.</strong> Your team approves prices, inventory and promotions. We translate those decisions into scheduled changes and document who can approve the release.</p>
      </section>

      <CommerceFaq title="Shopify store management FAQs" questions={questions} />
      <CommerceContact title="What changes in your store each month?" description="Share your catalog size, launch calendar, selling regions and the store tasks taking the most time."
        action="Discuss recurring store support" related={{ href: "/services/ecommerce-marketing/", label: "Explore e-commerce marketing" }} />
    </article>
  );
}
