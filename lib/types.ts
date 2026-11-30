export type Modality = "CT" | "MRI";

export interface PredictImages {
  preprocessed?: string | null;
  gradcam?: string | null;
  cam_class?: string | null;
}

export interface SourceInfo {
  filename: string;
  width: number;
  height: number;
  format: string;
}

/** Full backend response — the UI only surfaces plain-language fields. */
export interface PredictResponse {
  modality: Modality;
  label: "Normal" | "Stroke";
  label_id: 0 | 1;
  p_stroke: number;
  threshold: number;
  confidence: number;
  per_seed_p_stroke: number[];
  metrics: Record<string, number | number[]>;
  device: string;
  inference_ms: number;
  images: PredictImages;
  source?: SourceInfo;
}

export interface HealthResponse {
  status: "ok" | "degraded";
  app: string;
  device: string;
  cuda_available: boolean;
  ready: boolean;
  modalities: Modality[];
  gradcam_enabled: boolean;
  weights: Record<string, unknown>;
  errors: Record<string, string>;
  chat_enabled: boolean;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatContext {
  modality: string;
  headline: string;
  confidence: number;
}

export interface ChatResponse {
  reply: string;
  model: string;
}
