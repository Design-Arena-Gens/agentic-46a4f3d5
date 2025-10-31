import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adaptive Edge Trading Bot",
  description:
    "Adaptive trading automation dashboard targeting resilient risk-adjusted performance."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12">
          {children}
        </div>
      </body>
    </html>
  );
}
