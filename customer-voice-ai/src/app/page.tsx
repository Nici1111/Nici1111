import Link from "next/link";
import {
  Ear,
  ArrowRight,
  BarChart3,
  Brain,
  MessageSquare,
  RefreshCw,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { Header } from "@/components/Header";

const features = [
  {
    icon: RefreshCw,
    title: "Multi-Source Sync",
    description:
      "Automatically pull feedback from App Store reviews and Reddit communities. More sources coming soon.",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description:
      "Every piece of feedback is categorized, sentiment-scored, and clustered into actionable themes.",
  },
  {
    icon: Target,
    title: "What to Build Next",
    description:
      'Get a clear AI recommendation: "Build Dark Mode first" — backed by real user data.',
  },
  {
    icon: BarChart3,
    title: "Trend Dashboard",
    description:
      "Track sentiment over time, top feature requests, and critical problems in one view.",
  },
  {
    icon: MessageSquare,
    title: "Weekly Reports",
    description:
      "Automated weekly digest with new requests, problems, and prioritized action items.",
  },
  {
    icon: Sparkles,
    title: "Product Insights",
    description:
      'Not just data — insights like "Login issues are your #1 churn driver."',
  },
];

const pricing = [
  {
    name: "Free",
    price: "0",
    features: ["1 project", "100 feedback items/month", "Basic dashboard", "AI categorization"],
  },
  {
    name: "Pro",
    price: "19",
    popular: true,
    features: [
      "1 project",
      "Unlimited feedback",
      "AI reports & insights",
      "Weekly email reports",
      "Trend analysis",
    ],
  },
  {
    name: "Business",
    price: "49",
    features: [
      "5 projects",
      "Team access (3 seats)",
      "Advanced reports",
      "Export & API access",
      "Priority support",
    ],
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen gradient-hero">
      <Header />

      <section className="max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-accent-muted border border-accent/20 rounded-full px-4 py-1.5 text-sm text-accent mb-6">
          <Zap className="w-4 h-4" />
          B2B SaaS · AI-Powered Product Intelligence
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
          Stop guessing.{" "}
          <span className="gradient-text">Listen to your users.</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-8">
          Customer Voice AI collects feedback from App Store, Reddit, and more —
          then tells you exactly what to build next.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/onboarding"
            className="bg-accent hover:bg-accent-hover text-white font-semibold px-8 py-3 rounded-lg transition-colors flex items-center gap-2 text-lg"
          >
            <Ear className="w-5 h-5" />
            Start Free
          </Link>
          <Link
            href="/canvas"
            className="text-muted hover:text-foreground px-6 py-3 text-sm transition-colors"
          >
            View Business Model Canvas →
          </Link>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-3 gap-6 text-center">
          {[
            { stat: "7", label: "Feedback categories" },
            { stat: "2", label: "Data sources (MVP)" },
            { stat: "60s", label: "To first insight" },
          ].map((item) => (
            <div key={item.label} className="bg-card border border-card-border rounded-xl p-6">
              <p className="text-3xl font-bold text-accent mb-1">{item.stat}</p>
              <p className="text-sm text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          From feedback chaos to clear decisions
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card border border-card-border rounded-xl p-6 hover:border-accent/30 transition-colors"
            >
              <feature.icon className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Simple pricing</h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {pricing.map((plan) => (
            <div
              key={plan.name}
              className={`bg-card border rounded-xl p-6 ${
                plan.popular ? "border-accent ring-1 ring-accent/30" : "border-card-border"
              }`}
            >
              {plan.popular && (
                <span className="text-xs bg-accent text-white px-2 py-0.5 rounded-full">
                  Popular
                </span>
              )}
              <h3 className="text-lg font-semibold mt-2">{plan.name}</h3>
              <p className="text-3xl font-bold mt-2">
                €{plan.price}
                <span className="text-sm text-muted font-normal">/mo</span>
              </p>
              <ul className="mt-4 space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm text-muted flex items-center gap-2">
                    <span className="text-accent">✓</span> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to hear your customers?</h2>
        <p className="text-muted mb-8">Free plan includes 100 feedback items. No credit card.</p>
        <Link
          href="/onboarding"
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold px-8 py-3 rounded-lg transition-colors text-lg"
        >
          Create Your First Project
          <ArrowRight className="w-5 h-5" />
        </Link>
      </section>

      <footer className="border-t border-card-border py-8 text-center text-sm text-muted">
        Customer Voice AI — Turn customer feedback into product decisions
      </footer>
    </div>
  );
}
