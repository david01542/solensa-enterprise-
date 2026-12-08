import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BackToTop } from "@/components/back-to-top";
import { CookieConsent } from "@/components/cookie-consent";
import { NewsletterPopup } from "@/components/newsletter-popup";
import { LocalizedContent } from "@/components/localized-content";
import { siteTranslations } from "@/lib/translations";
import { MarketProvider } from "@/components/market-provider";
import { LocaleAttributes } from "@/components/locale-experience";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://solensaenterprise.com"),
  title: {
    default: "Solensa Enterprise | AI, Software & Digital Transformation",
    template: "%s | Solensa Enterprise",
  },
  description:
    "Solensa Enterprise provides custom software development, artificial intelligence, enterprise systems, digital transformation and applied research solutions for organizations.",
  keywords: [
    "custom software development",
    "artificial intelligence solutions",
    "digital transformation",
    "enterprise software",
    "software engineering",
    "applied research",
    "business process automation",
  ],
  alternates: { canonical: "/en" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Solensa Enterprise | Engineering Intelligence",
    description:
      "Custom software, AI applications and applied research built for complex organizational challenges.",
    type: "website",
    url: "https://solensaenterprise.com/en",
    siteName: "Solensa Enterprise",
  },
  twitter: {
    card: "summary",
    title: "Solensa Enterprise | Engineering Intelligence",
    description:
      "Custom software, AI applications and applied research built for complex organizational challenges.",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable}`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <MarketProvider>
          <LocalizedContent translations={siteTranslations}>
            <LocaleAttributes />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <BackToTop />
            <CookieConsent />
            <NewsletterPopup />
          </LocalizedContent>
        </MarketProvider>
      </body>
    </html>
  );
}
