export interface RawRedditPost {
  id: string;
  author: string;
  title: string;
  content: string;
  subreddit: string;
  url: string;
  publishedAt: string;
  score: number;
}

const USER_AGENT = "CustomerVoiceAI/1.0 (feedback analysis tool)";

async function fetchRedditJson(path: string): Promise<unknown> {
  const urls = [
    `https://www.reddit.com${path}`,
    `https://old.reddit.com${path}`,
  ];

  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "application/json",
        },
        next: { revalidate: 0 },
      });

      if (res.ok) {
        return res.json();
      }
    } catch {
      continue;
    }
  }

  throw new Error("Reddit API unavailable");
}

export async function fetchSubredditPosts(
  subreddit: string,
  query: string,
  limit = 25
): Promise<RawRedditPost[]> {
  const posts: RawRedditPost[] = [];
  const sub = subreddit.replace(/^\/?r\//i, "");

  try {
    const searchUrl = `/r/${sub}/search.json?q=${encodeURIComponent(query)}&restrict_sr=1&sort=new&limit=${limit}`;
    const data = (await fetchRedditJson(searchUrl)) as {
      data?: { children?: Array<{ data: Record<string, unknown> }> };
    };

    for (const child of data?.data?.children ?? []) {
      const d = child.data;
      posts.push({
        id: d.id as string,
        author: (d.author as string) ?? "anonymous",
        title: (d.title as string) ?? "",
        content: ((d.selftext as string) || (d.title as string)) ?? "",
        subreddit: sub,
        url: `https://reddit.com${d.permalink as string}`,
        publishedAt: new Date(((d.created_utc as number) ?? 0) * 1000).toISOString(),
        score: (d.score as number) ?? 0,
      });
    }
  } catch (error) {
    console.error(`Reddit search failed for r/${sub}:`, error);
  }

  try {
    const newUrl = `/r/${sub}/new.json?limit=${Math.min(limit, 25)}`;
    const data = (await fetchRedditJson(newUrl)) as {
      data?: { children?: Array<{ data: Record<string, unknown> }> };
    };

    const queryLower = query.toLowerCase();

    for (const child of data?.data?.children ?? []) {
      const d = child.data;
      const title = ((d.title as string) ?? "").toLowerCase();
      const text = ((d.selftext as string) ?? "").toLowerCase();
      const combined = `${title} ${text}`;

      if (
        queryLower.split(/\s+/).some((word) => word.length > 3 && combined.includes(word))
      ) {
        const id = d.id as string;
        if (!posts.some((p) => p.id === id)) {
          posts.push({
            id,
            author: (d.author as string) ?? "anonymous",
            title: (d.title as string) ?? "",
            content: ((d.selftext as string) || (d.title as string)) ?? "",
            subreddit: sub,
            url: `https://reddit.com${d.permalink as string}`,
            publishedAt: new Date(((d.created_utc as number) ?? 0) * 1000).toISOString(),
            score: (d.score as number) ?? 0,
          });
        }
      }
    }
  } catch (error) {
    console.error(`Reddit new posts failed for r/${sub}:`, error);
  }

  return posts;
}

export async function fetchSubredditComments(
  subreddit: string,
  query: string,
  limit = 25
): Promise<RawRedditPost[]> {
  const comments: RawRedditPost[] = [];
  const sub = subreddit.replace(/^\/?r\//i, "");

  try {
    const url = `/r/${sub}/comments.json?limit=${limit}`;
    const data = (await fetchRedditJson(url)) as {
      data?: { children?: Array<{ data: Record<string, unknown> }> };
    };

    const queryLower = query.toLowerCase();

    for (const child of data?.data?.children ?? []) {
      const d = child.data;
      const title = ((d.title as string) ?? "").toLowerCase();
      const text = ((d.selftext as string) ?? "").toLowerCase();

      if (
        queryLower.split(/\s+/).some((word) => word.length > 3 && (title.includes(word) || text.includes(word)))
      ) {
        comments.push({
          id: d.id as string,
          author: (d.author as string) ?? "anonymous",
          title: (d.title as string) ?? "",
          content: ((d.selftext as string) || (d.title as string)) ?? "",
          subreddit: sub,
          url: `https://reddit.com${d.permalink as string}`,
          publishedAt: new Date(((d.created_utc as number) ?? 0) * 1000).toISOString(),
          score: (d.score as number) ?? 0,
        });
      }
    }
  } catch (error) {
    console.error(`Reddit comments failed for r/${sub}:`, error);
  }

  return comments;
}
