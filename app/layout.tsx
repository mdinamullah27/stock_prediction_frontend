import type { Metadata } from "next";
import { LocaleProvider } from "@/components/LocaleProvider";
import { getLocale } from "@/lib/locale-server";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageShell } from "@/components/PageShell";
import { EmergencyStrip } from "@/components/Ui";
import "./globals.css";

const metadata: Metadata = {
  title: {
    default: "StrokeAware — Brain Stroke Awareness & AI Assistant",
    template: "%s | StrokeAware",
  },
  description:
    "Learn the warning signs of brain stroke (FAST), prevention tips, emergency steps and recovery guidance — with an experimental AI assistant and brain CT/MRI image analysis. Educational information only, not a diagnosis.",
};

export async function generateMetadata(): Promise<Metadata> {
  return (await getLocale()) === "bn" ? {
    title: { default: "StrokeAware — স্ট্রোক সচেতনতা ও এআই সহকারী", template: "%s | StrokeAware" },
    description: "স্ট্রোকের FAST লক্ষণ, প্রতিরোধ, জরুরি করণীয় ও পুনর্বাসন সম্পর্কে জানুন। শেখার জন্য পরীক্ষামূলক এআই চ্যাট ও CT/MRI বিশ্লেষণ ব্যবহার করুন।",
  } : metadata;
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();

  return (
    <html lang={locale}>
      <body>
        <LocaleProvider locale={locale}>
          <a className="skip-link" href="#main">
            {locale === "bn" ? "মূল অংশে যান" : "Skip to content"}
          </a>
          <Header />
          <EmergencyStrip />
          <PageShell>{children}</PageShell>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
