# AI Tooling & Development Provenance — Ask the 2026 Archive

**Project:** tetteh-apotey-archive-2026 (Interactive Year-in-Review Archive)
**Author:** Isaac Tetteh-Apotey
**archive_period:** 2026 (January–December 2026)
**build_period:** January 2027
**source_id:** `tooling:archive-build-jan2027`
**Context:** DEV New Year Challenge — Build Your 2026 Archive

## 1. Overview

This archive was built with the same parallel multi-chat orchestration
workflow documented across the February–June 2026 projects. Four AI
sessions were used under human orchestration, with the human acting as
the integration and validation layer.

## 2. Usage Distribution (approximate)

| Tool / Session | Usage (approx.) | Primary Function |
|---|---:|---|
| **Google AI Studio** | ~60% | Codebase projection after iterative testing, UI components, data files, corpus construction |
| **DeepSeek chat 1** | ~25% | Prototyping, README drafting, documentation, validation |
| **DeepSeek chat 3** | ~10% | Debugging with fresh context; independent validation |
| **ChatGPT chat 1** | ~5% | Initial 2026 project inventory and suggestions; final cross-check after DeepSeek chat 3 |

*Percentages are approximate shares of session interaction time, not lines of code or token counts.*

## 3. Session Roles

- **Google AI Studio (~60%)** — Primary build environment. Generated and iterated
  the React/Vite codebase, data files, corpus chunks, UI components, and the
  grounded RAG integration after human-specified iterations.
- **DeepSeek chat 1 (~25%)** — Prototyping and documentation. Drafted the README,
  proposed structure, validated claims against project files.
- **DeepSeek chat 3 (~10%)** — Fresh-context debugger. Isolated defects and
  verified fixes independently of chat 1's context.
- **ChatGPT chat 1 (~5%)** — Initial inventory of 2026 projects and suggestions,
  then a final validation pass after DeepSeek chat 3.

## 4. Human Integration Layer

The human orchestrator:
- Routed tasks to the appropriate session by task type (build, document, debug, cross-check)
- Validated every claim against primary sources (papers, DOIs, licence, transcript)
- Caught and corrected factual, date, and attribution errors
- Decided what belonged in the archive and what did not

## 5. Method continuity

The same workflow documented in the Malware Classifier (Feb 2026),
Acme Policy Assistant (Mar 2026), AI Ghana Grid Converter (Jun 2026), and
Crisis Geospatial Analyzer (Jun–Dec 2026) was applied to the archive itself:
four sessions, one human integrator, documented at the time of development.

The archive was developed through task decomposition, parallel AI-assisted
sessions, iterative implementation, independent debugging, source
verification, and human-led integration. It was not produced by submitting
a single prompt and accepting the output.
