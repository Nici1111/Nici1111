import type { RawFeedback } from "./types";

interface TwitterTweet {
  id: string;
  text: string;
  author_id?: string;
  created_at?: string;
}

interface TwitterUser {
  id: string;
  username: string;
  name: string;
}

export async function fetchTwitterMentions(
  query: string,
  productName: string,
  maxResults = 50
): Promise<RawFeedback[]> {
  const token = process.env.TWITTER_BEARER_TOKEN;
  if (!token) {
    console.warn("TWITTER_BEARER_TOKEN not set — skipping Twitter sync");
    return [];
  }

  const searchQuery = query.startsWith("@")
    ? `${query} -is:retweet lang:en`
    : `("${productName}" OR ${query}) -is:retweet lang:en`;

  try {
    const params = new URLSearchParams({
      query: searchQuery,
      max_results: String(Math.min(maxResults, 100)),
      "tweet.fields": "created_at,author_id",
      expansions: "author_id",
      "user.fields": "username,name",
    });

    const res = await fetch(
      `https://api.twitter.com/2/tweets/search/recent?${params}`,
      {
        headers: { Authorization: `Bearer ${token}` },
        next: { revalidate: 0 },
      }
    );

    if (!res.ok) {
      const err = await res.text();
      console.error("Twitter API error:", res.status, err);
      return [];
    }

    const data = await res.json();
    const tweets: TwitterTweet[] = data.data ?? [];
    const users: TwitterUser[] = data.includes?.users ?? [];
    const userMap = new Map(users.map((u) => [u.id, u]));

    return tweets.map((tweet) => {
      const user = tweet.author_id ? userMap.get(tweet.author_id) : null;
      const username = user?.username ?? "unknown";
      return {
        id: tweet.id,
        author: user?.name ? `@${username}` : `@${username}`,
        title: "",
        content: tweet.text,
        publishedAt: tweet.created_at ?? new Date().toISOString(),
        url: `https://twitter.com/${username}/status/${tweet.id}`,
      };
    });
  } catch (error) {
    console.error("Twitter fetch failed:", error);
    return [];
  }
}

export function normalizeTwitterHandle(handle: string): string {
  const trimmed = handle.trim().replace(/^@/, "");
  return trimmed ? `@${trimmed}` : "";
}
