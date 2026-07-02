import Link from "next/link";
import {
  Radar,
  Target,
  MessageSquare,
  Flame,
  Calendar,
  ArrowRight,
  Users,
  Zap,
} from "lucide-react";
import { Header } from "@/components/Header";

const features = [
  {
    icon: Target,
    title: "Community Finder",
    description:
      "Find the exact Subreddits, Discords, and forums where your target audience hangs out — with posting rules and content tips.",
  },
  {
    icon: MessageSquare,
    title: "Positioning Engine",
    description:
      "Get scored feedback on your landing page, value proposition, and messaging. Know what's unclear before users bounce.",
  },
  {
    icon: Flame,
    title: "AI Roast",
    description:
      "Brutally honest feedback on your product, website, and copy. No sugarcoating — just actionable fixes.",
  },
  {
    icon: Calendar,
    title: "First 100 Users Plan",
    description:
      "A day-by-day launch roadmap: where to post, what to say, and in what order to reach your first users.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen gradient-radar">
      <Header />

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-accent-muted border border-accent/20 rounded-full px-4 py-1.5 text-sm text-accent mb-6">
          <Zap className="w-4 h-4" />
          Built for the AI-builder era
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
          Build fast.{" "}
          <span className="gradient-text">Find users faster.</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-8">
          You built the product. Now find the users. BuilderRadar tells you
          where to post, how to position, and gives you a launch plan — in
          minutes, not weeks.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/analyze"
            className="bg-accent hover:bg-accent-hover text-white font-semibold px-8 py-3 rounded-lg transition-colors flex items-center gap-2 text-lg"
          >
            <Radar className="w-5 h-5" />
            Start Free Analysis
          </Link>
          <span className="text-sm text-muted">3 free analyses · No signup required</span>
        </div>
      </section>

      {/* Problem */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-card border border-card-border rounded-2xl p-8 sm:p-12">
          <h2 className="text-2xl font-bold mb-4 text-center">
            The problem isn&apos;t building anymore.
          </h2>
          <p className="text-muted text-center text-lg mb-8">
            With Cursor, Lovable, and AI tools, anyone can ship an MVP in days.
            But then comes the hard part:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              "Where is my target audience?",
              "Which communities should I post in?",
              "How do I position my product?",
              "How do I get my first 10, 50, 100 users?",
            ].map((q) => (
              <div
                key={q}
                className="flex items-center gap-3 bg-background/50 rounded-lg px-4 py-3"
              >
                <span className="text-danger text-lg">?</span>
                <span className="text-foreground/80">{q}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-accent font-medium mt-8">
            BuilderRadar answers all of these. In one analysis.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Not another AI content tool.
          <br />
          <span className="text-muted font-normal text-2xl">
            A user acquisition co-pilot.
          </span>
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card border border-card-border rounded-xl p-6 hover:border-accent/30 transition-colors"
            >
              <feature.icon className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">How it works</h2>
        <div className="grid sm:grid-cols-3 gap-8">
          {[
            {
              step: "1",
              title: "Describe your product",
              desc: "Name, description, target audience, and optional website URL.",
            },
            {
              step: "2",
              title: "Get your report",
              desc: "Communities, positioning scores, AI roast, and launch plan — in 60 seconds.",
            },
            {
              step: "3",
              title: "Find your users",
              desc: "Follow the plan. Post in the right communities. Get your first users.",
            },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-12 h-12 rounded-full bg-accent text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof placeholder */}
      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="bg-card border border-card-border rounded-2xl p-8 text-center">
          <Users className="w-10 h-10 text-accent mx-auto mb-4" />
          <p className="text-lg font-medium mb-2">
            &ldquo;We don&apos;t write your marketing. We find your users.&rdquo;
          </p>
          <p className="text-muted text-sm">
            Built for indie hackers, solo founders, and AI builders who ship fast
            but struggle with distribution.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Stop building. Start finding users.
        </h2>
        <p className="text-muted mb-8">
          Your first analysis is free. No credit card. No signup.
        </p>
        <Link
          href="/analyze"
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold px-8 py-3 rounded-lg transition-colors text-lg"
        >
          Analyze My Product
          <ArrowRight className="w-5 h-5" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-card-border py-8 text-center text-sm text-muted">
        <p>
          BuilderRadar — From Product to First Users
        </p>
      </footer>
    </div>
  );
}
