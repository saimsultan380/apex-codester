import { breadcrumbSchema, pageMetadata, serializeSchema } from "@/lib/seo";
import { PageIntro } from "@/components/layout/page-intro";
import { ButtonLink } from "@/components/ui/button-link";
import { processPage } from "@/content/about";
import { processSection } from "@/content/home";

export const metadata = pageMetadata("/process/", "Our Web Design and Development Process", processPage.lede);

export default function ProcessPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: serializeSchema(breadcrumbSchema([{ name: "Process", path: "/process/" }])),
      }} />
      <PageIntro eyebrow={processPage.eyebrow} title={processPage.title} lede={processPage.lede} />
      <div className="px-5 pb-24 md:px-10">
        <ol className="mx-auto max-w-[1440px] border-t border-border">
          {processSection.steps.map((step, index) => (
            <li key={step.name} className="grid gap-6 border-b border-border py-10 lg:grid-cols-[8rem_1fr_1fr]">
              <p className="text-sm text-accent">0{index + 1}</p>
              <div>
                <h2 className="font-display text-4xl tracking-[-0.04em]">{step.name}</h2>
                <p className="mt-4 max-w-md text-lg text-muted">{step.sentence}</p>
                <p className="mt-6 text-sm text-text">{processPage.yourPart[index]}</p>
              </div>
              <ul className="flex flex-wrap content-start gap-2 lg:justify-end">
                {step.deliverables.map((item) => (
                  <li key={item} className="rounded-full border border-border px-3 py-1 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-12 max-w-[1440px]">
          <ButtonLink href="/contact/">Start a brief</ButtonLink>
        </div>
      </div>
    </>
  );
}
