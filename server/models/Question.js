import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    assessment: { type: mongoose.Schema.Types.ObjectId, ref: "Assessment" },
    questionKey: { type: String, required: true, unique: true, index: true },
    sectionType: {
      type: String,
      enum: ["mcq", "verbal", "aptitude", "coding"],
      required: true,
    },
    instruction: { type: String, default: "" },
    stem: { type: String, default: "" },
    passage: { type: String, default: "" },
    options: [{ type: String }],
    correctAnswerIndex: { type: Number },
    correctAnswer: { type: String },

    // Coding Section Extensions
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    inputFormat: { type: String, default: "" },
    outputFormat: { type: String, default: "" },
    constraints: { type: String, default: "" },
    examples: [
      {
        input: String,
        output: String,
        explanation: String,
      },
    ],
    starterCode: {
      type: Map,
      of: String,
      default: {},
    },
    supportedLanguages: [{ type: String }],
    testCases: [
      {
        id: String,
        input: String,
        expectedOutput: String,
        sample: { type: Boolean, default: true },
      },
    ],
    hiddenTestCases: [
      {
        id: String,
        input: String,
        expectedOutput: String,
      },
    ],
    timeLimit: { type: Number, default: 2.0 },
    memoryLimit: { type: Number, default: 256 },
  },
  { timestamps: true },
);

export default mongoose.model("Question", questionSchema);
