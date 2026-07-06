import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send, Trash2, Bot, User, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import company from "@/data/companyData.json";
import { getChatProvider, type ChatMessage } from "@/lib/chatbot";

export const Route = createFileRoute("/ai-assistant")({
  head: () => ({
    meta: [
      { title: "AI Assistant — Infinity Edgez.ai" },
      { name: "description", content: "Chat with our AI assistant. Ask about services, pricing, the team and more." },
    ],
  }),
  component: AIAssistant,
});

const STORAGE = "iea-chat-history-v2";

const SUGGESTED = [
  "Who is the founder?",
  "What services do you provide?",
  "How much does a website cost?",
  "How long does development take?",
  "Where are you located?",
  "Book a free consultation.",
];

const provider = getChatProvider();

function uid() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);
}

/** Lightweight markdown renderer for bold / links / lists used by replies. */
function Bubble({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-2" />;
        const isList = /^[-*]\s/.test(line);
        const content = line.replace(/^[-*]\s/, "");
        return (
          <p
            key={i}
            className={`text-[15px] leading-relaxed ${
              isList ? "pl-5 relative before:content-['•'] before:absolute before:left-1 before:text-foreground/60" : ""
            }`}
          >
            <span
              dangerouslySetInnerHTML={{
                __html: content
                  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
                  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
                  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="underline underline-offset-2 hover:text-[#2563EB]">$1</a>'),
              }}
            />
          </p>
        );
      })}
    </div>
  );
}

function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Hydrate from localStorage (conversation memory across page refreshes).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) {
        const parsed = JSON.parse(raw) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length) {
          setMessages(parsed);
          return;
        }
      }
    } catch { /* ignore */ }
    setMessages([
      {
        id: uid(),
        role: "assistant",
        createdAt: Date.now(),
        content: `👋 Hi! I'm the **${company.companyName}** assistant. Ask me about our services, pricing, team or anything else.`,
      },
    ]);
  }, []);

  useEffect(() => {
    try { localStorage.setItem(STORAGE, JSON.stringify(messages)); } catch { /* ignore */ }
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  // Keep composer focused per chat-agent UI contract.
  useEffect(() => { inputRef.current?.focus(); }, [messages.length, typing]);

  const send = async (text?: string) => {
    const q = (text ?? input).trim();
    if (!q || typing) return;
    const userMsg: ChatMessage = { id: uid(), role: "user", content: q, createdAt: Date.now() };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setTyping(true);
    try {
      const res = await provider.chat({ messages: next });
      setMessages((m) => [...m, res.message]);
    } catch {
      setMessages((m) => [
        ...m,
        { id: uid(), role: "assistant", createdAt: Date.now(),
          content: `Something went wrong. Please try again or contact us at ${company.email}.` },
      ]);
    } finally {
      setTyping(false);
    }
  };

  const clear = () => {
    setMessages([
      { id: uid(), role: "assistant", createdAt: Date.now(), content: "Chat cleared. How can I help you?" },
    ]);
  };

  return (
    <section className="relative">
      <div className="absolute inset-0 gradient-radial opacity-60 pointer-events-none" />
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="text-center">
          <div className="inline-flex size-12 rounded-2xl bg-foreground items-center justify-center">
            <MessageSquare className="size-5 text-background" />
          </div>
          <h1 className="mt-5 text-4xl md:text-5xl font-display font-bold tracking-tight">AI Assistant</h1>
          <p className="mt-3 text-muted-foreground">
            Ask anything about {company.companyName}. Powered by our company knowledge base.
          </p>
        </div>

        <div className="mt-10 rounded-3xl bg-card border shadow-card overflow-hidden flex flex-col h-[70vh] min-h-[520px]">
          <div className="flex items-center justify-between px-5 py-3 border-b">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500" />
              <span className="text-sm font-medium">Online</span>
            </div>
            <button
              onClick={clear}
              className="text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-secondary text-muted-foreground"
            >
              <Trash2 className="size-3.5" /> Clear
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-6 space-y-5">
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`size-8 shrink-0 rounded-full grid place-items-center border ${
                    m.role === "user" ? "bg-secondary" : "bg-foreground border-foreground"
                  }`}
                >
                  {m.role === "user"
                    ? <User className="size-4 text-foreground" />
                    : <Bot className="size-4 text-background" />}
                </div>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    m.role === "user"
                      ? "bg-foreground text-background rounded-tr-md"
                      : "bg-secondary/70 text-foreground rounded-tl-md"
                  }`}
                >
                  <Bubble text={m.content} />
                </div>
              </motion.div>
            ))}
            {typing && (
              <div className="flex gap-3">
                <div className="size-8 shrink-0 rounded-full bg-foreground grid place-items-center">
                  <Bot className="size-4 text-background" />
                </div>
                <div className="bg-secondary/70 rounded-2xl rounded-tl-md px-4 py-3 flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="size-2 rounded-full bg-foreground/40"
                      animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {messages.length <= 2 && (
            <div className="px-5 pb-3 flex flex-wrap gap-2">
              {SUGGESTED.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-xs px-3 py-1.5 rounded-full border hover:bg-foreground hover:text-background transition"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => { e.preventDefault(); send(); }}
            className="border-t p-3 flex items-center gap-2 bg-background"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask anything about ${company.companyName}...`}
              className="flex-1 bg-transparent px-3 py-2 outline-none text-sm"
              autoFocus
            />
            <Button
              type="submit"
              size="sm"
              disabled={typing || !input.trim()}
              className="rounded-full bg-foreground text-background border-0 hover:bg-[#2563EB]"
            >
              <Send className="size-4" />
            </Button>
          </form>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Prefer a human? <Link to="/contact" className="underline underline-offset-2 hover:text-[#2563EB]">Contact our team</Link>.
        </p>
      </div>
    </section>
  );
}
