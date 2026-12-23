import { breadcrumbSchema, pageMetadata, serializeSchema } from "@/lib/seo";
import { PageIntro } from "@/components/layout/page-intro";
import { ButtonLink } from "@/components/ui/button-link";
import { aboutPage } from "@/content/about";

export const metadata = pageMetadata("/about/", "About the Web Development & Growth Studio", aboutPage.lede);

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: serializeSchema(breadcrumbSchema([{ name: "About", path: "/about/" }])),
      }} />
      <PageIntro eyebrow={aboutPage.eyebrow} title={aboutPage.title} lede={aboutPage.lede} />
      <div className="px-5 pb-24 md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <p className="max-w-3xl font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.15] tracking-[-0.04em]">
            {aboutPage.story}
          </p>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {aboutPage.principles.map((item) => (
              <article key={item.title} className="rounded-3xl border border-border bg-surface-1 p-6">
                <h2 className="font-display text-2xl tracking-[-0.04em]">{item.title}</h2>
                <p className="mt-4 text-muted">{item.body}</p>
              </article>
            ))}
          </div>
          <section className="mt-20">
            <h2 className="font-display text-4xl tracking-[-0.04em]">{aboutPage.peopleTitle}</h2>
            <p className="mt-3 text-muted">{aboutPage.peopleNote}</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {aboutPage.people.map((person) => (
                <article key={person.name} className="rounded-3xl border border-dashed border-border p-6">
                  <h3 className="font-display text-2xl tracking-[-0.03em]">{person.name}</h3>
                  <p className="mt-2 text-sm text-accent">{person.role}</p>
                  <p className="mt-4 text-muted">{person.bio}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="mt-20 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted">City</p>
              <p className="mt-2 text-2xl">{aboutPage.city}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted">Team</p>
              <p className="mt-2 text-2xl">{aboutPage.team}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted">Time zone</p>
              <p className="mt-2 text-2xl">{aboutPage.timezone}</p>
            </div>
          </section>
          <div className="mt-12">
            <ButtonLink href="/contact/">Start a brief</ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
