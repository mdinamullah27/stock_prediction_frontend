import { getLocale, getTranslations } from "@/lib/locale-server";
import type { Metadata } from "next";
import { AssistantApp } from "@/components/AssistantApp";
import { PageHead } from "@/components/Ui";

const metadata: Metadata = {
  title: "AI Assistant",
  description:
    "Ask an AI assistant about brain stroke in plain language, and upload a CT or MRI brain image for an experimental AI-assisted analysis. Educational only — never a diagnosis.",
};

export async function generateMetadata(): Promise<Metadata> {
  return (await getLocale()) === "bn" ? {
    title: "এআই সহকারী",
    description: "স্ট্রোক সম্পর্কে সহজ ভাষায় প্রশ্ন করুন অথবা শিক্ষামূলক বিশ্লেষণের জন্য CT বা MRI স্ক্যান আপলোড করুন।",
  } : metadata;
}

export default async function AssistantPage() {
  const t = await getTranslations();
  return (
    <>
      <PageHead
        compact
        kicker={t("AI workspace")}
        title={t("Stroke assistant & brain imaging")}
        topics={[
          { id: "stroke-chat", label: t("Go to chat") },
          { id: "brain-analysis", label: t("Go to scan analysis") },
        ]}
      >
        {t("Ask about stroke, upload a CT or MRI, or try the sample scan.")}
        <strong>{" "}{t("For education only.")}</strong>
      </PageHead>

      <AssistantApp />
    </>
  );
}
