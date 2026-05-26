"use client";

import { FormEvent, useState } from "react";

export function ForgotForm() {
  const [showNotice, setShowNotice] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setShowNotice(true);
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

      <button
        type="submit"
        className="flex w-full items-center justify-center rounded-full bg-[#0F6E56] px-5 py-3.5 text-base font-semibold text-white shadow-xl shadow-[#0F6E56]/20 transition hover:bg-[#1D9E75] focus:outline-none focus:ring-4 focus:ring-[#0F6E56]/20"
      >
        Send reset instructions
      </button>

      {showNotice ? (
        <div
          role="status"
          className="rounded-2xl border border-[#0F6E56]/20 bg-[#0F6E56]/10 p-4 text-sm leading-6 text-[#1A1A1A]"
        >
          Password reset is not active yet. This page is prepared for account
          recovery setup.
        </div>
      ) : null}
    </form>
  );
}
