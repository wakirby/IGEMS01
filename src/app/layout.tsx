import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IGEMS — IT Governance & Employee Management System",
  description: "Internal IT department management portal",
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
