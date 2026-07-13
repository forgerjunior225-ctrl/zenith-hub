import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Coffee, Volume2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/pomodoro")({
  head: () => ({ meta: [{ title: "Pomodoro — StudentHub" }] }),
  component: Pomodoro,
});

type Mode = "focus" | "short" | "long";
const dur: Record<Mode, number> = { focus: 25*60, short: 5*60, long: 15*60 };

function Pomodoro() {
  const [mode, setMode] = useState<Mode>("focus");
  const [left, setLeft] = useState(dur.focus);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(3);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      ref.current = setInterval(() => {
        setLeft((l) => {
          if (l <= 1) {
            setRunning(false);
            toast.success("Session complete!");
            if (mode === "focus") setSessions((s) => s + 1);
            return 0;
          }
          return l - 1;
        });
      }, 1000);
    }
    return () => { if (ref.current) clearInterval(ref.current); };
  }, [running, mode]);

  const switchMode = (m: Mode) => { setMode(m); setLeft(dur[m]); setRunning(false); };
  const mm = String(Math.floor(left/60)).padStart(2,"0");
  const ss = String(left%60).padStart(2,"0");
  const pct = ((dur[mode]-left)/dur[mode])*100;

  return (
    <>
      <PageHeader eyebrow="Focus" title="Pomodoro" description="Deep work, one tomato at a time." />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/40 p-8 lg:col-span-2">
          <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative">
            <div className="mb-6 flex justify-center gap-1 rounded-full border border-border bg-surface p-1">
              {([["focus","Focus"],["short","Short break"],["long","Long break"]] as const).map(([k, l]) => (
                <button key={k} onClick={() => switchMode(k)} className={`rounded-full px-4 py-1.5 text-xs ${mode===k?"bg-primary/20 text-white":"text-muted-foreground"}`}>{l}</button>
              ))}
            </div>

            <div className="mx-auto grid aspect-square w-full max-w-sm place-items-center">
              <svg viewBox="0 0 200 200" className="absolute h-full w-full max-w-sm -rotate-90">
                <defs>
                  <linearGradient id="pom" x1="0" x2="1"><stop offset="0" stopColor="#6366F1"/><stop offset="0.5" stopColor="#EC4899"/><stop offset="1" stopColor="#06B6D4"/></linearGradient>
                </defs>
                <circle cx="100" cy="100" r="90" stroke="rgba(255,255,255,0.06)" strokeWidth="10" fill="none"/>
                <circle cx="100" cy="100" r="90" stroke="url(#pom)" strokeWidth="10" fill="none" strokeLinecap="round"
                  strokeDasharray={`${(pct/100)*565} 565`}
                />
              </svg>
              <div className="text-center">
                <div className="text-7xl font-black tracking-tighter tabular-nums">{mm}:{ss}</div>
                <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{mode === "focus" ? "Time to focus" : "Take a breath"}</div>
              </div>
            </div>

            <div className="mt-8 flex justify-center gap-3">
              <button onClick={() => setRunning((r) => !r)} className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>
                {running ? <Pause className="h-4 w-4 fill-current"/> : <Play className="h-4 w-4 fill-current"/>}
                {running ? "Pause" : "Start"}
              </button>
              <button onClick={() => { setLeft(dur[mode]); setRunning(false); }} className="rounded-full border border-border bg-surface/60 p-3"><RotateCcw className="h-4 w-4"/></button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-surface/40 p-6">
            <div className="text-sm font-semibold">Today's sessions</div>
            <div className="mt-2 text-4xl font-black">{sessions}</div>
            <div className="mt-4 flex gap-1">
              {Array.from({length:8}).map((_,i)=>(
                <div key={i} className={`h-2 flex-1 rounded-full ${i < sessions ? "bg-primary" : "bg-white/5"}`}/>
              ))}
            </div>
            <div className="mt-2 text-xs text-muted-foreground">Goal: 8 focused sessions</div>
          </div>

          <div className="rounded-3xl border border-border bg-surface/40 p-6">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Volume2 className="h-4 w-4"/> Ambient sound</div>
            <div className="grid grid-cols-2 gap-2">
              {["Rain","Café","Forest","Lo-fi"].map((s,i) => (
                <button key={s} className={`rounded-xl border border-border p-3 text-xs ${i===0?"bg-primary/20 text-white":"bg-surface/60 text-muted-foreground"}`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-surface/40 p-6">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Coffee className="h-4 w-4"/> Streak</div>
            <div className="text-3xl font-black">12 days</div>
            <div className="mt-1 text-xs text-muted-foreground">Personal best: 24 days</div>
          </div>
        </div>
      </div>
    </>
  );
}
