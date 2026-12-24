import { Matrix, NextStep, Story, type Guides } from "./guide";

export const webGuides = {
  "web-development": <>
    <Story title="Which parts of your site need to change?">
      <p>A studio publishing new projects every week needs a quick way to upload images, credit collaborators and update its portfolio. A software company launching a pricing calculator needs the numbers on the page to agree with the product. Those two builds call for different technical choices.</p>
      <p>Bring a page your team finds difficult to update and a task your customers struggle to complete. We use those examples to decide whether to change the interface, replace the publishing tools or rebuild a specific integration.</p>
      <NextStep href="/work/archiloom-studio/">Explore the Archiloom Studio portfolio site</NextStep>
    </Story>
    <Matrix title="Choosing a build approach" columns={["Approach", "When it fits", "What to account for"]} rows={[
      ["WordPress", "Editors publish articles, case studies and service pages from a familiar dashboard.", "Agree on editing permissions, plugin upkeep and who checks updates."],
      ["Next.js with a CMS", "Your team needs reusable content across several experiences and custom page behavior.", "Budget for preview tools, hosting and developer support for new components."],
      ["Targeted rebuild", "Most pages work, but a quote form or booking journey loses customers.", "Trace the existing data flow and confirm which parts can be replaced independently."],
    ]} />
  </>,
} satisfies Guides;
