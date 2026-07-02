"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Ear, Loader2, Plus, X } from "lucide-react";
import { Header } from "@/components/Header";
import { normalizeSubreddit } from "@/lib/utils";

export default function OnboardingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [subredditInput, setSubredditInput] = useState("");
  const [form, setForm] = useState({
    name: "",
    website: "",
    appStoreUrl: "",
    subreddits: [] as string[],
  });

  const addSubreddit = () => {
    const sub = normalizeSubreddit(subredditInput);
    if (sub && !form.subreddits.includes(sub)) {
      setForm({ ...form, subreddits: [...form.subreddits, sub] });
      setSubredditInput("");
    }
  };

  const removeSubreddit = (sub: string) => {
    setForm({ ...form, subreddits: form.subreddits.filter((s) => s !== sub) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to create project");
      }

      const project = await res.json();
      router.push(`/projects/${project.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-hero">
      <Header />
      <main className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Set Up Your Project</h1>
          <p className="text-muted">
            Tell us about your product. We&apos;ll start syncing feedback immediately.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-card border border-card-border rounded-2xl p-6 sm:p-8 space-y-6"
        >
          <div>
            <label className="block text-sm font-medium mb-2">Product Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Notion, Linear, YourApp"
              className="w-full bg-background border border-card-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Website</label>
            <input
              type="url"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              placeholder="https://yourproduct.com"
              className="w-full bg-background border border-card-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">App Store Link</label>
            <input
              type="url"
              value={form.appStoreUrl}
              onChange={(e) => setForm({ ...form, appStoreUrl: e.target.value })}
              placeholder="https://apps.apple.com/app/id123456789"
              className="w-full bg-background border border-card-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
            />
            <p className="text-xs text-muted mt-1">
              We&apos;ll automatically fetch and analyze App Store reviews
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Subreddits *</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={subredditInput}
                onChange={(e) => setSubredditInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSubreddit();
                  }
                }}
                placeholder="e.g. r/SaaS or SaaS"
                className="flex-1 bg-background border border-card-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
              />
              <button
                type="button"
                onClick={addSubreddit}
                className="bg-background border border-card-border hover:border-accent/50 px-4 rounded-lg transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            {form.subreddits.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {form.subreddits.map((sub) => (
                  <span
                    key={sub}
                    className="inline-flex items-center gap-1 bg-accent-muted text-accent border border-accent/20 rounded-full px-3 py-1 text-sm"
                  >
                    r/{sub}
                    <button type="button" onClick={() => removeSubreddit(sub)}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <p className="text-xs text-muted mt-1">
              Add communities where your users discuss your product or niche
            </p>
          </div>

          {error && (
            <div className="bg-danger/10 border border-danger/20 text-danger rounded-lg px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || form.subreddits.length === 0}
            className="w-full bg-accent hover:bg-accent-hover disabled:opacity-50 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Creating & syncing...
              </>
            ) : (
              <>
                <Ear className="w-5 h-5" />
                Start Listening
              </>
            )}
          </button>
        </form>
      </main>
    </div>
  );
}
