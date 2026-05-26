import Link from "next/link";

export const dashboardNavigation = [
  { label: "Overview", href: "/dashboard" },
  { label: "Campaigns", href: "/dashboard/campaigns" },
  { label: "Keywords", href: "/dashboard/keywords" },
  { label: "Search Terms", href: "/dashboard/search-terms" },
  { label: "AI Reports", href: "/dashboard/reports" },
  { label: "Alerts", href: "/dashboard/alerts" },
  { label: "Settings", href: "/dashboard/settings" },
] as const;

export type DashboardNavigationHref =
  (typeof dashboardNavigation)[number]["href"];

type DashboardSidebarProps = {
  activeHref: DashboardNavigationHref;
};

export function DashboardSidebar({ activeHref }: DashboardSidebarProps) {
  return (
    <aside className="border-b border-[#E0E0E0] bg-white lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between px-6 py-5 lg:block">
        <Link
          href="/"
          className="text-2xl font-semibold tracking-tight text-[#1A1A1A]"
        >
          Acosly
        </Link>
        <Link
          href="/connect"
          className="rounded-full bg-[#0F6E56] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1D9E75] lg:hidden"
        >
          Connect
        </Link>
      </div>

      <nav
        aria-label="Dashboard navigation"
        className="flex gap-2 overflow-x-auto px-4 pb-4 lg:flex-1 lg:flex-col lg:overflow-visible lg:px-4 lg:pb-0"
      >
        {dashboardNavigation.map((item) => {
          const isActive = item.href === activeHref;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "bg-[#0F6E56] text-white shadow-lg shadow-[#0F6E56]/15"
                  : "text-[#555555] hover:bg-[#F8F8F6] hover:text-[#1A1A1A]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="hidden p-4 lg:block">
        <div className="rounded-3xl border border-[#E0E0E0] bg-[#F8F8F6] p-5">
          <p className="text-sm font-semibold text-[#1A1A1A]">Amazon Ads</p>
          <p className="mt-1 text-sm text-[#555555]">Not connected</p>
          <Link
            href="/connect"
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-[#0F6E56] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D9E75]"
          >
            Connect account
          </Link>
        </div>
      </div>
    </aside>
  );
}
