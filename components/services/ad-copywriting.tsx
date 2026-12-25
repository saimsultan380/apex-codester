import type { ReactNode } from "react";
import { WritingContact, WritingFaq, WritingHero, writingArticle, writingEyebrow, writingHeading } from "./writing-service-layout";

export const adCopywriting = {
  slug: "ad-copywriting",
  title: "Ad Copywriting for Paid Search & Social | Apex Codester",
  description: "Get ad copy for paid search and social, with distinct hooks, platform-ready variants, and landing page alignment. Plan your next campaign with Apex Codester.",
  image: "/services/ad-copywriting.webp",
};

const angles = [
  ["Save time", "Book a meeting in fewer emails.", "Show the link and booking flow immediately."],
  ["Avoid time-zone errors", "Let clients book in their time zone.", "Show how one appointment displays in two cities."],
  ["Set up a team", "Give each adviser a booking page.", "Explain shared availability and team permissions."],
] as const;

const questions = [
  ["What formats do you write?", "We scope the formats your campaign needs. Typical deliverables include responsive search ad headlines and descriptions, paid social hooks, primary text and calls to action."],
  ["What’s included in each test?", "Each variant names the audience, offer and main message to test. We document what the campaign team should hold steady so it can interpret the result."],
  ["Do you check platform limits and claims?", "We check the character limits and format requirements in scope. We flag claims, pricing or availability that need approval before the ads run."],
  ["Do you manage the campaign too?", "This service delivers and reviews the copy. Campaign setup, creative production and ongoing ads management can be scoped with the relevant team."],
] as const;

export function AdCopywriting({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={writingArticle}>
      <WritingHero breadcrumbs={breadcrumbs} title="Ad Copywriting Services for Paid Search and"
        accent="Social Campaigns You Can Test" description="Test a clear offer with distinct messages. We write ad variants around audience intent, check the copy against the destination page and give your campaign team a useful comparison."
        image={adCopywriting.image} action="Request ad copy for your campaign" scopeLabel="Explore ad copy formats" />

      <section id="scope" className="grid scroll-mt-24 gap-6 border-t border-border py-14 md:grid-cols-[0.75fr_1.25fr] md:gap-12 md:py-20">
        <div><p className={writingEyebrow}>Paid media copy</p><h2 className={`mt-3 ${writingHeading}`}>What you can hand to your campaign team</h2></div>
        <div className="space-y-5">
          <div><h3 className="font-display text-xl">Paid search</h3><p className="mt-2 leading-relaxed text-muted">Headlines, descriptions and agreed supporting assets aligned to ad groups. We check limits and write assets to read clearly when the platform combines them.</p></div>
          <div><h3 className="font-display text-xl">Paid social</h3><p className="mt-2 leading-relaxed text-muted">Opening hooks, primary text, headlines and calls to action. Match each variant to the audience’s familiarity with your offer and the creative it will run beside.</p></div>
          <div><h3 className="font-display text-xl">Landing page message match</h3><p className="mt-2 leading-relaxed text-muted">Check that the page explains the offer, presents the promised proof and makes the next action easy to find on a phone.</p></div>
        </div>
      </section>

      <section className="rounded-3xl bg-surface-2 p-6 md:p-10">
        <p className={writingEyebrow}>Illustrative paid social test</p>
        <h2 className={`mt-3 ${writingHeading}`}>Three messages for one booking tool</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {angles.map(([title, hook, proof]) => (
            <div key={title} className="rounded-2xl border border-border bg-surface-1 p-5"><h3 className={writingEyebrow}>{title}</h3><p className="mt-3 font-display text-xl">{hook}</p><p className="mt-3 leading-relaxed text-muted">{proof}</p></div>
          ))}
        </div>
      </section>

      <section className="py-14 md:py-20">
        <h2 className={writingHeading}>Decide what the test should teach you</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted">We document the idea behind each variant and which audience, offer or creative should stay consistent. Agree on a metric tied to the campaign goal, such as qualified enquiries or purchases, before reviewing how each message performed.</p>
      </section>

      <WritingFaq title="Ad copywriting FAQs" questions={questions} />
      <WritingContact title="What are you promoting next?" description="Send the offer, audience and landing page. We’ll identify useful angles and the copy assets your team needs to test them."
        action="Discuss your campaign brief" related={{ href: "/services/ads-management/", label: "Explore ads management" }} />
    </article>
  );
}
