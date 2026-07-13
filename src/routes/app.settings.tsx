import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "../components/AppShell";
import { useState } from "react";
import { toast } from "sonner";
import { User, Palette, Bell, Shield, Globe, Trash2, Check } from "lucide-react";

export const Route = createFileRoute("/app/settings")({
  head: () => ({ meta: [{ title: "Settings — StudentHub" }] }),
  component: Settings,
});

const tabs = [
  { k: "account", l: "Account", i: User },
  { k: "appearance", l: "Appearance", i: Palette },
  { k: "notifications", l: "Notifications", i: Bell },
  { k: "privacy", l: "Privacy & Security", i: Shield },
  { k: "language", l: "Language & Region", i: Globe },
] as const;

const accents = [
  { n: "Indigo", c: "#6366F1" },
  { n: "Violet", c: "#8B5CF6" },
  { n: "Pink", c: "#EC4899" },
  { n: "Cyan", c: "#06B6D4" },
  { n: "Green", c: "#22C55E" },
  { n: "Amber", c: "#F59E0B" },
];

function Settings() {
  const [tab, setTab] = useState<typeof tabs[number]["k"]>("account");
  const [accent, setAccent] = useState("#6366F1");
  const [notif, setNotif] = useState({ email: true, push: true, weekly: false, marketing: false });

  return (
    <>
      <PageHeader eyebrow="Preferences" title="Settings" />

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <nav className="space-y-1">
          {tabs.map((t) => (
            <button key={t.k} onClick={() => setTab(t.k)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${tab === t.k ? "bg-primary/20 text-white" : "text-muted-foreground hover:bg-surface"}`}>
              <t.i className="h-4 w-4"/> {t.l}
            </button>
          ))}
        </nav>

        <div className="rounded-3xl border border-border bg-surface/40 p-8">
          {tab === "account" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold">Account details</h2>
                <p className="text-sm text-muted-foreground">Update your personal information.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Full name" defaultValue="Alex Rivera"/>
                <Field label="Username" defaultValue="alex.rivera"/>
                <Field label="Email" defaultValue="alex@studenthub.com"/>
                <Field label="School" defaultValue="Stanford University"/>
              </div>
              <div className="flex justify-end gap-2">
                <button className="rounded-full border border-border bg-surface px-4 py-2 text-sm">Cancel</button>
                <button onClick={() => toast.success("Saved")} className="rounded-full px-4 py-2 text-sm font-medium text-white shadow-[var(--shadow-glow)]" style={{ background: "var(--gradient-aurora)" }}>Save changes</button>
              </div>
              <div className="mt-6 rounded-2xl border border-destructive/30 bg-destructive/10 p-5">
                <div className="flex items-start gap-3">
                  <Trash2 className="mt-1 h-4 w-4 text-destructive"/>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-destructive">Delete account</div>
                    <div className="text-xs text-muted-foreground">Permanently delete your account and all data. This cannot be undone.</div>
                  </div>
                  <button className="rounded-full border border-destructive/40 bg-destructive/20 px-4 py-2 text-xs text-destructive">Delete</button>
                </div>
              </div>
            </div>
          )}

          {tab === "appearance" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold">Appearance</h2>
                <p className="text-sm text-muted-foreground">Customize how StudentHub looks.</p>
              </div>
              <div>
                <div className="mb-2 text-sm font-medium">Theme</div>
                <div className="grid grid-cols-3 gap-3">
                  {[{n:"Dark",active:true},{n:"Light",active:false},{n:"Auto",active:false}].map((t) => (
                    <button key={t.n} className={`rounded-2xl border p-4 text-center text-sm ${t.active?"border-primary bg-primary/10":"border-border bg-surface/60"}`}>{t.n}</button>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-2 text-sm font-medium">Accent color</div>
                <div className="flex flex-wrap gap-2">
                  {accents.map((a) => (
                    <button key={a.n} onClick={() => setAccent(a.c)} className={`grid h-12 w-12 place-items-center rounded-2xl ring-offset-2 ring-offset-background ${accent === a.c ? "ring-2 ring-white" : ""}`} style={{ background: a.c }}>
                      {accent === a.c && <Check className="h-4 w-4 text-white"/>}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "notifications" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold">Notifications</h2>
                <p className="text-sm text-muted-foreground">Choose what you hear about.</p>
              </div>
              {Object.entries({
                email: "Email notifications",
                push: "Push notifications",
                weekly: "Weekly digest",
                marketing: "Product updates",
              }).map(([k, l]) => (
                <div key={k} className="flex items-center justify-between rounded-2xl border border-border bg-surface/60 px-4 py-3">
                  <div className="text-sm">{l}</div>
                  <button onClick={() => setNotif((n) => ({ ...n, [k]: !n[k as keyof typeof n] }))}
                    className={`relative h-6 w-11 rounded-full transition ${notif[k as keyof typeof notif] ? "bg-primary" : "bg-white/10"}`}>
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition ${notif[k as keyof typeof notif] ? "left-5" : "left-0.5"}`}/>
                  </button>
                </div>
              ))}
            </div>
          )}

          {tab === "privacy" && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold">Privacy & Security</h2>
                <p className="text-sm text-muted-foreground">Keep your account safe.</p>
              </div>
              <Field label="Current password" type="password"/>
              <Field label="New password" type="password"/>
              <div className="rounded-2xl border border-border bg-surface/60 p-4">
                <div className="text-sm font-medium">Two-factor authentication</div>
                <div className="mt-1 text-xs text-muted-foreground">Add a second layer of security to your account.</div>
                <button className="mt-3 rounded-full border border-border bg-surface px-4 py-1.5 text-xs">Enable 2FA</button>
              </div>
            </div>
          )}

          {tab === "language" && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold">Language & Region</h2>
              </div>
              <Select label="Language" options={["English","Français","Español","Deutsch","日本語"]}/>
              <Select label="Time zone" options={["GMT+0 · London","GMT-8 · San Francisco","GMT+1 · Paris","GMT+9 · Tokyo"]}/>
              <Select label="Week starts on" options={["Monday","Sunday"]}/>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Field({ label, defaultValue, type = "text" }: { label: string; defaultValue?: string; type?: string }) {
  return (
    <label className="block">
      <div className="mb-1.5 text-xs text-muted-foreground">{label}</div>
      <input type={type} defaultValue={defaultValue} className="w-full rounded-xl border border-border bg-surface/60 px-3.5 py-2.5 text-sm outline-none focus:border-primary"/>
    </label>
  );
}

function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="block">
      <div className="mb-1.5 text-xs text-muted-foreground">{label}</div>
      <select className="w-full rounded-xl border border-border bg-surface/60 px-3.5 py-2.5 text-sm outline-none focus:border-primary">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}
