import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Recruitment and Staffing in Qatar | Talent Bridge",
  description:
    "Talent Bridge for Consulting offers recruitment, contract staffing, executive search and HR consulting across 12 sectors in Qatar.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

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
