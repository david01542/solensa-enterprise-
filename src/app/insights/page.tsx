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
        description="Analysis and perspectives across artificial intelligence, software, engineering and applied research."        visualSrc="/images/solensa/showcase/silver-flow.webp"
        visualAlt="A flowing silver structure representing evolving technology"
      />
      <InsightsDirectory />
    </>
  );
}
