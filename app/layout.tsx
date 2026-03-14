import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Course Lesson App",
  description: "Simple lesson pages for AI services course",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
