import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap", weight: ["400", "500", "600", "700", "800"] });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Jersey Home Cash Buyer | Sell Your NJ House As-Is for Cash",
    template: "%s | Jersey Home Cash Buyer",
  },
  description: SITE.description,
  keywords: [
    "sell my house fast NJ",
    "we buy houses NJ",
    "cash home buyers NJ",
    "sell house as is NJ",
    "sell inherited house NJ",
    "New Jersey cash home buyers",
    "sell house for cash New Jersey",
  ],
  category: "Real Estate",
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: SITE.url,
    title: "Jersey Home Cash Buyer | Sell Your NJ House As-Is for Cash",
    description: SITE.description,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: "New Jersey home exterior" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jersey Home Cash Buyer | Sell Your NJ House As-Is for Cash",
    description: SITE.description,
    images: [SITE.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  other: {
    "format-detection": "telephone=no",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: SITE.name,
        url: SITE.url,
        logo: { "@type": "ImageObject", url: `${SITE.url}/logo.svg`, width: 512, height: 512 },
        description:
          "Jersey Home Cash Buyer is a direct cash home buyer serving all 21 counties and 564 municipalities in New Jersey. We buy houses, condos, townhomes, multi-family buildings, and rental properties as-is.",
        areaServed: { "@type": "State", name: "New Jersey", containedInPlace: { "@type": "Country", name: "United States" } },
        knowsAbout: ["cash home buying", "as-is home sales", "New Jersey real estate", "inherited homes", "multi-family sales"],
        ...(SITE.phone || SITE.email
          ? {
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  contactType: "sales",
                  areaServed: "US-NJ",
                  availableLanguage: "English",
                  ...(SITE.phone ? { telephone: SITE.phone } : {}),
                  ...(SITE.email ? { email: SITE.email } : {}),
                },
              ],
            }
          : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        publisher: { "@id": `${SITE.url}/#organization` },
        inLanguage: "en-US",
      },
    ],
  };

  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <JsonLd data={org} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white">
          Skip to content
        </a>
        <Header />
        <main id="main" className="pb-16 lg:pb-0">{children}</main>
        <Footer />
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-card/95 px-4 py-2.5 backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-[12px] font-extrabold text-ink">Sell as-is. No fees. No repairs.</p>
              <p className="truncate text-[11px] text-muted">No-obligation cash offer</p>
            </div>
            <a href="#offer" className="btn btn-gold shrink-0 !px-4 !py-2.5 !text-[13px]">
              Get My Offer
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
