import type { Metadata } from "next";
import { AssistantApp } from "@/components/AssistantApp";
import { PageHead } from "@/components/Ui";

export const metadata: Metadata = {
  title: "AI Assistant",
  description:
    "Ask an AI assistant about brain stroke in plain language, and upload a CT or MRI brain image for an experimental AI-assisted analysis. Educational only — never a diagnosis.",
};

export default function AssistantPage() {
  return (
    <>
      <PageHead
        compact
        kicker="AI workspace"
        title="Stroke assistant & brain imaging"
        topics={[
          { id: "stroke-chat", label: "Go to chat" },
          { id: "brain-analysis", label: "Go to scan analysis" },
        ]}
      >
        Ask about stroke, upload a CT or MRI, or try the sample scan.
        <strong> For education only.</strong>
      </PageHead>

      <AssistantApp />
    </>
  );
}
