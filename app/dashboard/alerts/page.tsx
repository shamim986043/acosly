import type { Metadata } from "next";
import { DashboardComingSoon } from "@/components/dashboard-coming-soon";

export const metadata: Metadata = {
  title: "Alerts | Acosly",
  description:
    "Budget alerts, ACoS spike warnings, and campaign monitoring notifications coming soon to Acosly.",
};

export default function AlertsPage() {
  return (
    <DashboardComingSoon
      activeHref="/dashboard/alerts"
      title="Alerts"
      subtitle="Budget alerts, ACoS spike warnings, and campaign monitoring notifications will appear here after account connection."
      previewItems={[
        "Daily budget warnings",
        "ACoS spike detection",
        "Overspend monitoring",
      ]}
    />
  );
}
