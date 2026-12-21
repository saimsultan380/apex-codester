import { SiteFooter } from "@/components/layout/site-footer";
import { SiteFrame } from "@/components/layout/site-frame";
import { PRELOADER_STORAGE_KEY, site } from "@/content/site";
import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Geist, Instrument_Serif, Syne } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Software & Growth Studio`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: "#07080B",
  colorScheme: "dark",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const jar = await cookies();
  const preloaderDone = jar.get(PRELOADER_STORAGE_KEY)?.value === "1";

  return (
    <html
      lang="en"
      data-theme="dark"
      data-preloader={preloaderDone ? "done" : undefined}
      suppressHydrationWarning
      className={`${geist.variable} ${syne.variable} ${instrument.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="flex min-h-svh flex-col font-sans">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteFrame footer={<SiteFooter />} skipPreloader={preloaderDone}>
          {children}
        </SiteFrame>
      </body>
    </html>
  );
}
