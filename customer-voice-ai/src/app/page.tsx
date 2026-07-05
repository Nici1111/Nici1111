import Link from "next/link";
import {
  ArrowRight,
  Ear,
  Radar,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { HubHeader } from "@/components/ProductRadarHeader";

const apps = [
  {
    id: "voice",
    name: "Customer's Voice",
    tagline: "Stop guessing. Listen to your users.",
    description:
      "Sammelt Feedback aus App Store, Google Play, Reddit, X und CSV — und sagt dir, was du als Nächstes bauen sollst. Sentiment, Top Features, Probleme und wöchentliche Reports in einem Dashboard.",
    icon: Ear,
    color: "accent",
    href: "/onboarding",
    cta: "Start Customer's Voice",
    features: [
      "5 Feedback-Quellen",
      "AI-Kategorisierung & Sentiment",
      "\"What to Build Next\"",
      "Weekly Reports",
    ],
    pricing: [
      { tier: "Free", price: "0", period: "", details: "1 Projekt · 100 Feedback/Monat" },
      { tier: "Pro", price: "19", period: "/Mo", details: "Unbegrenzt · AI Reports · Trends", highlight: true },
      { tier: "Business", price: "49", period: "/Mo", details: "5 Projekte · Team · Export" },
    ],
  },
  {
    id: "launch",
    name: "BuilderRadar",
    tagline: "Build fast. Find users faster.",
    description:
      "Findet Communities, bewertet dein Positioning, liefert ehrliches AI-Feedback und erstellt einen konkreten 14-Tage-Plan für deine ersten 100 Nutzer. Für Gründer, die gebaut haben — und jetzt Nutzer brauchen.",
    icon: Radar,
    color: "launch",
    href: "/launch/analyze",
    cta: "Start BuilderRadar",
    features: [
      "Community Finder (30+ Quellen)",
      "Positioning Engine",
      "AI Roast",
      "First 100 Users Plan",
    ],
    pricing: [
      { tier: "Free", price: "0", period: "", details: "3 Analysen (lifetime)" },
      { tier: "Pro", price: "14", period: "/Mo", details: "20 Analysen · Reports · Export", highlight: true },
      { tier: "Premium", price: "29", period: "/Mo", details: "Unbegrenzt · Launch Planner" },
    ],
  },
];

export default function ProductRadarHomePage() {
  return (
    <div className="min-h-screen gradient-hero">
      <HubHeader />

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 pt-16 pb-12 text-center">
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight mb-4">
          Product<span className="gradient-text">Radar</span>
        </h1>
        <p className="text-xl sm:text-2xl text-muted max-w-2xl mx-auto mb-4">
          Find users. Listen to them. Build what matters.
        </p>
        <p className="text-base text-muted/80 max-w-xl mx-auto">
          ProductRadar besteht aus zwei Apps für Solo-Founder und SaaS-Teams —
          von Launch bis Product-Market Fit.
        </p>
      </section>

      {/* Two Apps */}
      <section id="apps" className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">Zwei Apps. Eine Plattform.</h2>
          <p className="text-muted">
            Nutze beide zusammen — oder starte mit der App, die du gerade brauchst.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {apps.map((app) => {
            const Icon = app.icon;
            const isLaunch = app.color === "launch";
            return (
              <div
                key={app.id}
                className={`bg-card border rounded-2xl p-8 flex flex-col ${
                  isLaunch ? "border-launch/30" : "border-accent/30"
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isLaunch ? "bg-launch-muted text-launch" : "bg-accent-muted text-accent"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{app.name}</h3>
                    <p className={`text-sm ${isLaunch ? "text-launch" : "text-accent"}`}>
                      {app.tagline}
                    </p>
                  </div>
                </div>

                <p className="text-muted leading-relaxed mb-6">{app.description}</p>

                <ul className="space-y-2 mb-8 flex-1">
                  {app.features.map((f) => (
                    <li key={f} className="text-sm flex items-center gap-2">
                      <span className={isLaunch ? "text-launch" : "text-accent"}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Pricing per app */}
                <div id={app.id === "voice" ? "pricing" : undefined} className="mb-6">
                  <p className="text-xs uppercase tracking-wide text-muted mb-3">Preise</p>
                  <div className="grid grid-cols-3 gap-2">
                    {app.pricing.map((plan) => (
                      <div
                        key={plan.tier}
                        className={`rounded-lg border p-3 text-center ${
                          plan.highlight
                            ? isLaunch
                              ? "border-launch bg-launch-muted"
                              : "border-accent bg-accent-muted"
                            : "border-card-border"
                        }`}
                      >
                        <p className="text-xs text-muted">{plan.tier}</p>
                        <p className="text-lg font-bold mt-0.5">
                          €{plan.price}
                          <span className="text-xs font-normal text-muted">{plan.period}</span>
                        </p>
                        <p className="text-[10px] text-muted mt-1 leading-tight">{plan.details}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={app.href}
                  className={`inline-flex items-center justify-center gap-2 font-semibold py-3 px-6 rounded-lg transition-colors ${
                    isLaunch
                      ? "bg-launch hover:opacity-90 text-white"
                      : "bg-accent hover:bg-accent-hover text-white"
                  }`}
                >
                  {app.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bundle */}
      <section className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-card border border-card-border rounded-2xl p-8 text-center">
          <Sparkles className="w-8 h-8 text-accent mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">ProductRadar Bundle</h2>
          <p className="text-muted text-sm mb-4">
            Beide Apps zusammen — ein Abo, voller Zugriff auf Launch & Voice.
          </p>
          <p className="text-4xl font-bold mb-1">
            €29<span className="text-lg text-muted font-normal">/Mo</span>
          </p>
          <p className="text-sm text-muted mb-6">Pro · BuilderRadar + Customer&apos;s Voice</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/onboarding"
              className="bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-lg text-sm font-medium"
            >
              Mit Voice starten
            </Link>
            <Link
              href="/launch/analyze"
              className="bg-launch hover:opacity-90 text-white px-6 py-2.5 rounded-lg text-sm font-medium"
            >
              Mit BuilderRadar starten
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center mb-10">Der Gründer-Journey</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            {
              step: "1",
              icon: Radar,
              title: "Launch",
              desc: "BuilderRadar findet Communities und erstellt deinen Launch-Plan.",
            },
            {
              step: "2",
              icon: Users,
              title: "Grow",
              desc: "Erste Nutzer kommen — Feedback strömt aus allen Kanälen.",
            },
            {
              step: "3",
              icon: Target,
              title: "Build",
              desc: "Customer's Voice sagt dir, was du als Nächstes bauen sollst.",
            },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-10 h-10 rounded-full bg-accent-muted text-accent font-bold flex items-center justify-center mx-auto mb-3">
                {item.step}
              </div>
              <item.icon className="w-6 h-6 text-muted mx-auto mb-2" />
              <h3 className="font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-card-border py-8 text-center text-sm text-muted">
        <p className="font-medium text-foreground mb-1">ProductRadar</p>
        <p>Customer&apos;s Voice + BuilderRadar · From launch to product-market fit</p>
        <Link href="/canvas" className="text-accent hover:underline mt-2 inline-block">
          Business Model Canvas →
        </Link>
      </footer>
    </div>
  );
}
