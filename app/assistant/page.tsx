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
        kicker="AI Assistant"
        title="Ask anything about stroke — or analyse a brain image"
      >
        Get plain-language answers about warning signs, prevention, emergency
        steps and recovery from an AI assistant trained to stay safe and
        non-diagnostic. You can also upload a CT or MRI brain image for an
        experimental AI-assisted analysis, then ask the assistant to explain
        the result.{" "}
        <strong>Neither feature is a medical device or a diagnosis.</strong>
      </PageHead>

      <div className="container" style={{ paddingTop: clampless() }} />
      <AssistantApp />
    </>
  );
}

/** spacing token without importing CSS vars into TS */
function clampless() {
  return "clamp(24px, 4vw, 40px)";
}
