import { ArrowUpRight, FileText, LayoutTemplate, Megaphone, Package } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { WritingContact, WritingFaq, WritingHero, writingArticle, writingEyebrow, writingHeading } from "./writing-service-layout";

export const contentWriting = {
  slug: "content-writing",
  title: "Content Writing for Websites, Stores & Ads | Apex Codester",
  description: "Get website copy, search-led articles, product descriptions, and ad copy built around customer questions and credible proof. Plan content with Apex Codester.",
  image: "/services/content-writing-hero-square.webp",
} as const;

const offers = [
  { icon: FileText, href: "/services/blog-writing/", title: "Blog writing", body: "Publish useful articles built around customer questions, expert input and a clear next step." },
  { icon: LayoutTemplate, href: "/services/website-copywriting/", title: "Website copywriting", body: "Explain your offer on homepages, service pages and landing pages. Give visitors the proof they need to act." },
  { icon: Package, href: "/services/product-descriptions/", title: "Product descriptions", body: "Help shoppers compare products with accurate benefits, specifications and variant details." },
  { icon: Megaphone, href: "/services/ad-copywriting/", title: "Ad copywriting", body: "Give search and social ads distinct messages to test, with clear links back to the landing page offer." },
];

const questions = [
  ["How do you learn our brand voice?", "We review existing materials and listen to how your team talks to customers. We agree on a sample or voice notes before handing off a full set of drafts."],
  ["Do you include SEO?", "We use search intent where it supports the assignment. For eligible website pages and articles, we can include suggested titles, descriptions and internal links in the agreed scope."],
  ["How do revisions and approvals work?", "The proposal lists the review rounds and deliverables. We ask for consolidated feedback and flag claims that need approval from a subject expert."],
  ["Can you work with our designer or marketing team?", "Yes. We can fit copy into existing layouts, coordinate with the page designer or hand it off in the file format and fields your marketing team uses."],
] as const;

export function ContentWriting({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={writingArticle}>
      <WritingHero breadcrumbs={breadcrumbs} title="Content Writing Services for Websites, Ecommerce and"
        accent="Paid Campaigns That Sell"
        description="Turn what your team knows into copy customers can use. We write website pages, articles, product descriptions and ads that answer buyer questions and make the next step clear."
        image={contentWriting.image} group={contentWriting.slug} action="Discuss your content project" scopeLabel="Explore writing services" />

      <section id="scope" className="scroll-mt-24 border-t border-border py-14 md:py-20">
        <p className={writingEyebrow}>Writing services</p>
        <h2 className={`mt-3 ${writingHeading}`}>Choose what you need to publish</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {offers.map(({ icon: Icon, href, title, body }) => (
            <Link key={href} href={href} className="group block rounded-2xl border border-border bg-surface-1 p-6 transition-colors hover:border-accent md:p-8">
              <div className="flex items-center justify-between gap-4">
                <Icon aria-hidden className="size-6 text-accent-data" /><ArrowUpRight aria-hidden className="size-5 text-accent" />
              </div>
              <h3 className="mt-4 font-display text-2xl tracking-tight group-hover:text-accent">{title}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-muted">{body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-14 grid gap-7 rounded-3xl bg-surface-2 p-6 md:mb-20 md:grid-cols-[0.8fr_1.2fr] md:p-10">
        <div><p className={writingEyebrow}>How we work</p><h2 className={`mt-3 ${writingHeading}`}>Work from the questions buyers ask</h2></div>
        <ol className="grid gap-4">
          {[
            ["Collect the source material", "Share product demos, sales questions, specifications and brand guidelines. We identify the details readers will need."],
            ["Outline and draft", "Agree on the audience, format, message and next step. Draft around verified claims and flag anything that still needs approval."],
            ["Review and hand off", "Apply consolidated feedback and deliver copy in the agreed format, ready for your designer, editor or campaign manager."],
          ].map(([title, body]) => (
            <li key={title} className="border-b border-border pb-4 last:border-0 last:pb-0"><h3 className="font-display text-xl">{title}</h3><p className="mt-1 leading-relaxed text-muted">{body}</p></li>
          ))}
        </ol>
      </section>

      <WritingFaq title="Content writing FAQs" questions={questions} />
      <WritingContact title="What do you need to write next?" description="Share the offer, the audience and where the content will go. We’ll agree on the deliverables and review process."
        action="Start a writing brief" related={{ href: "/services/", label: "Explore all services" }} />
    </article>
  );
}
