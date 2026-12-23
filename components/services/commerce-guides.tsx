import { Matrix, NextStep, Pathway, Sample, Story, type Guides } from "./guide";

export const commerceGuides = {
  "ecommerce-shopify": <>
    <Pathway title="Follow a product through the store" stages={[
      ["Discovery", "Can shoppers find the right collection from an ad or search result?"],
      ["Selection", "Do photos, price and availability match the chosen variant?"],
      ["Purchase", "Can the customer see delivery options and complete the order?"],
      ["Fulfillment", "Does the warehouse receive the exact item and instructions?"],
    ]} />
    <Story title="Where should a store owner invest first?">
      <p>When a store has traffic but few orders, we trace a real product through the buying journey. A confusing size selector calls for theme work. Missing shipping options may need a configuration change. A promotion sending shoppers to sold-out products needs tighter coordination between marketing and inventory.</p>
      <p>For a new launch, bring a representative product file and the delivery rules your team uses today. For an existing store, show us a recent order that needed manual correction.</p>
    </Story>
  </>,
  "shopify-store-setup": <>
    <Story title="Build a small working catalog first">
      <p>Choose a simple item, a product with several sizes or colors and an item that costs more to ship. We set up those three before the full import. That small test reveals inconsistent SKUs, missing weights and confusing option names while they are still easy to correct.</p>
      <p>We then agree on collection rules and navigation. A shopper asking for a black rain jacket should reach the relevant items without knowing your internal product family names.</p>
    </Story>
    <Matrix title="Orders to test before opening day" columns={["Scenario", "Storefront check", "Operations check"]} rows={[
      ["Last unit", "Choose the final available size and finish a test purchase.", "Verify the correct stock location and remaining quantity."],
      ["Remote delivery", "Use a destination with special shipping rules.", "Compare the displayed rate with the approved delivery schedule."],
      ["Partial return", "Order two items and return one.", "Confirm the refund record, stock adjustment and customer message."],
    ]} />
    <Story title="Hand the store to the people running it">
      <p>We walk through a product update, a fulfillment and a cancellation with your staff. The store owner confirms account access, billing and payment approvals. Any pending provider checks or missing shipping decisions go on the launch list with a named owner.</p>
    </Story>
  </>,
  "shopify-theme-customisation": <>
    <Sample title="Section brief · A product comparison block">
      <blockquote>Let shoppers compare two models without leaving the product page.</blockquote>
      <p>The merchant chooses a related product. The theme pulls shared specifications into aligned rows, highlights differences and omits a row when neither model has a value. On a phone, each label stays close to both values.</p>
    </Sample>
    <Story title="Theme setting, product field or app?">
      <p>A campaign headline belongs in the theme editor when the merchandising team changes it by page. A material description belongs with the product when several pages use it. A subscription or loyalty balance may depend on an app that owns the transaction.</p>
      <p>We identify the source of each value before writing Liquid. That helps prevent editors from updating the same information in several places and reduces the chance of contradictory pricing or product details.</p>
    </Story>
    <Pathway title="Review a theme release safely" stages={[
      ["Duplicate", "Record the live version and prepare a separate preview."],
      ["Exercise", "Try missing values, long titles, sold-out options and app embeds."],
      ["Publish", "Agree on a release window and retain the previous theme for recovery."],
    ]} />
  </>,
  "shopify-store-management": <>
    <Matrix title="A product drop from brief to close" columns={["Timing", "Merchandising work", "Approval point"]} rows={[
      ["Before launch", "Check product data, image order, stock and collection membership.", "Confirm prices, available quantities and the release time zone."],
      ["At release", "Publish the collection, switch navigation and test promotional links.", "Verify the first order against the offer and fulfillment rules."],
      ["While live", "Watch low-stock items and customer questions.", "Agree on substitutions or remove unavailable products from featured slots."],
      ["After the offer", "Remove banners, end discounts and archive campaign assets.", "Review exceptions and changes needed for the next release."],
    ]} />
    <Story title="What stays with your team?">
      <p>You decide pricing, available inventory and which promotions can overlap. We translate those decisions into scheduled changes and keep a record of approvals. When several people edit the store, we assign a single owner to each collection or campaign during its release window.</p>
      <p>For a monthly estimate, send the approximate catalog size, typical number of product changes, selling regions and campaign calendar. A store with a small catalog and frequent launches can need more support than a large stable range.</p>
    </Story>
  </>,
  "ecommerce-marketing": <>
    <Story title="Which products can support paid promotion?">
      <p>We start with the economics of an order. A popular product can become a poor acquisition offer once discounts, fulfillment, returns and payment fees are included. We ask which items have enough stock and contribution to support a campaign.</p>
      <p>We also check where each click lands. Someone responding to a bundle ad should see the included items, available variants and combined price without piecing the offer together across several pages.</p>
    </Story>
    <Sample title="Worked example · One illustrative order">
      <blockquote>$100 collected − $55 product cost − $15 variable costs = $30 before advertising.</blockquote>
      <p>At a $20 acquisition cost, $10 remains toward overhead and profit. A further $10 discount uses that entire amount if the other costs stay fixed. That changes which promotion is worth testing.</p>
    </Sample>
    <Story title="What happens after the first order?">
      <p>We separate first-time buyers from repeat customers when the data supports it. For a replenishable product, a reminder near the expected reorder date may be useful. A durable product may call for care instructions and complementary items instead. We check repeat orders before including their value in a spending decision.</p>
      <NextStep href="/services/email-marketing/">Explore post-purchase email journeys</NextStep>
    </Story>
  </>,
} satisfies Guides;
