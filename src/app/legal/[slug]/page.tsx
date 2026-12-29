import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChangeCookieButton } from "@/components/change-cookie-button";
import { SilverImageFrame } from "@/components/silver-image-frame";

type Props = { params: Promise<{ slug: string }> };

const pages = {
  "terms-of-use": {
    title: "Terms of Use",
    eyebrow: "Legal",
    sections: [
      "Introduction",
      "Acceptance of Terms",
      "Website Access and Eligibility",
      "Permitted Website Use",
      "Prohibited Activities",
      "Intellectual Property Rights",
      "Copyright and Trademarks",
      "Website Content and Information",
      "Service Descriptions",
      "Third-Party Links",
      "Third-Party Services",
      "User Submissions",
      "Inquiry Forms and Communications",
      "Disclaimer of Warranties",
      "Limitation of Liability",
      "Indemnification",
      "Website Availability",
      "Changes to Terms",
      "Governing Law",
      "Contact Information",
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    eyebrow: "Legal",
    sections: [
      "Introduction",
      "Information We Collect",
      "Personal Information",
      "Automatically Collected Information",
      "Cookies and Tracking Technologies",
      "How We Use Information",
      "Website Analytics",
      "Contact Form Information",
      "Data Sharing and Disclosure",
      "Third-Party Service Providers",
      "Data Storage and Security",
      "Data Retention",
      "International Data Transfers",
      "User Privacy Rights",
      "Data Access and Correction",
      "Data Deletion Requests",
      "Children's Privacy",
      "Policy Updates",
      "Contact Information",
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    eyebrow: "Legal",
    sections: [
      "What Cookies Are",
      "Essential Cookies",
      "Analytics Cookies",
      "Functional Cookies",
      "Marketing Cookies",
      "Cookie Preferences",
      "Managing Cookies",
      "Third-Party Cookies",
      "Policy Updates",
      "Contact Information",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug as keyof typeof pages];
  return page
    ? {
        title: page.title,
        description: `Solensa Enterprise ${page.title} information.`,
        alternates: { canonical: `/legal/${slug}` },
      }
    : { title: "Legal" };
}

export default async function LegalPage({ params }: Props) {
  const { slug } = await params;
  const page = pages[slug as keyof typeof pages];
  if (!page) return notFound();
  return (
    <>
      <section className="editorial-page-hero relative overflow-hidden bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]">
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,transparent_49.95%,rgba(229,233,236,.055)_50%,transparent_50.05%)]" />
        <div className="container-main editorial-page-hero-inner relative">
          <div className="editorial-page-hero-copy">
            <p className="eyebrow text-[var(--solensa-platinum)]">{page.eyebrow}</p>
            <h1 className="type-page-title">{page.title}</h1>
            <p className="editorial-page-hero-description">Solensa Enterprise {page.title.toLowerCase()} information.</p>
          </div>
          <SilverImageFrame src="/images/solensa/showcase/silver-systems.webp" alt={`Silver structure accompanying the ${page.title.toLowerCase()}`} caption={`Solensa Enterprise / ${page.title}`} />
        </div>
      </section>
      <section className="bg-[var(--solensa-white)] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.28fr_1fr]">
          <aside className="border-t border-[var(--solensa-obsidian)]/20 pt-5">
            <p className="text-xs font-bold uppercase tracking-[.12em] text-[var(--solensa-gunmetal)]">Contents</p>
            <div className="mt-5 space-y-3 text-xs text-[var(--solensa-obsidian)]/68">
              {page.sections.map((section) => (
                <p key={section}>{section}</p>
              ))}
            </div>
          </aside>
          <div className="max-w-3xl space-y-10">
            {slug === "cookie-policy" && <ChangeCookieButton />}
            <p className="font-serif text-3xl leading-relaxed text-[var(--solensa-obsidian)]">
              This page describes the current or anticipated operation of the Solensa Enterprise
              website. Jurisdiction-specific provisions should be finalized by qualified legal
              counsel before publication.
            </p>
            {page.sections.map((section, index) => (
              <section key={section}>
                <h2 className="font-serif text-3xl text-[var(--solensa-obsidian)]">
                  {String(index + 1).padStart(2, "0")} {section}
                </h2>
                <p className="mt-5 leading-8 text-[var(--solensa-obsidian)]/72">
                  {slug === "privacy-policy"
                    ? "This section identifies the categories of information, purposes and controls relevant to this policy. Collection is limited to information submitted through current website forms and technical information collected by the hosting platform or enabled analytics services."
                    : slug === "cookie-policy"
                      ? "This section explains the category of cookies or similar storage described on this page. Essential storage is used for core functionality; optional analytics, functional and marketing categories only operate according to the user's selected preferences."
                      : "These terms set out the general rules governing access to and use of this website and its information. Applicable law, eligibility requirements and jurisdiction-specific conditions remain subject to legal review."}
                </p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
