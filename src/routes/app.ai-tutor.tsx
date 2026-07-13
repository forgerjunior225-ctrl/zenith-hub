import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState, useRef, useEffect } from "react";
import { Bot, Send, Sparkles, Plus, Paperclip, BookOpen, PenLine, Code, Languages } from "lucide-react";
import { motion } from "motion/react";

export const Route = createFileRoute("/app/ai-tutor")({
  head: () => ({ meta: [{ title: "AI Tutor — StudentHub" }] }),
  component: AITutor,
});

type Msg = { role: "user" | "ai"; text: string };

const suggested = [
  { icon: BookOpen, t: "Explain a concept", d: "Break down eigenvalues visually" },
  { icon: PenLine, t: "Essay feedback", d: "Review my French Revolution intro" },
  { icon: Code, t: "Debug code", d: "Why is my recursion infinite?" },
  { icon: Languages, t: "Practice language", d: "10 mins conversational French" },
];

function AITutor() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "ai", text: "Hey Alex 👋 I'm your StudentHub tutor. Ask me anything — explanations, essay feedback, quizzes, or plans. What are we working on today?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const send = (text?: string) => {
    const t = (text ?? input).trim();
    if (!t) return;
    setMessages(m => [...m, { role: "user", text: t }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages(m => [...m, { role: "ai", text: sampleReply(t) }]);
      setTyping(false);
    }, 900);
  };

  return (
    <>
      <PageHeader
        eyebrow="Always on"
        title="AI Tutor"
        description="Explanations, quizzes, essay feedback, and study plans — instantly."
        actions={<button className="inline-flex items-center gap-1.5 rounded-full border border-border glass px-3.5 py-2 text-sm"><Plus className="h-3.5 w-3.5"/> New chat</button>}
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="flex h-[70vh] flex-col rounded-3xl border border-border bg-surface/40">
          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            {messages.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold text-white ${m.role === "user" ? "bg-primary" : ""}`} style={m.role === "ai" ? { background: "var(--gradient-aurora)" } : {}}>
                  {m.role === "user" ? "A" : <Bot className="h-4 w-4"/>}
                </div>
                <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-surface/80 text-foreground"}`}>
                  {m.text}
                </div>
              </motion.div>
            ))}
            {typing && (
              <div className="flex gap-3">
                <div className="grid h-8 w-8 place-items-center rounded-full text-white" style={{ background: "var(--gradient-aurora)" }}><Bot className="h-4 w-4"/></div>
                <div className="rounded-2xl bg-surface/80 px-4 py-3">
                  <div className="flex gap-1">
                    {[0,1,2].map(i => <span key={i} className="h-2 w-2 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: `${i*0.15}s` }}/>)}
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {messages.length <= 1 && (
            <div className="border-t border-border p-4">
              <div className="mb-2 text-[10px] uppercase tracking-widest text-muted-foreground">Try</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {suggested.map((s) => (
                  <button key={s.t} onClick={() => send(s.d)} className="flex items-center gap-3 rounded-2xl border border-border bg-surface/60 p-3 text-left text-xs hover:border-primary/50">
                    <s.icon className="h-4 w-4 text-primary"/>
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
              <button className="rounded-lg p-2 text-muted-foreground hover:text-foreground"><Paperclip className="h-4 w-4"/></button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") send(); }}
                placeholder="Ask your AI tutor anything..."
                className="flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-muted-foreground"
              />
              <button onClick={() => send()} className="grid h-8 w-8 place-items-center rounded-xl text-white" style={{ background: "var(--gradient-aurora)" }}>
                <Send className="h-3.5 w-3.5"/>
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-surface/40 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="h-4 w-4 text-primary"/> Capabilities</div>
            <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
              {["Explain lessons","Generate quizzes","Summarize notes","Homework help","Essay feedback","Code review","Study roadmap","Flashcard generation"].map((c) => (
                <li key={c} className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-primary"/> {c}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-surface/40 p-5">
            <div className="text-sm font-semibold">Recent chats</div>
            <div className="mt-3 space-y-2">
              {["Eigenvalues intuition","French essay draft","Photosynthesis Q&A","Big-O practice"].map((c) => (
                <button key={c} className="w-full truncate rounded-xl bg-surface/60 px-3 py-2 text-left text-xs text-foreground/80 hover:bg-surface">{c}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function sampleReply(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("eigen")) return "Great — think of an eigenvector as a direction that a matrix doesn't rotate; it only stretches or shrinks it. The eigenvalue is that stretch factor. Want me to sketch a 2×2 example step by step?";
  if (s.includes("french") || s.includes("revolution")) return "Nice intro. It sets the stakes but drifts into narrative before the thesis. Try opening with your argument in one sentence, then anchor it in the 1788 fiscal crisis. Want me to rewrite the opening?";
  if (s.includes("code") || s.includes("recursion")) return "Infinite recursion almost always means the base case never fires. Paste the function and I'll trace it — but 90% of the time you're mutating the wrong variable in the recursive call.";
  return "Got it. Let's break it into 3 steps: (1) identify what you actually need to learn, (2) I'll give you a mini-lesson, (3) we'll quiz you on it. Ready?";
}
