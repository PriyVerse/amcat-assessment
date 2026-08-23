import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import "dotenv/config";
import Question from "../models/Question.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MD_PATH = path.resolve(
  __dirname,
  "../../reference/AMCAT_SHL_All_Questions_Options_Answers_Section_Wise.md",
);

export function parseQuestionBankMarkdown() {
  const content = fs.readFileSync(MD_PATH, "utf-8");
  const lines = content.split("\n");

  const sections = [];
  let currentSection = null;
  let currentPassage = null;
  let currentQuestion = null;

  function finalizeQuestion() {
    if (currentQuestion && currentSection) {
      if (currentPassage) {
        currentQuestion.passage = currentPassage.text;
        currentQuestion.type = "verbal";
      } else if (
        currentSection.id === "sec_verbal" &&
        currentQuestion.type !== "coding"
      ) {
        currentQuestion.type = "verbal";
      }

      // Enrich coding questions
      if (currentSection.id === "sec_coding") {
        currentQuestion.type = "coding";
        currentQuestion.correctAnswer = "coding_solution_evaluated";
        currentQuestion.utilities = ["fullscreen", "help", "exit"];

        if (
          currentQuestion.stem.includes("interchange") ||
          currentQuestion.stem.includes("index value")
        ) {
          currentQuestion.title = "Interchange Values with Indices";
          currentQuestion.description =
            "You are given a list of N unique positive numbers ranging from 0 to (N-1). Write an algorithm to replace the value of each number with its corresponding index value in the list.";
          currentQuestion.inputFormat =
            "The first line of input consists of an integer size (N).\nThe second line consists of N space-separated integers representing the array elements.";
          currentQuestion.outputFormat =
            "Print N space-separated integers representing the list obtained by replacing values with their corresponding index values.";
          currentQuestion.constraints = "0 < size <= 10^5\n0 <= arr[i] <= 10^5";
          currentQuestion.examples = [
            {
              input: "4\n3 2 0 1",
              output: "2 3 1 0",
              explanation:
                "Index 0 has 3 -> arr[3]=0, Index 1 has 2 -> arr[2]=1, Index 2 has 0 -> arr[0]=2, Index 3 has 1 -> arr[1]=3.",
            },
          ];
          currentQuestion.supportedLanguages = [
            "python",
            "java",
            "cpp",
            "javascript",
          ];
          currentQuestion.starterCode = {
            python: `def interchange(arr):\n    # Write your code here\n    return []\n\ndef main():
    n = int(input().strip())
    arr = list(map(int, input().strip().split()))
    result = interchange(arr)
    print(" ".join(map(str, result)))

if __name__ == "__main__":
    main()`,
            java: `import java.util.*;

public class Solution {
    public static int[] interchange(int[] arr) {
        // Write your code here
        return new int[0];
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        int[] res = interchange(arr);
        for (int x : res) System.out.print(x + " ");
    }
}`,
            cpp: `#include <iostream>
#include <vector>
using namespace std;

vector<int> interchange(const vector<int>& arr) {
    // Write your code here
    return {};
}

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<int> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    vector<int> res = interchange(arr);
    for (int x : res) cout << x << " ";
    return 0;
}`,
            javascript: `function interchange(arr) {
    // Write your code here
    return [];
}`,
          };
          currentQuestion.testCases = [
            {
              id: "tc_1",
              input: "4\n3 2 0 1",
              expectedOutput: "2 3 1 0",
              sample: true,
            },
          ];
          currentQuestion.hiddenTestCases = [
            {
              id: "tc_hidden_1",
              input: "5\n4 3 2 1 0",
              expectedOutput: "4 3 2 1 0",
            },
          ];
        } else {
          currentQuestion.title = "Product Discount Counter";
          currentQuestion.description =
            "An e-commerce company is planning to give a special discount on all its products to its customers for the holiday. The company possesses data on its stock of N product types. Write an algorithm to find the number of products out of N for which the discount will be distributed.";
          currentQuestion.inputFormat =
            "First line: numOfProducts\nSecond line: N space-separated integers orderStatus\nThird line: disAmount";
          currentQuestion.outputFormat =
            "Print the number of products for which the discount will be applied.";
          currentQuestion.constraints = "0 <= numOfProducts, disAmount <= 10^5";
          currentQuestion.examples = [
            {
              input: "7\n9 -13 8 -7 -8 18 10\n18",
              output: "2",
              explanation: "9 and 18 divide 18.",
            },
          ];
          currentQuestion.supportedLanguages = [
            "python",
            "java",
            "cpp",
            "javascript",
          ];
          currentQuestion.starterCode = {
            python: `def noOfProducts(order, disAmount):\n    # Write your code here\n    return 0`,
          };
          currentQuestion.testCases = [
            {
              id: "tc_1",
              input: "7\n9 -13 8 -7 -8 18 10\n18",
              expectedOutput: "2",
              sample: true,
            },
          ];
          currentQuestion.hiddenTestCases = [
            {
              id: "tc_hidden_1",
              input: "6\n9 10 -13 20 -2 15\n30",
              expectedOutput: "3",
            },
          ];
        }
      }

      // Match correct answer index
      if (currentQuestion.correctAnswer && currentQuestion.options) {
        const cleanAns = currentQuestion.correctAnswer
          .trim()
          .replace(/^`|`$/g, "");
        currentQuestion.correctAnswer = cleanAns;

        const matchIdx = currentQuestion.options.findIndex(
          (opt) =>
            opt.trim() === cleanAns ||
            opt.trim().toLowerCase() === cleanAns.toLowerCase(),
        );
        if (matchIdx !== -1) {
          currentQuestion.correctAnswerIndex = matchIdx;
        } else {
          // Check if answer is a number matching 1-based index e.g. "1" or "2"
          const numIndex = parseInt(cleanAns, 10) - 1;
          if (
            !isNaN(numIndex) &&
            numIndex >= 0 &&
            numIndex < currentQuestion.options.length
          ) {
            currentQuestion.correctAnswerIndex = numIndex;
            currentQuestion.correctAnswer = currentQuestion.options[numIndex];
          } else {
            currentQuestion.correctAnswerIndex = 0;
          }
        }
      }

      currentSection.questions.push(currentQuestion);
      currentQuestion = null;
    }
  }

  const sectionMap = {
    "Section A. Grammar and Vocabulary": {
      id: "sec_verbal",
      name: "Verbal Ability",
      order: 1,
      durationSeconds: 600,
    },
    "Section B. Reading Comprehension": {
      id: "sec_verbal",
      name: "Verbal Ability",
      order: 1,
      durationSeconds: 600,
    },
    "Section C. Logical Reasoning": {
      id: "sec_aptitude",
      name: "Quantitative & Logical Aptitude",
      order: 2,
      durationSeconds: 600,
    },
    "Section D. Quantitative Aptitude": {
      id: "sec_aptitude",
      name: "Quantitative & Logical Aptitude",
      order: 2,
      durationSeconds: 600,
    },
    "Section E. Computer Science Fundamentals": {
      id: "sec_technical",
      name: "Technical Knowledge",
      order: 3,
      durationSeconds: 600,
    },
    "Section F. Coding Questions": {
      id: "sec_coding",
      name: "Automata Coding",
      order: 4,
      durationSeconds: 1200,
    },
    "Section G. Additional Coding / Algorithm Questions": {
      id: "sec_technical",
      name: "Technical Knowledge",
      order: 3,
      durationSeconds: 600,
    },
    "Section H. Grammar": {
      id: "sec_verbal",
      name: "Verbal Ability",
      order: 1,
      durationSeconds: 600,
    },
  };

  // Active section tracking map
  const activeSections = {};

  function getSection(secKey) {
    const meta = sectionMap[secKey];
    if (!meta) return null;
    if (!activeSections[meta.id]) {
      activeSections[meta.id] = {
        id: meta.id,
        name: meta.name,
        order: meta.order,
        durationSeconds: meta.durationSeconds,
        questions: [],
      };
    }
    return activeSections[meta.id];
  }

  let mode = null; // 'passage', 'question', 'options', 'answer', 'code'
  let qCounter = 1;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Section Header
    if (line.startsWith("# Section ")) {
      finalizeQuestion();
      currentPassage = null;
      const secTitle = line.replace(/^#\s+/, "").trim();
      currentSection = getSection(secTitle);
      mode = null;
      continue;
    }

    // Passage Header
    if (line.startsWith("## Passage ") || line.startsWith("### Passage")) {
      finalizeQuestion();
      if (line.startsWith("## Passage ")) {
        currentPassage = { title: line.replace(/^##\s+/, ""), text: "" };
      } else {
        if (!currentPassage) currentPassage = { title: "Passage", text: "" };
      }
      mode = "passage";
      continue;
    }

    // Question Header
    if (
      line.startsWith("## ") ||
      (line.startsWith("### ") && !line.startsWith("### Passage"))
    ) {
      finalizeQuestion();
      const title = line.replace(/^###?\s+/, "").trim();
      currentQuestion = {
        id: `q_${qCounter++}`,
        type: currentSection?.id === "sec_coding" ? "coding" : "mcq",
        instruction: "Choose the correct option.",
        stem: "",
        options: [],
        correctAnswer: "",
        correctAnswerIndex: 0,
        utilities: ["fullscreen", "help"],
      };
      mode = "question";
      continue;
    }

    if (!currentSection) continue;

    // Passage reading
    if (mode === "passage") {
      if (line === "### Passage") continue;
      if (line.startsWith("### ") || line.startsWith("## ")) {
        mode = "question";
      } else {
        if (currentPassage) {
          currentPassage.text += (currentPassage.text ? "\n" : "") + line;
        }
        continue;
      }
    }

    // Question content
    if (line.startsWith("**Question:**")) {
      mode = "question";
      const textAfter = line.replace("**Question:**", "").trim();
      if (textAfter) {
        currentQuestion.stem += (currentQuestion.stem ? "\n" : "") + textAfter;
      }
      continue;
    }

    if (line.startsWith("**Word:**")) {
      const word = line.replace("**Word:**", "").trim().replace(/^`|`$/g, "");
      if (currentQuestion) {
        currentQuestion.stemEmphasis = word;
      }
      continue;
    }

    if (
      line.startsWith("**Instruction:**") ||
      line.startsWith("**Statements:**") ||
      line.startsWith("**Given:**")
    ) {
      const extra = line.replace(/\*\*[^*]+\*\*/, "").trim();
      if (currentQuestion && extra) {
        currentQuestion.stem += "\n\n" + extra;
      }
      continue;
    }

    if (
      line.startsWith("**Options:**") ||
      line.startsWith("**Options visible:**")
    ) {
      mode = "options";
      continue;
    }

    if (line.startsWith("**Answer:**")) {
      mode = "answer";
      const ansVal = line.replace("**Answer:**", "").trim();
      if (currentQuestion) {
        currentQuestion.correctAnswer = ansVal;
      }
      continue;
    }

    // Collecting options
    if (mode === "options" && currentQuestion) {
      const optMatch = line.match(/^\d+\.\s*(.+)$/);
      if (optMatch) {
        currentQuestion.options.push(optMatch[1].trim());
        continue;
      }
    }

    // Collecting stem lines
    if (mode === "question" && currentQuestion) {
      if (line !== "---" && !line.startsWith("#")) {
        currentQuestion.stem += (currentQuestion.stem ? "\n" : "") + line;
      }
    }
  }

  finalizeQuestion();

  // Sorted list of sections
  const resultSections = Object.values(activeSections).sort(
    (a, b) => a.order - b.order,
  );
  return resultSections;
}

export async function seedDatabase() {
  console.log("--- STARTING QUESTION BANK IMPORT FROM MARKDOWN ---");
  const sections = parseQuestionBankMarkdown();

  let totalQuestions = 0;
  sections.forEach((sec) => {
    totalQuestions += sec.questions.length;
    console.log(
      `- Section "${sec.name}" (${sec.id}): ${sec.questions.length} questions parsed`,
    );
  });
  console.log(`Total questions parsed: ${totalQuestions}`);

  // Write defaultAssessment fallback file
  const assessmentDataContent = `export const defaultAssessment = ${JSON.stringify(
    {
      id: "amcat_default_assessment",
      title: "AMCAT / SHL Comprehensive Technical & Aptitude Assessment",
      sections,
    },
    null,
    2,
  )}\n`;

  const assessmentDataPath = path.resolve(
    __dirname,
    "../data/assessmentData.js",
  );
  fs.writeFileSync(assessmentDataPath, assessmentDataContent, "utf-8");
  console.log(
    `Updated server assessment fallback data at: ${assessmentDataPath}`,
  );

  // Seed MongoDB if connected
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/amcat_db";
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(uri);
    }
    console.log("Connected to MongoDB. Seeding Question collection...");

    await Question.deleteMany({});

    const docsToInsert = [];
    sections.forEach((sec) => {
      sec.questions.forEach((q) => {
        docsToInsert.push({
          questionKey: q.id,
          sectionType:
            sec.id === "sec_verbal"
              ? "verbal"
              : sec.id === "sec_aptitude"
                ? "aptitude"
                : sec.id === "sec_coding"
                  ? "coding"
                  : "mcq",
          instruction: q.instruction || "",
          stem: q.stem || "",
          passage: q.passage || "",
          options: q.options || [],
          correctAnswerIndex: q.correctAnswerIndex ?? 0,
          correctAnswer: q.correctAnswer || "",
          title: q.title || "",
          description: q.description || "",
          inputFormat: q.inputFormat || "",
          outputFormat: q.outputFormat || "",
          constraints: q.constraints || "",
        });
      });
    });

    const inserted = await Question.insertMany(docsToInsert);
    console.log(
      `Successfully inserted ${inserted.length} Question documents into MongoDB.`,
    );
  } catch (err) {
    console.warn("MongoDB seeding notice:", err.message);
  } finally {
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
    }
  }

  console.log("--- QUESTION BANK IMPORT COMPLETED SUCCESSFULLY ---");
}

// Run directly if called as a script
if (process.argv[1] && process.argv[1].endsWith("seedQuestions.js")) {
  seedDatabase();
}
