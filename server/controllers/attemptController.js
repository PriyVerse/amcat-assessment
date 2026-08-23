import crypto from "crypto";
import mongoose from "mongoose";
import Attempt from "../models/Attempt.js";
import Question from "../models/Question.js";
import { defaultAssessment } from "../data/assessmentData.js";
import { runCodeAgainstTestCases } from "../services/codeRunner.js";

// Helper: Convert Map or Object safely
function mapToObject(map) {
  if (!map) return {};
  if (map instanceof Map) {
    return Object.fromEntries(map);
  }
  return map;
}

// Helper: Strip hidden test cases before returning assessment data to client
function getPublicAssessment(assessment) {
  if (!assessment) return null;
  const clone = JSON.parse(JSON.stringify(assessment));
  if (clone.sections) {
    clone.sections.forEach((sec) => {
      if (sec.questions) {
        sec.questions.forEach((q) => {
          if (!q.question) q.question = q.stem || "";
          delete q.correctAnswer;
          delete q.correctAnswerIndex;
          delete q.hiddenTestCases;
        });
      }
    });
  }
  return clone;
}

function questionToAssessmentItem(question) {
  return {
    ...question,
    id: question.questionKey,
    type: question.sectionType,
    question: question.stem || "",
  };
}

async function getAssessment() {
  if (mongoose.connection.readyState === 1) {
    const questions = await Question.find({}).sort({ _id: 1 }).lean();
    if (questions.length > 0) {
      const sectionMeta = {
        verbal: {
          id: "sec_verbal",
          name: "Verbal Ability",
          order: 1,
          durationSeconds: 600,
        },
        aptitude: {
          id: "sec_aptitude",
          name: "Quantitative & Logical Aptitude",
          order: 2,
          durationSeconds: 600,
        },
        mcq: {
          id: "sec_technical",
          name: "Technical Knowledge",
          order: 3,
          durationSeconds: 600,
        },
        coding: {
          id: "sec_coding",
          name: "Automata Coding",
          order: 4,
          durationSeconds: 1200,
        },
      };
      const sections = Object.values(sectionMeta).map((meta) => ({
        ...meta,
        questions: [],
      }));
      const byId = Object.fromEntries(
        sections.map((section) => [section.id, section]),
      );
      questions.forEach((question) =>
        byId[sectionMeta[question.sectionType]?.id]?.questions.push(
          questionToAssessmentItem(question),
        ),
      );
      return {
        id: defaultAssessment.id,
        title: defaultAssessment.title,
        sections,
      };
    }
  }
  return defaultAssessment;
}

async function getScoringQuestions() {
  if (mongoose.connection.readyState === 1) {
    const questions = await Question.find({}).lean();
    if (questions.length > 0) return questions.map(questionToAssessmentItem);
  }
  return defaultAssessment.sections.flatMap((section) => section.questions);
}

function isAnswered(answer) {
  return answer !== undefined && answer !== null && answer !== "";
}

function scoreQuestion(question, candidateAnswer) {
  if (!isAnswered(candidateAnswer) || question.type === "coding") return false;
  return (
    String(candidateAnswer) === String(question.correctAnswerIndex) ||
    String(candidateAnswer) === String(question.correctAnswer) ||
    question.options?.[Number(candidateAnswer)] === question.correctAnswer
  );
}

function calculateResult(questions, answers) {
  const sectionMap = new Map();
  let attemptedQuestions = 0;
  let correctAnswers = 0;
  questions.forEach((question) => {
    const sectionKey = question.sectionType || question.type;
    if (!sectionMap.has(sectionKey))
      sectionMap.set(sectionKey, {
        name: "",
        totalQuestions: 0,
        attemptedQuestions: 0,
        correctAnswers: 0,
      });
    const section = sectionMap.get(sectionKey);
    section.name =
      sectionKey === "verbal"
        ? "Verbal Ability"
        : sectionKey === "aptitude"
          ? "Quantitative & Logical Aptitude"
          : sectionKey === "coding"
            ? "Automata Coding"
            : "Technical Knowledge";
    section.totalQuestions += 1;
    const answer = answers[question.id || question.questionKey];
    if (isAnswered(answer)) {
      attemptedQuestions += 1;
      section.attemptedQuestions += 1;
      if (scoreQuestion(question, answer)) {
        correctAnswers += 1;
        section.correctAnswers += 1;
      }
    }
  });
  const sectionScores = [...sectionMap.values()].map(
    (section, sectionIndex) => ({
      ...section,
      sectionIndex,
      score: section.totalQuestions
        ? Math.round((section.correctAnswers / section.totalQuestions) * 100)
        : 0,
    }),
  );
  const totalQuestions = questions.length;
  return {
    totalQuestions,
    attemptedQuestions,
    correctAnswers,
    incorrectAnswers: attemptedQuestions - correctAnswers,
    unansweredQuestions: totalQuestions - attemptedQuestions,
    totalScore: correctAnswers,
    percentage: totalQuestions
      ? Math.round((correctAnswers / totalQuestions) * 100)
      : 0,
    sectionScores,
  };
}

// 1. Start a new anonymous attempt
export async function startAttempt(req, res) {
  try {
    const assessment = await getAssessment();
    const attemptId = `att_${crypto.randomUUID().slice(0, 8)}_${Date.now()}`;
    const now = new Date();

    const attempt = new Attempt({
      attemptId,
      assessmentId: defaultAssessment.id,
      startedAt: now,
      status: "in_progress",
      currentSection: 0,
      currentQuestion: 0,
      sectionStartTimes: [{ sectionIndex: 0, startedAt: now }],
      answers: {},
      responses: [],
      questionStates: {},
      codingState: {},
    });

    await attempt.save();

    return res.status(201).json({
      success: true,
      attemptId: attempt.attemptId,
      startedAt: attempt.startedAt,
      status: attempt.status,
      currentSection: attempt.currentSection,
      currentQuestion: attempt.currentQuestion,
      answers: mapToObject(attempt.answers),
      questionStates: mapToObject(attempt.questionStates),
      responses: attempt.responses || [],
      codingState: mapToObject(attempt.codingState),
      assessment: getPublicAssessment(assessment),
    });
  } catch (error) {
    console.error("Error starting attempt:", error);
    return res
      .status(500)
      .json({ error: "Failed to start assessment attempt" });
  }
}

// 2. Retrieve active attempt for restore / state load
export async function getAttempt(req, res) {
  try {
    const { attemptId } = req.params;
    const attempt = await Attempt.findOne({ attemptId });

    if (!attempt) {
      return res.status(404).json({ error: "Attempt not found" });
    }
    const assessment = await getAssessment();

    return res.json({
      success: true,
      attemptId: attempt.attemptId,
      startedAt: attempt.startedAt,
      submittedAt: attempt.submittedAt,
      status: attempt.status,
      currentSection: attempt.currentSection,
      currentQuestion: attempt.currentQuestion,
      sectionStartTimes: attempt.sectionStartTimes,
      answers: mapToObject(attempt.answers),
      questionStates: mapToObject(attempt.questionStates),
      responses: attempt.responses || [],
      codingState: mapToObject(attempt.codingState),
      score: attempt.score,
      sectionScores: attempt.sectionScores,
      assessment: getPublicAssessment(assessment),
    });
  } catch (error) {
    console.error("Error retrieving attempt:", error);
    return res
      .status(500)
      .json({ error: "Failed to fetch assessment attempt" });
  }
}

// 3. Save / Update Question Answer
export async function saveAnswer(req, res) {
  try {
    const { attemptId } = req.params;
    const { questionId, answer, currentSection, currentQuestion } = req.body;

    const attempt = await Attempt.findOne({ attemptId });
    if (!attempt) {
      return res.status(404).json({ error: "Attempt not found" });
    }

    if (attempt.status === "submitted") {
      return res.status(400).json({ error: "Attempt is already submitted" });
    }

    // Initialize map if needed
    if (!attempt.answers) attempt.answers = new Map();
    if (!attempt.questionStates) attempt.questionStates = new Map();
    if (!attempt.responses) attempt.responses = [];

    if (answer === null || answer === undefined || answer === "") {
      attempt.answers.delete(questionId);
    } else {
      attempt.answers.set(questionId, String(answer));
    }

    // Update question state
    const currentState = attempt.questionStates.get(questionId) || {
      visited: true,
      markedForReview: false,
    };
    currentState.visited = true;
    attempt.questionStates.set(questionId, currentState);

    const responseIndex = attempt.responses.findIndex(
      (response) => response.questionId === questionId,
    );
    const response = {
      questionId,
      selectedAnswer: isAnswered(answer) ? String(answer) : "",
      status: isAnswered(answer) ? "answered" : "unanswered",
      markedForReview: currentState.markedForReview,
    };
    if (responseIndex === -1) attempt.responses.push(response);
    else attempt.responses[responseIndex] = response;

    if (typeof currentSection === "number")
      attempt.currentSection = currentSection;
    if (typeof currentQuestion === "number")
      attempt.currentQuestion = currentQuestion;

    await attempt.save();

    return res.json({
      success: true,
      answers: mapToObject(attempt.answers),
      questionStates: mapToObject(attempt.questionStates),
      responses: attempt.responses,
    });
  } catch (error) {
    console.error("Error saving answer:", error);
    return res.status(500).json({ error: "Failed to save answer" });
  }
}

// 4. Save / Update Question State (visited, markedForReview)
export async function saveQuestionState(req, res) {
  try {
    const { attemptId } = req.params;
    const {
      questionId,
      visited,
      markedForReview,
      currentSection,
      currentQuestion,
      sectionStartTime,
    } = req.body;

    const attempt = await Attempt.findOne({ attemptId });
    if (!attempt) {
      return res.status(404).json({ error: "Attempt not found" });
    }

    if (!attempt.questionStates) attempt.questionStates = new Map();

    if (questionId) {
      const existing = attempt.questionStates.get(questionId) || {
        visited: false,
        markedForReview: false,
      };
      if (typeof visited === "boolean") existing.visited = visited;
      if (typeof markedForReview === "boolean")
        existing.markedForReview = markedForReview;
      attempt.questionStates.set(questionId, existing);
      if (!attempt.responses) attempt.responses = [];
      const responseIndex = attempt.responses.findIndex(
        (response) => response.questionId === questionId,
      );
      const response = {
        questionId,
        selectedAnswer: attempt.answers.get(questionId) || "",
        status: isAnswered(attempt.answers.get(questionId))
          ? "answered"
          : "unanswered",
        markedForReview: existing.markedForReview,
      };
      if (responseIndex === -1) attempt.responses.push(response);
      else attempt.responses[responseIndex] = response;
    }

    if (typeof currentSection === "number") {
      attempt.currentSection = currentSection;
      // Track section start time if not recorded
      const hasSectionTime = attempt.sectionStartTimes.some(
        (s) => s.sectionIndex === currentSection,
      );
      if (!hasSectionTime) {
        attempt.sectionStartTimes.push({
          sectionIndex: currentSection,
          startedAt: sectionStartTime ? new Date(sectionStartTime) : new Date(),
        });
      }
    }
    if (typeof currentQuestion === "number")
      attempt.currentQuestion = currentQuestion;

    await attempt.save();

    return res.json({
      success: true,
      questionStates: mapToObject(attempt.questionStates),
      currentSection: attempt.currentSection,
      currentQuestion: attempt.currentQuestion,
    });
  } catch (error) {
    console.error("Error updating question state:", error);
    return res.status(500).json({ error: "Failed to update question state" });
  }
}

// 5. Submit Assessment & Calculate Score Server-Side
export async function submitAttempt(req, res) {
  try {
    const { attemptId } = req.params;
    const attempt = await Attempt.findOne({ attemptId });

    if (!attempt) {
      return res.status(404).json({ error: "Attempt not found" });
    }

    if (attempt.status === "submitted") {
      return res.json({
        success: true,
        alreadySubmitted: true,
        status: attempt.status,
        submittedAt: attempt.submittedAt,
        score: attempt.score,
        sectionScores: attempt.sectionScores,
        answers: mapToObject(attempt.answers),
      });
    }

    const result = calculateResult(
      await getScoringQuestions(),
      mapToObject(attempt.answers),
    );

    attempt.status = "submitted";
    attempt.submittedAt = new Date();
    attempt.score = result.percentage;
    attempt.sectionScores = result.sectionScores;

    await attempt.save();

    return res.json({
      success: true,
      status: attempt.status,
      submittedAt: attempt.submittedAt,
      ...result,
      score: result.percentage,
    });
  } catch (error) {
    console.error("Error submitting attempt:", error);
    return res.status(500).json({ error: "Failed to submit assessment" });
  }
}

// 6. Get Assessment Result
export async function getResult(req, res) {
  try {
    const { attemptId } = req.params;
    const attempt = await Attempt.findOne({ attemptId });

    if (!attempt) {
      return res.status(404).json({ error: "Attempt not found" });
    }

    const result = calculateResult(
      await getScoringQuestions(),
      mapToObject(attempt.answers),
    );

    return res.json({
      success: true,
      assessmentTitle: defaultAssessment.title,
      attemptId: attempt.attemptId,
      status: attempt.status,
      submittedAt: attempt.submittedAt,
      score: attempt.score,
      ...result,
    });
  } catch (error) {
    console.error("Error fetching result:", error);
    return res
      .status(500)
      .json({ error: "Failed to fetch assessment results" });
  }
}

// 7. Run Code against Visible Test Cases (Simulated Execution Engine)
export async function runCode(req, res) {
  try {
    const { attemptId } = req.params;
    const { questionId, language, code } = req.body;

    const attempt = await Attempt.findOne({ attemptId });
    if (!attempt) {
      return res.status(404).json({ error: "Attempt not found" });
    }

    // Find question in default assessment
    let questionObj = null;
    for (const sec of defaultAssessment.sections) {
      const q = sec.questions.find((item) => item.id === questionId);
      if (q) {
        questionObj = q;
        break;
      }
    }

    if (!questionObj) {
      return res.status(404).json({ error: "Coding question not found" });
    }

    const testCases = questionObj.testCases || [];
    const executionResult = runCodeAgainstTestCases(language, code, testCases);

    // Save coding state in attempt
    if (!attempt.codingState) attempt.codingState = new Map();
    const currentState = attempt.codingState.get(questionId) || {
      selectedLanguage: language || "python",
      codeByLanguage: new Map(),
      submissionStatus: "unsubmitted",
      testResults: [],
      passedCount: 0,
      totalCount: testCases.length,
    };

    currentState.selectedLanguage = language || "python";
    if (!currentState.codeByLanguage) currentState.codeByLanguage = new Map();
    currentState.codeByLanguage.set(language || "python", code || "");
    currentState.testResults = executionResult.testResults;
    currentState.passedCount = executionResult.passedCount;
    currentState.totalCount = executionResult.totalCount;

    attempt.codingState.set(questionId, currentState);

    // Also persist current code into answers map
    if (!attempt.answers) attempt.answers = new Map();
    attempt.answers.set(questionId, code || "");

    await attempt.save();

    return res.json({
      success: true,
      executionResult,
      codingState: mapToObject(attempt.codingState),
    });
  } catch (error) {
    console.error("Error running code:", error);
    return res.status(500).json({ error: "Failed to execute code" });
  }
}

// 8. Submit Coding Question (Runs Against All Test Cases Visible + Hidden)
export async function submitCoding(req, res) {
  try {
    const { attemptId } = req.params;
    const { questionId, language, code } = req.body;

    const attempt = await Attempt.findOne({ attemptId });
    if (!attempt) {
      return res.status(404).json({ error: "Attempt not found" });
    }

    // Find question in default assessment
    let questionObj = null;
    for (const sec of defaultAssessment.sections) {
      const q = sec.questions.find((item) => item.id === questionId);
      if (q) {
        questionObj = q;
        break;
      }
    }

    if (!questionObj) {
      return res.status(404).json({ error: "Coding question not found" });
    }

    const visibleTC = questionObj.testCases || [];
    const hiddenTC = questionObj.hiddenTestCases || [];
    const allTestCases = [...visibleTC, ...hiddenTC];

    const executionResult = runCodeAgainstTestCases(
      language,
      code,
      allTestCases,
    );

    // Save coding state in attempt
    if (!attempt.codingState) attempt.codingState = new Map();
    const currentState = attempt.codingState.get(questionId) || {
      selectedLanguage: language || "python",
      codeByLanguage: new Map(),
      submissionStatus: "unsubmitted",
      testResults: [],
      passedCount: 0,
      totalCount: allTestCases.length,
    };

    currentState.selectedLanguage = language || "python";
    if (!currentState.codeByLanguage) currentState.codeByLanguage = new Map();
    currentState.codeByLanguage.set(language || "python", code || "");
    // Return only visible test case results to front-end for security/privacy
    currentState.testResults = executionResult.testResults.slice(
      0,
      visibleTC.length,
    );
    currentState.submissionStatus =
      executionResult.passedCount === allTestCases.length
        ? "passed"
        : "evaluated";
    currentState.passedCount = executionResult.passedCount;
    currentState.totalCount = allTestCases.length;

    attempt.codingState.set(questionId, currentState);

    // Persist answer and mark visited
    if (!attempt.answers) attempt.answers = new Map();
    attempt.answers.set(questionId, code || "");

    if (!attempt.questionStates) attempt.questionStates = new Map();
    const qState = attempt.questionStates.get(questionId) || {
      visited: true,
      markedForReview: false,
    };
    qState.visited = true;
    attempt.questionStates.set(questionId, qState);

    await attempt.save();

    return res.json({
      success: true,
      status: currentState.submissionStatus,
      passedCount: executionResult.passedCount,
      totalCount: allTestCases.length,
      visibleTestResults: executionResult.testResults.slice(
        0,
        visibleTC.length,
      ),
      codingState: mapToObject(attempt.codingState),
    });
  } catch (error) {
    console.error("Error submitting coding solution:", error);
    return res.status(500).json({ error: "Failed to submit coding solution" });
  }
}
