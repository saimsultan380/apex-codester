import { Matrix, NextStep, Pathway, Sample, Story, type Guides } from "./guide";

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
  "responsive-web-design": <>
    <Sample title="Design test · Comparing plans on a phone">
      <blockquote>Can I see what the extra monthly fee buys me without scrolling back to the top?</blockquote>
      <p>A wide comparison table loses its meaning when the feature name disappears off the left edge. On a phone, we can group the same values by plan, repeat the labels and put the billing frequency next to every price.</p>
    </Sample>
    <Story title="Where we look for mobile friction">
      <p>We follow a purchase or enquiry from the first tap to confirmation. A sticky header can cover a section title. A chat widget can obscure checkout. Opening the keyboard can move an error message out of sight. These problems often appear between the widths used in a design file.</p>
      <p>We test the widest supported text, long translations, zoom and keyboard navigation. We also check that images reserve their space as they load, so a customer tapping a button reaches the intended destination.</p>
    </Story>
    <Matrix title="Sample acceptance checks" columns={["Task", "Stress test", "Pass condition"]} rows={[
      ["Choose a plan", "Increase text size and switch billing frequency.", "The price, interval and action stay together."],
      ["Fill a form", "Enter an invalid phone number with the keyboard open.", "The error is readable and the other entries survive."],
      ["Use navigation", "Move through an expanded menu with a keyboard.", "Focus stays visible and returns to the trigger on close."],
    ]} />
  </>,
  "website-redesign": <>
    <Story title="Keep the pages that earn their place">
      <p>A page can look dated and still bring in the right enquiries. Before approving a new sitemap, we compare organic entrances, referral links, form completions and sales feedback. We also ask your team which URLs appear in printed materials or active ads.</p>
      <p>Each old URL gets a decision and an owner. That gives marketing a list of campaigns to update and engineering a map to test before launch.</p>
    </Story>
    <Matrix title="An example migration map" columns={["Existing page", "Decision", "Launch check"]} rows={[
      ["/roof-repair", "Keep the address and refresh the evidence, images and estimate form.", "Test the old link and confirm a sample enquiry reaches the roofing team."],
      ["/roofing-repairs", "Merge unique answers into the main repair page.", "Redirect directly to /roof-repair and update internal links."],
      ["/summer-offer", "Retire an expired promotion with no equivalent replacement.", "End active ads and provide a useful page for visitors following an old link."],
    ]} />
    <Story title="What happens on launch day?">
      <p>We agree on a final content sync and a point at which the team can safely revert. After the switch, we test the highest-value entry pages, forms and analytics events first. We then compare crawl results with the old inventory and investigate unexpected changes in traffic by page.</p>
      <NextStep href="/services/technical-seo/">See the technical checks behind a migration</NextStep>
    </Story>
  </>,
  "website-maintenance": <>
    <Pathway title="When a contact form stops delivering" stages={[
      ["Reproduce", "Submit a test enquiry and note its time and reference."],
      ["Locate", "Check the form record, outgoing email and destination inbox in sequence."],
      ["Repair", "Correct the failing step or roll back the responsible change."],
      ["Verify", "Confirm receipt with the team and review affected submissions."],
    ]} />
    <Story title="Separate urgent incidents from routine care">
      <p>A blocked checkout needs a different response from a broken image on an old article. We agree on the essential actions, support hours, contact person and approval limits before an incident. Your team knows who can authorize a rollback and when to expect the next update.</p>
      <p>Routine care starts with a working recovery path. We review backup coverage, test changes on a copy of the site and check the agreed journeys again after deployment. The change log records the version, reason and test result for each release.</p>
    </Story>
    <Sample title="What to send for a maintenance estimate">
      <p>Share the public URL, platform, hosting provider and a short list of recurring problems. Include any important trading dates and the tasks you need covered outside normal hours. We can then distinguish ongoing care from a one-time repair.</p>
    </Sample>
  </>,
} satisfies Guides;
