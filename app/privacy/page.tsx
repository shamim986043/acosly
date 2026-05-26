import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Acosly",
  description:
    "Learn how Acosly collects, uses, protects, and deletes data for Amazon Ads optimization workflows.",
};

const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Login", href: "/auth/login" },
  { label: "Get Started", href: "/auth/signup" },
];

const sections = [
  {
    title: "1. Information We Collect",
    items: [
      "Account information such as name and email address",
      "Authentication data for user login",
      "Amazon Ads account authorization data through OAuth",
      "Advertising performance data such as campaigns, keywords, bids, budgets, spend, sales, ACoS, clicks, impressions, and search term reports",
      "Product usage data",
      "Payment information handled by payment providers when billing is added",
    ],
  },
  {
    title: "2. Amazon Ads Data",
    paragraphs: [
      "Acosly connects through official Amazon authorization workflows. Acosly does not ask for or store Amazon login passwords.",
      "OAuth tokens may be stored securely to keep the account connected. Amazon Ads data is used only to provide dashboard, reporting, optimization, and automation features.",
    ],
  },
  {
    title: "3. How We Use Information",
    items: [
      "To provide the Acosly dashboard",
      "To sync Amazon Ads campaign data",
      "To generate AI-assisted recommendations",
      "To improve product functionality",
      "To provide customer support",
      "To send account, security, billing, and product emails",
    ],
  },
  {
    title: "4. AI Processing",
    paragraphs: [
      "Acosly may use AI services to analyze advertising performance and generate recommendations. Data sent for AI processing is limited to what is necessary for the feature.",
      "Acosly does not sell user data.",
    ],
  },
  {
    title: "5. Data Sharing",
    paragraphs: [
      "We do not sell user data. Data may be shared with service providers needed to operate the product, such as hosting, database, email, analytics, AI processing, and payment providers.",
      "Data may be disclosed if required by law.",
    ],
  },
  {
    title: "6. Data Security",
    items: [
      "Secure storage practices",
      "OAuth token protection",
      "Access controls",
      "Reasonable safeguards",
      "No system is 100% secure",
    ],
  },
  {
    title: "7. User Control and Data Deletion",
    items: [
      "Users can disconnect Amazon access",
      "Users can request account deletion",
      "Users can request deletion of stored Amazon Ads data",
      "Users can contact support",
    ],
  },
  {
    title: "8. Cookies and Analytics",
    paragraphs: [
      "Acosly may use essential cookies for login and session management. Optional analytics may be used to improve the product.",
    ],
  },
  {
    title: "9. International Users",
    paragraphs: [
      "Users may access Acosly from different countries, and data may be processed where Acosly and its service providers operate.",
    ],
  },
  {
    title: "10. Contact",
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

export default function PrivacyPolicyPage() {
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
              Privacy Policy
            </h1>
            <p className="mt-6 text-lg leading-8 text-[#555555]">
              Acosly helps KDP publishers review and optimize Amazon Ads
              performance. This Privacy Policy explains what data we collect,
              how we use it, and how users can control their data.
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
