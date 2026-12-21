"use client";

import { services } from "@/content/services";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface ServiceVisualMeta {
  glow: string;
  logos: { name: string; src: string }[];
}

const SERVICE_META: Record<string, ServiceVisualMeta> = {
  "web-development": {
    glow: "group-hover:border-[#6D5EF8]/45",
    logos: [
      { name: "Next.js", src: "/tech/nextjs-white.svg" },
      { name: "React", src: "/tech/react.svg" },
      { name: "TypeScript", src: "/tech/typescript.svg" },
      { name: "Tailwind CSS", src: "/tech/tailwind.svg" },
      { name: "WordPress", src: "/tech/wordpress.svg" },
    ],
  },
  "seo-management": {
    glow: "group-hover:border-accent-data/45",
    logos: [
      { name: "Google Analytics", src: "/tech/googleanalytics.svg" },
      { name: "Next.js", src: "/tech/nextjs-white.svg" },
      { name: "WordPress", src: "/tech/wordpress.svg" },
    ],
  },
  "content-writing": {
    glow: "group-hover:border-amber-400/45",
    logos: [
      { name: "WordPress", src: "/tech/wordpress.svg" },
      { name: "Shopify", src: "/tech/shopify.svg" },
      { name: "Custom", src: "/tech/custom.svg" },
    ],
  },
  "ecommerce-shopify": {
    glow: "group-hover:border-[#95BF47]/45",
    logos: [
      { name: "Shopify", src: "/tech/shopify.svg" },
      { name: "Stripe", src: "/tech/stripe.svg" },
      { name: "WordPress", src: "/tech/wordpress.svg" },
    ],
  },
  "business-solutions": {
    glow: "group-hover:border-sky-400/45",
    logos: [
      { name: "Supabase", src: "/tech/supabase.svg" },
      { name: "Firebase", src: "/tech/firebase.svg" },
      { name: "Node.js", src: "/tech/nodejs.svg" },
      { name: "Vercel", src: "/tech/vercel-white.svg" },
    ],
  },
  "ads-management": {
    glow: "group-hover:border-rose-400/45",
    logos: [
      { name: "Google Ads", src: "/tech/googleads.svg" },
      { name: "Meta", src: "/tech/meta.svg" },
      { name: "Google Analytics", src: "/tech/googleanalytics.svg" },
    ],
  },
};

export function Services() {
  return (
    <section id="services" className="px-5 py-24 md:px-10 md:py-28" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-data">Services</p>
            <h2
              id="services-title"
              className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.96] tracking-[-0.045em] text-text"
            >
              Six disciplines.{" "}
              <span className="font-serif font-normal italic text-brand-gradient">
                One studio.
              </span>
            </h2>
          </div>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-border bg-surface-1 px-5 py-2.5 text-sm font-medium text-text transition-colors hover:border-white/25 hover:bg-surface-2 md:self-auto"
          >
            <span>Explore all services</span>
            <ArrowUpRight className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text" />
          </Link>
        </div>

        {/* 6-Card Interactive Bento Grid */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const meta = SERVICE_META[service.slug] ?? {
              glow: "group-hover:border-accent/45",
              logos: [],
            };

            return (
              <article
                key={service.slug}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface-1/90 p-6 shadow-[inset_0_1px_0_var(--highlight)] transition-all duration-300 hover:-translate-y-1 hover:bg-surface-1 md:p-7 ${meta.glow}`}
              >
                <div>
                  {/* Card Top: Index Number */}
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs tracking-[0.18em] text-muted">
                      0{index + 1}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/20 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white/70" />
                  </div>

                  {/* Title & Summary */}
                  <Link href={`/services/${service.slug}`} className="mt-4 block">
                    <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-text transition-colors group-hover:text-white">
                      {service.label}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {service.summary}
                    </p>
                  </Link>

                  {/* Official Tech & Platform Logos */}
                  {meta.logos.length > 0 ? (
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {meta.logos.map((logo) => (
                        <div
                          key={logo.name}
                          title={logo.name}
                          className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-[#07080b]/75 p-1.5 transition-transform duration-200 hover:scale-110 hover:border-white/25"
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
                  ) : null}

                  {/* Deliverable Sub-service Links */}
                  <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-5">
                    {service.items.slice(0, 4).map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/services/${item.slug}`}
                          className="inline-block rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[0.72rem] text-muted transition-colors hover:border-white/25 hover:bg-white/[0.07] hover:text-text"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                    {service.items.length > 4 ? (
                      <li className="inline-flex items-center px-1.5 text-[0.72rem] text-muted">
                        +{service.items.length - 4} more
                      </li>
                    ) : null}
                  </ul>
                </div>

                {/* Card Footer CTA */}
                <div className="mt-6 pt-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-text/80 transition-colors hover:text-accent-data"
                  >
                    <span>View {service.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
