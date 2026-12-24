import { OverviewHero } from "@/components/layout/overview-hero";
import { ButtonLink } from "@/components/ui/button-link";
import { breadcrumbSchema, pageMetadata, serializeSchema } from "@/lib/seo";
import { TechLogo } from "@/components/ui/tech-logo";
import { ServiceHeroGraphic } from "@/components/services/service-hero-graphic";
import { services, servicesPage } from "@/content/services";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const heroImage = "/services-hero.webp";

export const metadata = pageMetadata("/services/", "Web Development, SEO, Shopify & Marketing Services", servicesPage.lede, heroImage);

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: serializeSchema(breadcrumbSchema([{ name: "Services", path: "/services/" }])),
      }} />
      <div className="mx-auto max-w-[1440px] px-5 pb-16 md:px-10 md:pb-24">
        <OverviewHero eyebrow={servicesPage.eyebrow} title={servicesPage.title} accent={servicesPage.titleAccent} description={servicesPage.lede} image={heroImage}>
          <ButtonLink href="#service-directory" variant="contrast">Explore services</ButtonLink>
          <ButtonLink href="/contact/" variant="glass">Discuss your project</ButtonLink>
        </OverviewHero>

        <section aria-labelledby="service-directory" className="border-t border-border py-14 md:py-20">
          <h2 id="service-directory" className="scroll-mt-24 font-display text-3xl tracking-[-0.04em] md:text-4xl">Browse services by area</h2>
          <nav className="mt-7 flex flex-wrap gap-2" aria-label="Jump to a service area">
            {services.map((service) => (
              <a key={service.slug} href={`#${service.slug}`} className="rounded-full border border-border bg-surface-1 px-4 py-2 text-sm hover:border-accent hover:text-accent">
                {service.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="group scroll-mt-24 flex flex-col justify-between rounded-3xl border border-border bg-surface-1/90 p-7 shadow-[inset_0_1px_0_var(--highlight)] transition-all duration-200 hover:-translate-y-1 hover:border-text/25"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <ServiceHeroGraphic slug={service.slug} compact />
                    <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text" />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.03em] text-text md:text-3xl">
                    <Link href={`/services/${service.slug}/`} className="hover:text-accent">
                      {service.label}
                    </Link>
                  </h3>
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
        </section>

        <section className="grid gap-6 rounded-3xl border border-border bg-surface-2 p-6 md:p-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-3xl tracking-[-0.04em] md:text-4xl">Start with the problem you need to solve</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">Tell us what you want to improve, what you already have, and any deadlines. We’ll use that information to suggest a starting scope.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink href="/contact/" variant="contrast">Send a brief</ButtonLink>
            <ButtonLink href="/process/" variant="glass">See how we work</ButtonLink>
          </div>
        </section>
      </div>
    </>
  );
}
