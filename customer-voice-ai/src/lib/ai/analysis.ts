import { generateObject, generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";
import type {
  FeedbackCategory,
  FeedbackCluster,
  FeedbackItem,
  Insight,
  Sentiment,
} from "../types";

const analysisResultSchema = z.object({
  sentiment: z.enum(["positive", "neutral", "negative"]),
  category: z.enum([
    "feature_request",
    "bug",
    "praise",
    "complaint",
    "question",
    "pricing",
    "ux_problem",
  ]),
  summary: z.string(),
  themes: z.array(z.string()),
});

const batchAnalysisSchema = z.object({
  items: z.array(
    z.object({
      index: z.number(),
      sentiment: z.enum(["positive", "neutral", "negative"]),
      category: z.enum([
        "feature_request",
        "bug",
        "praise",
        "complaint",
        "question",
        "pricing",
        "ux_problem",
      ]),
      summary: z.string(),
      themes: z.array(z.string()),
    })
  ),
});

const insightsSchema = z.object({
  insights: z.array(
    z.object({
      type: z.enum(["feature", "problem", "trend", "recommendation"]),
      title: z.string(),
      content: z.string(),
      priority: z.enum(["high", "medium", "low"]),
    })
  ),
  recommendation: z.string(),
});

function inferSentimentFromRating(rating?: number): Sentiment | null {
  if (!rating) return null;
  if (rating >= 4) return "positive";
  if (rating <= 2) return "negative";
  return "neutral";
}

function inferCategoryFromRating(rating?: number): FeedbackCategory | null {
  if (!rating) return null;
  if (rating >= 4) return "praise";
  if (rating <= 2) return "complaint";
  return null;
}

function mockAnalyze(
  content: string,
  rating?: number
): z.infer<typeof analysisResultSchema> {
  const lower = content.toLowerCase();
  let category: FeedbackCategory = inferCategoryFromRating(rating) ?? "question";
  let sentiment: Sentiment = inferSentimentFromRating(rating) ?? "neutral";
  const themes: string[] = [];

  if (lower.includes("dark mode") || lower.includes("dark theme")) {
    themes.push("Dark Mode");
    category = "feature_request";
  }
  if (lower.includes("bug") || lower.includes("crash") || lower.includes("broken")) {
    themes.push("Bug Report");
    category = "bug";
    sentiment = "negative";
  }
  if (lower.includes("login") || lower.includes("sign in") || lower.includes("password")) {
    themes.push("Login Issues");
    category = lower.includes("love") || lower.includes("great") ? "praise" : "bug";
  }
  if (lower.includes("slow") || lower.includes("loading") || lower.includes("lag")) {
    themes.push("Performance");
    category = "ux_problem";
    sentiment = "negative";
  }
  if (lower.includes("export") || lower.includes("download")) {
    themes.push("Export Feature");
    category = "feature_request";
  }
  if (lower.includes("offline")) {
    themes.push("Offline Mode");
    category = "feature_request";
  }
  if (lower.includes("price") || lower.includes("subscription") || lower.includes("expensive")) {
    themes.push("Pricing");
    category = "pricing";
  }
  if (lower.includes("love") || lower.includes("amazing") || lower.includes("great app")) {
    themes.push("Positive Experience");
    category = "praise";
    sentiment = "positive";
  }
  if (lower.includes("sync")) {
    themes.push("Sync Issues");
    category = "bug";
  }
  if (themes.length === 0) {
    themes.push(content.slice(0, 40).trim() || "General Feedback");
  }

  return {
    sentiment,
    category,
    summary: content.slice(0, 120) + (content.length > 120 ? "..." : ""),
    themes,
  };
}

export async function analyzeFeedbackItem(
  content: string,
  rating?: number,
  productName?: string
): Promise<z.infer<typeof analysisResultSchema>> {
  if (!process.env.OPENAI_API_KEY) {
    return mockAnalyze(content, rating);
  }

  try {
    const { object } = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: analysisResultSchema,
      prompt: `Analyze this customer feedback for product "${productName ?? "Unknown"}":

"${content}"
${rating ? `Rating: ${rating}/5` : ""}

Classify sentiment (positive/neutral/negative), category (feature_request/bug/praise/complaint/question/pricing/ux_problem), write a 1-sentence summary, and extract 1-3 specific themes (e.g. "Dark Mode", "Login Issues").`,
      temperature: 0.2,
    });
    return object;
  } catch {
    return mockAnalyze(content, rating);
  }
}

export async function analyzeFeedbackBatch(
  items: Array<{ content: string; rating?: number }>,
  productName: string
): Promise<z.infer<typeof batchAnalysisSchema>["items"]> {
  if (!process.env.OPENAI_API_KEY || items.length === 0) {
    return items.map((item, index) => ({
      index,
      ...mockAnalyze(item.content, item.rating),
    }));
  }

  try {
    const feedbackList = items
      .map((item, i) => `[${i}] ${item.rating ? `(${item.rating}/5) ` : ""}${item.content.slice(0, 300)}`)
      .join("\n\n");

    const { object } = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: batchAnalysisSchema,
      prompt: `Analyze these ${items.length} customer feedback items for product "${productName}".

${feedbackList}

For each item [index], provide sentiment, category, 1-sentence summary, and 1-3 themes.`,
      temperature: 0.2,
    });

    return object.items;
  } catch {
    return items.map((item, index) => ({
      index,
      ...mockAnalyze(item.content, item.rating),
    }));
  }
}

export function buildClusters(
  feedback: FeedbackItem[],
  projectId: string
): FeedbackCluster[] {
  const clusterMap = new Map<string, FeedbackCluster>();

  for (const item of feedback) {
    for (const theme of item.extractedThemes) {
      const key = `${theme}:${item.category}`;
      const existing = clusterMap.get(key);

      if (existing) {
        existing.count++;
        if (existing.examples.length < 3) {
          existing.examples.push(item.summary);
        }
        if (item.sentiment === "negative") existing.sentiment = "negative";
        if (item.sentiment === "positive" && existing.sentiment === "neutral") {
          existing.sentiment = "positive";
        }
      } else {
        clusterMap.set(key, {
          id: crypto.randomUUID(),
          projectId,
          theme,
          category: item.category,
          count: 1,
          sentiment: item.sentiment,
          examples: [item.summary],
          priority: item.sentiment === "negative" ? "high" : "medium",
          updatedAt: new Date().toISOString(),
        });
      }
    }
  }

  return Array.from(clusterMap.values())
    .map((c) => ({
      ...c,
      priority: (c.count >= 5 && c.sentiment === "negative"
        ? "high"
        : c.count >= 3
          ? "medium"
          : "low") as "high" | "medium" | "low",
    }))
    .sort((a, b) => b.count - a.count);
}

export async function generateInsights(
  productName: string,
  feedback: FeedbackItem[],
  clusters: FeedbackCluster[]
): Promise<{ insights: Omit<Insight, "id" | "projectId" | "createdAt">[]; recommendation: string }> {
  if (!process.env.OPENAI_API_KEY) {
    return generateInsightsMock(productName, feedback, clusters);
  }

  const topFeatures = clusters
    .filter((c) => c.category === "feature_request")
    .slice(0, 5);
  const topProblems = clusters
    .filter((c) => ["bug", "complaint", "ux_problem"].includes(c.category))
    .slice(0, 5);

  const positive = feedback.filter((f) => f.sentiment === "positive").length;
  const negative = feedback.filter((f) => f.sentiment === "negative").length;
  const total = feedback.length;

  try {
    const { object } = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: insightsSchema,
      prompt: `You are a product manager AI for "${productName}".

Feedback stats: ${total} total, ${positive} positive, ${negative} negative.

Top feature requests:
${topFeatures.map((c) => `- ${c.theme}: ${c.count} mentions`).join("\n") || "None"}

Top problems:
${topProblems.map((c) => `- ${c.theme}: ${c.count} mentions (${c.sentiment})`).join("\n") || "None"}

Generate 4-6 actionable product insights and ONE clear recommendation answering "What should we build next?"

Be specific with numbers. Prioritize by frequency and negative sentiment.`,
      temperature: 0.4,
    });

    return {
      insights: object.insights.map((i) => ({
        type: i.type,
        title: i.title,
        content: i.content,
        priority: i.priority,
      })),
      recommendation: object.recommendation,
    };
  } catch {
    return generateInsightsMock(productName, feedback, clusters);
  }
}

function generateInsightsMock(
  _productName: string,
  feedback: FeedbackItem[],
  clusters: FeedbackCluster[]
): { insights: Omit<Insight, "id" | "projectId" | "createdAt">[]; recommendation: string } {
  const topFeatures = clusters
    .filter((c) => c.category === "feature_request")
    .slice(0, 5);
  const topProblems = clusters
    .filter((c) => ["bug", "complaint", "ux_problem"].includes(c.category))
    .slice(0, 5);

  const positive = feedback.filter((f) => f.sentiment === "positive").length;
  const negative = feedback.filter((f) => f.sentiment === "negative").length;
  const total = feedback.length;

  const insights: Omit<Insight, "id" | "projectId" | "createdAt">[] = [];

  if (topFeatures[0]) {
    insights.push({
      type: "feature",
      title: `Top Request: ${topFeatures[0].theme}`,
      content: `"${topFeatures[0].theme}" was mentioned ${topFeatures[0].count} times across your feedback sources.`,
      priority: "high",
    });
  }

  if (topProblems[0]) {
    insights.push({
      type: "problem",
      title: `Critical Issue: ${topProblems[0].theme}`,
      content: `${topProblems[0].count} users reported issues with "${topProblems[0].theme}". This may be causing churn.`,
      priority: "high",
    });
  }

  if (total > 0) {
    insights.push({
      type: "trend",
      title: "Sentiment Overview",
      content: `Of ${total} feedback items: ${positive} positive (${Math.round((positive / total) * 100)}%), ${negative} negative (${Math.round((negative / total) * 100)}%).`,
      priority: "medium",
    });
  }

  const recommendation = topProblems[0]?.priority === "high"
    ? `Fix "${topProblems[0].theme}" first — it's affecting user satisfaction. Then build "${topFeatures[0]?.theme ?? "the top requested feature"}".`
    : `Build "${topFeatures[0]?.theme ?? "the most requested feature"}" — it's your users' #1 request with ${topFeatures[0]?.count ?? 0} mentions.`;

  insights.push({
    type: "recommendation",
    title: "What to Build Next",
    content: recommendation,
    priority: "high",
  });

  return { insights, recommendation };
}

export async function generateWeeklyReport(
  productName: string,
  feedback: FeedbackItem[],
  clusters: FeedbackCluster[]
): Promise<string> {
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const recent = feedback.filter((f) => new Date(f.publishedAt) >= weekAgo);

  const { recommendation } = await generateInsights(productName, feedback, clusters);

  const topFeature = clusters.find((c) => c.category === "feature_request");
  const topProblem = clusters.find((c) =>
    ["bug", "complaint", "ux_problem"].includes(c.category)
  );

  const mockReport = `# Weekly Report: ${productName}
*Week of ${new Date().toLocaleDateString()}*

## Summary
- **${recent.length}** new feedback items this week
- **${feedback.filter((f) => f.sentiment === "positive").length}** positive overall
- **${feedback.filter((f) => f.sentiment === "negative").length}** negative overall

## Top Feature Request
${topFeature ? `**${topFeature.theme}** — mentioned ${topFeature.count} times` : "No feature requests yet"}

## Top Problem
${topProblem ? `**${topProblem.theme}** — reported ${topProblem.count} times` : "No major problems detected"}

## Recommendation
${recommendation}

---
*Generated by Customer Voice AI*`;

  if (!process.env.OPENAI_API_KEY) {
    return mockReport;
  }

  try {
    const { text } = await generateText({
      model: openai("gpt-4o-mini"),
      prompt: `Write a concise weekly product report for "${productName}" in markdown.

This week: ${recent.length} new feedback items.
Total: ${feedback.length} items.
Top features: ${clusters.filter((c) => c.category === "feature_request").slice(0, 3).map((c) => `${c.theme} (${c.count})`).join(", ")}
Top problems: ${clusters.filter((c) => ["bug", "complaint", "ux_problem"].includes(c.category)).slice(0, 3).map((c) => `${c.theme} (${c.count})`).join(", ")}
Recommendation: ${recommendation}

Include: Summary, New This Week, Top Requests, Top Problems, Action Items.
Keep it under 300 words. Be direct and actionable.`,
      temperature: 0.4,
    });
    return text;
  } catch {
    return mockReport;
  }
}
