import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "RaituSevak360",
  description: "AI-powered smart agriculture platform",
  manifest: "/manifest.json",
  icons: {
    icon: "/images/brand/raithusevak-logo-transparent.png",
    apple: "/icons/icon-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#14532D",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F4F8EE] text-slate-900 antialiased min-h-screen">{children}</body>
    </html>
  );
}
