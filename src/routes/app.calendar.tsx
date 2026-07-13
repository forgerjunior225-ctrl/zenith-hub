import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

export const Route = createFileRoute("/app/calendar")({
  head: () => ({ meta: [{ title: "Calendar — StudentHub" }] }),
  component: CalendarPage,
});

const events: Record<number, { t: string; c: string; time: string }[]> = {
  3: [{ t: "Chem lab", c: "science", time: "10:00" }],
  7: [{ t: "Math exam", c: "math", time: "9:00" }, { t: "Study group", c: "misc", time: "16:00" }],
  12: [{ t: "Essay due", c: "history", time: "23:59" }],
  14: [{ t: "Pomodoro sprint", c: "focus", time: "14:00" }],
  18: [{ t: "AI Tutor session", c: "ai", time: "20:00" }],
  22: [{ t: "Final project", c: "cs", time: "12:00" }],
  25: [{ t: "Book club", c: "misc", time: "18:00" }],
  28: [{ t: "History quiz", c: "history", time: "10:30" }],
};

const cColor: Record<string, string> = {
  science: "bg-cyan/20 text-cyan border-cyan/40",
  math: "bg-primary/20 text-primary border-primary/40",
  history: "bg-pink/20 text-pink border-pink/40",
  cs: "bg-success/20 text-success border-success/40",
  ai: "bg-warning/20 text-warning border-warning/40",
  focus: "bg-white/10 text-white border-white/20",
  misc: "bg-muted text-muted-foreground border-border",
};

function CalendarPage() {
  const [view, setView] = useState<"month"|"week"|"day">("month");
  const days = Array.from({ length: 35 }).map((_, i) => i - 2); // fake grid

  return (
    <>
      <PageHeader
        eyebrow="November 2026"
        title="Your calendar"
        description="Every deadline, class, and personal ritual — in one place."
        actions={
          <>
            <div className="flex items-center gap-1 rounded-full border border-border bg-surface p-1">
              {(["month","week","day"] as const).map((v) => (
                <button key={v} onClick={() => setView(v)} className={`rounded-full px-3 py-1 text-xs capitalize ${view===v?"bg-primary/20 text-white":"text-muted-foreground"}`}>{v}</button>
              ))}
            </div>
            <button className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>
              <Plus className="h-3.5 w-3.5" /> New event
            </button>
          </>
        }
      />

      <div className="rounded-3xl border border-border bg-surface/40 p-4 md:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-lg font-semibold">November</div>
          <div className="flex gap-1">
            <button className="rounded-full border border-border p-2"><ChevronLeft className="h-4 w-4"/></button>
            <button className="rounded-full border border-border p-2"><ChevronRight className="h-4 w-4"/></button>
          </div>
        </div>

        <div className="mb-2 grid grid-cols-7 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
          {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => <div key={d} className="py-2">{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {days.map((d) => {
            const valid = d > 0 && d <= 30;
            const ev = valid ? events[d] : undefined;
            const isToday = d === 12;
            return (
              <div key={d} className={`min-h-[110px] rounded-2xl border p-2 transition ${isToday ? "border-primary/50 bg-primary/10" : "border-border bg-surface/40 hover:bg-surface/70"}`}>
                <div className={`mb-1 text-xs ${valid ? isToday ? "font-bold text-primary" : "text-foreground" : "text-muted-foreground/40"}`}>{valid ? d : ""}</div>
                {ev?.map((e, i) => (
                  <div key={i} className={`mb-1 truncate rounded-lg border px-2 py-1 text-[10px] ${cColor[e.c]}`}>
                    {e.time} · {e.t}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
