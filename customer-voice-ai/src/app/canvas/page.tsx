"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  LayoutGrid,
  RotateCcw,
  Save,
} from "lucide-react";
import { Header } from "@/components/Header";

interface CanvasBlock {
  id: string;
  title: string;
  subtitle: string;
  color: string;
  defaultContent: string;
}

const CANVAS_BLOCKS: CanvasBlock[] = [
  {
    id: "key_partners",
    title: "Key Partners",
    subtitle: "Who helps you deliver value?",
    color: "border-blue-500/30 bg-blue-500/5",
    defaultContent:
      "• OpenAI (AI analysis API)\n• Apple (App Store RSS feeds)\n• Reddit (public API)\n• Vercel (hosting)\n• Supabase (database & auth)\n• Stripe (payments, later)\n• Integration partners: Zendesk, Intercom, Discord",
  },
  {
    id: "key_activities",
    title: "Key Activities",
    subtitle: "What must you do well?",
    color: "border-purple-500/30 bg-purple-500/5",
    defaultContent:
      "• Feedback data collection & sync\n• AI-powered sentiment & category analysis\n• Theme clustering & trend detection\n• Product recommendation engine\n• Weekly report generation\n• Community database curation\n• Customer onboarding & support",
  },
  {
    id: "key_resources",
    title: "Key Resources",
    subtitle: "What assets do you need?",
    color: "border-purple-500/30 bg-purple-500/5",
    defaultContent:
      "• AI/ML pipeline (GPT-4o-mini)\n• Curated feedback categorization models\n• Developer team (1-2 founders)\n• Cloud infrastructure (Vercel + Supabase)\n• Growing feedback dataset (moat)\n• Brand & domain\n• Customer relationships",
  },
  {
    id: "value_propositions",
    title: "Value Propositions",
    subtitle: "What value do you deliver?",
    color: "border-accent/30 bg-accent/5",
    defaultContent:
      "• Turn scattered feedback into clear product decisions\n• \"What should we build next?\" — answered automatically\n• Save 5-10 hours/week of manual feedback review\n• Catch churn-causing bugs before they escalate\n• Weekly AI reports with prioritized action items\n• Cheaper than Productboard, smarter than spreadsheets\n\nTagline: \"Stop guessing. Listen to your users.\"",
  },
  {
    id: "customer_relationships",
    title: "Customer Relationships",
    subtitle: "How do you interact?",
    color: "border-green-500/30 bg-green-500/5",
    defaultContent:
      "• Self-service onboarding (PLG)\n• Automated weekly email reports\n• In-app insights & recommendations\n• Community support (Discord/Slack)\n• Documentation & tutorials\n• Personal onboarding for Business tier\n• Build-in-public transparency",
  },
  {
    id: "channels",
    title: "Channels",
    subtitle: "How do you reach customers?",
    color: "border-green-500/30 bg-green-500/5",
    defaultContent:
      "• Product Hunt launch\n• r/SaaS, r/ProductManagement, r/indiehackers\n• Twitter/X #buildinpublic\n• SEO: \"app store review analysis\", \"customer feedback AI\"\n• Content: \"What 1000 reviews taught us about X\"\n• Integration marketplaces (Zendesk, etc.)\n• Word of mouth from weekly reports",
  },
  {
    id: "customer_segments",
    title: "Customer Segments",
    subtitle: "Who do you create value for?",
    color: "border-yellow-500/30 bg-yellow-500/5",
    defaultContent:
      "Primary:\n• SaaS startups (5-50 employees)\n• Solo founders / Indie Hackers with apps\n• Product Managers at small teams\n\nSecondary:\n• App developers (iOS/Android)\n• AI builders with user-facing products\n• Agencies managing multiple products\n\nNOT targeting (yet):\n• Enterprise (100+ employees)\n• Non-tech businesses",
  },
  {
    id: "cost_structure",
    title: "Cost Structure",
    subtitle: "What are your main costs?",
    color: "border-red-500/30 bg-red-500/5",
    defaultContent:
      "Fixed:\n• Vercel hosting: ~€20/mo\n• Supabase: ~€25/mo\n• Domain & tools: ~€20/mo\n\nVariable:\n• OpenAI API: ~€0.02/feedback item\n• At 1000 items/mo: ~€20\n• At 10,000 items/mo: ~€200\n\nTotal MVP: ~€65-85/mo\nAt scale (500 customers): ~€500-1000/mo infra",
  },
  {
    id: "revenue_streams",
    title: "Revenue Streams",
    subtitle: "How do you make money?",
    color: "border-emerald-500/30 bg-emerald-500/5",
    defaultContent:
      "Freemium SaaS:\n\n• Free: €0 — 1 project, 100 feedback/mo\n• Pro: €19/mo — unlimited, AI reports, trends\n• Business: €49/mo — 5 projects, team, export\n\nFuture:\n• API access: usage-based\n• White-label for agencies\n• Enterprise: custom pricing\n\nTarget: 150 Pro + 20 Business = €3,830 MRR (Month 12)",
  },
];

const STORAGE_KEY = "cvai_business_model_canvas";

export default function BusinessModelCanvasPage() {
  const [contents, setContents] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [activeBlock, setActiveBlock] = useState<string | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setContents(JSON.parse(stored));
        return;
      } catch {
        // fall through to defaults
      }
    }
    const defaults: Record<string, string> = {};
    for (const block of CANVAS_BLOCKS) {
      defaults[block.id] = block.defaultContent;
    }
    setContents(defaults);
  }, []);

  const updateBlock = (id: string, value: string) => {
    setContents((prev) => ({ ...prev, [id]: value }));
    setSaved(false);
  };

  const save = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(contents));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }, [contents]);

  const reset = () => {
    const defaults: Record<string, string> = {};
    for (const block of CANVAS_BLOCKS) {
      defaults[block.id] = block.defaultContent;
    }
    setContents(defaults);
    localStorage.removeItem(STORAGE_KEY);
    setSaved(false);
  };

  const exportCanvas = () => {
    const data = CANVAS_BLOCKS.map((block) => ({
      section: block.title,
      content: contents[block.id] ?? block.defaultContent,
    }));
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "customer-voice-ai-business-model.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const getBlock = (id: string) => CANVAS_BLOCKS.find((b) => b.id === id)!;

  return (
    <div className="min-h-screen gradient-hero">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
          <div>
            <Link
              href="/"
              className="text-sm text-muted hover:text-foreground flex items-center gap-1 mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <div className="flex items-center gap-3">
              <LayoutGrid className="w-8 h-8 text-accent" />
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">Business Model Canvas</h1>
                <p className="text-muted text-sm mt-1">
                  Customer Voice AI — Click any block to edit. Auto-saves locally.
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={reset}
              className="bg-card border border-card-border hover:border-accent/50 px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
            <button
              onClick={exportCanvas}
              className="bg-card border border-card-border hover:border-accent/50 px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export JSON
            </button>
            <button
              onClick={save}
              className="bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 transition-colors"
            >
              <Save className="w-4 h-4" />
              {saved ? "Saved!" : "Save"}
            </button>
          </div>
        </div>

        {/* Classic BMC Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 mb-2">
          {/* Row 1 */}
          <CanvasBlockCard
            block={getBlock("key_partners")}
            content={contents.key_partners ?? ""}
            isActive={activeBlock === "key_partners"}
            onActivate={() => setActiveBlock("key_partners")}
            onDeactivate={() => setActiveBlock(null)}
            onChange={(v) => updateBlock("key_partners", v)}
            className="md:row-span-2"
          />
          <CanvasBlockCard
            block={getBlock("key_activities")}
            content={contents.key_activities ?? ""}
            isActive={activeBlock === "key_activities"}
            onActivate={() => setActiveBlock("key_activities")}
            onDeactivate={() => setActiveBlock(null)}
            onChange={(v) => updateBlock("key_activities", v)}
          />
          <CanvasBlockCard
            block={getBlock("value_propositions")}
            content={contents.value_propositions ?? ""}
            isActive={activeBlock === "value_propositions"}
            onActivate={() => setActiveBlock("value_propositions")}
            onDeactivate={() => setActiveBlock(null)}
            onChange={(v) => updateBlock("value_propositions", v)}
            className="md:row-span-2"
          />
          <CanvasBlockCard
            block={getBlock("customer_relationships")}
            content={contents.customer_relationships ?? ""}
            isActive={activeBlock === "customer_relationships"}
            onActivate={() => setActiveBlock("customer_relationships")}
            onDeactivate={() => setActiveBlock(null)}
            onChange={(v) => updateBlock("customer_relationships", v)}
          />
          <CanvasBlockCard
            block={getBlock("customer_segments")}
            content={contents.customer_segments ?? ""}
            isActive={activeBlock === "customer_segments"}
            onActivate={() => setActiveBlock("customer_segments")}
            onDeactivate={() => setActiveBlock(null)}
            onChange={(v) => updateBlock("customer_segments", v)}
            className="md:row-span-2"
          />

          {/* Row 2 */}
          <CanvasBlockCard
            block={getBlock("key_resources")}
            content={contents.key_resources ?? ""}
            isActive={activeBlock === "key_resources"}
            onActivate={() => setActiveBlock("key_resources")}
            onDeactivate={() => setActiveBlock(null)}
            onChange={(v) => updateBlock("key_resources", v)}
          />
          <CanvasBlockCard
            block={getBlock("channels")}
            content={contents.channels ?? ""}
            isActive={activeBlock === "channels"}
            onActivate={() => setActiveBlock("channels")}
            onDeactivate={() => setActiveBlock(null)}
            onChange={(v) => updateBlock("channels", v)}
          />
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <CanvasBlockCard
            block={getBlock("cost_structure")}
            content={contents.cost_structure ?? ""}
            isActive={activeBlock === "cost_structure"}
            onActivate={() => setActiveBlock("cost_structure")}
            onDeactivate={() => setActiveBlock(null)}
            onChange={(v) => updateBlock("cost_structure", v)}
          />
          <CanvasBlockCard
            block={getBlock("revenue_streams")}
            content={contents.revenue_streams ?? ""}
            isActive={activeBlock === "revenue_streams"}
            onActivate={() => setActiveBlock("revenue_streams")}
            onDeactivate={() => setActiveBlock(null)}
            onChange={(v) => updateBlock("revenue_streams", v)}
          />
        </div>

        <p className="text-center text-xs text-muted mt-6">
          Based on the Business Model Canvas by Alexander Osterwalder · Pre-filled for Customer Voice AI
        </p>
      </main>
    </div>
  );
}

function CanvasBlockCard({
  block,
  content,
  isActive,
  onActivate,
  onDeactivate,
  onChange,
  className = "",
}: {
  block: CanvasBlock;
  content: string;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  onChange: (value: string) => void;
  className?: string;
}) {
  return (
    <div
      className={`border rounded-xl p-4 transition-all cursor-pointer hover:shadow-lg hover:shadow-accent/5 ${block.color} ${
        isActive ? "ring-2 ring-accent" : ""
      } ${className}`}
      onClick={() => !isActive && onActivate()}
    >
      <h3 className="font-semibold text-sm mb-0.5">{block.title}</h3>
      <p className="text-xs text-muted mb-3">{block.subtitle}</p>

      {isActive ? (
        <textarea
          autoFocus
          value={content}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onDeactivate}
          className="w-full bg-background/80 border border-card-border rounded-lg p-3 text-sm min-h-[160px] resize-y focus:outline-none focus:ring-2 focus:ring-accent/50"
          onClick={(e) => e.stopPropagation()}
        />
      ) : (
        <div className="text-sm text-foreground/80 whitespace-pre-line leading-relaxed min-h-[100px]">
          {content || block.defaultContent}
        </div>
      )}
    </div>
  );
}
