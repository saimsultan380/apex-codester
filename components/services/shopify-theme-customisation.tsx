import type { ReactNode } from "react";
import { CommerceContact, CommerceFaq, CommerceHero, commerceArticle, commerceEyebrow, commerceHeading } from "./commerce-service-layout";

export const shopifyThemeCustomisation = {
  slug: "shopify-theme-customisation",
  title: "Shopify Theme Customisation Services | Apex Codester",
  description: "Improve your Shopify storefront with Liquid sections, editable product templates, and mobile checks. Request a Shopify theme review from Apex Codester today.",
  image: "/services/shopify-theme-customisation.webp",
};

const coverage = [
  ["Custom Liquid sections and blocks", "Build reusable sections for campaign banners, product comparisons or proof. Give store editors control over the content they change regularly."],
  ["Product, collection and cart templates", "Improve variant selection, filters, product details and delivery information. Check the path from collection to cart on mobile."],
  ["Metafields and dynamic content", "Connect product-specific details such as materials or dimensions to the appropriate source fields so the same data can be reused across templates."],
  ["Theme performance and app compatibility", "Review the scripts and embeds affected by the changes. Test keyboard access, responsive layouts and common empty or sold-out states in preview."],
] as const;

const questions = [
  ["Can you customise the theme we already use?", "We review the version, code and app dependencies first. If the theme supports the required changes, we scope the work around it and test on a draft copy."],
  ["Will our team be able to edit the new sections?", "We agree which settings should appear in the editor. Handoff notes show where to update sections, product fields and content managed by an app."],
  ["Can you add custom checkout features?", "Checkout capabilities depend on your Shopify plan and extension options. We review the requirement separately and confirm what belongs in the storefront theme or checkout."],
  ["How do you publish theme changes?", "We preview and test a duplicate theme, agree on the release window and keep the previous theme available for recovery. We recheck the affected journeys after publishing."],
] as const;

export function ShopifyThemeCustomisation({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={commerceArticle}>
      <CommerceHero breadcrumbs={breadcrumbs} title="Shopify Theme Customisation Services for Clearer"
        accent="Storefront Buying Journeys" description="Make your storefront easier to shop and easier to manage. We build editable sections, improve product and collection templates, and test the changes on a preview before they go live."
        image={shopifyThemeCustomisation.image} action="Request a Shopify theme review" scopeLabel="Explore theme improvements" />

      <section className="grid gap-6 rounded-3xl bg-surface-2 p-6 md:grid-cols-[0.85fr_1.15fr] md:p-10">
        <div><p className={commerceEyebrow}>Example section brief</p><h2 className={`mt-3 ${commerceHeading}`}>Compare two products on one page</h2></div>
        <div className="space-y-4 rounded-2xl border border-border bg-surface-1 p-5 leading-relaxed text-muted">
          <p>The store editor selects a related product. The section pulls verified specifications into comparable rows and omits fields that are empty for both items.</p>
          <p>On a phone, each label stays next to the corresponding values. We test missing data, long titles, keyboard navigation and out-of-stock variants in the preview.</p>
        </div>
      </section>

      <section id="scope" className="grid scroll-mt-24 gap-7 py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-20">
        <div><p className={commerceEyebrow}>Theme development</p><h2 className={`mt-3 ${commerceHeading}`}>What we customise</h2></div>
        <dl className="divide-y divide-border border-y border-border">
          {coverage.map(([title, body]) => (
            <div key={title} className="py-5"><dt className="font-display text-xl">{title}</dt><dd className="mt-2 leading-relaxed text-muted">{body}</dd></div>
          ))}
        </dl>
      </section>

      <section className="mb-14 border-y border-border py-8 md:mb-20 md:py-12">
        <h2 className={commerceHeading}>From preview to release</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted">We record the current theme and prepare a draft for review. Your team tries the settings and priority shopping journeys in preview. After approval, we schedule publication, verify the released changes and hand over notes for future edits.</p>
      </section>

      <CommerceFaq title="Shopify theme customisation FAQs" questions={questions} />
      <CommerceContact title="Which part of your storefront needs work?" description="Share the theme name, a few affected pages and what you want the shopper or store editor to be able to do."
        action="Discuss your Shopify theme" related={{ href: "/services/shopify-store-management/", label: "Explore Shopify store management" }} />
    </article>
  );
}
