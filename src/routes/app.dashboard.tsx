import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { motion, AnimatePresence } from "motion/react";
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip, BarChart, Bar, RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";
import {
  Flame, Clock, Target, Trophy, TrendingUp, Sun, CloudRain, BookOpen,
  Bot, Sparkles, Plus, ChevronRight, Calendar, Zap, X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useI18n } from "../lib/i18n";
import dashboardHero from "../assets/dashboard-hero.jpg";
import mathImg from "../assets/course-math.jpg";
import sciImg from "../assets/course-science.jpg";
import humImg from "../assets/course-humanities.jpg";

export const Route = createFileRoute("/app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — StudentHub" }, { name: "description", content: "Your daily study command center." }] }),
  component: Dashboard,
});

type Task = { id: string; t: string; c: string; due: string; pri: "high" | "med" | "low"; today: boolean; done?: boolean };
const INITIAL: Task[] = [
  { id: "1", t: "Finish Linear Algebra Ch. 4", c: "Math", due: "10:00", pri: "high", today: true },
  { id: "2", t: "Draft essay: French Revolution", c: "History", due: "13:00", pri: "med", today: true },
  { id: "3", t: "Complete lab report", c: "Chemistry", due: "17:00", pri: "high", today: true },
  { id: "4", t: "Review flashcards — Biology", c: "Biology", due: "19:30", pri: "low", today: false },
  { id: "5", t: "Read next chapter", c: "Literature", due: "tomorrow", pri: "low", today: false },
];

const hoursData = Array.from({ length: 14 }).map((_, i) => ({ d: `D${i + 1}`, h: 2 + Math.sin(i / 2) * 1.5 + Math.random() * 1.5 }));
const subjectMastery = [
  { name: "Math", v: 87 }, { name: "Chem", v: 74 }, { name: "History", v: 92 }, { name: "Bio", v: 66 }, { name: "CS", v: 81 },
];
const focusData = [{ name: "focus", value: 82, fill: "url(#gaurora)" }];

function Dashboard() {
  const { t } = useI18n();
  const [tasks, setTasks] = useState<Task[]>(INITIAL);
  const [todayOnly, setTodayOnly] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<{ t: string; c: string; due: string; pri: "high" | "med" | "low" }>({ t: "", c: "Math", due: "10:00", pri: "med" });

  const visible = tasks.filter((tk) => todayOnly ? tk.today : true);

  const addTask = () => {
    if (!form.t.trim()) return;
    const nt: Task = { id: Date.now().toString(), t: form.t.trim(), c: form.c, due: form.due, pri: form.pri, today: true };
    setTasks((ts) => [nt, ...ts]);
    setForm({ t: "", c: "Math", due: "10:00", pri: "med" });
    setShowForm(false);
    toast.success(t("dash.newTask"));
  };
  const toggle = (id: string) => setTasks((ts) => ts.map((tk) => tk.id === id ? { ...tk, done: !tk.done } : tk));

  return (
    <>
      <PageHeader
        eyebrow="Monday · Week 3"
        title={t("dash.greetingMorning")}
        description={t("dash.subtitle")}
        actions={
          <>
            <button
              onClick={() => { setTodayOnly((v) => !v); toast.success(t("dash.showTodayOnly")); }}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition ${todayOnly ? "border-primary/60 bg-primary/20 text-white" : "border-border glass hover:border-primary/50"}`}
            >
              <Calendar className="h-3.5 w-3.5" /> {t("c.today")}
            </button>
            <button onClick={() => setShowForm(true)} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>
              <Plus className="h-3.5 w-3.5" /> {t("dash.newTask")}
            </button>
          </>
        }
      />

      <div className="relative mb-6 h-40 overflow-hidden rounded-3xl md:h-56">
        <img src={dashboardHero} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
        <div className="relative flex h-full flex-col justify-end p-6">
          <div className="text-xs uppercase tracking-widest text-white/70">Welcome back</div>
          <div className="text-2xl font-black text-white md:text-3xl">Every hour you focus, your future thanks you.</div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Flame, label: t("dash.streak"), value: "12", trend: "+2", accent: "var(--gradient-warm)" },
          { icon: Clock, label: t("dash.focusToday"), value: "4.2h", trend: "+38%", accent: "var(--gradient-cool)" },
          { icon: Target, label: t("dash.weeklyGoal"), value: "82%", trend: "on track", accent: "var(--gradient-aurora)" },
          { icon: Trophy, label: t("dash.rank"), value: "#124", trend: "▲ 8", accent: "linear-gradient(135deg,#22C55E,#06B6D4)" },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            className="relative overflow-hidden rounded-3xl border border-border bg-surface/40 p-5 card-hover">
            <div className="flex items-start justify-between">
              <div className="grid h-10 w-10 place-items-center rounded-2xl" style={{ background: s.accent }}>
                <s.icon className="h-4 w-4 text-white" />
              </div>
              <span className="rounded-full border border-border bg-surface/60 px-2 py-0.5 text-[10px] text-muted-foreground">{s.trend}</span>
            </div>
            <div className="mt-4 text-[11px] uppercase tracking-widest text-muted-foreground">{s.label}</div>
            <div className="mt-1 text-3xl font-black tracking-tighter">{s.value}</div>
            <div className="pointer-events-none absolute -right-8 -bottom-10 h-32 w-32 rounded-full opacity-30 blur-3xl" style={{ background: s.accent }} />
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-border bg-surface/40 p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Study hours</div>
              <div className="text-xs text-muted-foreground">Last 14 days · avg 3.8h/day</div>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hoursData}>
                <defs>
                  <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }} />
                <Area type="monotone" dataKey="h" stroke="#8B5CF6" strokeWidth={2} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-surface/40 p-6">
          <div className="text-sm font-semibold">Focus score</div>
          <div className="text-xs text-muted-foreground">Weekly average</div>
          <div className="mt-2 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="70%" outerRadius="100%" data={focusData} startAngle={90} endAngle={-270}>
                <defs>
                  <linearGradient id="gaurora" x1="0" x2="1">
                    <stop offset="0%" stopColor="#6366F1" /><stop offset="50%" stopColor="#EC4899" /><stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar background={{ fill: "rgba(255,255,255,0.05)" }} dataKey="value" cornerRadius={30} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="-mt-40 text-center">
              <div className="text-4xl font-black">82</div>
              <div className="text-xs text-muted-foreground">Excellent</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-border bg-surface/40 p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm font-semibold">{t("dash.todayTasks")}{todayOnly && ` — ${t("c.today")}`}</div>
            <button onClick={() => setTodayOnly((v) => !v)} className="text-xs text-primary hover:underline">{todayOnly ? t("dash.seeAll") : t("c.today")}</button>
          </div>
          <div className="space-y-2">
            <AnimatePresence initial={false}>
              {visible.map((tk) => (
                <motion.div key={tk.id} layout initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                  className="group flex items-center gap-3 rounded-2xl border border-border bg-surface/50 p-3 hover:border-primary/40">
                  <input type="checkbox" checked={!!tk.done} onChange={() => toggle(tk.id)} className="h-4 w-4 rounded border-border bg-transparent accent-primary" />
                  <div className="min-w-0 flex-1">
                    <div className={`truncate text-sm font-medium ${tk.done ? "line-through opacity-50" : ""}`}>{tk.t}</div>
                    <div className="text-xs text-muted-foreground">{tk.c} · {tk.due}</div>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${tk.pri === "high" ? "bg-destructive/20 text-destructive" : tk.pri === "med" ? "bg-warning/20 text-warning" : "bg-success/20 text-success"}`}>{tk.pri === "high" ? t("dash.high") : tk.pri === "med" ? t("dash.med") : t("dash.low")}</span>
                </motion.div>
              ))}
            </AnimatePresence>
            {visible.length === 0 && <div className="py-6 text-center text-xs text-muted-foreground">—</div>}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-surface/40 p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold">Cambridge, UK</div>
              <Sun className="h-4 w-4 text-warning" />
            </div>
            <div className="mt-4 flex items-end justify-between">
              <div className="text-5xl font-black">18°</div>
              <div className="text-right text-xs text-muted-foreground"><div>Partly cloudy</div><div>H:22° L:14°</div></div>
            </div>
            <div className="mt-4 flex justify-between">
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
                <div key={d} className="text-center">
                  <div className="text-[10px] text-muted-foreground">{d}</div>
                  {i % 2 ? <Sun className="mx-auto my-1 h-4 w-4 text-warning" /> : <CloudRain className="mx-auto my-1 h-4 w-4 text-cyan" />}
                  <div className="text-[10px]">{16 + i}°</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl p-6" style={{ background: "var(--gradient-aurora)" }}>
            <div className="pointer-events-none absolute inset-0 bg-mesh opacity-30" />
            <Sparkles className="h-5 w-5 text-white" />
            <div className="relative mt-3 text-sm text-white/90">Daily motivation</div>
            <div className="relative mt-1 text-lg font-semibold text-white">"The expert in anything was once a beginner."</div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-border bg-surface/40 p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Subject mastery</div>
              <div className="text-xs text-muted-foreground">Where you stand today</div>
            </div>
            <TrendingUp className="h-4 w-4 text-success" />
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectMastery}>
                <defs>
                  <linearGradient id="gbar" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#EC4899" /><stop offset="100%" stopColor="#6366F1" /></linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "#1E293B", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="v" fill="url(#gbar)" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/40 p-6">
          <div className="mb-3 flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl" style={{ background: "var(--gradient-aurora)" }}>
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div>
              <div className="text-sm font-semibold">AI Suggestions</div>
              <div className="text-[10px] text-muted-foreground">Based on your progress</div>
            </div>
          </div>
          <div className="space-y-2">
            {["Review Ch. 3 — Chemistry weakest", "45min Pomodoro before Bio quiz", "Turn today's notes into flashcards"].map((s) => (
              <button key={s} className="flex w-full items-center justify-between rounded-xl border border-border bg-surface/60 px-3 py-2 text-left text-xs hover:border-primary/50">
                <span className="flex items-center gap-2"><Zap className="h-3 w-3 text-primary" /> {s}</span>
                <ChevronRight className="h-3 w-3 text-muted-foreground" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm font-semibold">Continue learning</div>
          <button className="text-xs text-primary hover:underline">All courses</button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { t: "Linear Algebra", tc: "Prof. Chen", p: 68, g: "linear-gradient(135deg,#06B6D4,#6366F1)", img: mathImg },
            { t: "Organic Chemistry", tc: "Dr. Patel", p: 45, g: "linear-gradient(135deg,#EC4899,#F59E0B)", img: sciImg },
            { t: "World History 1900s", tc: "Prof. Nkomo", p: 82, g: "var(--gradient-aurora)", img: humImg },
          ].map((c, i) => (
            <motion.div key={c.t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="group overflow-hidden rounded-3xl border border-border bg-surface/40 card-hover">
              <div className="relative h-32 overflow-hidden">
                <img src={c.img} alt={c.t} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-110" />
                <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.55)), ${c.g}`, mixBlendMode: "multiply", opacity: 0.55 }} />
                <BookOpen className="absolute right-4 top-4 h-6 w-6 text-white/80" />
                <div className="absolute bottom-3 left-4 rounded-full bg-black/50 px-2 py-0.5 text-[10px] text-white backdrop-blur-md">Ch. {i + 4} of 12</div>
              </div>
              <div className="p-5">
                <div className="text-sm font-semibold">{c.t}</div>
                <div className="text-xs text-muted-foreground">{c.tc}</div>
                <div className="mt-3 h-1.5 rounded-full bg-white/5"><div className="h-full rounded-full" style={{ width: `${c.p}%`, background: c.g }} /></div>
                <div className="mt-1.5 text-[11px] text-muted-foreground">{c.p}% complete</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* New task modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={() => setShowForm(false)}>
          <div className="w-full max-w-md rounded-3xl border border-border glass-strong p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <div className="text-lg font-bold">{t("dash.newTask")}</div>
              <button onClick={() => setShowForm(false)} className="rounded-full border border-border p-1.5"><X className="h-4 w-4" /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">{t("dash.taskTitle")}</label>
                <input autoFocus value={form.t} onChange={(e) => setForm({ ...form, t: e.target.value })}
                  className="w-full rounded-xl border border-border bg-surface/60 px-3 py-2 text-sm outline-none focus:border-primary/50" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">{t("dash.subject")}</label>
                  <input value={form.c} onChange={(e) => setForm({ ...form, c: e.target.value })}
                    className="w-full rounded-xl border border-border bg-surface/60 px-3 py-2 text-sm outline-none focus:border-primary/50" />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">{t("dash.dueTime")}</label>
                  <input type="time" value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })}
                    className="w-full rounded-xl border border-border bg-surface/60 px-3 py-2 text-sm outline-none focus:border-primary/50" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs text-muted-foreground">{t("dash.priority")}</label>
                <div className="flex gap-2">
                  {(["low", "med", "high"] as const).map((p) => (
                    <button key={p} onClick={() => setForm({ ...form, pri: p })}
                      className={`flex-1 rounded-xl border px-3 py-2 text-xs transition ${form.pri === p ? "border-primary/60 bg-primary/20 text-white" : "border-border bg-surface/60 text-muted-foreground"}`}>
                      {p === "high" ? t("dash.high") : p === "med" ? t("dash.med") : t("dash.low")}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button onClick={() => setShowForm(false)} className="rounded-full border border-border bg-surface/60 px-4 py-2 text-xs">{t("c.cancel")}</button>
                <button onClick={addTask} className="rounded-full px-5 py-2 text-xs font-semibold text-white" style={{ background: "var(--gradient-aurora)" }}>{t("c.add")}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
