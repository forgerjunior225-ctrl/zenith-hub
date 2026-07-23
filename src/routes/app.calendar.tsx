import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "../lib/i18n";

export const Route = createFileRoute("/app/calendar")({
  head: () => ({ meta: [{ title: "Calendar — StudentHub" }] }),
  component: CalendarPage,
});

type Ev = { t: string; c: string; time: string };

const INITIAL: Record<number, Ev[]> = {
  3: [{ t: "Chem lab", c: "science", time: "10:00" }],
  7: [{ t: "Math exam", c: "math", time: "9:00" }, { t: "Study group", c: "misc", time: "16:00" }],
  12: [{ t: "Essay due", c: "history", time: "23:59" }],
  14: [{ t: "Pomodoro sprint", c: "focus", time: "14:00" }],
  18: [{ t: "AI Tutor session", c: "ai", time: "20:00" }],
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
  const { t } = useI18n();
  const [view, setView] = useState<"month" | "week" | "day">("month");
  const [events, setEvents] = useState<Record<number, Ev[]>>(INITIAL);
  const [openDay, setOpenDay] = useState<number | null>(null);
  const [form, setForm] = useState<{ title: string; time: string; cat: string }>({ title: "", time: "10:00", cat: "misc" });
  const days = Array.from({ length: 35 }).map((_, i) => i - 2);

  const addEvent = () => {
    if (!openDay || !form.title.trim()) return;
    setEvents((e) => ({ ...e, [openDay]: [...(e[openDay] ?? []), { t: form.title.trim(), c: form.cat, time: form.time }] }));
    toast.success(t("cal.eventAdded"));
    setForm({ title: "", time: "10:00", cat: "misc" });
    setOpenDay(null);
  };

  return (
    <>
      <PageHeader
        eyebrow="November 2026"
        title={t("cal.title")}
        description={t("cal.desc")}
        actions={
          <>
            <div className="flex items-center gap-1 rounded-full border border-border bg-surface p-1">
              {(["month", "week", "day"] as const).map((v) => (
                <button key={v} onClick={() => setView(v)} className={`rounded-full px-3 py-1 text-xs capitalize ${view === v ? "bg-primary/20 text-white" : "text-muted-foreground"}`}>
                  {v === "month" ? t("cal.month") : v === "week" ? t("cal.week") : t("cal.day")}
                </button>
              ))}
            </div>
            <button onClick={() => setOpenDay(12)} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>
              <Plus className="h-3.5 w-3.5" /> {t("cal.new")}
            </button>
          </>
        }
      />

      <div className="rounded-3xl border border-border bg-surface/40 p-4 md:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-lg font-semibold">November</div>
          <div className="flex gap-1">
            <button className="rounded-full border border-border p-2"><ChevronLeft className="h-4 w-4" /></button>
            <button className="rounded-full border border-border p-2"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>

        <div className="mb-2 grid grid-cols-7 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d} className="py-2">{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-2">
          {days.map((d, idx) => {
            const valid = d > 0 && d <= 30;
            const ev = valid ? events[d] : undefined;
            const isToday = d === 12;
            return (
              <button
                key={idx}
                disabled={!valid}
                onClick={() => valid && setOpenDay(d)}
                className={`min-h-[110px] rounded-2xl border p-2 text-left transition ${isToday ? "border-primary/50 bg-primary/10" : "border-border bg-surface/40 hover:bg-surface/70 hover:border-primary/30"} ${!valid ? "opacity-40" : ""}`}
              >
                <div className={`mb-1 text-xs ${valid ? isToday ? "font-bold text-primary" : "text-foreground" : "text-muted-foreground/40"}`}>{valid ? d : ""}</div>
                {ev?.map((e, i) => (
                  <div key={i} className={`mb-1 truncate rounded-lg border px-2 py-1 text-[10px] ${cColor[e.c]}`}>
                    {e.time} · {e.t}
                  </div>
                ))}
              </button>
            );
          })}
        </div>
      </div>

      {openDay !== null && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={() => setOpenDay(null)}>
          <div className="w-full max-w-md rounded-3xl border border-border glass-strong p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Nov {openDay}</div>
                <div className="text-xl font-bold">{t("cal.new")}</div>
              </div>
              <button onClick={() => setOpenDay(null)} className="rounded-full border border-border p-1.5"><X className="h-4 w-4" /></button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">{t("cal.eventName")}</label>
                <input autoFocus value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full rounded-xl border border-border bg-surface/60 px-3 py-2 text-sm outline-none focus:border-primary/50" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">{t("c.time")}</label>
                  <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full rounded-xl border border-border bg-surface/60 px-3 py-2 text-sm outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">{t("c.category")}</label>
                  <select value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })}
                    className="w-full rounded-xl border border-border bg-surface/60 px-3 py-2 text-sm outline-none focus:border-primary/50">
                    <option value="math">Math</option>
                    <option value="science">Science</option>
                    <option value="history">History</option>
                    <option value="cs">CS</option>
                    <option value="ai">AI</option>
                    <option value="focus">Focus</option>
                    <option value="misc">Misc</option>
                  </select>
                </div>
              </div>

              {events[openDay]?.length ? (
                <div className="rounded-xl border border-border bg-surface/40 p-3">
                  <div className="mb-1 text-[10px] uppercase text-muted-foreground">Existing</div>
                  {events[openDay].map((e, i) => (
                    <div key={i} className={`mb-1 truncate rounded-lg border px-2 py-1 text-[11px] ${cColor[e.c]}`}>{e.time} · {e.t}</div>
                  ))}
                </div>
              ) : null}

              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => setOpenDay(null)} className="rounded-full border border-border bg-surface/60 px-4 py-2 text-xs">{t("c.cancel")}</button>
                <button onClick={addEvent} className="rounded-full px-5 py-2 text-xs font-semibold text-white" style={{ background: "var(--gradient-aurora)" }}>{t("c.add")}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
