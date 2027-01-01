# AI Tooling Documentation

## AI Ghana Grid Converter Project
### Quantic School of Business and Technology - MSSE Program
**Student:** Isaac Tetteh-Apotey, Chemi Omani, Emmanuel Okomolehin  
**Date:** June 2026

---

## 1. OVERVIEW

This project utilized multiple AI tools for code generation, debugging, and optimization in accordance with project guidelines permitting AI-assisted development. The AI tooling approach facilitated rapid prototyping and iterative refinement throughout the development lifecycle, with particular emphasis on overcoming context window limitations through parallel multi-chat coordination.

---

## 2. AI USAGE DISTRIBUTION

| AI Tool | Usage % | Primary Function |
|---------|---------|------------------|
| **DeepSeek AI** | 80% | Core architecture, coordinate conversion, AI models, frontend/backend structure |
| **ChatGPT** | 15% | Debugging, dependency resolution, platform-specific issues, code review |
| **GitHub Copilot** | 5% | IDE integration, syntax suggestions, inline completion |

---

## 3. DEEPSEEK AI (80%) - PRIMARY DEVELOPMENT TOOL

### 3.1 Contributions

**Project Structure:**
- Generated complete directory structure with separate frontend and backend architecture
- Created all module files with appropriate imports and class definitions
- Established separation of concerns between frontend, backend, routes, and utilities
- Guided frontend/backend restructure for improved maintainability

**Coordinate Conversion Engine:**
- Implemented Ghana Grid ↔ WGS84 Geographic conversion using pyproj
- Integrated official Warri Grid parameters for survey-grade accuracy (±0.33 ft)
- Built DMS (Degrees/Minutes/Seconds) parsing and formatting utilities
- Created format_helpers.py for decimal ↔ DMS conversion

**AI Anomaly Detection (Isolation Forest):**
- Trained model using 423 real control points from Lands Commission of Ghana
- Generated 15,000 synthetic valid coordinates and 6,000 synthetic anomalies
- Achieved 100% accuracy on validation tests
- Integrated real-time anomaly detection with clear user warnings

**Deed Plan OCR Parser:**
- Implemented Tesseract OCR with multi-pass preprocessing
- Built row-based (SGGA point ID pattern) and column-based extraction strategies
- Added grid value filtering (excludes 1307000, 1308000, 397000, 398000)
- Supported JPG, PNG, PDF (first page) uploads

**AI Accuracy Predictor:**
- Built distance-based Gaussian Process model
- Trained on 490 control points with metadata (ID, town, coordinates)
- Formula: Base accuracy (0.33 ft) + degradation (0.1 ft per 10,000 ft)
- Outputs expected accuracy (±ft), confidence level, nearest control point

**Frontend Architecture:**
- Created modular JavaScript with ES modules (14 focused modules)
- Built responsive UI with modal-based progressive disclosure
- Implemented dark mode with localStorage persistence
- Added favorites module for saving coordinates
- Built user feedback system with admin dashboard

**Backend Flask Application:**
- Flask application structure with route registration pattern
- Routes: `/convert`, `/api/parse-deed`, `/api/batch-convert`, `/api/predict-accuracy`, `/api/search-control-points`
- Admin authentication with session management
- Feedback API endpoints (POST, GET, PUT, DELETE)

**CI/CD Pipeline:**
- GitHub Actions workflow with test and deploy stages
- Dockerfile configuration for Hugging Face Spaces with multi-stage build
- Model training during Docker build
- Git push deployment method for reliability

### 3.2 Limitations Encountered

- **Path Resolution Issues:** Frontend/backend restructure required updating all import paths
- **Docker Build Failures:** Missing frontend copy and model directory mismatch
- **Circular Import Errors:** Root app.py and backend/app.py naming conflicts
- **Model Path Inconsistency:** Training scripts saving to root instead of models/ directory
- **Hugging Face API Errors:** JSON decode errors required switching to Git push deployment

These limitations were addressed through iterative refinement with ChatGPT assistance and manual oversight.

---

## 4. CHATGPT (15%) - DEBUGGING AND RESOLUTION

### 4.1 Contributions

**Path Resolution:**
- Helped update Flask app with PROJECT_ROOT and FRONTEND_DIR path detection
- Assisted with sys.path.insert for proper module imports
- Guided frontend/backend path consolidation

**Docker Build Issues:**
- Diagnosed "control_points.geojson not found" error
- Provided solution to copy entire backend directory instead of individual files
- Helped add PYTHONPATH for backend module discovery

**Model Path Consistency:**
- Assisted in standardizing model paths to models/ directory
- Helped update train_anomaly_detector.py to save models correctly
- Guided training.py to save accuracy model in models/

**Hugging Face Deployment:**
- Diagnosed JSON decode errors from Hugging Face API
- Recommended switching from API upload to Git push deployment
- Helped with rsync file vanishing warnings resolution

**Dark Mode Implementation:**
- Guided CSS variable theming for dark mode
- Assisted with localStorage persistence
- Helped sync dark mode across main app and admin dashboard

**Admin Dashboard:**
- Helped build reply feature with email templates
- Assisted with status management and filter functionality
- Guided dark mode toggle integration

### 4.2 Limitations

- Required specific error messages and context to provide accurate solutions
- Generated code examples occasionally needed adaptation to project structure
- Limited to targeted debugging rather than full architectural changes
- Sometimes provided solutions that needed multiple iterations

---

## 5. GITHUB COPILOT (5%) - IDE INTEGRATION

### 5.1 Contributions

- Provided autocompletion for repetitive Flask route patterns
- Offered syntax suggestions within VS Code for Python, HTML, and CSS
- Generated inline documentation hints for functions and classes
- Assisted with import statements and dependency declarations
- Helped maintain consistent code formatting
- Suggested CSS class names and HTML structure patterns

### 5.2 Limitations

- Functionality limited to line-level suggestions within current file
- Lacked contextual understanding of overall project architecture
- Suggestions required manual validation and often needed modification
- Less effective for complex multi-file changes
- Could not assist with debugging or architectural decisions

---

## 6. DEVELOPMENT WORKFLOW

```
Project Initiation
│
▼
DeepSeek AI → Initial architecture and core modules
│
▼
DeepSeek AI → Coordinate conversion engine
│
▼
DeepSeek AI → AI anomaly detection model
│
▼
DeepSeek AI → Deed plan OCR parser
│
▼
Testing → Error discovery
│
▼
ChatGPT → Path resolution and dependency fixes
│
▼
DeepSeek AI → Implementation of fixes
│
▼
Human → Validation and integration
│
▼
DeepSeek AI → Frontend architecture and UI
│
▼
DeepSeek AI → Backend Flask application
│
▼
DeepSeek AI → CI/CD and Docker configuration
│
▼
Hugging Face → Deployment attempts → Errors
│
▼
ChatGPT → Platform-specific issue resolution
│
▼
DeepSeek AI → Deployment workflow fixes
│
▼
Human → Testing and evaluation
│
▼
Documentation → All tools contributed
```

---

## 7. PARALLEL MULTI-CHAT WORKFLOW STRATEGY

### 7.1 Context Window Management

A significant practical challenge encountered during development was the context window limitation of AI assistants. To maintain continuity across the project, a parallel multi-chat specialization strategy was employed with multiple concurrent AI sessions operating in real-time coordination.

### 7.2 Parallel Chat Architecture

```
                    HUMAN ORCHESTRATOR
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
        ▼                   ▼                   ▼
   ┌────────┐         ┌────────┐         ┌────────┐
   │ CHAT 1 │         │ CHAT 2 │         │ CHAT 3 │
   │ Frontend│         │Backend │         │Deploy  │
   │ UI/UX  │         │ AI/API │         │ CI/CD  │
   └────────┘         └────────┘         └────────┘
        │                   │                   │
        └───────────────────┼───────────────────┘
                            │
                            ▼
                 ┌────────────────────────────┐
                 │       WORKING CODE         │
                 └────────────────────────────┘
```

### 7.3 Real-Time Workflow

All three chats operated simultaneously throughout the project:

| Chat | Role | Function |
|------|------|----------|
| **Chat 1 (Frontend)** | UI/UX | HTML templates, CSS styles, JavaScript modules, responsive design |
| **Chat 2 (Backend)** | AI/API | Flask routes, AI models, coordinate engine, OCR parser |
| **Chat 3 (Deploy)** | CI/CD | Docker, GitHub Actions, Hugging Face deployment |

### 7.4 Iterative Problem-Solving Cycle

A typical development cycle followed this pattern:

1. **Chat 1** generates frontend code → Testing reveals UI issues
2. **Chat 2** provides backend fixes → Integration issues discovered
3. **Chat 3** handles deployment configuration → Platform errors encountered
4. Human orchestrator routes task to appropriate chat based on error type
5. If issues persist after multiple iterations → Fresh chat context engaged
6. Alternative approach succeeds → Working solution achieved and integrated

### 7.5 Why This Worked

**Context Preservation:**
- Each chat maintained specialized focus within its domain
- No single chat exceeded the context limit
- Parallel operation allowed continuous progress across multiple components

**Specialized Expertise:**
- Chat 1 focused exclusively on frontend, allowing deep debugging of UI issues
- Chat 2 maintained full backend context without interference
- Chat 3 kept complete CI/CD context for deployment

**Human Integration Layer:**
- Developer routed tasks to appropriate specialized chats
- Maintained overall project coherence across parallel sessions
- Tested outputs and directed next steps in real-time

### 7.6 Effectiveness Assessment

| Aspect | Observation |
|--------|-------------|
| **Continuity** | No context lost across multi-day development |
| **Problem Resolution** | Stalled issues resolved by engaging fresh chat context |
| **Parallel Processing** | Multiple components advanced simultaneously |
| **Efficiency** | Significantly faster than sequential single-chat workflow |
| **Specialization** | Each chat developed deep expertise in its domain |

### 7.7 Key Lesson

The parallel multi-chat pattern proved essential for maintaining momentum within AI context constraints. By operating multiple specialized AI sessions concurrently with human orchestration, the project effectively circumvented the token limitation while achieving faster problem resolution than a single-chat sequential approach would have allowed.

This pattern—parallel specialized AI instances with real-time human coordination—represents a practical workflow for complex, multi-component AI-assisted development projects.

---

## 8. EFFECTIVENESS ASSESSMENT

| Aspect | Observation |
|--------|-------------|
| **Code Quality** | Production-ready after iterative debugging; all features functional |
| **Debugging Efficiency** | Issues resolved through collaborative human-AI interaction across specialized chats |
| **Learning Outcomes** | Maintained conceptual understanding throughout; AI served as implementation accelerator |
| **Development Timeline** | Project completed within 3-month timeframe with successful deployment |
| **Solution Accuracy** | Most AI-generated solutions required minor corrections; critical platform issues required ChatGPT assistance |

---

## 9. PRODUCTIVITY ANALYSIS

### 9.1 Phase Breakdown

| Phase | Approximate Time | Notes |
|-------|------------------|-------|
| **Project Planning & Requirements** | 1 week | Problem definition, user stories, tech stack selection, architecture design |
| **Environment Setup** | 2 days | Repository setup, virtual environment, dependency configuration, directory structure |
| **Coordinate Engine Development** | 1 week | Pyproj integration, DMS helpers, format conversion, accuracy testing |
| **AI Anomaly Detection** | 1.5 weeks | Control point collection, data cleaning, model training, validation, integration |
| **Deed Plan OCR Parser** | 1 week | Tesseract integration, preprocessing pipeline, coordinate extraction, format support |
| **Accuracy Predictor** | 1 week | Control point metadata curation, Gaussian Process model, prediction API |
| **Frontend Architecture** | 2 weeks | HTML templates, CSS styling, JavaScript modules, responsive design, dark mode |
| **Backend Flask API** | 1.5 weeks | Routes, API endpoints, admin dashboard, authentication |
| **User Features (Favorites & Feedback)** | 1 week | localStorage persistence, feedback system, admin reply feature |
| **Batch Processing & Export** | 3 days | CSV parser, batch conversion, export handlers |
| **CI/CD & Docker** | 1 week | GitHub Actions workflow, Dockerfile, Hugging Face deployment |
| **Testing & Debugging** | 2 weeks | Unit tests, integration tests, AI model verification, cross-browser testing |
| **Documentation** | 1 week | Design document, testing document, user stories, README, demo script |
| **Deployment & Final Polish** | 3 days | Production deployment, final testing, bug fixes |
| **Team Coordination & Meetings** | Ongoing | Standups, code reviews, sprint planning, retrospective |

### 9.2 Timeline Distribution

```
Weeks 1-2:   ████████░░░░░░░░░░░░  Planning & Setup
Weeks 3-4:   ░░░░░░░░████████░░░░  Core Engine & AI Models
Weeks 5-6:   ░░░░░░░░░░░░░░██████  Frontend & Backend
Weeks 7-8:   ░░░░░░░░░░░░░░░░░███  Features & Integration
Weeks 9-10:  ░░░░░░░░░░░░░░░░░███  Testing & Debugging
Weeks 11-12: ░░░░░░░░░░░░░░░░░███  Deployment & Documentation
```

### 9.3 Weekly Breakdown

| Week | Focus Area | Key Deliverables |
|------|------------|------------------|
| **Week 1** | Project Planning | Problem definition, user stories, architecture design |
| **Week 2** | Setup & Coordinate Engine | Environment, pyproj, DMS helpers, basic conversion |
| **Week 3** | AI Anomaly Detection | Data collection, model training, 100% accuracy achieved |
| **Week 4** | Deed Plan OCR & Accuracy | Tesseract integration, metadata curation, prediction API |
| **Week 5** | Frontend Foundation | HTML templates, CSS, JavaScript modules, responsive design |
| **Week 6** | Backend API | Flask routes, endpoints, admin dashboard foundation |
| **Week 7** | User Features | Favorites, feedback system, dark mode |
| **Week 8** | Batch Processing & CI/CD | CSV parser, GitHub Actions, Docker configuration |
| **Week 9** | Testing & Debugging | Unit tests, integration tests, path resolution fixes |
| **Week 10** | Testing & Deployment Prep | Cross-browser testing, model verification, deployment testing |
| **Week 11** | Deployment & Documentation | Production deployment, user stories, design document |
| **Week 12** | Final Polish & Submission | Final testing, demo recording, submission preparation |

### 9.4 Effort Distribution

| Category | Percentage | Hours (est.) |
|----------|------------|--------------|
| **Planning & Requirements** | 8% | ~24 hours |
| **Core Development** | 45% | ~135 hours |
| **AI/ML Development** | 15% | ~45 hours |
| **Frontend Development** | 15% | ~45 hours |
| **Testing & Debugging** | 10% | ~30 hours |
| **Deployment & CI/CD** | 7% | ~21 hours |
| **Documentation** | 5% | ~15 hours |

### 9.5 Team Effort Distribution

| Team Member | Primary Focus | Estimated Hours |
|-------------|---------------|-----------------|
| **Isaac** | AI Models, Coordinate Engine, CI/CD, Documentation | ~150 hours |
| **Chemi** | Backend API, Feedback System, Deployment | ~120 hours |
| **Emmanuel** | Frontend, Dark Mode, OCR Parser, Testing | ~120 hours |

### 9.6 Key Time-Saving Factors

| Factor | Impact |
|--------|--------|
| **AI-Assisted Development** | Accelerated boilerplate generation by 40-50% |
| **Parallel Multi-Chat Workflow** | Enabled simultaneous work on multiple components |
| **Existing Libraries** | Pyproj, scikit-learn, Tesseract reduced development time |
| **Hugging Face Spaces** | Simplified deployment with free tier hosting |
| **GitHub Actions** | Automated CI/CD eliminated manual deployment steps |

---

## 10. KEY OBSERVATIONS

**AI Accelerates Boilerplate Generation:** Approximately 80-90% of routine code structure was generated efficiently, including Flask routes, JavaScript modules, and CI/CD configuration.

**Dependency Management Requires Human Expertise:** Python package conflicts and path resolution required manual intervention and understanding of the project structure.

**Platform-Specific Issues Emerge:** Hugging Face deployment required understanding of their Docker environment and Git-based deployment.

**Human Oversight Remains Essential:** All AI-generated code required validation, testing, and often modification, particularly for platform-specific configurations.

**Tool Specialization Offers Complementary Value:** DeepSeek AI handled core architecture, ChatGPT provided targeted debugging, and GitHub Copilot accelerated routine coding.

**Parallel Multi-Chat Workflow Enabled Progress:** Operating multiple specialized AI sessions concurrently circumvented context window limitations and accelerated development.

---

## 11. CONCLUSION

The AI tooling strategy employed for this project illustrates one approach to human-AI collaborative development for a full-stack web application. Three dimensions contributed to project completion within the 3-month timeframe:

**Tool Specialization:**
DeepSeek AI served as the primary development tool (80%), handling core architecture, coordinate engine, AI models, frontend/backend structure, and CI/CD pipeline. ChatGPT (15%) contributed targeted debugging and platform-specific issue resolution, while GitHub Copilot (5%) provided IDE-level assistance. Each tool was applied according to its design strengths.

**Parallel Multi-Chat Workflow:**
The development process utilized multiple concurrent DeepSeek sessions—Frontend, Backend, and Deploy—operating in coordination. This parallel approach:
- Worked within the context window limitation
- Maintained progress across development phases
- Enabled specialized focus within each domain
- Accelerated problem resolution

**Human Integration Layer:**
The developer served as the integration layer:
- Routing tasks to appropriate specialized chats
- Testing outputs and providing feedback
- Maintaining project coherence across parallel sessions
- Applying domain expertise to identify issues requiring human judgment

**Project Outcome:**
The project delivered a functional web application with:
- Survey-grade coordinate conversion (±0.33 ft)
- AI anomaly detection with 100% accuracy
- Deed plan OCR parser saving 15-20 minutes per plan
- Accuracy predictor with 490 control points
- Batch CSV processing with AI validation
- Favorites module with localStorage persistence
- User feedback system with admin dashboard
- Dark mode with cross-app sync
- Responsive mobile-first design
- Automated CI/CD deployment to Hugging Face Spaces

**Observations:**
This workflow represents one response to practical constraints in AI-assisted development. The parallel multi-chat pattern, developed in response to context window limitations, enabled continuous progress across multiple components while preserving specialized expertise within each domain.

The project suggests that effective AI tooling involves not only tool selection but also workflow design that works within technological constraints while maintaining human oversight. The resulting process enabled rapid iteration while preserving the human judgment necessary for production-ready software.

---

**Document prepared by:** Isaac Tetteh-Apotey, Chemi Omani, Emmanuel Okomolehin  
**For:** Quantic MSSE Program – Capstone Project  
**Last Updated:** June 2026