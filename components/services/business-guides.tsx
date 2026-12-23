import { Matrix, NextStep, Pathway, Sample, Story, type Guides } from "./guide";

export const businessGuides = {
  "business-solutions": <>
    <Story title="Who owns the next step?">
      <p>A founder may be waiting for an adviser to confirm a company detail while a supplier is waiting for the same information to open an account. A sales team may receive website enquiries with no clear owner. Both problems become easier to solve once the handoffs are visible.</p>
      <p>We map the people, tools and approvals involved in one real task. You can then see what can move forward now, what depends on an external decision and which recurring work is worth automating.</p>
    </Story>
    <Pathway title="Example workflow · A new commercial enquiry" stages={[
      ["Website", "Capture the requested service and region with the enquiry."],
      ["CRM", "Check for an existing contact before adding a new record."],
      ["Sales", "Assign an owner and flag enquiries without a matching territory."],
      ["Review", "Compare submitted forms with assigned opportunities."],
    ]} />
  </>,
  "company-registration-support": <>
    <Story title="Keep preparation moving across several people">
      <p>When founders, advisers and administrators work in different locations, the practical challenge is often knowing which request is current. We create one record of open questions, document owners, review dates and decisions from your appointed adviser.</p>
      <p>For the first conversation, tell us where you intend to register, who is coordinating the filing and which requests are outstanding. A summary is enough to scope the work. Keep identity documents out of the general enquiry form.</p>
    </Story>
    <Matrix title="Illustrative coordination tracker" columns={["Workstream", "Responsible party", "Completion record"]} rows={[
      ["Requirements", "The appointed adviser confirms the applicable checklist.", "A dated checklist with unresolved questions marked for review."],
      ["Preparation", "Each founder supplies the items assigned to them through the agreed channel.", "The tracker records receipt and whether a replacement was requested."],
      ["Handover", "The filing professional reviews the package and confirms next steps.", "A record of the handoff, responsible contact and outstanding decisions."],
    ]} />
    <Story title="What determines the schedule?">
      <p>We plan around the availability of each contributor, the review window and dependencies your adviser identifies. We separate preparation milestones from external processing times so a completed checklist cannot be mistaken for an approved registration.</p>
    </Story>
  </>,
  "technology-sourcing": <>
    <Sample title="Vendor demonstration brief">
      <blockquote>A returning customer submits a second enquiry from a different branch. Show us which salesperson receives it and what happens to the existing record.</blockquote>
      <p>Giving every vendor the same task makes the comparison concrete. We ask the person who handles the workflow today to perform it, then record where they need an administrator, an extra license or a manual workaround.</p>
    </Sample>
    <Matrix title="What goes into the shortlist" columns={["Criterion", "Evidence to request", "Cost that can be missed"]} rows={[
      ["Daily use", "A timed walkthrough with a representative staff member.", "Training and repeated manual entry."],
      ["Integration", "A sample import, field mapping and failed-sync recovery.", "Connector subscriptions and support time."],
      ["Exit options", "A usable export of records, notes and attachments.", "Data cleanup and time spent rebuilding relationships."],
    ]} />
    <Story title="Compare the cost of staying put">
      <p>We include the current setup as a baseline. A modest adjustment to an existing CRM can be a better use of time than migrating every record. When replacement makes sense, we identify a pilot team, define the success criteria and agree on how to recover if the first import fails.</p>
      <NextStep href="/services/web-development/">Connect your website to business tools</NextStep>
    </Story>
  </>,
} satisfies Guides;
