import { PageIntro } from "@/components/layout/page-intro";
import { services, servicesPage } from "@/content/services";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description: servicesPage.lede,
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow={servicesPage.eyebrow}
        title={`${servicesPage.title} ${servicesPage.titleAccent}`}
        lede={servicesPage.lede}
      />
      <div className="px-5 pb-24 md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.slug}
              className="group flex flex-col justify-between rounded-3xl border border-border bg-surface-1/90 p-7 shadow-[inset_0_1px_0_var(--highlight)] transition-all duration-200 hover:-translate-y-1 hover:border-white/25"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs tracking-[0.18em] text-muted">
                    0{index + 1}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-white/25 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>

                <h2 className="mt-5 font-display text-2xl font-medium tracking-[-0.03em] text-text md:text-3xl">
                  <Link href={`/services/${service.slug}`} className="hover:text-accent">
                    {service.label}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{service.summary}</p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {service.logos.map((logo) => (
                    <div
                      key={logo.name}
                      title={logo.name}
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-[#07080b]/80 p-1.5"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={logo.src}
                        alt={logo.name}
                        className="h-full w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>

                <ul className="mt-6 space-y-2 border-t border-border pt-5">
                  {service.items.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}`}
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
                  href={`/services/${service.slug}`}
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
