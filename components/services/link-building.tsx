import { ButtonLink } from "@/components/ui/button-link";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";

export const linkBuilding = {
  slug: "link-building",
  title: "Editorial Link Building Services | Apex Codester",
  description: "Earn relevant editorial backlinks through publisher research, helpful content, and targeted outreach. Discuss your link building campaign with Apex Codester.",
  image: "/services/link-building.webp",
};

const opportunities = [
  ["Editorial outreach", "Find trade publications, industry newsletters and specialist resource pages that serve your audience. Give each editor a clear reason to cite a specific resource."],
  ["Original resources", "Develop an angle from research, a practical guide, a calculator or subject-matter expertise. Agree on sources, permissions and production before pitching."],
  ["Unlinked brand mentions", "Find existing citations of your work where a link would help readers reach the original source. Request an update when the context supports it."],
  ["Backlink and competitor review", "Inspect existing referring pages and comparable resources cited across your niche. Use those findings to choose target pages and build a shortlist."],
] as const;

const process = [
  ["Select a resource", "Choose an existing page or agree on a new asset with a useful answer, evidence and a clear audience."],
  ["Pitch relevant publishers", "Review audience fit and the context of each opportunity. Tailor the outreach to the publication and keep a record of responses."],
  ["Verify published links", "Check the referring URL, destination, context and link attributes. Record observed referral traffic where tracking supports it."],
] as const;

const questions = [
  ["Can you guarantee a number of backlinks?", "Editors control publication decisions. The scope defines the research, resources and outreach included. Reports distinguish confirmed placements from replies and pending pitches."],
  ["Do you buy links or use private blog networks?", "No. Campaigns focus on editorial outreach and useful resources. We respect a publisher’s decision about whether to link and which link attributes to use."],
  ["What if we have no content worth pitching yet?", "We start by looking for usable data, specialist knowledge, examples or tools your team can share. If a new resource is needed, we agree on who will create and review it before outreach."],
  ["Which pages can you earn links to?", "We prioritize pages that are useful as references, such as guides, original research and tools. We also review internal paths from those resources to relevant product or service pages."],
  ["What does the campaign report show?", "You get a record of the target publication, outreach status and confirmed referring pages. Live placements include the destination and context, with referral performance where available."],
] as const;

export function LinkBuilding({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero
        breadcrumbs={breadcrumbs}
        title="Link Building Services That Earn Editorial Backlinks From"
        accent="Relevant Publications"
        description="Give publishers something useful to cite. We identify the right publications, prepare resources and run tailored outreach so you can see how each opportunity was earned."
        image={linkBuilding.image}
        action="Discuss a link building campaign"
        scopeLabel="Explore link opportunities"
      />

      <section id="scope" className="scroll-mt-24 border-t border-border py-14 md:py-20">
        <p className={seoEyebrow}>Link opportunities</p>
        <h2 className={`mt-3 ${seoHeading}`}>Where earned links can come from</h2>
        <dl className="mt-7 grid gap-x-10 border-t border-border md:grid-cols-2">
          {opportunities.map(([title, body]) => (
            <div key={title} className="border-b border-border py-6">
              <dt className="font-display text-xl tracking-tight">{title}</dt>
              <dd className="mt-2 max-w-lg leading-relaxed text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid gap-6 rounded-3xl bg-surface-2 p-6 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:p-10">
        <div><p className={seoEyebrow}>Illustrative outreach</p><h2 className={`mt-3 ${seoHeading}`}>Give a trade editor a reference worth using</h2></div>
        <div className="space-y-4 leading-relaxed text-muted">
          <p>A flooring installer records when warehouse bays can reopen under different curing conditions. With permission to share the records and images, the team can publish a comparison that helps facility managers plan downtime.</p>
          <p>We identify trade publications that discuss warehouse maintenance and explain what the comparison adds. The editor decides whether it belongs in an article.</p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <h2 className={seoHeading}>How your campaign runs</h2>
        <ol className="mt-7 grid gap-5 md:grid-cols-3">
          {process.map(([title, body]) => (
            <li key={title} className="rounded-2xl border border-border bg-surface-1 p-5">
              <h3 className="font-display text-xl tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl leading-relaxed text-muted"><strong className="text-text">Why work with Apex Codester?</strong> We review the destination page with your content and web teams, document why each publisher is relevant and verify each placement before including it in the report.</p>
      </section>

      <SeoServiceFaq title="Link building FAQs" questions={questions} />
      <section className="border-t border-border pt-8">
        <h2 className={seoHeading}>What could your industry learn from you?</h2>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">Share a guide, project or dataset your team can stand behind. We’ll use it to assess potential outreach angles.</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <ButtonLink href="/contact/" variant="contrast">Discuss outreach opportunities</ButtonLink>
          <Link href="/services/seo-audit-strategy/" className="inline-flex items-center gap-2 font-medium text-accent hover:underline">Explore SEO audit and strategy <ArrowUpRight aria-hidden className="size-4" /></Link>
        </div>
      </section>
    </article>
  );
}
