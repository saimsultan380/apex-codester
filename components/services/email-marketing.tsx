import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";
import { ServiceContact } from "./service-contact";

export const emailMarketing = {
  slug: "email-marketing",
  title: "Email Marketing & Lifecycle Automation | Apex Codester",
  description: "Send relevant campaigns and automated emails with customer segments, tested triggers and clear reporting. Request an email marketing plan from Apex Codester.",
  image: "/services/email-marketing.webp",
};

const coverage = [
  ["Campaigns and newsletters", "Plan a send calendar around launches, education and offers. Write and prepare emails for the segments most likely to find them useful."],
  ["Lifecycle email automation", "Build agreed welcome, checkout follow-up, post-purchase, replenishment or re-engagement flows. Define who enters, what changes their path and when messages stop."],
  ["Segmentation and sending checks", "Review audience eligibility, preferences and suppression rules. Check the sending domain configuration, templates, links and tracking in the agreed platform."],
  ["Performance and next actions", "Review delivery signals, clicks, unsubscribes and the actions your email asks for. Compare orders or enquiries where tracking is available and recommend the next test."],
] as const;

const questions = [
  ["Can you improve existing email campaigns and flows?", "Yes. We review signup sources, audience rules, timing and performance. The plan identifies which flows to update, which gaps to address and where sending should be reduced."],
  ["Which email platforms can you work with?", "We confirm the platform and its integrations in discovery. We can scope work in an existing platform such as Klaviyo or Mailchimp when it supports the triggers and reporting you need."],
  ["How do you prevent overlapping messages?", "We document send priority, preferences, exclusions and exit rules. Before activation, we test sample contacts who buy, unsubscribe or move between key segments."],
  ["How do you judge email performance?", "We agree on the purpose of each message and track meaningful actions, such as product views, replies, purchases or qualified enquiries, alongside delivery and unsubscribe signals."],
] as const;

export function EmailMarketing({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero breadcrumbs={breadcrumbs} title="Email Marketing Services for Campaigns,"
        accent="Automation and More Repeat Orders"
        description="Send emails that match what a subscriber has signed up for or done next. We plan campaigns, build automated journeys and test who receives each message before it goes live."
        image={emailMarketing.image} action="Request an email marketing plan" scopeLabel="Explore email services" />

      <section className="rounded-3xl border border-border bg-surface-2 p-6 md:p-10">
        <p className={seoEyebrow}>Illustrative lifecycle flow</p>
        <h2 className={`mt-3 ${seoHeading}`}>A welcome series that responds to a purchase</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Signs up", "Deliver the guide or offer that prompted the signup and set expectations for what follows."],
            ["Keeps browsing", "Answer a common buying question and link to the product or comparison."],
            ["Places an order", "Exit the introductory sequence and suppress reminders that no longer apply."],
            ["After delivery", "Send setup or care advice with a clear way to get support."],
          ].map(([title, body]) => (
            <li key={title} className="rounded-2xl border border-border bg-surface-1 p-5"><h3 className="font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></li>
          ))}
        </ol>
      </section>

      <section id="scope" className="grid scroll-mt-24 gap-7 py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-20">
        <div><p className={seoEyebrow}>Email program scope</p><h2 className={`mt-3 ${seoHeading}`}>From audience rules to reporting</h2></div>
        <dl className="divide-y divide-border border-y border-border">
          {coverage.map(([title, body]) => (
            <div key={title} className="py-5"><dt className="font-display text-xl">{title}</dt><dd className="mt-2 leading-relaxed text-muted">{body}</dd></div>
          ))}
        </dl>
      </section>

      <SeoServiceFaq title="Email marketing FAQs" questions={questions} />
      <ServiceContact title="Which customer moment needs a better email?" description="Share your platform, what emails run today and what subscribers should do next."
        action="Discuss your email journeys" related={{ href: "/services/ecommerce-marketing/", label: "Explore e-commerce marketing" }} />
    </article>
  );
}
