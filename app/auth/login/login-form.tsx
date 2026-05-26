"use client";

import { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/dashboard");
  }

  return (
    <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-[#1A1A1A]"
        >
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="mt-2 block w-full rounded-2xl border border-[#E0E0E0] bg-white px-4 py-3 text-[#1A1A1A] outline-none transition placeholder:text-[#555555]/50 focus:border-[#0F6E56] focus:ring-4 focus:ring-[#0F6E56]/10"
          placeholder="jane@example.com"
        />
      </div>

      <div>
        <div className="flex items-center justify-between gap-4">
          <label
            htmlFor="password"
            className="block text-sm font-semibold text-[#1A1A1A]"
          >
            Password
          </label>
          <Link
            href="/auth/forgot"
            className="text-sm font-semibold text-[#0F6E56] transition hover:text-[#1D9E75]"
          >
            Forgot password?
          </Link>
        </div>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="mt-2 block w-full rounded-2xl border border-[#E0E0E0] bg-white px-4 py-3 text-[#1A1A1A] outline-none transition placeholder:text-[#555555]/50 focus:border-[#0F6E56] focus:ring-4 focus:ring-[#0F6E56]/10"
          placeholder="Enter your password"
        />
      </div>

      <button
        type="submit"
        className="flex w-full items-center justify-center rounded-full bg-[#0F6E56] px-5 py-3.5 text-base font-semibold text-white shadow-xl shadow-[#0F6E56]/20 transition hover:bg-[#1D9E75] focus:outline-none focus:ring-4 focus:ring-[#0F6E56]/20"
      >
        Log in
      </button>
    </form>
  );
}
