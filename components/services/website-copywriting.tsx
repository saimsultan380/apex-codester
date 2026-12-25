import type { ReactNode } from "react";
import { WritingContact, WritingFaq, WritingHero, writingArticle, writingEyebrow, writingHeading } from "./writing-service-layout";

export const websiteCopywriting = {
  slug: "website-copywriting",
  title: "Website Copywriting Services | Apex Codester",
  description: "Help visitors understand your offer with well-structured homepage, service, and landing page copy. Request a website copywriting proposal from Apex Codester.",
  image: "/services/website-copywriting.webp",
};

const pages = [
  ["Home and about", "Explain what you do, who you help and why people can trust you. Give visitors a clear path to the right service or team."],
  ["Services and campaign landing pages", "Describe scope, benefits, evidence and the next step. Match campaign pages to the offer from the ad or email."],
  ["Case studies and proof", "Explain the starting problem, the decisions made and the outcomes you can verify. Flag permissions and claims that need approval."],
  ["Forms and interface copy", "Write button labels, field hints, validation and confirmation messages that tell visitors what happens next."],
] as const;

const questions = [
  ["Can you rewrite existing website copy?", "Yes. We review live pages, available performance data and customer feedback. We recommend which sections to keep, update or restructure."],
  ["Can you work with our designer?", "Yes. We can draft against a wireframe or existing layout, then check key sections and calls to action in the design before handoff."],
  ["Does website copywriting include keyword research?", "We can align priority pages with known search intent and recommend titles, descriptions and internal links. A broader keyword map can be scoped when you need one."],
  ["What do you need from us?", "Share the page list, audience, sales questions, brand guidelines and approved proof. We’ll flag anything that needs review before it becomes a claim on the site."],
] as const;

export function WebsiteCopywriting({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={writingArticle}>
      <WritingHero breadcrumbs={breadcrumbs} title="Website Copywriting Services for Clearer Messaging and"
        accent="Better Customer Decisions" description="Give visitors a clear reason to stay, compare and make contact. We plan what each page needs to say, then write the headlines, proof and calls to action that guide readers through the site."
        image={websiteCopywriting.image} action="Request a website copy proposal" scopeLabel="Explore page copy services" />

      <section id="scope" className="grid scroll-mt-24 gap-7 border-t border-border py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-20">
        <div><p className={writingEyebrow}>Page planning</p><h2 className={`mt-3 ${writingHeading}`}>Give every page a distinct job</h2></div>
        <dl className="divide-y divide-border border-y border-border">
          {pages.map(([title, body]) => (
            <div key={title} className="py-5"><dt className="font-display text-xl">{title}</dt><dd className="mt-2 leading-relaxed text-muted">{body}</dd></div>
          ))}
        </dl>
      </section>

      <section className="rounded-3xl bg-surface-2 p-6 md:p-10">
        <p className={writingEyebrow}>Illustrative homepage rewrite</p>
        <h2 className={`mt-3 ${writingHeading}`}>Make the offer easy to recognize</h2>
        <dl className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface-1 p-5"><dt className={writingEyebrow}>Original</dt><dd className="mt-3 font-display text-2xl">Unlock productivity with intelligent scheduling solutions.</dd></div>
          <div className="rounded-2xl border border-border bg-surface-1 p-5"><dt className={writingEyebrow}>Revised</dt><dd className="mt-3 font-display text-2xl">Let clients book a meeting without the back-and-forth.</dd><dd className="mt-3 leading-relaxed text-muted">Send a booking link, choose your available hours and let clients pick a time in their own time zone.</dd></div>
        </dl>
      </section>

      <section className="py-14 md:py-20">
        <h2 className={writingHeading}>Review the copy in the layout</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted">We agree on the page outline before drafting. Once the copy is in the layout, we check that the headline, proof and primary action work together on small and large screens. The handoff includes approved copy by section and unresolved items for your team.</p>
      </section>

      <WritingFaq title="Website copywriting FAQs" questions={questions} />
      <WritingContact title="Which pages need a clearer message?" description="Share your site or wireframes and the main action visitors should take."
        action="Discuss your website copy" related={{ href: "/services/custom-website-design/", label: "Explore custom website design" }} />
    </article>
  );
}
