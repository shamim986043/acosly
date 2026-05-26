import type { Metadata } from "next";
import { DashboardComingSoon } from "@/components/dashboard-coming-soon";

export const metadata: Metadata = {
  title: "Keywords | Acosly",
  description:
    "Keyword performance, bids, match types, and optimization recommendations coming soon to Acosly.",
};

export default function KeywordsPage() {
  return (
    <DashboardComingSoon
      activeHref="/dashboard/keywords"
      title="Keywords"
      subtitle="Keyword performance, bids, match types, and optimization recommendations will appear here after campaign data is synced."
      previewItems={[
        "Keyword bid monitoring",
        "Match type performance",
        "AI-assisted keyword suggestions",
      ]}
    />
  );
}
