import { OverviewHero } from "@/components/layout/overview-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { processPage } from "@/content/about";
import { processSection } from "@/content/home";
import { breadcrumbSchema, pageMetadata, serializeSchema } from "@/lib/seo";
import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";

const heroImage = "/process-hero.webp";
export const metadata = pageMetadata("/process/", "Our Web Design and Development Process", processPage.lede, heroImage);

const handover = [
  ["Release plan", "Agree on who gives the go-ahead, when the site goes live, and how to revert if a critical check fails."],
  ["Live checks", "Test key pages, forms, and tracking on the live site. Check redirects and indexability when URLs change."],
  ["Access and ownership", "Walk through the agreed files, accounts, and publishing instructions. Confirm who handles updates and support."],
] as const;

const faqs = [
  ["Does every project go through all six stages?", "The proposal lists the stages and deliverables in scope. A maintenance task may need discovery, testing, and a release. A new build usually needs more planning and design."],
  ["How are scope changes handled?", "We explain what the change affects and agree on any adjustment to scope, cost, or schedule before starting that work."],
  ["What should I send before the first call?", "Share your current URL if you have one, the result you want, the deadline you’re working toward, and who will review the work. We’ll arrange account access separately if needed."],
] as const;

const sectionTitle = "text-balance font-display text-3xl leading-tight tracking-[-0.04em] md:text-4xl";

export default function ProcessPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-16 md:px-10 md:pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: serializeSchema(breadcrumbSchema([{ name: "Process", path: "/process/" }])),
      }} />
      <OverviewHero eyebrow={processPage.eyebrow} title={processPage.title} accent={processPage.accent} description={processPage.lede} image={heroImage}>
        <ButtonLink href="#stages" variant="contrast">Explore the stages</ButtonLink>
        <ButtonLink href="/contact/" variant="glass">Start a brief</ButtonLink>
      </OverviewHero>

      <section id="stages" aria-labelledby="stages-title" className="scroll-mt-24 border-t border-border py-14 md:py-20">
        <h2 id="stages-title" className={sectionTitle}>What happens at each stage</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">The proposal confirms which stages apply, who makes decisions, and when your team will review the work.</p>
        <ol className="mt-8 divide-y divide-border border-y border-border">
          {processSection.steps.map((step, index) => {
            const stage = processPage.stages[step.name];
            return (
              <li key={step.name} className="grid gap-5 py-7 md:grid-cols-[auto_1fr_1fr] md:gap-8 lg:gap-12">
                <span aria-hidden className="grid size-10 place-items-center rounded-full border border-border bg-surface-2 font-mono text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl tracking-tight">{step.name}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-muted">{stage.description}</p>
                </div>
                <div className="rounded-2xl bg-surface-2 p-4 md:p-5">
                  <h4 className="text-sm font-semibold">Your review</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{stage.review}</p>
                  <h4 className="mt-4 text-sm font-semibold">What you get</h4>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {step.deliverables.map((item) => (
                      <li key={item} className="rounded-full border border-border bg-surface-1 px-3 py-1 text-xs">{item}</li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="handover-title" className="rounded-3xl border border-border bg-surface-1 p-6 md:p-10">
        <h2 id="handover-title" className={sectionTitle}>What we cover at launch and handover</h2>
        <dl className="mt-7 grid gap-6 md:grid-cols-3">
          {handover.map(([label, detail]) => (
            <div key={label} className="border-t border-border pt-4">
              <dt className="font-display text-xl tracking-tight">{label}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
        <Link href="/services/website-maintenance/" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
          Explore ongoing website care <ArrowUpRight aria-hidden className="size-4" />
        </Link>
      </section>

      <section aria-labelledby="questions-title" className="grid gap-8 py-14 md:grid-cols-[1fr_1.4fr] md:py-20">
        <h2 id="questions-title" className={sectionTitle}>Before we start</h2>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                {question}<Plus aria-hidden className="size-5 shrink-0 text-accent transition-transform group-open:rotate-45 motion-reduce:transition-none" />
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-surface-2 p-6 md:p-10">
        <div>
          <h2 className={sectionTitle}>Tell us what you’re planning</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">Share the problem, deadline, and anything we should know about your current setup.</p>
        </div>
        <ButtonLink href="/contact/" variant="contrast">Send a project brief</ButtonLink>
      </section>
    </div>
  );
}
