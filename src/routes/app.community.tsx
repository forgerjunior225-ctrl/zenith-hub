import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, MessageCircle, Share2, TrendingUp, Users, Hash, Image as ImageIcon, Smile } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "../lib/i18n";

export const Route = createFileRoute("/app/community")({
  head: () => ({ meta: [{ title: "Community — StudentHub" }] }),
  component: Community,
});

type Post = { id: string; u: string; av: string; g: string; when: string; t: string; likes: number; comments: number; tag: string; liked?: boolean };

const INITIAL: Post[] = [
  { id: "1", u: "Maya L.", av: "M", g: "linear-gradient(135deg,#EC4899,#F59E0B)", when: "12m", t: "Just finished 3 hours of deep work with the Pomodoro. Anyone else find the 25/5 split magical for math? 🧮", likes: 128, comments: 24, tag: "focus" },
  { id: "2", u: "Kenji T.", av: "K", g: "var(--gradient-cool)", when: "1h", t: "PSA: The AI tutor's essay feedback is genuinely better than my TA. Detailed structural notes in seconds.", likes: 342, comments: 67, tag: "ai-tutor" },
  { id: "3", u: "Priya S.", av: "P", g: "var(--gradient-aurora)", when: "3h", t: "Started a study group for organic chemistry — 4 spots left. Sundays 7pm GMT.", likes: 89, comments: 31, tag: "study-groups" },
  { id: "4", u: "Marcus V.", av: "M", g: "linear-gradient(135deg,#22C55E,#06B6D4)", when: "5h", t: "Hit day 50 of my flashcard streak today. French verb conjugations are finally sticking.", likes: 512, comments: 88, tag: "wins" },
];

function Community() {
  const { t } = useI18n();
  const [posts, setPosts] = useState<Post[]>(INITIAL);
  const [text, setText] = useState("");

  const post = () => {
    const v = text.trim();
    if (!v) return;
    const p: Post = {
      id: Date.now().toString(), u: "Alex R.", av: "A", g: "var(--gradient-aurora)",
      when: t("com.justNow"), t: v, likes: 0, comments: 0, tag: "wins",
    };
    setPosts((ps) => [p, ...ps]);
    setText("");
    toast.success(t("com.posted"));
  };

  const like = (id: string) =>
    setPosts((ps) => ps.map((p) => p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p));

  return (
    <>
      <PageHeader eyebrow="Together" title={t("com.title")} description={t("com.desc")} />

      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-surface/40 p-5">
            <div className="flex gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: "var(--gradient-aurora)" }}>A</div>
              <div className="flex-1">
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => { if ((e.metaKey || e.ctrlKey) && e.key === "Enter") post(); }}
                  placeholder={t("com.share")}
                  rows={2}
                  className="w-full resize-none rounded-2xl border border-border bg-surface/60 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50"
                />
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex gap-1 text-muted-foreground">
                    <button className="rounded-lg p-1.5 hover:bg-surface hover:text-foreground"><ImageIcon className="h-4 w-4" /></button>
                    <button className="rounded-lg p-1.5 hover:bg-surface hover:text-foreground"><Smile className="h-4 w-4" /></button>
                    <button className="rounded-lg p-1.5 hover:bg-surface hover:text-foreground"><Hash className="h-4 w-4" /></button>
                  </div>
                  <button
                    onClick={post}
                    disabled={!text.trim()}
                    className="rounded-2xl px-5 py-2 text-sm font-medium text-white shadow-[var(--shadow-glow)] transition disabled:opacity-40"
                    style={{ background: "var(--gradient-aurora)" }}
                  >
                    {t("com.post")}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {posts.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: -18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                className="rounded-3xl border border-border bg-surface/40 p-6 card-hover"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: p.g }}>{p.av}</div>
                  <div>
                    <div className="text-sm font-semibold">{p.u}</div>
                    <div className="text-xs text-muted-foreground">{p.when} · <span className="text-primary">#{p.tag}</span></div>
                  </div>
                </div>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{p.t}</p>
                <div className="mt-4 flex items-center gap-5 text-xs text-muted-foreground">
                  <button onClick={() => like(p.id)} className={`inline-flex items-center gap-1.5 transition ${p.liked ? "text-pink" : "hover:text-pink"}`}>
                    <Heart className={`h-3.5 w-3.5 ${p.liked ? "fill-current" : ""}`} /> {p.likes}
                  </button>
                  <button className="inline-flex items-center gap-1.5 hover:text-primary"><MessageCircle className="h-3.5 w-3.5" /> {p.comments}</button>
                  <button className="inline-flex items-center gap-1.5 hover:text-foreground"><Share2 className="h-3.5 w-3.5" /> Share</button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-surface/40 p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><TrendingUp className="h-4 w-4 text-primary" /> {t("com.trending")}</div>
            <div className="space-y-3">
              {["#focus", "#ai-tutor", "#study-groups", "#wins", "#exam-prep", "#pomodoro"].map((tag) => (
                <button key={tag} className="flex w-full items-center justify-between text-xs hover:text-primary">
                  <span className="inline-flex items-center gap-1.5"><Hash className="h-3 w-3" /> {tag.slice(1)}</span>
                  <span className="text-muted-foreground">{Math.floor(Math.random() * 2000) + 200}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-surface/40 p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Users className="h-4 w-4 text-primary" /> {t("com.studyGroups")}</div>
            <div className="space-y-2">
              {["Pre-med Warriors", "MATH-140 Study Hall", "CS Grinders", "Language Exchange"].map((g) => (
                <div key={g} className="rounded-xl border border-border bg-surface/60 p-3">
                  <div className="text-xs font-medium">{g}</div>
                  <div className="text-[10px] text-muted-foreground">{Math.floor(Math.random() * 500) + 50} members</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
