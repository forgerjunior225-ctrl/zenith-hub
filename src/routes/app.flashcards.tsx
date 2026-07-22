import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Shuffle, RotateCcw } from "lucide-react";
import flashHero from "../assets/flashcards-hero.jpg";
import mathImg from "../assets/course-math.jpg";
import sciImg from "../assets/course-science.jpg";
import langImg from "../assets/course-language.jpg";
import csImg from "../assets/course-cs.jpg";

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
  { n: "Calculus I", c: 84, m: 72, g: "linear-gradient(135deg,#06B6D4,#6366F1)", img: mathImg },
  { n: "Organic Chem", c: 156, m: 45, g: "linear-gradient(135deg,#EC4899,#F59E0B)", img: sciImg },
  { n: "French verbs", c: 240, m: 88, g: "var(--gradient-aurora)", img: langImg },
  { n: "Data structures", c: 62, m: 94, g: "linear-gradient(135deg,#22C55E,#06B6D4)", img: csImg },
];

function Flashcards() {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const next = () => { setFlipped(false); setI((v) => (v+1) % cards.length); };
  const prev = () => { setFlipped(false); setI((v) => (v-1+cards.length) % cards.length); };

  return (
    <>
      <PageHeader eyebrow="Spaced repetition" title="Flashcards" description="Remember more, review less. Auto-generated from your notes." />

      <div className="relative mb-8 h-40 overflow-hidden rounded-3xl md:h-56">
        <img src={flashHero} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
        <div className="relative flex h-full flex-col justify-end p-6">
          <div className="text-xs uppercase tracking-widest text-white/70">Deck library</div>
          <div className="text-2xl font-black text-white md:text-3xl">Master anything, one card at a time.</div>
        </div>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-4">
        {decks.map((d) => (
          <motion.div whileHover={{ y: -4 }} key={d.n} className="group overflow-hidden rounded-3xl border border-border bg-surface/40 p-5 card-hover">
            <div className="relative mb-3 h-24 overflow-hidden rounded-2xl">
              <img src={d.img} alt={d.n} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-110" />
              <div className="absolute inset-0" style={{ background: d.g, mixBlendMode: "multiply", opacity: 0.4 }} />
            </div>
            <div className="text-sm font-semibold">{d.n}</div>
            <div className="mt-1 text-xs text-muted-foreground">{d.c} cards · {d.m}% mastery</div>
            <div className="mt-2 h-1 rounded-full bg-white/5"><div className="h-full rounded-full" style={{ width: `${d.m}%`, background: d.g }}/></div>
          </motion.div>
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
