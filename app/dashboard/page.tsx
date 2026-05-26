import type { Metadata } from "next";
import Link from "next/link";
import { DashboardSidebar } from "@/components/dashboard-sidebar";

export const metadata: Metadata = {
  title: "Dashboard | Acosly",
  description:
    "Review demo KDP Amazon Ads performance and optimization opportunities in the Acosly dashboard.",
};

type DashboardPageProps = {
  searchParams: Promise<{
    amazon_status?: string | string[] | undefined;
  }>;
};

function firstSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

const stats = [
  { label: "Total Spend", value: "$428.20" },
  { label: "Sales", value: "$1,920.00" },
  { label: "ACoS", value: "22.3%" },
  { label: "Clicks", value: "1,284" },
];

const campaigns = [
  {
    name: "Low Content Books - Auto",
    status: "Active",
    spend: "$128.40",
    sales: "$520.00",
    acos: "24.6%",
    recommendation: "Monitor",
  },
  {
    name: "Puzzle Books - Manual",
    status: "Active",
    spend: "$96.20",
    sales: "$610.00",
    acos: "15.8%",
    recommendation: "Increase budget",
  },
  {
    name: "Coloring Books - Auto",
    status: "Paused",
    spend: "$203.60",
    sales: "$790.00",
    acos: "25.7%",
    recommendation: "Review search terms",
  },
];

const aiSuggestions = [
  "Lower bids on high ACoS keywords",
  "Add converting search terms as exact match keywords",
  "Block irrelevant search terms as negative keywords",
];

const approvalNotes = [
  "Acosly never asks for Amazon login passwords",
  "Users connect through OAuth authorization",
  "Users control connection and automation settings",
  "Campaign-changing actions will require user consent",
];

function statusClasses(status: string) {
  if (status === "Active") {
    return "bg-[#0F6E56]/10 text-[#0F6E56]";
  }

  return "bg-[#555555]/10 text-[#555555]";
}

function recommendationClasses(recommendation: string) {
  if (recommendation === "Increase budget") {
    return "bg-[#1D9E75]/10 text-[#0F6E56]";
  }

  if (recommendation === "Review search terms") {
    return "bg-amber-100 text-amber-800";
  }

  return "bg-[#F8F8F6] text-[#555555]";
}

export default async function DashboardPage({
  searchParams,
}: DashboardPageProps) {
  const params = await searchParams;
  const amazonStatus = firstSearchParam(params.amazon_status);

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#1A1A1A]">
      <div className="lg:flex">
        <DashboardSidebar activeHref="/dashboard" />

        <main className="min-w-0 flex-1 lg:pl-72">
          <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
            <header className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
                  Overview
                </p>
                <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em]">
                  Dashboard
                </h1>
                <p className="mt-3 max-w-2xl leading-7 text-[#555555]">
                  Review your KDP advertising performance and optimization
                  opportunities.
                </p>
              </div>
              <Link
                href="/connect"
                className="inline-flex items-center justify-center rounded-full bg-[#0F6E56] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0F6E56]/15 transition hover:bg-[#1D9E75]"
              >
                Connect Amazon Ads
              </Link>
            </header>

            {amazonStatus === "received" ? (
              <section className="mt-8 rounded-3xl border border-[#0F6E56]/20 bg-[#0F6E56]/10 p-5">
                <p className="leading-7 text-[#1A1A1A]">
                  Amazon authorization code was received. Token exchange is not
                  active yet. This confirms the callback route is working.
                </p>
              </section>
            ) : null}

            <section className="mt-8 rounded-3xl border border-[#0F6E56]/20 bg-[#0F6E56]/10 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <p className="leading-7 text-[#1A1A1A]">
                Amazon Ads is not connected yet. Connect your account through
                the official OAuth authorization flow to start syncing campaign
                data.
              </p>
              <Link
                href="/connect"
                className="mt-4 inline-flex shrink-0 items-center justify-center rounded-full bg-[#0F6E56] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D9E75] sm:mt-0"
              >
                Connect Amazon Ads
              </Link>
            </section>

            <section aria-labelledby="stats-heading" className="mt-8">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h2 id="stats-heading" className="text-xl font-semibold">
                  Performance snapshot
                </h2>
                <p className="text-sm text-[#555555]">
                  Demo data shown until Amazon Ads is connected.
                </p>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <article
                    key={stat.label}
                    className="rounded-3xl border border-[#E0E0E0] bg-white p-5 shadow-sm"
                  >
                    <p className="text-sm font-medium text-[#555555]">
                      {stat.label}
                    </p>
                    <p className="mt-3 text-3xl font-semibold tracking-[-0.03em]">
                      {stat.value}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <div className="mt-8 grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
              <section
                aria-labelledby="campaign-overview-heading"
                className="rounded-3xl border border-[#E0E0E0] bg-white shadow-sm"
              >
                <div className="border-b border-[#E0E0E0] p-6">
                  <h2
                    id="campaign-overview-heading"
                    className="text-xl font-semibold"
                  >
                    Campaign Overview
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-[#555555]">
                    This dashboard currently displays sample data for product
                    demonstration. Real campaign data will appear after the user
                    connects an Amazon Ads account through the official
                    authorization flow.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-left text-sm">
                    <thead className="bg-[#F8F8F6] text-xs uppercase tracking-[0.14em] text-[#555555]">
                      <tr>
                        <th scope="col" className="px-6 py-4 font-semibold">
                          Campaign
                        </th>
                        <th scope="col" className="px-6 py-4 font-semibold">
                          Status
                        </th>
                        <th scope="col" className="px-6 py-4 font-semibold">
                          Spend
                        </th>
                        <th scope="col" className="px-6 py-4 font-semibold">
                          Sales
                        </th>
                        <th scope="col" className="px-6 py-4 font-semibold">
                          ACoS
                        </th>
                        <th scope="col" className="px-6 py-4 font-semibold">
                          Recommendation
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E0E0E0]">
                      {campaigns.map((campaign) => (
                        <tr key={campaign.name}>
                          <th
                            scope="row"
                            className="whitespace-nowrap px-6 py-5 font-semibold text-[#1A1A1A]"
                          >
                            {campaign.name}
                          </th>
                          <td className="px-6 py-5">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses(
                                campaign.status,
                              )}`}
                            >
                              {campaign.status}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-6 py-5 text-[#555555]">
                            {campaign.spend}
                          </td>
                          <td className="whitespace-nowrap px-6 py-5 text-[#555555]">
                            {campaign.sales}
                          </td>
                          <td className="whitespace-nowrap px-6 py-5 text-[#555555]">
                            {campaign.acos}
                          </td>
                          <td className="px-6 py-5">
                            <span
                              className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${recommendationClasses(
                                campaign.recommendation,
                              )}`}
                            >
                              {campaign.recommendation}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <aside className="space-y-6">
                <section className="rounded-3xl border border-[#E0E0E0] bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-semibold">
                    AI Suggestions Preview
                  </h2>
                  <div className="mt-5 space-y-3">
                    {aiSuggestions.map((suggestion) => (
                      <article
                        key={suggestion}
                        className="rounded-2xl border border-[#E0E0E0] bg-[#F8F8F6] p-4"
                      >
                        <div className="mb-3 h-2 w-10 rounded-full bg-[#1D9E75]" />
                        <p className="font-semibold leading-6">{suggestion}</p>
                      </article>
                    ))}
                  </div>
                  <p className="mt-5 text-sm leading-6 text-[#555555]">
                    AI suggestions will activate after campaign data is synced.
                  </p>
                </section>

                <section className="rounded-3xl border border-[#E0E0E0] bg-white p-6 shadow-sm">
                  <h2 className="text-xl font-semibold">Weekly AI report</h2>
                  <p className="mt-3 leading-7 text-[#555555]">
                    Your first report will appear after Acosly syncs enough
                    campaign performance data.
                  </p>
                </section>
              </aside>
            </div>

            <section className="mt-8 rounded-3xl border border-[#E0E0E0] bg-[#0A0A0A] p-6 text-white shadow-sm">
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#64D8AD]">
                    Secure access
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em]">
                    Built for official Amazon Ads authorization
                  </h2>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {approvalNotes.map((note) => (
                    <li
                      key={note}
                      className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-sm leading-6 text-white/75"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
