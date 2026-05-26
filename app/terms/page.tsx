import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | Acosly",
  description:
    "Review the terms for using Acosly, an Amazon Ads review, reporting, and optimization platform for KDP publishers.",
};

const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Login", href: "/auth/login" },
  { label: "Get Started", href: "/auth/signup" },
];

const sections = [
  {
    title: "1. Use of Acosly",
    paragraphs: [
      "Users must provide accurate account information. Users are responsible for their Amazon Ads account and campaign decisions.",
      "Users must comply with Amazon policies and applicable laws while using Acosly.",
    ],
  },
  {
    title: "2. Amazon Ads Connection",
    paragraphs: [
      "Acosly connects using Amazon authorization workflows. Users control whether to connect or disconnect access.",
      "By connecting an Amazon Ads account, users authorize Acosly to access advertising data needed to provide the service.",
    ],
  },
  {
    title: "3. Automation and Recommendations",
    paragraphs: [
      "Acosly may provide AI-assisted recommendations and automation features. Users are responsible for reviewing settings, targets, and campaign changes.",
      "Automated bid, keyword, negative keyword, or budget-related actions may affect advertising performance. Acosly does not guarantee profit, sales growth, ACoS reduction, or advertising results.",
    ],
  },
  {
    title: "4. User Consent for Campaign Changes",
    paragraphs: [
      "Campaign-changing actions require user authorization or selected automation settings. Acosly may log automated actions with timestamps and reasons.",
      "Users can disable automation where available.",
    ],
  },
  {
    title: "5. Payments and Subscriptions",
    paragraphs: [
      "Paid plans may be billed monthly or annually. Users can cancel according to the billing provider's process, and trial terms may apply.",
      "Billing features may be added later.",
    ],
  },
  {
    title: "6. Acceptable Use",
    intro: "Users must not:",
    items: [
      "Abuse the service",
      "Attempt unauthorized access",
      "Reverse engineer the product",
      "Use the service to violate Amazon policies",
      "Share access in a way that creates security risks",
    ],
  },
  {
    title: "7. Service Availability",
    paragraphs: [
      "Acosly may change, suspend, or discontinue features. API availability depends on third-party services including Amazon.",
      "Acosly does not guarantee uninterrupted service.",
    ],
  },
  {
    title: "8. Limitation of Liability",
    paragraphs: [
      "Acosly is not liable for lost profits, ad spend, account issues, campaign performance, or indirect damages.",
      "Users use the service at their own risk.",
    ],
  },
  {
    title: "9. Termination",
    paragraphs: [
      "Users may stop using Acosly anytime. Acosly may suspend accounts for violations of these Terms.",
    ],
  },
  {
    title: "10. Changes to Terms",
    paragraphs: [
      "These Terms may be updated. Continued use of Acosly means acceptance of the updated Terms.",
    ],
  },
  {
    title: "11. Contact",
    paragraphs: ["Email: hello@acosly.com"],
  },
];

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E0E0E0] bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link
          href="/"
          className="text-xl font-semibold tracking-tight text-[#1A1A1A]"
        >
          Acosly
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          <a
            href="/auth/login"
            className="hidden text-[#555555] transition hover:text-[#0F6E56] sm:inline"
          >
            Login
          </a>
          <a
            href="/auth/signup"
            className="rounded-full bg-[#0F6E56] px-5 py-2.5 font-semibold text-white shadow-lg shadow-[#0F6E56]/15 transition hover:bg-[#1D9E75]"
          >
            Get Started
          </a>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#E0E0E0] bg-[#F8F8F6] px-6 py-8 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-[#555555]">
          Last updated: 2026
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#555555]">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-[#0F6E56]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1A1A1A]">
      <Header />
      <main className="px-6 py-16 lg:px-8 lg:py-20">
        <article className="mx-auto max-w-4xl">
          <div className="rounded-[2rem] border border-[#E0E0E0] bg-[#F8F8F6] p-6 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0F6E56]">
              Acosly Legal
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Terms of Service
            </h1>
            <p className="mt-6 text-lg leading-8 text-[#555555]">
              These Terms govern the use of Acosly, a software platform for
              Amazon Ads review, reporting, and optimization for KDP publishers.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {sections.map((section) => (
              <section
                key={section.title}
                className="rounded-3xl border border-[#E0E0E0] bg-white p-6 shadow-sm sm:p-8"
              >
                <h2 className="text-2xl font-semibold tracking-[-0.02em]">
                  {section.title}
                </h2>
                {section.intro ? (
                  <p className="mt-4 leading-7 text-[#555555]">
                    {section.intro}
                  </p>
                ) : null}
                {section.paragraphs ? (
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="leading-7 text-[#555555]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ) : null}
                {section.items ? (
                  <ul className="mt-4 space-y-3">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-3 text-[#555555]">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0F6E56]" />
                        <span className="leading-7">{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
