import type { RawFeedback } from "./types";

export function extractGooglePlayPackageId(url: string): string | null {
  const patterns = [
    /id=([a-zA-Z][a-zA-Z0-9_]*(?:\.[a-zA-Z][a-zA-Z0-9_]*)+)/,
    /\/details\/([a-zA-Z][a-zA-Z0-9_]*(?:\.[a-zA-Z][a-zA-Z0-9_]*)+)/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export async function fetchGooglePlayReviews(
  packageId: string,
  maxReviews = 100
): Promise<RawFeedback[]> {
  try {
    const gplay = await import("google-play-scraper");

    const result = await gplay.default.reviews({
      appId: packageId,
      sort: 2, // NEWEST
      num: Math.min(maxReviews, 150),
      lang: "en",
      country: "us",
    });

    const reviews = result.data ?? result;

    if (!Array.isArray(reviews)) return [];

    return reviews.map((review: {
      id?: string;
      userName?: string;
      text?: string;
      score?: number;
      date?: string | Date;
      url?: string;
    }) => ({
      id: review.id ?? `gp-${Math.random().toString(36).slice(2)}`,
      author: review.userName ?? "Anonymous",
      title: "",
      content: review.text ?? "",
      rating: review.score,
      publishedAt: review.date
        ? new Date(review.date).toISOString()
        : new Date().toISOString(),
      url: review.url ?? `https://play.google.com/store/apps/details?id=${packageId}`,
    }));
  } catch (error) {
    console.error("Google Play fetch failed:", error);
    return [];
  }
}

export async function lookupGooglePlayPackage(
  appName: string
): Promise<string | null> {
  try {
    const gplay = await import("google-play-scraper");
    const results = await gplay.default.search({ term: appName, num: 1 });
    return results[0]?.appId ?? null;
  } catch {
    return null;
  }
}
