import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";
import { ServiceContact } from "./service-contact";

export const technologySourcing = {
  slug: "technology-sourcing",
  title: "Technology Sourcing & Software Selection | Apex Codester",
  description: "Compare software and vendors against your real workflows, total costs and data export needs. Request a technology sourcing and pilot plan from Apex Codester.",
  image: "/services/technology-sourcing.webp",
};

const evidence = [
  ["Workflow fit", "Ask the people who do the work to try the same task in each tool. Record workarounds, permissions and how exceptions are handled."],
  ["Total cost", "Compare licensing, implementation, connectors, training and recurring administration. Ask vendors to confirm which plan or add-on each capability needs."],
  ["Integration and migration", "Test a representative import or integration with approved sample data. Document required field mapping, failed-sync recovery and scope for cleaning up old records."],
  ["Data access and exit", "Check who can access the data, what an export includes and whether another tool can consume it. Route security and contractual questions to the responsible reviewer."],
] as const;

const questions = [
  ["What kinds of software can you help compare?", "We can scope tools such as CRMs, scheduling platforms, workflow automation and the integrations around them. We begin by confirming the team, task and systems involved."],
  ["Do you always recommend replacing our current tools?", "We include the existing setup as a baseline. The recommendation may be a configuration change, an integration or a replacement, depending on cost and workflow fit."],
  ["What do we get at the end of the review?", "You get an agreed requirements list, an evidence-based comparison, cost assumptions and a recommendation with pilot criteria and unresolved items."],
  ["Can you implement the selected tool?", "We can scope the pilot, setup or integration after selection. The proposal identifies data migration, testing, access and handoff responsibilities before implementation."],
] as const;

export function TechnologySourcing({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero breadcrumbs={breadcrumbs} title="Technology Sourcing Services for Teams Comparing"
        accent="Software, Vendors and Costs"
        description="Compare tools using the work your team actually does. We document requirements, test shortlisted options and make the cost, integration effort and rollout decisions visible."
        image={technologySourcing.image} action="Request a software selection review" scopeLabel="See what we compare" />

      <section className="grid gap-6 rounded-3xl bg-surface-2 p-6 md:grid-cols-[0.85fr_1.15fr] md:p-10">
        <div><p className={seoEyebrow}>Example vendor demonstration</p><h2 className={`mt-3 ${seoHeading}`}>Test the same enquiry in every CRM</h2></div>
        <div className="space-y-4 rounded-2xl border border-border bg-surface-1 p-5 leading-relaxed text-muted">
          <blockquote className="font-display text-xl leading-snug text-text">A returning customer sends a second enquiry from another branch. Show us which salesperson receives it and what happens to the customer’s existing record.</blockquote>
          <p>Run the task with a representative team member, then record how the vendor handles duplicate records, routing, permissions and any steps that require an administrator.</p>
        </div>
      </section>

      <section id="scope" className="scroll-mt-24 py-14 md:py-20">
        <p className={seoEyebrow}>Selection criteria</p>
        <h2 className={`mt-3 ${seoHeading}`}>What goes into the shortlist</h2>
        <dl className="mt-7 grid gap-4 md:grid-cols-2">
          {evidence.map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-border bg-surface-1 p-6"><dt className="font-display text-xl">{title}</dt><dd className="mt-2 leading-relaxed text-muted">{body}</dd></div>
          ))}
        </dl>
      </section>

      <section className="mb-14 grid gap-6 border-y border-border py-8 md:mb-20 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
        <h2 className={seoHeading}>Turn the comparison into a pilot</h2>
        <div className="space-y-4 leading-relaxed text-muted">
          <p><strong className="text-text">Set the baseline.</strong> Record what the current setup costs, what it does well and which tasks need manual work.</p>
          <p><strong className="text-text">Agree on the test.</strong> Give a small pilot team representative tasks, sample data and clear success criteria.</p>
          <p><strong className="text-text">Prepare for rollout.</strong> Record the recommendation, cost assumptions, dependencies and what the team should do if an import or integration fails.</p>
        </div>
      </section>

      <SeoServiceFaq title="Technology sourcing FAQs" questions={questions} />
      <ServiceContact title="Which workflow needs a better tool?" description="Share the task, your current software and the people who use it. We’ll identify what a shortlist and pilot should test."
        action="Discuss your software shortlist" related={{ href: "/services/web-development/", label: "Explore website development and integrations" }} />
    </article>
  );
}
