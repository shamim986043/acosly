import Link from "next/link";

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Login", href: "/auth/login" },
];

const heroMetrics = [
  { label: "Spend", value: "$428" },
  { label: "Sales", value: "$1,920" },
  { label: "ACoS", value: "22.3%" },
];

const aiSuggestions = [
  "Lower bids on high ACoS keywords",
  "Add converting search terms",
  "Block wasted spend terms",
];

const proofItems = [
  "Built for KDP publishers",
  "AI-assisted optimization",
  "Official API-first workflow",
  "Privacy-focused data handling",
];

const painPoints = [
  {
    title: "Too many campaigns and keywords",
    description:
      "Large KDP catalogs create campaign structures that are hard to monitor one book at a time.",
  },
  {
    title: "Wasted spend from irrelevant search terms",
    description:
      "Unprofitable queries can quietly drain budget before they are noticed in manual reports.",
  },
  {
    title: "Manual bid changes take hours every week",
    description:
      "Publisher time is better spent launching books and reviewing strategy, not spreadsheet maintenance.",
  },
];

const features = [
  {
    title: "Campaign Dashboard",
    description:
      "See spend, sales, ACoS, and campaign health in one focused workspace for KDP ads.",
  },
  {
    title: "Rule-Based Bid Automation",
    description:
      "Set target ACoS guardrails and let Acosly prepare bid recommendations for review.",
  },
  {
    title: "AI Keyword Discovery",
    description:
      "Surface search terms and keyword opportunities that are converting across your catalog.",
  },
  {
    title: "Negative Keyword Detection",
    description:
      "Identify wasteful terms that should be blocked before they keep consuming budget.",
  },
  {
    title: "Weekly AI Reports",
    description:
      "Receive plain-English summaries of what changed, what improved, and what needs attention.",
  },
  {
    title: "Budget Alerts",
    description:
      "Get notified when campaigns accelerate spend or move outside your target range.",
  },
];

const steps = [
  {
    title: "Connect your Amazon Ads account",
    description:
      "Authorize access through the official Amazon Ads workflow when API access is enabled.",
  },
  {
    title: "Set your target ACoS",
    description:
      "Choose the performance goal Acosly should use when analyzing campaigns and bids.",
  },
  {
    title: "Review insights and optimize campaigns",
    description:
      "Approve recommendations, monitor activity, and keep your KDP advertising aligned with profit goals.",
  },
];

const complianceItems = [
  "OAuth-based connection",
  "No Amazon password storage",
  "User-controlled authorization",
  "Campaign changes require user consent",
  "Activity logs for automated actions",
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$19",
    description: "For focused publishers testing automation on a smaller catalog.",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$39",
    description: "For active KDP publishers managing multiple books and campaigns.",
    highlighted: true,
  },
  {
    name: "Scale",
    price: "$79",
    description: "For high-volume catalogs that need broader monitoring and alerts.",
    highlighted: false,
  },
];

const faqs = [
  {
    question: "Does Acosly need my Amazon password?",
    answer:
      "No. Acosly is designed to connect through OAuth authorization and never asks for or stores your Amazon login credentials.",
  },
  {
    question: "Is this connected through the official Amazon Ads API?",
    answer:
      "Yes. The product is being built around an official API-first workflow for Amazon Ads access.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. The free trial and subscription plans are intended to be cancellable at any time.",
  },
  {
    question: "Will Acosly change my bids automatically?",
    answer:
      "Acosly is designed to surface recommendations and require user consent before campaign changes are applied.",
  },
  {
    question: "Is this built only for KDP publishers?",
    answer:
      "Yes. The first version is focused on experienced Amazon KDP publishers managing many books and campaigns.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F8F8F6] font-sans text-[#1A1A1A]">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0A0A]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="text-xl font-semibold tracking-tight text-white">
            Acosly
          </Link>
          <div className="hidden items-center gap-8 text-sm font-medium text-white/70 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/auth/signup"
            className="rounded-full bg-[#0F6E56] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#0F6E56]/20 transition hover:bg-[#1D9E75]"
          >
            Get Started
          </Link>
        </nav>
      </header>

      <main>
        <section className="overflow-hidden bg-[#0A0A0A]">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
            <div className="flex flex-col justify-center">
              <div className="mb-6 inline-flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/70">
                AI-powered Amazon Ads automation for KDP publishers
              </div>
              <h1 className="max-w-3xl text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                Stop wasting ad spend. Let AI optimize your KDP campaigns.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
                Acosly connects to your Amazon Ads account and automatically
                optimizes bids, discovers converting keywords, and eliminates
                wasted spend - powered by real AI, not just rules.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center justify-center rounded-full bg-[#0F6E56] px-6 py-3 text-base font-semibold text-white shadow-xl shadow-[#0F6E56]/30 transition hover:bg-[#1D9E75]"
                >
                  Start Free Trial <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  href="/#how-it-works"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-base font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
                >
                  See how it works
                </Link>
              </div>
              <p className="mt-5 text-sm text-white/50">
                No credit card required &bull; 14-day free trial &bull; Cancel
                anytime
              </p>
            </div>

            <div className="relative flex items-center justify-center lg:justify-end">
              <div className="absolute inset-0 rounded-full bg-[#0F6E56]/20 blur-3xl" />
              <div className="relative w-full max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-black/40 backdrop-blur">
                <div className="rounded-[1.5rem] border border-white/10 bg-[#111111] p-6">
                  <p className="mb-4 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white/55">
                    Sample dashboard preview
                  </p>
                  <div className="flex items-center justify-between border-b border-white/10 pb-5">
                    <div>
                      <p className="text-sm font-medium text-white/50">
                        Campaign overview
                      </p>
                      <h2 className="mt-1 text-2xl font-semibold text-white">
                        KDP Portfolio
                      </h2>
                    </div>
                    <div className="rounded-full bg-[#0F6E56]/15 px-3 py-1 text-sm font-medium text-[#64D8AD]">
                      AI Active
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {heroMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                      >
                        <p className="text-sm text-white/45">{metric.label}</p>
                        <p className="mt-2 text-2xl font-semibold text-white">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-[#0A0A0A] p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-white">
                        AI Suggestions
                      </h3>
                      <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/60">
                        3 ready
                      </span>
                    </div>
                    <div className="mt-4 space-y-3">
                      {aiSuggestions.map((suggestion) => (
                        <div
                          key={suggestion}
                          className="flex items-start gap-3 rounded-xl bg-white/[0.04] p-3 text-sm text-white/75"
                        >
                          <span className="mt-1 h-2 w-2 rounded-full bg-[#1D9E75]" />
                          <span>{suggestion}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#E0E0E0] bg-white">
          <div className="mx-auto grid max-w-7xl gap-3 px-6 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
            {proofItems.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[#E0E0E0] bg-[#F8F8F6] px-4 py-3 text-center text-sm font-semibold text-[#555555]"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
                The problem
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#1A1A1A] sm:text-5xl">
                Managing KDP ads manually does not scale.
              </h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {painPoints.map((point) => (
                <article
                  key={point.title}
                  className="rounded-3xl border border-[#E0E0E0] bg-white p-6 shadow-sm"
                >
                  <h3 className="text-xl font-semibold text-[#1A1A1A]">
                    {point.title}
                  </h3>
                  <p className="mt-4 leading-7 text-[#555555]">
                    {point.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="bg-white px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
                Features
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                Everything needed to review and improve KDP ad performance.
              </h2>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="rounded-3xl border border-[#E0E0E0] bg-[#F8F8F6] p-6 transition hover:-translate-y-1 hover:border-[#0F6E56]/30 hover:shadow-xl hover:shadow-black/5"
                >
                  <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0F6E56] text-lg font-bold text-white">
                    {feature.title.charAt(0)}
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-4 leading-7 text-[#555555]">
                    {feature.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
                  How it works
                </p>
                <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                  From authorization to actionable insights.
                </h2>
                <p className="mt-6 rounded-2xl border border-[#E0E0E0] bg-white p-5 leading-7 text-[#555555]">
                  Amazon Ads connection will use official OAuth authorization.
                  Acosly never asks for Amazon login credentials.
                </p>
              </div>
              <div className="grid gap-5">
                {steps.map((step, index) => (
                  <article
                    key={step.title}
                    className="flex gap-5 rounded-3xl border border-[#E0E0E0] bg-white p-6 shadow-sm"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0F6E56] text-lg font-semibold text-white">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{step.title}</h3>
                      <p className="mt-3 leading-7 text-[#555555]">
                        {step.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#0A0A0A] px-6 py-20 text-white lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#64D8AD]">
                Trust and compliance
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                Built for secure Amazon Ads API access.
              </h2>
              <p className="mt-6 max-w-xl leading-7 text-white/65">
                Acosly is being prepared for an approval-ready workflow that
                keeps authorization transparent and campaign control with the
                user.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {complianceItems.map((item) => (
                <div
                  key={item}
                  className="rounded-3xl border border-white/10 bg-white/[0.06] p-5"
                >
                  <div className="mb-4 h-2 w-12 rounded-full bg-[#1D9E75]" />
                  <p className="text-lg font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
                Pricing
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                Simple plans for growing KDP catalogs.
              </h2>
            </div>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {pricingPlans.map((plan) => (
                <article
                  key={plan.name}
                  className={`rounded-3xl border p-7 ${
                    plan.highlighted
                      ? "border-[#0F6E56] bg-[#0A0A0A] text-white shadow-2xl shadow-[#0F6E56]/20"
                      : "border-[#E0E0E0] bg-white text-[#1A1A1A] shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold">{plan.name}</h3>
                    {plan.highlighted ? (
                      <span className="rounded-full bg-[#1D9E75]/20 px-3 py-1 text-sm font-semibold text-[#64D8AD]">
                        Popular
                      </span>
                    ) : null}
                  </div>
                  <p
                    className={`mt-5 ${
                      plan.highlighted ? "text-white/65" : "text-[#555555]"
                    }`}
                  >
                    {plan.description}
                  </p>
                  <div className="mt-8 flex items-end gap-1">
                    <span className="text-5xl font-semibold tracking-[-0.04em]">
                      {plan.price}
                    </span>
                    <span
                      className={`pb-2 ${
                        plan.highlighted ? "text-white/55" : "text-[#555555]"
                      }`}
                    >
                      /mo
                    </span>
                  </div>
                  <Link
                    href="/auth/signup"
                    className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 font-semibold transition ${
                      plan.highlighted
                        ? "bg-[#0F6E56] text-white hover:bg-[#1D9E75]"
                        : "border border-[#E0E0E0] bg-[#F8F8F6] text-[#1A1A1A] hover:border-[#0F6E56]/40"
                    }`}
                  >
                    Start Free Trial
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
                FAQ
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                Questions publishers ask first.
              </h2>
            </div>
            <div className="mt-12 divide-y divide-[#E0E0E0] rounded-3xl border border-[#E0E0E0] bg-[#F8F8F6]">
              {faqs.map((faq) => (
                <article key={faq.question} className="p-6">
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  <p className="mt-3 leading-7 text-[#555555]">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E0E0E0] bg-[#F8F8F6] px-6 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-[#1A1A1A]">Acosly</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#555555]">
            <Link href="/privacy" className="transition hover:text-[#0F6E56]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-[#0F6E56]">
              Terms of Service
            </Link>
            <Link href="/auth/login" className="transition hover:text-[#0F6E56]">
              Login
            </Link>
            <Link href="/auth/signup" className="transition hover:text-[#0F6E56]">
              Get Started
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
