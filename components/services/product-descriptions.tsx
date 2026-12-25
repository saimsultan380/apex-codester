import type { ReactNode } from "react";
import { WritingContact, WritingFaq, WritingHero, writingArticle, writingEyebrow, writingHeading } from "./writing-service-layout";

export const productDescriptions = {
  slug: "product-descriptions",
  title: "Ecommerce Product Description Writing | Apex Codester",
  description: "Give shoppers the details to choose the right product. Get ecommerce descriptions, verified specs, and usable variant copy for your store from Apex Codester.",
  image: "/services/product-descriptions.webp",
};

const example = [
  ["Capacity", "A 24-litre main compartment holds everyday essentials.", "Confirm whether the stated volume includes the front pocket."],
  ["Laptop fit", "Compare your device with the usable sleeve dimensions before ordering.", "Verify the internal width, height and opening."],
  ["Care", "Wipe the coated exterior with a damp cloth.", "Check supplier instructions for each material variant."],
] as const;

const questions = [
  ["Can you write descriptions for a large catalog?", "Yes. We start with a sample batch that covers common and complex products, then agree on the template and data requirements before scaling."],
  ["Do you write separate copy for variants?", "We write shared product-family copy and add variant notes where size, material, compatibility or care changes what the shopper needs to know."],
  ["Can you deliver copy for Shopify or WooCommerce?", "Yes. We can deliver an agreed spreadsheet or CMS-ready format. We confirm field names, markup rules and publishing responsibilities in the proposal."],
  ["What happens if a specification is missing?", "We flag the missing detail by SKU and ask for confirmation. Approved details go into the copy and unresolved items stay on a review list."],
] as const;

export function ProductDescriptions({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={writingArticle}>
      <WritingHero breadcrumbs={breadcrumbs} title="Product Description Writing Services for Clearer"
        accent="Ecommerce Buying Decisions" description="Give shoppers enough information to choose the right item and variant. We turn approved catalog data into readable benefits, practical specifications and clear answers about fit, compatibility and care."
        image={productDescriptions.image} action="Request a catalog copy proposal" scopeLabel="See the catalog workflow" />

      <section className="rounded-3xl bg-surface-2 p-6 md:p-10">
        <p className={writingEyebrow}>Sample copy sheet</p>
        <h2 className={`mt-3 ${writingHeading}`}>From travel bag specifications to buying details</h2>
        <dl className="mt-6 divide-y divide-border rounded-2xl border border-border bg-surface-1 px-5">
          {example.map(([title, copy, check]) => (
            <div key={title} className="grid gap-2 py-4 md:grid-cols-[0.55fr_1.25fr_1fr] md:gap-5">
              <dt className="font-display text-lg">{title}</dt>
              <dd className="leading-relaxed">{copy}</dd>
              <dd className="text-sm leading-relaxed text-muted"><span className="font-medium text-text">Verify</span> {check}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="scope" className="scroll-mt-24 py-14 md:py-20">
        <p className={writingEyebrow}>Catalog workflow</p>
        <h2 className={`mt-3 ${writingHeading}`}>Approve the format before scaling</h2>
        <ol className="mt-7 grid gap-5 md:grid-cols-3">
          {[
            ["Review product data", "Check source fields, customer questions and return reasons. Agree on which details matter for choosing each product."],
            ["Test a representative batch", "Review a bestseller, a product with many variants and an item with missing specifications. Agree on tone, length and field structure."],
            ["Deliver by SKU", "Supply descriptions, specification bullets and variant notes in the agreed format. Flag any fields that need confirmation before publishing."],
          ].map(([title, body], index) => (
            <li key={title} className="border-t border-border pt-5"><span aria-hidden className="text-sm font-medium text-accent-data">0{index + 1}</span><h3 className="mt-2 font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></li>
          ))}
        </ol>
      </section>

      <section className="mb-14 rounded-3xl border border-border bg-surface-1 p-6 md:mb-20 md:p-10">
        <h2 className={writingHeading}>What your store team receives</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted">A SKU-mapped copy sheet with approved benefits, specifications and variant notes, plus a list of missing facts to resolve. If search metadata or platform-specific fields are in scope, they are supplied alongside the copy.</p>
      </section>

      <WritingFaq title="Product description FAQs" questions={questions} />
      <WritingContact title="Which products should we start with?" description="Share a product export or a few representative URLs and the platform you use."
        action="Discuss your product catalog" related={{ href: "/services/shopify-store-management/", label: "Explore Shopify store management" }} />
    </article>
  );
}
