import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Coffee, Volume2, Upload, Music } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "../lib/i18n";
import { playAmbient, stopAmbient, setVolume, playCustomFile, type AmbientKind } from "../lib/ambient";

export const Route = createFileRoute("/app/pomodoro")({
  head: () => ({ meta: [{ title: "Pomodoro — StudentHub" }] }),
  component: Pomodoro,
});

type Mode = "focus" | "short" | "long";

function Pomodoro() {
  const { t } = useI18n();
  const [durs, setDurs] = useState<Record<Mode, number>>({ focus: 25 * 60, short: 5 * 60, long: 15 * 60 });
  const [mode, setMode] = useState<Mode>("focus");
  const [left, setLeft] = useState(durs.focus);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(3);
  const [customMin, setCustomMin] = useState("");
  const [sound, setSound] = useState<AmbientKind>(null);
  const [vol, setVol] = useState(0.35);
  const [customName, setCustomName] = useState<string | null>(null);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      if (sound) playAmbient(sound, vol);
      ref.current = setInterval(() => {
        setLeft((l) => {
          if (l <= 1) {
            setRunning(false);
            stopAmbient();
            toast.success(t("pom.sessionDone"));
            if (mode === "focus") setSessions((s) => s + 1);
            return 0;
          }
          return l - 1;
        });
      }, 1000);
    } else {
      stopAmbient();
    }
    return () => { if (ref.current) clearInterval(ref.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, mode]);

  useEffect(() => { setVolume(vol); }, [vol]);
  useEffect(() => () => stopAmbient(), []);

  const switchMode = (m: Mode) => { setMode(m); setLeft(durs[m]); setRunning(false); };
  const applyCustom = () => {
    const n = parseInt(customMin, 10);
    if (!n || n < 1 || n > 240) { toast.error("1–240"); return; }
    setDurs((d) => ({ ...d, [mode]: n * 60 }));
    setLeft(n * 60);
    setRunning(false);
    toast.success(`${n} min`);
  };
  const pickSound = (s: AmbientKind) => {
    setSound(s);
    if (running && s) playAmbient(s, vol);
    if (!s) stopAmbient();
  };
  const onFile = (f: File | null) => {
    if (!f) return;
    setCustomName(f.name);
    setSound("custom");
    playCustomFile(f, vol);
    if (!running) toast.success(f.name);
  };

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const pct = ((durs[mode] - left) / durs[mode]) * 100;

  const soundBtns: { k: AmbientKind; label: string }[] = [
    { k: "rain", label: t("pom.rain") },
    { k: "cafe", label: t("pom.cafe") },
    { k: "forest", label: t("pom.forest") },
    { k: "lofi", label: t("pom.lofi") },
  ];

  return (
    <>
      <PageHeader eyebrow={t("sec.focus")} title={t("pom.title")} description={t("pom.desc")} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/40 p-8 lg:col-span-2">
          <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative">
            <div className="mb-6 flex justify-center gap-1 rounded-full border border-border bg-surface p-1">
              {(["focus", "short", "long"] as Mode[]).map((k) => (
                <button key={k} onClick={() => switchMode(k)} className={`rounded-full px-4 py-1.5 text-xs ${mode === k ? "bg-primary/20 text-white" : "text-muted-foreground"}`}>
                  {k === "focus" ? t("pom.focus") : k === "short" ? t("pom.short") : t("pom.long")}
                </button>
              ))}
            </div>

            <div className="mx-auto grid aspect-square w-full max-w-sm place-items-center">
              <svg viewBox="0 0 200 200" className="absolute h-full w-full max-w-sm -rotate-90">
                <defs>
                  <linearGradient id="pom" x1="0" x2="1"><stop offset="0" stopColor="#6366F1" /><stop offset="0.5" stopColor="#EC4899" /><stop offset="1" stopColor="#06B6D4" /></linearGradient>
                </defs>
                <circle cx="100" cy="100" r="90" stroke="rgba(255,255,255,0.06)" strokeWidth="10" fill="none" />
                <circle cx="100" cy="100" r="90" stroke="url(#pom)" strokeWidth="10" fill="none" strokeLinecap="round"
                  strokeDasharray={`${(pct / 100) * 565} 565`}
                />
              </svg>
              <div className="text-center">
                <div className="text-7xl font-black tracking-tighter tabular-nums">{mm}:{ss}</div>
                <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{mode === "focus" ? t("pom.timeToFocus") : t("pom.takeBreath")}</div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button onClick={() => setRunning((r) => !r)} className="inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>
                {running ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
                {running ? t("c.pause") : t("c.start")}
              </button>
              <button onClick={() => { setLeft(durs[mode]); setRunning(false); }} className="rounded-full border border-border bg-surface/60 p-3"><RotateCcw className="h-4 w-4" /></button>
            </div>

            {/* Custom time */}
            <div className="mx-auto mt-6 flex max-w-sm items-center gap-2">
              <label className="whitespace-nowrap text-xs text-muted-foreground">{t("pom.customMin")}:</label>
              <input
                type="number" min={1} max={240}
                value={customMin} onChange={(e) => setCustomMin(e.target.value)}
                placeholder="25"
                className="flex-1 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-sm outline-none focus:border-primary/50"
              />
              <button onClick={applyCustom} className="rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs text-primary hover:bg-primary/20">{t("pom.apply")}</button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-surface/40 p-6">
            <div className="text-sm font-semibold">{t("pom.todaySessions")}</div>
            <div className="mt-2 text-4xl font-black">{sessions}</div>
            <div className="mt-4 flex gap-1">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={`h-2 flex-1 rounded-full ${i < sessions ? "bg-primary" : "bg-white/5"}`} />
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-surface/40 p-6">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Volume2 className="h-4 w-4" /> {t("pom.sounds")}</div>
            <div className="grid grid-cols-2 gap-2">
              {soundBtns.map((s) => (
                <button key={s.k} onClick={() => pickSound(s.k)}
                  className={`rounded-xl border p-3 text-xs transition ${sound === s.k ? "border-primary/60 bg-primary/20 text-white" : "border-border bg-surface/60 text-muted-foreground hover:border-primary/30"}`}>
                  {s.label}
                </button>
              ))}
            </div>
            <button onClick={() => pickSound(null)} className={`mt-2 w-full rounded-xl border p-2 text-xs ${sound === null ? "border-primary/60 bg-primary/20 text-white" : "border-border bg-surface/60 text-muted-foreground"}`}>
              {t("pom.off")}
            </button>

            <label className="mt-3 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border bg-surface/40 p-3 text-xs hover:border-primary/40">
              <Upload className="h-3.5 w-3.5 text-primary" />
              <span className="flex-1 truncate">{customName ?? t("pom.upload")}</span>
              <input type="file" accept="audio/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
            </label>

            <div className="mt-3">
              <input type="range" min={0} max={1} step={0.01} value={vol} onChange={(e) => setVol(parseFloat(e.target.value))} className="w-full accent-primary" />
            </div>
            <div className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground"><Music className="h-3 w-3" /> {t("pom.playsOnStart")}</div>
          </div>

          <div className="rounded-3xl border border-border bg-surface/40 p-6">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Coffee className="h-4 w-4" /> {t("pom.streak")}</div>
            <div className="text-3xl font-black">12</div>
          </div>
        </div>
      </div>
    </>
  );
}
