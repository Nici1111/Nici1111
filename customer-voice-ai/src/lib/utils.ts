export function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function extractAppStoreId(url: string): string | null {
  const match = url.match(/id(\d+)/);
  return match ? match[1] : null;
}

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

export function normalizeTwitterHandle(handle: string): string {
  const trimmed = handle.trim().replace(/^@/, "");
  return trimmed ? `@${trimmed}` : "";
}

export function normalizeSubreddit(name: string): string {
  return name.replace(/^\/?r\//i, "").trim();
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatRelativeDate(date: string): string {
  const diff = Date.now() - new Date(date).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return formatDate(date);
}
