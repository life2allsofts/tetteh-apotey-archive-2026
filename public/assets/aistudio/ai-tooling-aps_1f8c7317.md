# AI Tooling Documentation

## Acme Policy Assistant Project

### Quantic School of Business and Technology - MSSE Program

**Student:** Isaac Tetteh-Apotey
**Date:** March 26, 2026

---

## 1. OVERVIEW

This project utilized multiple AI tools for code generation, debugging, and optimization in accordance with project guidelines permitting AI-assisted development. The AI tooling approach facilitated rapid prototyping and iterative refinement throughout the development lifecycle, with particular emphasis on overcoming context window limitations through parallel multi-chat coordination.

---

## 2. AI USAGE DISTRIBUTION

| AI Tool        | Usage % | Primary Function                                           |
| -------------- | ------- | ---------------------------------------------------------- |
| DeepSeek AI    | 85%     | Core architecture, RAG pipeline, code generation           |
| ChatGPT        | 10%     | Debugging, dependency resolution, platform-specific issues |
| GitHub Copilot | 5%      | IDE integration, syntax suggestions, inline completion     |

---

## 3. DEEPSEEK AI (85%) - PRIMARY DEVELOPMENT TOOL

### 3.1 Contributions

**Project Structure:**

* Generated complete directory structure following RAG application best practices
* Created all module files with appropriate imports and class definitions
* Established separation of concerns between app, src, data, and tests

**Document Corpus:**

* Authored 15 synthetic company policy documents in markdown format
* Covered required topics: PTO, security, expenses, remote work, holidays, code of conduct, benefits, recruitment, performance reviews, travel, dress code, leave of absence, technology usage, anti-harassment, compensation
* Ensured each document had consistent structure (effective dates, version numbers, policy owners)

**RAG Pipeline Implementation:**

* **ingestion.py**: Document parsing with BeautifulSoup, chunking with RecursiveCharacterTextSplitter (1000 chars, 200 overlap)
* **embeddings.py**: SentenceTransformer integration with all-MiniLM-L6-v2 model
* **vector_store.py**: ChromaDB integration with persistence, similarity search, and citation formatting
* **retrieval.py**: Top-k retrieval (k=4), context formatting, citation extraction
* **generation.py**: OpenRouter API client, RAGGenerator with system prompts and guardrails

**Web Application:**

* Flask application structure with app factory pattern
* **routes.py**: /, /chat, /health, /api/status endpoints
* **index.html**: Chat interface with message bubbles, typing indicators, and expandable citations
* **run.py**: Application entry point (renamed from app.py to avoid circular imports)

**CI/CD Pipeline:**

* GitHub Actions workflow with test, build-check, and deploy jobs
* Dockerfile configuration for Hugging Face Spaces
* Deployment package creation excluding sensitive files

**Evaluation Framework:**

* 30 test questions covering all policy categories
* evaluation.py with latency, groundedness, and citation accuracy metrics
* Results aggregation and export functionality

### 3.2 Limitations Encountered

* **LangChain Version Conflicts**: Initial strict version pins caused langsmith dependency conflicts
* **Import Path Changes**: LangChain API restructuring required updating all imports
* **Hugging Face Deployment**: Security hook rejected .env.example with API key; required workflow modification
* **Dependency Compatibility**: Sentence-transformers 2.2.2 had compatibility issues with newer huggingface_hub

These limitations were addressed through iterative refinement with ChatGPT assistance and manual oversight.

---

## 4. CHATGPT (10%) - DEBUGGING AND RESOLUTION

### 4.1 Contributions

**Dependency Conflict Resolution:**

* Helped resolve langchain/langsmith version conflicts by suggesting version ranges over exact pins
* Assisted with numpy binary incompatibility between LangChain and scikit-learn
* Identified need to pin huggingface_hub to version 0.20.3 for sentence-transformers compatibility

**Import Path Fixes:**

* Guided update from langchain.schema.Document to langchain_core.documents.Document
* Assisted with langchain.text_splitter to langchain_text_splitters migration
* Helped fix ChromaDB imports to langchain_chroma

**Hugging Face Deployment Issues:**

* Diagnosed pre-receive hook rejection due to .env.example containing API key
* Provided solution to exclude .env.example from deployment package
* Helped resolve "src refspec main does not match any" error with git init -b main

**Model Availability:**

* Assisted in identifying working free models on OpenRouter after meta-llama/llama-3-8b-instruct:free was deprecated
* Recommended stepfun/step-3.5-flash:free as working alternative

**Evaluation Fixes:**

* Helped resolve AttributeError: 'NoneType' object has no attribute 'lower' in evaluation module
* Provided error handling patterns for None responses

### 4.2 Limitations

* Required specific error messages and context to provide accurate solutions
* Generated code examples occasionally needed adaptation to project structure
* Limited to targeted debugging rather than full architectural changes

---

## 5. GITHUB COPILOT (5%) - IDE INTEGRATION

### 5.1 Contributions

* Provided autocompletion for repetitive Flask route patterns
* Offered syntax suggestions within VS Code for Python and HTML templates
* Generated inline documentation hints for functions and classes
* Assisted with import statements and dependency declarations
* Helped maintain consistent code formatting

### 5.2 Limitations

* Functionality limited to line-level suggestions within current file
* Lacked contextual understanding of overall project architecture
* Suggestions required manual validation and often needed modification
* Less effective for complex multi-file changes

---

## 6. DEVELOPMENT WORKFLOW

```
Project Initiation
↓
DeepSeek AI → Initial architecture and core modules
↓
DeepSeek AI → Document corpus generation (15 policies)
↓
DeepSeek AI → RAG pipeline implementation
↓
Testing → Error discovery
↓
ChatGPT → Dependency resolution and debugging
↓
DeepSeek AI → Implementation of fixes
↓
Human → Validation and integration
↓
DeepSeek AI → Web application and frontend
↓
DeepSeek AI → CI/CD and Docker configuration
↓
Hugging Face → Deployment attempts → Errors
↓
ChatGPT → Platform-specific issue resolution
↓
DeepSeek AI → Deployment workflow fixes
↓
Human → Testing and evaluation
↓
Documentation → All tools contributed
```

---

## 7. PARALLEL MULTI-CHAT WORKFLOW STRATEGY

### 7.1 Context Window Management

A significant practical challenge encountered during development was the 128k context window limitation of AI assistants. To maintain continuity across the project, a parallel multi-chat specialization strategy was employed with multiple concurrent AI sessions operating in real-time coordination.

### 7.2 Parallel Chat Architecture

```
HUMAN ORCHESTRATOR
│
├──────────────┬──────────────┬──────────────┐
│              │              │              │
▼              ▼              ▼              ▼
┌────────┐   ┌────────┐   ┌────────┐   ┌────────┐
│ CHAT 1 │   │ CHAT 2 │   │ CHAT 3 │   │ CHAT 4 │
│ Primary│   │ RAG    │   │ Web App│   │ CI/CD  │
│ Core   │   │ Pipeline│  │        │   │ Deploy │
└────────┘   └────────┘   └────────┘   └────────┘
│              │              │              │
└──────────────┴──────────────┴──────────────┘
               │
               ▼
      ┌────────────────────────────┐
      │        WORKING CODE        │
      └────────────────────────────┘
```

### 7.3 Real-Time Workflow

All four chats operated simultaneously throughout the project:

| Chat                  | Role             | Function                                                           |
| --------------------- | ---------------- | ------------------------------------------------------------------ |
| Chat 1 (Primary Core) | Code Production  | Generated core RAG components, ingestion pipeline, embedding logic |
| Chat 2 (RAG Pipeline) | Specialized RAG  | Focused on retrieval, vector store, and generation modules         |
| Chat 3 (Web App)      | Frontend/Backend | Flask routes, HTML templates, JavaScript integration               |
| Chat 4 (CI/CD)        | Deployment       | Docker, GitHub Actions, Hugging Face configuration                 |

### 7.4 Iterative Problem-Solving Cycle

A typical development cycle followed this pattern:

1. **Chat 1** generates core RAG code → Testing reveals errors
2. Error shared with **Chat 2** (RAG specialization) → Suggests retrieval-specific fix
3. **Human orchestrator** routes task to appropriate chat based on error type
4. If issues persist after multiple iterations → **Chat 4** engaged for deployment context
5. Alternative approach succeeds
6. Working solution achieved and integrated

### 7.5 Why This Worked

**Context Preservation:**

* Each chat maintained specialized focus within its domain
* No single chat exceeded the 128k context limit
* Parallel operation allowed continuous progress across multiple components

**Specialized Expertise:**

* Chat 2 focused exclusively on RAG pipeline, allowing deep debugging
* Chat 4 maintained full CI/CD context without interference from other components
* Fresh chat contexts when new components needed development

**Human Integration Layer:**

* Developer routed tasks to appropriate specialized chats
* Maintained overall project coherence across parallel sessions
* Tested outputs and directed next steps in real-time

### 7.6 Effectiveness Assessment

| Aspect              | Observation                                               |
| ------------------- | --------------------------------------------------------- |
| Continuity          | No context lost across multi-day development              |
| Problem Resolution  | Stalled issues resolved by engaging fresh chat context    |
| Parallel Processing | Multiple components advanced simultaneously               |
| Efficiency          | Significantly faster than sequential single-chat workflow |
| Specialization      | Each chat developed deep expertise in its domain          |

### 7.7 Key Lesson

The parallel multi-chat pattern proved essential for maintaining momentum within AI context constraints. By operating multiple specialized AI sessions concurrently with human orchestration, the project effectively circumvented the 128k token limitation while achieving faster problem resolution than a single-chat sequential approach would have allowed.

This pattern—parallel specialized AI instances with real-time human coordination—represents a practical workflow for complex, multi-component AI-assisted development projects.

---

## 8. EFFECTIVENESS ASSESSMENT

| Aspect               | Observation                                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------------------------------ |
| Code Quality         | Production-ready after iterative debugging; RAG pipeline functional with 110 chunks                          |
| Debugging Efficiency | Issues resolved through collaborative human-AI interaction across specialized chats                          |
| Learning Outcomes    | Maintained conceptual understanding throughout; AI served as implementation accelerator                      |
| Development Timeline | Project completed within project timeframe with successful deployment                                        |
| Solution Accuracy    | Most AI-generated solutions required minor corrections; critical platform issues required ChatGPT assistance |

---

## 9. PRODUCTIVITY ANALYSIS

| Phase                       | Approximate Time | Notes                                           |
| --------------------------- | ---------------- | ----------------------------------------------- |
| Environment Setup           | 1 hour           | Standard configuration                          |
| Document Corpus             | 2 hours          | 15 policy documents generated                   |
| RAG Pipeline Implementation | 6 hours          | Multiple iterations for LangChain compatibility |
| Web Application             | 4 hours          | Flask framework with templates                  |
| CI/CD & Docker              | 3 hours          | GitHub Actions and Hugging Face configuration   |
| Testing & Debugging         | 4 hours          | Dependency resolution and import fixes          |
| Deployment                  | 2 hours          | Platform-specific issues resolved               |
| Documentation               | 2 hours          | AI-generated drafts with human review           |

---

## 10. KEY OBSERVATIONS

**AI Accelerates Boilerplate Generation**
Approximately 80-90% of routine code structure was generated efficiently, including the RAG pipeline components, Flask routes, and CI/CD configuration.

**Dependency Management Requires Human Expertise**
LangChain version conflicts and import path changes required manual intervention and understanding of package compatibility.

**Platform-Specific Issues Emerge**
Hugging Face deployment required understanding of their security hooks and environment variable handling.

**Human Oversight Remains Essential**
All AI-generated code required validation, testing, and often modification, particularly for platform-specific configurations.

**Tool Specialization Offers Complementary Value**
DeepSeek AI handled core architecture, ChatGPT provided targeted debugging, and GitHub Copilot accelerated routine coding.

**Parallel Multi-Chat Workflow Enabled Progress**
Operating multiple specialized AI sessions concurrently circumvented context window limitations and accelerated development.

---

## 11. CONCLUSION

The AI tooling strategy employed for this project illustrates one approach to human-AI collaborative development for a RAG application. Three dimensions contributed to project completion within the required timeframe:

**Tool Specialization**
DeepSeek AI served as the primary development tool (85%), handling core RAG architecture, document corpus generation, and pipeline implementation. ChatGPT (10%) contributed targeted debugging and platform-specific issue resolution, while GitHub Copilot (5%) provided IDE-level assistance. Each tool was applied according to its design strengths.

**Parallel Multi-Chat Workflow**
The development process utilized multiple concurrent DeepSeek sessions—Primary Core, RAG Pipeline, Web App, and CI/CD—operating in coordination. This parallel approach:

* Worked within the 128k context window limitation
* Maintained progress across development phases
* Enabled specialized focus within each domain
* Accelerated problem resolution

**Human Integration Layer**
The developer served as the integration layer:

* Routing tasks to appropriate specialized chats
* Testing outputs and providing feedback
* Maintaining project coherence across parallel sessions
* Applying domain expertise to identify issues requiring human judgment

**Project Outcome**
The project delivered a functional RAG application with:

* 15 policy documents, 110 chunks indexed
* Working RAG pipeline with OpenRouter integration
* Flask web application with citation support
* Automated CI/CD deployment to Hugging Face Spaces
* Comprehensive evaluation metrics
* Complete technical documentation

**Observations**
This workflow represents one response to practical constraints in AI-assisted development. The parallel multi-chat pattern, developed in response to context window limitations, enabled continuous progress across multiple components while preserving specialized expertise within each domain.

The project suggests that effective AI tooling involves not only tool selection but also workflow design that works within technological constraints while maintaining human oversight. The resulting process enabled rapid iteration while preserving the human judgment necessary for production-ready software.

---

Document prepared by Isaac Tetteh-Apotey for Quantic MSSE Program
March 26, 2026
