"use client";

import { useState } from "react";

export function ConnectAction() {
  const [showNotice, setShowNotice] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setShowNotice(true)}
        className="inline-flex w-full items-center justify-center rounded-full bg-[#0F6E56] px-6 py-3.5 text-base font-semibold text-white shadow-xl shadow-[#0F6E56]/20 transition hover:bg-[#1D9E75] focus:outline-none focus:ring-4 focus:ring-[#0F6E56]/20 sm:w-auto"
      >
        Continue with Amazon
      </button>

      {showNotice ? (
        <div
          role="status"
          className="mt-4 rounded-2xl border border-[#0F6E56]/20 bg-[#0F6E56]/10 p-4 text-sm leading-6 text-[#1A1A1A]"
        >
          Amazon OAuth integration is not active yet. This page is prepared for
          the official Amazon Ads API approval workflow.
        </div>
      ) : null}
    </div>
  );
}
