import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";
import { ServiceContact } from "./service-contact";

export const socialMediaAdvertising = {
  slug: "social-media-advertising",
  title: "Social Media Advertising Services | Apex Codester",
  description: "Plan paid social campaigns for the platforms your buyers use. Get channel selection, practical creative briefs, and performance reporting from Apex Codester.",
  image: "/services/social-media-advertising.webp",
};

const placements = [
  ["LinkedIn for professional audiences", "Test a message around the role, industry or business problem. Give interested buyers a clear route to the proposal, guide or event promised in the ad."],
  ["TikTok and short-form video", "Show the product or idea in use quickly. Match the opening, evidence and next action to the placement and the page it opens."],
  ["Cross-channel campaigns", "Give each network a job in the buying journey. Keep conversion definitions and campaign naming consistent so reports can be compared."],
] as const;

const questions = [
  ["How do you choose which social platforms to use?", "We review where your buyers spend time, the offer, available creative and what can be measured. We recommend the smallest useful channel mix for the first test."],
  ["Is this the same as Meta Ads management?", "Meta Ads management focuses on Facebook and Instagram. This service covers channel selection and coordination when you want to evaluate platforms such as LinkedIn or TikTok alongside other paid social."],
  ["Can our team supply the creative?", "Yes. We agree on specifications and what each asset needs to communicate. We can scope copy, briefs or production support if your team needs it."],
  ["How do you compare results across platforms?", "We compare platforms using agreed business outcomes, such as qualified proposals or verified orders. We review differences in attribution and use store or CRM records where available."],
] as const;

export function SocialMediaAdvertising({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero breadcrumbs={breadcrumbs} title="Social Media Advertising Services for Campaigns Across"
        accent="the Right Paid Channels"
        description="Choose paid social platforms around the people you need to reach and the action you want them to take. We adapt creative and landing pages to each placement and compare outcomes using the same definitions."
        image={socialMediaAdvertising.image} action="Request a paid social plan" scopeLabel="Explore paid social channels" />

      <section id="scope" className="scroll-mt-24 border-t border-border py-14 md:py-20">
        <p className={seoEyebrow}>Channel selection</p>
        <h2 className={`mt-3 ${seoHeading}`}>Pick the platforms that fit the audience</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {placements.map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-border bg-surface-1 p-6"><h3 className="font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></div>
          ))}
        </div>
      </section>

      <section className="mb-14 grid gap-6 rounded-3xl bg-surface-2 p-6 md:mb-20 md:grid-cols-[0.8fr_1.2fr] md:p-10">
        <div><p className={seoEyebrow}>Illustrative channel plan</p><h2 className={`mt-3 ${seoHeading}`}>One training course, two buying decisions</h2></div>
        <dl className="divide-y divide-border rounded-2xl border border-border bg-surface-1 px-5">
          <div className="py-5"><dt className="font-display text-xl">Employer buying for a team</dt><dd className="mt-2 leading-relaxed text-muted">Use a professional feed to show a sample team plan. Send managers to the syllabus and proposal form. Review proposals accepted for follow-up.</dd></div>
          <div className="py-5"><dt className="font-display text-xl">Learner buying for themselves</dt><dd className="mt-2 leading-relaxed text-muted">Show a short lesson and link to a page with schedules and enrollment details. Review enrollments from that journey.</dd></div>
        </dl>
      </section>

      <SeoServiceFaq title="Social media advertising FAQs" questions={questions} />
      <ServiceContact title="Where are your buyers most likely to respond?" description="Share the offer, audience and available creative. We’ll use them to choose the first placement and the outcome to measure."
        action="Discuss your paid social plan" related={{ href: "/services/meta-ads-management/", label: "Explore Meta Ads management" }} />
    </article>
  );
}
