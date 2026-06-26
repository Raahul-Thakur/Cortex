# Cortex

**Behavioral Intelligence for the Music Industry.**

Cortex is an artist-profile intelligence tool. Upload streaming, catalog,
save, follow, and profile-visit data and Cortex diagnoses how discovery
converts into durable fandom. It returns:
observations, patterns, audience segments, ranked interventions, a defensible
confidence score, the next experiment to run, and a behavior graph of how it all
connects.

---

## Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

The app ships in **mock mode** — a deterministic on-device analyst. No API key,
no network, instant, identical every run. Perfect for demos.

### Go live with a real model

```bash
cp .env.example .env
# .env
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-opus-4-8
```

The provider is fully abstracted (`src/lib/ai/`). Adding OpenAI / a local model
= implement `AnalystProvider` and add one `case` in `src/lib/ai/index.ts`.
Nothing else changes — same `AnalysisResult` shape flows everywhere.

---

## The 3-minute demo path

1. **Landing** → "Analyze Your Music Ecosystem"
2. **Analyze** → load the **Mira Sol artist profile** sample
3. **Run analysis** → lands on the **Report**
4. Scroll: summary → observations (with evidence) → patterns → segments →
   interventions → confidence → **next experiment**
5. **View behavior graph** → the story as a typed network

The **Dashboard** starts empty; run one of the bundled samples to create your first report.

---

## Architecture

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 14 (App Router) + TS | One stack, one deploy. No separate API server. |
| Styling | Tailwind | Dark "terminal × intelligence lab" theme. |
| AI | `AnalystProvider` interface + Mock / Anthropic | Swappable model; demo never depends on a live call. |
| Store | JSON file behind `Repository` | Zero setup; swap to SQLite/Postgres by rewriting one file. |
| Graph | React Flow | Derived from the AI's extracted entities — a story, not a hairball. |
| Parsing | papaparse (CSV) + text | CSV / TXT / paste. (PDF is a stretch goal — see below.) |

```
src/
  app/            landing · dashboard · analyze · reports/[id] · graph/[id] · api/*
  components/     Nav · ui · ConfidenceMeter · BehaviorGraph
  lib/            types · store · parse · graph · samples · ai/
data/             reports.json (store) · samples/*.csv
```

The contract lives in [`src/lib/types.ts`](src/lib/types.ts) — every input type
produces the **same** `AnalysisResult`. That uniformity is the product.

---

## Stretch goals (deliberately out of v1)

- **PDF ingestion** — real IG/Spotify exports are screenshots; parses to garbage. Add `pdf-parse` + an OCR fallback when there's a real need.
- **Auth + multi-tenant** — single-user demo today.
- **Trend tracking across profiles** — compare artist conversion over time.
- **Streaming the analysis** (token-by-token) for extra "thinking" theater.
```
