import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Shuffle, RotateCcw } from "lucide-react";

export const Route = createFileRoute("/app/flashcards")({
  head: () => ({ meta: [{ title: "Flashcards — StudentHub" }] }),
  component: Flashcards,
});

const cards = [
  { q: "What is the derivative of sin(x)?", a: "cos(x)" },
  { q: "Define entropy in thermodynamics.", a: "A measure of disorder or randomness in a system; the second law states it never decreases in an isolated system." },
  { q: "What year did the French Revolution begin?", a: "1789" },
  { q: "What is Big-O of binary search?", a: "O(log n)" },
  { q: "Name the mitochondrial process producing ATP.", a: "Oxidative phosphorylation (via the electron transport chain)." },
];

const decks = [
  { n: "Calculus I", c: 84, m: 72, g: "var(--gradient-cool)" },
  { n: "Organic Chem", c: 156, m: 45, g: "var(--gradient-warm)" },
  { n: "French verbs", c: 240, m: 88, g: "var(--gradient-aurora)" },
  { n: "Data structures", c: 62, m: 94, g: "linear-gradient(135deg,#22C55E,#06B6D4)" },
];

function Flashcards() {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const next = () => { setFlipped(false); setI((v) => (v+1) % cards.length); };
  const prev = () => { setFlipped(false); setI((v) => (v-1+cards.length) % cards.length); };

  return (
    <>
      <PageHeader eyebrow="Spaced repetition" title="Flashcards" description="Remember more, review less. Auto-generated from your notes." />

      <div className="mb-8 grid gap-4 md:grid-cols-4">
        {decks.map((d) => (
          <div key={d.n} className="rounded-3xl border border-border bg-surface/40 p-5 card-hover">
            <div className="mb-3 h-20 rounded-2xl" style={{ background: d.g }}/>
            <div className="text-sm font-semibold">{d.n}</div>
            <div className="mt-1 text-xs text-muted-foreground">{d.c} cards · {d.m}% mastery</div>
            <div className="mt-2 h-1 rounded-full bg-white/5"><div className="h-full rounded-full" style={{ width: `${d.m}%`, background: d.g }}/></div>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-2xl">
        <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>Card {i+1} of {cards.length}</span>
          <span>Deck: Study session</span>
        </div>

        <div className="perspective-[1500px] relative h-80 cursor-pointer" onClick={() => setFlipped(!flipped)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={i + (flipped ? "-a" : "-q")}
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 rounded-3xl border border-border p-10 text-center shadow-[var(--shadow-elegant)]"
              style={{ background: flipped ? "var(--gradient-aurora)" : "var(--surface)" }}
            >
              <div className="mb-4 text-[10px] uppercase tracking-widest opacity-70">{flipped ? "Answer" : "Question"}</div>
              <div className="flex h-full items-center justify-center text-2xl font-semibold leading-relaxed">
                {flipped ? cards[i].a : cards[i].q}
              </div>
              <div className="absolute bottom-4 left-0 right-0 text-[10px] opacity-60">tap to flip</div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button onClick={prev} className="rounded-full border border-border bg-surface/60 p-3"><ChevronLeft className="h-4 w-4"/></button>
          <div className="flex gap-2">
            <button className="rounded-full border border-destructive/40 bg-destructive/10 px-4 py-2 text-xs text-destructive">Hard</button>
            <button className="rounded-full border border-warning/40 bg-warning/10 px-4 py-2 text-xs text-warning">Good</button>
            <button className="rounded-full border border-success/40 bg-success/10 px-4 py-2 text-xs text-success">Easy</button>
          </div>
          <button onClick={next} className="rounded-full border border-border bg-surface/60 p-3"><ChevronRight className="h-4 w-4"/></button>
        </div>

        <div className="mt-4 flex justify-center gap-2">
          <button className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"><Shuffle className="h-3 w-3"/> Shuffle</button>
          <button onClick={() => { setI(0); setFlipped(false); }} className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"><RotateCcw className="h-3 w-3"/> Restart</button>
        </div>
      </div>
    </>
  );
}
