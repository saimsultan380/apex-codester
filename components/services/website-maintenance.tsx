import { ButtonLink } from "@/components/ui/button-link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const maintenance = {
  slug: "website-maintenance",
  title: "Website Maintenance Services, Updates & Care | Apex Codester",
  description: "Keep your website up to date with tested updates, backup restore checks and support for key forms and pages. Request a website care quote from Apex Codester.",
  headline: "Website Maintenance Services for a Reliable Site Your Customers Can Use",
  image: "/services/website-maintenance.webp",
} as const;

const coverage = [
  ["CMS and dependency updates", "Review supported versions and licenses. Test WordPress core, theme, plugin, or application updates against your agreed workflows."],
  ["Backup and recovery checks", "Confirm what the host or backup service saves, where copies live, and how to restore the site. Schedule a restore test where included."],
  ["Uptime and site health", "Agree on which URLs and services to monitor, who receives alerts, and when to escalate an issue."],
  ["Forms, bookings, and checkout", "Test the actions your customers rely on. For a form, check what the visitor sees and where the test enquiry is delivered."],
  ["Small content and layout edits", "Scope recurring text, imagery, and layout fixes within agreed support time. Quote new templates and integrations separately."],
  ["Change log and follow-up", "Record what changed, how it was checked, and any decision your team needs to make."],
] as const;

const report = [
  ["Contact form", "Test enquiry visible in the dashboard and confirmed by the receiving team."],
  ["Restore test", "Backup restored to staging. Priority pages and media checked before closing the test."],
  ["Plugin update", "Deferred on staging after a layout change. Production stays on the previous version pending review."],
] as const;

const faqs = [
  ["Can you take over a website another agency built?", "Yes, subject to an initial review. We check the platform, access, licenses, and recovery options. If the site needs repair before routine care can start, we’ll scope that work separately."],
  ["Do you maintain sites other than WordPress?", "We review the CMS or framework, hosting, source access, and integrations first. That tells us whether we can support the site and which updates or checks belong in the plan."],
  ["How often do you update the site?", "We agree on an update schedule based on your platform, dependencies, and trading calendar. Changes with compatibility risks may need separate staging tests or approval."],
  ["What if an update breaks something?", "We verify the problem and isolate the change. If the agreed rollback is safe, we use it and retest the affected journey. On sites that receive orders or enquiries, we check how to preserve new records before restoring data."],
  ["Do you offer emergency support?", "Tell us which outages are critical and what hours you need covered. The proposal specifies the support window, escalation route, and how urgent incidents are handled."],
  ["Are content edits included?", "Small edits can be included within the agreed support time. We confirm what counts as a routine edit and quote larger design or development changes separately."],
  ["How much does website maintenance cost?", "Pricing depends on the platform, update risk, key workflows, and support hours. Share your current URL and what you need covered so we can recommend a scope."],
] as const;

const eyebrow = "text-xs font-medium uppercase tracking-[0.18em] text-accent-data";
const heading = "text-balance font-display text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.08] tracking-[-0.045em] text-text";

export function WebsiteMaintenance({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className="mx-auto max-w-[1360px] px-5 pt-28 pb-16 md:px-10 md:pt-36">
      <header className="grid items-center gap-10 pb-14 lg:grid-cols-[1.12fr_1fr] lg:gap-16 lg:pb-20">
        <div className="min-w-0">
          {breadcrumbs}
          <h1 className="text-balance font-display text-[clamp(2.2rem,4.6vw,4.5rem)] leading-[1.04] tracking-[-0.05em] text-text">
            Website Maintenance Services for a{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              Reliable Live Site.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">Keep your live site running through software updates and everyday changes. We agree on what to maintain, test the journeys your customers rely on, and document how to recover if something goes wrong.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/contact/" variant="contrast">Request a maintenance quote</ButtonLink>
            <ButtonLink href="#scope" variant="glass">See what care can cover</ButtonLink>
          </div>
        </div>
        <Image src={maintenance.image} width={1000} height={1000} sizes="(max-width: 540px) 88vw, 458px" loading="eager"
          alt="Glass browser window with a mint status check and a violet wrench"
          className="mx-auto h-auto w-[92%] max-w-[458px] rounded-3xl border border-border shadow-xl shadow-black/10" />
      </header>

      <section className="grid overflow-hidden rounded-3xl border border-border bg-surface-1 md:grid-cols-2 md:divide-x md:divide-border">
        <div className="p-6 md:p-9">
          <h2 className="font-display text-2xl tracking-tight">Ongoing website care</h2>
          <p className="mt-3 max-w-lg leading-relaxed text-muted">Choose a recurring plan when you need someone to schedule updates, check backups, test key workflows, and keep a record of changes.</p>
        </div>
        <div className="border-t border-border p-6 md:border-t-0 md:p-9">
          <h2 className="font-display text-2xl tracking-tight">Help with a specific issue</h2>
          <p className="mt-3 max-w-lg leading-relaxed text-muted">If a form, page, or integration has stopped working, start with the affected URL and what changed recently. We’ll assess the issue and scope a repair.</p>
        </div>
      </section>

      <section id="scope" className="scroll-mt-24 py-14 md:py-20">
        <p className={eyebrow}>Coverage</p>
        <h2 className={`mt-3 ${heading}`}>
          What website maintenance{" "}
          <span className="font-serif font-normal italic text-brand-gradient">
            can cover.
          </span>
        </h2>
        <div className="mt-8 grid gap-x-10 border-t border-border md:grid-cols-2">
          {coverage.map(([label, detail]) => (
            <div key={label} className="border-b border-border py-6">
              <h3 className="font-display text-xl tracking-tight">{label}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-muted">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 rounded-3xl bg-surface-2 p-6 md:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className={eyebrow}>Transparent Logs</p>
          <h2 className={`mt-3 ${heading}`}>
            See what changed and{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              what passed.
            </span>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">A care report records the outcome of each check. If a change stays on staging, you’ll know why and what needs to happen next.</p>
        </div>
        <div className="rounded-2xl border border-border bg-surface-1 px-5 py-4">
          <h3 className="border-b border-border pb-3 text-sm font-medium text-accent-data">Illustrative care report</h3>
          <dl className="divide-y divide-border">
            {report.map(([item, result]) => (
              <div key={item} className="grid gap-2 py-4 sm:grid-cols-[1fr_2fr] sm:gap-4">
                <dt className="font-medium">{item}</dt>
                <dd className="text-sm leading-relaxed text-muted">{result}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="grid gap-8 py-14 md:grid-cols-[1fr_1.35fr] md:py-20">
        <div>
          <p className={eyebrow}>The Apex Standard</p>
          <h2 className={`mt-3 ${heading}`}>
            Why choose{" "}
            <span className="font-serif font-normal italic text-brand-gradient">
              Apex Codester?
            </span>
          </h2>
        </div>
        <ul className="space-y-5 leading-relaxed">
          <li className="flex gap-3"><Check aria-hidden className="mt-1 size-5 shrink-0 text-accent-data" /><p><strong>Set a clear starting point.</strong> We review hosting, access, backups, and known issues before recommending a care plan.</p></li>
          <li className="flex gap-3"><Check aria-hidden className="mt-1 size-5 shrink-0 text-accent-data" /><p><strong>Test the actions that matter.</strong> Agree on the forms, bookings, orders, or publishing tasks we’ll check after changes.</p></li>
          <li className="flex gap-3"><Check aria-hidden className="mt-1 size-5 shrink-0 text-accent-data" /><p><strong>Know who to contact.</strong> The scope identifies the support hours, approval contact, and escalation route for urgent issues.</p></li>
        </ul>
      </section>

      <section className="grid gap-8 border-t border-border py-14 md:grid-cols-[1fr_1.4fr] md:py-20">
        <div>
          <p className={eyebrow}>Questions</p>
          <h2 className={`mt-3 ${heading}`}>
            Website maintenance{" "}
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
          Tell us what your site needs to{" "}
          <span className="font-serif font-normal italic text-brand-gradient">
            keep running.
          </span>
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">Send your website URL, platform, and the tasks or issues you want covered. We’ll arrange access separately after agreeing on the scope.</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ButtonLink href="/contact/" variant="contrast">Discuss website care</ButtonLink>
          <Link href="/services/wordpress-development/" className="inline-flex items-center gap-2 font-medium text-accent hover:underline">Explore WordPress development <ArrowUpRight aria-hidden className="size-4" /></Link>
        </div>
      </section>
    </article>
  );
}
