"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AtSign,
  Ear,
  Loader2,
  MessageCircle,
  Play,
  Plus,
  X,
} from "lucide-react";
import { Header } from "@/components/Header";
import { normalizeSubreddit } from "@/lib/utils";

const SOURCE_OPTIONS = [
  { id: "appStore", label: "App Store", icon: Play },
  { id: "googlePlay", label: "Google Play", icon: Play },
  { id: "reddit", label: "Reddit", icon: MessageCircle },
  { id: "twitter", label: "X / Twitter", icon: AtSign },
] as const;

export default function OnboardingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [subredditInput, setSubredditInput] = useState("");
  const [enabledSources, setEnabledSources] = useState<string[]>([
    "appStore",
    "reddit",
  ]);
  const [form, setForm] = useState({
    name: "",
    website: "",
    appStoreUrl: "",
    googlePlayUrl: "",
    twitterHandle: "",
    subreddits: [] as string[],
  });

  const toggleSource = (id: string) => {
    setEnabledSources((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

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

  const hasValidSource =
    (enabledSources.includes("appStore") && form.appStoreUrl) ||
    (enabledSources.includes("googlePlay") && form.googlePlayUrl) ||
    (enabledSources.includes("reddit") && form.subreddits.length > 0) ||
    (enabledSources.includes("twitter") && form.twitterHandle);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = {
        name: form.name,
        website: form.website || undefined,
        appStoreUrl: enabledSources.includes("appStore") ? form.appStoreUrl : undefined,
        googlePlayUrl: enabledSources.includes("googlePlay") ? form.googlePlayUrl : undefined,
        twitterHandle: enabledSources.includes("twitter") ? form.twitterHandle : undefined,
        subreddits: enabledSources.includes("reddit") ? form.subreddits : [],
      };

      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
          <h1 className="text-3xl font-bold mb-2">Connect Your Feedback Sources</h1>
          <p className="text-muted">
            Choose where your customers talk about your product. CSV import available after setup.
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
            <label className="block text-sm font-medium mb-3">Feedback Sources *</label>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {SOURCE_OPTIONS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggleSource(id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-lg border text-sm transition-colors ${
                    enabledSources.includes(id)
                      ? "border-accent bg-accent-muted text-accent"
                      : "border-card-border text-muted hover:border-accent/30"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>

            {enabledSources.includes("appStore") && (
              <div className="mb-4">
                <label className="block text-xs text-muted mb-1">App Store Link</label>
                <input
                  type="url"
                  value={form.appStoreUrl}
                  onChange={(e) => setForm({ ...form, appStoreUrl: e.target.value })}
                  placeholder="https://apps.apple.com/app/id123456789"
                  className="w-full bg-background border border-card-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
            )}

            {enabledSources.includes("googlePlay") && (
              <div className="mb-4">
                <label className="block text-xs text-muted mb-1">Google Play Link</label>
                <input
                  type="url"
                  value={form.googlePlayUrl}
                  onChange={(e) => setForm({ ...form, googlePlayUrl: e.target.value })}
                  placeholder="https://play.google.com/store/apps/details?id=com.app"
                  className="w-full bg-background border border-card-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
              </div>
            )}

            {enabledSources.includes("twitter") && (
              <div className="mb-4">
                <label className="block text-xs text-muted mb-1">X / Twitter Handle</label>
                <input
                  type="text"
                  value={form.twitterHandle}
                  onChange={(e) => setForm({ ...form, twitterHandle: e.target.value })}
                  placeholder="@yourproduct"
                  className="w-full bg-background border border-card-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                />
                <p className="text-xs text-muted mt-1">
                  Requires TWITTER_BEARER_TOKEN on server. Searches mentions & product name.
                </p>
              </div>
            )}

            {enabledSources.includes("reddit") && (
              <div>
                <label className="block text-xs text-muted mb-1">Subreddits</label>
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
                    placeholder="e.g. SaaS"
                    className="flex-1 bg-background border border-card-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
                  />
                  <button
                    type="button"
                    onClick={addSubreddit}
                    className="bg-background border border-card-border hover:border-accent/50 px-3 rounded-lg"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                {form.subreddits.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {form.subreddits.map((sub) => (
                      <span
                        key={sub}
                        className="inline-flex items-center gap-1 bg-accent-muted text-accent border border-accent/20 rounded-full px-3 py-1 text-xs"
                      >
                        r/{sub}
                        <button type="button" onClick={() => removeSubreddit(sub)}>
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {error && (
            <div className="bg-danger/10 border border-danger/20 text-danger rounded-lg px-4 py-3 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !hasValidSource}
            className="w-full bg-accent hover:bg-accent-hover disabled:opacity-50 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Connecting sources...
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
