import { ButtonLink } from "@/components/ui/button-link";
import { ArrowUpRight, Building2, MapPin, Route } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { SeoServiceFaq, SeoServiceHero, seoArticle, seoEyebrow, seoHeading } from "./seo-service-layout";

export const localSeo = {
  slug: "local-seo",
  title: "Local SEO Services for Maps & Search | Apex Codester",
  description: "Get found by nearby customers with Google Business Profile optimization, location pages, and citation cleanup. Request a local SEO review from Apex Codester.",
  image: "/services/local-seo.webp",
};

const businessTypes = [
  { icon: MapPin, title: "Storefronts", body: "Help customers find the right entrance, check opening hours and see how to book or visit." },
  { icon: Route, title: "Service-area businesses", body: "Show where you travel, what work you take on and how to request a quote." },
  { icon: Building2, title: "Multi-location businesses", body: "Give each eligible branch accurate information and a location page that routes customers to the right team." },
];

const scope = [
  ["Google Business Profile", "Review categories, business details, services, photos and booking links. Flag duplicate listings and address or service-area settings that need attention."],
  ["Location and service-area pages", "Publish useful local details such as coverage, hours, recent work and how to book. Connect each eligible profile to the most relevant page."],
  ["Local listings and citations", "Find inconsistent business names, addresses and phone numbers on relevant directories. Prioritize corrections where customers actually look."],
  ["Customer reviews", "Set up a consistent way to ask customers for honest feedback and assign responsibility for responding."],
  ["Calls, directions and enquiries", "Set a baseline for profile actions and organic visits. Compare those signals with booked appointments or accepted leads when tracking is available."],
] as const;

const questions = [
  ["Can we use local SEO without a storefront?", "Yes, if your business serves customers in person at their locations and meets Google’s eligibility rules. If customers do not visit your base, use the service-area settings and hide the address on the profile."],
  ["Do we need a location page for every town?", "Create a dedicated page when customers in that area need distinct information, such as branch hours, real projects or different coverage. One useful coverage page can serve several nearby towns."],
  ["Can you help with several branches?", "Yes. We review eligible branches and match each profile to the right location page, hours and contact route. We also flag information that belongs at brand level."],
  ["Can you guarantee a top position on Google Maps?", "No. Local results depend on factors such as relevance, distance and prominence. We focus on accurate information, useful pages and customer actions you can track."],
  ["What do you need to get started?", "Share your site URL, the cities you serve and your live Business Profile links. If the scope includes profile changes, we’ll ask for the appropriate access after reviewing them."],
] as const;

export function LocalSeo({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={seoArticle}>
      <SeoServiceHero
        breadcrumbs={breadcrumbs}
        title="Local SEO Services for Storefronts and Service Areas That Need"
        accent="More Enquiries"
        description="Help nearby customers find the right location, check your coverage and contact you with confidence. We improve your Google Business Profile, location pages and the listings people use to find you."
        image={localSeo.image}
        action="Request a local SEO review"
        scopeLabel="See what we improve"
      />

      <section className="rounded-3xl border border-border bg-surface-2 p-6 md:p-10">
        <h2 className={seoHeading}>How do customers reach you?</h2>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {businessTypes.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-border bg-surface-1 p-5">
              <Icon aria-hidden className="size-6 text-accent-data" />
              <h3 className="mt-3 font-display text-xl tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="scope" className="grid scroll-mt-24 gap-7 py-14 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-20">
        <div>
          <p className={seoEyebrow}>Local search coverage</p>
          <h2 className={`mt-3 ${seoHeading}`}>What we improve across Maps and Search</h2>
          <p className="mt-4 max-w-sm leading-relaxed text-muted">We check what someone sees from the first map result through to the right phone number, booking page or directions.</p>
        </div>
        <dl className="divide-y divide-border border-y border-border">
          {scope.map(([title, body]) => (
            <div key={title} className="grid gap-2 py-5 sm:grid-cols-[1fr_1.5fr] sm:gap-5">
              <dt className="font-display text-xl tracking-tight">{title}</dt>
              <dd className="leading-relaxed text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mb-14 grid gap-6 border-y border-border py-8 md:mb-20 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:py-12">
        <div>
          <p className={seoEyebrow}>Illustrative example</p>
          <h2 className={`mt-3 ${seoHeading}`}>One coverage page for a regional contractor</h2>
        </div>
        <div className="space-y-4 leading-relaxed text-muted">
          <p>A contractor with one base serves several towns. We verify travel limits with the dispatch team and publish them alongside the services, recent nearby work and a quote form that asks for the project location.</p>
          <p>We update the eligible Business Profile to reflect actual coverage and review whether requests come from the right areas. The business can use that information to refine the page as coverage changes.</p>
        </div>
      </section>

      <section className="mb-14 grid gap-5 rounded-3xl bg-surface-2 p-6 md:mb-20 md:grid-cols-2 md:p-10">
        <h2 className={seoHeading}>Why work with Apex Codester?</h2>
        <div className="space-y-4 leading-relaxed text-muted">
          <p><strong className="text-text">Work from verified business details.</strong> We confirm locations, hours, service limits and booking routes with your team before recommending edits.</p>
          <p><strong className="text-text">Connect profiles and website changes.</strong> We give you a single list of updates, with an owner for each profile, directory or page.</p>
          <p><strong className="text-text">Measure the outcomes you can verify.</strong> We report profile interactions and look for qualified enquiries, appointments or visits where your data supports them.</p>
        </div>
      </section>

      <SeoServiceFaq title="Local SEO FAQs" questions={questions} />

      <section className="border-t border-border pt-8">
        <h2 className={seoHeading}>Where do you want more local enquiries?</h2>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">Send the areas you serve and the services you want customers to find.</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <ButtonLink href="/contact/" variant="contrast">Discuss your local search goals</ButtonLink>
          <Link href="/services/keyword-research/" className="inline-flex items-center gap-2 font-medium text-accent hover:underline">Explore keyword research <ArrowUpRight aria-hidden className="size-4" /></Link>
        </div>
      </section>
    </article>
  );
}
