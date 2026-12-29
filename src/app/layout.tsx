import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BackToTop } from "@/components/back-to-top";
import { CookieConsent } from "@/components/cookie-consent";
import { NewsletterPopup } from "@/components/newsletter-popup";
import { LocalizedContent } from "@/components/localized-content";
import { MarketProvider } from "@/components/market-provider";
import { LocaleAttributes } from "@/components/locale-experience";
import { SiteScrollMotion } from "@/components/motion/site-scroll-motion";
import { SiteBreadcrumb } from "@/components/site-breadcrumb";
import "./globals.css";
import "./solensa-services.css";
import "./solensa-hero-v2.css";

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
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Solensa Enterprise | Engineering Intelligence",
    description:
      "Custom software, AI applications and applied research built for complex organizational challenges.",
    type: "website",
    url: "https://solensaenterprise.com",
    siteName: "Solensa Enterprise",
  },
  twitter: {
    card: "summary",
    title: "Solensa Enterprise | Engineering Intelligence",
    description:
      "Custom software, AI applications and applied research built for complex organizational challenges.",
  },
  icons: {
    icon: [{ url: "/images/solensa/solensa-mark-icon.png", type: "image/png", sizes: "256x256" }],
    shortcut: "/images/solensa/solensa-mark-icon.png",
    apple: "/images/solensa/solensa-mark-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <MarketProvider>
          <LocalizedContent>
            <LocaleAttributes />
            <SiteScrollMotion />
            <Header />
            <SiteBreadcrumb />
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
