import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog | Acosly",
  description:
    "Practical Amazon Ads optimization, ACoS, keyword research, search term, and automation guides for KDP publishers.",
};

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Login", href: "/auth/login" },
  { label: "Get Started", href: "/auth/signup" },
];

const articles = [
  {
    title: "How to understand ACoS for KDP advertising",
    description:
      "Learn what ACoS means, why it matters, and how publishers can use it to make better advertising decisions.",
  },
  {
    title: "Why search term reports matter for KDP ads",
    description:
      "Find wasted spend, discover converting keywords, and improve campaign structure using search term data.",
  },
  {
    title: "Manual vs automated bid optimization",
    description:
      "A practical look at when manual bid changes work and when automation can save hours of repetitive work.",
  },
  {
    title: "Negative keywords for KDP publishers",
    description:
      "How blocking irrelevant search terms can protect your budget and improve campaign efficiency.",
  },
  {
    title: "Building a safer Amazon Ads workflow",
    description:
      "Why OAuth authorization, user consent, and activity logs matter for advertising tools.",
  },
  {
    title: "Preparing your catalog for scalable ad management",
    description:
      "How publishers with many books can organize campaigns, keywords, and budgets before scaling.",
  },
];

const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Login", href: "/auth/login" },
  { label: "Get Started", href: "/auth/signup" },
];

export default function BlogPage() {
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
                className={
                  link.label === "Get Started"
                    ? "rounded-full bg-[#0F6E56] px-4 py-2 text-white transition hover:bg-[#1D9E75]"
                    : "transition hover:text-[#0F6E56]"
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <main className="px-6 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <section className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
              Acosly Blog
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
              KDP Ads insights for smarter publishers
            </h1>
            <p className="mt-6 text-lg leading-8 text-[#555555]">
              Practical guides on Amazon Ads optimization, ACoS, keyword
              research, search terms, and campaign automation for KDP
              publishers.
            </p>
          </section>

          <section
            aria-label="Blog articles"
            className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {articles.map((article, index) => (
              <article
                key={article.title}
                className="rounded-3xl border border-[#E0E0E0] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#0F6E56]/30 hover:shadow-xl hover:shadow-black/5"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F6E56]">
                  Guide {index + 1}
                </p>
                <h2 className="mt-5 text-2xl font-semibold tracking-[-0.02em]">
                  {article.title}
                </h2>
                <p className="mt-4 leading-7 text-[#555555]">
                  {article.description}
                </p>
                <p className="mt-6 text-sm font-semibold text-[#0F6E56]">
                  Coming soon
                </p>
              </article>
            ))}
          </section>

          <section className="mt-14 rounded-[2rem] border border-[#E0E0E0] bg-[#0A0A0A] p-8 text-center text-white shadow-2xl shadow-black/10 sm:p-10">
            <h2 className="text-3xl font-semibold tracking-[-0.03em]">
              Ready to review your KDP ad workflow?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/65">
              Start with a clean Amazon Ads workflow built around secure access,
              clearer reporting, and AI-assisted optimization.
            </p>
            <Link
              href="/auth/signup"
              className="mt-7 inline-flex items-center justify-center rounded-full bg-[#0F6E56] px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-[#0F6E56]/20 transition hover:bg-[#1D9E75]"
            >
              Start Free Trial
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
