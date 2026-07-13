import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState } from "react";
import { Search, Plus, Pin, Tag, MoreHorizontal, FileText } from "lucide-react";

export const Route = createFileRoute("/app/notes")({
  head: () => ({ meta: [{ title: "Notes — StudentHub" }] }),
  component: Notes,
});

const NOTES = [
  { id: "1", title: "Determinants — geometric meaning", tag: "Math", updated: "2h ago", pinned: true, snippet: "The determinant scales oriented volumes. In 2D it's the signed area of the parallelogram spanned by the column vectors...", g: "var(--gradient-cool)" },
  { id: "2", title: "French Revolution — economic causes", tag: "History", updated: "yesterday", pinned: true, snippet: "Bad harvests in 1788, tax burden on the third estate, bankruptcy of the crown after supporting the American revolution...", g: "var(--gradient-warm)" },
  { id: "3", title: "SN1 vs SN2 mechanisms", tag: "Chemistry", updated: "3d ago", pinned: false, snippet: "SN1 is a two-step process going through a carbocation intermediate. SN2 is concerted, backside attack...", g: "var(--gradient-aurora)" },
  { id: "4", title: "Big-O cheat sheet", tag: "CS", updated: "1w ago", pinned: false, snippet: "O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), O(n!). Sorting comparisons bottom out at n log n...", g: "linear-gradient(135deg,#22C55E,#06B6D4)" },
  { id: "5", title: "Photosynthesis — light reactions", tag: "Biology", updated: "1w ago", pinned: false, snippet: "PSII absorbs light, splits water, transfers electrons through the chain to PSI, generating ATP and NADPH...", g: "linear-gradient(135deg,#8B5CF6,#EC4899)" },
  { id: "6", title: "Essay outline: liberty & modernity", tag: "Philosophy", updated: "2w ago", pinned: false, snippet: "1. Berlin's two concepts. 2. Foucault on discipline. 3. Contemporary examples: privacy vs security...", g: "linear-gradient(135deg,#F59E0B,#EF4444)" },
];

function Notes() {
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState(NOTES[0]);
  const filtered = NOTES.filter(n => n.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      <PageHeader
        eyebrow="Second brain"
        title="Notes"
        description="Rich, searchable, beautifully organized. Auto-saved forever."
        actions={
          <button className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>
            <Plus className="h-3.5 w-3.5" /> New note
          </button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
        <div>
          <div className="mb-3 flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-2">
            <Search className="h-4 w-4 text-muted-foreground"/>
            <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search notes..." className="flex-1 bg-transparent text-sm outline-none"/>
          </div>
          <div className="space-y-2">
            {filtered.map((n) => (
              <button key={n.id} onClick={() => setSelected(n)}
                className={`group w-full overflow-hidden rounded-2xl border p-4 text-left transition ${selected.id === n.id ? "border-primary/50 bg-primary/10" : "border-border bg-surface/40 hover:border-primary/30"}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <span className="grid h-6 w-6 place-items-center rounded-lg" style={{ background: n.g }}><FileText className="h-3 w-3 text-white"/></span>
                    {n.title}
                  </div>
                  {n.pinned && <Pin className="h-3 w-3 shrink-0 text-warning"/>}
                </div>
                <div className="mt-2 line-clamp-2 text-xs text-muted-foreground">{n.snippet}</div>
                <div className="mt-2 flex items-center gap-2">
                  <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] text-muted-foreground">{n.tag}</span>
                  <span className="text-[10px] text-muted-foreground">{n.updated}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-surface/40 p-8">
          <div className="mb-6 flex items-start justify-between">
            <div>
              <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
                <Tag className="h-3 w-3"/> {selected.tag} · {selected.updated} · autosaved
              </div>
              <input defaultValue={selected.title} key={selected.id} className="w-full bg-transparent text-3xl font-black tracking-tighter outline-none"/>
            </div>
            <button className="rounded-full border border-border p-2"><MoreHorizontal className="h-4 w-4"/></button>
          </div>

          <div className="mb-4 flex flex-wrap gap-1 rounded-xl border border-border bg-surface/60 p-1 text-xs">
            {["B","I","U","H1","H2","•","1.","<>","{}","🔗"].map((b) => (
              <button key={b} className="rounded-lg px-2.5 py-1 text-muted-foreground hover:bg-surface hover:text-foreground">{b}</button>
            ))}
          </div>

          <div className="prose prose-invert max-w-none text-sm leading-relaxed text-foreground/90">
            <p>{selected.snippet}</p>
            <p>Think of it as the volume scaling factor of the linear transformation. If the determinant is zero, the transformation collapses space onto a lower dimension — vectors get squished.</p>
            <h3 className="text-lg font-semibold text-foreground">Key properties</h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>det(AB) = det(A) · det(B)</li>
              <li>det(Aᵀ) = det(A)</li>
              <li>Swapping two rows flips the sign</li>
              <li>Adding a multiple of one row to another leaves it unchanged</li>
            </ul>
            <blockquote className="border-l-2 border-primary pl-4 text-muted-foreground">
              "The determinant is the answer to: how much does this matrix warp space?"
            </blockquote>
          </div>
        </div>
      </div>
    </>
  );
}
