import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useEffect, useRef, useState } from "react";
import { Search, Plus, Pin, Tag, MoreHorizontal, FileText, Bold, Italic, Underline, List, ListOrdered, Heading1, Heading2, Quote, Code, Link as LinkIcon, Undo, Redo, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "../lib/i18n";

export const Route = createFileRoute("/app/notes")({
  head: () => ({ meta: [{ title: "Notes — StudentHub" }] }),
  component: Notes,
});

type Note = { id: string; title: string; tag: string; updated: string; pinned: boolean; snippet: string; g: string; body: string };

const INITIAL: Note[] = [
  { id: "1", title: "Determinants — geometric meaning", tag: "Math", updated: "2h ago", pinned: true, snippet: "The determinant scales oriented volumes...", g: "var(--gradient-cool)",
    body: "<h1>Determinants</h1><p>The determinant scales oriented volumes. In 2D it's the signed area of the parallelogram spanned by the column vectors.</p><ul><li>det(AB) = det(A)·det(B)</li><li>det(Aᵀ) = det(A)</li></ul>" },
  { id: "2", title: "French Revolution — economic causes", tag: "History", updated: "yesterday", pinned: true, snippet: "Bad harvests in 1788...", g: "var(--gradient-warm)",
    body: "<h1>French Revolution</h1><p>Economic pressure came from bad harvests in 1788, a heavy tax burden on the third estate, and bankruptcy of the crown.</p>" },
  { id: "3", title: "SN1 vs SN2 mechanisms", tag: "Chemistry", updated: "3d ago", pinned: false, snippet: "SN1 is a two-step...", g: "var(--gradient-aurora)",
    body: "<h1>SN1 vs SN2</h1><p><b>SN1</b> is a two-step process with a carbocation intermediate. <b>SN2</b> is concerted backside attack.</p>" },
];

function Notes() {
  const { t } = useI18n();
  const [notes, setNotes] = useState<Note[]>(INITIAL);
  const [q, setQ] = useState("");
  const [selectedId, setSelectedId] = useState(INITIAL[0].id);
  const editorRef = useRef<HTMLDivElement>(null);
  const selected = notes.find((n) => n.id === selectedId) ?? notes[0];
  const filtered = notes.filter((n) => n.title.toLowerCase().includes(q.toLowerCase()));

  // load editor content when selection changes
  useEffect(() => {
    if (editorRef.current && selected) editorRef.current.innerHTML = selected.body;
  }, [selectedId]);

  const exec = (cmd: string, val?: string) => {
    document.execCommand(cmd, false, val);
    editorRef.current?.focus();
  };
  const onEditorInput = () => {
    if (!editorRef.current) return;
    const html = editorRef.current.innerHTML;
    const text = editorRef.current.innerText.slice(0, 140);
    setNotes((ns) => ns.map((n) => n.id === selectedId ? { ...n, body: html, snippet: text, updated: t("pom.todaySessions") === "Today's sessions" ? "just now" : "сейчас" } : n));
  };
  const updateTitle = (v: string) => setNotes((ns) => ns.map((n) => n.id === selectedId ? { ...n, title: v } : n));

  const newNote = () => {
    const id = Date.now().toString();
    const n: Note = {
      id, title: t("notes.untitled"), tag: "New", updated: "just now", pinned: false,
      snippet: "", g: "linear-gradient(135deg,#6366F1,#EC4899)",
      body: `<h1>${t("notes.untitled")}</h1><p></p>`,
    };
    setNotes((ns) => [n, ...ns]);
    setSelectedId(id);
    toast.success(t("notes.new"));
    setTimeout(() => editorRef.current?.focus(), 100);
  };

  const del = () => {
    if (notes.length <= 1) return;
    setNotes((ns) => ns.filter((n) => n.id !== selectedId));
    setSelectedId(notes.find((n) => n.id !== selectedId)!.id);
  };

  const tools: { icon: React.ComponentType<{ className?: string }>; cmd: string; val?: string; label: string }[] = [
    { icon: Bold, cmd: "bold", label: "B" },
    { icon: Italic, cmd: "italic", label: "I" },
    { icon: Underline, cmd: "underline", label: "U" },
    { icon: Heading1, cmd: "formatBlock", val: "H1", label: "H1" },
    { icon: Heading2, cmd: "formatBlock", val: "H2", label: "H2" },
    { icon: List, cmd: "insertUnorderedList", label: "•" },
    { icon: ListOrdered, cmd: "insertOrderedList", label: "1." },
    { icon: Quote, cmd: "formatBlock", val: "BLOCKQUOTE", label: "❝" },
    { icon: Code, cmd: "formatBlock", val: "PRE", label: "{}" },
    { icon: Undo, cmd: "undo", label: "↶" },
    { icon: Redo, cmd: "redo", label: "↷" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Second brain"
        title={t("notes.title")}
        description={t("notes.desc")}
        actions={
          <button onClick={newNote} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>
            <Plus className="h-3.5 w-3.5" /> {t("notes.new")}
          </button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
        <div>
          <div className="mb-3 flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("notes.search")} className="flex-1 bg-transparent text-sm outline-none" />
          </div>
          <div className="space-y-2 overflow-y-auto pr-1" style={{ maxHeight: "70vh" }}>
            {filtered.map((n) => (
              <button key={n.id} onClick={() => setSelectedId(n.id)}
                className={`group w-full overflow-hidden rounded-2xl border p-4 text-left transition ${selectedId === n.id ? "border-primary/50 bg-primary/10" : "border-border bg-surface/40 hover:border-primary/30"}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <span className="grid h-6 w-6 place-items-center rounded-lg" style={{ background: n.g }}><FileText className="h-3 w-3 text-white" /></span>
                    {n.title}
                  </div>
                  {n.pinned && <Pin className="h-3 w-3 shrink-0 text-warning" />}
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

        {/* Word-like editor */}
        <div className="relative rounded-3xl border border-border bg-gradient-to-br from-surface/60 to-surface/30 shadow-[var(--shadow-elegant)]">
          {/* Ruler */}
          <div className="flex h-6 items-end gap-0.5 border-b border-border px-8">
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={i} className={`w-3 ${i % 5 === 0 ? "h-2 bg-muted-foreground/40" : "h-1 bg-muted-foreground/20"}`} />
            ))}
          </div>

          {/* Toolbar */}
          <div className="sticky top-0 z-10 flex flex-wrap items-center gap-1 border-b border-border bg-surface/80 px-4 py-2 backdrop-blur-xl">
            {tools.map((tool) => (
              <button key={tool.label} onMouseDown={(e) => { e.preventDefault(); exec(tool.cmd, tool.val); }}
                className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground hover:bg-surface hover:text-foreground">
                <tool.icon className="h-4 w-4" />
              </button>
            ))}
            <button onMouseDown={(e) => { e.preventDefault(); const u = prompt("URL"); if (u) exec("createLink", u); }} className="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground hover:bg-surface hover:text-foreground">
              <LinkIcon className="h-4 w-4" />
            </button>
            <div className="mx-2 h-5 w-px bg-border" />
            <select onChange={(e) => exec("fontName", e.target.value)} className="rounded-lg border border-border bg-surface px-2 py-1 text-xs">
              <option>Inter</option><option>Georgia</option><option>Times New Roman</option><option>Courier New</option>
            </select>
            <select onChange={(e) => exec("fontSize", e.target.value)} className="rounded-lg border border-border bg-surface px-2 py-1 text-xs">
              <option value="3">14</option><option value="4">16</option><option value="5">20</option><option value="6">24</option><option value="7">32</option>
            </select>
            <div className="ml-auto flex items-center gap-2">
              <button onClick={del} className="grid h-8 w-8 place-items-center rounded-lg text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></button>
              <span className="text-[10px] text-muted-foreground">● {t("notes.autosaved")}</span>
            </div>
          </div>

          {/* Paper */}
          <div className="mx-auto my-6 max-w-3xl rounded-xl bg-white p-12 text-slate-800 shadow-2xl dark:bg-white" style={{ minHeight: "70vh" }}>
            <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
              <Tag className="h-3 w-3" /> {selected.tag} · {selected.updated}
            </div>
            <input
              value={selected.title}
              onChange={(e) => updateTitle(e.target.value)}
              className="mb-6 w-full border-none bg-transparent text-4xl font-black tracking-tight text-slate-900 outline-none"
              style={{ fontFamily: "Georgia, serif" }}
            />
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              onInput={onEditorInput}
              className="notes-doc min-h-[50vh] text-base leading-relaxed text-slate-800 outline-none"
              style={{ fontFamily: "Georgia, serif" }}
              data-placeholder={t("notes.startWriting")}
            />
          </div>
        </div>
      </div>

      <style>{`
        .notes-doc:empty:before { content: attr(data-placeholder); color: #94a3b8; }
        .notes-doc h1 { font-size: 2rem; font-weight: 800; margin: 1rem 0 0.5rem; color: #0f172a; }
        .notes-doc h2 { font-size: 1.5rem; font-weight: 700; margin: 0.8rem 0 0.4rem; color: #0f172a; }
        .notes-doc ul { list-style: disc; padding-left: 1.5rem; margin: 0.5rem 0; }
        .notes-doc ol { list-style: decimal; padding-left: 1.5rem; margin: 0.5rem 0; }
        .notes-doc blockquote { border-left: 3px solid #6366F1; padding-left: 1rem; color: #475569; font-style: italic; margin: 0.75rem 0; }
        .notes-doc pre { background: #f1f5f9; padding: 0.75rem; border-radius: 0.5rem; font-family: 'Courier New', monospace; font-size: 0.9rem; margin: 0.5rem 0; }
        .notes-doc a { color: #6366F1; text-decoration: underline; }
        .notes-doc p { margin: 0.4rem 0; }
      `}</style>
    </>
  );
}
