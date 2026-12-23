import { Matrix, NextStep, Pathway, Sample, Story, type Guides } from "./guide";

export const writingGuides = {
  "content-writing": <>
    <Story title="Bring us a conversation with a customer">
      <p>A sales call, a support ticket and a product demonstration can tell us more than a brand presentation. We listen for the question that keeps coming back, the words customers use for the problem and the moment your explanation finally makes sense.</p>
      <p>We turn that material into a working vocabulary. Your team can see which product names to use, which claims need evidence and how the voice changes between a short ad and a detailed guide.</p>
    </Story>
    <Sample title="One product, three different writing jobs">
      <p><strong>Search article</strong> · How to give clients a choice of meeting times across time zones</p>
      <p><strong>Product page</strong> · Share your availability. Clients see open slots in their own time zone.</p>
      <p><strong>Confirmation email</strong> · Your meeting is booked. Use the calendar invitation to check the time or choose another slot.</p>
    </Sample>
  </>,
  "blog-writing": <>
    <Story title="Start with a question your team can answer unusually well">
      <p>A contractor could publish another list of renovation tips. A more useful article might show why two quotes for the same kitchen differ. We would ask an estimator to walk through a pair of anonymized examples and identify what each price includes.</p>
      <p>We agree on a central question, reader, sources and next action before drafting. Where a claim depends on geography, product version or a particular job, we make that limitation visible.</p>
    </Story>
    <Sample title="Example article outline">
      <blockquote>Why are my kitchen renovation quotes so different?</blockquote>
      <ol className="list-decimal space-y-3 pl-6">
        <li>Compare the work included in each quote, room by room.</li>
        <li>Separate fixed prices from allowances for cabinets, tile and fixtures.</li>
        <li>Check who handles disposal, access and changes to the original scope.</li>
        <li>Use a side-by-side worksheet before choosing a contractor.</li>
      </ol>
    </Sample>
    <Story title="After the draft">
      <p>Your reviewer gets specific questions beside the relevant claims. Once those are resolved, we edit for clarity, suggest links to related pages and supply a search title and description. A time-sensitive article also gets a note on what will need checking when the source changes.</p>
      <NextStep href="/services/keyword-research/">Choose the next topics to cover</NextStep>
    </Story>
  </>,
  "website-copywriting": <>
    <Sample title="Homepage rewrite · A scheduling product">
      <p>Before</p><blockquote>Unlock productivity with intelligent scheduling solutions.</blockquote>
      <p>After</p><blockquote>Let clients book a meeting without the back-and-forth.</blockquote>
      <p>Send a booking link, choose the hours you want to offer and let clients pick a time that works in their own time zone.</p>
    </Sample>
    <Story title="Give each page a distinct job">
      <p>The homepage helps visitors recognize the offer and choose a route. A service page explains what is included and how to buy. A case study shows how a decision played out for a real client. We map these jobs before drafting so the same introduction does not follow people through the site.</p>
      <p>We also write the smaller moments. If a form asks for a budget, the surrounding copy should explain why. After submission, the confirmation should say who will respond and what the visitor can expect next.</p>
    </Story>
    <Pathway title="Reviewing a page in context" stages={[
      ["Message", "Check the headline and evidence with the person who sells the service."],
      ["Layout", "Place approved copy beside the actual imagery and check mobile line breaks."],
      ["Journey", "Read through the next click, form labels, errors and confirmation."],
    ]} />
  </>,
  "product-descriptions": <>
    <Story title="Translate specifications into choices">
      <p>Someone buying a bag online cannot try the zip, judge the depth of a pocket or slide their laptop into the sleeve. We look at return reasons and support questions to decide which measurements and photographs a shopper needs before ordering.</p>
      <p>For a large catalog we identify which details belong to the product family and which vary by SKU. A change of material can affect care instructions as well as color, so we check both against the source file.</p>
    </Story>
    <Matrix title="Example copy sheet for a travel bag" columns={["Source field", "What the shopper sees", "What to confirm"]} rows={[
      ["Capacity", "The main compartment holds 24 litres. A separate front pocket keeps travel documents within reach.", "Check whether the front pocket counts toward the stated volume."],
      ["Laptop sleeve", "Compare your device with the internal sleeve measurements before ordering.", "Request usable dimensions and the opening width."],
      ["Care", "Wipe the coated exterior with a damp cloth.", "Check the coating and supplier instructions for each variant."],
    ]} />
    <Story title="Approve the format before scaling">
      <p>We test a best seller, a product with many options and a product with missing data. Your team reviews the sample in the storefront. Any unverified dimensions or compatibility claims go into a separate query sheet before the remaining batch is prepared.</p>
      <NextStep href="/services/shopify-store-management/">Plan catalog updates in Shopify</NextStep>
    </Story>
  </>,
  "ad-copywriting": <>
    <Matrix title="Three angles for one appointment tool" columns={["Audience", "Opening line", "Evidence on the destination page"]} rows={[
      ["Consultants", "Still emailing three possible meeting times?", "A short demonstration of the booking link."],
      ["Distributed teams", "Which time zone did the client mean?", "A preview of how the same appointment appears in two cities."],
      ["Office managers", "Give every adviser a booking page.", "A walkthrough of team permissions and shared availability."],
    ]} />
    <Story title="What will the next test teach you?">
      <p>Changing the headline, audience, visual and offer together makes a result difficult to interpret. We name the idea behind each version and identify what should stay consistent. A campaign manager can then tell whether two ads are testing different problems or simply different wording.</p>
      <p>We check the message against the destination on a phone. If an ad invites someone to see a demonstration, that demonstration should be easy to find when the page opens. We flag any mismatch before the copy goes into production.</p>
      <NextStep href="/services/meta-ads-management/">See how creative tests run on Meta</NextStep>
    </Story>
  </>,
} satisfies Guides;
