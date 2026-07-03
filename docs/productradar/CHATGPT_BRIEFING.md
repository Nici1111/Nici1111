# ProductRadar — ChatGPT Briefing

> Copy-paste dieses Dokument in ChatGPT, um an der kombinierten Plattform weiterzuarbeiten (Marketing, Pitch, Features, Roadmap, etc.).

---

## Kontext

Wir kombinieren zwei bestehende MVP-Apps zu **einer B2B-SaaS-Plattform**:

| Ursprung | Fokus | Mission |
|----------|-------|---------|
| **BuilderRadar** | Distribution & Launch | „From Product to First Users“ |
| **Customer Voice AI** | Feedback & Product Decisions | „Stop guessing. Listen to your users.“ |

**Neuer Arbeitstitel:** ProductRadar  
**Neue Tagline:** *„Find users. Listen to them. Build what matters.“*  
**Alternativ (DE):** *„Nutzer finden. Zuhören. Das Richtige bauen.“*

---

## Das Problem

Solo-Founder und kleine SaaS-Teams haben zwei kritische Lücken:

**Vor dem Launch:**
- Wo ist meine Zielgruppe? (Reddit, Discord, Communities)
- Wie positioniere ich mein Produkt?
- Wie gewinne ich die ersten 10–100 Nutzer?

**Nach dem Launch:**
- Feedback kommt von überall (App Store, Reddit, Support, E-Mail)
- Niemand hat den Überblick
- Falsche Features werden gebaut, Bugs werden zu spät erkannt
- „Was sollten wir als Nächstes bauen?“ bleibt unbeantwortet

Bestehende Tools lösen nur **eine Hälfte**: Productboard/Canny (Feedback, teuer), Kraftful (Reviews), oder generische Launch-Guides (kein Tool).

---

## Die Lösung: ProductRadar

Eine **Founder Platform** mit zwei Modulen unter einem Dach:

### Modul 1: LAUNCH (ex BuilderRadar)

| Feature | Beschreibung |
|---------|--------------|
| Community Finder | Passende Subreddits, Discords, Foren mit Regeln & Content-Tipps |
| Positioning Engine | Score für Klarheit, Value Prop, Zielgruppe, CTA |
| AI Roast | Ehrliches Feedback zu Website, Copy, Pricing |
| First 100 Users Plan | 14-Tage Launch-Roadmap: Wo, wann, was posten |

### Modul 2: VOICE (ex Customer Voice AI)

| Feature | Beschreibung |
|---------|--------------|
| Feedback Sync | App Store Reviews + Reddit (später: Discord, Zendesk, Gmail) |
| AI-Kategorisierung | 7 Kategorien: Feature Request, Bug, Praise, Complaint, Question, Pricing, UX |
| Sentiment Dashboard | Positive/Neutral/Negative + Trends über Zeit |
| Top Features & Problems | Geclusterte Themes mit Häufigkeit |
| What to Build Next | KI-Empfehlung: „Bau Dark Mode zuerst — 42 Erwähnungen“ |
| Weekly Report | Automatischer Markdown-Report per E-Mail |

### Shared Layer (gemeinsam)

- **Ein Onboarding:** Produktname, Website, App Store Link, Zielgruppe, Subreddits
- **Eine Produkt-Profil-Datenbank**
- **Gemeinsame Community-DB** (30+ kuratierte Communities)
- **Gemeinsame AI-Pipeline** (Analyse, Clustering, Empfehlungen)
- **Ein Login, ein Abo, ein Dashboard**

---

## Zielgruppe

**Primär:**
- SaaS-Startups (1–20 Mitarbeiter)
- Solo-Founder / Indie Hacker
- App-Entwickler mit User-facing Product
- AI Builder (Cursor, Lovable, Bolt)

**Sekundär:**
- Product Manager in kleinen Teams
- Agencies mit mehreren Client-Produkten

**NICHT (vorerst):** Enterprise (100+ MA), Non-Tech

---

## USP / Differenzierung

| Wettbewerber | Was sie machen | Was ProductRadar anders macht |
|--------------|----------------|-------------------------------|
| Productboard | Feature Voting, Enterprise PM | Günstiger, AI-first, Launch + Voice |
| Kraftful | App Review Analysis | + Reddit, + Launch, + „Was bauen?“ |
| Canny | Feedback Boards | Kein Voting — AI sagt was zu tun ist |
| ChatGPT | Manuell Copy-Paste | Automatisiert, Historie, Trends |
| Indie Guides / PH | Launch-Tipps | Konkreter Plan + laufendes Feedback |

**Kern-USP in einem Satz:**  
*„Die einzige Plattform, die dir sagt, wo du deine ersten Nutzer findest — und was du bauen sollst, wenn sie da sind.“*

---

## Monetarisierung

| Tier | Preis | Launch | Voice |
|------|-------|--------|-------|
| **Free** | 0 € | 1 Analyse | 100 Feedback/Monat, 1 Projekt |
| **Pro** | 29 €/Monat | Unbegrenzt | Unbegrenzt + Weekly Reports |
| **Business** | 59 €/Monat | + Launch Planner | 5 Projekte, Team (3 Seats), Export |

**Zusatz (später):** API, White-Label, Accelerator-Deals

**Unit Economics (Pro, 29 €):**
- AI-Kosten: ~8–12 €/Monat bei aktivem Nutzer
- Bruttomarge: ~55–65 %
- Break-even: ~5 zahlende Kunden

**12-Monats-Ziel (realistisch):** 150 Pro + 20 Business ≈ **5.530 € MRR**

---

## Tech Stack (bereits gebaut)

| Layer | Technologie |
|-------|-------------|
| Frontend | Next.js 16, TypeScript, Tailwind CSS 4 |
| Charts | Recharts |
| Backend | Next.js API Routes |
| Database | Supabase PostgreSQL (Schema vorhanden) |
| Auth | Supabase Auth (geplant) |
| AI | OpenAI GPT-4o-mini via Vercel AI SDK |
| Payments | Stripe (geplant) |
| Email | Resend für Weekly Reports (geplant) |
| Hosting | Vercel |

**Codebase Status:**
- `builderradar/` — MVP fertig (Landing, Analyse, Report)
- `customer-voice-ai/` — MVP fertig (Sync, Dashboard, Canvas)
- **Merge-Aufwand:** ca. 1–2 Wochen (60–70 % Code-Overlap)

**Datenquellen (MVP):**
- App Store: iTunes RSS (funktioniert, getestet mit 150 Reviews)
- Reddit: Public JSON API (kann serverseitig 403 geben → OAuth für Production)
- Communities: Kuratierte DB mit 30+ Einträgen

---

## Roadmap (12 Monate)

| Monat | Fokus |
|-------|-------|
| 1–2 | Merge zu ProductRadar, unified Onboarding + Dashboard |
| 3 | Supabase Auth + Stripe Billing |
| 4 | Product Hunt Launch |
| 5 | Discord Integration (Voice) |
| 6 | Weekly Email Reports (Resend) |
| 7 | Google Play Reviews |
| 8 | Zendesk / Intercom Integration |
| 9 | Launch Planner (Premium) |
| 10 | Team Features, API |
| 11–12 | 200+ zahlende Kunden, Break-even |

---

## Marketing

**Kanäle:**
- Product Hunt
- r/SaaS, r/indiehackers, r/ProductManagement
- Twitter/X #buildinpublic
- SEO: „app store feedback analysis“, „where to launch saas“
- Dogfooding: ProductRadar für ProductRadar

**Viral Hooks:**
- AI Roast (shareable auf X)
- Weekly Insight: „This week: 42 users want Dark Mode“
- Launch Case Studies: „0 → 100 users in 14 days“

---

## Gründer-Kontext

- Solo-Gründer, technisch versiert
- Nutzt bereits Resend.com für andere App → Interesse an B2B-SaaS
- Beide MVPs im Repo, validierung übersprungen — direkt gebaut
- Präferenz: B2B, monatliche Recurring Revenue, PLG (Product-Led Growth)

---

## Aufgaben für ChatGPT

Nutze dieses Briefing für:
- [ ] Pitch Deck Outline
- [ ] Landing Page Copy (DE + EN)
- [ ] Product Hunt Launch Post
- [ ] Pricing-Optimierung
- [ ] Feature-Priorisierung
- [ ] Wettbewerbsanalyse vertiefen
- [ ] Investor One-Pager
- [ ] E-Mail-Sequenzen für Onboarding
- [ ] SEO-Content-Plan
- [ ] Namensfindung (ProductRadar vs. Alternativen)

---

## Dateien im Repo

```
/workspace/
├── builderradar/           # Launch-Modul MVP
├── customer-voice-ai/      # Voice-Modul MVP
└── docs/productradar/
    ├── CHATGPT_BRIEFING.md          # Dieses Dokument
    └── BUSINESS_MODEL_CANVAS.md     # Business Model Canvas
```

---

*Stand: Juli 2026*
