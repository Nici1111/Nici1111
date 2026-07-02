import type { FeedbackItem, Project } from "./types";
import { fetchAppStoreReviews, lookupAppStoreId } from "./sources/app-store";
import { fetchSubredditPosts } from "./sources/reddit";
import { analyzeFeedbackBatch, buildClusters, generateInsights } from "./ai/analysis";
import {
  createSyncJob,
  getFeedback,
  saveClusters,
  saveInsights,
  updateSyncJob,
  upsertFeedback,
  clearInsights,
} from "./store";
import { extractAppStoreId } from "./utils";

export async function syncProject(project: Project): Promise<{
  itemsFound: number;
  itemsNew: number;
  error?: string;
}> {
  const job = await createSyncJob({
    projectId: project.id,
    source: "all",
    status: "running",
    itemsFound: 0,
    itemsNew: 0,
    startedAt: new Date().toISOString(),
  });

  let itemsFound = 0;
  let itemsNew = 0;
  const rawItems: Array<{
    source: "app_store" | "reddit";
    sourceId: string;
    sourceUrl?: string;
    author?: string;
    title?: string;
    content: string;
    rating?: number;
    publishedAt: string;
  }> = [];

  try {
    let appStoreId = project.appStoreId ?? null;
    if (!appStoreId && project.appStoreUrl) {
      appStoreId = extractAppStoreId(project.appStoreUrl);
    }
    if (!appStoreId) {
      appStoreId = await lookupAppStoreId(project.name);
    }

    if (appStoreId) {
      const reviews = await fetchAppStoreReviews(appStoreId, 3);
      for (const review of reviews) {
        rawItems.push({
          source: "app_store",
          sourceId: review.id,
          sourceUrl: review.url,
          author: review.author,
          title: review.title,
          content: `${review.title}\n\n${review.content}`.trim(),
          rating: review.rating,
          publishedAt: review.publishedAt,
        });
      }
    }

    for (const sub of project.subreddits) {
      const posts = await fetchSubredditPosts(sub, project.name, 25);
      for (const post of posts) {
        rawItems.push({
          source: "reddit",
          sourceId: post.id,
          sourceUrl: post.url,
          author: post.author,
          title: post.title,
          content: `${post.title}\n\n${post.content}`.trim(),
          publishedAt: post.publishedAt,
        });
      }
      await new Promise((r) => setTimeout(r, 1000));
    }

    itemsFound = rawItems.length;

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

    itemsNew = await upsertFeedback(analyzedItems);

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

    await updateSyncJob(job.id, {
      status: "completed",
      itemsFound,
      itemsNew,
      completedAt: new Date().toISOString(),
    });

    return { itemsFound, itemsNew };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Sync failed";
    await updateSyncJob(job.id, {
      status: "failed",
      error: message,
      itemsFound,
      itemsNew,
      completedAt: new Date().toISOString(),
    });
    return { itemsFound, itemsNew, error: message };
  }
}
