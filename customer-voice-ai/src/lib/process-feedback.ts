import type { FeedbackItem, Project } from "./types";
import type { FeedbackSourceType } from "./sources/types";
import { analyzeFeedbackBatch, buildClusters, generateInsights } from "./ai/analysis";
import {
  clearInsights,
  getFeedback,
  saveClusters,
  saveInsights,
  upsertFeedback,
} from "./store";

export interface RawFeedbackInput {
  source: FeedbackSourceType;
  sourceId: string;
  sourceUrl?: string;
  author?: string;
  title?: string;
  content: string;
  rating?: number;
  publishedAt: string;
}

export async function processAndSaveFeedback(
  project: Project,
  rawItems: RawFeedbackInput[]
): Promise<{ itemsNew: number; analyzed: FeedbackItem[] }> {
  if (rawItems.length === 0) {
    return { itemsNew: 0, analyzed: [] };
  }

  const batchSize = 10;
  const analyzedItems: FeedbackItem[] = [];

  for (let i = 0; i < rawItems.length; i += batchSize) {
    const batch = rawItems.slice(i, i + batchSize);
    const analyses = await analyzeFeedbackBatch(
      batch.map((b) => ({ content: b.content, rating: b.rating })),
      project.name
    );

    for (let j = 0; j < batch.length; j++) {
      const raw = batch[j];
      const analysis = analyses[j] ?? analyses[0];
      analyzedItems.push({
        id: crypto.randomUUID(),
        projectId: project.id,
        source: raw.source,
        sourceId: raw.sourceId,
        sourceUrl: raw.sourceUrl,
        author: raw.author,
        title: raw.title,
        content: raw.content,
        rating: raw.rating,
        sentiment: analysis.sentiment,
        category: analysis.category,
        summary: analysis.summary,
        extractedThemes: analysis.themes,
        publishedAt: raw.publishedAt,
        analyzedAt: new Date().toISOString(),
      });
    }
  }

  const itemsNew = await upsertFeedback(analyzedItems);
  return { itemsNew, analyzed: analyzedItems };
}

export async function regenerateInsights(project: Project): Promise<void> {
  const allFeedback = await getFeedback(project.id);
  const clusters = buildClusters(allFeedback, project.id);
  await saveClusters(clusters);

  await clearInsights(project.id);
  const { insights } = await generateInsights(project.name, allFeedback, clusters);
  await saveInsights(
    insights.map((insight) => ({
      ...insight,
      id: crypto.randomUUID(),
      projectId: project.id,
      createdAt: new Date().toISOString(),
    }))
  );
}
