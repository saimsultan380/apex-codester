import { ArrowUpRight, LayoutTemplate, PackageCheck, ShoppingBag, TrendingUp } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { CommerceContact, CommerceFaq, CommerceHero, commerceArticle, commerceEyebrow, commerceHeading } from "./commerce-service-layout";

export const ecommerceShopify = {
  slug: "ecommerce-shopify",
  title: "Shopify & E-commerce Services | Apex Codester",
  description: "Build, improve or manage your Shopify store with help for setup, theme customisation, merchandising, and marketing. Plan your next launch with Apex Codester.",
  image: "/services/ecommerce-shopify-hero.webp",
} as const;

const offers = [
  { icon: ShoppingBag, slug: "shopify-store-setup", title: "Shopify store setup", body: "Set up your catalog, shipping and payments. Test representative orders before opening the storefront." },
  { icon: LayoutTemplate, slug: "shopify-theme-customisation", title: "Shopify theme customisation", body: "Build editable storefront sections and improve the product and collection templates shoppers rely on." },
  { icon: PackageCheck, slug: "shopify-store-management", title: "Shopify store management", body: "Keep products, stock, collections and promotions aligned as your store changes." },
  { icon: TrendingUp, slug: "ecommerce-marketing", title: "E-commerce marketing", body: "Connect products and offers to landing pages, acquisition campaigns and repeat-order opportunities." },
];

const questions = [
  ["Can you help if we already have a Shopify store?", "Yes. Start with the problems shoppers or store staff encounter. We can scope theme improvements, recurring merchandising or marketing support around the existing store."],
  ["Can you migrate a store from another platform?", "We can scope a migration after reviewing products, variants, customer data, integrations and existing URLs. The plan identifies which records can transfer and what must be verified before launch."],
  ["Can you work with the theme we already use?", "Yes. We review the theme version, template structure and app dependencies first, then recommend changes the merchandising team can maintain."],
  ["What stays with the store owner?", "Your team owns the Shopify account, payment approvals and business decisions about prices, stock and policies. We document the setup and agree on access and who can approve releases."],
] as const;

export function EcommerceShopify({ breadcrumbs }: { breadcrumbs: ReactNode }) {
  return (
    <article className={commerceArticle}>
      <CommerceHero breadcrumbs={breadcrumbs} title="Shopify and E-commerce Services for Stores Ready to"
        accent="Launch, Sell and Grow" description="Build a Shopify store your customers can shop and your team can run. We set up new stores, improve storefronts, manage catalog changes and plan campaigns around the products you can deliver."
        image={ecommerceShopify.image} group={ecommerceShopify.slug} action="Discuss your Shopify store" scopeLabel="Explore Shopify services" />

      <section id="scope" className="scroll-mt-24 border-t border-border py-14 md:py-20">
        <p className={commerceEyebrow}>Shopify services</p>
        <h2 className={`mt-3 ${commerceHeading}`}>Choose where your store needs help</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {offers.map(({ icon: Icon, slug, title, body }) => (
            <Link key={slug} href={`/services/${slug}/`} className="group block rounded-2xl border border-border bg-surface-1 p-6 transition-colors hover:border-accent md:p-8">
              <div className="flex items-center justify-between gap-4"><Icon aria-hidden className="size-6 text-accent-data" /><ArrowUpRight aria-hidden className="size-5 text-accent" /></div>
              <h3 className="mt-4 font-display text-2xl tracking-tight group-hover:text-accent">{title}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-muted">{body}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-14 rounded-3xl bg-surface-2 p-6 md:mb-20 md:p-10">
        <h2 className={commerceHeading}>We test the path from product to fulfillment</h2>
        <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Discovery", "Can buyers reach the right product or collection from search, navigation or an ad?"],
            ["Selection", "Do price, images and availability match the selected variant?"],
            ["Purchase", "Does checkout show the expected shipping and payment options?"],
            ["Fulfillment", "Does the order reach the right team with the correct item and instructions?"],
          ].map(([title, body]) => (
            <li key={title} className="border-t border-border pt-4"><h3 className="font-display text-xl">{title}</h3><p className="mt-2 leading-relaxed text-muted">{body}</p></li>
          ))}
        </ol>
      </section>

      <CommerceFaq title="E-commerce and Shopify FAQs" questions={questions} />
      <CommerceContact title="What’s next for your store?" description="Share your store URL or product brief, the markets you sell in and the part of the buying journey you want to improve."
        action="Start a Shopify brief" related={{ href: "/services/", label: "Explore all services" }} />
    </article>
  );
}
