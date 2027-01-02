# 2026: From Geomatics Engineer to AI Builder — Interactive Archive

> A personal, interactive year-in-review archive documenting the transition of **Isaac Tetteh-Apotey** from a Geomatics Engineer and licensed Surveyor into an AI & Software Engineer.

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://tetteh-apotey-archive-2026.vercel.app)
[![DEV Post](https://img.shields.io/badge/DEV-Archive%20Post-blue)](https://dev.to/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)
[![Google AI](https://img.shields.io/badge/Google%20AI-Grounded%20RAG-orange)](https://ai.google.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.x-blue)](https://www.typescriptlang.org/)
[![Tests](https://img.shields.io/badge/tests-11%20offline--safe-success)](server/tests/)
[![Status](https://img.shields.io/badge/status-implemented%20%C2%B7%20demonstrated%20%C2%B7%20validated-blue)](#research-three-papers-one-thread)

> **Screenshot pending:** Once committed, add `public/screenshots/hero-qgis-validation.png` (and uncomment/restore the hero image embed). Until local screenshots are added, the live app renders interactive inline SVG validation plates (TerrainForge DEM vs SRTM and Ghana Grid EPSG:2136 RMS error) so there are no broken images.

---

## Table of Contents

- [Overview](#-overview)
- [What This Archive Contains](#-what-this-archive-contains)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [File-by-File Explanation](#-file-by-file-explanation)
- [Data Files & Schemas](#-data-files--schemas)
- [The Gemini Grounding Design](#-the-gemini-grounding-design)
- [The 2026 Record (Evidence Layer)](#-the-2026-record-evidence-layer)
  - [Numbers](#numbers)
  - [The Method: Parallel Multi-Chat Orchestration](#the-method-parallel-multi-chat-orchestration)
  - [Research: Three Papers, One Thread](#research-three-papers-one-thread)
  - [The AI Layer: Five Stages](#the-ai-layer-five-stages)
  - [Projects & Live Demos](#projects--live-demos)
  - [Hugging Face Spaces (11)](#hugging-face-spaces-11)
  - [Professional Milestones](#professional-milestones)
  - [What I Got Wrong](#what-i-got-wrong)
- [Testing](#-testing)
- [Quick Start](#-quick-start)
- [References & Live Demos](#-references--live-demos)
- [Disclaimers](#-disclaimers)
- [Prize Categories & Submission Notes](#-prize-categories--submission-notes)
- [License & Citation](#-license--citation)

---

## 📖 Overview

This web application is the interactive archive for the **DEV New Year Challenge** (`#newyearchallenge`), submitted to the **Build Your 2026 Archive** prompt and targeting the **Best Use of Google AI** prize category.

It is not a showcase of "23 apps." It is a structured narrative of a year of research, engineering, and professional transition — from failing at coordinate conversion five or more times before learning version control, to publishing DOI'd research on Ghana's National Grid, leading an international capstone team, and becoming a Licensed Land Surveyor (Licence No. 520).

The archive combines:

- **A Research Arc** — three papers bridging desktop, mobile, and cadastral GIS workflows.
- **A Method** — Parallel Multi-Chat Orchestration, documented across four AI projects (Feb–Jun 2026).
- **An Interactive AI Assistant** — grounded Retrieval-Augmented Generation (RAG) over the archive's own corpus, with strict source citations.
- **The Evidence** — verifiable links, test counts, DOIs, interactive validation plates, and architecture diagrams.

**One web app, two DEV submissions.** This repository backs Prompt 1 (Build Your 2026 Archive). Prompt 2 (Write About Your Goals for 2027) is a separate written post — see [Prize Categories & Submission Notes](#-prize-categories--submission-notes).

---

## 📦 What This Archive Contains

Three counts, one year, overlapping — not separate portfolios:

| Surface | Count | What it is |
|---|---|---|
| GitHub repositories | **47** | All real projects; some are foundations for others. Includes the failures. |
| Google AI Studio apps | **23** | Built in 2026 — 100% original, 0 remixes. A subset of the 47. |
| Hugging Face Spaces | **11** | Live demos — RAG, classical ML, geospatial, utilities. |

The failures are part of the record: **5+ failed Ghana Grid coordinate converters** built before the MSSE, before version control, dying on logic problems that could not be traced. They are why the January 2026 research exists.

---

## ✨ Key Features

- **Five Switchable Color Themes** — Archival **Paper** (light) alongside **Midnight**, **Emerald**, **Crimson**, and **Amber** (dark), controlled via CSS custom properties and persisted in `localStorage`.
- **Interactive Validation Plates** — inline SVG monograph charts in the hero comparing TerrainForge DEM vs SRTM (N=34 across 7 regions, 5 terrain types) and Ghana Grid (EPSG:2136) coast-to-inland RMS error.
- **Interactive Timeline** — filterable by category and period (Pre-2026 through Q4), expandable from the pre-MSSE failed converters through the Licence Award (16 December 2026).
- **Project Deep Dives & Modal Inspector** — filterable cards for ITA-Cadastral-Studio, Gh-CORS-Checker, Crisis Geospatial Analyzer, the Capstone, TerrainForge, Malware Classifier, Acme Policy Assistant, AI-Bible-Mate, the EuroSAT classifiers, Populos Data (NDA), and ITA-Gh-Surveyor GPS, plus a dated table of all 11 Hugging Face Spaces.
- **Research Citations** — direct links to Zenodo (both v1.0.1 and v1.0.0 DOIs) with one-click DOI copy, Software Heritage, OpenAIRE, and direct links to all 4 bundled research PDFs (`public/papers/`).
- **Grounded Gemini Assistant Drawer** — ask *"How did TerrainForge outperform SRTM?"*, *"How did SRTM outperform TerrainForge?"*, *"What was the false easting discrepancy in Ghana Grid?"*, *"Which 11 Spaces were deployed to Hugging Face?"* — answers generated strictly from `src/data/corpus.json` via `POST /api/ask`, with clickable `[source_id]` chips that scroll to and highlight the referenced section.
- **Methodology Explorer** — interactive topology switcher documenting the exact parallel multi-chat runs (Generator / Integrator / Debugger; the 4-chat variant; the Frontend/Backend/Deploy variant; and the Analyzer's production RAG architecture) with tool-split bars.
- **Four-Tier Status Taxonomy** — *Implemented / Demonstrated / Experimentally Validated / Under Development* applied honestly to research and projects.
- **Header, Footer & Disclaimers** — responsive 3-zone sticky navigation bar with mobile menu drawer and comprehensive geodetic, simulation, NDA, and AI assistant disclaimers in the footer.

---

## 🛠️ Tech Stack

Actual stack implemented in this repository (contrasted with the earlier planned draft where noted):

| Layer | Implemented Technology | Notes |
| :--- | :--- | :--- |
| **Frontend** | React 19, TypeScript 7, Vite 8 | SPA with Fraunces, DM Sans, and JetBrains Mono typography. |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`), CSS custom properties | Native CSS transitions and `@custom-variant dark` — no external Motion dependency needed. |
| **Data Visuals** | Custom inline SVG plates | Zero broken images before local PNG screenshots are added; crisp across all 5 themes. |
| **AI / RAG** | `@google/genai` (`^2.4.0`), `ai.interactions.create` (`gemini-helium`), TF-IDF cosine similarity | Server-side grounded JSON schema (`store: false`), with `User-Agent: aistudio-build`. |
| **Backend (API)** | Express 4 (`server.ts`, Node 22 + `tsx` in dev) | Mounts Vite middleware in dev, serves `dist/` in production, handles `/api/ask` and `/api/health`. |
| **Icons** | Lucide React (`^0.546.0`) | Consistent affordance-only iconography. |
| **Testing** | Node built-in `node:test`, `node:assert/strict`, `tsx` | 11 deterministic, offline-safe unit tests (`rag.test.ts`, `llm.test.ts`). No Supertest dependency required. |
| **Environment** | `dotenv` (`^17.2.3`) | Server-side `GEMINI_API_KEY` and `APP_URL` loaded from `.env`. |

---

## 🏗️ System Architecture

### High-Level Architecture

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

    style CLIENT fill:#0f172a,stroke:#38bdf8,color:#e2e8f0
    style BACKEND fill:#0f172a,stroke:#f59e0b,color:#e2e8f0
    style DATA fill:#0f172a,stroke:#34d399,color:#e2e8f0
```

### Query & Grounding Sequence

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
            A->>G: retry with exponential backoff (max 2 retries)
            G-->>A: response or final AiServiceError
            A-->>C: structured JSON error + Retry button
        else 429 quota / MISSING_API_KEY / 403 auth
            A-->>C: fast-fail AiServiceError (no retries)
            C-->>U: clear error message + direct archive browsing note
        end
    end
```

### Four-Tier Status Taxonomy

```mermaid
flowchart LR
    A["Implemented<br/>exists and executes"] --> B["Demonstrated<br/>shown in real scenarios"]
    B --> C["Experimentally Validated<br/>tested against reference data"]
    C --> D["Under Development<br/>not yet complete"]

    style A fill:#1e3a8a,stroke:#60a5fa,color:#e2e8f0
    style B fill:#166534,stroke:#4ade80,color:#e2e8f0
    style C fill:#7c2d12,stroke:#fb923c,color:#e2e8f0
    style D fill:#334155,stroke:#94a3b8,color:#e2e8f0
```

### Parallel Multi-Chat Orchestration (Methodology)

```mermaid
flowchart TB
    H["HUMAN ORCHESTRATOR<br/>Routing · Validation · Integration"]
    C1["CHAT 1<br/>Primary Core / Generator"]
    C2["CHAT 2<br/>RAG Pipeline / Integrator"]
    C3["CHAT 3<br/>Web App / Debugger"]
    C4["CHAT 4<br/>CI/CD & Deploy"]
    CODE["WORKING CODE"]

    H --> C1
    H --> C2
    H --> C3
    H --> C4
    C1 --> CODE
    C2 --> CODE
    C3 --> CODE
    C4 --> CODE

    style H fill:#1e293b,stroke:#38bdf8,color:#e2e8f0
    style CODE fill:#065f46,stroke:#34d399,color:#e2e8f0
```

### Research Arc

```mermaid
flowchart LR
    P0["Pre-MSSE<br/>5+ failed converters<br/>no version control"]
    P1["Jan 2026<br/>Grid Optimization<br/>Zenodo v1.0.1<br/>DOI 10.5281/zenodo.25836411"]
    P2["Jul–Aug 2026<br/>TerrainForge (N=34, 7 regions)<br/>MAE 0.542 m vs SRTM 10.120 m<br/>R² 0.984 · pub 2027"]
    P3["Dec 2026<br/>Field-to-Cadastre DSR<br/>ITA-Cadastral-Studio<br/>evaluation proposed"]

    P0 --> P1 --> P2 --> P3

    style P0 fill:#334155,stroke:#94a3b8,color:#e2e8f0
    style P1 fill:#1e3a8a,stroke:#60a5fa,color:#e2e8f0
    style P2 fill:#7c2d12,stroke:#fb923c,color:#e2e8f0
    style P3 fill:#166534,stroke:#4ade80,color:#e2e8f0
```

### 11 Hugging Face Spaces Timeline (Feb–Dec 2026)

```mermaid
flowchart LR
    S1["Feb 28<br/>Malware Classifier (ML)"] --> S2["Mar 6<br/>Café Fausse (Web)"]
    S2 --> S3["Apr 15<br/>Acme Policy (RAG)"]
    S3 --> S4["Apr 16<br/>Where In The Bible AI"]
    S4 --> S5["May 12–13<br/>EuroSAT × 2 (ML)"]
    S5 --> S6["May 21<br/>AI-Bible-Mate (AI)"]
    S6 --> S7["May 31<br/>Health RAG Demo"]
    S7 --> S8["Jun 2<br/>Electrical Proposal"]
    S8 --> S9["Jul 9<br/>AI Ghana Converter (Capstone)"]
    S9 --> S10["Dec 12<br/>Crisis Analyzer (Gemini RAG)"]

    style S5 fill:#1e3a8a,stroke:#60a5fa,color:#e2e8f0
    style S9 fill:#7c2d12,stroke:#fb923c,color:#e2e8f0
    style S10 fill:#166534,stroke:#4ade80,color:#e2e8f0
```

### Local Build & Deployment Flow

```mermaid
flowchart LR
    DEV["Local dev<br/>npm run dev (tsx server.ts)"] --> LINT["npm run lint<br/>tsc --noEmit"]
    LINT --> TEST["npm test<br/>node:test (11 tests)"]
    TEST --> BUILD["npm run build<br/>vite build -> dist/"]
    BUILD --> START["NODE_ENV=production<br/>npm start (node server.ts)"]
    START --> DEPLOY["Host / Zip Deploy<br/>Port 3000"]

    style DEPLOY fill:#065f46,stroke:#34d399,color:#e2e8f0
```

---

## 📂 Project Structure

```text
tetteh-apotey-archive-2026/
├── docs/
│   ├── Design-and-Testing.md               # Architecture, RAG resilience, UI & test summary
│   └── ai-tooling.md                       # Parallel multi-chat provenance for this archive
├── public/
│   ├── favicon.svg                         # Custom survey-reticle vector icon
│   ├── screenshots/
│   │   └── README.md                       # Drop-in instructions for PNG screenshots
│   └── papers/
│       └── README.md                       # Drop-in instructions for research PDFs
├── server/
│   ├── cache.ts                            # 100-entry in-memory LRU cache
│   ├── ragRetriever.ts                     # TF-IDF cosine similarity retriever
│   ├── llmService.ts                       # @google/genai wrapper (Interactions API)
│   ├── routes.ts                           # Express router: POST /api/ask, GET /api/health
│   └── tests/
│       ├── llm.test.ts                     # Mocked Gemini resilience tests (5 tests)
│       └── rag.test.ts                     # Retrieval accuracy tests (6 tests)
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx                  # Sticky 3-zone header + mobile drawer
│   │   │   ├── Footer.tsx                  # Links, SWH hash, theme picker, disclaimers
│   │   │   └── ThemeSwitcher.tsx           # Paper / Midnight / Emerald / Crimson / Amber
│   │   ├── visuals/
│   │   │   └── HeroPlates.tsx              # Toggleable SVG charts (DEM & Grid RMS)
│   │   ├── sections/
│   │   │   ├── NumbersSection.tsx          # Origin story, pull quote, 2026 evidence table
│   │   │   ├── TimelineSection.tsx         # Filterable expandable chronological ledger
│   │   │   ├── ResearchSection.tsx         # 3 papers, epistemic filter, DOI copy, DEM table
│   │   │   ├── ProjectsSection.tsx         # Filterable cards + 11 HF Spaces catalog
│   │   │   ├── MethodSection.tsx           # Interactive multi-chat topology + critique + 5 stages
│   │   │   └── ReflectionSection.tsx       # Credentials, What I Got Wrong, 2027 goals
│   │   ├── assistant/
│   │   │   └── AssistantDrawer.tsx         # Slide-over grounded RAG chat + clickable citations
│   │   └── ui/
│   │       └── ProjectModal.tsx            # Accessible project detail dialog (ESC close)
│   ├── data/
│   │   ├── timeline.json                   # Chronological events (pre-2026 → Dec 2026)
│   │   ├── projects.json                   # Featured project records & lessons learned
│   │   ├── spaces.json                     # All 11 Hugging Face Spaces with dates
│   │   ├── research.json                   # 3 papers, DOIs, limitations, PDF links
│   │   ├── methodology.json                # 4 orchestration runs from ai-tooling.md logs
│   │   └── corpus.json                     # 18 pre-chunked RAG sources with section anchors
│   ├── hooks/
│   │   ├── useTheme.ts                     # Persisted 5-theme hook + .dark class sync
│   │   └── useRagAssistant.ts              # Fetch, loading, and structured error state
│   ├── types/
│   │   └── index.ts                        # Shared TypeScript interfaces
│   ├── App.tsx                             # Root layout, hero, utility ribbon, state wiring
│   ├── main.tsx                            # React 19 entry point
│   └── index.css                           # Tailwind v4 + @custom-variant dark + theme tokens
├── server.ts                               # Express entry point (Vite dev / dist static)
├── .env.example                            # GEMINI_API_KEY & APP_URL placeholders
├── index.html                              # Meta tags + Fraunces/DM Sans/JetBrains Mono
├── metadata.json                           # App metadata + server-side Gemini capability
├── package.json                            # Scripts & dependencies
├── tsconfig.json                           # TypeScript configuration
├── vite.config.ts                          # Vite 8 + @tailwindcss/vite + React plugin
└── README.md
```

---

## 📄 File-by-File Explanation

### 1. Root Configuration & Server Entry

| File | Purpose |
| :--- | :--- |
| `package.json` | Declares React 19, `@google/genai`, Express 4, Tailwind v4, Lucide React, `dotenv`, `tsx`, and scripts (`dev`, `build`, `start`, `lint`, `test`). |
| `vite.config.ts` | Configures Vite 8 with `@tailwindcss/vite`, `@vitejs/plugin-react`, `@` path alias, and asset copy hook. |
| `server.ts` | Full-stack Express entry point mounting `/api` routes plus Vite middleware in development or serving `dist/` in production on port `3000`. |
| `index.html` | Defines OpenGraph/Twitter metadata, survey-reticle favicon, and loads `Fraunces`, `DM Sans`, and `JetBrains Mono`. |
| `metadata.json` | Hosting-platform manifest defining app name, description, and `majorCapabilities: ["MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"]` (read by the AI Studio host, not directly by `server.ts`). |
| `.env.example` | Documents `GEMINI_API_KEY` and `APP_URL` without secrets. |

### 2. Data Layer (`src/data/`)

| File | Purpose |
| :--- | :--- |
| `timeline.json` | Array of chronological milestones with `date`, `displayDate`, `quarter`, `category`, `statusLabel`, `sourceId`, and expandable `details`. |
| `projects.json` | Featured works with `category`, `period`, `techStack`, `tier`, `metrics`, `lessons`, `liveUrl`, and `sourceId`. |
| `spaces.json` | Dated inventory of all 11 Hugging Face Spaces deployed in 2026. |
| `research.json` | Three research papers with DOIs (`10.5281/zenodo.25836411` and `10.5281/zenodo.18133088`), abstracts, findings, limitations, and direct `/papers/*.pdf` links. |
| `methodology.json` | Structured topology runs from the three attached `ai-tooling-*.md` logs (Feb, Mar, Jun 2026) plus the Crisis Analyzer production RAG phase. |
| `corpus.json` | 18 pre-chunked grounding passages: `{ id, source, sectionAnchor, text }`. |

### 3. Backend Core (`server/`)

| File | Purpose |
| :--- | :--- |
| `server/llmService.ts` | Server-side `@google/genai` client using `ai.interactions.create` (`gemini-helium`, `store: false`, `response_format` JSON schema), citation whitelist filtering, exponential backoff on 5xx, fast-fail on 429/403/missing key, and `AiServiceError`. |
| `server/ragRetriever.ts` | Tokenization, stop-word filtering, TF-IDF weighting, cosine similarity, and small identifier phrase boost returning the top 4 chunks from `src/data/corpus.json`. |
| `server/cache.ts` | 100-entry in-memory LRU cache keyed by normalized query string. |
| `server/routes.ts` | Express router exposing `POST /api/ask` (input validation 3–500 chars, cache lookup, RAG retrieval, Gemini call, structured error propagation) and `GET /api/health`. |

### 4. Frontend Components (`src/components/`)

| File | Purpose |
| :--- | :--- |
| `layout/Navbar.tsx` | Sticky 3-zone header (`Tetteh-Apotey` · 5 nav links · `Ask Archive` CTA) with responsive mobile drawer. |
| `layout/ThemeSwitcher.tsx` | Segmented theme selector switching between Paper (light), Midnight, Emerald, Crimson, and Amber. |
| `layout/Footer.tsx` | Verified links, Software Heritage archival hash, theme switcher, and statutory/simulation/NDA/AI disclaimers. |
| `visuals/HeroPlates.tsx` | Interactive monograph plate toggling between TerrainForge DEM vs SRTM and Ghana Grid RMS SVG visualizations. |
| `sections/NumbersSection.tsx` | Origin story (5+ failed converters, Jan 2026 units clarification), pull quote, and 12-item metrics ledger. |
| `sections/TimelineSection.tsx` | Dual-filtered timeline (category + period) with accordion details and source IDs. |
| `sections/ResearchSection.tsx` | Interactive four-tier taxonomy filter, 3 paper cards, copyable DOIs, QGIS DEM benchmark & 10-location Table 2 breakdown, and direct PDF links. |
| `sections/ProjectsSection.tsx` | Domain-filtered project cards opening `ProjectModal`, plus the full dated table of 11 Hugging Face Spaces. |
| `sections/MethodSection.tsx` | Interactive topology switcher with live diagram, tool-split bars, solo-vs-team reflection, verbatim faculty critique, and 5-stage AI progression. |
| `sections/ReflectionSection.tsx` | Professional milestones (Licence No. 520 path), 9 candid lessons ("What I Got Wrong"), and 2027 goals. |
| `assistant/AssistantDrawer.tsx` | Slide-over RAG assistant drawer with starter prompts, loading/error/retry states, and clickable `[source_id]` chips. |
| `ui/ProjectModal.tsx` | Accessible detail dialog closing on `Escape` or backdrop click. |

### 5. Hooks & Types (`src/hooks/`, `src/types/`)

| File | Purpose |
| :--- | :--- |
| `hooks/useTheme.ts` | Applies `data-theme` and `.dark` class to `<html>`, persisting selection in `localStorage`. |
| `hooks/useRagAssistant.ts` | Calls `POST /api/ask`, manages conversation history, loading state, and propagates structured server errors without mocking replies. |
| `types/index.ts` | Shared TypeScript types for themes, verification tiers, timeline, projects, spaces, research, methodology, corpus, and chat messages. |

---

## 🗃️ Data Files & Schemas

### `timeline.json` (excerpt)

```json
[
  { "id": "tl-pre-msse", "date": "2025-09-01", "quarter": "pre-2026", "title": "Five or more failed Ghana Grid coordinate converters", "category": "research", "statusLabel": "Foundational failure", "sourceId": "zenodo:25836411" },
  { "id": "tl-jan-paper-v100", "date": "2026-01-02", "quarter": "Q1", "title": "Grid Optimization paper v1.0.0 published on Zenodo", "category": "research", "statusLabel": "Published · v1.0.1 clarified", "sourceId": "zenodo:25836411" },
  { "id": "tl-feb-malware", "date": "2026-02-17", "quarter": "Q1", "title": "Malware Classifier 3-day solo sprint & 3-chat orchestration", "category": "ai", "statusLabel": "Implemented · 14 leaks fixed", "sourceId": "tooling:feb2026" },
  { "id": "tl-dec-analyzer", "date": "2026-12-12", "quarter": "Q4", "title": "Ghana Crisis Geospatial Analyzer v2.4.2 shipped", "category": "ai", "statusLabel": "Implemented · v2.4.2", "sourceId": "project:analyzer" },
  { "id": "tl-dec-licence", "date": "2026-12-16", "quarter": "Q4", "title": "Licensed Land Surveyor — Licence No. 520 issued", "category": "licence", "statusLabel": "Issued · No. 520", "sourceId": "timeline:dec2026" }
]
```

### `spaces.json` (all 11, dated)

```json
[
  { "index": 1, "name": "Malware Classifier", "date": "2026-02-28", "tag": "ML" },
  { "index": 2, "name": "Café Fausse", "date": "2026-03-06", "tag": "Web" },
  { "index": 3, "name": "Acme Policy Assistant", "date": "2026-04-15", "tag": "RAG" },
  { "index": 4, "name": "Where In The Bible AI", "date": "2026-04-16", "tag": "AI" },
  { "index": 5, "name": "Land Use Classifier", "date": "2026-05-12", "tag": "ML · EuroSAT" },
  { "index": 6, "name": "GeoAI Monitoring System", "date": "2026-05-13", "tag": "ML · EuroSAT" },
  { "index": 7, "name": "AI-Bible-Mate", "date": "2026-05-21", "tag": "AI" },
  { "index": 8, "name": "Health RAG Demo", "date": "2026-05-31", "tag": "RAG · clinical" },
  { "index": 9, "name": "Electrical Proposal Generator", "date": "2026-06-02", "tag": "Utility" },
  { "index": 10, "name": "AI Ghana Coordinate Converter", "date": "2026-07-09", "tag": "Geospatial · Capstone" },
  { "index": 11, "name": "Ghana Crisis Geospatial Analyzer", "date": "2026-12-12", "tag": "RAG · Gemini · Geospatial" }
]
```

### `corpus.json` (excerpt)

```json
{
  "id": "hf:eurosat-may2026",
  "source": "EuroSAT ResNet-18 Pipeline (May 12–13, 2026)",
  "sectionAnchor": "projects",
  "text": "ResNet-18 CNN trained in PyTorch on the public EuroSAT satellite dataset. Pipeline: 224x224 input, random horizontal/vertical flips, 20-degree rotation, color jitter, ImageNet normalization, 80/20 train/val split, Adam lr=0.001, ReduceLROnPlateau (patience 3, factor 0.5), 20 epochs, best checkpoint by validation accuracy, device fallback MPS -> CUDA -> CPU. Deployed to two HF Spaces: Land-Use-Classifier (May 12) and GeoAI-Monitoring-System (May 13). Demonstrates classical ML pipeline engineering on a public benchmark, not Ghana-specific accuracy."
}
```

---

## 🤖 The Gemini Grounding Design

The archive assistant reuses the **grounded RAG pattern shipped in the Ghana Crisis Geospatial Analyzer**, implemented on the server with `@google/genai`'s Interactions API (`model: "gemini-helium"`, `store: false`).

### System Prompt

```text
You are the 2026 archive assistant for Isaac Tetteh-Apotey (tetteh-apotey-archive-2026).
Answer ONLY from the retrieved archive passages provided in the prompt.
Cite every factual claim inline using exact bracketed source IDs such as [zenodo:25836411],
[paper:terrainforge], [paper:terrainforge-dodowa], [paper:terrainforge-audit],
[proposal:cadastre], [tooling:feb2026], [tooling:mar2026], [tooling:jun2026],
[tooling:archive-build-jan2027], [capstone:faculty], [project:analyzer], [hf:spaces], [hf:eurosat-may2026],
[timeline:aug2026], [timeline:dec2026], [goals:2027], or [numbers:2026].
Keep the tone factual, concise, and candid — never promotional.
For straightforward factual or performance questions, answer directly in 2–4 plain sentences
with inline citations — do NOT use labeled headings.
Use labeled sections (Direct answer, Evidence, Exceptions, Interpretation, Caveat) ONLY when
the question asks about limitations, trade-offs, audits, lessons, or comparisons across more
than one dimension, omitting any label not supported by the retrieved passages.
When using labeled sections, do not prepend hyphens, bullets, or blank bullet lines — write
each label on its own line as "Label: text".
Only detail pre-publication audit checks when the user asks about limitations, audits,
caveats, or discrepancies.
Do not invent numbers, dates, DOIs, or credentials that do not appear in the passages.
If the retrieved passages do not contain the answer, clearly say so and suggest a relevant
question about the 2026 archive. Return valid JSON matching the requested schema.
```

### Failure Handling

- **Low-latency thinking config** — passes `generation_config: { thinking_level: "minimal" }` on `gemini-helium` (default `"high"` adds substantial latency on extractive RAG Q&A).
- **Billing state at submission** — Tier 1 (Paid), $5 prepaid on Default Gemini Project. Cold/warm latencies verified at `3.7s` / `1.8s` locally and `1.4s` on mobile prod post-upgrade. The `429` fast-fail and `10s` timeout remain as defensive paths for quota exhaustion or upstream incidents (the timeout fallback was verified on free tier before upgrade).
- **10s timeout & graceful source fallback** — if Gemini stalls beyond 10 seconds, `/api/ask` returns `degraded: true` with excerpts and clickable links to the matching retrieved corpus passages rather than hanging (raised from 20s to 30s during free-tier diagnosis, then lowered to 10s after Tier 1 verification — prod `1.4s`).
- **LRU cache** (`100` entries, normalized query key) — prevents repeat quota burn.
- **Exponential backoff** on transient `5xx` errors (`maxRetries = 1`, `baseDelayMs = 500ms`).
- **`429` fast-fail** — returns a structured rate-limit message with no retries.
- **Missing API key (`503`) / auth error (`403`)** — explicitly propagated via `AiServiceError` so the UI never fakes or masks responses.
- **Strict citation filtering** — any hallucinated citation ID outside the retrieved chunk set is stripped before returning to the client.

### Measured latency (Tier 1, `thinking_level: "minimal"`)

| State | Latency | Notes |
| :--- | :---: | :--- |
| Local cold start + model call | `3.7s` | First query after server boot (`attempt=1`, `modelMs=3686`, `retrievalMs=1`) |
| Local warm model call | `1.8s` | Fresh query (`attempt=1`, `modelMs=1755`, `retrievalMs=1`) |
| Local cache hit (LRU, 100 entries) | `0ms` | Repeat query (`cached=true`, `totalMs=0`) |
| Vercel prod (mobile) | `1.4s` | Serverless cold start was minimal; model responded fast (`confidence: high`) |
| Timeout fallback (pre-upgrade, verified) | `20.1s` → `10s` ceiling | Real corpus excerpts returned (verified at old 20s cutoff before Tier 1 upgrade; now fails over at 10s) |

### Observed behavior (live archive)

- **Verified Vercel production (Tier 1, August N=34 corpus):**
  - *"How did TerrainForge outperform SRTM?"* → **1.9s**, confidence: `high`, cites `[paper:terrainforge]`, reports all Table 3 metrics and notes Bibiani/Mim honestly.
  - *"How did SRTM outperform TerrainForge and what are the lessons here?"* → **1.8s** / **2.6s** (with one verified **10.0s** graceful source-fallback under transient latency, returning real excerpts instead of hanging), confidence: `high`, cites `[paper:terrainforge]` and `[paper:terrainforge-dodowa]`, contrasts Bibiani (0.114 vs 0.353 m, N=1) and Mim (0.100 vs 0.530 m, N=2), and links the Dodowa `SGGA6/90/69` `6.184 m` outlier to adaptive kriging and denser escarpment sampling.
- **Before/after corpus-driven grounding (verified):**
  - *Before restart (stale July N=9 index):* asking whether SRTM outperformed TerrainForge returned *"The retrieved archive passages do not show SRTM outperforming TerrainForge…"* — refusal to hallucinate beyond what the index actually held.
  - *After restart (updated August N=34 corpus):* returned the Bibiani/Mim counter-examples and Dodowa `SGGA6/90/69` outlier, citing `[paper:terrainforge]` and `[paper:terrainforge-dodowa]`.
- **Production mobile verification (Tier 1, pre-Aug-corpus update):** "How did TerrainForge outperform SRTM?" → **1.4s** on mobile, confidence: `high`.
- **Local post-upgrade latency (pre-Aug-corpus update):** **3.7s** cold / **1.8s** warm, confidence: `high`.
- **Cache hit (verified):** repeat query → **0.0s** (`0ms`), `cached: true`.
- **Direct terminology & clarification (post-corpus update, prod 12:35):** "What was the false easting discrepancy in Ghana Grid?" → cites `[zenodo:25836411]`, explicitly addresses the `"false easting"` discrepancy in EPSG:2136 (900,000 m vs 274,291.3 m) as a feet-to-metre conversion artifact (900,000 Ghana feet ≈ 274,320 m), **12.1s** (pre-upgrade), confidence: `high`. *(Prior to the terminology sentence, it honestly noted the term was absent and answered at confidence: `medium`.)*
- **Multi-source synthesis:** "What are Isaac's goals for 2027?" → cites `[goals:2027]`, `[paper:terrainforge]`, and `[proposal:cadastre]`, opens with the zero-surveyor framing, and covers publish / validate / ship / learn / career / habits, confidence: `high`.

### Indexed Corpus Sources (18)

| Source ID | Content |
| :--- | :--- |
| `zenodo:25836411` | Grid optimization paper v1.0.1 abstract + key findings (units clarification) |
| `zenodo:18133088` | Grid optimization paper v1.0.0 original release traceability |
| `paper:terrainforge` | TerrainForge August 2026 nationwide validation (N=34, 10 locations, 7 regions, Table 2 & 3 metrics vs SRTM; includes July `2.620 m` vs August `2.280 m` Accra SRTM note) |
| `paper:terrainforge-dodowa` | TerrainForge §6.2 Dodowa escarpment outlier analysis (`SGGA6/90/69`, 6.184 m residual vs `< 0.551 m` siblings) |
| `paper:terrainforge-audit` | Queued pre-publication audit summary (points to README 'What I Got Wrong' for the three checks while keeping headline answers clean) |
| `proposal:cadastre` | ITA-Cadastral-Studio DSR proposal, v3.3.7, 103 tests, non-claim |
| `tooling:feb2026` | Malware Classifier `ai-tooling.md` (14 leaks, 3-chat topology, 97/2/1 split) |
| `tooling:mar2026` | Acme Policy Assistant `ai-tooling.md` (4-chat topology, 85/10/5 split, 110 chunks) |
| `tooling:jun2026` | Capstone `ai-tooling.md` (3-chat topology, 80/15/5 split, 150/120/120 hrs) |
| `tooling:archive-build-jan2027` | This archive's own `docs/ai-tooling.md` (`archive_period: 2026`, `build_period: January 2027`, 4-session workflow, estimated ~60/25/10/5 split, human integration layer) |
| `capstone:faculty` | Verbatim faculty feedback (4/5 report, 5/5 presentation) and response |
| `project:analyzer` | Ghana Crisis Geospatial Analyzer v2.4.2 caveats & resilience design |
| `hf:spaces` | All 11 Hugging Face Spaces with dates and track tags |
| `hf:eurosat-may2026` | EuroSAT ResNet-18 training pipeline and public-benchmark caveat |
| `timeline:aug2026` | Refresher course pivot: ITA-Cadastral-Studio & Gh-CORS-Checker |
| `timeline:dec2026` | Licence No. 520, MSc Quantic, Google AI Certificate, GhIS, Populos NDA |
| `goals:2027` | Honest zero-adoption reflection and 2027 roadmap |
| `numbers:2026` | Verified overlapping counts and process-metric framing |

---

## 📊 The 2026 Record (Evidence Layer)

This section mirrors the content rendered in the web app. The DEV post is the narrative; this is the evidence.

### Numbers

| Number | Meaning |
|---|---|
| **0.542 m** | TerrainForge MAE across N=34 SMD benchmarks in 7 regions (Accra coastal pilot: 0.217 m) |
| **18.7×** | Lower MAE than SRTM at the same 34 nodes (0.542 m vs 10.120 m; RMSE 27.5× lower: 0.668 m vs 18.420 m) |
| **0.984** | TerrainForge coefficient of determination (R²) vs SRTM 0.412 across 5 terrain types |
| **490 / 34** | Control points / benchmarks in the grid optimization study |
| **423** | Real Lands Commission control points training the anomaly detector |
| **14** | Data-leakage sources caught and fixed in the Malware Classifier |
| **3 → 4 → 3** | Parallel chat topologies across three documented runs |
| **47 / 23 / 11** | GitHub repositories / Google AI Studio apps / Hugging Face Spaces |
| **13M** | Tokens written in AI Studio; 33,866 agent steps |
| **21 / 11** | Offline-safe tests — **21** in the Crisis Analyzer (separate project); **11** in this archive |
| **103** | Unit tests in ITA-Cadastral-Studio |
| **43** | Unit tests in TerrainForge |
| **16 / 216** | Regions / districts in the NADMO safe-haven dataset |
| **494** | GitHub contributions |
| **5+** | Failed Ghana Grid converter attempts (pre-MSSE, logic errors, no version control) |
| **232 / 105** | Vercel deployments / Cadastral Studio deployments (process texture, not outcomes) |

### The Method: Parallel Multi-Chat Orchestration

Four projects, February–June 2026, each documented in its own `ai-tooling.md` at the time of development. This archive was built with the same parallel multi-chat orchestration documented in Feb–Jun 2026 — see [`docs/ai-tooling.md`](docs/ai-tooling.md).

| Project | Date | Chat Topology | Tool Split | Outcome |
|---|---|---|---|---|
| **Malware Classifier** | Feb 17–19 | Generator / Integrator / Debugger (3 chats) | DeepSeek 97 / ChatGPT 2 / Copilot 1 | Caught **14 data-leakage sources**; 98.03% held-out accuracy; 3-day sprint |
| **Acme Policy Assistant** | Mar 26 | Primary Core / RAG Pipeline / Web App / CI/CD (4 chats) | DeepSeek 85 / ChatGPT 10 / Copilot 5 | RAG over 15 synthetic policy docs, 110 chunks, 30-question evaluation |
| **AI Ghana Grid Converter** | June (capstone) | Frontend / Backend AI+API / Deploy (3 chats) | DeepSeek 80 / ChatGPT 15 / Copilot 5 | ±0.33 ft conversion; Isolation Forest on 423 real control points + 15,000 synthetic valid + 6,000 anomalies; 100% validation accuracy; ~150/120/120 hrs (Isaac/Chemi/Emmanuel) |
| **Crisis Geospatial Analyzer** | Jun–Dec | Production RAG phase | Gemini (`@google/genai`) | 21 offline-safe tests; 100-entry LRU cache; exponential backoff; 429 fast-fail |

**Solo → Team:** Five MSSE courses completed solo in 3-day sprints (risk containment while working full-time as a Geomatics Engineer/surveyor). The capstone reversed that deliberately: two teammates recruited (UK + US), led as Product Owner; 12-week plan; 4/5 report, 5/5 presentation.

**Capstone critique (verbatim):** *"It is not entirely clear why a whole application is needed for a relatively commodity function such as co-ordinate conversion. Additionally, training an anomaly detection model would be considered an ML feature, rather than an AI feature."* Both points accepted; both shaped the rest of the year.

### Research: Three Papers, One Thread

1. **Published and clarified — January 2026.** *Bridging the Desktop-Mobile Divide: Regional Optimization of Ghana's National Grid for Mobile and Web Applications.* Zenodo **v1.0.1** DOI `10.5281/zenodo.25836411` (original v1.0.0 `10.5281/zenodo.18133088`). MIT. 490 control points, 34 benchmarks. Findings: 1.3 m RMS coast → 61.7 m RMS inland; 70% Greater Accra improvement (6.9 m → 2.1 m); dual-app strategy; cadastral verification 2–3 hrs → 30 s. Clarified in v1.0.1 as a **feet-to-metre conversion artifact** (900,000 Ghana ft ≈ 274,320 m), not a parameter error.
2. **Drafted July 2026 (N=9) · expanded nationwide August 2026 · publication in preparation (2027).** *A Survey-Constrained Computational Terrain Model for Ghana: Nationwide Validation Across 7 Regions* (TerrainForge). Spherical Haversine IDW anchored at SMD benchmarks (short-circuit `d <= 0.1 m`) + deterministic multi-frequency synthesis at 30 m GeoTIFF resolution. Validated in QGIS 3.44 against 34 independent SMD benchmarks across 10 locations in 7 regions (5 terrain types). Draft Table 3 reports **MAE 0.542 m, RMSE 0.668 m, mean bias +0.040 m, σ 0.389 m, R² 0.984, max residual 1.955 m** vs SRTM MAE 10.120 m, RMSE 18.420 m, bias +8.940 m, R² 0.412, max residual 52.530 m (**18.7× lower MAE, 27.5× lower RMSE**). Beat SRTM at 8/10 locations (largest SRTM failures: Dodowa 52.530 m, Aburi 21.540 m; flat-terrain baselines favored SRTM at Bibiani 0.114 vs 0.353 m and Mim 0.100 vs 0.530 m). 43/43 Vitest unit tests (`425 ms`). **Three pre-publication audit checks queued before 2027 submission:** (a) Table 2 sample-weighted MAEs compute to `~0.686 m` / `~10.337 m` (`~15.1×` ratio) vs Table 3 reported `0.542 m` / `10.120 m` (`18.7×`); (b) §6.2 reports a `6.184 m` Dodowa `SGGA6/90/69` outlier while Table 3 reports `1.955 m` max residual; and (c) Algorithm 1 pseudocode initializes weighted accumulators outside the grid-cell loop and overwrites the exact-match short-circuit branch (documentation fix). 2027 targets N > 100 and adaptive kriging.
3. **In preparation (2027).** *Bridging the Field-to-Cadastre Divide: Design and Evaluation of an Integrated Web GIS and Cadastral CAD Platform Using Design Science Research* (ITA-Cadastral-Studio). DSR (Peffers et al., 2007) over the Aug–Dec 2026 build. Four RQs; evaluation framework proposed; results pending. Explicit non-claim: not the first GIS-plus-CAD platform.

**Four-tier distinction maintained throughout:** implemented / demonstrated / experimentally validated / under development. Physical printing remains under development.

### The AI Layer: Five Stages

| Stage | Date | Project | What it proves |
|---|---|---|---|
| **0** | Feb–Jun | Parallel multi-chat orchestration (Malware Classifier, Acme, Capstone, Analyzer) | Workflow design: specialized concurrent chats, human integration layer |
| **0.5** | May 12–13 | EuroSAT Land-Use Classifier + GeoAI Monitoring System | Classical ML: ResNet-18, augmentation, validation checkpointing, MPS/CUDA/CPU fallback; public benchmark, not Ghana-specific |
| **1** | May 16 | Google AI Professional Certificate (Coursera, 7 courses) + **AI-Bible-Mate** | Formal grounding; Gemini app in education (dynamic questions, scholar chat, flashcards, 5 quiz levels, voice accessibility) |
| **2** | Jun–Dec | Ghana Crisis Geospatial Analyzer | Production RAG (`gemini-4-hydrogen`, see Analyzer repo): strict JSON, 21 tests, cache/backoff/fast-fail, CI/CD → HF Spaces |
| **3** | Dec (this archive) | Archive assistant | Same RAG pattern (`gemini-helium`), new corpus, clickable citations to source |

### Projects & Live Demos

| Project | Stack | Live | Notes |
|---|---|---|---|
| **ITA-Cadastral-Studio** (formerly MapForge) | React, TypeScript, Leaflet, Proj4js, Vite | [ita-cadastral-studio.vercel.app](https://ita-cadastral-studio.vercel.app) | Ghana Technical Guidelines (2008)-formatted cadastral plans; EPSG:2136 + WGS84 input; PDF/PNG/DXF; 103 tests; v3.3.7; MIT; 105 deploys. |
| **Gh-CORS-Checker** | React, TypeScript, GIS | [tetteh-apotey-gh-cors-checker.vercel.app](https://tetteh-apotey-gh-cors-checker.vercel.app) | CORS discovery, geodetic baseline analyzer, spatial inspection. |
| **Ghana Crisis Geospatial Analyzer** | React 19, TypeScript, Tailwind v4, Leaflet, Express, `@google/genai` | [HF Space](https://tetteh-apotey-crisis-geospatial-analyzer.hf.space/) | RAG-grounded Gemini; 17 flood zones; 16/216 districts NADMO safe havens; 21 tests; v2.4.2 (Dec 12). |
| **AI Ghana Grid Converter** (capstone) | Python, Flask, ML, Tesseract OCR | [HF Space](https://huggingface.co/spaces/Tetteh-Apotey/AI-Ghana-Coordinate-Converter) | Team of 3 (Isaac Product Owner), ±0.33 ft, Isolation Forest (423 real + 15k/6k synthetic), GP accuracy predictor, 96 tests. |
| **ITA-Gh-Surveyor GPS** | Flutter, GIS | Play Store pending | Mobile surveying suite with KML export. |
| **Malware Classifier** | Python, scikit-learn, Flask | [HF Space](https://huggingface.co/spaces/Tetteh-Apotey/Malware-Classifier) | 3-day sprint; caught 14 leakage sources; 98.03% held-out accuracy. |
| **Acme Policy Assistant** | Python, LangChain, ChromaDB, Flask | [HF Space](https://huggingface.co/spaces/Tetteh-Apotey/Acme-Policy-Assistant) | Coursework RAG; 15 synthetic policy docs, 110 chunks, 30-question eval. |
| **AI-Bible-Mate** | React 19, Express, Gemini | [HF Space](https://huggingface.co/spaces/Tetteh-Apotey/AI-Bible-Mate) | Certificate final project; dynamic questions, scholar chat, flashcards, 5 quiz levels, voice accessibility. |
| **Land-Use-Classifier / GeoAI-Monitoring-System** | PyTorch, ResNet-18 | [Land-Use](https://huggingface.co/spaces/Tetteh-Apotey/Land-Use-Classifier) · [GeoAI](https://huggingface.co/spaces/Tetteh-Apotey/GeoAI-Monitoring-System) | EuroSAT training pipeline; 224×224; augmentation; ReduceLROnPlateau; MPS/CUDA/CPU. |
| **Populos Data — `populos-supabase-sandbox`** | PLpgSQL 91%, TypeScript | Private (NDA) | Numbered `sbx_NNN` prototypes, named reviewers, verification workflow, `IDEAS.md` / `STATE.md`. |

### Hugging Face Spaces (11)

| Date | Space |
|---|---|
| 2026-02-28 | Malware Classifier |
| 2026-03-06 | Café Fausse |
| 2026-04-15 | Acme Policy Assistant |
| 2026-04-16 | Where In The Bible AI |
| 2026-05-12 | Land Use Classifier |
| 2026-05-13 | GeoAI Monitoring System |
| 2026-05-21 | AI-Bible-Mate |
| 2026-05-31 | Health RAG Demo |
| 2026-06-02 | Electrical Proposal Generator |
| 2026-07-09 | AI Ghana Coordinate Converter |
| 2026-12-12 | Ghana Crisis Geospatial Analyzer (updated) |

Profile: [huggingface.co/Tetteh-Apotey](https://huggingface.co/Tetteh-Apotey)

### Professional Milestones

- **Licensed Land Surveyor — Republic of Ghana.** Licence No. **520**, issued **16 December 2026** (Lands Commission, Survey and Mapping Division; Survey Act 1962 Act 127; Lands Commission Act 2008 Act 767). Path: shortlisted 21 Aug → refresher 24 Aug–4 Sep (CSIR-STEPRI) → exam 7–11 Sep → oral 28 Sep–2 Oct → licence 16 Dec.
- **MSc Software Engineering — Quantic School of Business & Technology**, conferred **13 August 2026** (Parchment-verified). Capstone 4/5 report, 5/5 presentation.
- **Populos Data — Software Development Intern.** Database layer; process legibility (private under NDA).
- **Member, Ghana Institution of Surveyors (GhIS).**
- **Google AI Professional Certificate** — Coursera, 7 courses, verified **16 May 2026**.

### What I Got Wrong

- **The five converters that didn't work.** Pre-MSSE, before I knew what version control was: 5+ Ghana Grid converter attempts, all dying on logic.
- **The units, not the parameters.** 900,000 Ghana ft ≈ 274,320 m — a conversion artifact, corrected in v1.0.1.
- **July N=9 became August N=34 — still with honest edges.** August answered July's untested relief/canopy gap across 7 regions and 5 terrain types — yet local subsets Aburi (N=2), Mim (N=2), and Bibiani (N=1) are small, SRTM edged flat forest baselines at Bibiani/Mim, and Dodowa `SGGA6/90/69` produced a `6.184 m` escarpment outlier. Three draft audit checks (weighted MAE `0.686` vs `0.542 m`, `6.184` vs `1.955 m` max residual, and Algorithm 1 pseudocode) are queued before 2027 submission.
- **EuroSAT is a public benchmark.** Demonstrates an ML pipeline, not Ghana-specific accuracy.
- **"ML, not AI."** Faculty was right about the capstone. Accepted.
- **Acme is coursework.** Synthetic policy docs — where the 4-chat method proved itself, not a commercial product.
- **The Crisis Analyzer's DEM is pre-validation.** The 0.542 m nationwide MAE belongs to the TerrainForge constrained model, not the Analyzer's `elevation.ts`.
- **Health RAG numbers need qualification.** 2 ms is in-memory retrieval latency; 80%+ accuracy is on a small evaluation set.
- **232 deployments is churn unless framed.** Outcomes lead; process counts are texture.

---

## 🧪 Testing

All 11 implemented tests are deterministic and offline-safe using Node's built-in test runner (`node:test`). External Gemini calls are mocked.

```bash
npm install
npm run lint    # tsc --noEmit
npm test        # node --import tsx --test server/tests/*.test.ts
```

| Suite | Tests | Coverage |
| :--- | :---: | :--- |
| `server/tests/llm.test.ts` | 5 | Schema parsing & invalid-citation filtering, 503 retry with backoff, 429 fast-fail (no retry), structured `MISSING_API_KEY` error, clean 10s timeout without retry |
| `server/tests/rag.test.ts` | 6 | Top-1 retrieval accuracy for "false easting discrepancy" (`zenodo:25836411`), "TerrainForge MAE" (`paper:terrainforge`), "Licence No. 520" (`timeline:dec2026`), "EuroSAT ResNet-18" (`hf:eurosat-may2026`), "limitations or audit checks" (`paper:terrainforge-audit`), and "how the archive itself was built" (`tooling:archive-build-jan2027`) |

---

## 🚀 Quick Start

```bash
git clone https://github.com/life2allsofts/tetteh-apotey-archive-2026.git
cd tetteh-apotey-archive-2026
npm install
cp .env.example .env
# Add GEMINI_API_KEY to .env to enable live assistant answers
npm run dev
```

Open `http://localhost:3000`.

For a local production build:

```bash
npm run build
NODE_ENV=production npm start
```

### Bundled Research PDFs & Screenshots

> **Required before submission:** Include at least one screenshot **or** a demo video link in your DEV post.

- `public/papers/` (bundled and linked directly from the Research section):
  - `grid-optimization-v1.0.1.pdf` (12 pp.)
  - `terrainforge-draft-july-2026.pdf` (13 pp., N=9 pilot draft)
  - `terrainforge-draft-august-2026.pdf` (18 pp., N=34 nationwide validation)
  - `ita-cadastral-dsr-proposal.pdf` (8 pp., DSR proposal)
- `public/screenshots/` — optional drop-in screenshots (`hero-qgis-validation.png`, `analyzer-results.png`, `cadastral-plan-sheet.png`).

---

## 🔗 References & Live Demos

- **Archive Live Demo:** [tetteh-apotey-archive-2026.vercel.app](https://tetteh-apotey-archive-2026.vercel.app)
- **Grid Optimization Paper (v1.0.1):** [doi.org/10.5281/zenodo.25836411](https://doi.org/10.5281/zenodo.25836411)
- **Grid Optimization Paper (v1.0.0, original release):** [doi.org/10.5281/zenodo.18133088](https://doi.org/10.5281/zenodo.18133088)
- **ITA-Cadastral-Studio:** [ita-cadastral-studio.vercel.app](https://ita-cadastral-studio.vercel.app)
- **Gh-CORS-Checker:** [tetteh-apotey-gh-cors-checker.vercel.app](https://tetteh-apotey-gh-cors-checker.vercel.app)
- **Crisis Geospatial Analyzer:** [tetteh-apotey-crisis-geospatial-analyzer.hf.space](https://tetteh-apotey-crisis-geospatial-analyzer.hf.space/)
- **Hugging Face (all 11 Spaces):** [huggingface.co/Tetteh-Apotey](https://huggingface.co/Tetteh-Apotey)
- **Portfolio:** [tetteh-apotey.vercel.app](https://tetteh-apotey.vercel.app)
- **ORCID:** [0009-0008-6360-5847](https://orcid.org/0009-0008-6360-5847)
- **Software Heritage:** `swh:1:dir:1f1b17ef9179c79709508679a72de23550d4f6e7`

---

## ⚠️ Disclaimers

- **Geodetic & Statutory Disclaimer:** Software prototypes, coordinate engines, and terrain models documented in this archive are engineering and research artifacts. Official cadastral surveys in Ghana must comply with the Survey Act 1962 (Act 127), Lands Commission Act 2008 (Act 767), and Survey and Mapping Division (SMD) verification standards.
- **Simulation & Benchmark Caveats:** Climate scenarios in the Ghana Crisis Geospatial Analyzer are stress-test multipliers for planning, not forecasts. TerrainForge validation (`MAE 0.542 m`, `N=34` across 7 regions) includes small local subsets (Aburi N=2, Mim N=2, Bibiani N=1) and one Dodowa escarpment outlier (`6.184 m`), and is distinct from the Analyzer's pre-validation DEM. EuroSAT classification uses a public dataset and does not represent Ghana-specific land-use accuracy.
- **NDA & Coursework Scope:** Populos Data repository details (`populos-supabase-sandbox`) are omitted under NDA. Acme Policy Assistant documents are synthetic coursework.
- **AI Assistant Note:** The assistant answers solely from the 18-chunk 2026 archive corpus; always verify claims against linked DOIs and primary repositories.

---

## 🏆 Prize Categories & Submission Notes

- **Prompt 1 — Build Your 2026 Archive** (this repo + DEV post): eligible for overall winners and **Best Use of Google AI**.
- **Prompt 2 — Write About Your Goals for 2027**: separate DEV post, tagged `#newyearchallenge`, no project required.
- **One win per challenge** applies; both submissions are valid.
- **Google AI category justification:** the archive's Gemini assistant is a grounded RAG implementation via `@google/genai` (`ai.interactions.create`, `gemini-helium`, `store: false`) with strict JSON schema output, clickable source citations, 100-entry LRU caching, exponential backoff on 5xx, and 429 fast-fail — the same architecture pattern shipped in the Crisis Geospatial Analyzer.

---

## 📜 License & Citation

Licensed under the **MIT License**.

```bibtex
@software{tetteh_apotey_archive_2026,
  author = {Tetteh-Apotey, Isaac},
  title = {2026: From Geomatics Engineer to AI Builder — Interactive Archive},
  year = {2026},
  publisher = {GitHub},
  url = {https://github.com/life2allsofts/tetteh-apotey-archive-2026}
}

@article{tetteh_apotey_ghana_grid_2026,
  author = {Tetteh-Apotey, Isaac},
  title = {Bridging the Desktop-Mobile Divide: Regional Optimization of Ghana's National Grid for Mobile and Web Applications},
  year = {2026},
  version = {1.0.1},
  publisher = {Zenodo},
  doi = {10.5281/zenodo.25836411},
  url = {https://doi.org/10.5281/zenodo.25836411}
}
```
> **Zenodo version note:** v1.0.1 was published twice — `10.5281/zenodo.25836411` (Jan 2, 2026, canonical) and `10.5281/zenodo.25838696` (Dec 31, 2026, duplicate caused by a Zenodo default-date quirk on re-publish). Content is identical. Cite `25836411` for v1.0.1. The concept DOI `10.5281/zenodo.18133087` always resolves to the latest version.
---

**Built by Isaac Tetteh-Apotey** · Licensed Land Surveyor (No. 520) · MSc Software Engineering (Quantic, 2026)
