import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { Play, Clock, Star, Users, CheckCircle2, Circle, Download, Award, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/app/courses/$id")({
  head: () => ({ meta: [{ title: "Course — StudentHub" }] }),
  component: CourseDetail,
});

function CourseDetail() {
  const { id } = Route.useParams();
  const chapters = [
    { t: "Introduction & syllabus", d: "12 min", done: true },
    { t: "Vectors in R²", d: "24 min", done: true },
    { t: "Matrices and operations", d: "38 min", done: true },
    { t: "Determinants deep dive", d: "42 min", done: false, active: true },
    { t: "Eigenvalues & eigenvectors", d: "51 min", done: false },
    { t: "Vector spaces", d: "44 min", done: false },
    { t: "Linear transformations", d: "36 min", done: false },
    { t: "Final project", d: "1h 20m", done: false },
  ];

  return (
    <>
      <Link to="/app/courses" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-3.5 w-3.5"/> All courses</Link>

      <div className="relative mb-8 overflow-hidden rounded-3xl border border-border p-8 md:p-12" style={{ background: "linear-gradient(135deg,#06B6D4,#6366F1)" }}>
        <div className="pointer-events-none absolute inset-0 bg-mesh opacity-30" />
        <div className="relative max-w-2xl">
          <div className="mb-3 inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] uppercase tracking-widest text-white backdrop-blur-xl">Course · {id === "1" ? "Math" : "Featured"}</div>
          <h1 className="text-4xl font-black tracking-tighter text-white md:text-5xl">Linear Algebra Foundations</h1>
          <p className="mt-3 text-white/80">The definitive introduction to vector spaces, matrices, and the geometry of computation — taught by Prof. Chen.</p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/90">
            <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-current" /> 4.9 (2,340 reviews)</span>
            <span className="flex items-center gap-1"><Users className="h-4 w-4" /> 12,400 enrolled</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 32 hours</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black"><Play className="h-4 w-4 fill-current" /> Continue lesson 4</button>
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
              <div key={i} className={`flex items-center gap-3 rounded-2xl border p-3 ${ch.active ? "border-primary/50 bg-primary/10" : "border-border bg-surface/50"}`}>
                {ch.done ? <CheckCircle2 className="h-5 w-5 text-success"/> : <Circle className={`h-5 w-5 ${ch.active ? "text-primary" : "text-muted-foreground"}`} />}
                <div className="flex-1">
                  <div className="text-sm">{i+1}. {ch.t}</div>
                  <div className="text-[11px] text-muted-foreground">{ch.d}</div>
                </div>
                {ch.active && <button className="rounded-full bg-primary px-3 py-1 text-xs text-primary-foreground">Resume</button>}
              </div>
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
            <p className="mt-4 text-xs text-muted-foreground">"My mission is to make the abstract feel obvious. Math should reveal, not intimidate."</p>
          </div>

          <div className="rounded-3xl border border-border bg-surface/40 p-6">
            <Award className="h-5 w-5 text-warning" />
            <div className="mt-3 text-sm font-semibold">Certificate on completion</div>
            <div className="mt-1 text-xs text-muted-foreground">Share it on LinkedIn or add it to your CV.</div>
          </div>

          <div className="rounded-3xl border border-border bg-surface/40 p-6">
            <div className="text-sm font-semibold">Reviews</div>
            <div className="mt-4 space-y-3">
              {[["Maya L.","Best math course I've taken. Ever."],["Kenji T.","The eigenvector chapter alone is worth it."]].map(([n,q]) => (
                <div key={n} className="rounded-xl bg-surface/60 p-3">
                  <div className="flex gap-0.5 text-warning">{Array.from({length:5}).map((_,i)=><Star key={i} className="h-3 w-3 fill-current"/>)}</div>
                  <div className="mt-1 text-xs">"{q}"</div>
                  <div className="mt-1 text-[10px] text-muted-foreground">— {n}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
