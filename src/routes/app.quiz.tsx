import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState } from "react";
import { Timer, CheckCircle2, XCircle, Trophy, Zap } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/quiz")({
  head: () => ({ meta: [{ title: "Quiz Center — StudentHub" }] }),
  component: Quiz,
});

const questions = [
  { q: "Which of these is a prime number?", opts: ["9", "15", "17", "21"], a: 2 },
  { q: "What element has atomic number 6?", opts: ["Oxygen", "Carbon", "Nitrogen", "Boron"], a: 1 },
  { q: "Who wrote 'The Republic'?", opts: ["Aristotle", "Homer", "Plato", "Socrates"], a: 2 },
  { q: "Big-O of merge sort?", opts: ["O(n)", "O(n²)", "O(n log n)", "O(log n)"], a: 2 },
];

const quizzes = [
  { t: "Weekly Math Challenge", diff: "Hard", q: 20, time: "30m", players: 1240, g: "var(--gradient-cool)" },
  { t: "Chemistry Rapid Fire", diff: "Medium", q: 15, time: "10m", players: 890, g: "var(--gradient-warm)" },
  { t: "History Trivia", diff: "Easy", q: 25, time: "20m", players: 2100, g: "var(--gradient-aurora)" },
  { t: "CS Fundamentals", diff: "Hard", q: 30, time: "45m", players: 3400, g: "linear-gradient(135deg,#22C55E,#06B6D4)" },
];

function Quiz() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const pick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === questions[i].a) { setScore(s => s+1); toast.success("Correct!"); }
    else toast.error("Wrong answer");
    setTimeout(() => {
      if (i < questions.length - 1) { setI(i+1); setPicked(null); }
    }, 900);
  };

  const done = i === questions.length - 1 && picked !== null;

  return (
    <>
      <PageHeader eyebrow="Test yourself" title="Quiz Center" description="Timed quizzes, mock exams, and instant leaderboards." />

      <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {quizzes.map((qz) => (
          <div key={qz.t} className="group overflow-hidden rounded-3xl border border-border bg-surface/40 card-hover">
            <div className="h-24" style={{ background: qz.g }}/>
            <div className="p-5">
              <div className="text-sm font-semibold">{qz.t}</div>
              <div className="mt-1 flex flex-wrap gap-2 text-[11px] text-muted-foreground">
                <span className="rounded-full bg-surface px-2 py-0.5">{qz.diff}</span>
                <span>{qz.q}Q</span>
                <span>{qz.time}</span>
              </div>
              <div className="mt-3 text-[10px] text-muted-foreground">{qz.players.toLocaleString()} players</div>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-border bg-surface/40 p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Quick quiz</div>
            <div className="text-2xl font-bold">General knowledge sprint</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-sm"><Trophy className="h-4 w-4 text-warning"/> Score: {score}/{questions.length}</div>
            <div className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs"><Timer className="h-3.5 w-3.5 text-primary"/> 04:23</div>
          </div>
        </div>

        <div className="mb-4 h-1 rounded-full bg-white/5"><div className="h-full rounded-full transition-all" style={{ width: `${((i+1)/questions.length)*100}%`, background: "var(--gradient-aurora)" }}/></div>

        {!done ? (
          <>
            <div className="mb-6 text-xs text-muted-foreground">Question {i+1} of {questions.length}</div>
            <h2 className="text-3xl font-bold tracking-tight">{questions[i].q}</h2>
            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {questions[i].opts.map((o, idx) => {
                const state = picked === null ? "idle" :
                  idx === questions[i].a ? "correct" :
                  idx === picked ? "wrong" : "idle";
                return (
                  <button key={o} onClick={() => pick(idx)}
                    className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                      state === "correct" ? "border-success bg-success/20" :
                      state === "wrong" ? "border-destructive bg-destructive/20" :
                      "border-border bg-surface/60 hover:border-primary/50 hover:bg-primary/5"}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-surface text-xs font-bold">{String.fromCharCode(65+idx)}</span>
                      <span>{o}</span>
                    </span>
                    {state === "correct" && <CheckCircle2 className="h-5 w-5 text-success"/>}
                    {state === "wrong" && <XCircle className="h-5 w-5 text-destructive"/>}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="py-8 text-center">
            <Zap className="mx-auto mb-3 h-12 w-12 text-warning"/>
            <div className="text-4xl font-black">You scored {score}/{questions.length}</div>
            <div className="mt-2 text-muted-foreground">Great work. Ready for the next one?</div>
            <button onClick={() => { setI(0); setPicked(null); setScore(0); }} className="mt-6 rounded-full px-6 py-2.5 text-sm font-medium text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>
              Try again
            </button>
          </div>
        )}
      </div>
    </>
  );
}
