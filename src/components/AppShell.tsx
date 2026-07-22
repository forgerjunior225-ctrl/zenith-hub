import { Link, Outlet, useLocation } from "@tanstack/react-router";
import {
  LayoutDashboard, BookOpen, ClipboardList, Calendar, Timer, StickyNote,
  Layers, ListChecks, Bot, Users, Trophy, User, Settings, Sparkles, Search,
  Bell, Command as CmdIcon, ArrowUp, Menu, X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { PaletteSwitcher } from "./PaletteSwitcher";
import { useI18n, dict } from "../lib/i18n";

type DictKey = keyof typeof dict;

const nav = [
  { section: "sec.workspace" as DictKey, items: [
    { icon: LayoutDashboard, label: "item.dashboard" as DictKey, to: "/app/dashboard" as const },
    { icon: BookOpen, label: "item.courses" as DictKey, to: "/app/courses" as const },
    { icon: ClipboardList, label: "item.assignments" as DictKey, to: "/app/assignments" as const },
    { icon: Calendar, label: "item.calendar" as DictKey, to: "/app/calendar" as const },
  ]},
  { section: "sec.focus" as DictKey, items: [
    { icon: Timer, label: "item.pomodoro" as DictKey, to: "/app/pomodoro" as const },
    { icon: StickyNote, label: "item.notes" as DictKey, to: "/app/notes" as const },
  ]},
  { section: "sec.study" as DictKey, items: [
    { icon: Layers, label: "item.flashcards" as DictKey, to: "/app/flashcards" as const },
    { icon: ListChecks, label: "item.quiz" as DictKey, to: "/app/quiz" as const },
    { icon: Bot, label: "item.aiTutor" as DictKey, to: "/app/ai-tutor" as const },
  ]},
  { section: "sec.social" as DictKey, items: [
    { icon: Users, label: "item.community" as DictKey, to: "/app/community" as const },
    { icon: Trophy, label: "item.leaderboard" as DictKey, to: "/app/leaderboard" as const },
  ]},
  { section: "sec.account" as DictKey, items: [
    { icon: User, label: "item.profile" as DictKey, to: "/app/profile" as const },
    { icon: Settings, label: "item.settings" as DictKey, to: "/app/settings" as const },
  ]},
];

export function AppShell({ children }: { children?: ReactNode }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const location = useLocation();

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* backdrop glow */}
      <div className="pointer-events-none fixed inset-0 bg-mesh opacity-40" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[420px]" style={{
        background: "radial-gradient(ellipse at top, rgba(99,102,241,0.18), transparent 60%)"
      }} />

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 shrink-0 border-r border-border glass-strong px-4 py-5 transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: "var(--gradient-aurora)" }}>
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div>
              <div className="text-sm font-semibold">StudentHub</div>
              <div className="text-[10px] text-muted-foreground">Pro workspace</div>
            </div>
          </Link>
          <button className="rounded-lg p-2 lg:hidden" onClick={() => setOpen(false)}><X className="h-4 w-4" /></button>
        </div>

        <div className="mt-5 flex items-center gap-2 rounded-xl border border-border bg-surface/60 px-3 py-2 text-xs text-muted-foreground">
          <Search className="h-3.5 w-3.5" />
          <span className="flex-1">{t("top.quickSearch")}</span>
          <kbd className="rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px]">⌘K</kbd>
        </div>

        <nav className="mt-6 space-y-6 overflow-y-auto pb-8" style={{ maxHeight: "calc(100vh - 180px)" }}>
          {nav.map((sec) => (
            <div key={sec.section}>
              <div className="mb-2 px-3 text-[10px] uppercase tracking-widest text-muted-foreground">{t(sec.section)}</div>
              {sec.items.map((item) => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to} to={item.to}
                    className={`group relative mb-0.5 flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${active ? "bg-primary/20 text-white" : "text-foreground/70 hover:bg-surface hover:text-foreground"}`}
                  >
                    {active && <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-primary" />}
                    <item.icon className={`h-4 w-4 ${active ? "text-primary" : ""}`} />
                    {t(item.label)}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-border bg-surface/70 p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: "var(--gradient-aurora)" }}>A</div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">Alex Rivera</div>
              <div className="truncate text-[11px] text-muted-foreground">{t("top.pro")}</div>
            </div>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:pl-72">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border glass-strong px-4 py-3 md:px-8">
          <button className="rounded-lg border border-border p-2 lg:hidden" onClick={() => setOpen(true)}>
            <Menu className="h-4 w-4" />
          </button>
          <div className="flex flex-1 items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-2 text-sm text-muted-foreground">
            <Search className="h-4 w-4" />
            <span className="hidden md:inline">{t("top.searchAll")}</span>
            <span className="md:hidden">{t("top.search")}</span>
            <div className="ml-auto flex items-center gap-1">
              <kbd className="hidden rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] md:inline-flex"><CmdIcon className="h-2.5 w-2.5" /></kbd>
              <kbd className="hidden rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] md:inline">K</kbd>
            </div>
          </div>
          <PaletteSwitcher />
          <LanguageSwitcher />
          <ThemeToggle />
          <button className="relative rounded-full border border-border bg-surface/60 p-2.5">
            <Bell className="h-4 w-4" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-pink" />
          </button>
          <div className="grid h-9 w-9 place-items-center rounded-full text-sm font-semibold text-white" style={{ background: "var(--gradient-aurora)" }}>A</div>
        </header>

        <main className="relative min-h-[calc(100vh-64px)] px-4 py-6 md:px-8 md:py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 30, filter: "blur(12px)", scale: 0.97 }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
              exit={{ opacity: 0, y: -30, filter: "blur(12px)", scale: 0.97 }}
              transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
              className="mx-auto max-w-7xl"
            >
              {children ?? <Outlet />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile backdrop */}
      {open && <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setOpen(false)} />}

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full border border-border glass-strong text-foreground shadow-[var(--shadow-elegant)] transition ${showTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 sm:flex sm:flex-wrap sm:justify-between">
      <div className="min-w-0">
        {eyebrow && <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-border glass px-2.5 py-1 text-[10px] uppercase tracking-widest text-muted-foreground">{eyebrow}</div>}
        <h1 className="text-3xl font-black tracking-tighter md:text-4xl">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
