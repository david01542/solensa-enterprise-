import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { InquiryForm } from "@/components/inquiry-form";
import { SilverImageFrame } from "@/components/silver-image-frame";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Solensa Enterprise for business, technology, research and career inquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      <section className="contact-intro" aria-labelledby="contact-heading">
        <div className="container-main contact-intro-inner contact-intro-layout">
          <div>
            <p className="eyebrow contact-eyebrow">Solensa Enterprise / Contact</p>
            <h1 id="contact-heading">Let&apos;s talk?</h1>
            <p className="contact-intro-copy">Tell us what you&apos;re working on and where you want to go next.</p>
            <Link href="#inquiry-form" className="contact-intro-link contact-intro-primary">Start a conversation <ArrowUpRight aria-hidden="true" size={17} /></Link>
          </div>
          <div className="contact-intro-action">
            <SilverImageFrame src="/images/solensa/showcase/silver-flow.webp" alt="Silver fluid form representing a conversation taking shape" caption="Solensa Enterprise / Contact" />
            <p>For enterprise partnerships, technology development, research collaboration and general inquiries.</p>
          </div>
        </div>
      </section>
      <section className="contact-form-section" aria-label="Send Solensa an inquiry">
        <div className="container-main contact-form-layout">
          <div className="contact-form-aside">
            <p className="eyebrow">How can we help?</p>
            <p>Share a little context and the right person on our team will follow up.</p>
          </div>
          <div id="inquiry-form" className="contact-form-card">
            <InquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
