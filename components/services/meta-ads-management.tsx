import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";
import { ServiceContact } from "./service-contact";

export const metaAdsManagement = {
  slug: "meta-ads-management",
  title: "Facebook & Instagram Ads Management | Apex Codester",
  description: "Test Meta ads with distinct creative, verified conversion events, and landing page checks. Request your Facebook and Instagram ads review from Apex Codester.",
  image: "/services/meta-ads-management.webp",
};

const questions = [
  ["Do you manage both Facebook and Instagram ads?", "Yes. We agree on the campaign objective, placements and creative formats, then review delivery and business results through the Meta account and available first-party data."],
  ["Can you write or produce ad creative?", "We can scope hooks, copy and briefs, then work with your approved images, videos, team or production partner. The proposal defines which assets we’ll deliver."],
  ["Do you check the Meta Pixel and Conversions API?", "Where they’re in scope, we test the agreed events and review duplicate counting. We confirm the setup against your site, consent configuration and reliable order or CRM records."],
  ["When should we change the creative?", "We look at delivery, frequency and changes to qualified leads or orders. We also check the offer, stock and landing page before recommending a refresh."],
] as const;

export function MetaAdsManagement({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero breadcrumbs={breadcrumbs} title="Meta Ads Management Services for"
        accent="Facebook and Instagram Creative Testing"
        description="Find which messages help customers consider your offer. We plan distinct creative tests, check the page each ad opens and review performance against qualified leads or store orders."
        image={metaAdsManagement.image} action="Request a Meta Ads review" scopeLabel="See what we manage" />

      <section className="rounded-3xl bg-surface-2 p-6 md:p-10">
        <p className={seoEyebrow}>Illustrative creative test</p>
        <h2 className={`mt-3 ${seoHeading}`}>Two reasons to consider the same sofa</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            ["Delivery confidence", "Show packed modules passing through an apartment entrance. Link to the exact sofa configuration with package dimensions and delivery details."],
            ["Room transformation", "Show the same sofa assembled in a small living room. Link to the same configuration and show the layouts shoppers can create."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-border bg-surface-1 p-5"><h3 className="font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></div>
          ))}
        </div>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted">Keep the product and offer consistent so the test compares the message. Check whether the winning ad leads to useful product actions and purchases.</p>
      </section>

      <section id="scope" className="scroll-mt-24 py-14 md:py-20">
        <p className={seoEyebrow}>Campaign scope</p>
        <h2 className={`mt-3 ${seoHeading}`}>What we manage across Facebook and Instagram</h2>
        <ol className="mt-7 grid gap-5 md:grid-cols-3">
          {[
            ["Campaign setup", "Agree on the objective, audience, budget and placements. Review the catalog, lead form or landing page the campaign depends on."],
            ["Creative and delivery", "Build a test queue around customer questions. Track which creative and placements received delivery, then use that context to plan the next test."],
            ["Measurement and review", "Verify the agreed events and compare with available store or CRM records. Flag stock, page or tracking changes that could explain performance."],
          ].map(([title, body]) => (
            <li key={title} className="border-t border-border pt-5"><h3 className="font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></li>
          ))}
        </ol>
      </section>

      <SeoServiceFaq title="Meta Ads management FAQs" questions={questions} />
      <ServiceContact title="What should your next creative test teach you?" description="Share the offer, landing page and recent ads. We’ll identify what already has evidence and what is worth testing next."
        action="Discuss Facebook and Instagram ads" related={{ href: "/services/ad-copywriting/", label: "Explore ad copywriting" }} />
    </article>
  );
}
