import { Matrix, NextStep, Pathway, Sample, Story, type Guides } from "./guide";

export const searchGuides = {
  "seo-management": <>
    <Story title="Where does search stop working for you?">
      <p>A missing page, a weak search result and a busy page that generates no sales each need a different investigation. We start with a service that matters commercially and trace how someone could discover it, understand the offer and make contact.</p>
      <p>Where your reporting allows it, we compare search data with actual enquiries. If visitors consistently ask for work outside your service area, we look at geographic intent and page copy before recommending more content.</p>
    </Story>
    <Pathway title="From a search query to a sales conversation" stages={[
      ["Discovery", "Which questions bring the right people into search results?"],
      ["Visibility", "Which URL appears, and does its title explain the offer?"],
      ["Decision", "Can a visitor see availability, evidence and next steps?"],
      ["Feedback", "Which enquiries did sales accept, and why?"],
    ]} />
  </>,
  "on-page-seo": <>
    <Sample title="Page edit · Commercial flooring">
      <p>Original heading</p><blockquote>Quality solutions for every space</blockquote>
      <p>Proposed heading</p><blockquote>Epoxy flooring for working warehouses</blockquote>
      <p>The second version names the material and the environment. The next section should answer the question a warehouse manager is likely to ask first. How long will the loading area be out of use?</p>
    </Sample>
    <Story title="Build the page around a buying decision">
      <p>We compare current search queries with the questions answered on the page. If customers repeatedly search for installation time, we ask the installer which factors change that estimate. The answer belongs near the project description, with links to preparation guidance and a relevant job.</p>
      <p>We check that the title, main heading and opening paragraph describe the same service. After publication we review which queries lead to the page, how often people click and whether the enquiry mix has changed.</p>
      <NextStep href="/services/website-copywriting/">See how we write service pages</NextStep>
    </Story>
  </>,
  "technical-seo": <>
    <Story title="Why does the wrong URL appear in search?">
      <p>Imagine a collection that opens through a clean URL, a campaign link and several sorting options. Your navigation points to one version while the sitemap lists another. We compare the response, rendered content, canonical reference and internal links for each version before proposing a fix.</p>
      <p>Some filtered pages deserve a permanent home. A collection of waterproof hiking boots may answer a distinct customer need. A price sort generally changes the order of the same products. We review those cases separately with the catalog team.</p>
    </Story>
    <Matrix title="Inside a technical issue ticket" columns={["Evidence", "Investigation", "Acceptance test"]} rows={[
      ["Missing links", "Product cards appear only after a visitor presses a filter button.", "A crawl from the collection reaches the intended product links."],
      ["Wrong canonical", "A shared template points every collection to the main shop.", "Each approved collection references its intended URL in the rendered page."],
      ["Layout movement", "A late promotional banner pushes the first product row down.", "The banner reserves space across tested screen sizes and loading conditions."],
    ]} />
    <Story title="Give engineering a reproducible fix">
      <p>We group symptoms by template and estimate how many important pages each change affects. A developer gets a failing URL, a working comparison, a proposed change and a test. We separate a successful deployment from later changes in crawling or indexing, which have their own timeline.</p>
    </Story>
  </>,
  "local-seo": <>
    <Matrix title="What belongs on a local service page?" columns={["Visitor question", "Useful evidence", "Where it belongs"]} rows={[
      ["Do you serve my area?", "A confirmed coverage boundary and exceptions for travel.", "Near the quote request and on the coverage page."],
      ["Have you done this nearby?", "A local project with permission to share photographs and scope.", "Beside the relevant service description."],
      ["Who will answer?", "A current phone number, opening hours and booking route.", "On the location page and the matching business profile."],
    ]} />
    <Story title="One address, several service areas">
      <p>A contractor may work across a region from a single base. We ask dispatch which places the team actually visits, where travel rules change and which jobs are typical in each area. We use those answers to decide where a dedicated page would help.</p>
      <p>For businesses with several branches, we compare profile details with the website and test where calls and forms arrive. Reports separate a direction request or phone tap from a confirmed appointment when booking records are available.</p>
      <NextStep href="/services/keyword-research/">Map demand across locations</NextStep>
    </Story>
  </>,
  "keyword-research": <>
    <Story title="Which searches deserve separate pages?">
      <p>Start with two phrases your sales team uses interchangeably. We look at what people actually encounter for each search. If the same types of pages answer both, one strong destination may cover them. If one search calls for a tutorial and the other for a quote, the reader needs two different experiences.</p>
    </Story>
    <Matrix title="Sample keyword map for a payroll product" columns={["Search", "Likely decision", "Destination and next action"]} rows={[
      ["How to run payroll", "Understand the steps and information required.", "A practical guide with a downloadable preparation checklist."],
      ["Payroll software pricing", "Estimate the monthly cost for a particular team size.", "A pricing page with worked examples and a quote option."],
      ["Move payroll providers", "Find out whether historical records can be transferred.", "A migration page covering data formats and a consultation."],
    ]} />
    <Story title="How we set the publishing order">
      <p>We weigh relevance to the offer, existing visibility, demand and the evidence available to write a useful answer. A narrow migration query may come first if your team already has a documented process and those visitors are ready to speak with sales.</p>
      <NextStep href="/services/blog-writing/">Turn a research topic into an article</NextStep>
    </Story>
  </>,
  "link-building": <>
    <Story title="What would make an editor cite you?">
      <p>A trade publication writing about warehouse flooring may need a comparison of cure times under different temperatures. An installer with licensed photographs, recorded conditions and permission to share the results has something an editor can evaluate.</p>
      <p>We review the source material together. Where the evidence is thin, we narrow the claim or choose a different resource. We also look for existing mentions where a link would help readers locate the original work.</p>
    </Story>
    <Sample title="Example pitch to a trade editor">
      <blockquote>Your article covers how to choose a coating. Would a comparison of reopening times help readers plan the installation?</blockquote>
      <p>The follow-up would link to the comparison, identify who collected the information and explain the conditions under which it applies. Editors can then judge whether the resource belongs in the article.</p>
    </Sample>
    <Story title="How we evaluate a placement">
      <p>We record the publication, audience, destination, context and date. A mention in a specialist guide may send a small number of highly relevant readers. We look at those visits and subsequent actions where measurable, alongside the record of outreach and responses.</p>
    </Story>
  </>,
  "seo-audit-strategy": <>
    <Pathway title="Investigating an organic traffic drop" stages={[
      ["Validate", "Check whether analytics collection or consent settings changed."],
      ["Isolate", "Compare markets, devices, landing pages and query groups."],
      ["Reproduce", "Trace the affected pages to a release, template or change in demand."],
      ["Prioritize", "Assign an owner and define how to verify the correction."],
    ]} />
    <Story title="What gets fixed first?">
      <p>Suppose product pages lost search visits after a theme release while the blog stayed steady. We would inspect affected product templates and compare them with a healthy example. A site-wide content rewrite would be difficult to justify from that pattern alone.</p>
      <p>The audit distinguishes confirmed findings from hypotheses. Each recommendation includes supporting URLs, the likely reach of the problem and any dependency on development or content resources. We agree on a first release your team can realistically ship.</p>
      <NextStep href="/services/technical-seo/">See a sample engineering ticket</NextStep>
    </Story>
  </>,
  "monthly-seo-reports": <>
    <Sample title="Illustrative monthly review">
      <blockquote>More people found the installation guide, but quote requests stayed flat.</blockquote>
      <p>Check which queries grew. If most new visitors are looking for DIY instructions, a stronger sales prompt alone may have little effect. We would look for commercial searches and check whether professional installation is easy to find from the guide.</p>
    </Sample>
    <Matrix title="How to read the report" columns={["Signal", "What we compare", "Decision it informs"]} rows={[
      ["Impressions", "Branded and discovery searches across comparable periods.", "Which topics gained exposure and warrant closer review?"],
      ["Clicks", "Changes in search position, query mix and landing page.", "Would a clearer title or a different destination help?"],
      ["Enquiries", "Organic entry pages against qualified leads where tracking permits.", "Which services should receive the next round of work?"],
    ]} />
    <Story title="Close the loop each month">
      <p>We revisit the previous recommendations and mark what shipped, what remains blocked and what needs more evidence. Seasonal peaks, tracking gaps and major releases appear beside the data so your team can challenge the interpretation before committing more budget.</p>
    </Story>
  </>,
} satisfies Guides;
