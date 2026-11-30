import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageShell } from "@/components/PageShell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "StrokeAware — Brain Stroke Awareness & AI Assistant",
    template: "%s | StrokeAware",
  },
  description:
    "Learn the warning signs of brain stroke (FAST), prevention tips, emergency steps and recovery guidance — with an experimental AI assistant and brain CT/MRI image analysis. Educational information only, not a diagnosis.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <PageShell>{children}</PageShell>
        <Footer />
      </body>
    </html>
  );
}
