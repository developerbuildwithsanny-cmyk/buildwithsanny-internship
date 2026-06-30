import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Full Stack + AI Engineering Internship | BuildWithSanny",
  description:
    "Become a production-ready software engineer in 30 days. Build real-world apps with Next.js, Django, Docker, AWS, and AI tools.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
