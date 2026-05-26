import Link from "next/link";
import {
  DashboardSidebar,
  type DashboardNavigationHref,
} from "@/components/dashboard-sidebar";

type DashboardComingSoonProps = {
  activeHref: DashboardNavigationHref;
  title: string;
  subtitle: string;
  previewItems: string[];
};

export function DashboardComingSoon({
  activeHref,
  title,
  subtitle,
  previewItems,
}: DashboardComingSoonProps) {
  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#1A1A1A]">
      <div className="lg:flex">
        <DashboardSidebar activeHref={activeHref} />

        <main className="min-w-0 flex-1 lg:pl-72">
          <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8 lg:py-10">
            <header>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
                Dashboard
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em]">
                {title}
              </h1>
              <p className="mt-3 max-w-3xl leading-7 text-[#555555]">
                {subtitle}
              </p>
            </header>

            <section className="mt-8 rounded-[2rem] border border-[#E0E0E0] bg-white p-8 text-center shadow-sm sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
                Coming Soon
              </p>
              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Available after Amazon Ads API approval
              </h2>
              <p className="mx-auto mt-5 max-w-3xl leading-8 text-[#555555]">
                This section is prepared for the Acosly production workflow. It
                will become active after official Amazon Ads API access is
                approved and the user connects an Amazon Ads account through
                OAuth authorization.
              </p>
              <p className="mx-auto mt-5 inline-flex rounded-full border border-[#E0E0E0] bg-[#F8F8F6] px-4 py-2 text-sm font-semibold text-[#555555]">
                No real Amazon Ads data is shown on this page yet.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/connect"
                  className="inline-flex items-center justify-center rounded-full bg-[#0F6E56] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0F6E56]/15 transition hover:bg-[#1D9E75]"
                >
                  Connect Amazon Ads
                </Link>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center justify-center rounded-full border border-[#E0E0E0] bg-[#F8F8F6] px-6 py-3 text-sm font-semibold text-[#1A1A1A] transition hover:border-[#0F6E56]/40 hover:text-[#0F6E56]"
                >
                  Back to Dashboard
                </Link>
              </div>
            </section>

            <section aria-labelledby="feature-preview-heading" className="mt-8">
              <h2 id="feature-preview-heading" className="text-xl font-semibold">
                Feature preview
              </h2>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {previewItems.map((item) => (
                  <article
                    key={item}
                    className="rounded-3xl border border-[#E0E0E0] bg-white p-6 shadow-sm"
                  >
                    <div className="mb-5 h-2 w-12 rounded-full bg-[#1D9E75]" />
                    <h3 className="text-lg font-semibold leading-7">{item}</h3>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
