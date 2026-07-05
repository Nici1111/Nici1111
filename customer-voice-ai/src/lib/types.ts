import { z } from "zod";

export const PLANS = {
  free: { name: "Free", feedbackLimit: 100, projectLimit: 1, price: 0 },
  pro: { name: "Pro", feedbackLimit: Infinity, projectLimit: 1, price: 19 },
  business: { name: "Business", feedbackLimit: Infinity, projectLimit: 5, price: 49 },
} as const;

export type Plan = keyof typeof PLANS;

export const feedbackCategorySchema = z.enum([
  "feature_request",
  "bug",
  "praise",
  "complaint",
  "question",
  "pricing",
  "ux_problem",
]);

export const sentimentSchema = z.enum(["positive", "neutral", "negative"]);

export type FeedbackCategory = z.infer<typeof feedbackCategorySchema>;
export type Sentiment = z.infer<typeof sentimentSchema>;

export const FEEDBACK_SOURCES = [
  "app_store",
  "google_play",
  "reddit",
  "twitter",
  "csv",
] as const;

export type FeedbackSource = (typeof FEEDBACK_SOURCES)[number];

export const SOURCE_LABELS: Record<FeedbackSource, string> = {
  app_store: "App Store",
  google_play: "Google Play",
  reddit: "Reddit",
  twitter: "X / Twitter",
  csv: "CSV Import",
};

export const SOURCE_COLORS: Record<FeedbackSource, string> = {
  app_store: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  google_play: "bg-green-500/10 text-green-400 border-green-500/20",
  reddit: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  twitter: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  csv: "bg-violet-500/10 text-violet-400 border-violet-500/20",
};

export const projectSchema = z.object({
  id: z.string().uuid(),
  userId: z.string(),
  name: z.string().min(1),
  website: z.string().optional(),
  appStoreUrl: z.string().optional(),
  appStoreId: z.string().optional(),
  googlePlayUrl: z.string().optional(),
  googlePlayPackageId: z.string().optional(),
  twitterHandle: z.string().optional(),
  subreddits: z.array(z.string()).default([]),
  plan: z.enum(["free", "pro", "business"]).default("free"),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const feedbackItemSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  source: z.enum(FEEDBACK_SOURCES),
  sourceId: z.string(),
  sourceUrl: z.string().optional(),
  author: z.string().optional(),
  title: z.string().optional(),
  content: z.string(),
  rating: z.number().optional(),
  sentiment: sentimentSchema,
  category: feedbackCategorySchema,
  summary: z.string(),
  extractedThemes: z.array(z.string()).default([]),
  publishedAt: z.string(),
  analyzedAt: z.string(),
});

export const feedbackClusterSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  theme: z.string(),
  category: feedbackCategorySchema,
  count: z.number(),
  sentiment: sentimentSchema,
  examples: z.array(z.string()).default([]),
  priority: z.enum(["high", "medium", "low"]),
  updatedAt: z.string(),
});

export const insightSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  type: z.enum(["feature", "problem", "trend", "recommendation", "weekly"]),
  title: z.string(),
  content: z.string(),
  priority: z.enum(["high", "medium", "low"]),
  metadata: z.record(z.string(), z.unknown()).optional(),
  createdAt: z.string(),
});

export const syncJobSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  source: z.enum([...FEEDBACK_SOURCES, "all"]),
  status: z.enum(["pending", "running", "completed", "failed"]),
  itemsFound: z.number().default(0),
  itemsNew: z.number().default(0),
  error: z.string().optional(),
  startedAt: z.string().optional(),
  completedAt: z.string().optional(),
});

export const dashboardStatsSchema = z.object({
  totalFeedback: z.number(),
  positiveCount: z.number(),
  neutralCount: z.number(),
  negativeCount: z.number(),
  topFeatures: z.array(z.object({ theme: z.string(), count: z.number() })),
  topProblems: z.array(z.object({ theme: z.string(), count: z.number(), priority: z.string() })),
  sentimentTrend: z.array(z.object({ date: z.string(), positive: z.number(), neutral: z.number(), negative: z.number() })),
  recommendation: z.string().optional(),
});

export type Project = z.infer<typeof projectSchema>;
export type FeedbackItem = z.infer<typeof feedbackItemSchema>;
export type FeedbackCluster = z.infer<typeof feedbackClusterSchema>;
export type Insight = z.infer<typeof insightSchema>;
export type SyncJob = z.infer<typeof syncJobSchema>;
export type DashboardStats = z.infer<typeof dashboardStatsSchema>;

export const createProjectSchema = z
  .object({
    name: z.string().min(1, "Product name is required"),
    website: z.string().url().optional().or(z.literal("")),
    appStoreUrl: z.string().optional(),
    googlePlayUrl: z.string().optional(),
    twitterHandle: z.string().optional(),
    subreddits: z.array(z.string()).default([]),
  })
  .refine(
    (data) =>
      !!data.appStoreUrl ||
      !!data.googlePlayUrl ||
      !!data.twitterHandle ||
      data.subreddits.length > 0,
    { message: "Add at least one feedback source (App Store, Google Play, X, or Reddit)" }
  );

export type CreateProjectInput = z.infer<typeof createProjectSchema>;

export const CATEGORY_LABELS: Record<FeedbackCategory, string> = {
  feature_request: "Feature Request",
  bug: "Bug",
  praise: "Praise",
  complaint: "Complaint",
  question: "Question",
  pricing: "Pricing",
  ux_problem: "UX Problem",
};

export const CATEGORY_COLORS: Record<FeedbackCategory, string> = {
  feature_request: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  bug: "bg-red-500/10 text-red-400 border-red-500/20",
  praise: "bg-green-500/10 text-green-400 border-green-500/20",
  complaint: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  question: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  pricing: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  ux_problem: "bg-purple-500/10 text-purple-400 border-purple-500/20",
};
