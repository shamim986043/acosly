import type { Metadata } from "next";
import Link from "next/link";
import { SignupForm } from "./signup-form";

export const metadata: Metadata = {
  title: "Create Account | Acosly",
  description:
    "Create an Acosly account to prepare your Amazon Ads workflow for smarter KDP campaign optimization.",
};

const trustItems = [
  "No Amazon password required",
  "Official OAuth connection flow",
  "You control account access",
];

const footerLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Login", href: "/auth/login" },
  { label: "Get Started", href: "/auth/signup" },
];

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F8F6] text-[#1A1A1A]">
      <header className="px-6 py-6 lg:px-8">
        <nav className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/"
            className="text-xl font-semibold tracking-tight text-[#1A1A1A]"
          >
            Acosly
          </Link>
          <Link
            href="/auth/login"
            className="text-sm font-semibold text-[#555555] transition hover:text-[#0F6E56]"
          >
            Log in
          </Link>
        </nav>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-10 lg:px-8">
        <div className="w-full max-w-md">
          <div className="rounded-[2rem] border border-[#E0E0E0] bg-white p-6 shadow-2xl shadow-black/[0.04] sm:p-8">
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F6E56] text-lg font-bold text-white">
              A
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-semibold tracking-[-0.03em]">
                Create your Acosly account
              </h1>
              <p className="mt-3 leading-7 text-[#555555]">
                Start preparing your Amazon Ads workflow for smarter KDP
                campaign optimization.
              </p>
            </div>

            <SignupForm />

            <p className="mt-6 text-center text-sm text-[#555555]">
              Already have an account?{" "}
              <Link
                href="/auth/login"
                className="font-semibold text-[#0F6E56] transition hover:text-[#1D9E75]"
              >
                Log in
              </Link>
            </p>
          </div>

          <div className="mt-6 rounded-3xl border border-[#E0E0E0] bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#0F6E56]">
              Built for secure setup
            </p>
            <ul className="mt-4 space-y-3">
              {trustItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0F6E56]" />
                  <span className="text-[#555555]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#E0E0E0] bg-white px-6 py-6 lg:px-8">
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
