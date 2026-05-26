import type { Metadata } from "next";
import { DashboardComingSoon } from "@/components/dashboard-coming-soon";

export const metadata: Metadata = {
  title: "Settings | Acosly",
  description:
    "Amazon Ads connection controls, ACoS targets, automation preferences, and consent settings coming soon to Acosly.",
};

export default function SettingsPage() {
  return (
    <DashboardComingSoon
      activeHref="/dashboard/settings"
      title="Settings"
      subtitle="Account connection, ACoS targets, automation preferences, and consent controls will be managed here."
      previewItems={[
        "Amazon Ads connection controls",
        "Target ACoS preferences",
        "Automation consent settings",
      ]}
    />
  );
}
