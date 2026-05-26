import type { Metadata } from "next";
import { DashboardComingSoon } from "@/components/dashboard-coming-soon";

export const metadata: Metadata = {
  title: "Search Terms | Acosly",
  description:
    "Search term reports and negative keyword opportunities coming soon to Acosly after Amazon Ads reporting access is connected.",
};

export default function SearchTermsPage() {
  return (
    <DashboardComingSoon
      activeHref="/dashboard/search-terms"
      title="Search Terms"
      subtitle="Search term reports and negative keyword opportunities will appear here after Amazon Ads reporting access is connected."
      previewItems={[
        "Search term report review",
        "Wasted spend detection",
        "Negative keyword recommendations",
      ]}
    />
  );
}
