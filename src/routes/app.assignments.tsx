import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState } from "react";
import { Plus, Paperclip, Calendar, Flag, Trash2, Check } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/app/assignments")({
  head: () => ({ meta: [{ title: "Assignments — StudentHub" }] }),
  component: Assignments,
});

type A = { id: string; title: string; course: string; due: string; priority: "high"|"med"|"low"; status: "todo"|"progress"|"done"; attachments: number };

const INIT: A[] = [
  { id: "1", title: "Essay: French Revolution causes", course: "History", due: "Today · 6pm", priority: "high", status: "progress", attachments: 3 },
  { id: "2", title: "Problem set 5 — Determinants", course: "Math", due: "Tomorrow", priority: "high", status: "todo", attachments: 1 },
  { id: "3", title: "Lab report: Ester synthesis", course: "Chemistry", due: "Wed", priority: "med", status: "todo", attachments: 2 },
  { id: "4", title: "Read Ch. 7 — cell signaling", course: "Biology", due: "Fri", priority: "low", status: "todo", attachments: 0 },
  { id: "5", title: "Group project draft", course: "Business", due: "Next week", priority: "med", status: "progress", attachments: 5 },
  { id: "6", title: "Vocabulary quiz prep", course: "French", due: "Done", priority: "low", status: "done", attachments: 0 },
];

const COLS = [
  { k: "todo", t: "To do", accent: "text-muted-foreground" },
  { k: "progress", t: "In progress", accent: "text-primary" },
  { k: "done", t: "Done", accent: "text-success" },
] as const;

function Assignments() {
  const [items, setItems] = useState<A[]>(INIT);

  const toggle = (id: string) => {
    setItems((prev) => prev.map((a) => a.id === id ? { ...a, status: a.status === "done" ? "todo" : "done" } : a));
    toast.success("Task updated");
  };
  const del = (id: string) => {
    setItems((prev) => prev.filter((a) => a.id !== id));
    toast.success("Assignment deleted");
  };
  const create = () => {
    const t = prompt("Assignment title?");
    if (!t) return;
    setItems((prev) => [{ id: Date.now().toString(), title: t, course: "General", due: "This week", priority: "med", status: "todo", attachments: 0 }, ...prev]);
    toast.success("Assignment created");
  };

  return (
    <>
      <PageHeader
        eyebrow="Tasks"
        title="Assignments"
        description="Kanban view for everything on your plate. Drag to reorder — well, click for now."
        actions={
          <button onClick={create} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>
            <Plus className="h-3.5 w-3.5" /> New assignment
          </button>
        }
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {COLS.map((col) => (
          <div key={col.k} className="rounded-3xl border border-border bg-surface/30 p-4">
            <div className="mb-3 flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <div className={`text-sm font-semibold ${col.accent}`}>{col.t}</div>
                <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] text-muted-foreground">{items.filter(i => i.status === col.k).length}</span>
              </div>
            </div>
            <div className="space-y-2">
              {items.filter(i => i.status === col.k).map((a) => (
                <div key={a.id} className="group rounded-2xl border border-border bg-surface/60 p-4 card-hover">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <div className={`text-sm font-medium ${a.status === "done" ? "text-muted-foreground line-through" : ""}`}>{a.title}</div>
                    <button onClick={() => del(a.id)} className="text-muted-foreground opacity-0 transition group-hover:opacity-100 hover:text-destructive"><Trash2 className="h-3.5 w-3.5"/></button>
                  </div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] text-primary">{a.course}</span>
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] ${
                      a.priority === "high" ? "bg-destructive/20 text-destructive" :
                      a.priority === "med" ? "bg-warning/20 text-warning" : "bg-success/20 text-success"}`}>
                      <Flag className="h-2.5 w-2.5" /> {a.priority}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3"/> {a.due}</span>
                    {a.attachments > 0 && <span className="inline-flex items-center gap-1"><Paperclip className="h-3 w-3"/> {a.attachments}</span>}
                  </div>
                  <button onClick={() => toggle(a.id)} className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs hover:border-primary/50">
                    <Check className="h-3 w-3"/> {a.status === "done" ? "Reopen" : "Mark done"}
                  </button>
                </div>
              ))}
              {items.filter(i => i.status === col.k).length === 0 && (
                <div className="rounded-2xl border border-dashed border-border p-6 text-center text-xs text-muted-foreground">Empty. Nice work.</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
