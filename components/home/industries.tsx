import {
  Building2,
  CreditCard,
  Globe,
  GraduationCap,
  ShoppingBag,
  Truck,
} from "lucide-react";

const INDUSTRIES = [
  {
    icon: CreditCard,
    name: "Fintech & Payments",
    summary:
      "Merchant portals, payment flows, and high-trust financial interfaces built for compliance and speed.",
    deliverables: ["Merchant Dashboards", "KYC & Onboarding", "Payment APIs"],
  },
  {
    icon: ShoppingBag,
    name: "E-commerce & D2C",
    summary:
      "High-converting Shopify Plus storefronts, custom headless checkouts, and retention marketing.",
    deliverables: ["Shopify Plus", "CRO & Speed", "ERP & Inventory Sync"],
  },
  {
    icon: Globe,
    name: "SaaS & B2B Platforms",
    summary:
      "Multi-tenant web applications, role-based dashboards, and subscription billing engineered to scale.",
    deliverables: ["Next.js & Node.js", "Auth & Billing", "API Architecture"],
  },
  {
    icon: Building2,
    name: "Real Estate & Construction",
    summary:
      "Authority websites, project showcases, and automated lead-capture funnels for contractors and studios.",
    deliverables: ["Portfolio Architecture", "Local SEO", "CRM Pipelines"],
  },
  {
    icon: GraduationCap,
    name: "EdTech & Coaching",
    summary:
      "Course platforms, student booking portals, and international acquisition campaigns.",
    deliverables: ["LMS & Booking", "Content Systems", "Paid Acquisition"],
  },
  {
    icon: Truck,
    name: "Logistics & Fleet",
    summary:
      "Booking engines, fleet dispatch portals, and real-time operational workflows for service operators.",
    deliverables: ["Booking Engines", "Dispatch Portals", "Automated Alerts"],
  },
] as const;

export function Industries() {
  return (
    <section
      id="industries"
      className="border-t border-border px-5 py-24 md:px-10 md:py-28"
      aria-labelledby="industries-title"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent-data">
              Industries
            </p>
            <h2
              id="industries-title"
              className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[0.96] tracking-[-0.045em] text-text"
            >
              Domain depth across{" "}
              <span className="font-serif font-normal italic text-brand-gradient">
                key verticals.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted md:text-base">
            We adapt architecture, compliance, and acquisition strategy to the
            commercial realities of your industry.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.name}
                className="flex flex-col justify-between rounded-3xl border border-border bg-surface-1/90 p-6 shadow-[inset_0_1px_0_var(--highlight)] transition-colors duration-200 hover:border-white/20 md:p-7"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-accent-data">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-medium tracking-[-0.03em] text-text">
                    {item.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.summary}
                  </p>
                </div>

                <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-4">
                  {item.deliverables.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[0.7rem] text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
