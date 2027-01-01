# 📝 **AI Tooling Documentation**

## Malware Classifier Project
### Quantic School of Business and Technology - MSSE Program

**Student:** Isaac Tetteh-Apotey
**Date:** February 19, 2026

---

## 1. OVERVIEW

This project utilized multiple AI tools for code generation, debugging, and optimization in accordance with project guidelines permitting AI-assisted development. The AI tooling approach facilitated rapid prototyping and iterative refinement throughout the development lifecycle.

---

## 2. AI USAGE DISTRIBUTION

| AI Tool | Usage % | Primary Function |
|---------|---------|------------------|
| **DeepSeek AI** | 97% | Core architecture, code generation, debugging |
| **ChatGPT** | 2% | Bias testing methodology, edge case analysis |
| **GitHub Copilot** | 1% | IDE integration, syntax suggestions |

---

## 3. DEEPSEEK AI (97%) - PRIMARY DEVELOPMENT TOOL

### 3.1 Contributions

**Code Generation:**
- Generated initial project structure and core scripts:
  - `download_data.py` - Dataset acquisition utilities
  - `fix_dtypes.py` - Data cleaning and leakage remediation
  - `preprocess.py` - Feature engineering pipeline
  - `train.py` / `train_clean.py` - Model training with cross-validation
  - `app.py` - Flask web application framework
  - HTML templates for user interface
  - Validation test scripts

**Architectural Design:**
- Proposed 80/10/10 stratified data split methodology
- Developed feature engineering approach including ratio features and date processing
- Implemented bias correction system (threshold 0.6, calibration factor 0.55)
- Created triage classification logic (SUSPICIOUS/MALWARE/BENIGN)

**Debugging Support:**
- Assisted in identifying 14 data leakage sources requiring remediation
- Helped resolve feature name mismatches in preprocessing pipeline
- Addressed data type conversion inconsistencies
- Supported model performance optimization efforts

**Documentation:**
- Generated initial README structure
- Created execution journey documentation
- Provided deployment instructions

### 3.2 Limitations Encountered

- Initial preprocessing pipeline required debugging due to feature name inconsistencies
- First model training iterations exhibited suspiciously high accuracy, indicating leakage
- Date feature engineering initially introduced temporal leakage requiring removal
- Generated code required human validation and testing before integration

*These limitations were addressed through iterative refinement and manual oversight.*

---

## 4. CHATGPT (2%) - SPECIALIZED TESTING SUPPORT

### 4.1 Contributions

- Assisted in developing `test_model_prior.py` for bias detection
- Suggested zero-input testing methodology
- Contributed to triage classification system design
- Provided perspective on edge cases including grayware and cracking tools

### 4.2 Limitations

- Contributions were primarily conceptual; implementation required DeepSeek integration
- Generated code examples required adaptation to project structure
- Limited to specific testing scenarios rather than full development

---

## 5. GITHUB COPILOT (1%) - IDE INTEGRATION

### 5.1 Contributions

- Provided autocompletion for repetitive HTML form fields (17 feature inputs)
- Offered syntax suggestions within VS Code
- Generated inline documentation hints
- Assisted with import statements and dependency declarations

### 5.2 Limitations

- Functionality limited to line-level suggestions
- Lacked contextual understanding of overall project architecture
- Suggestions required manual validation and often needed modification

---

## 6. DEVELOPMENT WORKFLOW
Project Initiation → DeepSeek (initial architecture)
↓
Data Processing → DeepSeek (cleaning scripts) + Human validation
↓
Model Training → DeepSeek (CV implementation) + Testing
↓
Leakage Detection → DeepSeek (analysis) + ChatGPT (bias methodology)
↓
Web Application → DeepSeek (Flask framework) + Copilot (UI templating)
↓
Refinement → Iterative debugging with all tools + Human oversight
↓
Documentation → DeepSeek (initial drafts) + Human review

text

---

## 7. EFFECTIVENESS ASSESSMENT

| Aspect | Observation |
|--------|-------------|
| **Code Quality** | Production-ready after iterative debugging; no identified data leakage in final version |
| **Debugging Efficiency** | Issues identified and resolved through collaborative human-AI interaction |
| **Learning Outcomes** | Maintained conceptual understanding throughout; AI served as implementation accelerator |
| **Development Timeline** | Project completed in 3 days; traditional estimate would require contextual validation |
| **Solution Accuracy** | Most AI-generated solutions required minor corrections; critical issues (leakage) required human identification |

---

## 8. PRODUCTIVITY ANALYSIS

**Development Context:** Project completed February 17-19, 2026 (3 days)

| Phase | Approximate Time | Notes |
|-------|------------------|-------|
| Environment Setup | 2 hours | Standard configuration |
| Data Processing | 6 hours | Multiple iterations for leakage correction |
| Model Training/CV | 4 hours | Included cross-validation implementation |
| Leakage Detection/Fix | 3 hours | Required domain knowledge to identify |
| Web Application | 8 hours | Flask framework with templates |
| Testing/Debugging | 4 hours | Iterative refinement |
| Documentation | 2 hours | AI-generated drafts with human review |

**Note:** Productivity comparisons to traditional development are highly context-dependent. The AI-assisted approach enabled rapid iteration but required continuous human oversight and domain expertise to ensure quality.

---

## 9. KEY OBSERVATIONS

1. **AI accelerates boilerplate generation** - Approximately 80-90% of routine code structure was generated efficiently
2. **Iterative debugging requires human expertise** - Data leakage identification depended on understanding of temporal dependencies and feature engineering principles
3. **Human oversight remains essential** - All AI-generated code required validation, testing, and often modification
4. **Tool specialization offers complementary value** - Each AI tool contributed according to its design strengths
5. **Documentation assistance saves time** - AI-generated drafts provided foundation for final documentation

---

## 10. PARALLEL MULTI-CHAT WORKFLOW STRATEGY

### 10.1 Context Window Management

A significant practical challenge encountered during development was the **128k context window limitation** of AI assistants. To maintain continuity across the 3-day development sprint, a **parallel multi-chat specialization strategy** was employed with three concurrent AI sessions operating in real-time coordination.

### 10.2 Parallel Chat Architecture
text
                HUMAN ORCHESTRATOR
                       │
        ┌──────────────┼──────────────┐
        │              │              │
        ▼              ▼              ▼
    ┌────────┐    ┌────────┐    ┌────────┐
    │CHAT 1  │    │CHAT 2  │    │CHAT 3  │
    │Generator│    │Integrator│    │Debugger│
    └────────┘    └────────┘    └────────┘
        │              │              │
        └──────────────┼──────────────┘
                       │
                       ▼
            ┌──────────────────┐
            │  WORKING CODE    │
            └──────────────────┘
text

### 10.3 Real-Time Workflow

All three chats operated simultaneously throughout the 3-day development cycle:

| Chat | Role | Function |
|------|------|----------|
| **Chat 1 (Generator)** | Code Production | Generated initial scripts, suggested fixes, provided architectural solutions |
| **Chat 2 (Integrator)** | Code Combination | Merged outputs from Chat 1, combined modules, created complete solutions |
| **Chat 3 (Debugger)** | Problem Resolution | Fresh context for persistent issues, alternative approaches when Chat 1-2 cycles stalled |

### 10.4 Iterative Problem-Solving Cycle

A typical development cycle followed this pattern:
Chat 1 generates code → Testing reveals error

Error shared with Chat 1 → Suggests solution requiring code combination

Chat 2 combines code → Provides integrated solution

If issues persist after multiple Chat 1-2 iterations →
Chat 3 engaged with fresh context → Alternative approach succeeds

Working solution achieved

text

### 10.5 Why This Worked

**Context Preservation**
- Each chat maintained specialized focus within its domain
- No single chat exceeded the 128k limit
- Parallel operation allowed continuous progress

**Fresh Perspective When Needed**
- Chat 3 provided "clean slate" debugging when Chat 1-2 cycles reached dead ends
- Different context allowed alternative problem-solving approaches
- Reduced circular reasoning patterns

**Human Integration Layer**
- Developer routed tasks to appropriate specialized chats
- Maintained overall project coherence across parallel sessions
- Tested outputs and directed next steps in real-time

### 10.6 Effectiveness Assessment

| Aspect | Observation |
|--------|-------------|
| **Continuity** | No context lost across 3-day development sprint |
| **Problem Resolution** | Stalled issues resolved by engaging fresh chat context |
| **Parallel Processing** | Multiple work streams advanced simultaneously |
| **Efficiency** | Significantly faster than sequential single-chat workflow |

### 10.7 Key Lesson

The parallel multi-chat pattern proved essential for maintaining momentum within AI context constraints. By operating multiple specialized AI sessions concurrently with human orchestration, the project effectively circumvented the 128k token limitation while achieving faster problem resolution than a single-chat sequential approach would have allowed.

This pattern—parallel specialized AI instances with real-time human coordination—represents a practical workflow for complex, multi-day AI-assisted development projects.

---
## 11. CONCLUSION

The AI tooling strategy employed for this project illustrates one approach to human-AI collaborative development. Three dimensions contributed to project completion within the three-day timeframe:

**Tool Specialization**
DeepSeek AI served as the primary development tool (97%), handling core architecture, code generation, and debugging. ChatGPT (2%) contributed specialized testing methodologies, while GitHub Copilot (1%) provided IDE-level assistance. Each tool was applied according to its design strengths.

**Parallel Multi-Chat Workflow**
The development process utilized three concurrent DeepSeek sessions—Generator, Integrator, and Debugger—operating in coordination. This parallel approach:
- Worked within the 128k context window limitation
- Maintained progress across development phases
- Enabled alternative debugging approaches when initial iterations stalled
- Preserved specialized context within each domain

**Human Integration Role**
The developer served as the integration layer:
- Routing tasks to appropriate specialized chats
- Testing outputs and providing feedback
- Maintaining project coherence across parallel sessions
- Applying domain expertise to identify issues requiring human judgment (e.g., data leakage)

**Project Outcome**
The project delivered a malware classifier with:
- 98.03% accuracy on held-out test data
- No identified data leakage after systematic remediation
- Web application with bias correction mechanisms
- Technical documentation
- Completion within three days

**Observations**
This workflow represents one response to practical constraints in AI-assisted development. The parallel multi-chat pattern, developed in response to context window limitations, enabled continuous progress throughout the project timeline.

The project suggests that effective AI tooling involves not only tool selection but also workflow design that works within technological constraints while maintaining human oversight. The resulting process enabled rapid iteration while preserving the human judgment necessary for production-ready software.

---

*Document prepared by Isaac Tetteh-Apotey for Quantic MSSE Program*
*February 19, 2026*