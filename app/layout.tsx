import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Acosly — AI-Powered Amazon Ads for KDP",
  description:
    "Acosly helps KDP publishers review Amazon Ads performance, discover optimization opportunities, and prepare safer campaign workflows through official authorization.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#F8F8F6] text-[#1A1A1A]">
        {children}
      </body>
    </html>
  );
}
