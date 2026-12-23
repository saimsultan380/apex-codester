import type { ServiceItem } from "./services";

type ServiceBrief = {
  introduction: string;
  steps: [string, string, string];
  handover: string;
  question: string;
  answer: string;
};

export const briefs = {
  "custom-website-design": {
    introduction: "Give buyers a clear path from your first headline to the right enquiry form. We design around the questions your sales team hears most often.",
    steps: [
      "Map the decisions a visitor makes before getting in touch.",
      "Prototype the homepage and a representative service page with real copy.",
      "Document type, spacing, components and interaction states for development.",
    ],
    handover: "An annotated sitemap, mobile and desktop prototypes, and a Figma library with reusable components and interaction states.",
    question: "Can our developer build the design?",
    answer: "Yes. We can hand over annotated Figma files, responsive layouts and a component library, or scope implementation with our developers.",
  },
  "wordpress-development": {
    introduction: "Publish new work without rebuilding layouts. We turn recurring content into editable WordPress blocks with sensible defaults and clear permissions.",
    steps: [
      "Inventory pages, authors and recurring fields before choosing plugins.",
      "Build reusable blocks and templates for your editors’ most frequent tasks.",
      "Test publishing, previews and backups on staging before launch.",
    ],
    handover: "A staging site, editable page templates, a plugin inventory and a walkthrough of the publishing workflow.",
    question: "Can we keep our current posts?",
    answer: "We map posts, authors, categories and media to the new templates and check a sample migration before the final import.",
  },
  "responsive-web-design": {
    introduction: "Make navigation, comparison and checkout comfortable on narrow screens. We adapt the layout to the content and test the tasks visitors actually perform.",
    steps: [
      "Identify where menus, forms and tables break at intermediate widths.",
      "Design flexible layouts with readable type and accessible touch controls.",
      "Test keyboard access, zoom, landscape orientation and long labels.",
    ],
    handover: "Responsive templates, a device test matrix and a record of fixes for navigation, forms and media.",
    question: "Does this need a full redesign?",
    answer: "Often the existing visual identity works. We first isolate layout rules, media and components that cause overflow or hide actions.",
  },
  "website-redesign": {
    introduction: "Replace a dated site while protecting the pages that already bring in business. We combine content planning, interface design and migration in one release plan.",
    steps: [
      "Use landing page and enquiry data to decide what to keep, merge or retire.",
      "Prototype priority journeys and review them with the people handling enquiries.",
      "Map changed URLs, test redirects and compare tracking before and after launch.",
    ],
    handover: "A reviewed staging build, a redirect map, a launch checklist and a post-launch tracking comparison.",
    question: "Can the current site stay online?",
    answer: "We build in a separate preview environment and agree on a content freeze, release window and rollback plan before switching.",
  },
  "website-maintenance": {
    introduction: "Keep your live website dependable as software and content change. We agree on the critical journeys, update schedule and escalation contacts up front.",
    steps: [
      "Check hosting, dependencies, access and the latest recoverable backup.",
      "Stage updates and retest enquiry, booking or purchase journeys.",
      "Log releases, open issues and recommended fixes in a maintenance report.",
    ],
    handover: "An update history, a backup and recovery checklist, and a prioritized list of outstanding maintenance issues.",
    question: "Do you maintain sites built elsewhere?",
    answer: "We start with an access and dependency review. It identifies missing licenses, unsupported components and any recovery work needed before routine care.",
  },
  "on-page-seo": {
    introduction: "Help visitors recognize the right page in search and find the answer once they arrive. We align page titles, headings, examples and links with one clear search intent.",
    steps: [
      "Compare the queries already bringing impressions with the page’s actual offer.",
      "Rewrite the title, introduction and sections around the buyer’s main questions.",
      "Add relevant internal links and record a baseline for clicks and enquiries.",
    ],
    handover: "A URL-by-URL edit sheet with proposed titles, descriptions, heading changes and internal link placements.",
    question: "Will you rewrite every page?",
    answer: "We prioritize pages with useful demand and a clear gap. Some need a better title and a few links, others need a new structure.",
  },
  "technical-seo": {
    introduction: "Find the technical barriers keeping important pages out of search. We trace crawl paths, rendering, indexing signals and loading performance back to the templates responsible.",
    steps: [
      "Compare crawled URLs with the sitemap and index coverage reports.",
      "Reproduce conflicting directives, duplicate paths and slow templates.",
      "Write implementation tickets with test cases and verify deployed fixes.",
    ],
    handover: "A prioritized issue register with affected URLs, reproducible examples, implementation notes and verification results.",
    question: "Can our engineers implement the fixes?",
    answer: "Yes. Each ticket includes affected URLs, the observed issue, the expected behavior and a way to test it after release.",
  },
  "local-seo": {
    introduction: "Help nearby customers check where you work, what you offer and how to reach you. We align location pages with your business profiles and actual service coverage.",
    steps: [
      "Check names, hours, categories and contact details against business records.",
      "Build location content from real jobs, coverage limits and local questions.",
      "Track calls, direction requests and enquiries by location where data allows.",
    ],
    handover: "A profile correction list, a location page plan and a baseline for calls, directions and enquiries.",
    question: "Do we need a page for every town?",
    answer: "Only where there is distinct information for customers. A single coverage page can explain several nearby areas more clearly.",
  },
  "keyword-research": {
    introduction: "Decide which pages deserve investment before commissioning copy. We group real customer language by intent, demand and relevance to your offer.",
    steps: [
      "Gather terms from sales conversations, existing search data and competitors.",
      "Review results to distinguish research, comparison and purchase searches.",
      "Assign each cluster to an existing URL or a proposed content brief.",
    ],
    handover: "A keyword map grouped by intent, a list of competing pages and an ordered set of briefs for uncovered topics.",
    question: "What does the keyword map include?",
    answer: "Each cluster has a primary topic, supporting phrases, recommended format, destination URL and an explanation of its priority.",
  },
  "link-building": {
    introduction: "Earn relevant mentions by giving publishers something useful to cite. We identify audiences, prepare resources and keep a transparent record of outreach.",
    steps: [
      "Review current references, unlinked mentions and gaps in competitor coverage.",
      "Match original research, guides or tools to relevant publications.",
      "Record outreach status, live placements and referral traffic separately.",
    ],
    handover: "A publisher shortlist, tailored pitch material and a tracker separating replies, published mentions and referral visits.",
    question: "Can you guarantee placements?",
    answer: "Editors decide what to publish. We agree on research and outreach scope and report confirmed links separately from pending conversations.",
  },
  "seo-audit-strategy": {
    introduction: "Turn a long list of SEO issues into an ordered plan. We connect technical findings, content gaps and business priorities to the people who can act on them.",
    steps: [
      "Establish a baseline for index coverage, organic landing pages and conversions.",
      "Investigate weak templates and missing topics using representative URLs.",
      "Rank fixes by impact, confidence and effort with owners and acceptance criteria.",
    ],
    handover: "An executive summary, technical findings with supporting examples and a sequenced backlog for developers and editors.",
    question: "What access do you need?",
    answer: "A public crawl starts the review. Read-only search and analytics access helps us validate patterns and estimate how many visits are affected.",
  },
  "monthly-seo-reports": {
    introduction: "See which pages gained visibility, which brought qualified enquiries and what to change next. We explain movement in the context of releases and seasonality.",
    steps: [
      "Agree on conversion definitions, markets and useful comparison periods.",
      "Separate branded demand from discovery queries and group results by page type.",
      "Annotate releases and recommend the next actions with an owner for each.",
    ],
    handover: "A monthly performance report, notes on significant changes and a short action list for the next reporting period.",
    question: "Can the report cover separate locations?",
    answer: "Yes, when location pages or tracking allow a meaningful split. We flag missing data and avoid drawing conclusions from very small samples.",
  },
  "blog-writing": {
    introduction: "Answer the questions buyers ask before they are ready for a sales call. We turn interviews and source material into useful articles with a clear next read.",
    steps: [
      "Choose a reader question and check whether existing content already answers it.",
      "Interview a subject specialist and outline the argument with supporting sources.",
      "Edit the draft for accuracy, headings, metadata and relevant links.",
    ],
    handover: "A reviewed article with a suggested title and description, source links and recommendations for related reading.",
    question: "Who checks the technical details?",
    answer: "We flag claims and open questions in the draft so your specialist can review them before the final edit.",
  },
  "website-copywriting": {
    introduction: "Explain what you offer, who it helps and how to start. We write page by page around the decisions a visitor needs to make.",
    steps: [
      "Collect sales questions, customer language and approved examples.",
      "Map key messages and supporting evidence to each section of the site.",
      "Deliver layout-ready copy including navigation labels, forms and confirmation messages.",
    ],
    handover: "An editable copy deck organized by page and section, with calls to action, form prompts and metadata.",
    question: "Can you work with our existing designs?",
    answer: "Yes. We write into the available space and flag places where the layout needs room for a critical detail or example.",
  },
  "product-descriptions": {
    introduction: "Help shoppers compare variants and choose confidently. We turn specifications, sizing information and care instructions into consistent product copy.",
    steps: [
      "Audit supplier data and identify missing details that affect buying decisions.",
      "Create a reusable structure for benefits, dimensions, compatibility and care.",
      "Check variant accuracy and deliver copy matched to product identifiers.",
    ],
    handover: "A catalog file keyed by SKU with consistent product descriptions, feature lists and flagged gaps in supplier data.",
    question: "How do you handle large catalogs?",
    answer: "We approve a sample from each product family first, then write in batches with a shared glossary and a review sheet for exceptions.",
  },
  "ad-copywriting": {
    introduction: "Test why customers respond to an offer. We develop distinct messages for search and social campaigns and match each one to the landing page.",
    steps: [
      "Identify the audience, objection and evidence behind each creative angle.",
      "Write headline, body and call-to-action variations for the selected placements.",
      "Label each version by hypothesis so the campaign team can compare performance.",
    ],
    handover: "A placement-ready copy sheet grouped by audience and creative angle, with corresponding landing page recommendations.",
    question: "Do you need existing campaign data?",
    answer: "Previous results help us avoid repeating weak ideas. For a new launch we can start with interviews, product demonstrations and approved claims.",
  },
  "shopify-store-setup": {
    introduction: "Take a catalog from spreadsheet to first test order. We organize Shopify products, navigation, delivery options and payment settings around how your team fulfills orders.",
    steps: [
      "Map product types, variants, inventory locations and collections.",
      "Configure the theme, shipping zones and approved payment settings.",
      "Run test orders, cancellations and refunds before handing over the store.",
    ],
    handover: "A configured storefront, organized catalog, test order log and checklist for the first live orders.",
    question: "What should we prepare before setup?",
    answer: "Bring a product file, images, pricing, shipping rules, store policies and a designated account owner for payment approvals.",
  },
  "shopify-theme-customisation": {
    introduction: "Make your Shopify theme fit the way people shop your catalog. We build editable sections in Liquid and test them against real products and apps.",
    steps: [
      "Review the current theme, app dependencies and slow or awkward interactions.",
      "Build reusable sections in a duplicate theme with controls for your editors.",
      "Check mobile layouts, variant selection and cart behavior before publishing.",
    ],
    handover: "A reviewed theme version, configurable Liquid sections and a short guide to the new editor controls.",
    question: "Will we be able to change the new sections?",
    answer: "We agree on which settings editors need, then demonstrate how to reorder sections, replace media and update product details.",
  },
  "shopify-store-management": {
    introduction: "Keep products, collections and campaigns accurate as your store changes. We coordinate catalog updates with inventory, merchandising and promotion schedules.",
    steps: [
      "Set up a release calendar, approval process and product data checks.",
      "Prepare product drops, collection rules, discounts and campaign pages.",
      "Verify live pricing, stock status and links, then log exceptions for review.",
    ],
    handover: "A merchandising calendar, an approved change log and a list of inventory or promotion issues that need a decision.",
    question: "Can our team still edit the store?",
    answer: "Yes. We divide responsibilities by section and agree on handoff times so two people do not overwrite the same campaign.",
  },
  "ecommerce-marketing": {
    introduction: "Connect acquisition campaigns to the products you can sell profitably. We plan around availability, margin, landing pages and the path to a repeat purchase.",
    steps: [
      "Review product economics, stock constraints and current customer segments.",
      "Match offers to collection pages, campaign creative and follow-up email.",
      "Compare orders, returns and acquisition costs by offer before reallocating spend.",
    ],
    handover: "A campaign calendar, product-to-page map, tracking links and an offer-level performance review.",
    question: "How do you judge a campaign beyond revenue?",
    answer: "We compare order value with product cost, discounts, returns and media spend where those inputs are available.",
  },
  "company-registration-support": {
    introduction: "Organize the documents and decisions needed for a company registration. We coordinate preparation between founders and their chosen filing professional.",
    steps: [
      "Confirm the intended jurisdiction, stakeholders and adviser’s requirements.",
      "Create a document checklist with owners, outstanding questions and review dates.",
      "Prepare a handover record for the filing professional and track follow-up requests.",
    ],
    handover: "A preparation checklist, a document status tracker and a list of unresolved questions for your filing adviser.",
    question: "Who makes legal and tax decisions?",
    answer: "Your qualified advisers confirm the structure, jurisdiction and filing requirements. Our role covers document coordination and administrative preparation.",
  },
  "technology-sourcing": {
    introduction: "Choose software against the work your team actually does. We compare vendors, integration effort and ongoing costs using a shared set of requirements.",
    steps: [
      "Map the workflow, user roles, data ownership and existing tools.",
      "Test shortlisted products against a representative task and integration needs.",
      "Deliver a comparison of costs, trade-offs, migration steps and training needs.",
    ],
    handover: "A vendor scorecard, a cost comparison and a phased setup plan covering data transfer and staff training.",
    question: "Can you evaluate tools we already pay for?",
    answer: "Yes. We include the cost and effort of keeping the current setup, consolidating subscriptions or replacing a tool.",
  },
  "google-ads-management": {
    introduction: "Reach people searching for a specific product or service. We connect Google Ads campaigns to relevant landing pages and track what happens after the click.",
    steps: [
      "Review search terms, conversion actions, location settings and budget limits.",
      "Group campaigns by offer and match keywords, exclusions and ad copy to each page.",
      "Review lead quality, search queries and spend before adjusting bids or targeting.",
    ],
    handover: "A campaign structure, ad and keyword sets, an exclusion list and a report connecting spend to tracked actions.",
    question: "How do you distinguish leads from useful enquiries?",
    answer: "We agree on qualification criteria with sales and compare recorded submissions with accepted leads, booked calls or completed purchases.",
  },
  "meta-ads-management": {
    introduction: "Find which creative messages attract customers on Facebook and Instagram. We plan tests around audience, offer and placement, then follow results through to enquiry or sale.",
    steps: [
      "Review tracking, existing creatives and customer objections.",
      "Prepare a test matrix with distinct hooks, formats and landing destinations.",
      "Compare creative fatigue, cost per outcome and feedback from sales or orders.",
    ],
    handover: "A creative testing plan, placement-ready campaigns and a review of audience response by format and offer.",
    question: "Do we need a library of video assets?",
    answer: "Existing product photos and clips can support the first tests. We identify missing scenes and supply a shot list before requesting new production.",
  },
  "social-media-advertising": {
    introduction: "Coordinate paid social campaigns across the networks your customers use. Each channel gets creative suited to its audience and a common definition of success.",
    steps: [
      "Select channels using audience fit, content format and available budget.",
      "Adapt the offer to each placement and standardize campaign tracking links.",
      "Compare qualified outcomes and overlapping audiences before expanding spend.",
    ],
    handover: "A channel plan, creative requirements by network and a combined view of spend and qualified outcomes.",
    question: "Should we advertise on every platform?",
    answer: "Start where audience evidence and available creative are strongest. Add another channel when the budget can support a meaningful comparison.",
  },
  "email-marketing": {
    introduction: "Build email journeys around the moments customers need help. We write, configure and test welcome, follow-up and post-purchase messages for opted-in audiences.",
    steps: [
      "Map signup sources, customer segments and the events that trigger messages.",
      "Write and build sequences with timing, exclusions and a clear next action.",
      "Test links, mobile rendering, unsubscribe behavior and exit conditions.",
    ],
    handover: "A journey map, editable email templates, configured automation rules and a test log for each trigger and exit.",
    question: "Can you work with our current email platform?",
    answer: "We check its event data, automation rules and available templates first. That tells us which journeys can run immediately and which need integration work.",
  },
} satisfies Record<ServiceItem["slug"], ServiceBrief>;
