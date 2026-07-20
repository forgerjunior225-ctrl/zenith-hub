import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState, useRef, useEffect } from "react";
import { Bot, Send, Sparkles, Plus, Paperclip, BookOpen, PenLine, Code, Languages } from "lucide-react";
import { motion } from "motion/react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";

export const Route = createFileRoute("/app/ai-tutor")({
  head: () => ({ meta: [{ title: "AI Tutor — StudentHub" }] }),
  component: AITutor,
});

const suggested = [
  { icon: BookOpen, t: "Explain a concept", d: "Explain eigenvalues with a visual intuition" },
  { icon: PenLine, t: "Essay feedback", d: "Give me tips to write a strong French Revolution intro" },
  { icon: Code, t: "Debug code", d: "My recursive function loops forever — what usually causes that?" },
  { icon: Languages, t: "Practice language", d: "Let's do a 10-minute conversational French practice" },
];

function AITutor() {
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { messages, sendMessage, status, error, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, status]);
  useEffect(() => { inputRef.current?.focus(); }, [status]);

  const send = (text?: string) => {
    const t = (text ?? input).trim();
    if (!t || isLoading) return;
    setInput("");
    void sendMessage({ text: t });
  };

  const renderText = (m: (typeof messages)[number]) =>
    m.parts.map((p, i) => (p.type === "text" ? <span key={i}>{p.text}</span> : null));

  return (
    <>
      <PageHeader
        eyebrow="Always on"
        title="AI Tutor"
        description="Explanations, quizzes, essay feedback, and study plans — instantly."
        actions={
          <button
            onClick={() => setMessages([])}
            className="inline-flex items-center gap-1.5 rounded-full border border-border glass px-3.5 py-2 text-sm"
          >
            <Plus className="h-3.5 w-3.5" /> New chat
          </button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="flex h-[70vh] flex-col rounded-3xl border border-border bg-surface/40">
          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            {messages.length === 0 && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
                <div className="grid h-8 w-8 place-items-center rounded-full text-white" style={{ background: "var(--gradient-aurora)" }}>
                  <Bot className="h-4 w-4" />
                </div>
                <div className="max-w-[75%] rounded-2xl bg-surface/80 px-4 py-3 text-sm leading-relaxed">
                  Hey Alex 👋 I'm your StudentHub tutor. Ask me anything — explanations, essay feedback, quizzes, or plans. What are we working on today?
                </div>
              </motion.div>
            )}

            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold text-white ${m.role === "user" ? "bg-primary" : ""}`}
                  style={m.role !== "user" ? { background: "var(--gradient-aurora)" } : {}}
                >
                  {m.role === "user" ? "A" : <Bot className="h-4 w-4" />}
                </div>
                <div
                  className={`max-w-[75%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-surface/80 text-foreground"}`}
                >
                  {renderText(m)}
                </div>
              </motion.div>
            ))}

            {status === "submitted" && (
              <div className="flex gap-3">
                <div className="grid h-8 w-8 place-items-center rounded-full text-white" style={{ background: "var(--gradient-aurora)" }}>
                  <Bot className="h-4 w-4" />
                </div>
                <div className="rounded-2xl bg-surface/80 px-4 py-3">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                Something went wrong: {error.message}
              </div>
            )}

            <div ref={endRef} />
          </div>

          {messages.length === 0 && (
            <div className="border-t border-border p-4">
              <div className="mb-2 text-[10px] uppercase tracking-widest text-muted-foreground">Try</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {suggested.map((s) => (
                  <button
                    key={s.t}
                    onClick={() => send(s.d)}
                    className="flex items-center gap-3 rounded-2xl border border-border bg-surface/60 p-3 text-left text-xs hover:border-primary/50"
                  >
                    <s.icon className="h-4 w-4 text-primary" />
                    <div>
                      <div className="font-medium">{s.t}</div>
                      <div className="text-muted-foreground">{s.d}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-border p-4">
            <div className="flex items-center gap-2 rounded-2xl border border-border bg-surface/60 p-2">
              <button className="rounded-lg p-2 text-muted-foreground hover:text-foreground"><Paperclip className="h-4 w-4" /></button>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
                placeholder="Ask your AI tutor anything..."
                className="flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-muted-foreground"
                disabled={isLoading}
              />
              <button
                onClick={() => send()}
                disabled={isLoading || !input.trim()}
                className="grid h-8 w-8 place-items-center rounded-xl text-white disabled:opacity-50"
                style={{ background: "var(--gradient-aurora)" }}
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-surface/40 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-primary" /> Capabilities</div>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              {["Explain lessons", "Generate quizzes", "Summarize notes", "Homework help", "Essay feedback", "Code review", "Study roadmap", "Flashcard generation"].map((c) => (
                <li key={c} className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-primary" /> {c}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-surface/40 p-5">
            <div className="text-sm font-semibold">Suggestions</div>
            <div className="mt-3 space-y-2">
              {suggested.map((c) => (
                <button
                  key={c.t}
                  onClick={() => send(c.d)}
                  className="w-full truncate rounded-xl bg-surface/60 px-3 py-2 text-left text-xs text-foreground/80 hover:bg-surface"
                >
                  {c.t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
