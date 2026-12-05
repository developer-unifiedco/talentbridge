import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Talent Bridge for Consulting | Recruitment Across Qatar",
  description:
    "Explore roles across 12 sectors in Qatar. Contact our Doha team for recruitment, executive search and HR consulting.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
