export interface RawReview {
  id: string;
  author: string;
  title: string;
  content: string;
  rating: number;
  publishedAt: string;
  url?: string;
}

export async function fetchAppStoreReviews(
  appStoreId: string,
  maxPages = 3
): Promise<RawReview[]> {
  const reviews: RawReview[] = [];

  for (let page = 1; page <= maxPages; page++) {
    try {
      const url = `https://itunes.apple.com/rss/customerreviews/page=${page}/id=${appStoreId}/sortby=mostrecent/json`;
      const res = await fetch(url, {
        headers: { "User-Agent": "CustomerVoiceAI/1.0" },
        next: { revalidate: 0 },
      });

      if (!res.ok) break;

      const data = await res.json();
      const entries = data?.feed?.entry;

      if (!entries) break;

      const items = Array.isArray(entries) ? entries : [entries];

      for (const entry of items) {
        if (!entry.content?.label) continue;

        reviews.push({
          id: entry.id?.label ?? `review-${reviews.length}`,
          author: entry.author?.name?.label ?? "Anonymous",
          title: entry.title?.label ?? "",
          content: entry.content.label,
          rating: parseInt(entry["im:rating"]?.label ?? "0", 10),
          publishedAt: entry.updated?.label ?? new Date().toISOString(),
          url: entry.link?.attributes?.href,
        });
      }

      if (items.length < 50) break;
    } catch (error) {
      console.error(`App Store fetch page ${page} failed:`, error);
      break;
    }
  }

  return reviews;
}

export async function lookupAppStoreId(appName: string): Promise<string | null> {
  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(appName)}&entity=software&limit=1`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    const data = await res.json();
    return data?.results?.[0]?.trackId?.toString() ?? null;
  } catch {
    return null;
  }
}
