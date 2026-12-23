import { breadcrumbSchema, pageMetadata, serializeSchema } from "@/lib/seo";
import { TechLogo } from "@/components/ui/tech-logo";
import { ServiceHeroGraphic } from "@/components/services/service-hero-graphic";
import { services, servicesPage } from "@/content/services";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = pageMetadata("/services/", "Web Development, SEO, Shopify & Marketing Services", servicesPage.lede);

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: serializeSchema(breadcrumbSchema([{ name: "Services", path: "/services/" }])),
      }} />
      <header className="mx-auto max-w-[1440px] px-5 pt-32 pb-14 md:px-10 md:pt-40">
        <p className="text-xs uppercase tracking-[0.2em] text-accent-data">{servicesPage.eyebrow}</p>
        <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.04] tracking-[-0.05em]">
          {servicesPage.title} <span className="block font-serif italic tracking-[-0.015em] text-brand-gradient">{servicesPage.titleAccent}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{servicesPage.lede}</p>
      </header>
      <div className="px-5 pb-24 md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col justify-between rounded-3xl border border-border bg-surface-1/90 p-7 shadow-[inset_0_1px_0_var(--highlight)] transition-all duration-200 hover:-translate-y-1 hover:border-text/25"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <ServiceHeroGraphic slug={service.slug} compact />
                  <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text" />
                </div>

                <h2 className="mt-5 font-display text-2xl font-medium tracking-[-0.03em] text-text md:text-3xl">
                  <Link href={`/services/${service.slug}/`} className="hover:text-accent">
                    {service.label}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{service.summary}</p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {service.logos.map((logo) => (
                    <div
                      key={logo.name}
                      title={logo.name}
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-border tech-icon-tile p-1.5"
                    >
                      <TechLogo src={logo.src} alt={logo.name} />
                    </div>
                  ))}
                </div>

                <ul className="mt-6 space-y-2 border-t border-border pt-5">
                  {service.items.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}/`}
                        className="flex items-center justify-between text-sm text-text/85 transition-colors hover:text-accent-data"
                      >
                        <span>{item.label}</span>
                        <span className="text-xs text-muted">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-2">
                <Link
                  href={`/services/${service.slug}/`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-accent-data hover:underline"
                >
                  <span>Explore {service.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
