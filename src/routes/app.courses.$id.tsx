import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Play, Clock, Star, Users, CheckCircle2, Circle, Download, Award, ArrowLeft, X } from "lucide-react";

export const Route = createFileRoute("/app/courses/$id")({
  head: () => ({ meta: [{ title: "Course — StudentHub" }] }),
  component: CourseDetail,
});

type Chapter = { t: string; d: string; done: boolean; active?: boolean; video: string; poster?: string };

const SAMPLE_VIDEOS = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
];

function CourseDetail() {
  const { id } = Route.useParams();
  const [playing, setPlaying] = useState<Chapter | null>(null);

  const chapters: Chapter[] = [
    { t: "Introduction & syllabus", d: "12 min", done: true, video: SAMPLE_VIDEOS[0] },
    { t: "Vectors in R²", d: "24 min", done: true, video: SAMPLE_VIDEOS[1] },
    { t: "Matrices and operations", d: "38 min", done: true, video: SAMPLE_VIDEOS[2] },
    { t: "Determinants deep dive", d: "42 min", done: false, active: true, video: SAMPLE_VIDEOS[3] },
    { t: "Eigenvalues & eigenvectors", d: "51 min", done: false, video: SAMPLE_VIDEOS[4] },
    { t: "Vector spaces", d: "44 min", done: false, video: SAMPLE_VIDEOS[5] },
    { t: "Linear transformations", d: "36 min", done: false, video: SAMPLE_VIDEOS[6] },
    { t: "Final project", d: "1h 20m", done: false, video: SAMPLE_VIDEOS[7] },
  ];
  const activeChapter = chapters.find((c) => c.active) ?? chapters[0];

  return (
    <>
      <Link to="/app/courses" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-3.5 w-3.5" /> All courses</Link>

      <div className="relative mb-8 overflow-hidden rounded-3xl border border-border p-8 md:p-12" style={{ background: "linear-gradient(135deg,#06B6D4,#6366F1)" }}>
        <div className="pointer-events-none absolute inset-0 bg-mesh opacity-30" />
        <div className="relative max-w-2xl">
          <div className="mb-3 inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] uppercase tracking-widest text-white backdrop-blur-xl">Course · {id === "1" ? "Math" : "Featured"}</div>
          <h1 className="text-4xl font-black tracking-tighter text-white md:text-5xl">Linear Algebra Foundations</h1>
          <p className="mt-3 text-white/80">The definitive introduction to vector spaces, matrices, and the geometry of computation.</p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/90">
            <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-current" /> 4.9 (2,340 reviews)</span>
            <span className="flex items-center gap-1"><Users className="h-4 w-4" /> 12,400 enrolled</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 32 hours</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setPlaying(activeChapter)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black hover:scale-105 transition"
            >
              <Play className="h-4 w-4 fill-current" /> Continue lesson 4
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm text-white backdrop-blur-xl"><Download className="h-4 w-4" /> Download resources</button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-border bg-surface/40 p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Course content</div>
              <div className="text-xs text-muted-foreground">8 chapters · 32 hours · 3/8 complete</div>
            </div>
            <div className="text-xs text-muted-foreground">68%</div>
          </div>
          <div className="mb-4 h-1.5 rounded-full bg-white/5"><div className="h-full w-[68%] rounded-full" style={{ background: "var(--gradient-cool)" }} /></div>
          <div className="space-y-1.5">
            {chapters.map((ch, i) => (
              <button
                key={i}
                onClick={() => setPlaying(ch)}
                className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition hover:border-primary/40 ${ch.active ? "border-primary/50 bg-primary/10" : "border-border bg-surface/50"}`}
              >
                {ch.done ? <CheckCircle2 className="h-5 w-5 text-success" /> : <Circle className={`h-5 w-5 ${ch.active ? "text-primary" : "text-muted-foreground"}`} />}
                <div className="flex-1">
                  <div className="text-sm">{i + 1}. {ch.t}</div>
                  <div className="text-[11px] text-muted-foreground">{ch.d}</div>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-border bg-surface group-hover:border-primary/40">
                  <Play className="h-4 w-4 fill-current text-primary" />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-surface/40 p-6">
            <div className="text-sm font-semibold">Your instructor</div>
            <div className="mt-4 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-full text-lg font-bold text-white" style={{ background: "var(--gradient-aurora)" }}>C</div>
              <div>
                <div className="text-sm font-semibold">Prof. Chen</div>
                <div className="text-xs text-muted-foreground">MIT · 12 years teaching</div>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-surface/40 p-6">
            <Award className="h-5 w-5 text-warning" />
            <div className="mt-3 text-sm font-semibold">Certificate on completion</div>
            <div className="mt-1 text-xs text-muted-foreground">Share it on LinkedIn or add it to your CV.</div>
          </div>
        </div>
      </div>

      {/* Video player modal */}
      {playing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4" onClick={() => setPlaying(null)}>
          <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-black shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-white/10 bg-black/60 px-5 py-3">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-white/50">Now playing</div>
                <div className="text-sm font-semibold text-white">{playing.t}</div>
              </div>
              <button onClick={() => setPlaying(null)} className="rounded-full border border-white/20 bg-white/5 p-2 text-white hover:bg-white/10"><X className="h-4 w-4" /></button>
            </div>
            <video
              key={playing.video}
              src={playing.video}
              controls
              autoPlay
              className="aspect-video w-full bg-black"
            />
            <div className="flex items-center justify-between border-t border-white/10 bg-black/60 px-5 py-3 text-xs text-white/70">
              <div>{playing.d}</div>
              <div>Lesson · Linear Algebra</div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
