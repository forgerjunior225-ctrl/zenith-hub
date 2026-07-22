import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { Award, Flame, Star, Zap, MapPin, Link as LinkIcon, Calendar } from "lucide-react";
import cover from "../assets/profile-cover.jpg";
import avatar from "../assets/profile-avatar.jpg";

export const Route = createFileRoute("/app/profile")({
  head: () => ({ meta: [{ title: "Profile — StudentHub" }] }),
  component: Profile,
});

const badges = [
  { n: "First 100 hours", i: Flame, g: "var(--gradient-warm)" },
  { n: "Quiz master", i: Star, g: "var(--gradient-cool)" },
  { n: "50-day streak", i: Zap, g: "var(--gradient-aurora)" },
  { n: "Top 5% math", i: Award, g: "linear-gradient(135deg,#22C55E,#06B6D4)" },
];

function Profile() {
  return (
    <>
      <PageHeader eyebrow="Your journey" title="Profile" />

      <div className="relative mb-8 h-48 overflow-hidden rounded-3xl md:h-56">
        <img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent"/>
      </div>

      <div className="-mt-20 mb-8 px-6">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 sm:flex sm:flex-wrap sm:justify-between">
          <div className="flex min-w-0 items-end gap-4">
            <img src={avatar} alt="Alex" className="h-32 w-32 shrink-0 rounded-3xl border-4 border-background object-cover shadow-[var(--shadow-elegant)]" />
            <div className="min-w-0 pb-2">
              <h1 className="truncate text-3xl font-black tracking-tighter">Alex Rivera</h1>
              <div className="mt-1 text-sm text-muted-foreground">@alex.rivera · Pre-med, Stanford '27</div>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3"/> San Francisco</span>
                <span className="inline-flex items-center gap-1"><LinkIcon className="h-3 w-3"/> alex.dev</span>
                <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3"/> Joined Jan 2026</span>
              </div>
            </div>
          </div>
          <button className="shrink-0 rounded-full border border-border bg-surface/60 px-4 py-2 text-sm">Edit profile</button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[["Study hours","428"],["Courses","12"],["Rank","#124"],["Streak","12d"]].map(([l,v]) => (
          <div key={l} className="rounded-3xl border border-border bg-surface/40 p-5">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{l}</div>
            <div className="mt-1 text-3xl font-black">{v}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-3xl border border-border bg-surface/40 p-6 lg:col-span-2">
          <div className="mb-4 text-sm font-semibold">Badges & achievements</div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {badges.map((b) => (
              <div key={b.n} className="group rounded-2xl border border-border bg-surface/60 p-4 text-center card-hover">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl" style={{ background: b.g }}>
                  <b.i className="h-6 w-6 text-white"/>
                </div>
                <div className="mt-3 text-xs font-medium">{b.n}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-surface/40 p-6">
          <div className="mb-4 text-sm font-semibold">Skills</div>
          <div className="space-y-3">
            {[["Calculus",92],["Chemistry",78],["Writing",85],["French",67]].map(([n,v]) => (
              <div key={String(n)}>
                <div className="mb-1 flex justify-between text-xs"><span>{n}</span><span className="text-muted-foreground">{v}%</span></div>
                <div className="h-1.5 rounded-full bg-white/5"><div className="h-full rounded-full" style={{ width: `${v}%`, background: "var(--gradient-aurora)" }}/></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-border bg-surface/40 p-6">
        <div className="mb-4 text-sm font-semibold">Timeline</div>
        <div className="space-y-4">
          {[
            "Completed Linear Algebra Ch. 3 · 2h ago",
            "Earned '50-day streak' badge · yesterday",
            "Aced Chemistry quiz — 100% · 2d ago",
            "Joined 'Pre-med Warriors' study group · 5d ago",
            "Reached #124 on weekly leaderboard · 1w ago",
          ].map((e,i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ background: "var(--gradient-aurora)" }}/>
              <div className="text-sm text-foreground/90">{e}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
