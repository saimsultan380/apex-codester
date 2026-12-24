import { ButtonLink } from "@/components/ui/button-link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const wordpressDesign = {
  slug: "wordpress-development",
  title: "Custom WordPress Development & CMS Migration | Apex Codester",
  description: "Build an editable WordPress website with custom themes, reusable blocks, and a tested migration plan. Request a scoped quote for your next WordPress project.",
  headline: "Custom WordPress Development for Teams That Need to Publish With Confidence",
  image: "/services/wordpress-development.webp",
} as const;

const services = [
  ["Custom WordPress themes", "Turn approved designs into responsive page templates with shared typography, spacing, and navigation."],
  ["Gutenberg blocks and patterns", "Give editors reusable sections for calls to action, testimonials, and service pages. Limit the settings that can break a layout."],
  ["Structured content and editor roles", "Set up fields for case studies, locations, or team profiles. Give contributors and publishers the access their work requires."],
  ["Plugins and integrations", "Review plugin dependencies and connect the forms, CRM, or booking tools in scope. Test how records move between systems."],
  ["WordPress migration", "Move agreed pages, posts, media, and metadata. Map changed URLs and check the most important pages and forms after launch."],
  ["Performance and handover", "Test key templates on mobile, review large media and scripts, and show your team how to publish on staging."],
] as const;

const faqs = [
  ["Can our team update pages without a developer?", "Yes. We build reusable blocks and editable fields around the changes you make most often. Your editors try those changes on staging before handover."],
  ["Can you build WordPress from our Figma files?", "Yes. We review the layouts, mobile states, components, and content needs first. We then scope the theme and identify any design details that need clarification."],
  ["Can you work on an existing WordPress site?", "We start with the theme, plugins, hosting, and editing workflow. That review helps us decide whether a targeted fix or a larger rebuild fits your goals."],
  ["What happens to our search URLs during migration?", "We keep valuable URLs where practical. When a URL changes, we map it to a relevant replacement and test redirects, canonicals, and internal links."],
  ["How much does WordPress development cost?", "The quote depends on the number of templates, block designs, integrations, and the amount of content to move. Share your URL and priority workflows to get a scoped estimate."],
  ["How long does a WordPress build take?", "We confirm timing after reviewing the design, content inventory, integrations, and approval schedule. Migration projects also need time for a sample import and launch checks."],
  ["Can you support the site after launch?", "We can scope WordPress maintenance separately. Agree on who owns hosting, backups, plugin licenses, and updates during handover."],
] as const;

const eyebrow = "text-xs font-medium uppercase tracking-[0.18em] text-accent-data";
const heading = "text-balance font-display text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.08] tracking-[-0.045em] text-text";

export function WordPressDevelopment({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className="mx-auto max-w-[1360px] px-5 pt-28 pb-16 md:px-10 md:pt-36">
      <header className="grid items-center gap-10 pb-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pb-20">
        <div className="min-w-0">
          {breadcrumbs}
          <h1 className="text-balance font-display text-[clamp(2.2rem,4.6vw,4.5rem)] leading-[1.04] tracking-[-0.05em] text-text">
            Custom WordPress Development for Teams That Need to{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              Publish With Confidence.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Give your team an editable WordPress site they can run day to day. We build the theme, blocks, and content workflows around what you publish, then test them with the people who use them.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact/" variant="contrast">Request a WordPress quote</ButtonLink>
            <ButtonLink href="#scope" variant="glass">See what we build</ButtonLink>
          </div>
        </div>
        <Image src={wordpressDesign.image} width={1000} height={1000} sizes="(max-width: 540px) 88vw, 458px" loading="eager"
          alt="Violet glass website editor with a movable mint content block" className="mx-auto h-auto w-[92%] max-w-[458px] rounded-3xl border border-border shadow-xl shadow-black/10" />
      </header>

      <section className="grid gap-8 rounded-3xl border border-border bg-surface-2 p-6 md:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className={eyebrow}>Editorial Workflow</p>
          <h2 className={`mt-3 ${heading}`}>
            What can your team{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              publish on its own?
            </span>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">Imagine adding a case study once. WordPress uses the same entry on the project page and in the portfolio, so your team can update the details in one place.</p>
        </div>
        <dl className="divide-y divide-border rounded-2xl border border-border bg-surface-1 px-5 py-2">
          {[
            ["Your editor enters", "Project name, client, service, photos, and a short summary."],
            ["WordPress displays", "A portfolio card and a full project page using your approved templates."],
            ["Your reviewer checks", "A preview of the page, image captions, and the enquiry link before publishing."],
          ].map(([title, description]) => (
            <div key={title} className="grid gap-2 py-4 sm:grid-cols-[1fr_1.6fr] sm:gap-4">
              <dt className="font-medium text-accent">{title}</dt>
              <dd className="text-sm leading-relaxed text-muted">{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="scope" className="scroll-mt-24 py-14 md:py-20">
        <p className={eyebrow}>What We Build</p>
        <h2 className={`mt-3 ${heading}`}>
          WordPress development{" "}
          <span className="font-serif font-normal italic text-brand-gradient">
            services.
          </span>
        </h2>
        <div className="mt-8 grid gap-x-10 border-t border-border md:grid-cols-2">
          {services.map(([title, description]) => (
            <div key={title} className="border-b border-border py-6">
              <h3 className="font-display text-xl tracking-tight">{title}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid items-center gap-8 rounded-3xl border border-border bg-surface-1 p-6 md:p-10 lg:grid-cols-2">
        <Image src="/services/wordpress-migration.webp" width={1050} height={700} sizes="(max-width: 1023px) 90vw, 575px"
          alt="Glass document cards moving between trays beside a green check mark" className="h-auto w-full rounded-2xl" />
        <div>
          <p className={eyebrow}>Safe Migration</p>
          <h2 className={`mt-3 ${heading}`}>
            Move your content{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              with a plan.
            </span>
          </h2>
          <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed text-muted">
            <li>Inventory priority URLs, posts, media, and integrations.</li>
            <li>Import a sample on staging and compare content, links, and metadata.</li>
            <li>Confirm the final sync, redirect map, and rollback plan before switching.</li>
            <li>Check search landing pages, forms, and analytics after launch.</li>
          </ol>
          <Link href="/services/technical-seo/" className="mt-6 inline-flex items-center gap-2 font-medium text-accent hover:underline">Explore technical SEO <ArrowUpRight aria-hidden className="size-4" /></Link>
        </div>
      </section>

      <section className="grid gap-8 py-14 md:grid-cols-[1fr_1.4fr] md:py-20">
        <div>
          <p className={eyebrow}>The Apex Standard</p>
          <h2 className={`mt-3 ${heading}`}>
            Why build with{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              Apex Codester?
            </span>
          </h2>
        </div>
        <ul className="space-y-5">
          <li className="flex gap-3"><Check aria-hidden className="mt-1 size-5 shrink-0 text-accent-data" /><p><strong>Try your real publishing workflow.</strong> Create a draft, replace an image, and send a preview on staging before release.</p></li>
          <li className="flex gap-3"><Check aria-hidden className="mt-1 size-5 shrink-0 text-accent-data" /><p><strong>Know how the site is put together.</strong> Review the theme, plugin dependencies, and ownership of accounts during handover.</p></li>
          <li className="flex gap-3"><Check aria-hidden className="mt-1 size-5 shrink-0 text-accent-data" /><p><strong>Plan what happens after launch.</strong> Agree on who can publish, who handles updates, and what to do when a change needs to be rolled back.</p></li>
        </ul>
      </section>

      <section className="grid gap-8 border-t border-border py-14 md:grid-cols-[1fr_1.4fr] md:py-20">
        <div>
          <p className={eyebrow}>Questions</p>
          <h2 className={`mt-3 ${heading}`}>
            WordPress development{" "}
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
          Show us what your WordPress site{" "}
          <span className="font-serif font-normal italic text-brand-gradient">
            needs to do.
          </span>
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">Share your URL, the pages you need to edit, and any tools or content that must carry over.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/contact/" variant="contrast">Send a WordPress brief</ButtonLink>
          <ButtonLink href="/services/website-maintenance/" variant="glass">Explore website maintenance</ButtonLink>
        </div>
      </section>
    </article>
  );
}
