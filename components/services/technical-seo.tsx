import { ButtonLink } from "@/components/ui/button-link";
import { ArrowUpRight, Braces, Gauge, GitBranch, ScanSearch } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";

export const technicalSeo = {
  slug: "technical-seo",
  title: "Technical SEO Audits, Fixes & Site Health | Apex Codester",
  description: "Fix crawl, indexing and page speed issues with a technical SEO audit, a prioritized action plan and verified fixes. Request a site review from Apex Codester.",
  image: "/services/technical-seo-mint.webp",
};

const audit = [
  { icon: ScanSearch, title: "Crawling and indexing", body: "Compare a site crawl with Search Console and XML sitemaps. Review robots directives, noindex rules, canonical tags and duplicate URLs against the pages you want indexed." },
  { icon: Braces, title: "Rendering and structured data", body: "Compare the initial HTML and rendered page on key templates. Verify that crawlers can find main content and links, and validate eligible schema markup." },
  { icon: Gauge, title: "Page speed and Core Web Vitals", body: "Use available field data and lab tests to investigate slow loading, delayed interactions and layout shifts. Point developers to the templates and resources involved." },
  { icon: GitBranch, title: "Site architecture and migrations", body: "Trace links through navigation and category pages. Review orphan URLs, ecommerce filters, status codes and redirect chains. For a migration, map legacy URLs and test priority paths." },
];

const workflow = [
  ["Establish a baseline", "Agree on priority URLs and platform access. Record index coverage, crawl behavior and performance across representative templates."],
  ["Prioritize the fixes", "Group repeated symptoms by root cause. Each issue includes affected URLs, impact, ownership and a testable expected result."],
  ["Deploy and verify", "Implement the agreed fixes or work with your developers. Retest affected templates after launch and record which changes passed."],
] as const;

const questions = [
  ["What access do you need for a technical SEO audit?", "We can start with a public crawl. Read access to Google Search Console and analytics helps confirm which URLs matter and how Google sees them. We request staging, CMS or repository access only when the agreed scope requires it."],
  ["Can our developers implement the fixes?", "Yes. We provide a prioritized issue register with example URLs, reproduction steps, the expected behavior and a verification test. We can also scope implementation with your team."],
  ["Do you audit JavaScript and ecommerce sites?", "Yes. Where relevant, we check rendered links, canonical behavior across filter combinations, product and category templates, redirects and discoverability on platforms such as Shopify or Next.js."],
  ["Can you help before a redesign or domain migration?", "Yes. Share your new URL structure before launch so we can review redirect mapping, staging crawl rules, canonical tags and sitemaps. After launch, we retest redirects and priority pages."],
  ["Will technical fixes get every page indexed?", "We can verify that a page is accessible and sends the intended signals. Search engines decide which URLs to index. We monitor changes and investigate pages that still do not appear."],
] as const;

export function TechnicalSeo({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero
        breadcrumbs={breadcrumbs}
        title="Technical SEO Services for Better Crawling, Indexing and"
        accent="Site Performance"
        description="Find what keeps important pages from being discovered, interpreted or loaded quickly. We diagnose issues across templates, prioritize fixes and verify what ships."
        image={technicalSeo.image}
        action="Request a technical SEO audit"
        scopeLabel="See what we test"
      />

      <section aria-label="Common reasons to start a technical audit" className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
        {[
          ["Key pages are missing from search", "Start with indexing reports and crawl paths to your main URLs."],
          ["Traffic fell after a launch", "Check what changed in URL mapping, templates and redirects."],
          ["Pages feel slow or unstable", "Trace loading and layout issues back to shared page templates."],
        ].map(([title, body]) => (
          <div key={title} className="bg-surface-1 p-5 md:p-7">
            <h2 className="font-display text-lg">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </section>

      <section id="scope" className="grid scroll-mt-24 gap-7 py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-20">
        <div>
          <p className={seoEyebrow}>Audit coverage</p>
          <h2 className={`mt-3 ${seoHeading}`}>What a technical SEO audit checks</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">We test representative URLs across each important template, then estimate how widely each issue affects your site.</p>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {audit.map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex items-start gap-4 py-5 md:py-6">
              <Icon aria-hidden className="mt-1 size-5 shrink-0 text-accent-data" />
              <div>
                <h3 className="font-display text-xl tracking-tight">{title}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-muted">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-border bg-surface-2 p-6 md:p-10">
        <p className={seoEyebrow}>Sample finding</p>
        <h2 className={`mt-3 ${seoHeading}`}>A collection points to the wrong canonical</h2>
        <dl className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["Evidence", "A crawl shows that a collection meant for indexing names the main shop as its canonical. The sitemap and navigation still point to the collection."],
            ["Proposed fix", "Update the collection template so approved collections declare their own URLs. Review filter URLs separately based on which pages should appear in search."],
            ["Acceptance check", "Recrawl representative URLs. Confirm the approved collection returns a 200, declares the correct canonical and appears in the sitemap."],
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-border bg-surface-1 p-5">
              <dt className="font-display text-lg">{title}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid gap-8 py-14 md:grid-cols-2 md:gap-12 md:py-20">
        <div>
          <p className={seoEyebrow}>Why Apex Codester</p>
          <h2 className={`mt-3 ${seoHeading}`}>Give engineering a fix it can verify</h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">We translate crawl findings into tickets developers can reproduce and test. You get the issue register, implementation decisions and a record of post-release checks.</p>
          <Link href="/services/website-redesign/" className="mt-5 inline-flex items-center gap-2 font-medium text-accent hover:underline">Planning a website redesign? <ArrowUpRight aria-hidden className="size-4" /></Link>
        </div>
        <ol className="space-y-5 border-l border-border pl-4 md:pl-7">
          {workflow.map(([title, body]) => (
            <li key={title}>
              <h3 className="font-display text-xl tracking-tight">{title}</h3>
              <p className="mt-1 leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <SeoServiceFaq title="Technical SEO FAQs" questions={questions} />

      <section className="rounded-3xl border border-border bg-surface-1 p-6 md:p-10">
        <h2 className={seoHeading}>Show us what changed</h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">Share your site URL, the affected pages and any recent platform, template or URL changes. That gives us a place to start the investigation.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/contact/" variant="contrast">Discuss your technical SEO audit</ButtonLink>
          <ButtonLink href="/services/seo-management/" variant="glass">Explore SEO management</ButtonLink>
        </div>
        <Link href="/services/on-page-seo/" className="mt-5 inline-flex items-center gap-2 font-medium text-accent hover:underline">Explore on-page SEO <ArrowUpRight aria-hidden className="size-4" /></Link>
      </section>
    </article>
  );
}
