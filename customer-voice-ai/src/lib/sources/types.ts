export interface RawFeedback {
  id: string;
  author: string;
  title: string;
  content: string;
  rating?: number;
  publishedAt: string;
  url?: string;
}

export type FeedbackSourceType =
  | "app_store"
  | "google_play"
  | "reddit"
  | "twitter"
  | "csv";
