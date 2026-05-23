import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nadeem Abbas — Full-Stack Web & Mobile Developer",
  description:
    "I build scalable web and mobile systems that help businesses generate leads, automate workflows, and increase revenue.",
  keywords: ["full-stack developer", "web development", "mobile apps", "React", "Next.js"],
  openGraph: {
    title: "Nadeem Abbas — Full-Stack Developer",
    description: "Scalable web & mobile systems for growth-focused businesses.",
    type: "website",
  },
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
