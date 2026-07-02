# BuilderRadar

**From Product to First Users.**

BuilderRadar helps indie hackers, solo founders, and AI builders find their first users — not by writing marketing copy, but by finding where their audience is, how to position, and creating a concrete launch plan.

## Features (MVP)

- **Community Finder** — Find relevant Subreddits, Discords, forums, and platforms
- **Positioning Engine** — Scored feedback on clarity, value, audience, and CTA
- **AI Roast** — Brutally honest product and landing page feedback
- **First 100 Users Plan** — 14-day day-by-day launch roadmap

## Quick Start

```bash
cd builderradar
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|----------|----------|-------------|
| `OPENAI_API_KEY` | No | OpenAI API key for AI-powered analysis. Without it, the app uses smart mock data based on your product input. |

## Tech Stack

- **Next.js 16** (App Router)
- **Tailwind CSS 4**
- **Vercel AI SDK** + OpenAI
- **Zod** for validation
- Client-side storage for credits and reports (no database needed for MVP)

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── analyze/page.tsx      # Product input form
│   ├── report/[id]/page.tsx  # Analysis report view
│   └── api/analyze/route.ts  # Analysis API endpoint
├── components/
│   ├── Header.tsx
│   ├── AnalyzeForm.tsx
│   ├── ReportView.tsx
│   └── ScoreBadge.tsx
└── lib/
    ├── analysis.ts           # AI analysis pipeline
    ├── communities.ts        # Curated community database
    ├── storage.ts            # Client-side credits & reports
    └── types.ts              # Zod schemas & types
```

## Monetization (planned)

- **Free:** 3 analyses
- **Pro:** €14/month — 20 analyses
- **Premium:** €29/month — unlimited + launch planner

## License

MIT
