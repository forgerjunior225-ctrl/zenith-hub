import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowLeft, Sparkles } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({ meta: [{ title: "Pricing — StudentHub" }, { name: "description", content: "Free forever for the core. Upgrade when you're ready." }] }),
  component: Pricing,
});

const plans = [
  { name: "Starter", price: "$0", tagline: "Get organized, free forever.", features: ["3 courses","Basic AI tutor (50 msgs/mo)","Notes & flashcards","Community access","Mobile app"], cta: "Get started" },
  { name: "Pro", price: "$12", tagline: "For serious students.", features: ["Unlimited courses","Unlimited AI tutor","Advanced analytics","Priority support","Custom themes","Offline mode"], cta: "Start free trial", featured: true },
  { name: "Campus", price: "Custom", tagline: "For universities & teams.", features: ["Everything in Pro","SSO & admin console","Shared workspaces","Dedicated success manager","SLA & compliance","Custom integrations"], cta: "Contact sales" },
];

function Pricing() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 bg-mesh opacity-40"/>
      <div className="relative mx-auto max-w-6xl px-6 py-16">
        <Link to="/" className="mb-8 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-3.5 w-3.5"/> Back to home</Link>
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border glass px-3 py-1 text-xs text-muted-foreground"><Sparkles className="h-3 w-3"/> Simple pricing</div>
          <h1 className="text-5xl font-black tracking-tighter md:text-7xl">Pricing that <br/><span className="text-gradient">respects students.</span></h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Free forever for the essentials. Upgrade only if you need more.</p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className={`relative rounded-3xl border p-8 ${p.featured ? "gradient-border ring-glow" : "border-border bg-surface/40"}`}>
              {p.featured && <div className="absolute -top-3 left-6 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white" style={{ background: "var(--gradient-aurora)" }}>Most popular</div>}
              <div className="text-sm text-muted-foreground">{p.name}</div>
              <div className="mt-2 flex items-baseline gap-1">
                <div className="text-5xl font-black tracking-tighter">{p.price}</div>
                {p.price !== "$0" && p.price !== "Custom" && <div className="text-sm text-muted-foreground">/mo</div>}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{p.tagline}</div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success"/> {f}</li>
                ))}
              </ul>
              <Link to="/app/dashboard" className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition ${p.featured ? "text-white shadow-[var(--shadow-glow)]" : "border border-border glass hover:border-primary/50"}`} style={p.featured ? { background: "var(--gradient-aurora)" } : {}}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center text-xs text-muted-foreground">All prices in USD. Student discounts available at checkout.</div>
      </div>
    </div>
  );
}
