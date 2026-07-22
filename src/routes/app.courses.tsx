import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState, useMemo } from "react";
import { Search, Filter, Star, Clock, Users, Play } from "lucide-react";
import mathImg from "../assets/course-math.jpg";
import sciImg from "../assets/course-science.jpg";
import humImg from "../assets/course-humanities.jpg";
import csImg from "../assets/course-cs.jpg";
import langImg from "../assets/course-language.jpg";
import bizImg from "../assets/course-business.jpg";

const CAT_IMG: Record<string, string> = {
  Math: mathImg, Science: sciImg, Humanities: humImg, CS: csImg, Language: langImg, Business: bizImg,
};

export const Route = createFileRoute("/app/courses")({
  head: () => ({ meta: [{ title: "Courses — StudentHub" }] }),
  component: Courses,
});

const COURSES = [
  { id: "1", title: "Linear Algebra Foundations", teacher: "Prof. Chen", cat: "Math", rating: 4.9, students: 12400, hours: 32, progress: 68, g: "linear-gradient(135deg,#06B6D4,#6366F1)" },
  { id: "2", title: "Organic Chemistry Deep Dive", teacher: "Dr. Patel", cat: "Science", rating: 4.8, students: 8900, hours: 48, progress: 45, g: "linear-gradient(135deg,#EC4899,#F59E0B)" },
  { id: "3", title: "World History: 1900s", teacher: "Prof. Nkomo", cat: "Humanities", rating: 4.7, students: 15200, hours: 28, progress: 82, g: "var(--gradient-aurora)" },
  { id: "4", title: "Intro to Machine Learning", teacher: "Dr. Larsson", cat: "CS", rating: 4.9, students: 22300, hours: 40, progress: 12, g: "linear-gradient(135deg,#22C55E,#06B6D4)" },
  { id: "5", title: "Molecular Biology", teacher: "Prof. Silva", cat: "Science", rating: 4.6, students: 6700, hours: 36, progress: 0, g: "linear-gradient(135deg,#8B5CF6,#EC4899)" },
  { id: "6", title: "Data Structures & Algorithms", teacher: "Prof. Kim", cat: "CS", rating: 4.9, students: 31000, hours: 52, progress: 34, g: "linear-gradient(135deg,#6366F1,#22C55E)" },
  { id: "7", title: "French B2 Conversational", teacher: "Mme. Dubois", cat: "Language", rating: 4.8, students: 5400, hours: 24, progress: 91, g: "linear-gradient(135deg,#F59E0B,#EC4899)" },
  { id: "8", title: "Microeconomics", teacher: "Prof. Wells", cat: "Business", rating: 4.5, students: 9800, hours: 30, progress: 0, g: "linear-gradient(135deg,#06B6D4,#8B5CF6)" },
];

const CATS = ["All", "Math", "Science", "Humanities", "CS", "Language", "Business"];

function Courses() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState<"popular" | "newest" | "rating">("popular");

  const list = useMemo(() => {
    let l = COURSES.filter(c =>
      (cat === "All" || c.cat === cat) &&
      (q === "" || c.title.toLowerCase().includes(q.toLowerCase()) || c.teacher.toLowerCase().includes(q.toLowerCase()))
    );
    if (sort === "rating") l = [...l].sort((a,b) => b.rating - a.rating);
    if (sort === "popular") l = [...l].sort((a,b) => b.students - a.students);
    return l;
  }, [q, cat, sort]);

  return (
    <>
      <PageHeader eyebrow="Library" title="Your courses" description="Beautifully structured lessons designed to move you forward." />

      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-2.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses, teachers..." className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full border border-border bg-surface p-1 text-xs">
            {(["popular", "rating", "newest"] as const).map((s) => (
              <button key={s} onClick={() => setSort(s)} className={`rounded-full px-3 py-1.5 capitalize ${sort === s ? "bg-primary/20 text-white" : "text-muted-foreground"}`}>{s}</button>
            ))}
          </div>
          <button className="rounded-full border border-border bg-surface/60 p-2.5"><Filter className="h-4 w-4" /></button>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {CATS.map((c) => (
          <button key={c} onClick={() => setCat(c)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${cat === c ? "text-white shadow-[var(--shadow-glow)]" : "border border-border bg-surface/60 text-muted-foreground hover:text-foreground"}`}
            style={cat === c ? { background: "var(--gradient-aurora)" } : {}}
          >{c}</button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => (
          <Link key={c.id} to="/app/courses/$id" params={{ id: c.id }}
            className="group overflow-hidden rounded-3xl border border-border bg-surface/40 card-hover">
            <div className="relative h-44 overflow-hidden">
              <img src={CAT_IMG[c.cat]} alt={c.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.55)), ${c.g}`, mixBlendMode: "multiply", opacity: 0.55 }} />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition group-hover:opacity-100">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-white/20 backdrop-blur-xl">
                  <Play className="h-5 w-5 fill-white text-white" />
                </div>
              </div>
              <div className="absolute left-4 top-4 rounded-full bg-black/40 px-2 py-1 text-[10px] text-white backdrop-blur-md">{c.cat}</div>
            </div>
            <div className="p-5">
              <div className="text-base font-semibold">{c.title}</div>
              <div className="mt-1 text-xs text-muted-foreground">{c.teacher}</div>
              <div className="mt-3 flex items-center gap-3 text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1"><Star className="h-3 w-3 text-warning fill-current" /> {c.rating}</span>
                <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {(c.students/1000).toFixed(1)}k</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {c.hours}h</span>
              </div>
              {c.progress > 0 && (
                <div className="mt-3">
                  <div className="h-1 rounded-full bg-white/5"><div className="h-full rounded-full" style={{ width: `${c.progress}%`, background: c.g }} /></div>
                  <div className="mt-1 text-[10px] text-muted-foreground">{c.progress}% complete</div>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
