"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Radar, Sparkles } from "lucide-react";
import { getCredits, saveReport, useCredit } from "@/lib/launch/storage";
import type { ProductInput } from "@/lib/launch/types";

const STEPS = [
  "Scanning communities...",
  "Analyzing positioning...",
  "Preparing your roast...",
  "Building launch plan...",
  "Finalizing report...",
];

export function AnalyzeForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [credits] = useState(() => getCredits());
  const [form, setForm] = useState<ProductInput>({
    productName: "",
    description: "",
    targetAudience: "",
    website: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (credits <= 0) {
      setError("No credits remaining. Upgrade to Pro for unlimited analyses.");
      return;
    }

    setLoading(true);

    const stepInterval = setInterval(() => {
      setStep((s) => Math.min(s + 1, STEPS.length - 1));
    }, 2000);

    try {
      const res = await fetch("/api/launch/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Analysis failed");
      }

      const report = await res.json();
      useCredit();
      saveReport(report);
      router.push(`/launch/report/${report.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
      clearInterval(stepInterval);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-6">
        <div className="relative">
          <Radar className="w-16 h-16 text-launch animate-spin" style={{ animationDuration: "3s" }} />
          <div className="absolute inset-0 rounded-full bg-launch/20 animate-pulse-glow" />
        </div>
        <div className="text-center">
          <p className="text-lg font-medium mb-2">{STEPS[step]}</p>
          <p className="text-sm text-muted">Analyzing {form.productName}...</p>
        </div>
        <div className="w-64 h-1 bg-card-border rounded-full overflow-hidden">
          <div
            className="h-full bg-launch transition-all duration-1000 rounded-full"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-semibold">Tell us about your product</h2>
        <span className="text-sm text-muted">
          <Sparkles className="w-4 h-4 inline mr-1 text-launch" />
          {credits} free {credits === 1 ? "analysis" : "analyses"} left
        </span>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Product Name *</label>
        <input
          type="text"
          required
          value={form.productName}
          onChange={(e) => setForm({ ...form, productName: e.target.value })}
          placeholder="e.g. BuilderRadar"
          className="w-full bg-card border border-card-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-launch/50 focus:border-launch"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Product Description *</label>
        <textarea
          required
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="What does your product do? What problem does it solve? Who is it for?"
          className="w-full bg-card border border-card-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-launch/50 focus:border-launch resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Target Audience *</label>
        <input
          type="text"
          required
          value={form.targetAudience}
          onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
          placeholder="e.g. Indie hackers, SaaS founders, AI builders"
          className="w-full bg-card border border-card-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-launch/50 focus:border-launch"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Website <span className="text-muted font-normal">(optional)</span>
        </label>
        <input
          type="url"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
          placeholder="https://yourproduct.com"
          className="w-full bg-card border border-card-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-launch/50 focus:border-launch"
        />
      </div>

      {error && (
        <div className="bg-danger/10 border border-danger/20 text-danger rounded-lg px-4 py-3 text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-launch hover:opacity-90 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        <Radar className="w-5 h-5" />
        Find My Users
      </button>
    </form>
  );
}
