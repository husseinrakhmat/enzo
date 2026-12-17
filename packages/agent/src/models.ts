import { google } from "@ai-sdk/google";
import type { EmbeddingModel, LanguageModel } from "ai";

// Provayder tanlovi: Vercel AI Gateway bo'lsa — hamma modellar u orqali ("anthropic/…", "google/…").
// Gateway yo'q, lekin GOOGLE_GENERATIVE_AI_API_KEY bo'lsa — "google/…" modellari Gemini API'ga to'g'ridan-to'g'ri boradi.
const env = () => (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};

export const hasGateway = () => Boolean(env().AI_GATEWAY_API_KEY || env().VERCEL_OIDC_TOKEN);
export const hasGoogle = () => Boolean(env().GOOGLE_GENERATIVE_AI_API_KEY);
export const hasAi = () => hasGateway() || hasGoogle();

export const GATEWAY_MODEL = "anthropic/claude-sonnet-5.5";
export const GOOGLE_MODEL = "google/gemini-3.8-flash";
/** Bepul darajada eng barqaror (katta Flash modellar band bo'lganda). */
export const GOOGLE_LITE_MODEL = "google/gemini-3.5-flash-lite";
export const EMBEDDING_MODEL = "google/gemini-embedding-001";

/** Mavjud kalitga qarab standart model. */
export const defaultModel = () => (hasGateway() ? GATEWAY_MODEL : GOOGLE_MODEL);

const direct = (id: string) => !hasGateway() && id.startsWith("google/");

export function resolveModel(id: string): LanguageModel {
  if (direct(id)) return google(id.slice("google/".length));
  if (!hasGateway() && hasGoogle()) throw new Error(`"${id}" faqat AI Gateway orqali ishlaydi; Gemini kaliti bilan "google/…" modelini tanlang`);
  return id;
}

export function resolveEmbeddingModel(id: string = EMBEDDING_MODEL): EmbeddingModel {
  return direct(id) ? google.embeddingModel(id.slice("google/".length)) : id;
}
