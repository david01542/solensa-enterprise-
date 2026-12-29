import type { Metadata } from "next";
import { ServicesDirectoryPage } from "@/components/services/services-directory-page";

export const metadata: Metadata = {
  title: "Services | Solensa Enterprise",
  description: "Explore Solensa Enterprise service areas across intelligent automation, software engineering, enterprise systems, digital experiences, mobile applications and infrastructure.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <ServicesDirectoryPage />;
}
