import type { Metadata } from "next";
import Link from "next/link";
import { ConnectAction } from "./connect-action";

export const metadata: Metadata = {
  title: "Connect Amazon Ads | Acosly",
  description:
    "Prepare the official Amazon Ads OAuth authorization flow for connecting Acosly to advertising campaign data.",
};

const navLinks = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

type ConnectPageProps = {
  searchParams: Promise<{
    amazon_status?: string | string[] | undefined;
  }>;
};

function firstSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function amazonStatusNotice(status: string | undefined) {
  if (status === "error") {
    return "Amazon authorization was cancelled or returned an error. Please try again.";
  }

  if (status === "missing") {
    return "Amazon authorization did not return the expected information. Please try again.";
  }

  return null;
}

const authorizationSteps = [
  "You click Continue with Amazon",
  "Amazon shows a secure authorization screen",
  "You approve access for your advertising account",
  "Acosly syncs your campaign data and shows optimization insights",
];

const securityCards = [
  "No Amazon password required",
  "OAuth-based authorization only",
  "You can disconnect access anytime",
  "Campaign changes require your consent",
];

const dataAccessItems = [
  "Campaign names, status, budgets, and performance metrics",
  "Keyword and targeting performance",
  "Search term reports",
  "Spend, sales, clicks, impressions, orders, and ACoS",
  "Account profile information required for advertising API access",
];

const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Dashboard", href: "/dashboard" },
];

export default async function ConnectPage({ searchParams }: ConnectPageProps) {
  const params = await searchParams;
  const notice = amazonStatusNotice(firstSearchParam(params.amazon_status));

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#1A1A1A]">
      <header className="sticky top-0 z-50 border-b border-[#E0E0E0] bg-white/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-[#1A1A1A]"
          >
            Acosly
          </Link>
          <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-sm font-semibold text-[#555555]">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition hover:text-[#0F6E56]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <main className="px-6 py-12 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-5xl">
          <section className="rounded-[2rem] border border-[#E0E0E0] bg-white p-6 shadow-2xl shadow-black/[0.04] sm:p-10">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
                Amazon Ads Connection
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                Connect your Amazon Ads account
              </h1>
              <p className="mt-5 text-lg leading-8 text-[#555555]">
                Acosly uses the official Amazon authorization workflow to
                request access to your advertising data. We never ask for or
                store your Amazon login password.
              </p>
              {notice ? (
                <p className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-semibold leading-6 text-amber-900">
                  {notice}
                </p>
              ) : null}
            </div>

            <div className="mt-10 rounded-3xl border border-[#E0E0E0] bg-[#F8F8F6] p-6">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-semibold">
                      Amazon Ads: Not connected
                    </h2>
                    <span className="rounded-full bg-[#555555]/10 px-3 py-1 text-xs font-semibold text-[#555555]">
                      Setup required
                    </span>
                  </div>
                  <p className="mt-4 max-w-2xl leading-7 text-[#555555]">
                    Connect your account to allow Acosly to sync campaign,
                    keyword, budget, spend, sales, ACoS, click, impression, and
                    search term report data.
                  </p>
                </div>
                <ConnectAction />
              </div>
            </div>
          </section>

          <section className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-3xl border border-[#E0E0E0] bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
                OAuth flow
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">
                How authorization will work
              </h2>
              <div className="mt-6 space-y-4">
                {authorizationSteps.map((step, index) => (
                  <article key={step} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F6E56] text-sm font-semibold text-white">
                      {index + 1}
                    </div>
                    <p className="pt-2 leading-7 text-[#555555]">{step}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#E0E0E0] bg-[#0A0A0A] p-6 text-white shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#64D8AD]">
                Security
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">
                Your account stays under your control
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {securityCards.map((card) => (
                  <article
                    key={card}
                    className="rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                  >
                    <div className="mb-4 h-2 w-10 rounded-full bg-[#1D9E75]" />
                    <p className="font-semibold leading-6">{card}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-8 rounded-3xl border border-[#E0E0E0] bg-white p-6 shadow-sm sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
                  Data access
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em]">
                  What data Acosly may access
                </h2>
                <p className="mt-5 leading-7 text-[#555555]">
                  Acosly uses this data only to provide dashboard, reporting,
                  recommendation, and automation features.
                </p>
              </div>

              <ul className="space-y-3">
                {dataAccessItems.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 rounded-2xl border border-[#E0E0E0] bg-[#F8F8F6] p-4 text-[#555555]"
                  >
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0F6E56]" />
                    <span className="leading-7">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mt-8 rounded-3xl border border-[#E0E0E0] bg-white p-6 text-center shadow-sm">
            <h2 className="text-2xl font-semibold tracking-[-0.02em]">
              Want to see the product experience first?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl leading-7 text-[#555555]">
              Use demo campaign data to preview how Acosly will display KDP
              advertising performance after Amazon Ads data is connected.
            </p>
            <Link
              href="/dashboard"
              className="mt-6 inline-flex items-center justify-center rounded-full border border-[#E0E0E0] bg-[#F8F8F6] px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition hover:border-[#0F6E56]/40 hover:text-[#0F6E56]"
            >
              Preview dashboard with demo data
            </Link>
          </section>
        </div>
      </main>

      <footer className="border-t border-[#E0E0E0] bg-white px-6 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold">Acosly</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#555555]">
            {footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition hover:text-[#0F6E56]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
