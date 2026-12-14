import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rhoy — Mobile Engineer",
  description: portfolio.introduction,
  applicationName: "Rhoy’s portfolio",
  openGraph: {
    title: `Hi, I’m ${portfolio.name}. ${portfolio.headline.join(" ")}`,
    description: portfolio.introduction,
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary",
    title: "Rhoy — Mobile Engineer",
    description: portfolio.introduction,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6efe6",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
