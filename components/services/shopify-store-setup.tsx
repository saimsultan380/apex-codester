import type { ReactNode } from "react";
import { CommerceContact, CommerceFaq, CommerceHero, commerceArticle, commerceEyebrow, commerceHeading } from "./commerce-service-layout";

export const shopifyStoreSetup = {
  slug: "shopify-store-setup",
  title: "Shopify Store Setup & Launch Services | Apex Codester",
  description: "Launch your Shopify store with products, shipping, payments, and test orders set up around your operations. Request a Shopify launch plan from Apex Codester.",
  image: "/services/shopify-store-setup.webp",
};

const checklist = [
  ["Catalog and navigation", "Import the agreed products, variants, images and SKUs. Build collections and menus around how customers shop."],
  ["Shipping, payments and tax settings", "Configure approved shipping rules, markets and payment options. Apply tax settings you confirm with your adviser and flag provider approvals that are still pending."],
  ["Storefront and launch settings", "Set up the agreed theme, core pages, domain and customer notifications. Review app needs and prepare URL redirects if the launch includes a migration."],
  ["Handoff and access", "Walk your team through product updates, fulfillment and refunds. Document the launch settings, permissions and any outstanding tasks."],
] as const;

const questions = [
  ["What do you need to start?", "Share a product sample, brand materials, selling regions, shipping rules and your preferred payment provider. We agree on catalog size and responsibilities before setup."],
  ["Who activates the payment account?", "The store owner completes identity checks, banking details and provider approvals. We configure the approved options and verify checkout behavior using the available test method."],
  ["Can you move products from WooCommerce or another store?", "Yes, when included in scope. We check data quality and supported fields before import, then verify key products, variants, inventory and agreed redirects."],
  ["How do you decide the store is ready to launch?", "We agree on test scenarios, resolve launch-blocking issues and review ownership, billing and payment approvals with you. The owner approves the release date."],
] as const;

export function ShopifyStoreSetup({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={commerceArticle}>
      <CommerceHero breadcrumbs={breadcrumbs} title="Shopify Store Setup Services for a Tested Launch and"
        accent="a Clean Store Handoff" description="Open a Shopify store with the right products, delivery options and a checkout your team has tested. We set up the agreed catalog and configuration, then walk your staff through what happens after an order."
        image={shopifyStoreSetup.image} action="Request a Shopify launch plan" scopeLabel="Review the setup checklist" />

      <section id="scope" className="scroll-mt-24 border-t border-border py-14 md:py-20">
        <p className={commerceEyebrow}>Launch checklist</p>
        <h2 className={`mt-3 ${commerceHeading}`}>What we set up before opening day</h2>
        <ol className="mt-7 grid gap-4 md:grid-cols-2">
          {checklist.map(([title, body], index) => (
            <li key={title} className="rounded-2xl border border-border bg-surface-1 p-6">
              <span aria-hidden className="text-sm font-medium text-accent-data">0{index + 1}</span><h3 className="mt-2 font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-14 rounded-3xl bg-surface-2 p-6 md:mb-20 md:p-10">
        <p className={commerceEyebrow}>Example launch tests</p>
        <h2 className={`mt-3 ${commerceHeading}`}>Place the orders you expect to receive</h2>
        <dl className="mt-6 divide-y divide-border rounded-2xl border border-border bg-surface-1 px-5">
          {[
            ["Last item in stock", "Choose the final available size and complete a test order. Verify the correct variant and inventory location."],
            ["Special shipping destination", "Use an address covered by a distinct rate. Check that the option and cost match the approved delivery rules."],
            ["Partial return", "Walk through returning one item from an order. Confirm the refund amount, inventory change and customer notification."],
          ].map(([title, body]) => (
            <div key={title} className="grid gap-2 py-5 sm:grid-cols-[0.8fr_1.2fr] sm:gap-5"><dt className="font-display text-xl">{title}</dt><dd className="leading-relaxed text-muted">{body}</dd></div>
          ))}
        </dl>
      </section>

      <CommerceFaq title="Shopify store setup FAQs" questions={questions} />
      <CommerceContact title="What needs to be ready on launch day?" description="Send your product list, delivery regions and target launch date. We’ll identify the setup and tests the first release needs."
        action="Discuss your store setup" related={{ href: "/services/shopify-theme-customisation/", label: "Explore Shopify theme customisation" }} />
    </article>
  );
}
