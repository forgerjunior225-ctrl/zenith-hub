import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowRight, Sparkles, BookOpen, Bot, Timer, Trophy, Users, LineChart,
  Star, Check, Zap, Layers, Calendar, Rocket, ClipboardList, StickyNote,
  ListChecks, User, Settings, LayoutDashboard,
} from "lucide-react";
import { Blobs } from "../components/Blobs";
import { ThemeToggle } from "../components/ThemeToggle";
import featCourses from "../assets/feat-courses.jpg";
import featAi from "../assets/feat-ai.jpg";
import featFocus from "../assets/feat-focus.jpg";
import featCards from "../assets/feat-cards.jpg";
import featCalendar from "../assets/feat-calendar.jpg";
import featAnalytics from "../assets/feat-analytics.jpg";
import avatar1 from "../assets/avatar-1.jpg";
import avatar2 from "../assets/avatar-2.jpg";
import avatar3 from "../assets/avatar-3.jpg";
import avatar4 from "../assets/avatar-4.jpg";
import heroShowcase from "../assets/hero-showcase.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "StudentHub — The workspace ambitious students actually love" },
      { name: "description", content: "One beautiful platform for courses, assignments, notes, AI tutoring, flashcards, and progress. Study smarter, not harder." },
      { property: "og:title", content: "StudentHub — Study, organized." },
      { property: "og:description", content: "Courses, assignments, notes, AI tutor, and analytics — in one beautiful workspace." },
    ],
  }),
  component: Landing,
});

const brands = ["Stanford", "MIT", "Harvard", "Oxford", "Cambridge", "ETH Zürich", "Yale", "Berkeley", "NYU", "Imperial"];

const features = [
  { icon: BookOpen, title: "Courses that flow", desc: "Beautifully structured lessons, video, and progress tracking that adapts to how you learn.", to: "/app/courses" as const, image: featCourses },
  { icon: Bot, title: "AI tutor, 24/7", desc: "Ask anything. Get explanations, quizzes, essay feedback and step-by-step problem solving.", to: "/app/ai-tutor" as const, image: featAi },
  { icon: Timer, title: "Deep focus", desc: "Pomodoro, ambient sound, streaks, and analytics that make studying oddly satisfying.", to: "/app/pomodoro" as const, image: featFocus },
  { icon: Layers, title: "Flashcards & spaced repetition", desc: "Auto-generated decks from your notes. Remember more, review less.", to: "/app/flashcards" as const, image: featCards },
  { icon: Calendar, title: "Every deadline, one calendar", desc: "Assignments, exams, classes, and personal goals — synced across every device.", to: "/app/calendar" as const, image: featCalendar },
  { icon: LineChart, title: "Progress you can feel", desc: "Beautiful analytics for study hours, streaks, mastery, and mood.", to: "/app/dashboard" as const, image: featAnalytics },
];

const timeline = [
  { step: "01", title: "Plan your week", desc: "Drop classes, deadlines, and goals into your calendar. StudentHub handles the rest.", to: "/app/calendar" as const },
  { step: "02", title: "Study in focus mode", desc: "Pomodoro sessions with ambient audio, tab blocking, and streak tracking.", to: "/app/pomodoro" as const },
  { step: "03", title: "Learn with your AI tutor", desc: "Turn any note into flashcards or a quiz. Get feedback on essays instantly.", to: "/app/ai-tutor" as const },
  { step: "04", title: "Track your mastery", desc: "See exactly which topics you've mastered and which need more time.", to: "/app/dashboard" as const },
];

const testimonials = [
  { name: "Amelia R.", role: "Pre-med, Stanford", quote: "StudentHub replaced Notion, Anki, and my calendar. My grades went up. My stress went down.", avatar: avatar1 },
  { name: "Kenji T.", role: "CS, ETH Zürich", quote: "The AI tutor explains proofs better than half my TAs. It's genuinely uncanny.", avatar: avatar2 },
  { name: "Priya S.", role: "Law, Oxford", quote: "I've never seen a study app this beautiful. It makes 8-hour sessions feel light.", avatar: avatar3 },
  { name: "Marcus V.", role: "MBA, INSEAD", quote: "Every feature I wished Notion had, plus the aesthetics of Linear. This is the one.", avatar: avatar4 },
];

const plans = [
  { name: "Starter", price: "Free", tagline: "Everything to get organized.", features: ["3 courses", "Basic AI tutor (50 msgs/mo)", "Notes & flashcards", "Community access"], cta: "Get started" },
  { name: "Pro", price: "$12", tagline: "For serious students.", features: ["Unlimited courses", "Unlimited AI tutor", "Advanced analytics", "Priority support", "Custom themes"], cta: "Start free trial", featured: true },
  { name: "Campus", price: "Custom", tagline: "For universities & teams.", features: ["Everything in Pro", "SSO & admin console", "Shared workspaces", "Dedicated success manager", "SLA & compliance"], cta: "Contact sales" },
];

const faqs = [
  { q: "Is StudentHub free?", a: "Yes. The Starter plan is free forever and includes everything you need to stay organized." },
  { q: "Can I use it offline?", a: "Notes, flashcards, and Pomodoro work offline. Everything syncs when you're back online." },
  { q: "Does the AI tutor work for my subject?", a: "Yes — math, science, humanities, coding, languages. It adapts to your level." },
  { q: "Can I import from Notion or Anki?", a: "Yes. One-click import for Notion pages, Anki decks, PDFs, and Google Classroom." },
];

const quickLinks = [
  { icon: LayoutDashboard, label: "Dashboard", to: "/app/dashboard" as const },
  { icon: BookOpen, label: "Courses", to: "/app/courses" as const },
  { icon: ClipboardList, label: "Assignments", to: "/app/assignments" as const },
  { icon: Calendar, label: "Calendar", to: "/app/calendar" as const },
  { icon: Timer, label: "Pomodoro", to: "/app/pomodoro" as const },
  { icon: StickyNote, label: "Notes", to: "/app/notes" as const },
  { icon: Layers, label: "Flashcards", to: "/app/flashcards" as const },
  { icon: ListChecks, label: "Quiz", to: "/app/quiz" as const },
  { icon: Bot, label: "AI Tutor", to: "/app/ai-tutor" as const },
  { icon: Users, label: "Community", to: "/app/community" as const },
  { icon: Trophy, label: "Leaderboard", to: "/app/leaderboard" as const },
  { icon: User, label: "Profile", to: "/app/profile" as const },
];

const tap = { scale: 0.96 };
const hoverLift = { y: -6, scale: 1.02 };

function Landing() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      {/* Nav */}
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <motion.nav
          initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: [0.2,0.8,0.2,1] }}
          className="flex w-full max-w-6xl items-center justify-between rounded-full glass-strong px-3 py-2 pl-5"
        >
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div whileHover={{ rotate: 12, scale: 1.1 }} className="grid h-8 w-8 place-items-center rounded-xl" style={{ background: "var(--gradient-aurora)" }}>
              <Sparkles className="h-4 w-4 text-white" />
            </motion.div>
            <span className="text-sm font-semibold tracking-tight">StudentHub</span>
          </Link>
          <div className="hidden items-center gap-1 md:flex">
            {[
              { l: "Features", href: "#features", type: "hash" as const },
              { l: "How it works", href: "#how-it-works", type: "hash" as const },
              { l: "Pricing", to: "/pricing" as const, type: "link" as const },
              { l: "Community", to: "/app/community" as const, type: "link" as const },
              { l: "Dashboard", to: "/app/dashboard" as const, type: "link" as const },
            ].map((item) => item.type === "hash" ? (
              <a key={item.l} href={item.href} className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-surface/60 hover:text-foreground">{item.l}</a>
            ) : (
              <Link key={item.l} to={item.to} className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-surface/60 hover:text-foreground">{item.l}</Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link to="/pricing" className="hidden rounded-full px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground md:inline-block">Pricing</Link>
            <motion.div whileHover={hoverLift} whileTap={tap}>
              <Link to="/app/dashboard" className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:opacity-90">
                Open app <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          </div>
        </motion.nav>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center justify-center px-6 pt-24">
        <Blobs />
        <div className="pointer-events-none absolute inset-0 bg-mesh opacity-70" />
        <div className="pointer-events-none absolute inset-0" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
        }} />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border glass px-3.5 py-1.5 text-xs text-muted-foreground"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            v4.0 — Now with AI Study Coach
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(12px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.9, ease: [0.2,0.8,0.2,1] }}
            className="text-balance text-5xl font-black leading-[1.02] tracking-tighter md:text-7xl lg:text-[92px]"
          >
            The workspace<br />
            <span className="text-gradient">ambitious students</span><br />
            actually love.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
          >
            Courses, assignments, notes, AI tutoring, flashcards, and progress —
            in one impossibly beautiful workspace. Study smarter, not harder.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap justify-center gap-3"
          >
            <motion.div whileHover={hoverLift} whileTap={tap}>
              <Link to="/app/dashboard" className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white shadow-[var(--shadow-glow)] transition" style={{ background: "var(--gradient-aurora)" }}>
                Start studying free <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
            <motion.a whileHover={hoverLift} whileTap={tap} href="#features" className="inline-flex items-center gap-2 rounded-full border border-border glass px-6 py-3 text-sm font-medium transition hover:border-primary/50">
              <Zap className="h-4 w-4" /> See features
            </motion.a>
            <motion.div whileHover={hoverLift} whileTap={tap}>
              <Link to="/pricing" className="inline-flex items-center gap-2 rounded-full border border-border glass px-6 py-3 text-sm font-medium transition hover:border-primary/50">
                View pricing
              </Link>
            </motion.div>
          </motion.div>

          {/* Quick jump grid — every button clickable */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }}
            className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6"
          >
            {quickLinks.map((q, i) => (
              <motion.div key={q.to} whileHover={{ y: -4, scale: 1.05 }} whileTap={tap} transition={{ type: "spring", stiffness: 300, damping: 18 }}>
                <Link to={q.to} className="group flex flex-col items-center gap-1.5 rounded-2xl border border-border bg-surface/40 px-2 py-3 text-[11px] text-muted-foreground transition hover:border-primary/50 hover:bg-surface/70 hover:text-foreground">
                  <q.icon className="h-4 w-4 transition group-hover:text-primary" />
                  {q.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Preview card */}
          <motion.div
            initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.55 }}
            className="relative mx-auto mt-20 max-w-5xl"
          >
            <Link to="/app/dashboard" className="block">
              <motion.div whileHover={{ y: -8, scale: 1.005 }} transition={{ type: "spring", stiffness: 200, damping: 20 }} className="relative overflow-hidden rounded-3xl border border-border glass-strong shadow-[var(--shadow-elegant)]">
                <img src={heroShowcase} alt="StudentHub workspace" width={1600} height={1000} className="h-auto w-full object-cover" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              </motion.div>
            </Link>
            <div className="pointer-events-none absolute -inset-x-20 -bottom-20 h-40 rounded-full bg-primary/40 blur-3xl" />
          </motion.div>
        </div>
      </section>
      {/* legacy mock preview removed */}
      {false && (<>
          <motion.div
            initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.55 }}
            className="relative mx-auto mt-20 max-w-5xl"
          >
            <Link to="/app/dashboard" className="block">
              <motion.div whileHover={{ y: -8, scale: 1.005 }} transition={{ type: "spring", stiffness: 200, damping: 20 }} className="relative overflow-hidden rounded-3xl border border-border glass-strong p-2 shadow-[var(--shadow-elegant)]">
                <div className="grid grid-cols-12 gap-2">
                  <div className="col-span-3 hidden rounded-2xl bg-surface/60 p-4 md:block">
                    <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                      <div className="h-2 w-2 rounded-full bg-pink" />
                      <div className="h-2 w-2 rounded-full bg-warning" />
                      <div className="h-2 w-2 rounded-full bg-success" />
                    </div>
                    {["Dashboard", "Courses", "Assignments", "Notes", "AI Tutor", "Calendar"].map((l, i) => (
                      <div key={l} className={`mb-1 rounded-lg px-2.5 py-2 text-xs ${i === 0 ? "bg-primary/20 text-white" : "text-muted-foreground"}`}>{l}</div>
                    ))}
                  </div>
                  <div className="col-span-12 rounded-2xl bg-surface/40 p-6 md:col-span-9">
                    <div className="mb-6 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Good morning, Alex</div>
                        <div className="mt-1 text-xl font-semibold">You're on a 12-day streak 🔥</div>
                      </div>
                      <div className="hidden gap-2 md:flex">
                        <div className="rounded-full border border-border bg-surface px-3 py-1 text-xs">3 due today</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                      {[
                        { l: "Study hours", v: "4.2h", g: "var(--gradient-cool)" },
                        { l: "Mastery", v: "87%", g: "var(--gradient-warm)" },
                        { l: "Streak", v: "12d", g: "linear-gradient(135deg,#6366F1,#8B5CF6)" },
                        { l: "Focus", v: "94%", g: "linear-gradient(135deg,#22C55E,#06B6D4)" },
                      ].map((s) => (
                        <div key={s.l} className="rounded-2xl border border-border bg-surface p-4">
                          <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{s.l}</div>
                          <div className="mt-1 text-2xl font-bold">{s.v}</div>
                          <div className="mt-3 h-1.5 rounded-full bg-white/5"><div className="h-full w-2/3 rounded-full" style={{ background: s.g }} /></div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 grid gap-3 md:grid-cols-3">
                      {["Linear Algebra", "Organic Chem", "World History"].map((c, i) => (
                        <div key={c} className="rounded-2xl border border-border bg-surface p-4">
                          <div className="mb-2 h-16 rounded-xl" style={{ background: ["var(--gradient-cool)","var(--gradient-warm)","var(--gradient-aurora)"][i] }} />
                          <div className="text-sm font-semibold">{c}</div>
                          <div className="mt-1 text-xs text-muted-foreground">Chapter {i+3} of 12</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
            <div className="pointer-events-none absolute -inset-x-20 -bottom-20 h-40 rounded-full bg-primary/40 blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Brands marquee */}
      <section className="relative py-16">
        <div className="mb-8 text-center text-xs uppercase tracking-[0.25em] text-muted-foreground">Trusted by students at</div>
        <div className="mask-x relative overflow-hidden" style={{ maskImage: "linear-gradient(90deg, transparent, black 15%, black 85%, transparent)" }}>
          <div className="flex w-max animate-marquee gap-16 px-8 text-2xl font-semibold text-muted-foreground/70">
            {[...brands, ...brands].map((b, i) => <span key={i} className="whitespace-nowrap">{b}</span>)}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 md:grid-cols-4">
          {[
            { v: "2.4M+", l: "Active students", to: "/app/community" as const },
            { v: "180+", l: "Countries", to: "/app/leaderboard" as const },
            { v: "4.9★", l: "Average rating", to: "/pricing" as const },
            { v: "12h", l: "Saved per week", to: "/app/dashboard" as const },
          ].map((s, i) => (
            <motion.div key={s.l} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i*0.08 }} whileHover={hoverLift} whileTap={tap}>
              <Link to={s.to} className="gradient-border block rounded-3xl p-6 text-center transition">
                <div className="text-4xl font-black text-gradient md:text-5xl">{s.v}</div>
                <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border glass px-3 py-1 text-xs text-muted-foreground">
              <Sparkles className="h-3 w-3" /> Everything you need
            </div>
            <h2 className="text-4xl font-black tracking-tighter md:text-6xl">One workspace.<br /><span className="text-gradient">Every study tool.</span></h2>
            <p className="mt-5 text-lg text-muted-foreground">Stop stitching together six apps. StudentHub is designed as one continuous surface for how students actually work.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.06, ease: [0.2,0.8,0.2,1] }}
                whileHover={hoverLift} whileTap={tap}
              >
                <Link to={f.to} className="group relative block overflow-hidden rounded-3xl border border-border bg-surface/40 card-hover">
                  <div className="relative h-40 overflow-hidden">
                    <img src={f.image} alt={f.title} loading="lazy" width={768} height={512} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
                    <motion.div whileHover={{ rotate: 8, scale: 1.1 }} className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-2xl shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>
                      <f.icon className="h-5 w-5 text-white" />
                    </motion.div>
                  </div>
                  <div className="p-6 pt-4">
                    <h3 className="text-lg font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs text-primary opacity-0 transition group-hover:opacity-100">
                      Open <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                  <div className="pointer-events-none absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-primary/20 blur-3xl opacity-0 transition group-hover:opacity-100" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline / How it works */}
      <section id="how-it-works" className="relative py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-black tracking-tighter md:text-6xl">A day in your <span className="text-gradient">StudentHub.</span></h2>
          </div>
          <div className="relative">
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/60 via-pink/60 to-cyan/60 md:left-1/2" />
            {timeline.map((t, i) => (
              <motion.div
                key={t.step}
                initial={{ opacity: 0, x: i % 2 ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.2,0.8,0.2,1] }}
                className={`relative mb-12 flex flex-col gap-4 md:flex-row md:items-center ${i % 2 ? "md:flex-row-reverse" : ""}`}
              >
                <div className="absolute left-4 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border-4 border-background md:left-1/2" style={{ background: "var(--gradient-aurora)" }}>
                  <div className="h-2 w-2 rounded-full bg-white" />
                </div>
                <div className="hidden md:block md:w-1/2" />
                <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                  <motion.div whileHover={hoverLift} whileTap={tap}>
                    <Link to={t.to} className="block rounded-3xl border border-border glass p-6 transition hover:border-primary/50">
                      <div className="text-xs font-mono text-primary">{t.step}</div>
                      <h3 className="mt-1 text-xl font-semibold">{t.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
                      <div className="mt-3 inline-flex items-center gap-1 text-xs text-primary">
                        Try it <ArrowRight className="h-3 w-3" />
                      </div>
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 max-w-2xl">
            <h2 className="text-4xl font-black tracking-tighter md:text-6xl">Loved by students <br/><span className="text-gradient">who love their tools.</span></h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={hoverLift} whileTap={tap}
              >
                <Link to="/app/community" className="block rounded-3xl border border-border bg-surface/40 p-7 card-hover">
                  <div className="mb-3 flex gap-0.5 text-warning">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                  </div>
                  <p className="text-lg leading-relaxed">"{t.quote}"</p>
                  <div className="mt-6 flex items-center gap-3">
                    <img src={t.avatar} alt={t.name} loading="lazy" width={80} height={80} className="h-11 w-11 rounded-full object-cover ring-2 ring-primary/40" />
                    <div>
                      <div className="text-sm font-semibold">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 text-center">
            <h2 className="text-4xl font-black tracking-tighter md:text-6xl">Pricing that <span className="text-gradient">respects students.</span></h2>
            <p className="mt-4 text-muted-foreground">Free forever for the core. Upgrade when you're ready.</p>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {plans.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`relative rounded-3xl border p-8 ${p.featured ? "gradient-border ring-glow" : "border-border bg-surface/40"}`}
              >
                {p.featured && <div className="absolute -top-3 left-6 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white" style={{ background: "var(--gradient-aurora)" }}>Most popular</div>}
                <div className="text-sm text-muted-foreground">{p.name}</div>
                <div className="mt-2 flex items-baseline gap-1">
                  <div className="text-5xl font-black tracking-tighter">{p.price}</div>
                  {p.price !== "Free" && p.price !== "Custom" && <div className="text-sm text-muted-foreground">/mo</div>}
                </div>
                <div className="mt-2 text-sm text-muted-foreground">{p.tagline}</div>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" /> {f}
                    </li>
                  ))}
                </ul>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={tap} className="mt-8">
                  <Link to={p.name === "Campus" ? "/pricing" : "/app/dashboard"} className={`inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition ${p.featured ? "text-white shadow-[var(--shadow-glow)]" : "border border-border glass hover:border-primary/50"}`} style={p.featured ? { background: "var(--gradient-aurora)" } : {}}>
                    {p.cta}
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-28">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="mb-10 text-center text-4xl font-black tracking-tighter md:text-5xl">Questions? <span className="text-gradient">Answered.</span></h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <motion.details
                key={f.q}
                initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group rounded-2xl border border-border bg-surface/40 p-5 transition hover:border-primary/40 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-center justify-between text-sm font-medium">
                  {f.q}
                  <span className="grid h-6 w-6 place-items-center rounded-full border border-border text-xs transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative px-6 py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-[40px] border border-border p-14 text-center" style={{ background: "var(--gradient-aurora)" }}
        >
          <div className="pointer-events-none absolute inset-0 bg-mesh opacity-40" />
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
            <Rocket className="relative mx-auto mb-4 h-10 w-10 text-white" />
          </motion.div>
          <h2 className="relative text-4xl font-black tracking-tighter text-white md:text-6xl">Ready to feel unstoppable?</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/80">Join 2.4M students already studying with StudentHub. Free forever.</p>
          <motion.div whileHover={{ scale: 1.06 }} whileTap={tap} className="relative mt-8 inline-block">
            <Link to="/app/dashboard" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition">
              Open StudentHub <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-xl" style={{ background: "var(--gradient-aurora)" }}>
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold">StudentHub</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">The all-in-one workspace built for ambitious students.</p>
          </div>
          {[
            { h: "Product", l: [
              { label: "Features", href: "#features", type: "hash" as const },
              { label: "Pricing", to: "/pricing" as const, type: "link" as const },
              { label: "Dashboard", to: "/app/dashboard" as const, type: "link" as const },
              { label: "AI Tutor", to: "/app/ai-tutor" as const, type: "link" as const },
            ]},
            { h: "Study", l: [
              { label: "Courses", to: "/app/courses" as const, type: "link" as const },
              { label: "Flashcards", to: "/app/flashcards" as const, type: "link" as const },
              { label: "Quiz", to: "/app/quiz" as const, type: "link" as const },
              { label: "Notes", to: "/app/notes" as const, type: "link" as const },
            ]},
            { h: "Account", l: [
              { label: "Profile", to: "/app/profile" as const, type: "link" as const },
              { label: "Settings", to: "/app/settings" as const, type: "link" as const },
              { label: "Community", to: "/app/community" as const, type: "link" as const },
              { label: "Leaderboard", to: "/app/leaderboard" as const, type: "link" as const },
            ]},
          ].map((c) => (
            <div key={c.h}>
              <div className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">{c.h}</div>
              <ul className="space-y-2 text-sm">
                {c.l.map((i) => (
                  <li key={i.label}>
                    {i.type === "hash" ? (
                      <a href={i.href} className="text-foreground/80 transition hover:text-primary">{i.label}</a>
                    ) : (
                      <Link to={i.to} className="text-foreground/80 transition hover:text-primary">{i.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-6xl border-t border-border px-6 pt-6 text-center text-xs text-muted-foreground">
          © 2026 StudentHub. Crafted with obsession.
        </div>
      </footer>
    </div>
  );
}
