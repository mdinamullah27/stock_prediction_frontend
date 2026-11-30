"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Dropzone } from "@/components/Dropzone";
import { Markdown } from "@/components/Markdown";
import {
  IconAlert,
  IconChat,
  IconCheck,
  IconImage,
  IconInfo,
  IconSend,
  IconX,
} from "@/components/Icons";
import { ApiError, fetchHealth, predictImage, sendChat } from "@/lib/api";
import type {
  ChatContext,
  ChatMessage,
  HealthResponse,
  Modality,
  PredictResponse,
} from "@/lib/types";

interface UIMessage {
  id: number;
  role: "user" | "assistant" | "error";
  content: string;
}

const GREETING: UIMessage = {
  id: 0,
  role: "assistant",
  content:
    "Hello — I'm the StrokeAware assistant. Ask me anything about brain stroke: warning signs, risk factors, prevention, emergency steps, or recovery.\n\nIf you think someone is having a stroke right now, call your local emergency number (911 · 999 · 112) immediately — don't wait for chat answers.",
};

const SUGGESTIONS = [
  "What are the warning signs of a stroke?",
  "How can I lower my stroke risk?",
  "What should I do if I think someone is having a stroke?",
  "What happens during stroke recovery?",
];

const ACCEPT = ".png,.jpg,.jpeg,.webp,.bmp";

let nextId = 1;

export function AssistantApp() {
  /* ------------------------------------------------------------ health */
  const [health, setHealth] = useState<HealthResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchHealth()
      .then((h) => {
        if (!cancelled) setHealth(h);
      })
      .catch(() => {
        /* non-fatal: panels still render; chat will surface errors */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const chatEnabled = health ? health.chat_enabled : true;
  const gradcamEnabled = health ? health.gradcam_enabled : true;

  /* ---------------------------------------------------------- analysis */
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [modality, setModality] = useState<Modality>("CT");
  const [includeOverlay, setIncludeOverlay] = useState(true);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [result, setResult] = useState<PredictResponse | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [imageTab, setImageTab] = useState<"original" | "highlight">(
    "original",
  );

  const clearPreview = useCallback(() => {
    setPreviewUrl((old) => {
      if (old) URL.revokeObjectURL(old);
      return null;
    });
  }, []);

  const onFile = useCallback(
    (picked: File) => {
      clearPreview();
      setFile(picked);
      setPreviewUrl(URL.createObjectURL(picked));
      setResult(null);
      setAnalysisError(null);
      setImageTab("original");
    },
    [clearPreview],
  );

  const onClear = useCallback(() => {
    clearPreview();
    setFile(null);
    setResult(null);
    setAnalysisError(null);
  }, [clearPreview]);

  useEffect(() => () => clearPreview(), [clearPreview]);

  const runAnalysis = useCallback(async () => {
    if (!file || busy) return;
    setBusy(true);
    setProgress(0);
    setAnalysisError(null);
    setResult(null);
    try {
      const res = await predictImage({
        file,
        modality,
        includeGradcam: includeOverlay,
        onProgress: setProgress,
      });
      setResult(res);
      setImageTab(
        includeOverlay && res.images?.gradcam ? "highlight" : "original",
      );
    } catch (err) {
      setAnalysisError(
        err instanceof ApiError
          ? err.message
          : "Analysis failed unexpectedly. Please try again.",
      );
    } finally {
      setBusy(false);
      setProgress(null);
    }
  }, [file, busy, modality, includeOverlay]);

  /* -------------------------------------------------------------- chat */
  const [messages, setMessages] = useState<UIMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [context, setContext] = useState<ChatContext | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, pending]);

  const history: ChatMessage[] = useMemo(
    () =>
      messages.flatMap((m) =>
        m.role === "user" || m.role === "assistant"
          ? [{ role: m.role, content: m.content }]
          : [],
      ),
    [messages],
  );

  const ask = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || pending) return;
      const userMsg: UIMessage = { id: nextId++, role: "user", content: trimmed };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setChatError(null);
      setPending(true);
      try {
        const res = await sendChat({
          messages: [...history, { role: "user", content: trimmed }],
          context,
        });
        setMessages((prev) => [
          ...prev,
          { id: nextId++, role: "assistant", content: res.reply },
        ]);
      } catch (err) {
        const message =
          err instanceof ApiError
            ? err.message
            : "Something went wrong while contacting the assistant. Please try again.";
        setMessages((prev) => [
          ...prev,
          { id: nextId++, role: "error", content: message },
        ]);
        setChatError(message);
      } finally {
        setPending(false);
      }
    },
    [pending, history, context],
  );

  const attachResultContext = useCallback(() => {
    if (!result) return;
    setContext({
      modality: result.modality,
      headline:
        result.label === "Stroke"
          ? "AI-assisted analysis suggests stroke-related changes may be present (experimental, not a diagnosis)"
          : "AI-assisted analysis did not indicate stroke-related changes (experimental, not a diagnosis)",
      confidence: result.confidence,
    });
    setChatError(null);
    inputRef.current?.focus();
    inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [result]);

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      ask(input);
    }
  };

  /* ---------------------------------------------------------- rendering */
  const showResult = result !== null;
  const highlightAvailable = Boolean(result?.images?.gradcam);

  return (
    <>
      <div className="container assistant-grid">
        {/* ============================================ image analysis */}
        <section className="panel" aria-label="Brain image analysis">
          <div className="panel-head">
            <h2>
              <IconImage width={19} height={19} />
              Brain image analysis
            </h2>
            <span className="pill teal">Experimental</span>
          </div>
          <div className="panel-body">
            <p style={{ marginTop: 0, fontSize: "0.93rem", color: "var(--muted)" }}>
              Upload a CT or MRI brain image for an AI-assisted second opinion.
              This tool is <strong>not a medical device</strong> and{" "}
              <strong>never provides a diagnosis</strong> — always rely on
              qualified healthcare professionals.
            </p>

            <Dropzone
              file={file}
              previewUrl={previewUrl}
              disabled={busy}
              accept={ACCEPT}
              onFile={onFile}
              onClear={onClear}
            />

            <label className="field-label">Image type</label>
            <div className="segmented" role="radiogroup" aria-label="Image type">
              <label className="seg-option">
                <input
                  type="radio"
                  name="modality"
                  value="CT"
                  checked={modality === "CT"}
                  disabled={busy}
                  onChange={() => setModality("CT")}
                />
                <span>
                  <span className="t">CT</span>
                  <span className="s">Computed tomography</span>
                </span>
              </label>
              <label className="seg-option">
                <input
                  type="radio"
                  name="modality"
                  value="MRI"
                  checked={modality === "MRI"}
                  disabled={busy}
                  onChange={() => setModality("MRI")}
                />
                <span>
                  <span className="t">MRI</span>
                  <span className="s">Magnetic resonance</span>
                </span>
              </label>
            </div>

            {gradcamEnabled && (
              <label
                style={{
                  display: "flex",
                  gap: 9,
                  alignItems: "flex-start",
                  marginTop: 14,
                  fontSize: "0.88rem",
                  color: "var(--body)",
                }}
              >
                <input
                  type="checkbox"
                  checked={includeOverlay}
                  disabled={busy}
                  onChange={(e) => setIncludeOverlay(e.target.checked)}
                  style={{ marginTop: 3 }}
                />
                <span>
                  Also produce a{" "}
                  <strong>highlight overlay</strong> showing the region that
                  most influenced the analysis
                </span>
              </label>
            )}

            <button
              type="button"
              className="btn btn-primary btn-block"
              style={{ marginTop: 16 }}
              onClick={runAnalysis}
              disabled={!file || busy}
            >
              {busy ? (
                <>
                  <span className="spinner" />
                  {progress !== null && progress < 1
                    ? `Uploading… ${Math.round(progress * 100)}%`
                    : "Analysing image…"}
                </>
              ) : (
                <>Analyse this image</>
              )}
            </button>

            {busy && progress !== null && progress >= 1 && (
              <div className="progress-wrap">
                <div className="progress-label">
                  <span>Image received — analysing</span>
                  <span>please wait</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill indeterminate" />
                </div>
              </div>
            )}

            {analysisError && (
              <div className="alert alert-error" role="alert">
                <IconAlert width={17} height={17} />
                <span>{analysisError}</span>
              </div>
            )}

            {showResult && result && (
              <div style={{ marginTop: 18 }}>
                <div
                  className={`result-banner ${result.label === "Stroke" ? "attention" : "positive"}`}
                >
                  <span className="rb-icon">
                    {result.label === "Stroke" ? (
                      <IconAlert
                        width={18}
                        height={18}
                        style={{ color: "var(--red)" }}
                      />
                    ) : (
                      <IconCheck
                        width={18}
                        height={18}
                        style={{ color: "var(--teal)" }}
                      />
                    )}
                  </span>
                  <div>
                    <h3>
                      {result.label === "Stroke"
                        ? "Stroke-related changes may be present"
                        : "No stroke-related changes indicated"}
                    </h3>
                    <p>
                      {result.label === "Stroke"
                        ? "The AI analysis flagged features commonly seen in stroke on this image. Please discuss any scan with your doctor or radiologist as soon as possible — and if symptoms are happening now, call emergency services."
                        : "The AI analysis did not find features it associates with stroke on this image. This does not rule anything out — only a clinician can interpret your scan."}
                    </p>
                  </div>
                </div>

                <div className="confidence">
                  <div className="row">
                    <span>Confidence in this indication</span>
                    <strong>
                      {Math.round(result.confidence * 100)}%
                    </strong>
                  </div>
                  <div className="meter">
                    <i
                      style={{
                        width: `${Math.max(4, Math.round(result.confidence * 100))}%`,
                      }}
                    />
                  </div>
                </div>

                {(result.images?.preprocessed || highlightAvailable) && (
                  <>
                    <div className="image-tabs" role="tablist">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={imageTab === "original"}
                        className={`image-tab ${imageTab === "original" ? "active" : ""}`}
                        onClick={() => setImageTab("original")}
                      >
                        Image
                      </button>
                      {highlightAvailable && (
                        <button
                          type="button"
                          role="tab"
                          aria-selected={imageTab === "highlight"}
                          className={`image-tab ${imageTab === "highlight" ? "active" : ""}`}
                          onClick={() => setImageTab("highlight")}
                        >
                          Highlight overlay
                        </button>
                      )}
                    </div>
                    <div className="image-stage">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          imageTab === "highlight" && result.images.gradcam
                            ? `data:image/png;base64,${result.images.gradcam}`
                            : `data:image/png;base64,${result.images.preprocessed ?? ""}`
                        }
                        alt={
                          imageTab === "highlight"
                            ? "Highlight overlay of the analysed region"
                            : "Preprocessed brain image"
                        }
                      />
                    </div>
                    <p className="caption">
                      {imageTab === "highlight"
                        ? "Brighter areas contributed most to this experimental analysis. This is not a clinical attention map."
                        : `Analysed as ${result.modality}. The overlay (if produced) shows which region most influenced the result.`}
                    </p>
                  </>
                )}

                <div className="note warn" style={{ marginTop: 14 }}>
                  <strong>Experimental — not a diagnosis.</strong> This result
                  comes from an AI system, may be wrong, and must never be used
                  to decide treatment. A qualified healthcare professional must
                  interpret any scan.
                </div>

                <button
                  type="button"
                  className="btn btn-outline btn-block"
                  style={{ marginTop: 12 }}
                  onClick={attachResultContext}
                >
                  <IconChat width={17} height={17} />
                  Ask the assistant about this result
                </button>
              </div>
            )}
          </div>
        </section>

        {/* =============================================== chat assistant */}
        <section className="panel chat-panel" aria-label="AI assistant chat">
          <div className="panel-head">
            <h2>
              <IconChat width={19} height={19} />
              Stroke assistant
            </h2>
            <span
              className={`status-dot ${chatEnabled ? "on" : "off"}`}
              aria-hidden
            />
          </div>

          {!chatEnabled && (
            <div
              className="alert alert-info"
              style={{ margin: "14px 16px 0" }}
              role="status"
            >
              <IconInfo width={17} height={17} />
              <span>
                The chat assistant is not configured on the server yet. Set the{" "}
                <code>GROQ_API_KEY</code> in the backend <code>.env</code> and
                restart it to enable conversations.
              </span>
            </div>
          )}

          {context && (
            <div
              style={{
                padding: "12px 16px 0",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <span className="chat-context">
                <IconImage width={14} height={14} />
                Context: image analysis attached
                <button
                  type="button"
                  aria-label="Remove image context"
                  onClick={() => setContext(null)}
                >
                  <IconX width={13} height={13} />
                </button>
              </span>
            </div>
          )}

          <div
            className="chat-scroll"
            ref={scrollRef}
            role="log"
            aria-live="polite"
          >
            {messages.map((m) =>
              m.role === "error" ? (
                <div key={m.id} className="bubble error" role="alert">
                  {m.content}
                </div>
              ) : m.role === "assistant" ? (
                <div key={m.id} className="bubble assistant">
                  <Markdown>{m.content}</Markdown>
                </div>
              ) : (
                <div key={m.id} className="bubble user">
                  {m.content}
                </div>
              ),
            )}
            {pending && (
              <div className="typing" aria-label="Assistant is typing">
                <i />
                <i />
                <i />
              </div>
            )}
            {messages.length === 1 && !pending && (
              <div className="chat-empty">
                <span className="icon">
                  <IconChat width={26} height={26} />
                </span>
                <h3>How can I help?</h3>
                <p style={{ fontSize: "0.9rem" }}>
                  Plain-language answers about stroke for patients, families and
                  clinicians. Educational information only.
                </p>
                <div className="suggestions">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className="suggestion"
                      onClick={() => ask(s)}
                      disabled={!chatEnabled}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="chat-input">
            <div className="row">
              <textarea
                ref={inputRef}
                value={input}
                rows={1}
                placeholder={
                  chatEnabled
                    ? "Ask about stroke symptoms, prevention, recovery…"
                    : "Assistant not configured"
                }
                aria-label="Message the stroke assistant"
                disabled={!chatEnabled || pending}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onInputKeyDown}
              />
              <button
                type="button"
                className="btn btn-primary send"
                aria-label="Send message"
                disabled={!chatEnabled || pending || !input.trim()}
                onClick={() => ask(input)}
              >
                {pending ? (
                  <span className="spinner" />
                ) : (
                  <IconSend width={18} height={18} />
                )}
              </button>
            </div>
            <p className="disclaimer">
              Educational information only — not medical advice, not a
              diagnosis. In an emergency, call 911 / 999 / 112 now.
            </p>
          </div>
        </section>
      </div>

      <div className="container" style={{ paddingBottom: 8 }}>
        <div className="note danger" role="note">
          <strong>Emergency:</strong> if you notice sudden face drooping, arm
          weakness or speech difficulty — in anyone — stop browsing and{" "}
          <strong>call your local emergency number immediately</strong>. Nothing
          on this page (including the AI assistant and image analysis) is a
          substitute for emergency care.
        </div>
      </div>
    </>
  );
}
