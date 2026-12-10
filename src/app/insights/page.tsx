import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { InsightsDirectory } from "@/components/insights-directory";

export const metadata: Metadata = {
  title: "Insights",
  description: "Technology insights, research articles and engineering perspectives from Solensa Enterprise.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights & Publications"
        title="Ideas for a changing technology landscape."
        description="Analysis and perspectives across artificial intelligence, software, engineering and applied research."
        image="https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=2200&q=85"
        imageAlt="Editorial writing and research publications workspace"
      />
      <InsightsDirectory />
    </>
  );
}
