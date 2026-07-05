# Customer Voice AI

**Stop guessing. Listen to your users.**

Turn customer feedback from App Store, Reddit, and more into clear product decisions.

## Features

- **Multi-Source Sync** — App Store reviews + Reddit communities
- **AI Analysis** — Sentiment, categorization, theme extraction
- **Dashboard** — Sentiment trends, top features, top problems
- **Product Insights** — AI-generated actionable insights
- **What to Build Next** — Prioritized recommendation engine
- **Weekly Reports** — Automated markdown reports
- **Business Model Canvas** — Interactive BMC at `/canvas`

## Quick Start

```bash
cd customer-voice-ai
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | No | Enables AI analysis. Without it, smart rule-based fallback is used. |
| `NEXT_PUBLIC_SUPABASE_URL` | No | Supabase project URL (future production DB) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | No | Supabase service role for server operations |

**Note:** The MVP uses file-based storage (`.data/` directory) so it works out of the box without Supabase. Migrate to Supabase for production using `supabase/schema.sql`.

## Usage

1. Go to `/onboarding` and create a project
2. Enter product name, App Store link, and relevant subreddits
3. Feedback syncs automatically from App Store + Reddit
4. View dashboard with insights, charts, and recommendations
5. Generate weekly reports with one click
6. Explore the Business Model Canvas at `/canvas`

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript** + **Tailwind CSS 4**
- **Recharts** for data visualization
- **Vercel AI SDK** + OpenAI GPT-4o-mini
- **Supabase** (schema ready, file storage for MVP)
- **Vercel** hosting

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── onboarding/page.tsx         # Project setup
│   ├── projects/page.tsx           # Project list
│   ├── projects/[id]/page.tsx      # Dashboard
│   ├── canvas/page.tsx             # Business Model Canvas
│   └── api/projects/               # API routes
├── components/                     # UI components
└── lib/
    ├── ai/analysis.ts              # AI pipeline
    ├── sources/                    # App Store + Reddit fetchers
    ├── store.ts                    # File-based data store
    └── sync.ts                     # Sync orchestration
supabase/
└── schema.sql                      # Production database schema
```

## Monetization

| Tier | Price | Features |
|------|-------|----------|
| Free | €0 | 1 project, 100 feedback/month |
| Pro | €19/mo | Unlimited feedback, AI reports, trends |
| Business | €49/mo | 5 projects, team access, export |

## License

MIT
