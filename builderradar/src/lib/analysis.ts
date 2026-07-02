import { generateObject } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";
import {
  COMMUNITY_DATABASE,
  extractKeywords,
  scoreCommunity,
} from "./communities";
import type { AnalysisReport, ProductInput } from "./types";
import {
  communitySchema,
  launchActionSchema,
  positioningFeedbackSchema,
  roastItemSchema,
} from "./types";

const analysisSchema = z.object({
  communities: z.array(communitySchema).min(8).max(15),
  positioning: positioningFeedbackSchema,
  roasts: z.array(roastItemSchema).min(6).max(12),
  launchPlan: z.array(launchActionSchema).min(10).max(20),
  firstCommunity: z.string(),
  keyInsight: z.string(),
});

function buildCommunityContext(input: ProductInput): string {
  const keywords = extractKeywords(input);
  const scored = COMMUNITY_DATABASE.map((c) => ({
    ...c,
    score: scoreCommunity(c, keywords),
  }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);

  return scored
    .map(
      (c) =>
        `- ${c.name} (${c.platform}, score: ${c.score}): tags=[${c.tags.join(", ")}], rules="${c.rules}", tips="${c.contentTips}"`
    )
    .join("\n");
}

function buildPrompt(input: ProductInput): string {
  const communityContext = buildCommunityContext(input);

  return `You are BuilderRadar, an expert startup distribution advisor. Your job is NOT to write marketing copy — your job is to help founders FIND their first users.

Analyze this product and create a comprehensive user acquisition report.

PRODUCT:
- Name: ${input.productName}
- Description: ${input.description}
- Target Audience: ${input.targetAudience}
- Website: ${input.website || "Not provided"}

CURATED COMMUNITY DATABASE (select the most relevant ones and enrich with specific advice):
${communityContext}

Generate a report with:

1. COMMUNITIES (8-12): Pick the most relevant communities from the database above. For each:
   - relevanceScore (1-10): how relevant for THIS specific product
   - whyRelevant: 1-2 sentences specific to this product
   - rules: community-specific posting rules
   - contentTips: what content works HERE for THIS product
   - bestTimeToPost: when to post (e.g. "Tuesday 9am EST")

2. POSITIONING: Analyze the product description and website (if provided):
   - Score clarity, value proposition, audience targeting, and CTA (1-10 each)
   - overallScore (1-10)
   - summary: 2-3 sentences
   - improvements: 4-6 specific, actionable improvements with priority
   - betterMessages: 3 alternative positioning statements that would work better

3. AI ROAST (6-10 items): Brutally honest feedback. Be direct like:
   - "I don't understand what this does after reading the homepage"
   - "Your CTA is invisible"
   - "You're targeting everyone, which means no one"
   Each roast needs a specific fix.

4. FIRST 100 USERS PLAN (14-day plan):
   - Day-by-day actions across platforms
   - Specific communities to post in and in what order
   - Content ideas for each action
   - Clear goals (e.g. "Get 5 beta signups")

5. firstCommunity: The #1 community to start with and why (1 sentence)
6. keyInsight: The single most important insight for this founder (1-2 sentences)

Be specific to THIS product. No generic advice. Think like a growth advisor who has helped 100+ indie hackers get their first users.`;
}

export async function runAnalysis(input: ProductInput): Promise<AnalysisReport> {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  if (!process.env.OPENAI_API_KEY) {
    return generateMockAnalysis(input, id, createdAt);
  }

  try {
    const { object } = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: analysisSchema,
      prompt: buildPrompt(input),
      temperature: 0.7,
    });

    return {
      id,
      createdAt,
      input,
      ...object,
    };
  } catch (error) {
    console.error("AI analysis failed, using mock:", error);
    return generateMockAnalysis(input, id, createdAt);
  }
}

function generateMockAnalysis(
  input: ProductInput,
  id: string,
  createdAt: string
): AnalysisReport {
  const keywords = extractKeywords(input);
  const topCommunities = COMMUNITY_DATABASE.map((c) => ({
    name: c.name,
    platform: c.platform,
    url: c.url,
    relevanceScore: scoreCommunity(c, keywords),
    whyRelevant: `${input.productName} aligns with ${c.name}'s focus on ${c.tags.slice(0, 2).join(" and ")}. Your target audience (${input.targetAudience}) is active here.`,
    rules: c.rules,
    contentTips: c.contentTips,
    bestTimeToPost: "Tuesday–Thursday, 9–11am EST",
  }))
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 10);

  return {
    id,
    createdAt,
    input,
    communities: topCommunities,
    positioning: {
      overallScore: 6,
      clarityScore: 5,
      valueScore: 6,
      audienceScore: 7,
      ctaScore: 5,
      summary: `${input.productName} has potential but the value proposition needs sharpening. Your target audience (${input.targetAudience}) is clear, but the messaging doesn't immediately communicate why someone should care RIGHT NOW.`,
      improvements: [
        {
          area: "Headline",
          issue: "Doesn't communicate the core benefit in 5 seconds",
          suggestion: `Lead with the outcome: "Get your first 100 users in 30 days" instead of describing features`,
          priority: "high",
        },
        {
          area: "Social Proof",
          issue: "No testimonials, user count, or trust signals visible",
          suggestion: "Add 2-3 beta user quotes or 'Used by X founders' even if numbers are small",
          priority: "high",
        },
        {
          area: "CTA",
          issue: "Call-to-action is generic ('Get Started' or 'Sign Up')",
          suggestion: 'Use action-specific CTA: "Find My Communities Free" or "Get My Launch Plan"',
          priority: "medium",
        },
        {
          area: "Target Audience",
          issue: "Landing page speaks to too broad an audience",
          suggestion: `Narrow to: "${input.targetAudience}" — use their language and pain points`,
          priority: "medium",
        },
        {
          area: "Demo",
          issue: "No visual proof of the product working",
          suggestion: "Add a 30-second demo GIF or screenshot showing the actual output",
          priority: "low",
        },
      ],
      betterMessages: [
        `Stop guessing where to post. ${input.productName} finds your first users in minutes.`,
        `Built something great? ${input.productName} tells you exactly where your ${input.targetAudience} hangs out.`,
        `From product to first users — ${input.productName} is your distribution co-pilot.`,
      ],
    },
    roasts: [
      {
        category: "clarity",
        severity: "critical",
        roast: `After reading about ${input.productName}, I still can't explain to a friend what it does in one sentence.`,
        fix: 'Write a one-liner: "[Product] helps [audience] do [outcome] without [pain point]"',
      },
      {
        category: "value",
        severity: "major",
        roast: "Your value proposition sounds like every other tool in this space. Nothing makes me think 'I need this NOW'.",
        fix: "Add a specific, measurable outcome: 'Founders using us get their first 10 users in 14 days'",
      },
      {
        category: "cta",
        severity: "major",
        roast: "Your CTA doesn't create urgency or communicate what happens after I click.",
        fix: 'Change to "Get My Free Analysis" with subtext "See where your users are in 60 seconds"',
      },
      {
        category: "trust",
        severity: "minor",
        roast: "No founder story, no face, no 'why I built this'. Feels like a template landing page.",
        fix: "Add a 3-sentence founder story: the problem you personally experienced",
      },
      {
        category: "copy",
        severity: "major",
        roast: "You're using feature language ('AI-powered', 'automated', 'intelligent') instead of outcome language.",
        fix: "Replace every feature with an outcome: 'AI-powered' → 'Find communities in 60 seconds'",
      },
      {
        category: "design",
        severity: "minor",
        roast: "The page has no visual hierarchy — everything screams at the same volume.",
        fix: "One hero message, one CTA, one demo. Remove everything else above the fold.",
      },
    ],
    launchPlan: [
      {
        day: 1,
        platform: "Reddit",
        community: topCommunities[0]?.name ?? "r/SideProject",
        action: "Post a 'I built this' story with demo GIF",
        contentIdea: `Share your journey building ${input.productName}: the problem, your approach, and ask for feedback on positioning`,
        goal: "Get 10 comments and 3 beta signups",
      },
      {
        day: 2,
        platform: "X/Twitter",
        community: "#buildinpublic",
        action: "Thread: Problem → Solution → Demo",
        contentIdea: `5-tweet thread: "I noticed ${input.targetAudience} struggle with X. So I built ${input.productName}. Here's what I learned..."`,
        goal: "100 impressions, 5 profile visits",
      },
      {
        day: 3,
        platform: "Indie Hackers",
        community: "Indie Hackers Forum",
        action: "Milestone post with early metrics",
        contentIdea: "Share Day 1 results from Reddit post + what you learned",
        goal: "Engage with 5 other founders' posts",
      },
      {
        day: 4,
        platform: "Reddit",
        community: topCommunities[1]?.name ?? "r/indiehackers",
        action: "Value-first post (not promotion)",
        contentIdea: `Share 3 distribution tactics that worked for reaching ${input.targetAudience}`,
        goal: "Establish credibility, soft mention of your tool",
      },
      {
        day: 5,
        platform: "LinkedIn",
        community: "Founder network",
        action: "Personal story post",
        contentIdea: `Why I built ${input.productName} — personal pain point story`,
        goal: "20 reactions, 2 DMs from potential users",
      },
      {
        day: 7,
        platform: "Reddit",
        community: "r/alphaandbetausers",
        action: "Beta tester recruitment",
        contentIdea: `Looking for 10 ${input.targetAudience} to test ${input.productName} — free access for feedback`,
        goal: "10 beta signups",
      },
      {
        day: 8,
        platform: "Discord",
        community: "Indie Hackers Discord",
        action: "Share in #show-and-tell with specific ask",
        contentIdea: "Demo video + ask: 'Which community should I focus on first?'",
        goal: "5 feedback responses",
      },
      {
        day: 10,
        platform: "Product Hunt",
        community: "Product Hunt",
        action: "Prepare launch assets",
        contentIdea: "Draft tagline, prepare screenshots, line up 10 supporters",
        goal: "Launch-ready assets",
      },
      {
        day: 12,
        platform: "Reddit",
        community: "r/roastmystartup",
        action: "Post landing page for roast",
        contentIdea: `Roast my landing page for ${input.productName} — be brutal`,
        goal: "10 actionable feedback items",
      },
      {
        day: 14,
        platform: "Multiple",
        community: "All channels",
        action: "Review metrics and double down",
        contentIdea: "Analyze which channel drove most signups. Post follow-up in best-performing community.",
        goal: "25+ total signups, identify #1 channel",
      },
    ],
    firstCommunity: topCommunities[0]?.name ?? "r/SideProject",
    keyInsight: `Your fastest path to first users is ${topCommunities[0]?.name ?? "r/SideProject"} — post a genuine build story with a demo, not a sales pitch. ${input.targetAudience} are there and actively looking for solutions like yours.`,
  };
}
