import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { Heart, MessageCircle, Share2, TrendingUp, Users, Hash } from "lucide-react";

export const Route = createFileRoute("/app/community")({
  head: () => ({ meta: [{ title: "Community — StudentHub" }] }),
  component: Community,
});

const posts = [
  { u: "Maya L.", av: "M", g: "linear-gradient(135deg,#EC4899,#F59E0B)", when: "12m", t: "Just finished 3 hours of deep work with the Pomodoro. Anyone else find the 25/5 split magical for math? 🧮", likes: 128, comments: 24, tag: "focus" },
  { u: "Kenji T.", av: "K", g: "var(--gradient-cool)", when: "1h", t: "PSA: The AI tutor's essay feedback is genuinely better than my TA. Got detailed structural notes on my history draft in seconds.", likes: 342, comments: 67, tag: "ai-tutor" },
  { u: "Priya S.", av: "P", g: "var(--gradient-aurora)", when: "3h", t: "Started a study group for organic chemistry — 4 spots left. We meet Sundays 7pm GMT. DM if interested. Serious learners only 💊", likes: 89, comments: 31, tag: "study-groups" },
  { u: "Marcus V.", av: "M", g: "linear-gradient(135deg,#22C55E,#06B6D4)", when: "5h", t: "Hit day 50 of my flashcard streak today. French verb conjugations are finally sticking. Spaced repetition is undefeated.", likes: 512, comments: 88, tag: "wins" },
];

function Community() {
  return (
    <>
      <PageHeader eyebrow="Together" title="Community" description="Talk shop with 2.4M ambitious students." />

      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-surface/40 p-5">
            <div className="flex gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: "var(--gradient-aurora)" }}>A</div>
              <input placeholder="Share a win, ask a question..." className="flex-1 rounded-2xl border border-border bg-surface/60 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground"/>
              <button className="rounded-2xl px-4 py-2 text-sm font-medium text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>Post</button>
            </div>
          </div>

          {posts.map((p) => (
            <div key={p.u+p.when} className="rounded-3xl border border-border bg-surface/40 p-6 card-hover">
              <div className="mb-3 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: p.g }}>{p.av}</div>
                <div>
                  <div className="text-sm font-semibold">{p.u}</div>
                  <div className="text-xs text-muted-foreground">{p.when} ago · <span className="text-primary">#{p.tag}</span></div>
                </div>
              </div>
              <p className="text-sm leading-relaxed">{p.t}</p>
              <div className="mt-4 flex items-center gap-5 text-xs text-muted-foreground">
                <button className="inline-flex items-center gap-1.5 hover:text-pink"><Heart className="h-3.5 w-3.5"/> {p.likes}</button>
                <button className="inline-flex items-center gap-1.5 hover:text-primary"><MessageCircle className="h-3.5 w-3.5"/> {p.comments}</button>
                <button className="inline-flex items-center gap-1.5 hover:text-foreground"><Share2 className="h-3.5 w-3.5"/> Share</button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-surface/40 p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><TrendingUp className="h-4 w-4 text-primary"/> Trending</div>
            <div className="space-y-3">
              {["#focus","#ai-tutor","#study-groups","#wins","#exam-prep","#pomodoro"].map((t) => (
                <button key={t} className="flex w-full items-center justify-between text-xs hover:text-primary">
                  <span className="inline-flex items-center gap-1.5"><Hash className="h-3 w-3"/> {t.slice(1)}</span>
                  <span className="text-muted-foreground">{Math.floor(Math.random()*2000)+200}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-surface/40 p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Users className="h-4 w-4 text-primary"/> Study groups</div>
            <div className="space-y-2">
              {["Pre-med Warriors","MATH-140 Study Hall","CS Grinders","Language Exchange"].map((g) => (
                <div key={g} className="rounded-xl border border-border bg-surface/60 p-3">
                  <div className="text-xs font-medium">{g}</div>
                  <div className="text-[10px] text-muted-foreground">{Math.floor(Math.random()*500)+50} members · active now</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
