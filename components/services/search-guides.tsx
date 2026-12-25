import { NextStep, Pathway, Story, type Guides } from "./guide";

export const searchGuides = {
  "seo-management": <>
    <Story title="Where does search stop working for you?">
      <p>A missing page, a weak search result and a busy page that generates no sales each need a different investigation. We start with a service that matters commercially and trace how someone could discover it, understand the offer and make contact.</p>
      <p>Where your reporting allows it, we compare search data with actual enquiries. If visitors consistently ask for work outside your service area, we look at geographic intent and page copy before recommending more content.</p>
      <NextStep href="/services/on-page-seo/">Improve the pages customers already find</NextStep>
      <NextStep href="/services/technical-seo/">Investigate crawl, indexing and speed issues</NextStep>
    </Story>
    <Pathway title="From a search query to a sales conversation" stages={[
      ["Discovery", "Which questions bring the right people into search results?"],
      ["Visibility", "Which URL appears, and does its title explain the offer?"],
      ["Decision", "Can a visitor see availability, evidence and next steps?"],
      ["Feedback", "Which enquiries did sales accept, and why?"],
    ]} />
  </>,
} satisfies Guides;
