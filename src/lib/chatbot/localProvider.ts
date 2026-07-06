import company from "@/data/companyData.json";
import type { ChatMessage, ChatProvider, ChatRequest, ChatResponse } from "./types";

/**
 * LocalKnowledgeProvider — answers using companyData.json only.
 *
 * It performs lightweight intent + keyword matching against the company
 * knowledge base, considers the last user turn AND short conversation
 * history (for follow-ups like "and the price?"), and never hallucinates:
 * when no relevant data is found it returns a polite fallback.
 *
 * This is a drop-in placeholder for a future RAG provider that will hit a
 * FastAPI / LangChain backend with a vector store (Qdrant / Chroma /
 * Pinecone) and an LLM (Llama 3 / OpenAI / Gemini).
 */

type Intent =
  | "owner" | "team" | "experience"
  | "services" | "ecommerce" | "ads" | "seo"
  | "pricing" | "timeline"
  | "contact" | "booking" | "location" | "hours"
  | "mission" | "vision" | "tech" | "clients" | "awards"
  | "history" | "future" | "social" | "identity" | "greeting"
  | "portfolio";

const INTENTS: { key: Intent; patterns: RegExp[] }[] = [
  { key: "greeting",   patterns: [/^(hi|hello|hey|namaste|yo)\b/i] },
  { key: "identity",   patterns: [/who.*are you|your name|what.*are you/i] },
  { key: "owner",      patterns: [/owner|founder|ceo|who.*run|who.*started|mahesh/i] },
  { key: "experience", patterns: [/experience|years|how long.*been/i] },
  { key: "team",       patterns: [/team|members|people|staff/i] },
  { key: "ecommerce",  patterns: [/ecommerce|shopify|woo|online store/i] },
  { key: "ads",        patterns: [/(meta|facebook|instagram).*(ad|campaign)|google ads|adwords|performance marketing/i] },
  { key: "seo",        patterns: [/\bseo\b|rank|google search|local seo|gbp|google business/i] },
  { key: "services",   patterns: [/service|offer|what.*do you do|what.*provide/i] },
  { key: "pricing",    patterns: [/price|cost|pricing|charge|fee|how much|plan|package/i] },
  { key: "timeline",   patterns: [/how long|timeline|duration|deliver|when.*ready/i] },
  { key: "portfolio",  patterns: [/portfolio|work|case stud|client work|projects/i] },
  { key: "contact",    patterns: [/contact|email|phone|whatsapp|reach|call/i] },
  { key: "booking",    patterns: [/book|consult|meeting|free.*call|strategy/i] },
  { key: "location",   patterns: [/address|location|office|where.*based|where.*located|udaipur|rajasthan/i] },
  { key: "hours",      patterns: [/hour|when.*open|working|timing/i] },
  { key: "mission",    patterns: [/mission|purpose|why.*exist/i] },
  { key: "vision",     patterns: [/vision|long.?term/i] },
  { key: "tech",       patterns: [/tech|stack|technolog|framework/i] },
  { key: "clients",    patterns: [/client|brand|customer|who.*work.*with/i] },
  { key: "awards",     patterns: [/award|recognition/i] },
  { key: "history",    patterns: [/history|story|when.*start|founded/i] },
  { key: "future",     patterns: [/future|goal|roadmap/i] },
  { key: "social",     patterns: [/social|instagram|linkedin|twitter|youtube/i] },
];

const FOLLOWUP_PATTERNS = [/^(and|what about|how about|also|tell me more|more|why|and the|the )/i, /^(it|that|this)\b/i, /^(price|cost|when|how)\??$/i];

function detectIntent(text: string): Intent | null {
  for (const { key, patterns } of INTENTS) {
    if (patterns.some((p) => p.test(text))) return key;
  }
  return null;
}

function lastIntentFromHistory(history: ChatMessage[]): Intent | null {
  for (let i = history.length - 1; i >= 0; i--) {
    const m = history[i];
    if (m.role !== "user") continue;
    const intent = detectIntent(m.content);
    if (intent) return intent;
  }
  return null;
}

/** FAQ exact-ish match against companyData.faq. */
function tryFaq(text: string): string | null {
  const s = text.toLowerCase();
  for (const f of company.faq) {
    const q = f.q.toLowerCase();
    // overlap heuristic — 3+ shared words triggers a match
    const words = q.split(/\W+/).filter((w) => w.length > 3);
    const hits = words.filter((w) => s.includes(w)).length;
    if (hits >= 2) return f.a;
  }
  return null;
}

function answerForIntent(intent: Intent): string {
  const c = company;
  switch (intent) {
    case "greeting":
      return `Hi! I'm the ${c.companyName} assistant. Ask me about our services, pricing, team, or anything else.`;
    case "identity":
      return `I'm the AI assistant for **${c.companyName}** — ${c.tagline}.`;
    case "owner":
      return `**${c.ownerName}** is the ${c.ownerRole} of ${c.companyName}, with ${c.experience} of experience in digital marketing and growth.`;
    case "experience":
      return `${c.ownerName} brings **${c.experience}** of experience across SEO, performance ads and modern web.`;
    case "team":
      return `Our team:\n\n${c.teamMembers.map((m) => `- **${m.name}** — ${m.role}`).join("\n")}`;
    case "services":
      return `We offer:\n\n${c.services.map((x) => `- ${x}`).join("\n")}`;
    case "ecommerce":
      return "Yes — we build eCommerce stores on Shopify, WooCommerce and custom stacks tailored to your catalog and workflows.";
    case "ads":
      return "We run full-funnel **Meta** and **Google Ads** campaigns: setup, creative, audience strategy, optimization and weekly reporting.";
    case "seo":
      return "Yes — technical SEO, on-page, content, local SEO and Google Business Profile optimization are core services.";
    case "pricing":
      return `Our plans:\n\n${Object.entries(c.pricing).map(([k, v]) => `- **${k}** — ${v}`).join("\n")}\n\nSee the full breakdown on the [Pricing page](/pricing).`;
    case "timeline":
      return "Most websites launch in **2–4 weeks**. Landing pages can go live in **5–7 days**. Ad campaigns typically go live within 3–5 business days of onboarding.";
    case "portfolio":
      return `Recent work:\n\n${c.portfolio.map((p) => `- **${p.name}** (${p.category}) — ${p.result}`).join("\n")}`;
    case "contact":
      return `Reach us at:\n- 📧 ${c.email}\n- 📞 ${c.phone}\n- 🌐 ${c.website}\n- 📍 ${c.city}, ${c.state}, ${c.country}\n- 🕒 ${c.workingHours}`;
    case "booking":
      return `Happy to set that up! Visit the [Contact page](/contact) or WhatsApp us at ${c.phone}.`;
    case "location":
      return `We're based in **${c.city}, ${c.state}, ${c.country}** and serve clients across India and globally.`;
    case "hours":
      return `${c.businessHours.weekdays}\nSunday: ${c.businessHours.sunday}`;
    case "mission":  return c.mission;
    case "vision":   return c.vision;
    case "tech":     return `We work with: ${c.technologies.join(", ")}.`;
    case "clients":  return `We've worked with ${c.clients.join(", ")} and many growing brands.`;
    case "awards":   return c.awards.join(", ");
    case "history":  return c.companyHistory;
    case "future":   return c.futureGoals;
    case "social":
      return `Find us on:\n- [Instagram](${c.socialLinks.instagram})\n- [LinkedIn](${c.socialLinks.linkedin})\n- [Twitter](${c.socialLinks.twitter})\n- [YouTube](${c.socialLinks.youtube})`;
  }
}

function fallback(): string {
  return `I don't have that information yet. Please contact **${company.companyName}** at ${company.email} or ${company.phone} and we'll help you right away.`;
}

export const localProvider: ChatProvider = {
  id: "local-kb",
  async chat({ messages }: ChatRequest): Promise<ChatResponse> {
    const last = [...messages].reverse().find((m) => m.role === "user");
    const text = (last?.content ?? "").trim();

    let intent = detectIntent(text);

    // Follow-up handling: a short/contextual user turn inherits the
    // previous user's intent so "and the price?" still works.
    if (!intent && (text.length < 24 || FOLLOWUP_PATTERNS.some((p) => p.test(text)))) {
      intent = lastIntentFromHistory(messages.slice(0, -1));
    }

    let content: string | null = null;
    if (intent) content = answerForIntent(intent);
    if (!content) content = tryFaq(text);
    if (!content) content = fallback();

    return {
      message: {
        id: crypto.randomUUID(),
        role: "assistant",
        content,
        createdAt: Date.now(),
      },
    };
  },
};
