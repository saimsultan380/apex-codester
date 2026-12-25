import type { ReactNode } from "react";
import { WritingContact, WritingFaq, WritingHero, writingArticle, writingEyebrow, writingHeading } from "./writing-service-layout";

export const blogWriting = {
  slug: "blog-writing",
  title: "SEO Blog Writing Services for Brands | Apex Codester",
  description: "Publish search-led original blog posts with expert input, reliable sources and a clear next step for readers. Request a blog writing plan from Apex Codester.",
  image: "/services/blog-writing.webp",
};

const formats = [
  ["How-to articles", "Walk readers through a real task, with examples, common mistakes and a checklist or resource where useful."],
  ["Buying guides and comparisons", "Explain the options and trade-offs with verified criteria so readers can choose what fits their needs."],
  ["Expert articles and refreshes", "Interview a specialist or update existing posts with better evidence, current information and useful internal links."],
] as const;

const questions = [
  ["Can you suggest topics and target keywords?", "Yes. We can use customer questions, competitor coverage and search intent to propose topics. We check your existing URLs first so the new post has a distinct purpose."],
  ["How do you check specialist claims?", "We use credible sources and your approved materials. Drafts flag any technical claim or example that needs your specialist’s confirmation before publication."],
  ["What comes with the article?", "The agreed deliverables can include an outline, edited draft, source links, suggested metadata and internal links. Publishing or design can be scoped separately."],
  ["Can you refresh existing articles?", "Yes. We review the current search intent, the post’s useful material and anything that has gone out of date before proposing changes."],
] as const;

export function BlogWriting({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={writingArticle}>
      <WritingHero breadcrumbs={breadcrumbs} title="SEO Blog Writing Services for Articles Your Customers Can"
        accent="Find, Use and Trust" description="Publish articles that answer real questions. We research the topic, interview your specialists where useful, and turn what they know into a readable piece your team can approve and publish."
        image={blogWriting.image} action="Request a blog writing plan" scopeLabel="Explore article formats" />

      <section className="grid gap-6 rounded-3xl bg-surface-2 p-6 md:grid-cols-[0.8fr_1.2fr] md:p-10">
        <div><p className={writingEyebrow}>Sample outline</p><h2 className={`mt-3 ${writingHeading}`}>Why are two kitchen renovation quotes so different?</h2></div>
        <ol className="list-decimal space-y-3 rounded-2xl border border-border bg-surface-1 py-5 pr-5 pl-11 leading-relaxed">
          <li>Compare the work included in each quote.</li>
          <li>Separate fixed costs from allowances for cabinets and fixtures.</li>
          <li>Check who handles disposal and changes to scope.</li>
          <li>Use a side-by-side worksheet before choosing a contractor.</li>
        </ol>
      </section>

      <section id="scope" className="scroll-mt-24 py-14 md:py-20">
        <h2 className={writingHeading}>What we can write for your blog</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {formats.map(([title, body]) => (
            <div key={title} className="rounded-2xl border border-border bg-surface-1 p-6"><h3 className="font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></div>
          ))}
        </div>
      </section>

      <section className="mb-14 grid gap-6 border-y border-border py-8 md:mb-20 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
        <h2 className={writingHeading}>From editorial brief to approved draft</h2>
        <div className="space-y-4 leading-relaxed text-muted">
          <p><strong className="text-text">Confirm the question.</strong> Agree on the reader, the search intent, what your team can add and the next step to offer.</p>
          <p><strong className="text-text">Build the answer.</strong> Gather expert examples and supporting sources. Draft in short sections with headings that help readers find what they need.</p>
          <p><strong className="text-text">Prepare for publication.</strong> Resolve factual queries and deliver the edited article with search metadata, source notes and links agreed in the brief.</p>
        </div>
      </section>

      <WritingFaq title="Blog writing FAQs" questions={questions} />
      <WritingContact title="What question keeps coming up?" description="Send a few recurring customer questions or posts you want to improve. We’ll use them to scope an article or editorial batch."
        action="Discuss your blog brief" related={{ href: "/services/keyword-research/", label: "Explore keyword research" }} />
    </article>
  );
}
