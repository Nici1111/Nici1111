import type { RawFeedback } from "./types";

export interface CsvRow {
  content: string;
  author?: string;
  title?: string;
  rating?: number;
  date?: string;
  source?: string;
}

function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if ((char === "," || char === ";") && !inQuotes) {
      fields.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  fields.push(current.trim());
  return fields;
}

function findColumnIndex(headers: string[], names: string[]): number {
  const normalized = headers.map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ""));
  for (const name of names) {
    const idx = normalized.indexOf(name.toLowerCase().replace(/[^a-z0-9]/g, ""));
    if (idx !== -1) return idx;
  }
  return -1;
}

export function parseCsvFeedback(csvText: string): CsvRow[] {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  if (lines.length === 0) return [];

  const delimiter = lines[0].includes(";") ? ";" : ",";
  const firstLine = lines[0];
  const hasHeader =
    /content|text|review|feedback|comment|message|body/i.test(firstLine) ||
    /author|user|name|rating|score|date/i.test(firstLine);

  let contentIdx = 0;
  let authorIdx = -1;
  let titleIdx = -1;
  let ratingIdx = -1;
  let dateIdx = -1;
  let startRow = 0;

  if (hasHeader) {
    const headers = parseCsvLine(firstLine);
    contentIdx = findColumnIndex(headers, [
      "content", "text", "review", "feedback", "comment", "message", "body",
    ]);
    authorIdx = findColumnIndex(headers, ["author", "user", "username", "name", "customer"]);
    titleIdx = findColumnIndex(headers, ["title", "subject", "headline"]);
    ratingIdx = findColumnIndex(headers, ["rating", "score", "stars"]);
    dateIdx = findColumnIndex(headers, ["date", "created", "published", "timestamp", "time"]);
    if (contentIdx === -1) contentIdx = 0;
    startRow = 1;
  }

  const rows: CsvRow[] = [];

  for (let i = startRow; i < lines.length; i++) {
    const fields = parseCsvLine(lines[i]);
    if (fields.length === 0) continue;

    const content = fields[contentIdx] ?? fields[0];
    if (!content || content.length < 3) continue;

    const ratingRaw = ratingIdx >= 0 ? fields[ratingIdx] : undefined;
    const rating = ratingRaw ? parseInt(ratingRaw.replace(/[^0-9]/g, ""), 10) : undefined;

    rows.push({
      content,
      author: authorIdx >= 0 ? fields[authorIdx] : undefined,
      title: titleIdx >= 0 ? fields[titleIdx] : undefined,
      rating: rating && !isNaN(rating) ? rating : undefined,
      date: dateIdx >= 0 ? fields[dateIdx] : undefined,
    });
  }

  return rows;
}

export function csvRowsToRawFeedback(rows: CsvRow[]): RawFeedback[] {
  return rows.map((row, i) => ({
    id: `csv-${Date.now()}-${i}`,
    author: row.author ?? "Imported",
    title: row.title ?? "",
    content: row.title ? `${row.title}\n\n${row.content}` : row.content,
    rating: row.rating,
    publishedAt: row.date ? new Date(row.date).toISOString() : new Date().toISOString(),
  }));
}

export const CSV_TEMPLATE = `content,author,rating,date
"Love the app but needs dark mode",user123,4,2026-06-15
"Login keeps failing on Android",user456,2,2026-06-14
"Best productivity app ever!",user789,5,2026-06-13`;
