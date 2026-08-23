import mongoose from "mongoose";

const attemptSchema = new mongoose.Schema(
  {
    attemptId: { type: String, required: true, unique: true, index: true },
    assessmentId: { type: String, default: "amcat_default_assessment" },
    startedAt: { type: Date, default: Date.now },
    submittedAt: { type: Date },
    status: {
      type: String,
      enum: ["in_progress", "submitted"],
      default: "in_progress",
    },
    currentSection: { type: Number, default: 0 },
    currentQuestion: { type: Number, default: 0 },
    sectionStartTimes: [
      {
        sectionIndex: { type: Number, required: true },
        startedAt: { type: Date, default: Date.now },
      },
    ],
    // Map of questionId -> answer string or code string
    answers: {
      type: Map,
      of: String,
      default: {},
    },
    responses: [
      {
        questionId: { type: String, required: true },
        selectedAnswer: { type: String, default: "" },
        status: {
          type: String,
          enum: ["answered", "unanswered"],
          default: "unanswered",
        },
        markedForReview: { type: Boolean, default: false },
      },
    ],
    // Map of questionId -> question state details
    questionStates: {
      type: Map,
      of: {
        visited: { type: Boolean, default: false },
        markedForReview: { type: Boolean, default: false },
      },
      default: {},
    },
    // Map of questionId -> coding execution state & language choices
    codingState: {
      type: Map,
      of: {
        selectedLanguage: { type: String, default: "python" },
        codeByLanguage: {
          type: Map,
          of: String,
          default: {},
        },
        submissionStatus: { type: String, default: "unsubmitted" },
        testResults: [
          {
            id: String,
            input: String,
            expectedOutput: String,
            actualOutput: String,
            status: String,
            executionTime: String,
          },
        ],
        passedCount: { type: Number, default: 0 },
        totalCount: { type: Number, default: 0 },
      },
      default: {},
    },
    score: { type: Number, default: 0 },
    sectionScores: [
      {
        sectionIndex: Number,
        name: String,
        totalQuestions: Number,
        attemptedQuestions: Number,
        correctAnswers: Number,
        score: Number,
      },
    ],
  },
  { timestamps: true },
);

export default mongoose.model("Attempt", attemptSchema);
