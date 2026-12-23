import { Matrix, NextStep, Pathway, Sample, Story, type Guides } from "./guide";

export const adsGuides = {
  "ads-management": <>
    <Story title="Which channel fits the decision?">
      <p>Someone searching for a roof repair after heavy rain already has a reason to call. Someone furnishing a new apartment may need to see a sofa in a room before they start comparing sizes. We choose the channel and the creative around that difference.</p>
      <p>Before spending begins, we agree on what counts as a useful result, how to recognize it in your systems and who will review it. A lead campaign needs feedback from sales. A store campaign needs order values and a way to account for returns.</p>
    </Story>
    <Matrix title="Where to start with a limited budget" columns={["Situation", "First test", "Evidence to review"]} rows={[
      ["Active demand", "Use search ads for one service in a defined area.", "Search terms, qualified calls and booked work."],
      ["Visual product", "Show the product solving a familiar problem in a short social ad.", "Product views, purchases and contribution after advertising costs."],
      ["Existing customers", "Send a relevant follow-up to a permissioned segment.", "Repeat orders, unsubscribes and customer replies."],
    ]} />
  </>,
  "google-ads-management": <>
    <Matrix title="Search term review for a cleaning company" columns={["Query", "Decision", "Reason"]} rows={[
      ["Office cleaning quote", "Send visitors to the commercial estimate page.", "The search names the service and requests pricing."],
      ["Office cleaning jobs", "Review employment terms for exclusion from the sales campaign.", "Job applicants need a careers destination."],
      ["Cleaning rates", "Inspect location, matching terms and actual enquiries.", "The query could refer to offices, homes or specialist cleaning."],
    ]} />
    <Story title="A cheap lead can cost more to win">
      <p>Imagine two campaigns spending $600 each. One produces 30 enquiries and three accepted opportunities. The other produces 12 enquiries and six accepted opportunities. The second campaign costs $50 per enquiry, yet its cost per accepted opportunity is $100 versus $200 for the first.</p>
      <p>We review the reasons sales rejected enquiries before changing the budget. A mismatch in service area, a misleading headline and a phone line nobody answers each call for a different fix.</p>
      <NextStep href="/services/ad-copywriting/">Review examples of ad messages</NextStep>
    </Story>
    <Story title="What we need from your team">
      <p>Bring the services you want to sell, locations you cover, appointment capacity and an example of a qualified enquiry. We check conversion events against test submissions and separate genuine leads from repeated button taps before using that data to guide bidding.</p>
    </Story>
  </>,
  "meta-ads-management": <>
    <Sample title="Creative brief · A modular sofa">
      <blockquote>Will it fit through the door of my apartment?</blockquote>
      <p>Open with the packed modules passing through a narrow entrance. Show assembly in the room, then link to the exact configuration with package dimensions. This ad tests whether delivery anxiety is stopping people from buying.</p>
    </Sample>
    <Story title="Separate the message from the format">
      <p>We might compare that delivery demonstration with a room makeover using the same sofa, audience and offer. Once we understand which question attracts likely buyers, we can adapt the stronger idea for a vertical clip or a sequence of still images.</p>
      <p>A high viewing rate tells us the opening held attention. To judge the commercial result, we look at the next steps too. Did viewers select a configuration, check delivery or place an order?</p>
    </Story>
    <Pathway title="When a creative starts losing momentum" stages={[
      ["Check delivery", "Compare reach, frequency and placement mix with the earlier period."],
      ["Inspect the store", "Confirm stock, pricing and mobile page behavior."],
      ["Choose the next test", "Refresh the opening scene or address a different customer objection."],
    ]} />
  </>,
  "social-media-advertising": <>
    <Story title="One course, two buying decisions">
      <p>A training company might sell the same course to individuals and employers. A learner wants to know whether they can complete it alongside work. A manager needs the syllabus, team pricing and an approval route. Sending both groups to a generic registration page leaves important questions unanswered.</p>
      <p>We plan separate messages and destinations while keeping the campaign naming and reporting consistent. That lets you compare channels without treating a brochure download and a paid enrollment as equivalent outcomes.</p>
    </Story>
    <Matrix title="Example channel plan for a training provider" columns={["Placement", "Creative direction", "Success measure"]} rows={[
      ["Professional feed", "Show a sample team learning plan and invite managers to request a proposal.", "Proposals accepted for follow-up."],
      ["Short video", "Teach one useful skill and link to a sample lesson.", "Lesson viewers who enroll."],
      ["Return visit", "Answer a scheduling question for visitors who viewed the syllabus.", "Completed registrations with prior learners excluded."],
    ]} />
    <Story title="Where the next budget increase goes">
      <p>We compare the cost of reaching the intended audience with the quality of the response. If networks both claim the same registration, we reconcile their reports with your order or CRM records before recommending a change in spend.</p>
    </Story>
  </>,
  "email-marketing": <>
    <Pathway title="A welcome sequence that responds to a purchase" stages={[
      ["Signup", "Deliver the promised guide and explain what follows."],
      ["Still browsing", "Answer a common product question and offer a comparison."],
      ["Order placed", "Exit the introductory offer and suppress overlapping reminders."],
      ["After delivery", "Send setup instructions and a clear route to support."],
    ]} />
    <Sample title="Sample follow-up · A first coffee grinder">
      <blockquote>Getting a bitter cup? Try one step coarser.</blockquote>
      <p>Keep the coffee dose and brew time the same for your next cup. Adjust only the grind so you can taste the difference. If the dial feels stuck, our setup guide shows how to move it safely.</p>
    </Sample>
    <Story title="Which messages should stop?">
      <p>When a customer buys, cancels, requests help or changes email preferences, their next message may need to change too. We document those rules alongside the copy and run sample contacts through each branch before enabling the sequence.</p>
      <p>We compare clicks with the intended action, such as finishing setup or placing a repeat order. Replies and unsubscribe patterns help us decide whether to shorten the sequence or change its timing.</p>
      <NextStep href="/services/ecommerce-marketing/">Plan repeat purchases alongside acquisition</NextStep>
    </Story>
  </>,
} satisfies Guides;
