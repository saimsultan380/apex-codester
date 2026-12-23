import { breadcrumbSchema, pageMetadata, serializeSchema } from "@/lib/seo";
import { PageIntro } from "@/components/layout/page-intro";
import { WorkIndex } from "@/components/work/work-index";
import { workPage } from "@/content/cases";

export const metadata = pageMetadata("/work/", "Selected Web Design & Software Projects", workPage.lede);

export default function WorkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: serializeSchema(breadcrumbSchema([{ name: "Work", path: "/work/" }])),
      }} />
      <PageIntro eyebrow={workPage.eyebrow} title={workPage.title} lede={workPage.lede} />
      <WorkIndex />
    </>
  );
}
