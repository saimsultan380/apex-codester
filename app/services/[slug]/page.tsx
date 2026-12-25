import { WebsiteMaintenance, maintenance } from "@/components/services/website-maintenance";
import { WebsiteRedesign, redesign } from "@/components/services/website-redesign";
import { WordPressDevelopment, wordpressDesign } from "@/components/services/wordpress-development";
import { CustomWebsiteDesign, customDesign } from "@/components/services/custom-website-design";
import { ResponsiveWebDesign, responsiveDesign } from "@/components/services/responsive-web-design";
import { OnPageSeo, onPageSeo } from "@/components/services/on-page-seo";
import { TechnicalSeo, technicalSeo } from "@/components/services/technical-seo";
import { LocalSeo, localSeo } from "@/components/services/local-seo";
import { KeywordResearch, keywordResearch } from "@/components/services/keyword-research";
import { LinkBuilding, linkBuilding } from "@/components/services/link-building";
import { SeoAuditStrategy, seoAuditStrategy } from "@/components/services/seo-audit-strategy";
import { MonthlySeoReports, monthlySeoReports } from "@/components/services/monthly-seo-reports";
import { ContentWriting, contentWriting } from "@/components/services/content-writing";
import { BlogWriting, blogWriting } from "@/components/services/blog-writing";
import { WebsiteCopywriting, websiteCopywriting } from "@/components/services/website-copywriting";
import { ProductDescriptions, productDescriptions } from "@/components/services/product-descriptions";
import { AdCopywriting, adCopywriting } from "@/components/services/ad-copywriting";
import { EcommerceShopify, ecommerceShopify } from "@/components/services/ecommerce-shopify";
import { ShopifyStoreSetup, shopifyStoreSetup } from "@/components/services/shopify-store-setup";
import { ShopifyThemeCustomisation, shopifyThemeCustomisation } from "@/components/services/shopify-theme-customisation";
import { ShopifyStoreManagement, shopifyStoreManagement } from "@/components/services/shopify-store-management";
import { EcommerceMarketing, ecommerceMarketing } from "@/components/services/ecommerce-marketing";
import { BusinessSolutions, businessSolutions } from "@/components/services/business-solutions";
import { CompanyRegistrationSupport, companyRegistrationSupport } from "@/components/services/company-registration-support";
import { TechnologySourcing, technologySourcing } from "@/components/services/technology-sourcing";
import { AdsManagement, adsManagement } from "@/components/services/ads-management";
import { GoogleAdsManagement, googleAdsManagement } from "@/components/services/google-ads-management";
import { MetaAdsManagement, metaAdsManagement } from "@/components/services/meta-ads-management";
import { SocialMediaAdvertising, socialMediaAdvertising } from "@/components/services/social-media-advertising";
import { EmailMarketing, emailMarketing } from "@/components/services/email-marketing";
import { breadcrumbSchema, pageMetadata, serializeSchema } from "@/lib/seo";
import { canonicalUrl } from "@/lib/site-url";
import { webGuides } from "@/components/services/web-guides";
import { searchGuides } from "@/components/services/search-guides";
import { ServiceHeroGraphic, serviceGroupHeroGrid } from "@/components/services/service-hero-graphic";
import { ButtonLink } from "@/components/ui/button-link";
import { TechLogo } from "@/components/ui/tech-logo";
import { briefs } from "@/content/service-briefs";
import { allServiceSlugs, getServiceGroup, getServiceItem, services } from "@/content/services";
import { site } from "@/content/site";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const guides = {
  ...webGuides,
  ...searchGuides,
};

const dedicatedPages = {
  [maintenance.slug]: { details: maintenance, Component: WebsiteMaintenance },
  [customDesign.slug]: { details: customDesign, Component: CustomWebsiteDesign },
  [wordpressDesign.slug]: { details: wordpressDesign, Component: WordPressDevelopment },
  [redesign.slug]: { details: redesign, Component: WebsiteRedesign },
  [responsiveDesign.slug]: { details: responsiveDesign, Component: ResponsiveWebDesign },
  [onPageSeo.slug]: { details: onPageSeo, Component: OnPageSeo },
  [technicalSeo.slug]: { details: technicalSeo, Component: TechnicalSeo },
  [localSeo.slug]: { details: localSeo, Component: LocalSeo },
  [keywordResearch.slug]: { details: keywordResearch, Component: KeywordResearch },
  [linkBuilding.slug]: { details: linkBuilding, Component: LinkBuilding },
  [seoAuditStrategy.slug]: { details: seoAuditStrategy, Component: SeoAuditStrategy },
  [monthlySeoReports.slug]: { details: monthlySeoReports, Component: MonthlySeoReports },
  [contentWriting.slug]: { details: contentWriting, Component: ContentWriting },
  [blogWriting.slug]: { details: blogWriting, Component: BlogWriting },
  [websiteCopywriting.slug]: { details: websiteCopywriting, Component: WebsiteCopywriting },
  [productDescriptions.slug]: { details: productDescriptions, Component: ProductDescriptions },
  [adCopywriting.slug]: { details: adCopywriting, Component: AdCopywriting },
  [ecommerceShopify.slug]: { details: ecommerceShopify, Component: EcommerceShopify },
  [shopifyStoreSetup.slug]: { details: shopifyStoreSetup, Component: ShopifyStoreSetup },
  [shopifyThemeCustomisation.slug]: { details: shopifyThemeCustomisation, Component: ShopifyThemeCustomisation },
  [shopifyStoreManagement.slug]: { details: shopifyStoreManagement, Component: ShopifyStoreManagement },
  [ecommerceMarketing.slug]: { details: ecommerceMarketing, Component: EcommerceMarketing },
  [businessSolutions.slug]: { details: businessSolutions, Component: BusinessSolutions },
  [companyRegistrationSupport.slug]: { details: companyRegistrationSupport, Component: CompanyRegistrationSupport },
  [technologySourcing.slug]: { details: technologySourcing, Component: TechnologySourcing },
  [adsManagement.slug]: { details: adsManagement, Component: AdsManagement },
  [googleAdsManagement.slug]: { details: googleAdsManagement, Component: GoogleAdsManagement },
  [metaAdsManagement.slug]: { details: metaAdsManagement, Component: MetaAdsManagement },
  [socialMediaAdvertising.slug]: { details: socialMediaAdvertising, Component: SocialMediaAdvertising },
  [emailMarketing.slug]: { details: emailMarketing, Component: EmailMarketing },
};

function getDedicatedPage(slug: string) {
  if (Object.hasOwn(dedicatedPages, slug)) {
    return dedicatedPages[slug as keyof typeof dedicatedPages];
  }
}

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allServiceSlugs().map((slug) => ({ slug }));
}

function resolvePage(slug: string) {
  const child = getServiceItem(slug);
  const group = child?.group ?? getServiceGroup(slug);
  if (!group) notFound();
  const brief = child ? briefs[child.item.slug] : undefined;
  const name = child?.item.label ?? group.label;
  const description = brief?.introduction ?? group.body;
  const guideSlug = child?.item.slug ?? group.slug;
  const guide = (guides as Partial<Record<string, React.ReactNode>>)[guideSlug];
  return { group, brief, guide, name, description, url: canonicalUrl(`/services/${slug}/`) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const dedicated = getDedicatedPage(slug)?.details;
  if (dedicated) {
    const metadata = pageMetadata(`/services/${slug}/`, dedicated.title, dedicated.description, dedicated.image);
    return {
      ...metadata,
      title: { absolute: dedicated.title },
      openGraph: { ...metadata.openGraph, title: dedicated.title },
    };
  }
  const { group, name, description } = resolvePage(slug);
  return pageMetadata(`/services/${slug}/`, name, description, `/services/${group.slug}.webp`);
}

const heading = "font-display text-[clamp(2rem,3.6vw,3.6rem)] leading-[1.06] tracking-[-0.04em]";
const section = "scroll-mt-20 border-t border-border py-14 md:py-20";
const eyebrow = "text-xs font-medium uppercase tracking-[0.16em] text-accent-data";

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const { group, brief, guide, name, description, url } = resolvePage(slug);
  const dedicated = getDedicatedPage(slug);
  const others = brief
    ? group.items.filter((item) => item.slug !== slug)
    : services.filter((entry) => entry.slug !== slug);
  const questions = brief
    ? [
        { q: "What will we receive?", a: brief.handover },
        { q: brief.question, a: brief.answer },
        { q: "How does the project run?", a: <ol className="list-decimal space-y-2 pl-5">{brief.steps.map((step) => <li key={step}>{step}</li>)}</ol> },
      ]
    : group.faqs;
  const breadcrumbs = [
    { name: "Services", path: "/services/" },
    ...(brief ? [{ name: group.label, path: `/services/${group.slug}/` }] : []),
    { name, path: `/services/${slug}/` },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name, description: dedicated?.details.description ?? description, url, serviceType: name,
        provider: { "@type": "Organization", name: site.name, url: canonicalUrl("/") } },
      breadcrumbSchema(breadcrumbs),
    ],
  };

  const breadcrumbNav = (
    <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap gap-2 text-sm text-muted">
      {breadcrumbs.slice(0, -1).map((crumb) => (
        <span key={crumb.path}>
          <Link href={crumb.path} className="hover:text-accent">{crumb.name}</Link>
          <span aria-hidden className="ml-2">/</span>
        </span>
      ))}
      <span aria-current="page" className="text-accent-data">{name}</span>
    </nav>
  );
  const structuredData = (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeSchema(schema) }} />
  );

  if (dedicated) {
    return (
      <>
        {structuredData}
        <dedicated.Component breadcrumbs={breadcrumbNav} />
      </>
    );
  }

  return (
    <article className="mx-auto max-w-[1360px] px-5 pt-28 pb-10 md:px-10 md:pt-36">
      {structuredData}
      <header className={serviceGroupHeroGrid}>
        <div className="min-w-0">
          {breadcrumbNav}
          <h1 className="font-display text-[clamp(2.1rem,5vw,4.8rem)] leading-[1.02] tracking-[-0.05em] text-balance [overflow-wrap:anywhere]">
            {(() => {
              const parts = name.trim().split(/\s+/);
              if (parts.length < 2) {
                return (
                  <span className="font-serif font-normal italic text-brand-gradient">
                    {name}
                  </span>
                );
              }
              const last = parts.pop();
              return (
                <>
                  {parts.join(" ")}{" "}
                  <span className="font-serif font-normal italic text-brand-gradient">
                    {last}
                  </span>
                </>
              );
            })()}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{description}</p>
          {!brief && (
            <ul className="mt-6 flex flex-wrap gap-3">
              {group.logos.map((logo) => (
                <li key={logo.name} className="inline-flex items-center gap-2 text-sm">
                  <TechLogo src={logo.src} alt="" size={18} />{logo.name}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact/" variant="contrast">Discuss your project</ButtonLink>
            <ButtonLink href="#scope" variant="glass">{brief ? "See what’s involved" : "Explore services"}</ButtonLink>
          </div>
        </div>
        <ServiceHeroGraphic slug={group.slug} />
      </header>

      <div id={brief ? "scope" : undefined} className="scroll-mt-20">
        {guide}
      </div>

      {!brief && (
        <section id="scope" className={section}>
          <p className={eyebrow}>{name}</p>
          <h2 className={`mt-3 ${heading}`}>
            Choose a{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              service.
            </span>
          </h2>
          <div className="mt-9 divide-y divide-border border-y border-border">
            {group.items.map((item) => (
              <Link key={item.slug} href={`/services/${item.slug}/`}
                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-7 md:grid-cols-[2fr_3fr_auto]">
                <h3 className="font-display text-2xl tracking-tight group-hover:text-accent">{item.label}</h3>
                <p className="col-start-1 leading-relaxed text-muted md:col-start-2">{briefs[item.slug].introduction}</p>
                <ArrowUpRight className="col-start-2 row-start-1 text-accent transition-transform group-hover:translate-x-1 md:col-start-3" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {!brief && (
        <section className="grid gap-10 rounded-3xl bg-surface-2 p-7 md:grid-cols-2 md:p-12">
          {[{ title: "What we deliver", items: group.deliverables }, { title: "Who we work with", items: group.idealFor }].map((list) => (
            <div key={list.title}>
              <h2 className="font-display text-2xl tracking-tight">{list.title}</h2>
              <ul className="mt-6 space-y-4">
                {list.items.map((line) => (
                  <li key={line} className="flex gap-3"><Check className="mt-1 size-5 shrink-0 text-accent-data" />{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      <section className="grid gap-8 py-16 md:grid-cols-[2fr_3fr] md:py-24">
        <div>
          <p className={eyebrow}>Questions</p>
          <h2 className={`mt-3 ${heading}`}>
            Before we{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              start.
            </span>
          </h2>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {questions.map(({ q, a }, index) => (
            <details key={q} open={index === 0} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-medium">
                {q}<Plus className="size-5 shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <div className="mt-4 max-w-2xl leading-relaxed text-muted">{a}</div>
            </details>
          ))}
        </div>
      </section>

      <nav aria-label="Related services" className={section}>
        <h2 className={heading}>{brief ? `More in ${group.label}` : "Other services"}</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {others.map((entry) => (
            <Link key={entry.slug} href={`/services/${entry.slug}/`}
              className="inline-flex items-center gap-3 rounded-full border border-border bg-surface-1 px-5 py-3 text-sm hover:border-accent">
              {entry.label}<ArrowUpRight className="size-4 shrink-0" />
            </Link>
          ))}
        </div>
      </nav>
    </article>
  );
}
