import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";
import { ServiceContact } from "./service-contact";

export const companyRegistrationSupport = {
  slug: "company-registration-support",
  title: "Company Registration Support for Founders | Apex Codester",
  description: "Organize company registration documents, track open decisions, and prepare a clear handoff to your appointed adviser. Discuss your launch with Apex Codester.",
  image: "/services/company-registration-support.webp",
};

const responsibilities = [
  ["Appointed adviser or filing professional", "Confirm the jurisdiction-specific requirements, advise on the structure, and handle or direct the formal filing and any required checks."],
  ["Founders and stakeholders", "Supply the requested business information and confirm decisions through the agreed channels."],
  ["Apex Codester", "Maintain the checklist, assign owners, track outstanding requests and prepare a clear handoff record for the filing professional."],
] as const;

const questions = [
  ["Can you help if the founders are in different countries?", "We can help coordinate deadlines, documents and review across locations. Your appointed professional confirms eligibility, identity checks and the requirements in the registration jurisdiction."],
  ["Do you submit the company registration?", "Our scope covers administrative preparation and coordination. Your filing professional or designated owner handles the formal filing and communicates its status."],
  ["How long does the process take?", "Preparation depends on how quickly the founders and advisers can confirm information and review the package. The filing professional can advise on external processing separately."],
  ["What should I include in the first enquiry?", "Share the proposed jurisdiction, who is coordinating the filing and which steps are outstanding. Use the initial enquiry for a summary. Exchange identity documents only through the channel agreed with your adviser."],
] as const;

export function CompanyRegistrationSupport({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero breadcrumbs={breadcrumbs} title="Company Registration Support for Founders Preparing"
        accent="Documents and Handoffs"
        description="Know which documents are ready, what still needs a decision and who needs to act next. We coordinate preparation with your founders and appointed adviser so the handoff is clear."
        image={companyRegistrationSupport.image} action="Discuss registration preparation" scopeLabel="See who handles each step" />

      <section id="scope" className="grid scroll-mt-24 gap-7 border-t border-border py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-20">
        <div><p className={seoEyebrow}>Roles and scope</p><h2 className={`mt-3 ${seoHeading}`}>Who handles each part of registration?</h2></div>
        <dl className="divide-y divide-border border-y border-border">
          {responsibilities.map(([title, body]) => (
            <div key={title} className="py-5"><dt className="font-display text-xl">{title}</dt><dd className="mt-2 leading-relaxed text-muted">{body}</dd></div>
          ))}
        </dl>
      </section>

      <section className="mb-14 rounded-3xl bg-surface-2 p-6 md:mb-20 md:p-10">
        <p className={seoEyebrow}>Illustrative coordination tracker</p>
        <h2 className={`mt-3 ${seoHeading}`}>Follow each request through to handoff</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["Confirm the checklist", "Record which items your adviser requests, who will supply them and which questions still need a professional decision."],
            ["Track preparation", "Record receipt, version and review status. Keep sensitive documents in the approved exchange channel."],
            ["Record the handoff", "Send the agreed package for professional review and record the contact, outstanding decisions and next review date."],
          ].map(([title, body]) => (
            <li key={title} className="rounded-2xl border border-border bg-surface-1 p-5"><h3 className="font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></li>
          ))}
        </ol>
        <p className="mt-5 max-w-3xl leading-relaxed text-muted">You receive the current checklist, a responsibility tracker and a handoff summary. The tracker records preparation milestones separately from formal filing and authority approval.</p>
      </section>

      <SeoServiceFaq title="Company registration support FAQs" questions={questions} />
      <ServiceContact title="What’s holding up your preparation?" description="Tell us the registration jurisdiction you’re considering, who is advising you and where coordination would help."
        action="Discuss your registration checklist" related={{ href: "/services/business-solutions/", label: "Explore Business Solutions" }} />
    </article>
  );
}
