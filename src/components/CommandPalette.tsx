import { Command } from "cmdk";
import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard, BookOpen, ClipboardList, Calendar, Timer, StickyNote,
  Layers, ListChecks, Bot, Users, Trophy, User, Settings, Sparkles, Home, DollarSign,
} from "lucide-react";

const items = [
  { group: "Navigate", icon: Home, label: "Landing", to: "/" as const },
  { group: "Navigate", icon: DollarSign, label: "Pricing", to: "/pricing" as const },
  { group: "Workspace", icon: LayoutDashboard, label: "Dashboard", to: "/app/dashboard" as const },
  { group: "Workspace", icon: BookOpen, label: "Courses", to: "/app/courses" as const },
  { group: "Workspace", icon: ClipboardList, label: "Assignments", to: "/app/assignments" as const },
  { group: "Workspace", icon: Calendar, label: "Calendar", to: "/app/calendar" as const },
  { group: "Focus", icon: Timer, label: "Pomodoro", to: "/app/pomodoro" as const },
  { group: "Study", icon: StickyNote, label: "Notes", to: "/app/notes" as const },
  { group: "Study", icon: Layers, label: "Flashcards", to: "/app/flashcards" as const },
  { group: "Study", icon: ListChecks, label: "Quiz Center", to: "/app/quiz" as const },
  { group: "Study", icon: Bot, label: "AI Tutor", to: "/app/ai-tutor" as const },
  { group: "Social", icon: Users, label: "Community", to: "/app/community" as const },
  { group: "Social", icon: Trophy, label: "Leaderboard", to: "/app/leaderboard" as const },
  { group: "Account", icon: User, label: "Profile", to: "/app/profile" as const },
  { group: "Account", icon: Settings, label: "Settings", to: "/app/settings" as const },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const grouped = items.reduce<Record<string, typeof items>>((acc, it) => {
    (acc[it.group] ||= []).push(it);
    return acc;
  }, {});

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 p-4 pt-[10vh] backdrop-blur-md animate-in fade-in-0"
      onClick={() => setOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-border glass-strong shadow-[var(--shadow-elegant)] animate-in zoom-in-95 fade-in-0"
      >
        <Command label="Command palette" className="bg-transparent">
          <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <Sparkles className="h-4 w-4 text-primary" />
            <Command.Input
              placeholder="Search commands, pages, courses..."
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
            />
            <kbd className="rounded-md border border-border bg-surface px-1.5 py-0.5 text-[10px] text-muted-foreground">ESC</kbd>
          </div>
          <Command.List className="max-h-[400px] overflow-y-auto p-2">
            <Command.Empty className="px-4 py-8 text-center text-sm text-muted-foreground">
              Nothing found.
            </Command.Empty>
            {Object.entries(grouped).map(([group, list]) => (
              <Command.Group key={group} heading={group} className="px-2 py-1 text-[10px] uppercase tracking-widest text-muted-foreground [&_[cmdk-group-heading]]:mb-1 [&_[cmdk-group-heading]]:px-2">
                {list.map((it) => (
                  <Command.Item
                    key={it.to}
                    value={`${it.label} ${it.group}`}
                    onSelect={() => { setOpen(false); navigate({ to: it.to }); }}
                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground/90 data-[selected=true]:bg-primary/20 data-[selected=true]:text-white"
                  >
                    <it.icon className="h-4 w-4 text-muted-foreground" />
                    <span>{it.label}</span>
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
