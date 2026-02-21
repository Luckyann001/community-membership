import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Community Membership Kit",
  description: "Community membership template with AI moderation"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
