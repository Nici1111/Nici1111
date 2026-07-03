# ProductRadar — Business Model Canvas

> Kombinierte Plattform aus BuilderRadar (Launch) + Customer Voice AI (Voice)  
> Tagline: *„Find users. Listen to them. Build what matters.“*

---

## Visuelles Layout (klassisches BMC)

```
┌──────────────┬──────────────┬──────────────────┬──────────────────────┬──────────────────┐
│ KEY          │ KEY          │ VALUE            │ CUSTOMER             │ CUSTOMER         │
│ PARTNERS     │ ACTIVITIES   │ PROPOSITIONS     │ RELATIONSHIPS        │ SEGMENTS         │
│              │              │                  │                      │                  │
│ OpenAI       │ Feedback     │ Find your first  │ Self-service PLG     │ SaaS Startups    │
│ Apple RSS    │ sync & AI    │ users in minutes │ Automated weekly     │ (1-20 people)    │
│ Reddit API   │ analysis     │ Know what to     │ reports              │                  │
│ Vercel       │ Community    │ build next —     │ In-app insights      │ Solo Founders    │
│ Supabase     │ curation     │ backed by data   │ Build-in-public      │ Indie Hackers    │
│ Stripe       │ Launch plan  │                  │ community            │                  │
│ Resend       │ generation   │ Cheaper than     │ Docs & tutorials     │ App Developers   │
│              │              │ Productboard,    │ Onboarding for       │                  │
│ Zendesk etc. │ Product      │ smarter than     │ Business tier        │ Product Managers │
│ (later)      │ dashboard    │ spreadsheets     │                      │ (small teams)    │
│              │ dev          │                  │                      │                  │
│              │              │ One tool from    │                      │ AI Builders      │
│              │              │ launch to PMF    │                      │                  │
├──────────────┼──────────────┤                  ├──────────────────────┤                  │
│ KEY          │              │                  │ CHANNELS             │                  │
│ RESOURCES    │              │                  │                      │                  │
│              │              │                  │ Product Hunt         │                  │
│ AI/ML        │              │                  │ Reddit (r/SaaS etc.) │                  │
│ pipeline     │              │                  │ Twitter/X            │                  │
│              │              │                  │ SEO                  │                  │
│ Community DB │              │                  │ Indie Hackers        │                  │
│ (30+ sources)│              │                  │ Word of mouth        │                  │
│              │              │                  │ Integration market-  │                  │
│ Founder/     │              │                  │ places (later)       │                  │
│ dev team     │              │                  │                      │                  │
│              │              │                  │                      │                  │
│ Growing      │              │                  │                      │                  │
│ feedback +   │              │                  │                      │                  │
│ launch data  │              │                  │                      │                  │
│ (data moat)  │              │                  │                      │                  │
├──────────────┴──────────────┴──────────────────┴──────────────────────┴──────────────────┤
│ COST STRUCTURE                              │ REVENUE STREAMS                            │
│                                             │                                            │
│ Fixed: ~€85/mo (Vercel, Supabase, tools)   │ Freemium SaaS:                             │
│ Variable: ~€0.02/feedback + ~€0.30/analysis │   Free:  €0   (1 Launch, 100 Voice/mo)  │
│ At 500 users: ~€500-1000/mo infra           │   Pro:   €29/mo (unlimited both modules)  │
│                                             │   Business: €59/mo (teams, 5 projects)    │
│                                             │                                            │
│                                             │ Future: API, White-label, Enterprise      │
└─────────────────────────────────────────────┴────────────────────────────────────────────┘
```

---

## 1. Customer Segments

### Primär
- **SaaS-Startups** (1–20 Mitarbeiter) — haben Produkt, brauchen Distribution + Feedback-Überblick
- **Solo-Founder / Indie Hacker** — bauen mit AI-Tools, strugglen mit „was als Nächstes?“
- **App-Entwickler** — iOS/Android mit App Store Reviews als Feedback-Kanal

### Sekundär
- **Product Manager** in kleinen Teams ohne Productboard-Budget
- **AI Builder** — schnell gebaut, brauchen Launch + Iteration
- **Agencies** — mehrere Client-Produkte (Business Tier)

### Nicht Zielgruppe (v1)
- Enterprise (100+ MA) — zu komplex, brauchen Sales
- Non-Tech-Unternehmen
- Reine Content-Creator ohne Software-Produkt

---

## 2. Value Propositions

### Für Launch-Modul
- „Finde in 60 Sekunden, wo deine ersten Nutzer hängen“
- Konkreter 14-Tage-Plan statt generischer Marketing-Tipps
- AI Roast — ehrliches Landing-Page-Feedback

### Für Voice-Modul
- „Hör auf zu raten — wisse, was Nutzer wirklich wollen“
- Automatische Antwort auf: **„Was bauen wir als Nächstes?“**
- Weekly Reports sparen 5–10h manuelle Feedback-Analyse

### Kombiniert (Hauptversprechen)
> **„Die einzige Plattform von Launch bis Product-Market Fit.“**

- Ein Tool statt fünf (Productboard + Launch-Guide + ChatGPT + Excel + Reddit)
- Daten über Zeit: Launch-Kanal + Feedback-Trend = bessere Entscheidungen
- Günstiger Einstieg (29 €) vs. Productboard (20–80 €/User)

---

## 3. Channels

| Phase | Kanal | Zweck |
|-------|-------|-------|
| Launch | Product Hunt | Erste 500–2000 Signups |
| Ongoing | r/SaaS, r/indiehackers, r/ProductManagement | Community, Credibility |
| Ongoing | Twitter/X #buildinpublic | Viral (Roast, Weekly Insights) |
| Long-term | SEO | „customer feedback tool“, „saas launch plan“ |
| Long-term | Indie Hackers Forum | Founder Community |
| Later | Integration Marketplaces | Zendesk, Intercom App Stores |
| Later | Accelerator Partnerships | YC-style programs, Startup accelerators |

---

## 4. Customer Relationships

| Typ | Beschreibung |
|-----|--------------|
| **Self-Service (PLG)** | Onboarding ohne Sales-Call, Free Tier zum Testen |
| **Automated** | Weekly Email Reports, In-App Recommendations |
| **Community** | Discord/Slack für Power User (später) |
| **Personal** | Onboarding-Call für Business Tier |
| **Transparent** | Build-in-public — ProductRadar nutzt ProductRadar |

**Retention-Mechanismen:**
- Wöchentliche Reports → Grund, einzuloggen
- Historische Trends → Daten-Moat, Wechselkosten
- Launch → Voice Journey → Nutzer bleibt von Tag 1 bis PMF

---

## 5. Revenue Streams

### Hauptmodell: Freemium SaaS (monatlich)

| Plan | Preis | Launch | Voice | Ziel |
|------|-------|--------|-------|------|
| Free | 0 € | 1 Analyse | 100 Feedback/Mo | Acquisition |
| Pro | 29 €/Mo | ∞ | ∞ + Reports | Core Revenue |
| Business | 59 €/Mo | + Planner | 5 Projekte, 3 Seats | Expansion |

### Zukünftige Streams
- **API Access** — usage-based für Entwickler
- **White-Label** — Agencies rebranded reports
- **Enterprise** — custom pricing, SSO, SLA
- **Affiliate** — Product Hunt Ship, Beehiiv, etc.

### Revenue-Ziel Jahr 1
- 150 Pro × 29 € = 4.350 €
- 20 Business × 59 € = 1.180 €
- **≈ 5.530 € MRR / ~66.000 € ARR**

---

## 6. Key Resources

| Ressource | Beschreibung |
|-----------|--------------|
| **AI Pipeline** | GPT-4o-mini für Analyse, Clustering, Empfehlungen |
| **Community Database** | 30+ kuratierte Subreddits, Foren, Plattformen |
| **Codebase** | Zwei funktionierende MVPs (BuilderRadar + Customer Voice AI) |
| **Feedback Dataset** | Wächst mit jedem Sync — Trend- und Cluster-Moat |
| **Brand & Domain** | ProductRadar (oder Final Name) |
| **Founder/Team** | Technische Umsetzung, PLG-Marketing |
| **Infrastructure** | Vercel, Supabase, OpenAI API |

---

## 7. Key Activities

| Aktivität | Priorität |
|-----------|-----------|
| Feedback-Sync (App Store, Reddit) betreiben | P0 |
| AI-Analyse & Empfehlungen verbessern | P0 |
| Community-DB pflegen & erweitern | P0 |
| Launch-Pläne generieren | P0 |
| Weekly Reports versenden | P1 |
| Product Development (Merge, Auth, Billing) | P0 |
| Content Marketing & SEO | P1 |
| Integrationen (Discord, Zendesk) | P2 |
| Customer Support | P1 |

---

## 8. Key Partners

| Partner | Rolle |
|---------|-------|
| **OpenAI** | AI-Analyse Engine |
| **Apple (iTunes RSS)** | App Store Review Daten |
| **Reddit** | Community Feedback (API/OAuth) |
| **Vercel** | Hosting, Cron Jobs |
| **Supabase** | Database, Auth |
| **Stripe** | Payments, Subscriptions |
| **Resend** | Transactional Email (Weekly Reports) |
| **Zendesk / Intercom** | Feedback-Integrationen (später) |
| **Product Hunt** | Launch-Distribution |
| **Accelerators** | B2B Distribution (später) |

---

## 9. Cost Structure

### Fixkosten (MVP-Phase)
| Posten | Kosten/Monat |
|--------|--------------|
| Vercel Pro | ~20 € |
| Supabase Pro | ~25 € |
| Domain, Tools | ~20 € |
| Resend | ~0–20 € |
| **Gesamt Fix** | **~65–85 €** |

### Variable Kosten
| Posten | Kosten |
|--------|--------|
| OpenAI pro Feedback-Item | ~0,01–0,03 € |
| OpenAI pro Launch-Analyse | ~0,25–0,45 € |
| Bei 500 aktiven Pro-Nutzern | ~400–800 €/Mo |

### Break-Even
- **~5 Pro-Kunden** (29 €) decken Fixkosten
- **~30 Pro-Kunden** für nachhaltiges Solo-Einkommen
- **~150 Pro-Kunden** für Vollzeit + Wachstum

---

## KPIs (North Star Metrics)

| Metrik | Ziel Monat 6 | Ziel Monat 12 |
|--------|--------------|---------------|
| MRR | 1.500 € | 5.500 € |
| Zahlende Kunden | 50 | 170 |
| Free → Pro Conversion | 5 % | 8 % |
| Monatlicher Churn | < 8 % | < 5 % |
| Weekly Active Projects | 200 | 800 |
| NPS | > 40 | > 50 |

---

## Wettbewerbs-Positionierung

```
                    Enterprise
                        │
           Productboard │  Unwrap.ai
                        │
    Teuer ──────────────┼────────────── Günstig
                        │
              Canny     │  ★ ProductRadar
                        │    (Launch + Voice)
           Kraftful     │
                        │
                    Indie/SMB
```

**Position:** Günstig + Indie-fokussiert + Launch UND Voice in einem Tool.

---

*Business Model Canvas · ProductRadar · Juli 2026*  
*Basierend auf dem Framework von Alexander Osterwalder*
