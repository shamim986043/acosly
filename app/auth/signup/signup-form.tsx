"use client";

import { FormEvent } from "react";
import { useRouter } from "next/navigation";

export function SignupForm() {
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/dashboard");
  }

  return (
    <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
      <div>
        <label
          htmlFor="full-name"
          className="block text-sm font-semibold text-[#1A1A1A]"
        >
          Full name
        </label>
        <input
          id="full-name"
          name="fullName"
          type="text"
          autoComplete="name"
          required
          className="mt-2 block w-full rounded-2xl border border-[#E0E0E0] bg-white px-4 py-3 text-[#1A1A1A] outline-none transition placeholder:text-[#555555]/50 focus:border-[#0F6E56] focus:ring-4 focus:ring-[#0F6E56]/10"
          placeholder="Jane Publisher"
        />
      </div>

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
        <label
          htmlFor="password"
          className="block text-sm font-semibold text-[#1A1A1A]"
        >
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          className="mt-2 block w-full rounded-2xl border border-[#E0E0E0] bg-white px-4 py-3 text-[#1A1A1A] outline-none transition placeholder:text-[#555555]/50 focus:border-[#0F6E56] focus:ring-4 focus:ring-[#0F6E56]/10"
          placeholder="Create a secure password"
        />
      </div>

      <button
        type="submit"
        className="flex w-full items-center justify-center rounded-full bg-[#0F6E56] px-5 py-3.5 text-base font-semibold text-white shadow-xl shadow-[#0F6E56]/20 transition hover:bg-[#1D9E75] focus:outline-none focus:ring-4 focus:ring-[#0F6E56]/20"
      >
        Create account
      </button>
    </form>
  );
}
