import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Timer, CheckCircle2, XCircle, Trophy, Zap, ChevronLeft, Play } from "lucide-react";
import { toast } from "sonner";
import quizHero from "../assets/quiz-hero.jpg";
import mathImg from "../assets/course-math.jpg";
import sciImg from "../assets/course-science.jpg";
import histImg from "../assets/course-humanities.jpg";
import csImg from "../assets/course-cs.jpg";
import langImg from "../assets/course-language.jpg";

export const Route = createFileRoute("/app/quiz")({
  head: () => ({ meta: [{ title: "Quiz Center — StudentHub" }] }),
  component: Quiz,
});

type Q = { q: string; opts: string[]; a: number };
type Program = {
  id: string; t: string; diff: string; time: number; img: string; g: string;
  desc: string; questions: Q[];
};

const PROGRAMS: Program[] = [
  {
    id: "math", t: "Weekly Math Challenge", diff: "Hard", time: 30, img: mathImg,
    g: "linear-gradient(135deg,#06B6D4,#6366F1)",
    desc: "Algebra, calculus and logic puzzles for sharp minds.",
    questions: [
      { q: "Which of these is a prime number?", opts: ["9", "15", "17", "21"], a: 2 },
      { q: "Derivative of sin(x)?", opts: ["cos(x)", "-cos(x)", "-sin(x)", "tan(x)"], a: 0 },
      { q: "Solve: 2x + 6 = 20", opts: ["6", "7", "8", "10"], a: 1 },
      { q: "What is 15% of 200?", opts: ["25", "30", "35", "40"], a: 1 },
      { q: "Sum of interior angles of a triangle?", opts: ["90°", "180°", "270°", "360°"], a: 1 },
    ],
  },
  {
    id: "chem", t: "Chemistry Rapid Fire", diff: "Medium", time: 10, img: sciImg,
    g: "linear-gradient(135deg,#EC4899,#F59E0B)",
    desc: "Elements, reactions, and lab basics — under pressure.",
    questions: [
      { q: "What element has atomic number 6?", opts: ["Oxygen", "Carbon", "Nitrogen", "Boron"], a: 1 },
      { q: "Chemical symbol for Gold?", opts: ["Go", "Gd", "Au", "Ag"], a: 2 },
      { q: "pH of pure water?", opts: ["5", "7", "9", "14"], a: 1 },
      { q: "Which gas do plants absorb?", opts: ["Oxygen", "Nitrogen", "CO₂", "Hydrogen"], a: 2 },
      { q: "H2O is called?", opts: ["Salt", "Water", "Acid", "Base"], a: 1 },
    ],
  },
  {
    id: "hist", t: "History Trivia", diff: "Easy", time: 20, img: histImg,
    g: "var(--gradient-aurora)",
    desc: "Journey through centuries of civilization.",
    questions: [
      { q: "Who wrote 'The Republic'?", opts: ["Aristotle", "Homer", "Plato", "Socrates"], a: 2 },
      { q: "Year the Berlin Wall fell?", opts: ["1987", "1989", "1991", "1993"], a: 1 },
      { q: "First president of the USA?", opts: ["Jefferson", "Adams", "Washington", "Lincoln"], a: 2 },
      { q: "Great Wall is in?", opts: ["Japan", "China", "Korea", "Mongolia"], a: 1 },
      { q: "WWII ended in?", opts: ["1943", "1944", "1945", "1946"], a: 2 },
    ],
  },
  {
    id: "cs", t: "CS Fundamentals", diff: "Hard", time: 45, img: csImg,
    g: "linear-gradient(135deg,#22C55E,#06B6D4)",
    desc: "Data structures, algorithms, and computing basics.",
    questions: [
      { q: "Big-O of merge sort?", opts: ["O(n)", "O(n²)", "O(n log n)", "O(log n)"], a: 2 },
      { q: "Which is not a programming language?", opts: ["Python", "HTML", "Java", "Rust"], a: 1 },
      { q: "HTTP status for Not Found?", opts: ["200", "301", "404", "500"], a: 2 },
      { q: "Binary of decimal 5?", opts: ["100", "101", "110", "111"], a: 1 },
      { q: "RAM stands for?", opts: ["Read Access Memory", "Random Access Memory", "Rapid Access Mode", "Runtime Alloc Memory"], a: 1 },
    ],
  },
  {
    id: "lang", t: "Language Master", diff: "Medium", time: 15, img: langImg,
    g: "linear-gradient(135deg,#F59E0B,#EC4899)",
    desc: "Vocabulary and grammar across languages.",
    questions: [
      { q: "'Bonjour' means?", opts: ["Goodbye", "Hello", "Thanks", "Please"], a: 1 },
      { q: "Plural of 'goose'?", opts: ["gooses", "geeses", "geese", "goosen"], a: 2 },
      { q: "Spanish word for 'water'?", opts: ["agua", "vino", "leche", "fuego"], a: 0 },
      { q: "Uzbek: 'Rahmat' means?", opts: ["Sorry", "Hello", "Thank you", "Goodbye"], a: 2 },
      { q: "Antonym of 'begin'?", opts: ["start", "commence", "end", "open"], a: 2 },
    ],
  },
];

function Quiz() {
  const [active, setActive] = useState<Program | null>(null);
  return (
    <>
      <PageHeader eyebrow="Test yourself" title="Quiz Center" description="Timed quizzes, mock exams, and instant leaderboards." />

      <div className="relative mb-8 h-48 overflow-hidden rounded-3xl md:h-64">
        <img src={quizHero} alt="Quiz" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
        <div className="relative flex h-full flex-col justify-end p-6 md:p-8">
          <div className="text-xs uppercase tracking-widest text-white/70">Season 4</div>
          <div className="text-2xl font-black text-white md:text-4xl">Compete. Learn. Climb the ranks.</div>
        </div>
      </div>

      {!active ? (
        <>
          <div className="mb-4 text-sm font-semibold">Quiz programs</div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((p) => (
              <motion.button
                whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }}
                key={p.id} onClick={() => setActive(p)}
                className="group overflow-hidden rounded-3xl border border-border bg-surface/40 text-left card-hover"
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={p.img} alt={p.t} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-110" />
                  <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.7)), ${p.g}`, mixBlendMode: "multiply" }} />
                  <div className="absolute left-3 top-3 rounded-full bg-black/50 px-2 py-1 text-[10px] text-white backdrop-blur-md">{p.diff}</div>
                  <div className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/20 opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                    <Play className="h-4 w-4 fill-white text-white" />
                  </div>
                </div>
                <div className="p-5">
                  <div className="text-base font-semibold">{p.t}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{p.desc}</div>
                  <div className="mt-3 flex items-center gap-3 text-[11px] text-muted-foreground">
                    <span>{p.questions.length} questions</span>
                    <span>·</span>
                    <span>{p.time}m</span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </>
      ) : (
        <QuizPlayer program={active} onExit={() => setActive(null)} />
      )}
    </>
  );
}

function QuizPlayer({ program, onExit }: { program: Program; onExit: () => void }) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [seconds, setSeconds] = useState(program.time * 60);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const pick = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === program.questions[i].a) { setScore((s) => s + 1); toast.success("Correct!"); }
    else toast.error("Wrong answer");
    setTimeout(() => {
      if (i < program.questions.length - 1) { setI(i + 1); setPicked(null); }
    }, 900);
  };

  const done = i === program.questions.length - 1 && picked !== null;
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <div className="rounded-3xl border border-border bg-surface/40 p-8">
      <button onClick={onExit} className="mb-6 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
        <ChevronLeft className="h-3.5 w-3.5" /> Back to programs
      </button>

      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">{program.diff}</div>
          <div className="text-2xl font-bold">{program.t}</div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-sm"><Trophy className="h-4 w-4 text-warning"/> Score: {score}/{program.questions.length}</div>
          <div className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs"><Timer className="h-3.5 w-3.5 text-primary"/> {mm}:{ss}</div>
        </div>
      </div>

      <div className="mb-4 h-1 rounded-full bg-white/5">
        <div className="h-full rounded-full transition-all" style={{ width: `${((i+1)/program.questions.length)*100}%`, background: program.g }}/>
      </div>

      {!done ? (
        <>
          <div className="mb-6 text-xs text-muted-foreground">Question {i+1} of {program.questions.length}</div>
          <h2 className="text-3xl font-bold tracking-tight">{program.questions[i].q}</h2>
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {program.questions[i].opts.map((o, idx) => {
              const state = picked === null ? "idle" :
                idx === program.questions[i].a ? "correct" :
                idx === picked ? "wrong" : "idle";
              return (
                <motion.button whileTap={{ scale: 0.98 }} key={o} onClick={() => pick(idx)}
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
                </motion.button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="py-8 text-center">
          <Zap className="mx-auto mb-3 h-12 w-12 text-warning"/>
          <div className="text-4xl font-black">You scored {score}/{program.questions.length}</div>
          <div className="mt-2 text-muted-foreground">Great work. Ready for the next one?</div>
          <div className="mt-6 flex justify-center gap-3">
            <button onClick={() => { setI(0); setPicked(null); setScore(0); setSeconds(program.time * 60); }}
              className="rounded-full px-6 py-2.5 text-sm font-medium text-white shadow-[var(--shadow-glow)]" style={{ background: program.g }}>
              Try again
            </button>
            <button onClick={onExit} className="rounded-full border border-border bg-surface/60 px-6 py-2.5 text-sm">Pick another</button>
          </div>
        </div>
      )}
    </div>
  );
}
