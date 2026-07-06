import type { ChatProvider } from "./types";
import { localProvider } from "./localProvider";

/**
 * Provider registry.
 *
 * Today the only implementation is the local knowledge-base provider.
 * Tomorrow, swap or add adapters here (no UI changes required):
 *
 *   - ragProvider       → FastAPI + LangChain + Qdrant/Chroma/Pinecone
 *   - openAiProvider    → OpenAI Chat Completions / Responses
 *   - geminiProvider    → Google Gemini API
 *   - llamaProvider     → Self-hosted Llama 3 (e.g. via Ollama / vLLM)
 *
 * Each must implement the same `ChatProvider` interface in `types.ts`.
 */

export function getChatProvider(): ChatProvider {
  // Future: read from env or runtime config and return the matching adapter.
  return localProvider;
}

export type { ChatMessage, ChatProvider, ChatRequest, ChatResponse } from "./types";
