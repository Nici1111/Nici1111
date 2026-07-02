export interface CommunitySeed {
  name: string;
  platform: "Reddit" | "Discord" | "Facebook" | "Product Hunt" | "Forum" | "X/Twitter" | "LinkedIn" | "Other";
  url: string;
  tags: string[];
  rules: string;
  contentTips: string;
  memberCount?: string;
}

export const COMMUNITY_DATABASE: CommunitySeed[] = [
  {
    name: "r/SideProject",
    platform: "Reddit",
    url: "https://reddit.com/r/SideProject",
    tags: ["indie", "mvp", "launch", "saas", "app", "startup", "builder"],
    rules: "Show your work, be genuine. No spam. Include what you built and lessons learned.",
    contentTips: "Post with a demo GIF, share your journey and ask for specific feedback.",
    memberCount: "200k+",
  },
  {
    name: "r/indiehackers",
    platform: "Reddit",
    url: "https://reddit.com/r/indiehackers",
    tags: ["indie", "saas", "revenue", "bootstrap", "founder", "mvp"],
    rules: "Focus on building in public. Share revenue numbers when possible. No pure promotion.",
    contentTips: "Lead with a problem you solved and early traction numbers. Ask a specific question.",
    memberCount: "100k+",
  },
  {
    name: "r/SaaS",
    platform: "Reddit",
    url: "https://reddit.com/r/SaaS",
    tags: ["saas", "b2b", "subscription", "software", "startup"],
    rules: "B2B SaaS focus. Provide value first. Limit self-promotion to specific threads.",
    contentTips: "Share your positioning challenge or pricing experiment. Founders love tactical posts.",
    memberCount: "80k+",
  },
  {
    name: "r/startups",
    platform: "Reddit",
    url: "https://reddit.com/r/startups",
    tags: ["startup", "founder", "funding", "growth", "launch"],
    rules: "No direct promotion. Use feedback threads. Be specific about stage and ask.",
    contentTips: "Frame as 'seeking feedback on X for Y audience' rather than launching.",
    memberCount: "1.5M+",
  },
  {
    name: "r/Entrepreneur",
    platform: "Reddit",
    url: "https://reddit.com/r/Entrepreneur",
    tags: ["business", "entrepreneur", "marketing", "growth", "founder"],
    rules: "Broad entrepreneurship content. Avoid low-effort promotion.",
    contentTips: "Tell a story: problem → solution → early results. End with a question.",
    memberCount: "3M+",
  },
  {
    name: "r/alphaandbetausers",
    platform: "Reddit",
    url: "https://reddit.com/r/alphaandbetausers",
    tags: ["beta", "testing", "feedback", "mvp", "launch", "users"],
    rules: "Explicitly for finding beta testers. Describe your product and ideal tester.",
    contentTips: "Offer free access for feedback. Be clear about what feedback you need.",
    memberCount: "20k+",
  },
  {
    name: "r/roastmystartup",
    platform: "Reddit",
    url: "https://reddit.com/r/roastmystartup",
    tags: ["feedback", "roast", "landing", "mvp", "startup"],
    rules: "Post your URL for brutal honest feedback. Thick skin required.",
    contentTips: "Post landing page URL with one-liner. Community gives harsh but useful feedback.",
    memberCount: "15k+",
  },
  {
    name: "r/webdev",
    platform: "Reddit",
    url: "https://reddit.com/r/webdev",
    tags: ["developer", "web", "tool", "devtool", "coding", "programming"],
    rules: "Dev-focused. Show technical depth. No spam.",
    contentTips: "Share how you built it technically. Devs appreciate architecture decisions.",
    memberCount: "2M+",
  },
  {
    name: "r/programming",
    platform: "Reddit",
    url: "https://reddit.com/r/programming",
    tags: ["developer", "programming", "tool", "software"],
    rules: "High bar for content. Must be interesting to programmers broadly.",
    contentTips: "Only post if there's a genuinely interesting technical angle.",
    memberCount: "6M+",
  },
  {
    name: "r/learnprogramming",
    platform: "Reddit",
    url: "https://reddit.com/r/learnprogramming",
    tags: ["learning", "education", "student", "tutorial", "course"],
    rules: "Learning-focused. Tools must help learners, not just promote.",
    contentTips: "Position as a free resource for learners. Offer value before asking.",
    memberCount: "4M+",
  },
  {
    name: "r/ADHD",
    platform: "Reddit",
    url: "https://reddit.com/r/ADHD",
    tags: ["adhd", "productivity", "focus", "learning", "mental health"],
    rules: "Supportive community. No unsolicited advice. Product mentions need genuine value.",
    contentTips: "Share personal story of how your tool helps ADHD workflows. Be authentic.",
    memberCount: "1.8M+",
  },
  {
    name: "r/productivity",
    platform: "Reddit",
    url: "https://reddit.com/r/productivity",
    tags: ["productivity", "tool", "workflow", "efficiency", "app"],
    rules: "Focus on productivity gains. Show before/after workflow.",
    contentTips: "Demo a specific workflow improvement. Numbers help (saved X hours/week).",
    memberCount: "2M+",
  },
  {
    name: "r/ArtificialInteligence",
    platform: "Reddit",
    url: "https://reddit.com/r/ArtificialInteligence",
    tags: ["ai", "ml", "gpt", "llm", "artificial intelligence", "automation"],
    rules: "AI-focused discussion. Show what's novel about your AI approach.",
    contentTips: "Highlight unique AI use case. Share benchmarks or demos.",
    memberCount: "500k+",
  },
  {
    name: "r/ChatGPT",
    platform: "Reddit",
    url: "https://reddit.com/r/ChatGPT",
    tags: ["ai", "gpt", "chatgpt", "prompt", "automation"],
    rules: "ChatGPT and AI tools community. Show practical applications.",
    contentTips: "Demo with real examples. 'I built X that does Y with GPT' format works well.",
    memberCount: "6M+",
  },
  {
    name: "r/LocalLLaMA",
    platform: "Reddit",
    url: "https://reddit.com/r/LocalLLaMA",
    tags: ["ai", "llm", "local", "open source", "developer"],
    rules: "Technical AI community. Open source angle appreciated.",
    contentTips: "Share technical details, model choices, and performance metrics.",
    memberCount: "400k+",
  },
  {
    name: "r/marketing",
    platform: "Reddit",
    url: "https://reddit.com/r/marketing",
    tags: ["marketing", "growth", "distribution", "saas", "founder"],
    rules: "Marketing professionals. Tactical content wins. No guru spam.",
    contentTips: "Share your distribution experiment results with data.",
    memberCount: "800k+",
  },
  {
    name: "r/growmybusiness",
    platform: "Reddit",
    url: "https://reddit.com/r/growmybusiness",
    tags: ["growth", "small business", "marketing", "customers"],
    rules: "Small business growth focus. Practical advice appreciated.",
    contentTips: "Share customer acquisition tactics that worked for you.",
    memberCount: "100k+",
  },
  {
    name: "Product Hunt",
    platform: "Product Hunt",
    url: "https://producthunt.com",
    tags: ["launch", "saas", "app", "tool", "startup", "product"],
    rules: "Launch day matters. Prepare hunter, assets, and community support in advance.",
    contentTips: "Launch Tuesday–Thursday. Prepare tagline, gallery, maker comment, and supporter list.",
    memberCount: "Global",
  },
  {
    name: "Indie Hackers",
    platform: "Forum",
    url: "https://indiehackers.com",
    tags: ["indie", "saas", "bootstrap", "revenue", "founder"],
    rules: "Build in public. Share milestones. Engage genuinely with other founders.",
    contentTips: "Post milestone updates: 'Launched X, got Y users in Z days'.",
    memberCount: "100k+",
  },
  {
    name: "Hacker News",
    platform: "Forum",
    url: "https://news.ycombinator.com",
    tags: ["tech", "startup", "developer", "saas", "show hn"],
    rules: "Show HN posts only. Must be substantive. HN crowd is technical and skeptical.",
    contentTips: "Title: 'Show HN: [Product] – [one-line value prop]'. Respond to every comment fast.",
    memberCount: "Global",
  },
  {
    name: "Dev.to",
    platform: "Forum",
    url: "https://dev.to",
    tags: ["developer", "tutorial", "devtool", "coding", "open source"],
    rules: "Write technical articles. Tag appropriately. Cross-posting OK.",
    contentTips: "Write 'How I built X' article with code snippets and lessons learned.",
    memberCount: "1M+",
  },
  {
    name: "WIP.co",
    platform: "Forum",
    url: "https://wip.co",
    tags: ["indie", "maker", "launch", "todo", "build in public"],
    rules: "Daily todos and shipping culture. Active engagement expected.",
    contentTips: "Share daily progress. Celebrate small wins. Community is supportive.",
    memberCount: "10k+",
  },
  {
    name: "Indie Hackers Discord",
    platform: "Discord",
    url: "https://indiehackers.com",
    tags: ["indie", "saas", "discord", "founder", "community"],
    rules: "Multiple channels. Use #show-and-tell and #feedback. No drive-by promotion.",
    contentTips: "Share in feedback channels with specific questions, not just links.",
    memberCount: "50k+",
  },
  {
    name: "Cursor Community Discord",
    platform: "Discord",
    url: "https://discord.gg/cursor",
    tags: ["ai", "cursor", "builder", "developer", "coding"],
    rules: "AI builder community. Show what you built with AI tools.",
    contentTips: "Demo your AI-built product. This audience loves speed-to-market stories.",
    memberCount: "30k+",
  },
  {
    name: "X/Twitter #buildinpublic",
    platform: "X/Twitter",
    url: "https://twitter.com/search?q=%23buildinpublic",
    tags: ["twitter", "build in public", "indie", "founder", "launch"],
    rules: "Thread format works. Share metrics, failures, and wins. Engage with others.",
    contentTips: "Post daily updates. Share screenshots, user count, revenue. Use #buildinpublic.",
    memberCount: "Global",
  },
  {
    name: "LinkedIn Founders",
    platform: "LinkedIn",
    url: "https://linkedin.com",
    tags: ["b2b", "saas", "founder", "professional", "startup"],
    rules: "Professional tone. B2B products perform well. Personal story + business value.",
    contentTips: "Founder story post: 'Why I built X after experiencing Y at [company]'.",
    memberCount: "Global",
  },
  {
    name: "BetaList",
    platform: "Other",
    url: "https://betalist.com",
    tags: ["beta", "launch", "startup", "early users"],
    rules: "Submit for beta listing. Needs working product and landing page.",
    contentTips: "Submit early for beta testers. Good for pre-launch email collection.",
    memberCount: "Global",
  },
  {
    name: "Uneed",
    platform: "Other",
    url: "https://uneed.best",
    tags: ["launch", "directory", "tool", "saas", "indie"],
    rules: "Tool directory. Submit with good screenshots and description.",
    contentTips: "Free listing. Good for SEO backlinks and early discovery.",
    memberCount: "Global",
  },
  {
    name: "r/IMadeThis",
    platform: "Reddit",
    url: "https://reddit.com/r/IMadeThis",
    tags: ["maker", "project", "app", "tool", "creative"],
    rules: "Show what you made. Original creations only.",
    contentTips: "Visual demo is key. Show the product in action, not just describe it.",
    memberCount: "30k+",
  },
  {
    name: "r/InternetIsBeautiful",
    platform: "Reddit",
    url: "https://reddit.com/r/InternetIsBeautiful",
    tags: ["web", "tool", "useful", "free", "app"],
    rules: "Must be genuinely useful and free or freemium. High quality bar.",
    contentTips: "Only post if your tool is immediately useful without signup friction.",
    memberCount: "17M+",
  },
];

export function scoreCommunity(
  community: CommunitySeed,
  keywords: string[]
): number {
  const normalizedTags = community.tags.map((t) => t.toLowerCase());
  let score = 0;

  for (const keyword of keywords) {
    const kw = keyword.toLowerCase();
    if (normalizedTags.some((tag) => tag.includes(kw) || kw.includes(tag))) {
      score += 3;
    }
    if (community.name.toLowerCase().includes(kw)) {
      score += 2;
    }
    if (community.rules.toLowerCase().includes(kw)) {
      score += 1;
    }
  }

  return Math.min(10, Math.max(1, score));
}

export function extractKeywords(input: {
  productName: string;
  description: string;
  targetAudience: string;
}): string[] {
  const text = `${input.productName} ${input.description} ${input.targetAudience}`.toLowerCase();
  const tokens = text
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3);

  const stopWords = new Set([
    "that", "this", "with", "from", "your", "have", "will", "they",
    "been", "were", "their", "what", "when", "make", "like", "just",
    "over", "such", "take", "than", "them", "well", "also", "into",
    "help", "helps", "tool", "platform", "users", "people", "using",
  ]);

  return [...new Set(tokens.filter((t) => !stopWords.has(t)))].slice(0, 20);
}
