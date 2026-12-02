"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Dropzone } from "@/components/Dropzone";
import { useLocale, useTranslations } from "./LocaleProvider";
import dynamic from "next/dynamic";
import Image from "next/image";
import sampleScan from "@/public/sample/ct-sample.png";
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

const Markdown = dynamic(() => import("@/components/Markdown").then((module) => module.Markdown), {
  loading: () => <div className="message-skeleton" aria-hidden="true" />,
});

interface UIMessage {
  id: number;
  role: "user" | "assistant" | "error";
  content: string;
}

const GREETING: UIMessage = {
  id: 0,
  role: "assistant",
  content:
    "Ask me about stroke symptoms, prevention or recovery. If you suspect a stroke now, call emergency services immediately.",
};

const SUGGESTIONS = [
  { label: "Warning signs", question: "What are the warning signs of a stroke?" },
  { label: "Lowering my risk", question: "How can I lower my stroke risk?" },
  { label: "Emergency steps", question: "What should I do if I think someone is having a stroke?" },
  { label: "Stroke recovery", question: "What happens during stroke recovery?" },
];

const BANGLA_REPLY_HINT = "\n\nPlease reply in Bangla (বাংলা).";

const ACCEPT = ".png,.jpg,.jpeg,.webp,.bmp,.tif,.tiff";

let nextId = 1;

export function AssistantApp() {
  const locale = useLocale();
  const t = useTranslations();
  /* ------------------------------------------------------------ health */
  const [healthFailed, setHealthFailed] = useState(false);
  const [health, setHealth] = useState<HealthResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchHealth()
      .then((h) => {
        if (!cancelled) setHealth(h);
      })
      .catch(() => {
        if (!cancelled) setHealthFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const chatEnabled = health ? health.chat_enabled : true;
  /* Grad-CAM is always off in the frontend, even when the backend
     reports GRADCAM_ENABLED=true. */
  const gradcamEnabled = false;

  /* ---------------------------------------------------------- analysis */
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [modality, setModality] = useState<Modality>("CT");
  const [busy, setBusy] = useState(false);
  const [sampleLoading, setSampleLoading] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [result, setResult] = useState<PredictResponse | null>(null);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [imageTab, setImageTab] = useState<"original" | "highlight">(
    "original",
  );

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const onFile = useCallback((picked: File) => {
    const extension = picked.name.match(/\.[^.]+$/)?.[0].toLowerCase() ?? "";
    if (!ACCEPT.split(",").includes(extension) || !picked.size) {
      setAnalysisError("Choose a non-empty PNG, JPEG, WebP, BMP or TIFF image.");
      return;
    }
    setFile(picked);
    setResult(null);
    setAnalysisError(null);
    setImageTab("original");
  }, []);

  const onClear = useCallback(() => {
    setFile(null);
    setResult(null);
    setAnalysisError(null);
  }, []);

  async function useSampleScan() {
    if (busy || sampleLoading) return;
    setSampleLoading(true);
    setAnalysisError(null);
    try {
      const response = await fetch(sampleScan.src);
      if (!response.ok) throw new Error("Sample scan unavailable");
      const blob = await response.blob();
      onFile(new File([blob], "ct-sample.png", { type: "image/png" }));
      setModality("CT");
    } catch {
      setAnalysisError("Could not load the sample scan. Try again or upload your own image.");
    } finally {
      setSampleLoading(false);
    }
  }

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
        includeGradcam: gradcamEnabled,
        onProgress: setProgress,
      });
      setResult(res);
      setImageTab("original");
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
  }, [file, busy, modality, gradcamEnabled]);

  /* -------------------------------------------------------------- chat */
  const [messages, setMessages] = useState<UIMessage[]>([GREETING]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [context, setContext] = useState<ChatContext | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const firstScroll = useRef(true);
  useEffect(() => {
    if (firstScroll.current) {
      firstScroll.current = false;
      return;
    }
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
      setPending(true);
      try {
        const res = await sendChat({
          messages: [
            ...history,
            {
              role: "user",
              content: locale === "bn" && trimmed.length + BANGLA_REPLY_HINT.length <= 4000
                ? trimmed + BANGLA_REPLY_HINT
                : trimmed,
            },
          ],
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
      } finally {
        setPending(false);
      }
    },
    [pending, history, context, locale],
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
    document.getElementById("stroke-chat")?.scrollIntoView({ block: "nearest" });
    inputRef.current?.focus();
  }, [result]);

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      ask(input);
    }
  };

  function localizedError(message: string, fallback: string) {
    const translated = t(message);
    return locale === "bn" && translated === message ? t(fallback) : translated;
  }

  /* ---------------------------------------------------------- rendering */
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 0 });
  const showResult = result !== null;
  const highlightAvailable = Boolean(result?.images?.gradcam);

  return (
    <>
      <div className="container assistant-grid">
        {/* =============================================== chat assistant */}
        <section className="panel chat-panel" id="stroke-chat" tabIndex={-1} aria-label={t("AI assistant chat")}>
          <div className="panel-head">
            <h2>
              <span className="head-icon teal" aria-hidden>
                <IconChat width={18} height={18} />
              </span>
              {t("Stroke assistant")}
            </h2>
            <span className={`status-pill ${health?.chat_enabled ? "" : "off"}`}>
              <span className="status-dot" aria-hidden />
              {health ? (chatEnabled ? t("Online") : t("Not configured")) : healthFailed ? t("Connection unavailable") : t("Connecting…")}
            </span>
          </div>

          {!chatEnabled && (
            <div
              className="alert alert-info"
              style={{ margin: "14px 16px 0" }}
              role="status"
            >
              <IconInfo width={17} height={17} />
              <span>
                {t("The chat assistant is currently unavailable. You can still browse the stroke guides.")}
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
                {t("Context: image analysis attached")}
                <button
                  type="button"
                  aria-label={t("Remove image context")}
                  onClick={() => setContext(null)}
                >
                  <IconX width={13} height={13} />
                </button>
              </span>
            </div>
          )}

          <div
            className={`chat-scroll${messages.length === 1 && !pending ? " is-empty" : ""}`}
            ref={scrollRef}
            role="log"
            aria-live="polite"
          >
            {messages.map((m) =>
              m.role === "error" ? (
                <div key={m.id} className="bubble error" role="alert">
                  {localizedError(m.content, "Something went wrong while contacting the assistant. Please try again.")}
                </div>
              ) : m.role === "assistant" ? (
                <div key={m.id} className="bubble assistant">
                  {m.id === GREETING.id ? t(m.content) : <Markdown>{m.content}</Markdown>}
                </div>
              ) : (
                <div key={m.id} className="bubble user">
                  {m.content}
                </div>
              ),
            )}
            {pending && (
              <div className="typing" role="status" aria-label={t("Assistant is typing")}>
                <i />
                <i />
                <i />
              </div>
            )}
            {messages.length === 1 && !pending && (
              <div className="chat-empty">
                <h3>{t("Suggested questions")}</h3>
                <div className="suggestions">
                  {SUGGESTIONS.map(({ label, question }) => (
                    <button
                      key={question}
                      type="button"
                      className="suggestion"
                      onClick={() => ask(t(question))}
                      disabled={!chatEnabled}
                    >
                      {t(label)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <form className="chat-input" onSubmit={(event) => {
            event.preventDefault();
            void ask(input);
          }}>
            <div className="row">
              <textarea
                ref={inputRef}
                value={input}
                rows={1}
                placeholder={
                  chatEnabled
                    ? t("Ask about stroke symptoms, prevention, recovery…")
                    : t("Assistant not configured")
                }
                aria-label={t("Message the stroke assistant")}
                disabled={!chatEnabled || pending}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onInputKeyDown}
              />
              <button
                type="submit"
                className="btn btn-primary send"
                aria-label={t("Send message")}
                disabled={!chatEnabled || pending || !input.trim()}
              >
                {pending ? (
                  <span className="spinner" />
                ) : (
                  <IconSend width={18} height={18} />
                )}
              </button>
            </div>
            <p className="disclaimer">
              {t("Educational information only — not medical advice, not a diagnosis. In an emergency, call 999 now.")}
            </p>
          </form>
        </section>

        {/* ============================================ image analysis */}
        <section className="panel" id="brain-analysis" tabIndex={-1} aria-label={t("Brain image analysis")}>
          <div className="panel-head">
            <h2>
              <span className="head-icon" aria-hidden>
                <IconImage width={18} height={18} />
              </span>
              {t("Brain image analysis")}
            </h2>
            <span className="pill teal">{t("Experimental")}</span>
          </div>
          <div className="panel-body scan-workflow">
            <p className="scan-description">
              {t("Upload a CT or MRI for experimental analysis. A qualified clinician must interpret scans.")}
            </p>
            <button
              type="button"
              className="sample-scan"
              onClick={useSampleScan}
              disabled={busy || sampleLoading}
            >
              <Image src={sampleScan} alt="" width={52} height={52} />
              <span>
                <strong>{sampleLoading ? t("Loading sample…") : t("Use sample CT")}</strong>
                <small>{t("Practice with an example image")}</small>
              </span>
              {sampleLoading ? <span className="spinner" aria-hidden="true" /> : <IconImage width={17} height={17} aria-hidden="true" />}
            </button>
            <div className="upload-separator"><span>{t("or upload your own")}</span></div>

            <Dropzone
              file={file}
              previewUrl={previewUrl}
              disabled={busy || sampleLoading}
              accept={ACCEPT}
              onFile={onFile}
              onClear={onClear}
            />

            <span className="field-label" id="modality-label">{t("Image type")}</span>
            <div className="segmented" role="radiogroup" aria-labelledby="modality-label">
              <label className="seg-option">
                <input
                  type="radio"
                  name="modality"
                  value="CT"
                  checked={modality === "CT"}
                  disabled={busy || sampleLoading}
                  onChange={() => setModality("CT")}
                />
                <span>
                  <span className="t">CT</span>
                  <span className="s">{t("Computed tomography")}</span>
                </span>
              </label>
              <label className="seg-option">
                <input
                  type="radio"
                  name="modality"
                  value="MRI"
                  checked={modality === "MRI"}
                  disabled={busy || sampleLoading}
                  onChange={() => setModality("MRI")}
                />
                <span>
                  <span className="t">MRI</span>
                  <span className="s">{t("Magnetic resonance")}</span>
                </span>
              </label>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-block"
              style={{ marginTop: 16 }}
              onClick={runAnalysis}
              disabled={!file || busy || sampleLoading}
            >
              {busy ? (
                <>
                  <span className="spinner" />
                  {progress !== null && progress < 1
                    ? `${t("Uploading…")} ${percent.format(progress)}`
                    : t("Analysing image…")}
                </>
              ) : (
                <>{t("Analyse this image")}</>
              )}
            </button>

            {busy && (
              <div className="progress-wrap">
                <div className="progress-label" role="status">
                  <span>{progress !== null && progress < 1 ? t("Uploading image") : t("Analysing image")}</span>
                </div>
                <div className="progress-track">
                  {progress !== null && progress < 1 ? (
                    <div className="progress-fill" style={{ width: `${progress * 100}%` }} />
                  ) : (
                    <div className="progress-fill indeterminate" />
                  )}
                </div>
              </div>
            )}

            {analysisError && (
              <div className="alert alert-error" role="alert">
                <IconAlert width={17} height={17} />
                <span>{localizedError(analysisError, "Analysis failed unexpectedly. Please try again.")}</span>
              </div>
            )}

            {showResult && result && (
              <div style={{ marginTop: 18 }}>
                <div
                  role="status"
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
                        ? t("Stroke-related changes may be present")
                        : t("No stroke-related changes indicated")}
                    </h3>
                    <p>
                      {result.label === "Stroke"
                        ? t("The AI analysis flagged features commonly seen in stroke on this image. Please discuss any scan with your doctor or radiologist as soon as possible — and if symptoms are happening now, call emergency services.")
                        : t("The AI analysis did not find features it associates with stroke on this image. This does not rule anything out — only a clinician can interpret your scan.")}
                    </p>
                  </div>
                </div>

                <div className="confidence">
                  <div className="row">
                    <span>{t("Confidence in this indication")}</span>
                    <strong>
                      {percent.format(result.confidence)}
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
                        {t("Image")}
                      </button>
                      {highlightAvailable && (
                        <button
                          type="button"
                          role="tab"
                          aria-selected={imageTab === "highlight"}
                          className={`image-tab ${imageTab === "highlight" ? "active" : ""}`}
                          onClick={() => setImageTab("highlight")}
                        >
                          {t("Highlight overlay")}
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
                            ? t("Highlight overlay of the analysed region")
                            : t("Preprocessed brain image")
                        }
                      />
                    </div>
                    <p className="caption">
                      {imageTab === "highlight"
                        ? t("Brighter areas contributed most to this experimental analysis. This is not a clinical attention map.")
                        : t("Analysed as {type}. The overlay (if produced) shows which region most influenced the result.").replace("{type}", result.modality)}
                    </p>
                  </>
                )}

                <div className="note warn" style={{ marginTop: 14 }}>
                  <strong>{t("Experimental — not a diagnosis.")}</strong>{" "}{t("This result comes from an AI system, may be wrong, and must never be used to decide treatment. A qualified healthcare professional must interpret any scan.")}
                </div>

                <button
                  type="button"
                  className="btn btn-outline btn-block"
                  style={{ marginTop: 12 }}
                  onClick={attachResultContext}
                >
                  <IconChat width={17} height={17} />
                  {t("Ask the assistant about this result")}
                </button>
              </div>
            )}
          </div>
        </section>

      </div>

      <div className="container" style={{ paddingBottom: 8 }}>
        <div className="note danger" role="note">
          <strong>{t("Emergency:")}</strong>{" "}{t("if you notice sudden face drooping, arm weakness or speech difficulty — in anyone — stop browsing and")}{" "}
          <strong>{t("call your local emergency number immediately")}</strong>{t(". Nothing on this page (including the AI assistant and image analysis) is a substitute for emergency care.")}
        </div>
      </div>
    </>
  );
}
