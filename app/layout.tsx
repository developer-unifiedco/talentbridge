import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Recruitment and Staffing in Qatar | Talent Bridge",
  description:
    "Hire permanent or contract staff, explore roles in 12 industries and send your CV to Talent Bridge, a Doha recruitment and HR consultancy.",
  other: { "page-type": "service", "site-kind": "other" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-type="service">
      <body>{children}</body>
    </html>
  );
}
