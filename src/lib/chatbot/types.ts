/**
 * Chatbot domain types — provider-agnostic.
 *
 * The UI talks to a single `ChatProvider` interface. The local provider
 * answers from `companyData.json` today; the same interface will be
 * implemented later by a server-side adapter that calls FastAPI +
 * LangChain + Llama 3 / OpenAI / Gemini with a vector store
 * (Qdrant / Chroma / Pinecone) for true RAG.
 */

export type ChatRole = "user" | "assistant" | "system";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: number;
}

export interface ChatRequest {
  /** Full ordered conversation so the provider can use history / follow-ups. */
  messages: ChatMessage[];
  /** Optional hints (locale, sessionId, etc.) — future RAG providers may use them. */
  meta?: Record<string, unknown>;
}

export interface ChatResponse {
  message: ChatMessage;
  /** Optional retrieval sources — populated by a future RAG provider. */
  sources?: { title: string; snippet: string; url?: string }[];
}

export interface ChatProvider {
  readonly id: string;
  chat(req: ChatRequest): Promise<ChatResponse>;
}
