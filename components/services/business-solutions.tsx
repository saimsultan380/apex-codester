import { ArrowUpRight, Files, Workflow } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";
import { ServiceContact } from "./service-contact";

export const businessSolutions = {
  slug: "business-solutions",
  title: "Business Setup & Technology Sourcing | Apex Codester",
  description: "Coordinate company registration preparation and compare software by cost, workflow fit, and integrations. Define your next business steps with Apex Codester.",
  image: "/services/business-solutions-hero.webp",
} as const;

const offers = [
  { icon: Files, href: "/services/company-registration-support/", title: "Company registration support", body: "Organize the documents and decisions your appointed adviser requests. See who owns each item and what is ready for review." },
  { icon: Workflow, href: "/services/technology-sourcing/", title: "Technology sourcing", body: "Compare tools against your team’s actual work. Review fit, costs, integrations and data export before committing to a product." },
];

const questions = [
  ["Can we get help with both workstreams?", "Yes. We can coordinate preparation for your registration adviser and separately compare the software you need to operate. The proposal defines owners and dependencies for each workstream."],
  ["Who decides the registration requirements?", "Your appointed adviser or filing professional confirms the requirements for your jurisdiction and business structure. We organize the preparation tasks and record the handoff."],
  ["Can you help us improve the tools we already have?", "Yes. We compare the existing setup with the workflow you need. If changes to permissions, fields or integrations would solve it, we can include that option alongside replacement tools."],
  ["Can you help connect our website and CRM?", "We can scope an integration after confirming which forms, data fields, ownership rules and recovery steps the workflow needs."],
] as const;

export function BusinessSolutions({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero breadcrumbs={breadcrumbs} title="Business Solutions for Company Setup and"
        accent="Software Your Team Can Work With"
        description="Coordinate the information your adviser needs and choose software that fits how your business runs. We make the responsibilities, costs and next decisions clear so your team can move forward."
        image={businessSolutions.image} group={businessSolutions.slug} action="Discuss your business needs" scopeLabel="Explore business solutions" />

      <section id="scope" className="scroll-mt-24 border-t border-border py-14 md:py-20">
        <p className={seoEyebrow}>Business support</p>
        <h2 className={`mt-3 ${seoHeading}`}>Where do you need a clearer plan?</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {offers.map(({ icon: Icon, href, title, body }) => (
            <Link key={href} href={href} className="group block rounded-2xl border border-border bg-surface-1 p-6 transition-colors hover:border-accent md:p-8">
              <div className="flex items-center justify-between gap-4"><Icon aria-hidden className="size-6 text-accent-data" /><ArrowUpRight aria-hidden className="size-5 text-accent" /></div>
              <h3 className="mt-4 font-display text-2xl tracking-tight group-hover:text-accent">{title}</h3>
              <p className="mt-2 max-w-lg leading-relaxed text-muted">{body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-14 rounded-3xl bg-surface-2 p-6 md:mb-20 md:p-10">
        <p className={seoEyebrow}>Illustrative business workflow</p>
        <h2 className={`mt-3 ${seoHeading}`}>Follow an enquiry from form to sales owner</h2>
        <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Capture", "Collect the service requested and the region your team needs to route it."],
            ["Match", "Check whether the CRM already has a record for the customer."],
            ["Assign", "Send the enquiry to the right team and flag requests with no clear owner."],
            ["Verify", "Compare submitted forms with assigned enquiries and review anything that failed."],
          ].map(([title, body]) => (
            <li key={title} className="border-t border-border pt-4"><h3 className="font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></li>
          ))}
        </ol>
      </section>

      <SeoServiceFaq title="Business Solutions FAQs" questions={questions} />
      <ServiceContact title="What are you trying to put in place?" description="Share the task, who’s involved and what’s holding it up. We’ll help define the work and the next handoff."
        action="Start a business solutions brief" related={{ href: "/services/", label: "Explore all services" }} />
    </article>
  );
}
