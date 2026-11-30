import type {
  ChatContext,
  ChatMessage,
  ChatResponse,
  HealthResponse,
  Modality,
  PredictResponse,
} from "./types";

export const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
).replace(/\/+$/, "");

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function extractDetail(payload: unknown, fallback: string): string {
  if (payload && typeof payload === "object" && "detail" in payload) {
    const detail = (payload as { detail: unknown }).detail;
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail)) {
      return detail
        .map((d) =>
          d && typeof d === "object" && "msg" in d
            ? String((d as { msg: unknown }).msg)
            : JSON.stringify(d),
        )
        .join("; ");
    }
    return JSON.stringify(detail);
  }
  return fallback;
}

async function getJson<T>(path: string, timeoutMs = 8000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      signal: controller.signal,
      cache: "no-store",
    });
    const text = await res.text();
    let payload: unknown = null;
    try {
      payload = text ? JSON.parse(text) : null;
    } catch {
      payload = null;
    }
    if (!res.ok) {
      throw new ApiError(
        extractDetail(payload, `Request failed (${res.status})`),
        res.status,
      );
    }
    return payload as T;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new ApiError("The server did not respond in time.", 408);
    }
    throw new ApiError(
      `Cannot reach the server at ${API_BASE}. Make sure the backend is running (see README).`,
      0,
    );
  } finally {
    clearTimeout(timer);
  }
}

export function fetchHealth(): Promise<HealthResponse> {
  return getJson<HealthResponse>("/api/health", 5000);
}

export interface PredictOptions {
  file: File;
  modality: Modality;
  includeGradcam: boolean;
  /** 0..1 upload progress */
  onProgress?: (fraction: number) => void;
}

/**
 * Upload an image and run the analysis. Uses XHR so the UI can show real
 * upload progress; the response arrives only after processing finishes.
 */
export function predictImage({
  file,
  modality,
  includeGradcam,
  onProgress,
}: PredictOptions): Promise<PredictResponse> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${API_BASE}/api/predict`);
    xhr.responseType = "text";

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && event.total > 0) {
        onProgress?.(Math.min(event.loaded / event.total, 1));
      }
    };

    xhr.onload = () => {
      let payload: unknown = null;
      try {
        payload = xhr.responseText ? JSON.parse(xhr.responseText) : null;
      } catch {
        payload = null;
      }
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(payload as PredictResponse);
      } else {
        reject(
          new ApiError(
            extractDetail(payload, `Analysis failed (${xhr.status})`),
            xhr.status,
          ),
        );
      }
    };

    xhr.onerror = () => {
      reject(
        new ApiError(
          `Cannot reach the server at ${API_BASE}. Make sure the backend is running (see README).`,
          0,
        ),
      );
    };

    xhr.ontimeout = () => reject(new ApiError("The request timed out.", 408));

    const form = new FormData();
    form.append("file", file);
    form.append("modality", modality);
    form.append("include_gradcam", String(includeGradcam));
    xhr.send(form);
  });
}

export interface SendChatOptions {
  messages: ChatMessage[];
  context?: ChatContext | null;
  timeoutMs?: number;
}

export async function sendChat({
  messages,
  context,
  timeoutMs = 60000,
}: SendChatOptions): Promise<ChatResponse> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages,
        ...(context ? { context } : {}),
      }),
      signal: controller.signal,
    });
    const text = await res.text();
    let payload: unknown = null;
    try {
      payload = text ? JSON.parse(text) : null;
    } catch {
      payload = null;
    }
    if (!res.ok) {
      throw new ApiError(
        extractDetail(payload, `Assistant request failed (${res.status})`),
        res.status,
      );
    }
    return payload as ChatResponse;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new ApiError("The assistant took too long to respond. Please try again.", 504);
    }
    throw new ApiError(
      `Cannot reach the server at ${API_BASE}. Make sure the backend is running (see README).`,
      0,
    );
  } finally {
    clearTimeout(timer);
  }
}
