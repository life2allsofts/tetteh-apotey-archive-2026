# 2026: From Geomatics Engineer to AI Builder — Interactive Archive

> A personal, interactive year-in-review archive documenting the transition of **Isaac Tetteh-Apotey** from a Geomatics Engineer and licensed Surveyor into an AI & Software Engineer.

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://tetteh-apotey-archive-2026.vercel.app)
[![DEV Post](https://img.shields.io/badge/DEV-Archive%20Post-blue)](https://dev.to/)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)
[![Google AI](https://img.shields.io/badge/Google%20AI-Grounded%20RAG-orange)](https://ai.google.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![Tests](https://img.shields.io/badge/tests-21%20offline--safe-success)](server/tests/)
[![Status](https://img.shields.io/badge/status-implemented%20%C2%B7%20demonstrated%20%C2%B7%20validated-blue)](docs/Design-and-Testing.md)

![QGIS validation of TerrainForge against SMD control benchmarks](public/screenshots/hero-qgis-validation.png)

*QGIS validation of the TerrainForge survey-constrained terrain model against independent SMD benchmarks — MAE 0.217 m vs SRTM 2.630 m.*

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
- **The Evidence** — verifiable links, test counts, DOIs, and architecture diagrams.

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

- **Interactive Timeline** — filterable chronology from the pre-MSSE failed converters through the Licence Award (16 December 2026).
- **Project Deep Dives** — cards for ITA-Cadastral-Studio, Gh-CORS-Checker, Crisis Geospatial Analyzer, the Capstone, TerrainForge, Malware Classifier, Acme Policy Assistant, AI-Bible-Mate, and the EuroSAT land-use classifier.
- **Research Citations** — direct links to Zenodo (both v1.0.0 and v1.0.1 DOIs), Software Heritage, OpenAIRE, and GitHub releases.
- **Grounded Gemini Assistant** — ask *"How did TerrainForge outperform SRTM?"*, *"What was the false easting discrepancy?"*, *"What did Isaac deploy to Hugging Face?"* — answers generated strictly from the archive corpus with `[source_id]` citations.
- **Methodology Section** — visual breakdown of the Parallel Multi-Chat workflow (Generator / Integrator / Debugger; the 4-chat variant; the Frontend/Backend/Deploy variant).
- **Four-Tier Status Taxonomy** — *Implemented / Demonstrated / Experimentally Validated / Under Development* applied honestly to every project.

---

## 🛠️ Tech Stack

| Layer | Technology | Why |
| :--- | :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite | Matches the stack used in ITA-Cadastral-Studio and the Crisis Analyzer. Fast HMR. |
| **Styling** | Tailwind CSS v4, Motion | Consistent with previous projects. Lightweight animations. |
| **AI / RAG** | `@google/genai` (Gemini), custom cosine similarity | Ported from the Crisis Analyzer's `llm_service.ts` pattern. |
| **Backend (API)** | Express (Node 20) / Vercel Serverless | Handles `/api/ask` with caching, backoff, and 429 fast-fail. |
| **Icons** | Lucide React | Consistent iconography. |
| **Testing** | `node:test`, `tsx`, `supertest` | Offline-safe, deterministic — ported from the Analyzer test suite. |
| **Deployment** | Vercel (Frontend + API) + Docker (HF Spaces compatible) | Instant rollbacks and edge caching. |

---

## 🏗️ System Architecture

### High-Level Architecture

```mermaid
flowchart TB
    subgraph CLIENT["CLIENT LAYER"]
        SPA["React 19 SPA (Vite)"]
        TV["TimelineView.tsx"]
        PS["ProjectShowcase.tsx"]
        RS["ResearchSection.tsx"]
        AC["AssistantChat.tsx"]
        SPA --> TV
        SPA --> PS
        SPA --> RS
        SPA --> AC
    end

    subgraph BACKEND["BACKEND LAYER"]
        API["Express API Router<br/>POST /api/ask"]
        RAG["RAG Retriever<br/>(cosine similarity)"]
        LLM["Gemini LLM<br/>(strict JSON schema)"]
        CACHE["LRU Cache<br/>(100 entries)"]
        ERR["Structured Error Handler<br/>(429 fast-fail · 5xx backoff)"]
        API --> RAG
        API --> LLM
        API --> CACHE
        API --> ERR
    end

    subgraph DATA["DATA LAYER"]
        CORPUS["corpus.json<br/>(pre-chunked research + READMEs)"]
        TIMELINE["timeline.json"]
        PROJECTS["projects.json"]
        RESEARCH["research.json"]
    end

    AC -->|REST JSON| API
    RAG --> CORPUS
    TV --> TIMELINE
    PS --> PROJECTS
    RS --> RESEARCH

    style CLIENT fill:#0f172a,stroke:#38bdf8,color:#e2e8f0
    style BACKEND fill:#0f172a,stroke:#f59e0b,color:#e2e8f0
    style DATA fill:#0f172a,stroke:#34d399,color:#e2e8f0
```

### Query & Grounding Sequence

```mermaid
sequenceDiagram
    autonumber
    actor U as Visitor
    participant C as AssistantChat.tsx
    participant A as POST /api/ask
    participant K as LRU Cache
    participant R as RAG Retriever
    participant G as Gemini (@google/genai)
    participant D as corpus.json

    U->>C: "How did TerrainForge outperform SRTM?"
    C->>A: POST { query }
    A->>K: lookup(query hash)
    alt cache hit
        K-->>A: cached { answer, citations, confidence }
        A-->>C: 200 JSON
        C-->>U: render answer + citations
    else cache miss
        A->>R: retrieve top-k chunks
        R->>D: load corpus
        D-->>R: chunks + source ids
        R-->>A: top 4 chunks
        A->>G: system prompt + grounded context + query
        alt Gemini 200
            G-->>A: strict JSON { answer, citations, confidence }
            A->>K: store(query hash, response)
            A-->>C: 200 JSON
            C-->>U: render answer + clickable [source_id]
        else 5xx transient
            A->>G: retry with exponential backoff
            G-->>A: response or final failure
            A-->>C: structured error
            C-->>U: retry button
        else 429 quota
            A-->>C: fast-fail AiServiceError
            C-->>U: static fallback message
        end
    end
```

### Four-Tier Status Taxonomy

```mermaid
flowchart LR
    A["Implemented<br/>exists and functions"] --> B["Demonstrated<br/>shown in real scenarios"]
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
    H["HUMAN ORCHESTRATOR"]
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
    P2["Jul 2026<br/>TerrainForge<br/>MAE 0.217 m vs SRTM 2.63 m<br/>publication 2027"]
    P3["Dec 2026<br/>Field-to-Cadastre DSR<br/>ITA-Cadastral-Studio<br/>evaluation proposed"]

    P0 --> P1 --> P2 --> P3

    style P0 fill:#334155,stroke:#94a3b8,color:#e2e8f0
    style P1 fill:#1e3a8a,stroke:#60a5fa,color:#e2e8f0
    style P2 fill:#7c2d12,stroke:#fb923c,color:#e2e8f0
    style P3 fill:#166534,stroke:#4ade80,color:#e2e8f0
```

### Deployment Pipeline

```mermaid
flowchart LR
    DEV["Local dev<br/>npm run dev"] --> LINT["tsc --noEmit"]
    LINT --> TEST["node:test + supertest"]
    TEST --> BUILD["vite build"]
    BUILD --> VERCEL["Vercel<br/>Frontend + Serverless API"]
    VERCEL --> LIVE["tetteh-apotey-archive-2026.vercel.app"]

    style LIVE fill:#065f46,stroke:#34d399,color:#e2e8f0
```

---

## 📂 Project Structure

```text
tetteh-apotey-archive-2026/
├── .github/
│   └── workflows/
│       └── ci-cd.yml                  # GitHub Actions: lint, test, build, deploy
├── docs/
│   ├── Design-and-Testing.md          # Architecture deep dive & test logs
│   └── Challenge-Log.md               # Engineering challenges & fixes
├── public/
│   ├── screenshots/                   # Hero images & demo screens
│   │   ├── hero-qgis-validation.png
│   │   ├── analyzer-results.png
│   │   └── cadastral-plan-sheet.png
│   └── favicon.svg                    # Custom vector logo
├── src/
│   ├── components/
│   │   ├── layout/                    # Navbar, Footer, ThemeToggle
│   │   ├── timeline/                  # TimelineItem, TimelineFilter
│   │   ├── projects/                  # ProjectCard, StatusBadge
│   │   ├── research/                  # PaperCard, DoiLink
│   │   ├── assistant/                 # ChatWindow, CitationBlock
│   │   └── ui/                        # Buttons, Modals, Tooltips
│   ├── data/
│   │   ├── projects.json              # Structured project metadata
│   │   ├── timeline.json              # Chronological events
│   │   ├── research.json              # DOIs, abstracts, limitations
│   │   ├── spaces.json                # The 11 Hugging Face Spaces
│   │   └── corpus.json                # Pre-chunked RAG corpus
│   ├── hooks/
│   │   ├── useTheme.ts                # Dark/Light/System theme
│   │   ├── useRagAssistant.ts         # API state management
│   │   └── useScrollReveal.ts         # Intersection Observer animations
│   ├── utils/
│   │   ├── rag.ts                     # Client-side similarity fallback
│   │   └── formatters.ts              # Date/Number formatting
│   ├── types/
│   │   └── index.ts                   # Shared TypeScript interfaces
│   ├── App.tsx                        # Root component & routing
│   └── main.tsx                       # Entry point
├── server/
│   ├── api/
│   │   └── routes.ts                  # POST /api/ask, GET /api/health
│   ├── core/
│   │   ├── llm_service.ts             # @google/genai integration
│   │   ├── rag_retriever.ts           # Chunk retrieval logic
│   │   └── cache.ts                   # 100-entry in-memory LRU cache
│   └── tests/
│       ├── llm.test.ts                # Mocked Gemini tests (offline safe)
│       ├── rag.test.ts                # Similarity retrieval tests
│       └── api.test.ts                # Supertest integration tests
├── Dockerfile                         # Multi-stage build (Node 20-bookworm-slim)
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 📄 File-by-File Explanation

### 1. Root Configuration & CI/CD

| File | Purpose |
| :--- | :--- |
| `package.json` | Declares dependencies (`react`, `@google/genai`, `express`, `lucide-react`, `motion`) and scripts (`dev`, `build`, `test`, `lint`). |
| `vite.config.ts` | Configures Vite with `@tailwindcss/vite` (ordered before `react()` to avoid PostCSS issues) and sets path aliases. |
| `Dockerfile` | Multi-stage build for production; binds to port 7860 for Hugging Face Spaces compatibility. |
| `.github/workflows/ci-cd.yml` | Runs `tsc --noEmit`, the test suites, builds `dist/`, and deploys to Vercel. |
| `docs/Design-and-Testing.md` | Explains the RAG architecture, similarity thresholds, and test coverage. |
| `docs/Challenge-Log.md` | Documents technical hurdles: Gemini 429 quota fast-fail, context-window control, citation grounding. |

### 2. Data Layer (`src/data/`)

| File | Purpose |
| :--- | :--- |
| `timeline.json` | Array of timeline events: `{ date, title, description, tags, link, status }`. |
| `projects.json` | Metadata for 47 repos / 23 AI Studio apps: `{ id, name, repoUrl, demoUrl, status, techStack, doi }`. |
| `spaces.json` | The 11 Hugging Face Spaces, with dates and descriptions. |
| `research.json` | Titles, DOIs (including `10.5281/zenodo.25836411`), abstracts, four-tier status tags. |
| `corpus.json` | Pre-chunked text (~500 tokens per chunk) from papers, READMEs, and tooling docs: `{ id, text, source }`. |

### 3. Backend Core (`server/`)

| File | Purpose |
| :--- | :--- |
| `server/core/llm_service.ts` | Gemini wrapper. Uses `@google/genai`, enforces the strict-JSON system prompt, and handles exponential backoff on 5xx. Ported from the Crisis Analyzer. |
| `server/core/rag_retriever.ts` | Generates query embeddings (or TF-IDF fallback), computes cosine similarity against `corpus.json`, and returns the top 4 chunks. |
| `server/core/cache.ts` | 100-entry in-memory LRU cache keyed by query hash to prevent quota exhaustion. |
| `server/api/routes.ts` | Express router defining `POST /api/ask` (validates query, calls retriever + LLM, returns `{ answer, citations, confidence }`). |

### 4. Frontend Components (`src/components/`)

| File | Purpose |
| :--- | :--- |
| `timeline/TimelineItem.tsx` | Renders a single event card with date, status badge, and expandable details. |
| `timeline/TimelineFilter.tsx` | Filters the timeline by tag (research, AI, career, licence) and year-quarter. |
| `projects/ProjectCard.tsx` | Displays project metrics (tests, deploys) and links to live demos/GitHub, with the four-tier status badge. |
| `projects/StatusBadge.tsx` | Renders the four-tier taxonomy badge with accessible color contrast. |
| `research/PaperCard.tsx` | Shows paper title, DOI link, and a limitations tooltip. |
| `research/DoiLink.tsx` | Renders a copyable DOI badge with version distinction (v1.0.0 vs v1.0.1). |
| `assistant/ChatWindow.tsx` | Floating chat interface. Renders Gemini responses with clickable `[source_id]` citations that scroll to the relevant section. |
| `assistant/CitationBlock.tsx` | Renders a citation chip; clicking scrolls the page to the source. |
| `layout/Navbar.tsx` | Sticky navigation with section links and a theme toggle. |
| `layout/ThemeToggle.tsx` | Cycles Midnight / Emerald / Crimson / Amber themes (ported from the Analyzer). |
| `ui/Button.tsx`, `ui/Modal.tsx`, `ui/Tooltip.tsx` | Small primitives shared across views. |

### 5. Hooks & Utilities (`src/hooks/`, `src/utils/`)

| File | Purpose |
| :--- | :--- |
| `useRagAssistant.ts` | Manages loading, error, and retry states for the Gemini API, including the 429 fallback message. |
| `utils/rag.ts` | Client-side fallback retrieval (cosine similarity) if the backend is offline. |
| `useTheme.ts` | Persists Midnight / Emerald / Crimson / Amber themes (ported from the Analyzer) in `localStorage`. |
| `useScrollReveal.ts` | Intersection Observer for section reveal animations. |
| `formatters.ts` | Date and number formatting utilities. |

---

## 🗃️ Data Files & Schemas

### `timeline.json` (excerpt)

```json
[
  { "date": "2026-01-02", "title": "Grid Optimization paper v1.0.0 published (Zenodo)", "tags": ["research"], "status": "published" },
  { "date": "2026-02-17", "title": "Malware Classifier 3-day sprint begins", "tags": ["ai", "ml"], "status": "implemented" },
  { "date": "2026-05-16", "title": "Google AI Professional Certificate (Coursera)", "tags": ["ai", "credential"], "status": "verified" },
  { "date": "2026-07-10", "title": "Capstone submitted & presented (4/5 report, 5/5 presentation)", "tags": ["team", "capstone"], "status": "graded" },
  { "date": "2026-07-15", "title": "TerrainForge paper written (publication paused)", "tags": ["research"], "status": "in preparation" },
  { "date": "2026-08-13", "title": "MSc Software Engineering conferred (Quantic)", "tags": ["credential"], "status": "verified" },
  { "date": "2026-08-21", "title": "Shortlisted — Licensed Surveyors Refresher Course", "tags": ["licence"], "status": "shortlisted" },
  { "date": "2026-08-24", "title": "Refresher Course — MapForge & Gh-CORS-Checker born", "tags": ["build"], "status": "built" },
  { "date": "2026-12-16", "title": "Licensed Land Surveyor — Licence No. 520", "tags": ["licence"], "status": "issued" }
]
```

### `spaces.json` (all 11, dated)

```json
[
  { "name": "Malware Classifier", "date": "2026-02-28", "tag": "ML" },
  { "name": "Café Fausse", "date": "2026-03-06", "tag": "Web" },
  { "name": "Acme Policy Assistant", "date": "2026-04-15", "tag": "RAG" },
  { "name": "Where In The Bible AI", "date": "2026-04-16", "tag": "AI" },
  { "name": "Land Use Classifier", "date": "2026-05-12", "tag": "ML · EuroSAT" },
  { "name": "GeoAI Monitoring System", "date": "2026-05-13", "tag": "ML · EuroSAT" },
  { "name": "AI-Bible-Mate", "date": "2026-05-21", "tag": "AI" },
  { "name": "Health RAG Demo", "date": "2026-05-31", "tag": "RAG · clinical" },
  { "name": "Electrical Proposal Generator", "date": "2026-06-02", "tag": "Utility" },
  { "name": "AI Ghana Coordinate Converter", "date": "2026-07-09", "tag": "Geospatial · Capstone" },
  { "name": "Ghana Crisis Geospatial Analyzer", "date": "2026-12-12", "tag": "RAG · Gemini · Geospatial" }
]
```

### `corpus.json` (excerpt)

```json
{
  "id": "hf:eurosat-may2026",
  "source": "Land-Use-Classifier + GeoAI-Monitoring-System (HF Spaces, May 12–13, 2026)",
  "text": "ResNet-18 trained on the public EuroSAT dataset using PyTorch. Pipeline: 224x224 input, random horizontal/vertical flips, 20-degree rotation, color jitter, ImageNet normalization; 80/20 train/val split; Adam lr=0.001; ReduceLROnPlateau patience 3 factor 0.5; 20 epochs; best checkpoint saved by validation accuracy; device fallback MPS -> CUDA -> CPU. Same training script deployed to two Hugging Face Spaces: Land-Use-Classifier (May 12) and GeoAI-Monitoring-System (May 13). Note: classical ML (CNN) on a public benchmark, distinct from the generative/RAG systems elsewhere in the archive."
}
```

---

## 🤖 The Gemini Grounding Design

The archive assistant is not a generic chatbot. It follows the **grounded RAG pattern shipped in the Ghana Crisis Geospatial Analyzer**.

### System Prompt

```text
You are the 2026 archive assistant for Isaac Tetteh-Apotey.
Answer ONLY from the retrieved passages.
Cite every factual claim with [source_id] — e.g. [paper:terrainforge §5.3],
[zenodo:25836411], [proposal:cadastre §6], [timeline:dec2026], [tooling:feb2026].
If the passages do not contain the answer, say so and suggest a better question.
Return strict JSON: { "answer": string, "citations": string[], "confidence": "high|medium|low" }.
Never invent numbers, dates, or credentials. Tone: factual, not promotional.
```

### Failure Handling

- **LRU cache** (100 entries, query hash) — prevents repeat quota burn.
- **Exponential backoff** on transient 5xx.
- **429 fast-fail** with a static fallback: *"The archive assistant is rate-limited right now; browse the timeline directly."*
- **Structured `AiServiceError`** propagated to the UI — never a raw stack trace.

### Sample Corpus Sources

| Source ID | Content |
| :--- | :--- |
| `zenodo:25836411` | Grid optimization paper v1.0.1 abstract + key findings (units clarification) |
| `zenodo:18133088` | Grid optimization paper v1.0.0 original release (for 2026 archive citations) |
| `paper:terrainforge` | TerrainForge paper §1–7, Tables 2–4 |
| `proposal:cadastre` | ITA-Cadastral-Studio DSR proposal §1–8 |
| `tooling:feb2026` | Malware Classifier `ai-tooling.md` (14 leaks, 3-chat topology) |
| `tooling:mar2026` | Acme Policy Assistant `ai-tooling.md` (4-chat topology) |
| `tooling:jun2026` | Capstone `ai-tooling.md` (team effort distribution) |
| `hf:spaces` | The 11 Hugging Face Spaces with dates |
| `hf:eurosat-may2026` | EuroSAT ResNet-18 training pipeline |
| `timeline:dec2026` | Licence No. 520, 16 December 2026 |
| `capstone:faculty` | Verbatim faculty feedback (4/5 and 5/5) |

---

## 📊 The 2026 Record (Evidence Layer)

This section mirrors the content rendered in the web app. The DEV post is the narrative; this is the evidence.

### Numbers

| Number | Meaning |
|---|---|
| **0.217 m** | MAE of the survey-constrained terrain model vs independent SMD benchmarks |
| **10×** | RMSE improvement over SRTM at the same points (0.270m vs 2.630m) |
| **490 / 34** | Control points / benchmarks in the grid optimization study |
| **423** | Real Lands Commission control points training the anomaly detector |
| **14** | Data-leakage sources caught and fixed in the Malware Classifier |
| **3 → 4 → 3** | Parallel chat topologies across three documented runs |
| **47 / 23 / 11** | GitHub repositories / Google AI Studio apps / Hugging Face Spaces |
| **13M** | Tokens written in AI Studio; 33,866 agent steps (~25 km, one prompt at a time) |
| **21** | Offline-safe tests in the Crisis Geospatial Analyzer |
| **103** | Unit tests in ITA-Cadastral-Studio |
| **43** | Unit tests in TerrainForge |
| **16 / 216** | Regions / districts in the NADMO safe-haven dataset |
| **494** | GitHub contributions |
| **5+** | Failed Ghana Grid converter attempts (pre-MSSE, logic errors, no version control) |
| **232 / 105** | Vercel deployments / Cadastral Studio deployments (process texture, not outcomes) |

### The Method: Parallel Multi-Chat Orchestration

Four projects, February–June 2026, each with its own `ai-tooling.md` written at the time.

| Project | Date | Chat Topology | Tool Split | Outcome |
|---|---|---|---|---|
| **Malware Classifier** | Feb 17–19 | Generator / Integrator / Debugger (3 chats) | DeepSeek 97 / ChatGPT 2 / Copilot 1 | Caught **14 data-leakage sources**; 98.03% held-out accuracy; 3-day sprint |
| **Acme Policy Assistant** | Mar 26 | Primary Core / RAG Pipeline / Web App / CI/CD (4 chats) | DeepSeek 85 / ChatGPT 10 / Copilot 5 | RAG over 15 synthetic policy docs, 110 chunks, 30-question evaluation |
| **AI Ghana Grid Converter** | June (capstone) | Frontend / Backend AI+API / Deploy (3 chats) | DeepSeek 80 / ChatGPT 15 / Copilot 5 | ±0.33 ft conversion; Isolation Forest on 423 real control points + 15,000 synthetic valid + 6,000 anomalies; 100% validation accuracy; ~150/120/120 hrs (Isaac/Chemi/Emmanuel) |
| **Crisis Geospatial Analyzer** | Jun–Dec | Production RAG phase | Gemini 4-hydrogen (`@google/genai`) | 21 offline-safe tests; 100-entry LRU cache; exponential backoff; 429 fast-fail |

**Solo → Team:** Five MSSE courses completed solo in 3-day sprints (risk containment while working full-time as a Geomatics Engineer/surveyor). The capstone was the opposite experiment: proposal advertised to cohorts, two teammates recruited (UK + US), led as Product Owner; 12-week plan; 4/5 report, 5/5 presentation. Speed and scale are different axes; both modes were exercised deliberately.

**Capstone critique (verbatim):** *"It is not entirely clear why a whole application is needed for a relatively commodity function such as co-ordinate conversion. Additionally, training an anomaly detection model would be considered an ML feature, rather than an AI feature."* Both points accepted; both shaped the rest of the year.

### Research: Three Papers, One Thread

1. **Published and clarified — January 2026.** *Bridging the Desktop-Mobile Divide: Regional Optimization of Ghana's National Grid for Mobile and Web Applications.* Zenodo **v1.0.1** DOI `10.5281/zenodo.25836411` (original v1.0.0 `10.5281/zenodo.18133088`). MIT. 490 control points, 34 benchmarks. Findings: 1.3m RMS coast → 61.7m RMS inland; 70% Greater Accra improvement (6.9m → 2.1m); dual-app strategy; cadastral verification 2–3 hrs → 30 s. The apparent false easting discrepancy was clarified as a **feet-to-metre conversion artifact** (900,000 ft ≈ 274,320 m), not a parameter error — issued as v1.0.1.
2. **Written July 2026 · publication in preparation (2027).** *A Survey-Constrained Computational Terrain Model for Ghana* (TerrainForge). Spherical IDW anchored at SMD benchmarks (short-circuit d ≤ 0.1m) + deterministic multi-frequency synthesis. Validated in QGIS against 9 independent SMD benchmarks (Accra Cantonment): **MAE 0.217 m, RMSE 0.270 m, mean bias +0.038 m, max residual 0.432 m** vs SRTM RMSE 2.630 m and bias +2.620 m. Distance decay: 0.006 m at 51.5 m; 0.174 m at 161 m. 43/43 unit tests. Limitations: N=9, low-relief coastal plain only. Publication paused to lead the capstone; resuming 2027.
3. **In preparation (2027).** *Bridging the Field-to-Cadastre Divide: Design and Evaluation of an Integrated Web GIS and Cadastral CAD Platform Using Design Science Research* (ITA-Cadastral-Studio). DSR (Peffers et al., 2007) over the Aug–Dec 2026 build. Four RQs; evaluation framework proposed; results pending. Explicit non-claim: not the first GIS-plus-CAD platform.

**Four-tier distinction maintained throughout:** implemented / demonstrated / experimentally validated / under development. Physical printing remains under development.

### The AI Layer: Five Stages

| Stage | Date | Project | What it proves |
|---|---|---|---|
| **0** | Feb–Jun | Parallel multi-chat orchestration (Malware Classifier, Acme, Capstone, Analyzer) | Workflow design: specialized concurrent chats, human integration layer |
| **0.5** | May 12–13 | EuroSAT Land-Use Classifier + GeoAI Monitoring System | Classical ML: ResNet-18, augmentation, validation checkpointing, MPS/CUDA/CPU fallback; public benchmark, not Ghana-specific |
| **1** | May 16 | Google AI Professional Certificate (Coursera, 7 courses) + **AI-Bible-Mate** | Formal grounding; Gemini app in education (dynamic questions, scholar chat, flashcards, 5 quiz levels, voice accessibility) |
| **2** | Jun–Dec | Ghana Crisis Geospatial Analyzer | Production RAG: `gemini-4-hydrogen`, strict JSON, 21 tests, cache/backoff/fast-fail, CI/CD → HF Spaces |
| **3** | Dec (this archive) | Archive assistant | Same RAG pattern, new corpus, citations to source |

Also in 2026: **Health RAG Demo** (May 31 — clinical RAG, 2ms retrieval latency, 80%+ accuracy — note: latency is in-memory retrieval; accuracy on a small evaluation set), **Where In The Bible AI** (Apr 16), **Electrical Proposal Generator** (Jun 2), **Café Fausse** (Mar 6).

*What I learned about AI:* the hard part is not calling an LLM. It is grounding it — deciding what it is allowed to know, how it cites, what it does when the quota runs out, and how it fails without lying.

### Projects & Live Demos

| Project | Stack | Live | Notes |
|---|---|---|---|
| **ITA-Cadastral-Studio** (formerly MapForge) | React, TypeScript, Leaflet, Proj4js, Vite | [ita-cadastral-studio.vercel.app](https://ita-cadastral-studio.vercel.app) | Ghana Technical Guidelines (2008)-formatted cadastral plans; EPSG:2136 + WGS84 input; CSV/map/phone GNSS capture; PDF/PNG/DXF; 103 tests; v3.3.7; MIT; 105 deployments. Born Aug 2026 at the refresher course when a client needed a site plan and AutoCAD wouldn't open. |
| **Gh-CORS-Checker** | React, TypeScript, GIS | [tetteh-apotey-gh-cors-checker.vercel.app](https://tetteh-apotey-gh-cors-checker.vercel.app) | CORS discovery, geodetic baseline analyzer, spatial inspection. Born from a colleague's question: nearest CORS? intermediate CP needed? |
| **Ghana Crisis Geospatial Analyzer** | React 19, TypeScript, Tailwind v4, Leaflet, Express, `@google/genai` | [HF Space](https://tetteh-apotey-crisis-geospatial-analyzer.hf.space/) | RAG-grounded Gemini (`gemini-4-hydrogen`); 17 flood zones; 16/216 districts NADMO safe havens; historical floods 2015–2025; 21 tests; v2.4.2 (Dec 12). Climate scenarios are stress-test multipliers, not forecasts. DEM is the pre-validation version (IDW + fractal), not the TerrainForge constrained model. |
| **AI Ghana Grid Converter** (capstone) | Python, Flask, ML | [HF Space](https://huggingface.co/spaces/Tetteh-Apotey/AI-Ghana-Coordinate-Converter) | Team of 3 (Isaac Product Owner), ±0.33 ft, Isolation Forest on 423 real control points + 15k/6k synthetic, deed-plan OCR, Gaussian-Process accuracy predictor (490 points), 96 tests. |
| **ITA-Gh-Surveyor GPS** | Flutter, GIS | Play Store pending | Professional surveying suite with KML export. |
| **Malware Classifier** | Python, scikit-learn, Flask | [HF Space](https://huggingface.co/spaces/Tetteh-Apotey/Malware-Classifier) | 3-day sprint; caught 14 leakage sources; 98.03% held-out accuracy. |
| **Acme Policy Assistant** | Python, LangChain, ChromaDB, Flask | [HF Space](https://huggingface.co/spaces/Tetteh-Apotey/Acme-Policy-Assistant) | Coursework RAG; 15 synthetic policy docs, 110 chunks, 30-question eval. |
| **AI-Bible-Mate** | React 19, Express, Gemini 3 Flash | [HF Space](https://huggingface.co/spaces/Tetteh-Apotey/AI-Bible-Mate) | Certificate final project; dynamic questions, scholar chat, flashcards, quiz levels, voice accessibility. |
| **Land-Use-Classifier / GeoAI-Monitoring-System** | PyTorch, ResNet-18 | [Land-Use](https://huggingface.co/spaces/Tetteh-Apotey/Land-Use-Classifier) · [GeoAI](https://huggingface.co/spaces/Tetteh-Apotey/GeoAI-Monitoring-System) | EuroSAT training pipeline; 224×224; augmentation; ReduceLROnPlateau; best-checkpoint; MPS/CUDA/CPU. |
| **Populos Data — `populos-supabase-sandbox`** | PLpgSQL 91%, TypeScript | Private (NDA) | Database layer; numbered `sbx_NNN` prototypes with promotion path; named first reviewers; verification workflow; `IDEAS.md` / `STATE.md`. |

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
- **Populos Data — Software Development Intern.** Database layer; process legibility.
- **Member, Ghana Institution of Surveyors (GhIS).**
- **Google AI Professional Certificate** — Coursera, 7 courses, verified **16 May 2026**.

### What I Got Wrong

- **The five converters that didn't work.** Pre-MSSE, pre-version-control: 5+ Ghana Grid converter attempts, all dying on logic. The January 2026 clarification was the answer to a question that had already beaten me five times.
- **The units, not the parameters.** 900,000 ft ≈ 274,320 m — a feet-to-metre conversion artifact, not a parameter error. Corrected in v1.0.1.
- **N=9 is a pilot, not a proof.** TerrainForge: one urban cluster, low-relief coastal plain. High-relief and forest canopy untested. 2027: N > 100.
- **EuroSAT is a public benchmark.** The ResNet-18 demonstrates an ML pipeline, not Ghana-specific accuracy.
- **"ML, not AI."** The faculty was right about the capstone. Accepted.
- **Acme is coursework.** A RAG pipeline over synthetic policy docs — where the method proved itself, not where the products came from.
- **The Crisis Analyzer's DEM is pre-validation.** The 0.217 m MAE belongs to the TerrainForge constrained model, not the Analyzer's `elevation.ts`.
- **Health RAG numbers need qualification.** 2 ms is in-memory retrieval latency; 80%+ accuracy is on a small evaluation set.
- **232 deployments is churn unless framed.** Outcomes lead; process counts are texture.

---

## 🧪 Testing

All tests are deterministic and offline-safe. External API calls are mocked.

```bash
npm install
npm run lint    # tsc --noEmit
npm test        # rag, llm, api suites
```

| Suite | Coverage |
| :--- | :--- |
| `llm.test.ts` | Missing API key, strict JSON parsing, cache hit, 503 retry, 429 fast-fail |
| `rag.test.ts` | Top-k retrieval correctness for "false easting", "TerrainForge MAE", "Licence 520", "EuroSAT" |
| `api.test.ts` | Supertest: 400 validation, clean `AiServiceError` propagation, `/api/health` |

---

## 🚀 Quick Start

```bash
git clone https://github.com/life2allsofts/tetteh-apotey-archive-2026.git
cd tetteh-apotey-archive-2026
npm install
cp .env.example .env
# Add GEMINI_API_KEY to .env
npm run dev
```

Open `http://localhost:3000`.

---

## 🔗 References & Live Demos

- **Archive Live Demo:** [tetteh-apotey-archive-2026.vercel.app](https://tetteh-apotey-archive-2026.vercel.app)
- **Grid Optimization Paper (v1.0.1):** [doi.org/10.5281/zenodo.25836411](https://doi.org/10.5281/zenodo.25836411)
- **Grid Optimization Paper (v1.0.0, original release):** [doi.org/10.5281/zenodo.18133088](https://doi.org/10.5281/zenodo.18133088)
- **ITA-Cadastral-Studio:** [ita-cadastral-studio.vercel.app](https://ita-cadastral-studio.vercel.app)
- **Gh-CORS-Checker:** [tetteh-apotey-gh-cors-checker.vercel.app](https://tetteh-apotey-gh-cors-checker.vercel.app)
- **Crisis Geospatial Analyzer:** [tetteh-apotey-crisis-geospatial-analyzer.hf.space](https://tetteh-apotey-crisis-geospatial-analyzer.hf.space)
- **Hugging Face (all 11 Spaces):** [huggingface.co/Tetteh-Apotey](https://huggingface.co/Tetteh-Apotey)
- **Portfolio:** [tetteh-apotey.vercel.app](https://tetteh-apotey.vercel.app)
- **ORCID:** [0009-0008-6360-5847](https://orcid.org/0009-0008-6360-5847)
- **Software Heritage:** `swh:1:dir:1f1b17ef9179c79709508679a72de23550d4f6e7`

---

## 🏆 Prize Categories & Submission Notes

- **Prompt 1 — Build Your 2026 Archive** (this repo + DEV post): eligible for overall winners and **Best Use of Google AI**.
- **Prompt 2 — Write About Your Goals for 2027**: separate DEV post, tagged `#newyearchallenge`, no project required.
- **One win per challenge** applies; both submissions are valid.
- **Google AI category justification:** the archive's Gemini assistant is a grounded RAG implementation with strict JSON output, source citations, LRU caching, exponential backoff, and 429 fast-fail — the same architecture shipped in the Crisis Geospatial Analyzer.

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
```

---

**Built by Isaac Tetteh-Apotey** · Licensed Land Surveyor (No. 520) · MSc Software Engineering (Quantic, 2026)