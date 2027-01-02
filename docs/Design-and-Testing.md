# Design and Testing Documentation — Ask the 2026 Archive

**Author:** Isaac Tetteh-Apotey
**Version:** v1.0.0
**Last Updated:** 2 January 2027
**Archive Period:** 2026 (January–December 2026) · **Build Period:** January 2027
**Related:** [AI Tooling & Development Provenance](ai-tooling.md) (`tooling:archive-build-jan2027`)

---

## 1. Executive Summary

The 2026 Interactive Archive is a full-stack web application documenting the year's research, engineering, and professional transition. It combines a React 19 + TypeScript + Tailwind CSS v4 frontend with an Express 4 + TypeScript backend integrated with `@google/genai` (`ai.interactions.create`, `model: "gemini-helium"`).

Key capabilities include:

- **Grounded RAG assistant:** TF-IDF cosine retrieval over an 18-chunk local corpus (`src/data/corpus.json`), strict JSON schema response from Gemini, clickable `[source_id]` citations, and a 100-entry in-memory LRU cache.
- **Data-driven narrative sections:** 15-milestone chronological record, three research papers with bundled PDFs and DOIs, 11 featured projects plus the 11 Hugging Face Spaces catalog, interactive parallel multi-chat topology explorer, and a "What I Got Wrong" ledger.
- **Five switchable color themes:** Archival Paper (light) plus Midnight, Emerald, Crimson, and Amber (dark), controlled by CSS custom properties and persisted in `localStorage`.
- **Inline SVG validation plates:** interactive TerrainForge DEM vs SRTM chart and Ghana Grid RMS error chart, rendered with zero external image dependencies.
- **Offline-safe automated testing:** 11 deterministic tests using Node's built-in `node:test` runner; external Gemini and network calls are mocked.
- **Resilience by design:** 10s upstream timeout with graceful corpus-excerpt fallback, exponential backoff on transient 5xx, 429 quota fast-fail, structured `AiServiceError` propagation, and strict citation filtering.

---

## 2. Architecture Diagrams

### 2.1 High-Level System Architecture

```mermaid
flowchart TB
    subgraph CLIENT["CLIENT LAYER (React 19 + Vite 8 + Tailwind v4)"]
        APP["src/App.tsx<br/>(5 CSS-variable themes)"]
        HP["HeroPlates.tsx<br/>(Inline SVG charts)"]
        TL["TimelineSection.tsx"]
        RS["ResearchSection.tsx"]
        PS["ProjectsSection.tsx<br/>+ ProjectModal.tsx"]
        MS["MethodSection.tsx"]
        RF["ReflectionSection.tsx"]
        AD["AssistantDrawer.tsx"]
        APP --> HP
        APP --> TL
        APP --> RS
        APP --> PS
        APP --> MS
        APP --> RF
        APP --> AD
    end

    subgraph BACKEND["BACKEND LAYER (Express 4 · server.ts)"]
        API["server/routes.ts<br/>POST /api/ask · GET /api/health"]
        CACHE["server/cache.ts<br/>100-entry LRU Cache"]
        RAG["server/ragRetriever.ts<br/>TF-IDF Cosine Similarity"]
        LLM["server/llmService.ts<br/>@google/genai · gemini-helium<br/>strict JSON · 5xx backoff · 429 fast-fail"]
        API --> CACHE
        API --> RAG
        API --> LLM
    end

    subgraph DATA["DATA LAYER (src/data/*.json)"]
        CORPUS["corpus.json<br/>(18 pre-chunked sources)"]
        TIMELINE["timeline.json"]
        PROJECTS["projects.json"]
        SPACES["spaces.json"]
        RESEARCH["research.json"]
        METHOD["methodology.json"]
    end

    AD -->|REST JSON| API
    RAG --> CORPUS
    TL --> TIMELINE
    PS --> PROJECTS
    PS --> SPACES
    RS --> RESEARCH
    MS --> METHOD
```

### 2.2 Query & Grounding Sequence

```mermaid
sequenceDiagram
    autonumber
    actor U as Visitor
    participant C as AssistantDrawer.tsx
    participant A as POST /api/ask
    participant K as LruCache (100 entries)
    participant R as RagRetriever (TF-IDF)
    participant G as Gemini (ai.interactions.create)
    participant D as src/data/corpus.json

    U->>C: "How did TerrainForge outperform SRTM?"
    C->>A: POST { query }
    A->>A: Validate length (3–500 chars)
    A->>K: get(normalizeQueryKey(query))
    alt cache hit
        K-->>A: cached AskApiResponse
        A-->>C: 200 JSON (cached: true)
        C-->>U: render answer + clickable citations
    else cache miss
        A->>R: retrieve(query, topK = 4)
        R->>D: load chunks
        D-->>R: chunks + source IDs + sectionAnchors
        R-->>A: top 4 ranked chunks
        A->>G: system_instruction + grounded prompt + JSON schema (store: false)
        alt Gemini 200
            G-->>A: strict JSON { answer, citations, confidence }
            A->>A: parseStructuredPayload (filter valid source IDs)
            A->>K: set(cacheKey, payload)
            A-->>C: 200 JSON (cached: false)
            C-->>U: render answer + clickable [source_id]
        else 5xx transient
            A->>G: retry with exponential backoff (maxRetries = 1, baseDelayMs = 500ms)
            G-->>A: response or final AiServiceError
            A-->>C: structured JSON error + Retry button
        else 10s timeout / 429 quota / MISSING_API_KEY / 403 auth
            A-->>C: fast-fail AiServiceError + graceful fallback excerpts
            C-->>U: clear error or excerpt fallback with clickable source links
        end
    end
```

### 2.3 Build & Deployment Flow

```mermaid
flowchart LR
    DEV["Local dev<br/>npm run dev (tsx server.ts)"] --> LINT["npm run lint<br/>tsc --noEmit"]
    LINT --> TEST["npm test<br/>node:test (11 tests)"]
    TEST --> BUILD["npm run build<br/>vite build -> dist/"]
    BUILD --> START["NODE_ENV=production<br/>npm start (node server.ts)"]
    START --> DEPLOY["Vercel<br/>tetteh-apotey-archive-2026.vercel.app"]
```

---

## 3. Project Structure

```text
tetteh-apotey-archive-2026/
├── docs/
│   ├── Design-and-Testing.md
│   └── ai-tooling.md
├── public/
│   ├── favicon.svg
│   ├── screenshots/
│   └── papers/
│       ├── grid-optimization-v1.0.1.pdf
│       ├── terrainforge-draft-july-2026.pdf
│       ├── terrainforge-draft-august-2026.pdf
│       └── ita-cadastral-dsr-proposal.pdf
├── server/
│   ├── cache.ts
│   ├── ragRetriever.ts
│   ├── llmService.ts
│   ├── routes.ts
│   └── tests/
│       ├── llm.test.ts
│       └── rag.test.ts
├── src/
│   ├── components/
│   │   ├── layout/        (Navbar, Footer, ThemeSwitcher)
│   │   ├── visuals/       (HeroPlates)
│   │   ├── sections/      (Numbers, Timeline, Research, Projects, Method, Reflection)
│   │   ├── assistant/     (AssistantDrawer)
│   │   └── ui/            (ProjectModal)
│   ├── data/              (timeline, projects, spaces, research, methodology, corpus)
│   ├── hooks/             (useTheme, useRagAssistant)
│   ├── types/             (index.ts)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── server.ts
├── .env.example
├── index.html
├── metadata.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 4. Detailed File-by-File Explanation

### 4.1 Root Configuration & Server Entry

| File | Purpose & Responsibilities |
| :--- | :--- |
| `package.json` | Declares React 19, `@google/genai` (`^2.4.0`), Express 4, Tailwind v4, Lucide React, `dotenv`, `tsx`, and scripts (`dev`, `build`, `start`, `lint`, `test`). |
| `vite.config.ts` | Configures Vite 8 with `@tailwindcss/vite`, `@vitejs/plugin-react`, `@` path alias, and asset copy hook. |
| `server.ts` | Full-stack Express entry point mounting `/api` routes plus Vite middleware in development or serving `dist/` in production on port `3000`. |
| `index.html` | Defines OpenGraph/Twitter metadata, survey-reticle favicon, and loads `Fraunces`, `DM Sans`, and `JetBrains Mono`. |
| `metadata.json` | Hosting-platform manifest defining app name, description, and `majorCapabilities: ["MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"]`. |
| `.env.example` | Documents `GEMINI_API_KEY` and `APP_URL` without secrets. |

### 4.2 Data Layer (`src/data/`)

| File | Purpose & Responsibilities |
| :--- | :--- |
| `timeline.json` | Chronological milestones (pre-2026 through Dec 2026) with `date`, `displayDate`, `quarter`, `category`, `statusLabel`, `sourceId`, `details`. |
| `projects.json` | Featured works with `category`, `period`, `techStack`, `tier`, `metrics`, `lessons`, `liveUrl`, `sourceId`. |
| `spaces.json` | Dated inventory of all 11 Hugging Face Spaces deployed in 2026. |
| `research.json` | Three research papers with DOIs, abstracts, findings, limitations, and direct `/papers/*.pdf` links. |
| `methodology.json` | Four parallel multi-chat topology runs (Malware Classifier, Acme, Capstone, Analyzer) with tool-split distributions. |
| `corpus.json` | 18 pre-chunked grounding passages: `{ id, source, sectionAnchor, text }`. |

### 4.3 Backend Core (`server/`)

| File | Purpose & Responsibilities |
| :--- | :--- |
| `server/llmService.ts` | Server-side `@google/genai` client using `ai.interactions.create` (`gemini-helium`, `store: false`, `response_format` JSON schema), `thinking_level: "minimal"`, citation whitelist filtering, exponential backoff on 5xx (`maxRetries=1`, `baseDelayMs=500ms`), fast-fail on 429/403/missing key, 10s timeout, and `AiServiceError`. |
| `server/ragRetriever.ts` | Tokenization, stop-word filtering, TF-IDF weighting, cosine similarity, and small identifier phrase boost returning the top 4 chunks from `src/data/corpus.json`. |
| `server/cache.ts` | 100-entry in-memory LRU cache keyed by normalized query string. |
| `server/routes.ts` | Express router exposing `POST /api/ask` (input validation 3–500 chars, cache lookup, RAG retrieval, Gemini call, graceful timeout fallback with corpus excerpts, structured error propagation) and `GET /api/health`. |

### 4.4 Frontend Components (`src/components/`)

| File | Purpose & Responsibilities |
| :--- | :--- |
| `layout/Navbar.tsx` | Sticky 3-zone header (`Tetteh-Apotey` · 5 nav links · `Ask Archive` CTA) with responsive mobile drawer. |
| `layout/ThemeSwitcher.tsx` | Segmented theme selector switching between Paper, Midnight, Emerald, Crimson, Amber. |
| `layout/Footer.tsx` | Verified links, Software Heritage archival hash, theme switcher, disclaimers. |
| `visuals/HeroPlates.tsx` | Interactive monograph plate toggling between TerrainForge DEM vs SRTM and Ghana Grid RMS SVG visualizations. |
| `sections/NumbersSection.tsx` | Origin story (5+ failed converters, Jan 2026 units clarification), pull quote, and 12-item metrics ledger. |
| `sections/TimelineSection.tsx` | Dual-filtered timeline (category + period) with accordion details and source IDs. |
| `sections/ResearchSection.tsx` | Interactive four-tier taxonomy filter, 3 paper cards, copyable DOIs, QGIS DEM benchmark table, and direct PDF links. |
| `sections/ProjectsSection.tsx` | Domain-filtered project cards opening `ProjectModal`, plus the full dated table of 11 Hugging Face Spaces. |
| `sections/MethodSection.tsx` | Interactive topology switcher with live diagram, tool-split bars, solo-vs-team reflection, verbatim faculty critique, and 5-stage AI progression. |
| `sections/ReflectionSection.tsx` | Professional milestones (Licence No. 520 path), 9 candid lessons ("What I Got Wrong"), and 2027 goals. |
| `assistant/AssistantDrawer.tsx` | Slide-over RAG assistant drawer with starter prompts, loading/error/retry states, 10s timeout hint, resizable panel, structured-answer rendering, and clickable `[source_id]` chips. |
| `ui/ProjectModal.tsx` | Accessible detail dialog closing on `Escape` or backdrop click. |

### 4.5 Hooks & Types (`src/hooks/`, `src/types/`)

| File | Purpose & Responsibilities |
| :--- | :--- |
| `hooks/useTheme.ts` | Applies `data-theme` and `.dark` class to `<html>`, persisting selection in `localStorage`. |
| `hooks/useRagAssistant.ts` | Calls `POST /api/ask`, manages conversation history, loading state, and propagates structured server errors without mocking replies. |
| `types/index.ts` | Shared TypeScript types for themes, verification tiers, timeline, projects, spaces, research, methodology, corpus, and chat messages. |

---

## 5. Engineering Challenges & How They Were Fixed

| # | Challenge Encountered | Root Cause | Resolution Implemented |
|---|---|---|---|
| 1 | ~60s response latency on local and Vercel | `gemini-helium` defaults to `thinking_level: "high"` (extended thinking), adding heavy reasoning overhead to extractive RAG queries | Passed `generation_config: { thinking_level: "minimal" }` in `server/llmService.ts`; latency dropped to 1.4–5.8s |
| 2 | 20s timeouts under free-tier load | Gemini free-tier rate limits queued requests without an immediate 429 | Upgraded to Tier 1 (Paid) with $5 prepaid; lowered timeout from 30s to 10s after verifying prod 1.4s; added graceful corpus-excerpt fallback |
| 3 | Stale corpus refusal on "How did SRTM outperform TerrainForge?" | Corpus still reflected the July N=9 pilot, where SRTM never won | Added August N=34 corpus chunk + `paper:terrainforge-dodowa`; verified answer changed from refusal to the Bibiani/Mim counter-examples |
| 4 | Audit details polluting every TerrainForge answer | Audit items lived in the main `paper:terrainforge` chunk | Split into `paper:terrainforge-audit` (17 chunks total); updated prompt to detail audits only when asked |
| 5 | "Direct answer:" label prepended to every response | Prompt enforced labeled structure unconditionally | Prompt now uses plain 2–4 sentence answers for simple queries; labeled sections only for limitations, comparisons, audits, lessons |
| 6 | Raw `-` bullet and blank-line artifacts before labels | Model imitated Markdown bullets around labels | Drawer strips stray `-`/`•` markers and blank lines before label parsing; prompt instructs "Label: text" without bullets |
| 7 | Desktop drawer blurred the archive behind it | Backdrop scrim applied universally | Scrim now mobile-only; desktop panel is resizable (drag, double-click, arrow keys, header expand icon) |
| 8 | Vercel prod rate-limit verification | Needed live proof paid tier resolved the throttle | Verified 1.9s / 1.8s / 2.6s / 4.0s / 5.8s production runs; 10.0s graceful fallback → 2.6s recovery documented |

---

## 6. Testing Strategy & Running Locally

### 6.1 Test Suite Coverage

All 11 automated tests are built with Node's native test runner (`node:test` + `node:assert/strict`) executed via `tsx`. Tests are deterministic and offline-safe: external Gemini calls are stubbed.

| Suite | Tests | Coverage |
| :--- | :---: | :--- |
| `server/tests/llm.test.ts` | 5 | `parseStructuredPayload` schema validation & invalid-citation filtering; 503 retry with exponential backoff; 429 fast-fail without retry; structured `MISSING_API_KEY` error; clean 10s timeout without retry |
| `server/tests/rag.test.ts` | 6 | Top-1 retrieval for "false easting discrepancy" (`zenodo:25836411`), "TerrainForge MAE" (`paper:terrainforge`), "Licence No. 520" (`timeline:dec2026`), "EuroSAT ResNet-18" (`hf:eurosat-may2026`), "limitations or audit checks" (`paper:terrainforge-audit`), and "how the archive itself was built" (`tooling:archive-build-jan2027`) |

### 6.2 Local Verification Commands

```bash
# 1. Install dependencies
npm install

# 2. Type check
npm run lint

# 3. Run all 11 offline tests
npm test

# 4. Production build
npm run build

# 5. Production server
NODE_ENV=production npm start
```

---

## 7. Measured Latency & Observed Behavior

### 7.1 Latency (Tier 1, `thinking_level: "minimal"`)

| State | Latency | Notes |
| :--- | :---: | :--- |
| Local cold start + model call | `3.7s` | First query after server boot (`attempt=1`, `modelMs=3686`, `retrievalMs=1`) |
| Local warm model call | `1.8s` | Fresh query (`attempt=1`, `modelMs=1755`, `retrievalMs=1`) |
| Local cache hit (LRU, 100 entries) | `0ms` | Repeat query (`cached=true`, `totalMs=0`) |
| Vercel prod (mobile) | `1.4s` | Serverless cold start minimal; `confidence: high` |
| Vercel prod (desktop) | `1.9s` / `2.8s` / `3.9s` / `5.8s` | Verified across multiple queries |
| Timeout fallback (pre-upgrade) | `20.1s` | Real corpus excerpts returned (verified before Tier 1 upgrade) |
| Timeout ceiling (current) | `10s` | Returns `degraded: true` with excerpts + clickable source links |

### 7.2 Observed Behavior

- **Grounded answer (verified, 10:47):** "How did TerrainForge outperform SRTM?" → 3.4s, `high`, cites `[paper:terrainforge]`, reports all Table 3 metrics, notes Bibiani/Mim honestly.
- **Plain-answer fix (verified, 12:03):** same query → 5.8s, `high`, 2-paragraph answer, no `Direct answer:` label, `paper:terrainforge` chip.
- **Inverse query (verified, 11:51):** "How did SRTM outperform TerrainForge?" → 2.5s, `high`, Bibiani (N=1) and Mim (N=2) + small-sample caveat.
- **Structured answer (verified, 10:49):** "How did TerrainForge outperform SRTM and what are the lessons here?" → 3.6s, `high`, labeled sections including `[paper:terrainforge-audit]` in Caveat.
- **Honest refusal (verified, 10:51):** "How did TerrainForge outperform SRTM and how will this help surveyors?" → 3.3s, `medium`, states the passages do not explicitly cover surveyor benefit, bridges to `[goals:2027]`.
- **Before/after corpus-driven grounding (verified):**
  - *Stale July N=9 index:* "the retrieved archive passages do not show SRTM outperforming TerrainForge…" — refusal to hallucinate.
  - *Updated August N=34 corpus:* Bibiani/Mim counter-examples + Dodowa outlier, citing `[paper:terrainforge]` and `[paper:terrainforge-dodowa]`.
- **Terminology clarification (verified, prod 12:35):** "What was the false easting discrepancy in Ghana Grid?" → 12.1s (pre-upgrade), `high`, cites `[zenodo:25836411]`, quotes the `"false easting"` term directly as a feet-to-metre conversion artifact.
- **Multi-source synthesis:** "What are Isaac's goals for 2027?" → cites `[goals:2027]`, `[paper:terrainforge]`, `[proposal:cadastre]`, `high`, covers publish / validate / ship / learn / career / habits.
- **Timeout fallback (verified, 10:04):** 10.0s fast-fail returned `[paper:terrainforge]`, `[numbers:2026]`, `[paper:terrainforge-dodowa]` excerpts with clickable chips; immediate retry succeeded in 2.6s.

---

## 8. Known Limitations & Non-Claims

1. **AI assistant is scoped to an 18-chunk local corpus.** Answers not represented in the corpus are refused, not invented. It is not a general-purpose chatbot.
2. **Corpus is static.** Editing `src/data/corpus.json` requires a server restart (or Vercel redeploy) to take effect.
3. **No vector embeddings.** Retrieval uses TF-IDF cosine similarity + identifier phrase boost — fast, offline-safe, and good enough for 18 chunks, but not semantic.
4. **Rate-limit state is process-local.** The 100-entry LRU cache is in-memory and resets on serverless cold starts.
5. **Pre-publication audit items are documented, not resolved.** Three TerrainForge audit checks remain queued before the 2027 paper submission (weighted MAE reconciliation, 6.184 vs 1.955 m max residual, Algorithm 1 pseudocode).
6. **Small local subsets in TerrainForge.** Aburi (N=2), Mim (N=2), Bibiani (N=1) are documented as local indicators, not regional averages.
7. **NDA & coursework scope.** Populos Data details are omitted under NDA; Acme Policy Assistant documents are synthetic coursework.
8. **Statutory disclaimer.** Software prototypes and terrain models are engineering/research artifacts. Official cadastral surveys in Ghana must comply with the Survey Act 1962 (Act 127), Lands Commission Act 2008 (Act 767), and SMD verification standards.

---

## 9. Testing Checklist

- [x] `npm run lint` clean
- [x] `npm test` — 11/11 pass (llm 5, rag 6)
- [x] `npm run build` succeeds
- [x] Local dev cold/warm queries verified
- [x] Vercel prod queries verified (1.4–5.8s, high confidence)
- [x] 10s graceful fallback verified (10.0s → excerpts → 2.6s recovery)
- [x] Before/after corpus-driven grounding verified
- [x] Citation whitelist filtering verified
- [x] Cache hit verified (0ms)
- [x] Five themes persisted across reload
- [x] All 4 bundled PDFs resolve from `public/papers/`
- [x] All 11 HF Spaces links verified
- [x] Zenodo DOIs resolve (v1.0.1 `25836411`, v1.0.0 `18133088`)
- [x] No secrets committed (.env excluded)

---

**Document prepared by Isaac Tetteh-Apotey — January 2027**
