import { ArrowUpRight, Mail, Search, Smartphone, Users } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";
import { ServiceContact } from "./service-contact";

export const adsManagement = {
  slug: "ads-management",
  title: "Paid Ads & Email Campaign Management | Apex Codester",
  description: "Plan Google Ads, paid social and email around a consistent offer, useful landing pages and measurable outcomes. Discuss your ad campaigns with Apex Codester.",
  image: "/services/ads-management-hero.webp",
} as const;

const channels = [
  { icon: Search, slug: "google-ads-management", title: "Google Ads management", body: "Reach buyers actively searching for your offer. Review search terms, product feeds and conversion quality." },
  { icon: Smartphone, slug: "meta-ads-management", title: "Meta Ads management", body: "Test distinct Facebook and Instagram ads and review results against qualified leads or store orders." },
  { icon: Users, slug: "social-media-advertising", title: "Social media advertising", body: "Choose paid social channels by audience and intent, then adapt the format and landing page to each." },
  { icon: Mail, slug: "email-marketing", title: "Email marketing", body: "Send relevant follow-up through campaigns and automated journeys with clear audience and exit rules." },
];

const questions = [
  ["Who owns the accounts and campaign data?", "Campaigns run in your accounts. We agree on the permissions needed to manage the work and document access, tracking and campaign assets during handoff."],
  ["Do you also build landing pages?", "We can review the destination page and scope changes or a dedicated page. The proposal identifies which copy, design and development work is included."],
  ["Do we need every channel?", "Start with channels suited to the offer, available budget and audience. We can test one channel first and expand when the measurement and evidence support it."],
  ["How do you report campaign performance?", "We agree on the outcomes and reporting cadence up front. We review spend, tracked results and available sales or order data, then record the next actions."],
] as const;

export function AdsManagement({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero breadcrumbs={breadcrumbs} title="Ads Management Services for"
        accent="Search, Paid Social and Email That Work Together"
        description="Match the channel to the way customers decide. We plan paid campaigns and email follow-up around a clear offer, the page it opens and the leads or orders your team can verify."
        image={adsManagement.image} group={adsManagement.slug} action="Discuss your campaigns" scopeLabel="Explore campaign services" />

      <section id="scope" className="scroll-mt-24 border-t border-border py-14 md:py-20">
        <p className={seoEyebrow}>Campaign services</p>
        <h2 className={`mt-3 ${seoHeading}`}>Choose the channel that fits the offer</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {channels.map(({ icon: Icon, slug, title, body }) => (
            <Link key={slug} href={`/services/${slug}/`} className="group block rounded-2xl border border-border bg-surface-1 p-6 transition-colors hover:border-accent md:p-8">
              <div className="flex items-center justify-between gap-4"><Icon aria-hidden className="size-6 text-accent-data" /><ArrowUpRight aria-hidden className="size-5 text-accent" /></div>
              <h3 className="mt-4 font-display text-2xl tracking-tight group-hover:text-accent">{title}</h3>
              <p className="mt-2 max-w-lg leading-relaxed text-muted">{body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-14 rounded-3xl bg-surface-2 p-6 md:mb-20 md:p-10">
        <h2 className={seoHeading}>What we agree on before spending</h2>
        <ol className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            ["Offer and audience", "Confirm which service or product to promote, who should see it and what action the page asks them to take."],
            ["Measurement", "Define a useful lead or order. Test the conversion event and agree on how sales or store records will be reviewed."],
            ["Budget and decisions", "Agree on spending limits, the first test and who approves changes. Use the results to decide what to adjust next."],
          ].map(([title, body]) => (
            <li key={title} className="border-t border-border pt-4"><h3 className="font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></li>
          ))}
        </ol>
      </section>

      <SeoServiceFaq title="Ads Management FAQs" questions={questions} />
      <ServiceContact title="What should your campaign deliver?" description="Share your offer, audience, budget range and the outcome your team wants to measure."
        action="Start a campaign brief" related={{ href: "/services/ad-copywriting/", label: "Explore ad copywriting" }} />
    </article>
  );
}
