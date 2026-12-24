import { ButtonLink } from "@/components/ui/button-link";
import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const redesign = {
  slug: "website-redesign",
  title: "Website Redesign Services with SEO Migration | Apex Codester",
  description: "Redesign your website with clearer navigation, mobile layouts and an SEO migration plan. Request a scoped quote for your redesign project from Apex Codester.",
  headline: "Website Redesign Services for Better User Journeys and a Well-Planned Launch",
  image: "/services/website-redesign.webp",
} as const;

const services = [
  ["Website audit & baseline", "Review priority landing pages, enquiry data, content gaps, and the tasks customers struggle to finish."],
  ["Navigation & content planning", "Give each page a clear job. Decide which pages to keep, merge, or retire before rebuilding the menu."],
  ["Responsive UX and visual design", "Prototype the pages buyers use to compare services, check proof, and get in touch. Review them on mobile and desktop."],
  ["CMS rebuild & integrations", "Update editing workflows and test the forms, CRM, booking tools, and analytics included in your scope."],
  ["SEO migration & launch checks", "Map changed URLs, check redirects and indexability, and test priority journeys on staging and after release."],
] as const;

const decisions = [
  ["Keep", "A service page earns enquiries and has relevant backlinks.", "Keep its address and make the proof, scope, and next step easier to find."],
  ["Merge", "Two pages compete to answer the same buyer question.", "Combine useful content and redirect the old URL to the relevant replacement."],
  ["Retire", "An expired offer has no equivalent replacement.", "Remove campaign and navigation links. Return the appropriate status for the retired URL."],
] as const;

const launch = [
  ["Before release", "Agree on the content freeze, final sync, owners, and rollback point. Test redirects, forms, and tracking on staging."],
  ["At launch", "Check priority URLs, crawl settings, canonical tags, forms, and analytics on the live site."],
  ["After launch", "Compare Search Console and analytics with the baseline. Investigate indexing errors or changes by landing page."],
] as const;

const faqs = [
  ["Do we need a redesign or a full rebuild?", "We review the current CMS, templates, and integrations. A focused redesign can work if the platform supports the changes. A rebuild may fit when publishing, maintenance, or key features are blocked."],
  ["Can our website stay online during the redesign?", "We build and review changes on staging. Before release, we agree on the switch, final content sync, and rollback plan."],
  ["Will a redesign affect our Google rankings?", "Search visibility can change after launch. We preserve useful URLs where practical, map changed paths, and check redirects, internal links, and indexing to reduce avoidable disruption."],
  ["Can you keep our CMS and integrations?", "Where practical, yes. We test your current setup before recommending a move. For any integration in scope, we agree on the expected data flow and verify it on staging."],
  ["Will you rewrite our existing content?", "We review which pages need new copy and which can carry over. Copywriting can be included in the proposal, with clear ownership for reviews and approvals."],
  ["How much does a website redesign cost?", "The quote depends on unique templates, content, integrations, and migration work. Share your current URL and priorities so we can scope the right amount of work."],
  ["How long does a redesign take?", "We set the timeline after reviewing the page inventory, approvals, and launch dependencies. A refresh on the current CMS usually has fewer steps than a migration."],
] as const;

const eyebrow = "text-xs font-medium uppercase tracking-[0.18em] text-accent-data";
const heading = "text-balance font-display text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.08] tracking-[-0.045em] text-text";

export function WebsiteRedesign({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className="mx-auto max-w-[1360px] px-5 pt-28 pb-16 md:px-10 md:pt-36">
      <header className="grid items-center gap-10 pb-14 lg:grid-cols-[1.12fr_1fr] lg:gap-16 lg:pb-20">
        <div className="min-w-0">
          {breadcrumbs}
          <h1 className="text-balance font-display text-[clamp(2.2rem,4.6vw,4.5rem)] leading-[1.04] tracking-[-0.05em] text-text">
            Website Redesign Services for Better User Journeys and a{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              Well-Planned Launch.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Make your site easier to navigate, update, and use on a phone. We start with the pages and customer journeys that already matter to your business, then plan what to improve and how to launch it.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact/" variant="contrast">Discuss your redesign</ButtonLink>
            <ButtonLink href="#scope" variant="glass">See what’s included</ButtonLink>
          </div>
        </div>
        <Image src={redesign.image} width={1000} height={1000} sizes="(max-width: 540px) 88vw, 458px" loading="eager"
          alt="A cramped glass browser layout beside a redesigned version with room for content and a clear call to action"
          className="mx-auto h-auto w-[92%] max-w-[458px] rounded-3xl border border-border shadow-xl shadow-black/10" />
      </header>

      <section className="grid gap-6 rounded-3xl border border-border bg-surface-2 p-6 md:p-10 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <p className={eyebrow}>Scope Decision</p>
          <h2 className={`mt-3 ${heading}`}>
            Refresh the design or{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              rebuild the site?
            </span>
          </h2>
        </div>
        <dl className="divide-y divide-border">
          <div className="pb-5"><dt className="font-display text-xl">Refresh the existing site</dt><dd className="mt-2 leading-relaxed text-muted">Choose a focused refresh when your site runs well and your team can edit it, but key pages need clearer messaging, layout, or navigation.</dd></div>
          <div className="pt-5"><dt className="font-display text-xl">Rebuild or migrate</dt><dd className="mt-2 leading-relaxed text-muted">Consider a rebuild when outdated templates, platform limits, or fragile integrations make routine changes difficult.</dd></div>
        </dl>
      </section>

      <section id="scope" className="grid scroll-mt-24 gap-8 py-14 md:py-20 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
        <div>
          <p className={eyebrow}>Redesign Scope</p>
          <h2 className={`mt-3 ${heading}`}>
            What we{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              can redesign.
            </span>
          </h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">We use the audit to scope the pages, systems, and launch work your site needs.</p>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {services.map(([title, description]) => (
            <div key={title} className="py-5">
              <h3 className="font-display text-xl tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-surface-1 p-6 md:p-10">
        <p className={eyebrow}>URL &amp; SEO Inventory</p>
        <h2 className={`mt-3 ${heading}`}>
          Decide what happens to{" "}
          <span className="font-serif font-normal italic text-brand-gradient">
            each old page.
          </span>
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">We look at search visits, referrals, and enquiries before changing URLs. A simple page inventory makes each decision visible before launch.</p>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {decisions.map(([label, scenario, action]) => (
            <div key={label} className="rounded-2xl border border-border bg-surface-2 p-5">
              <h3 className="font-display text-2xl text-accent">{label}</h3>
              <p className="mt-3 font-medium">{scenario}</p>
              <p className="mt-2 leading-relaxed text-muted">{action}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid items-center gap-8 py-14 md:py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <Image src="/services/website-redesign-launch.webp" width={1050} height={700} sizes="(max-width: 1023px) 92vw, 550px"
          alt="Glass paths carrying old page routes into a redesigned browser window" className="h-auto w-full rounded-3xl border border-border" />
        <div>
          <p className={eyebrow}>Release Plan</p>
          <h2 className={`mt-3 ${heading}`}>
            How we launch{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              your redesign.
            </span>
          </h2>
          <ol className="mt-6 divide-y divide-border border-y border-border">
            {launch.map(([title, description]) => (
              <li key={title} className="py-4">
                <h3 className="font-display text-xl tracking-tight">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{description}</p>
              </li>
            ))}
          </ol>
          <Link href="/services/technical-seo/" className="mt-6 inline-flex items-center gap-2 font-medium text-accent hover:underline">Explore technical SEO <ArrowUpRight aria-hidden className="size-4" /></Link>
        </div>
      </section>

      <section className="border-y border-border py-12 md:py-16">
        <p className={eyebrow}>The Apex Standard</p>
        <h2 className={`mt-3 ${heading}`}>
          Why choose{" "}
          <span className="font-serif font-normal italic text-brand-gradient">
            Apex Codester?
          </span>
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted">Review the design, content, and migration decisions together. Your team sees the proposed layout, tests real tasks on staging, and knows who owns redirects, integrations, and launch checks before the switch.</p>
      </section>

      <section className="grid gap-8 py-14 md:grid-cols-[1fr_1.5fr] md:py-20">
        <div>
          <p className={eyebrow}>Questions</p>
          <h2 className={`mt-3 ${heading}`}>
            Website redesign{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              FAQs.
            </span>
          </h2>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                {question}<Plus aria-hidden className="size-5 shrink-0 text-accent transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-surface-2 p-6 md:p-10">
        <h2 className={heading}>
          Show us where your current site{" "}
          <span className="font-serif font-normal italic text-brand-gradient">
            falls short.
          </span>
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">Send your URL, the three pages you most want to improve, and any launch date you’re working toward.</p>
        <div className="mt-6"><ButtonLink href="/contact/" variant="contrast">Send your redesign brief</ButtonLink></div>
      </section>
    </article>
  );
}
