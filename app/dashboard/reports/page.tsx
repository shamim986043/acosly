import type { Metadata } from "next";
import { DashboardComingSoon } from "@/components/dashboard-coming-soon";

export const metadata: Metadata = {
  title: "AI Reports | Acosly",
  description:
    "Weekly AI-assisted Amazon Ads insights coming soon to Acosly after enough campaign data is synced.",
};

export default function ReportsPage() {
  return (
    <DashboardComingSoon
      activeHref="/dashboard/reports"
      title="AI Reports"
      subtitle="Weekly AI-assisted advertising insights will appear here after Acosly has enough synced campaign performance data."
      previewItems={[
        "Weekly performance summary",
        "Optimization opportunities",
        "Plain-English campaign insights",
      ]}
    />
  );
}
