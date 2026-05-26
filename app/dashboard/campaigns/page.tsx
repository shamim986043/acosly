import type { Metadata } from "next";
import { DashboardComingSoon } from "@/components/dashboard-coming-soon";

export const metadata: Metadata = {
  title: "Campaigns | Acosly",
  description:
    "Campaign-level Amazon Ads performance and optimization controls coming soon to Acosly after API approval.",
};

export default function CampaignsPage() {
  return (
    <DashboardComingSoon
      activeHref="/dashboard/campaigns"
      title="Campaigns"
      subtitle="Campaign-level performance and optimization controls will appear here after Amazon Ads API access is approved and connected."
      previewItems={[
        "Campaign status and budget review",
        "ACoS and sales performance tracking",
        "Rule-based bid optimization history",
      ]}
    />
  );
}
