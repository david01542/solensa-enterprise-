import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChangeCookieButton } from "@/components/change-cookie-button";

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
  const heroImage =
    slug === "terms-of-use"
      ? "photo-1450101499163-c8848c66ca85"
      : slug === "privacy-policy"
        ? "photo-1554774853-b414d2a6d9a1"
        : "photo-1555421689-491a97ff2040";
  const heroAlt =
    slug === "terms-of-use"
      ? "Legal document and contract review"
      : slug === "privacy-policy"
        ? "Privacy and information security workspace"
        : "Cookie and website preference controls";

  return (
    <>
      <section className="relative min-h-[440px] overflow-hidden bg-[#10232D] pb-20 pt-36 text-[#FBF7F3]">
        <Image
          fill
          priority
          src={`https://images.unsplash.com/${heroImage}?auto=format&fit=crop&w=2200&q=85`}
          alt={heroAlt}
          sizes="100vw"
          className="object-cover opacity-26"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_84%_22%,rgba(236,136,102,0.2),transparent_48%),linear-gradient(90deg,rgba(16,35,45,0.95),rgba(16,35,45,0.45))]"
        />
        <div className="container-main relative">
          <p className="eyebrow mb-6 text-[#F4A588]">{page.eyebrow}</p>
          <h1 className="display text-5xl sm:text-7xl lg:text-8xl">{page.title}</h1>
        </div>
      </section>
      <section className="bg-[#FBF7F3] py-24">
        <div className="container-main grid gap-12 lg:grid-cols-[.28fr_1fr]">
          <aside className="border-t border-[#162E3A]/20 pt-5">
            <p className="text-xs font-bold uppercase tracking-[.12em] text-[#B94B2B]">Contents</p>
            <div className="mt-5 space-y-3 text-xs text-[#162E3A]/68">
              {page.sections.map((section) => (
                <p key={section}>{section}</p>
              ))}
            </div>
          </aside>
          <div className="max-w-3xl space-y-10">
            {slug === "cookie-policy" && <ChangeCookieButton />}
            <p className="font-serif text-3xl leading-relaxed text-[#162E3A]">
              This page describes the current or anticipated operation of the Solensa Enterprise
              website. Jurisdiction-specific provisions should be finalized by qualified legal
              counsel before publication.
            </p>
            {page.sections.map((section, index) => (
              <section key={section}>
                <h2 className="font-serif text-3xl text-[#162E3A]">
                  {String(index + 1).padStart(2, "0")} {section}
                </h2>
                <p className="mt-5 leading-8 text-[#162E3A]/72">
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
