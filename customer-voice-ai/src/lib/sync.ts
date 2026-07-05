import type { Project } from "./types";
import { fetchAppStoreReviews, lookupAppStoreId } from "./sources/app-store";
import { fetchSubredditPosts } from "./sources/reddit";
import {
  fetchGooglePlayReviews,
  lookupGooglePlayPackage,
} from "./sources/google-play";
import { fetchTwitterMentions } from "./sources/twitter";
import {
  createSyncJob,
  updateSyncJob,
} from "./store";
import {
  extractAppStoreId,
  extractGooglePlayPackageId,
  normalizeTwitterHandle,
} from "./utils";
import {
  processAndSaveFeedback,
  regenerateInsights,
  type RawFeedbackInput,
} from "./process-feedback";

export async function syncProject(project: Project): Promise<{
  itemsFound: number;
  itemsNew: number;
  sources: Record<string, number>;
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

  const sources: Record<string, number> = {};
  let itemsFound = 0;
  let itemsNew = 0;
  const rawItems: RawFeedbackInput[] = [];

  try {
    // App Store
    let appStoreId = project.appStoreId ?? null;
    if (!appStoreId && project.appStoreUrl) {
      appStoreId = extractAppStoreId(project.appStoreUrl);
    }
    if (appStoreId || project.appStoreUrl) {
      if (!appStoreId) {
        appStoreId = await lookupAppStoreId(project.name);
      }
      if (appStoreId) {
        const reviews = await fetchAppStoreReviews(appStoreId, 3);
        sources.app_store = reviews.length;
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
    }

    // Google Play
    let packageId = project.googlePlayPackageId ?? null;
    if (!packageId && project.googlePlayUrl) {
      packageId = extractGooglePlayPackageId(project.googlePlayUrl);
    }

    if (packageId || project.googlePlayUrl) {
      if (!packageId) {
        packageId = await lookupGooglePlayPackage(project.name);
      }
      if (packageId) {
        const reviews = await fetchGooglePlayReviews(packageId, 100);
        sources.google_play = reviews.length;
        for (const review of reviews) {
          rawItems.push({
            source: "google_play",
            sourceId: review.id,
            sourceUrl: review.url,
            author: review.author,
            title: review.title,
            content: review.content,
            rating: review.rating,
            publishedAt: review.publishedAt,
          });
        }
      }
    }

    // Reddit
    for (const sub of project.subreddits ?? []) {
      const posts = await fetchSubredditPosts(sub, project.name, 25);
      sources[`reddit_${sub}`] = posts.length;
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
      await new Promise((r) => setTimeout(r, 800));
    }

    // X / Twitter
    if (project.twitterHandle) {
      const handle = normalizeTwitterHandle(project.twitterHandle);
      const tweets = await fetchTwitterMentions(handle, project.name, 50);
      sources.twitter = tweets.length;
      for (const tweet of tweets) {
        rawItems.push({
          source: "twitter",
          sourceId: tweet.id,
          sourceUrl: tweet.url,
          author: tweet.author,
          title: tweet.title,
          content: tweet.content,
          publishedAt: tweet.publishedAt,
        });
      }
    }

    itemsFound = rawItems.length;

    const result = await processAndSaveFeedback(project, rawItems);
    itemsNew = result.itemsNew;

    await regenerateInsights(project);

    await updateSyncJob(job.id, {
      status: "completed",
      itemsFound,
      itemsNew,
      completedAt: new Date().toISOString(),
    });

    return { itemsFound, itemsNew, sources };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Sync failed";
    await updateSyncJob(job.id, {
      status: "failed",
      error: message,
      itemsFound,
      itemsNew,
      completedAt: new Date().toISOString(),
    });
    return { itemsFound, itemsNew, sources, error: message };
  }
}

export async function importCsvFeedback(
  project: Project,
  rawItems: RawFeedbackInput[]
): Promise<{ itemsNew: number }> {
  const result = await processAndSaveFeedback(project, rawItems);
  await regenerateInsights(project);
  return { itemsNew: result.itemsNew };
}
