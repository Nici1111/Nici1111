import { z } from "zod";

export const productInputSchema = z.object({
  productName: z.string().min(1, "Product name is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  targetAudience: z.string().min(3, "Target audience is required"),
  website: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

export type ProductInput = z.infer<typeof productInputSchema>;

export const communitySchema = z.object({
  name: z.string(),
  platform: z.enum(["Reddit", "Discord", "Facebook", "Product Hunt", "Forum", "X/Twitter", "LinkedIn", "Other"]),
  url: z.string(),
  relevanceScore: z.number().min(1).max(10),
  whyRelevant: z.string(),
  rules: z.string(),
  contentTips: z.string(),
  bestTimeToPost: z.string().optional(),
});

export const positioningFeedbackSchema = z.object({
  overallScore: z.number().min(1).max(10),
  clarityScore: z.number().min(1).max(10),
  valueScore: z.number().min(1).max(10),
  audienceScore: z.number().min(1).max(10),
  ctaScore: z.number().min(1).max(10),
  summary: z.string(),
  improvements: z.array(
    z.object({
      area: z.string(),
      issue: z.string(),
      suggestion: z.string(),
      priority: z.enum(["high", "medium", "low"]),
    })
  ),
  betterMessages: z.array(z.string()),
});

export const roastItemSchema = z.object({
  category: z.enum(["clarity", "design", "cta", "value", "trust", "pricing", "copy"]),
  severity: z.enum(["critical", "major", "minor"]),
  roast: z.string(),
  fix: z.string(),
});

export const launchActionSchema = z.object({
  day: z.number(),
  platform: z.string(),
  community: z.string(),
  action: z.string(),
  contentIdea: z.string(),
  goal: z.string(),
});

export const analysisReportSchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  input: productInputSchema,
  communities: z.array(communitySchema),
  positioning: positioningFeedbackSchema,
  roasts: z.array(roastItemSchema),
  launchPlan: z.array(launchActionSchema),
  firstCommunity: z.string(),
  keyInsight: z.string(),
});

export type Community = z.infer<typeof communitySchema>;
export type PositioningFeedback = z.infer<typeof positioningFeedbackSchema>;
export type RoastItem = z.infer<typeof roastItemSchema>;
export type LaunchAction = z.infer<typeof launchActionSchema>;
export type AnalysisReport = z.infer<typeof analysisReportSchema>;
