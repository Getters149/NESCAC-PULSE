import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NESCAC Hub - Live Sports Community",
  description: "Reddit-style live sports community for NESCAC schools",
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
