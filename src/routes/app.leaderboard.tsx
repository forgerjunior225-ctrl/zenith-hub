import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { Trophy, Medal, Award, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/app/leaderboard")({
  head: () => ({ meta: [{ title: "Leaderboard — StudentHub" }] }),
  component: Leaderboard,
});

const leaders = [
  { r: 1, n: "Yuki N.", pts: 24890, streak: 87, avatar: "Y", g: "linear-gradient(135deg,#F59E0B,#EF4444)" },
  { r: 2, n: "Chen W.", pts: 22140, streak: 62, avatar: "C", g: "linear-gradient(135deg,#8B5CF6,#EC4899)" },
  { r: 3, n: "Amara O.", pts: 21050, streak: 55, avatar: "A", g: "linear-gradient(135deg,#06B6D4,#6366F1)" },
  { r: 4, n: "Rafael M.", pts: 18400, streak: 41 },
  { r: 5, n: "Lena K.", pts: 17930, streak: 38 },
  { r: 6, n: "Ibrahim S.", pts: 16820, streak: 29 },
  { r: 7, n: "Sofia B.", pts: 15200, streak: 44 },
  { r: 8, n: "Hana P.", pts: 14100, streak: 22 },
];

function Leaderboard() {
  return (
    <>
      <PageHeader eyebrow="This week" title="Leaderboard" description="Climb by studying, quizzing, and helping others. Resets every Monday." />

      {/* Podium */}
      <div className="mb-8 grid gap-4 md:grid-cols-3">
        {[leaders[1], leaders[0], leaders[2]].map((l, i) => {
          const height = i === 1 ? "md:h-80" : i === 0 ? "md:h-64" : "md:h-56";
          const icon = l.r === 1 ? Trophy : l.r === 2 ? Medal : Award;
          const Icon = icon;
          return (
            <div key={l.n} className={`relative flex ${height} flex-col items-center justify-end rounded-3xl border border-border bg-surface/40 p-6 ${i === 1 ? "md:order-2" : i === 0 ? "md:order-1" : "md:order-3"}`}>
              <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-30 blur-2xl" style={{ background: l.g }}/>
              <Icon className={`relative mb-3 h-8 w-8 ${l.r === 1 ? "text-warning" : l.r === 2 ? "text-muted-foreground" : "text-warning/70"}`}/>
              <div className="relative grid h-16 w-16 place-items-center rounded-full text-xl font-black text-white" style={{ background: l.g }}>{l.avatar}</div>
              <div className="relative mt-3 text-sm font-semibold">{l.n}</div>
              <div className="relative text-2xl font-black text-gradient">{l.pts.toLocaleString()}</div>
              <div className="relative text-[10px] uppercase tracking-widest text-muted-foreground">{l.streak}d streak</div>
              <div className="relative mt-3 rounded-full border border-border bg-surface px-3 py-1 text-xs font-bold">#{l.r}</div>
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl border border-border bg-surface/40 p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm font-semibold">Full ranking</div>
          <div className="flex items-center gap-1 rounded-full border border-border bg-surface p-1 text-xs">
            {["Weekly","All-time","Friends"].map((t,i) => (
              <button key={t} className={`rounded-full px-3 py-1 ${i===0?"bg-primary/20 text-white":"text-muted-foreground"}`}>{t}</button>
            ))}
          </div>
        </div>
        <div className="space-y-1">
          {leaders.map((l) => (
            <div key={l.n} className="flex items-center gap-4 rounded-2xl px-4 py-3 hover:bg-surface/60">
              <div className="w-8 text-sm font-mono text-muted-foreground">#{l.r}</div>
              <div className="grid h-9 w-9 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: l.g ?? "var(--gradient-aurora)" }}>{l.avatar}</div>
              <div className="flex-1">
                <div className="text-sm font-medium">{l.n}</div>
                <div className="text-[11px] text-muted-foreground">{l.streak} day streak</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold">{l.pts.toLocaleString()} <span className="text-[10px] text-muted-foreground">XP</span></div>
                <div className="inline-flex items-center gap-1 text-[10px] text-success"><TrendingUp className="h-3 w-3"/> +12%</div>
              </div>
            </div>
          ))}
          <div className="mt-4 rounded-2xl border border-primary/40 bg-primary/10 px-4 py-3">
            <div className="flex items-center gap-4">
              <div className="w-8 text-sm font-mono text-primary">#124</div>
              <div className="grid h-9 w-9 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: "var(--gradient-aurora)" }}>A</div>
              <div className="flex-1">
                <div className="text-sm font-medium">You (Alex Rivera)</div>
                <div className="text-[11px] text-muted-foreground">12 day streak · climbing 🚀</div>
              </div>
              <div className="text-sm font-bold">4,820 XP</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
