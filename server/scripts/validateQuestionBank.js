import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { parseQuestionBankMarkdown } from "./seedQuestions.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function validateQuestionBank() {
  console.log("--- STARTING QUESTION BANK VALIDATION REPORT ---");

  const sections = parseQuestionBankMarkdown();
  let totalSections = sections.length;
  let totalQuestions = 0;
  let questionsWithAnswers = 0;
  let questionsWithOptions = 0;

  const validationErrors = [];

  const allQuestionKeys = new Set();
  sections.forEach((sec, secIdx) => {
    console.log(`\nSection ${secIdx + 1}: ${sec.name} (${sec.id})`);
    console.log(`- Questions Count: ${sec.questions.length}`);

    sec.questions.forEach((q, qIdx) => {
      totalQuestions++;

      if (allQuestionKeys.has(q.id))
        validationErrors.push(`[${sec.id}] Duplicate question key ${q.id}.`);
      allQuestionKeys.add(q.id);

      // Validate options
      if (q.type !== "coding") {
        if (!q.options || q.options.length === 0) {
          validationErrors.push(
            `[${sec.id}] Question ${qIdx + 1} (${q.id}) has NO options.`,
          );
        } else {
          questionsWithOptions++;
        }
      }

      // Validate correct answer
      if (q.correctAnswer) {
        questionsWithAnswers++;
      } else {
        validationErrors.push(
          `[${sec.id}] Question ${qIdx + 1} (${q.id}) is MISSING correctAnswer.`,
        );
      }

      if (q.type !== "coding" && q.correctAnswerIndex < 0) {
        validationErrors.push(
          `[${sec.id}] Question ${q.id} has an invalid answer index.`,
        );
      }

      // Validate question text
      if (!q.stem && !q.passage && !q.title && !q.description) {
        validationErrors.push(
          `[${sec.id}] Question ${qIdx + 1} (${q.id}) has NO stem or description.`,
        );
      }
    });
  });

  console.log("\n--- VALIDATION SUMMARY ---");
  console.log(`Total Sections: ${totalSections}`);
  console.log(`Total Questions: ${totalQuestions}`);
  console.log(`Questions with Options: ${questionsWithOptions}`);
  console.log(
    `Questions with Answer Keys (Backend Only): ${questionsWithAnswers}`,
  );
  console.log(`Unique Question Keys: ${allQuestionKeys.size}`);
  console.log(`Validation Errors Found: ${validationErrors.length}`);

  if (validationErrors.length > 0) {
    console.error("\nValidation Errors:");
    validationErrors.forEach((err) => console.error(`  - ${err}`));
  } else {
    console.log(
      "\nSUCCESS: 100% of question bank parsed, validated, and verified!",
    );
  }
}

validateQuestionBank();
