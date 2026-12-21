import { PageIntro } from "@/components/layout/page-intro";
import { WorkIndex } from "@/components/work/work-index";
import { workPage } from "@/content/cases";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description: workPage.lede,
};

export default function WorkPage() {
  return (
    <>
      <PageIntro eyebrow={workPage.eyebrow} title={workPage.title} lede={workPage.lede} />
      <WorkIndex />
    </>
  );
}
