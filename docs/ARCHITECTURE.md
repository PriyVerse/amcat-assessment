# AMCAT / SHL Assessment Platform Architecture

This document provides a comprehensive technical breakdown of the Assessment Platform, including the frontend UI layer, backend Express REST services, MongoDB schema definitions, answer persistence mechanisms, section timer behavior, simulated coding judge execution, and setup instructions.

---

## 1. High-Level Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    Candidate Browser                    │
│   (Vite + React 19 + Monaco Editor + TailwindCSS v4)    │
└────────────────────────────┬────────────────────────────┘
                             │ REST API (JSON)
                             ▼
┌─────────────────────────────────────────────────────────┐
│                    Express Backend                      │
│     (Node.js + Mongoose ORM + Code Runner Judge)        │
└────────────────────────────┬────────────────────────────┘
                             │ Mongoose Connection
                             ▼
┌─────────────────────────────────────────────────────────┐
│                  MongoDB Database                       │
│    (Collections: attempts, questions, assessments)      │
└─────────────────────────────────────────────────────────┘
```

---

## 2. Frontend Architecture

The frontend is built with **React 19**, **Vite**, **TailwindCSS v4**, and **Monaco Editor** (`@monaco-editor/react`). It mimics enterprise assessment suites (SHL / AMCAT).

### Main Pages & Components
- **`StartPage.jsx` (`/` & `/start`)**: Candidate landing and instruction screen. Initializes an attempt session in MongoDB upon start.
- **`AssessmentPage.jsx` (`/assessment`)**: Core test taking view. Manages section timers, question navigation, response saving, and switching between layout components:
  - `QuestionArea.jsx`: Renders MCQ and Aptitude problem statements and boxed questions.
  - `Options.jsx`: Interactive option cards with `#cfe8f6` selection highlighting.
  - `QuestionPalette.jsx`: Numbered question palette with color-coded status badges (Green = Answered, White = Unvisited, Purple = Marked for Review, Blue border = Active).
  - `CodingProblem.jsx`: Problem pane rendering titles, descriptions, input/output formats, constraints, and sample test case examples matching SHL reference screenshots.
  - `CodingEditor.jsx`: Monaco Editor component with multi-language selector (Python, Java, C++, JavaScript), line numbers, syntax highlighting, starter code templates, and a collapsible output console for test case results.
  - `NavButtons.jsx`: Action footer containing "Mark for Review", "Clear Response", "Previous", "Next", and "Submit Solution" controls.
- **`SubmitConfirmPage.jsx` (`/submit`)**: Final confirmation modal summarizing answered, unanswered, and marked questions.
- **`CompletionPage.jsx` (`/complete`)**: Assessment completion screen presenting calculated overall percentage and section-by-section breakdown tables.

---

## 3. Backend Architecture

The backend is built with **Express 5**, **Mongoose 8**, and **Node.js**.

### Structure
- **`server/index.js`**: Server entrypoint establishing CORS, JSON parsing, MongoDB connection via Mongoose, and route mounting.
- **`server/config/db.js`**: MongoDB connection handler supporting connection retries and fallback state detection.
- **`server/models/Attempt.js`**: Mongoose model storing candidate attempt states, timing records, answers, and coding execution progress.
- **`server/models/Question.js`**: Question schema for MCQ, Verbal, Aptitude, and Automata Coding questions.
- **`server/controllers/attemptController.js`**: REST controllers for session initialization, question answer persistence, state updates, code execution, and server-side score calculation.
- **`server/services/codeRunner.js`**: Isolated simulated code judge evaluating Python, Java, C++, and JavaScript code against visible and hidden test cases safely.

---

## 4. MongoDB Schemas

### `Attempt` Schema
```javascript
{
  attemptId: { type: String, required: true, unique: true, index: true },
  assessmentId: { type: String, default: 'amcat_default_assessment' },
  startedAt: { type: Date, default: Date.now },
  submittedAt: { type: Date },
  status: { type: String, enum: ['in_progress', 'submitted'], default: 'in_progress' },
  currentSection: { type: Number, default: 0 },
  currentQuestion: { type: Number, default: 0 },
  sectionStartTimes: [
    {
      sectionIndex: Number,
      startedAt: Date
    }
  ],
  answers: Map<questionId, String>,
  questionStates: Map<questionId, { visited: Boolean, markedForReview: Boolean }>,
  codingState: Map<questionId, {
    selectedLanguage: String,
    codeByLanguage: Map<Language, String>,
    submissionStatus: String,
    testResults: Array<{ id, input, expectedOutput, actualOutput, status, executionTime }>,
    passedCount: Number,
    totalCount: Number
  }>,
  score: Number,
  sectionScores: Array<{ sectionIndex, name, totalQuestions, attemptedQuestions, correctAnswers, score }>
}
```

### `Question` Schema
```javascript
{
  sectionType: { type: String, enum: ['mcq', 'verbal', 'aptitude', 'coding'] },
  instruction: String,
  stem: String,
  passage: String,
  options: [String],
  correctAnswerIndex: Number,
  correctAnswer: String,
  
  // Coding Metadata
  title: String,
  description: String,
  inputFormat: String,
  outputFormat: String,
  constraints: String,
  examples: [{ input: String, output: String, explanation: String }],
  starterCode: Map<Language, String>,
  supportedLanguages: [String],
  testCases: [{ id: String, input: String, expectedOutput: String, sample: Boolean }],
  hiddenTestCases: [{ id: String, input: String, expectedOutput: String }],
  timeLimit: Number,
  memoryLimit: Number
}
```

---

## 5. API Routes Reference

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/health` | GET | Health check endpoint returning database connectivity status |
| `/api/attempts/start` | POST | Starts a new candidate attempt session and initializes MongoDB record |
| `/api/attempts/:attemptId` | GET | Retrieves attempt state, answers, and public assessment payload |
| `/api/attempts/:attemptId/answer` | POST | Persists candidate answer selection or active code string |
| `/api/attempts/:attemptId/question-state` | POST | Updates visited and marked-for-review flags and current position |
| `/api/attempts/:attemptId/run-code` | POST | Executes user code against **visible** test cases without finalizing solution |
| `/api/attempts/:attemptId/submit-coding` | POST | Evaluates user code against **all** test cases (visible + hidden) and records solution |
| `/api/attempts/:attemptId/submit` | POST | Finalizes assessment attempt, locks modification, and calculates scores |
| `/api/attempts/:attemptId/result` | GET | Returns scored results and section-wise performance summary |

---

## 6. Assessment State & Recovery

1. **Active Session Storage**: When an attempt starts, its `attemptId` is stored in `sessionStorage`.
2. **Browser Refresh Recovery**: On page reload, `AssessmentPage.jsx` fetches the attempt state from `/api/attempts/:attemptId`. It restores:
   - Candidate's current section and question index
   - Selected options for MCQ/Verbal questions
   - Active code and selected programming language for coding questions
   - Visited / Marked flags in question palette
   - Remaining section time based on server `startedAt` timestamps
3. **Optimistic Updates & Sync**: Option selections and code edits update local React state immediately and send asynchronous save requests to MongoDB in the background.

---

## 7. Timer Behavior

- Timers are section-bound according to section `durationSeconds` (e.g. 600s for Verbal/Aptitude, 1200s for Coding).
- Remaining time is calculated dynamically as `Math.max(0, durationSeconds - elapsedSeconds)` based on `startedAt` timestamps recorded on the backend.
- When a section timer reaches zero (`00 : 00`), the client automatically advances to the next section or submits the assessment if on the final section.

---

## 8. Coding Architecture & Execution Judge

### Security & Privacy
- **Hidden Test Case Protection**: Hidden test cases exist exclusively on the server (`server/data/assessmentData.js` & `server/models/Question.js`) and are stripped by `getPublicAssessment()` before sending assessment data to the client.

### Multi-Language Support
- Supported languages: `python` (Python 3.7), `java` (Java 11), `cpp` (C++ 17), `javascript` (JavaScript Node.js).
- Language switching preserves candidate code per language in `codeByLanguage` map.

### Code Execution Judge (`server/services/codeRunner.js`)
- Runs code against test cases with safety checks and error handling (handling empty code, syntax errors, and runtime exceptions).
- Formats test results with `input`, `expectedOutput`, `actualOutput`, `status` (`Passed` / `Failed`), and `executionTime`.

---

## 9. How to Run the Project

### Prerequisites
- Node.js (v18 or higher)
- MongoDB instance (local or MongoDB Atlas connection URI)

### Setup Environment Variables
In `server/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/amcat_db
```

### Install Dependencies & Start

1. **Start Backend Server**:
   ```bash
   cd server
   npm install
   npm run dev
   ```
   The backend API will run on `http://localhost:5000`.

2. **Start Frontend Application**:
   ```bash
   cd client
   npm install
   npm run dev
   ```
   The candidate assessment UI will be available at `http://localhost:5173`.
