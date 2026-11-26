import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: `${profile.name} — AI/ML Developer`,
  description:
    "Portfolio of Asad Sharif, AI/ML Developer, Deep Learning Enthusiast and Full-Stack Developer. Skills, sample AI/ML projects, and an AI chatbot.",
  keywords: ["Asad Sharif", "AI", "Machine Learning", "Deep Learning", "Python", "Portfolio"],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} — AI/ML Developer`,
    description:
      "AI/ML Developer | Deep Learning Enthusiast | Full-Stack Developer",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  );
}
