"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** The model sometimes emits HTML line breaks — convert them to real newlines
 *  so markdown can structure them (raw HTML is not rendered by react-markdown). */
function preprocess(text: string): string {
  return text
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<hr\s*\/?>/gi, "\n\n---\n\n");
}

export function Markdown({ children }: { children: string }) {
  return (
    <div className="md">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {preprocess(children)}
      </ReactMarkdown>
    </div>
  );
}
