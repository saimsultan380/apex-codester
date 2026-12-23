import { deploymentNoindex, siteOrigin } from "@/lib/site-url";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteFrame } from "@/components/layout/site-frame";
import { PRELOADER_STORAGE_KEY, site } from "@/content/site";
import { THEME_COLORS, THEME_STORAGE_KEY } from "@/lib/theme";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

const geist = localFont({
  src: "../public/fonts/geist.woff2",
  weight: "100 900",
  variable: "--font-geist",
  display: "swap",
});

const syne = localFont({
  src: "../public/fonts/syne.woff2",
  weight: "400 800",
  variable: "--font-syne",
  display: "swap",
});

const instrument = localFont({
  src: [
    { path: "../public/fonts/instrument-serif.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  adjustFontFallback: "Times New Roman",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  ...(deploymentNoindex ? { robots: { index: false, follow: false } } : {}),
  title: {
    default: `${site.name} — Software & Growth Studio`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: THEME_COLORS.light,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${syne.variable} ${instrument.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})==="dark"){document.documentElement.dataset.theme="dark";document.querySelector('meta[name="theme-color"]')?.setAttribute("content",${JSON.stringify(THEME_COLORS.dark)})}}catch{}`,
          }}
        />
      </head>
      <body suppressHydrationWarning className="flex min-h-svh flex-col font-sans">
        <Script id="apex-preloader" strategy="beforeInteractive">
          {`try{if(sessionStorage.getItem("${PRELOADER_STORAGE_KEY}")==="1")document.documentElement.dataset.preloader="done"}catch(e){}`}
        </Script>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteFrame footer={<SiteFooter />}>{children}</SiteFrame>
      </body>
    </html>
  );
}
