import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Shuffle, RotateCcw, Plus, X, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "../lib/i18n";
import flashHero from "../assets/flashcards-hero.jpg";
import mathImg from "../assets/course-math.jpg";
import sciImg from "../assets/course-science.jpg";
import langImg from "../assets/course-language.jpg";
import csImg from "../assets/course-cs.jpg";

export const Route = createFileRoute("/app/flashcards")({
  head: () => ({ meta: [{ title: "Flashcards — StudentHub" }] }),
  component: Flashcards,
});

type Card = { id: string; q: string; a: string };

const INITIAL: Card[] = [
  { id: "1", q: "What is the derivative of sin(x)?", a: "cos(x)" },
  { id: "2", q: "Define entropy in thermodynamics.", a: "A measure of disorder or randomness in a system." },
  { id: "3", q: "What year did the French Revolution begin?", a: "1789" },
  { id: "4", q: "Big-O of binary search?", a: "O(log n)" },
];

const decks = [
  { n: "Calculus I", c: 84, m: 72, g: "linear-gradient(135deg,#06B6D4,#6366F1)", img: mathImg },
  { n: "Organic Chem", c: 156, m: 45, g: "linear-gradient(135deg,#EC4899,#F59E0B)", img: sciImg },
  { n: "French verbs", c: 240, m: 88, g: "var(--gradient-aurora)", img: langImg },
  { n: "Data structures", c: 62, m: 94, g: "linear-gradient(135deg,#22C55E,#06B6D4)", img: csImg },
];

function Flashcards() {
  const { t } = useI18n();
  const [cards, setCards] = useState<Card[]>(INITIAL);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showManage, setShowManage] = useState(false);
  const [form, setForm] = useState({ q: "", a: "" });

  const total = cards.length;
  const current = useMemo(() => cards[i], [cards, i]);
  const next = () => { setFlipped(false); setI((v) => (total ? (v + 1) % total : 0)); };
  const prev = () => { setFlipped(false); setI((v) => (total ? (v - 1 + total) % total : 0)); };
  const shuffle = () => { setCards((cs) => [...cs].sort(() => Math.random() - 0.5)); setI(0); setFlipped(false); };

  const addCard = () => {
    if (!form.q.trim() || !form.a.trim()) return;
    const c: Card = { id: Date.now().toString(), q: form.q.trim(), a: form.a.trim() };
    setCards((cs) => [...cs, c]);
    setForm({ q: "", a: "" });
    setShowForm(false);
    toast.success(t("fc.cardAdded"));
    setI(cards.length);
    setFlipped(false);
  };
  const removeCard = (id: string) => {
    setCards((cs) => {
      const next = cs.filter((c) => c.id !== id);
      if (i >= next.length) setI(Math.max(0, next.length - 1));
      return next;
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="Spaced repetition"
        title={t("fc.title")}
        description={t("fc.desc")}
        actions={
          <>
            <button onClick={() => setShowManage(true)} className="rounded-full border border-border bg-surface/60 px-4 py-2 text-xs">{t("fc.myDeck")} ({total})</button>
            <button onClick={() => setShowForm(true)} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>
              <Plus className="h-3.5 w-3.5" /> {t("fc.createCard")}
            </button>
          </>
        }
      />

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
            <div className="mt-1 text-xs text-muted-foreground">{d.c} cards · {d.m}%</div>
            <div className="mt-2 h-1 rounded-full bg-white/5"><div className="h-full rounded-full" style={{ width: `${d.m}%`, background: d.g }} /></div>
          </motion.div>
        ))}
      </div>

      <div className="mx-auto max-w-2xl">
        <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>{t("fc.card")} {total ? i + 1 : 0} {t("fc.of")} {total}</span>
          <span>Deck: {t("fc.myDeck")}</span>
        </div>

        {total === 0 ? (
          <div className="rounded-3xl border border-dashed border-border p-16 text-center text-sm text-muted-foreground">
            {t("fc.emptyDeck")}
          </div>
        ) : (
          <div className="perspective-[1500px] relative h-80 cursor-pointer" onClick={() => setFlipped(!flipped)}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + (flipped ? "-a" : "-q")}
                initial={{ rotateY: -90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: 90, opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 rounded-3xl border border-border p-10 text-center shadow-[var(--shadow-elegant)]"
                style={{ background: flipped ? "var(--gradient-aurora)" : "var(--surface)" }}
              >
                <div className="mb-4 text-[10px] uppercase tracking-widest opacity-70">{flipped ? t("fc.answer") : t("fc.question")}</div>
                <div className="flex h-full items-center justify-center text-2xl font-semibold leading-relaxed">
                  {flipped ? current.a : current.q}
                </div>
                <div className="absolute bottom-4 left-0 right-0 text-[10px] opacity-60">{t("fc.tapFlip")}</div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <button onClick={prev} className="rounded-full border border-border bg-surface/60 p-3"><ChevronLeft className="h-4 w-4" /></button>
          <div className="flex gap-2">
            <button className="rounded-full border border-destructive/40 bg-destructive/10 px-4 py-2 text-xs text-destructive">Hard</button>
            <button className="rounded-full border border-warning/40 bg-warning/10 px-4 py-2 text-xs text-warning">Good</button>
            <button className="rounded-full border border-success/40 bg-success/10 px-4 py-2 text-xs text-success">Easy</button>
          </div>
          <button onClick={next} className="rounded-full border border-border bg-surface/60 p-3"><ChevronRight className="h-4 w-4" /></button>
        </div>

        <div className="mt-4 flex justify-center gap-4 text-xs text-muted-foreground">
          <button onClick={shuffle} className="inline-flex items-center gap-1 hover:text-foreground"><Shuffle className="h-3 w-3" /> Shuffle</button>
          <button onClick={() => { setI(0); setFlipped(false); }} className="inline-flex items-center gap-1 hover:text-foreground"><RotateCcw className="h-3 w-3" /> Restart</button>
        </div>
      </div>

      {/* Create card modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-md rounded-3xl border border-border glass-strong p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <div className="text-lg font-bold">{t("fc.createCard")}</div>
              <button onClick={() => setShowForm(false)} className="rounded-full border border-border p-1.5"><X className="h-4 w-4" /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">{t("fc.question")}</label>
                <textarea autoFocus rows={2} value={form.q} onChange={(e) => setForm({ ...form, q: e.target.value })}
                  className="w-full resize-none rounded-xl border border-border bg-surface/60 px-3 py-2 text-sm outline-none focus:border-primary/50" />
              </div>
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">{t("fc.answer")}</label>
                <textarea rows={3} value={form.a} onChange={(e) => setForm({ ...form, a: e.target.value })}
                  className="w-full resize-none rounded-xl border border-border bg-surface/60 px-3 py-2 text-sm outline-none focus:border-primary/50" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => setShowForm(false)} className="rounded-full border border-border bg-surface/60 px-4 py-2 text-xs">{t("c.cancel")}</button>
                <button onClick={addCard} className="rounded-full px-5 py-2 text-xs font-semibold text-white" style={{ background: "var(--gradient-aurora)" }}>{t("c.add")}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Manage deck */}
      {showManage && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={() => setShowManage(false)}>
          <div className="w-full max-w-lg rounded-3xl border border-border glass-strong p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <div className="text-lg font-bold">{t("fc.myDeck")}</div>
              <button onClick={() => setShowManage(false)} className="rounded-full border border-border p-1.5"><X className="h-4 w-4" /></button>
            </div>
            <div className="max-h-[60vh] space-y-2 overflow-y-auto">
              {cards.map((c) => (
                <div key={c.id} className="flex items-start gap-2 rounded-xl border border-border bg-surface/40 p-3">
                  <div className="flex-1">
                    <div className="text-sm font-medium">{c.q}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{c.a}</div>
                  </div>
                  <button onClick={() => removeCard(c.id)} className="rounded-lg p-1.5 text-destructive hover:bg-destructive/10"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              ))}
              {cards.length === 0 && <div className="py-8 text-center text-sm text-muted-foreground">{t("fc.emptyDeck")}</div>}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
