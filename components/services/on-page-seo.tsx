import { ButtonLink } from "@/components/ui/button-link";
import { ArrowUpRight, FileSearch, Heading, Link2, ListChecks } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";

export const onPageSeo = {
  slug: "on-page-seo",
  title: "On-Page SEO Services for Key Landing Pages | Apex Codester",
  description: "Improve your key landing pages with search intent mapping, title tags, content edits, and internal linking. Request an on-page SEO review from Apex Codester.",
  image: "/services/on-page-seo.webp",
};

const scope = [
  { icon: FileSearch, title: "Keyword and search intent mapping", body: "Match priority URLs to the questions buyers ask. Flag pages targeting the same intent and decide which URL should lead." },
  { icon: Heading, title: "Title tags, descriptions and headings", body: "Write a distinct title and description for each page. Align the H1 and subheadings with the offer and the decision a visitor needs to make." },
  { icon: ListChecks, title: "Content and conversion improvements", body: "Fill gaps around scope, pricing factors, proof and next steps. Keep useful existing copy and flag pages that need a larger rewrite." },
  { icon: Link2, title: "Internal links and image context", body: "Link from relevant pages with descriptive anchor text. Review image alt text and add captions where they help visitors understand the work." },
];

const process = [
  ["Choose priority pages", "Start with service, product or category pages tied to leads or sales. Review search results, current queries and the purpose of each URL."],
  ["Approve page edits", "Review a URL-level edit sheet with proposed copy, metadata and link placements. We can publish agreed changes when CMS access is included."],
  ["Check what changes", "Track impressions, clicks and click-through rate for edited pages. Review organic enquiries or purchases where conversion tracking is available."],
] as const;

const questions = [
  ["What is included in an on-page SEO review?", "You receive a prioritized list of URLs, the search intent for each page, and proposed changes to titles, descriptions, headings, copy and internal links. We agree on the number of pages before starting."],
  ["Will you rewrite every page?", "Some pages need targeted edits. Others need a new outline or a fuller rewrite. The audit identifies which work each URL needs, and the proposal specifies the writing and publishing included."],
  ["Can you work on WordPress, Shopify or a custom site?", "Yes. We review your editor, templates and access first. We publish agreed edits where the CMS allows it or give your team implementation notes for template changes."],
  ["When can we expect to see results?", "Search engines need time to revisit changed pages. We compare performance after publication using a baseline and account for seasonality, search demand and changes elsewhere on the site."],
  ["How does on-page SEO differ from technical SEO?", "On-page SEO improves what a specific page says and how it guides visitors. Technical SEO handles issues such as crawling, indexing, redirects and rendering that can affect entire groups of pages."],
  ["Can you optimize existing pages before we create new content?", "Yes. We start with existing URLs that already serve a business goal. We recommend a new page when the search intent calls for a distinct offer or answer."],
] as const;

export function OnPageSeo({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero
        breadcrumbs={breadcrumbs}
        title="On-Page SEO Services That Turn More Search Visits Into"
        accent="Qualified Enquiries"
        description="Give buyers a clear reason to choose your page in search and contact you when they arrive. We improve titles, content and internal links on the pages that matter to your business."
        image={onPageSeo.image}
        action="Request an on-page SEO review"
        scopeLabel="Explore page improvements"
      />

      <section id="scope" className="scroll-mt-24 border-t border-border py-14 md:py-20">
        <p className={seoEyebrow}>Page optimization</p>
        <h2 className={`mt-3 ${seoHeading}`}>What we improve on each page</h2>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 md:mt-9">
          {scope.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-surface-1 p-6 md:p-8">
              <Icon aria-hidden className="size-6 text-accent-data" />
              <h3 className="mt-4 font-display text-xl tracking-tight">{title}</h3>
              <p className="mt-2 max-w-lg leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 rounded-3xl border border-border bg-surface-2 p-6 md:grid-cols-[0.8fr_1.2fr] md:p-10">
        <div>
          <p className={seoEyebrow}>Illustrative page edit</p>
          <h2 className={`mt-3 ${seoHeading}`}>Answer the buyer’s first question</h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">A warehouse manager needs to know how long installation will interrupt work. The revised page makes the service clear and explains how the project can be phased.</p>
        </div>
        <dl className="divide-y divide-border rounded-2xl border border-border bg-surface-1 px-5 md:px-7">
          <div className="py-5"><dt className={seoEyebrow}>Original heading</dt><dd className="mt-2 font-display text-xl">Quality flooring solutions for every space</dd></div>
          <div className="py-5"><dt className={seoEyebrow}>Revised heading</dt><dd className="mt-2 font-display text-xl">Epoxy flooring for active warehouses</dd></div>
          <div className="py-5"><dt className={seoEyebrow}>Supporting edits</dt><dd className="mt-2 leading-relaxed text-muted">Explain surface prep and curing time, link to a warehouse project and place the site assessment request below the installation details.</dd></div>
        </dl>
      </section>

      <section className="py-14 md:py-20">
        <p className={seoEyebrow}>How it works</p>
        <h2 className={`mt-3 ${seoHeading}`}>From search intent to published edits</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {process.map(([title, body], index) => (
            <li key={title} className="border-t border-border pt-5">
              <span aria-hidden className="text-sm font-medium text-accent-data">0{index + 1}</span>
              <h3 className="mt-3 font-display text-xl tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-14 grid gap-6 rounded-3xl bg-surface-2 p-6 md:mb-20 md:grid-cols-[0.85fr_1.15fr] md:p-10">
        <h2 className={seoHeading}>Why work with Apex Codester?</h2>
        <div className="space-y-4 leading-relaxed text-muted">
          <p><strong className="text-text">Priorities tied to the business.</strong> We agree on the enquiries or purchases each page should support before choosing what to edit.</p>
          <p><strong className="text-text">Copy and implementation in one plan.</strong> We give writers and developers the same URL-level brief so content edits, templates and internal links support each other.</p>
          <p><strong className="text-text">A record your team can use.</strong> You’ll know which URLs changed, what was published and which metrics to review next.</p>
        </div>
      </section>

      <SeoServiceFaq title="On-page SEO FAQs" questions={questions} />

      <section className="flex flex-wrap items-center justify-between gap-5 border-t border-border pt-9">
        <div>
          <h2 className="font-display text-2xl tracking-tight md:text-3xl">Which pages should we improve first?</h2>
          <p className="mt-2 text-muted">Send your site URL and the services or products you want more people to find.</p>
        </div>
        <ButtonLink href="/contact/" variant="contrast">Discuss your landing pages</ButtonLink>
        <nav aria-label="Related SEO services" className="flex w-full flex-wrap gap-x-6 gap-y-3 pt-3">
          <Link href="/services/technical-seo/" className="inline-flex items-center gap-2 font-medium text-accent hover:underline">Technical SEO <ArrowUpRight aria-hidden className="size-4" /></Link>
          <Link href="/services/keyword-research/" className="inline-flex items-center gap-2 font-medium text-accent hover:underline">Keyword research <ArrowUpRight aria-hidden className="size-4" /></Link>
          <Link href="/services/seo-management/" className="inline-flex items-center gap-2 font-medium text-accent hover:underline">All SEO services <ArrowUpRight aria-hidden className="size-4" /></Link>
        </nav>
      </section>
    </article>
  );
}
