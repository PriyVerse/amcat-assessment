import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/Logo.jsx";
import { api } from "../services/api.js";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export default function CompletionPage() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResult() {
      try {
        const attemptId = sessionStorage.getItem("attemptId");
        if (attemptId) {
          const res = await api.getResult(attemptId);
          setResult(res);
        }
      } catch (err) {
        console.error("Failed to fetch results:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchResult();
  }, []);

  const handleStartNew = () => {
    sessionStorage.removeItem("attemptId");
    navigate("/");
  };

  const handleDownloadResult = () => {
    if (!result) return;
    const pdf = new jsPDF();
    pdf.setFontSize(18);
    pdf.text(result.assessmentTitle || "Assessment Result", 14, 18);
    pdf.setFontSize(10);
    pdf.text(`Attempt ID: ${result.attemptId}`, 14, 26);
    pdf.text(
      `Submitted: ${result.submittedAt ? new Date(result.submittedAt).toLocaleString() : "-"}`,
      14,
      32,
    );
    pdf.setFontSize(13);
    pdf.text(
      `Score: ${result.totalScore ?? result.correctAnswers} / ${result.totalQuestions}`,
      14,
      44,
    );
    pdf.text(`Percentage: ${result.percentage ?? result.score}%`, 14, 51);
    autoTable(pdf, {
      startY: 60,
      head: [["Total", "Attempted", "Correct", "Incorrect", "Unanswered"]],
      body: [
        [
          result.totalQuestions,
          result.attemptedQuestions,
          result.correctAnswers,
          result.incorrectAnswers,
          result.unansweredQuestions,
        ],
      ],
    });
    autoTable(pdf, {
      startY: 85,
      head: [["Section", "Score", "Percentage", "Attempted"]],
      body: (result.sectionScores || []).map((section) => [
        section.name,
        `${section.correctAnswers} / ${section.totalQuestions}`,
        `${section.score}%`,
        section.attemptedQuestions,
      ]),
    });
    pdf.save(`assessment-result-${result.attemptId}.pdf`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-page">
      <header className="flex h-14 items-center border-b border-hairline bg-white px-6">
        <Logo size={40} />
      </header>
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-8">
        <div className="w-full rounded-xl bg-white px-8 py-8 text-center shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            ✓
          </div>
          <h1 className="mb-2 text-2xl font-bold text-ink">
            Assessment Submitted
          </h1>
          <p className="mb-6 text-sm text-[#666]">
            Your responses have been recorded and scored in MongoDB.
          </p>

          {loading ? (
            <div className="py-6 text-center text-sm text-gray-500">
              Loading results...
            </div>
          ) : result ? (
            <div className="mb-8 text-left">
              {/* Score Header Pill */}
              <div className="mb-6 flex items-center justify-between rounded-lg bg-emerald-50 p-4 border border-emerald-200">
                <div>
                  <div className="text-xs font-bold uppercase text-emerald-800 tracking-wider">
                    Overall Score
                  </div>
                  <div className="text-3xl font-extrabold text-emerald-900">
                    {result.percentage ?? result.score}%
                  </div>
                </div>
                <div className="text-right text-xs text-emerald-800 space-y-1">
                  <div>
                    Attempted:{" "}
                    <strong>
                      {result.attemptedQuestions} / {result.totalQuestions}
                    </strong>
                  </div>
                  <div>
                    Correct: <strong>{result.correctAnswers}</strong> |
                    Incorrect: <strong>{result.incorrectAnswers}</strong>
                  </div>
                  <div>
                    Unanswered: <strong>{result.unansweredQuestions}</strong>
                  </div>
                </div>
              </div>

              {/* Section Scores Table */}
              <h2 className="mb-3 text-sm font-bold text-ink uppercase tracking-wide">
                Section Breakdown
              </h2>
              <div className="overflow-hidden rounded-lg border border-hairline">
                <table className="w-full text-left text-xs text-ink">
                  <thead className="bg-gray-50 text-gray-700 font-semibold border-b border-hairline">
                    <tr>
                      <th className="px-4 py-2.5">Section</th>
                      <th className="px-4 py-2.5 text-center">Total</th>
                      <th className="px-4 py-2.5 text-center">Attempted</th>
                      <th className="px-4 py-2.5 text-center">Correct</th>
                      <th className="px-4 py-2.5 text-right">Score</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {result.sectionScores?.map((sec, i) => (
                      <tr key={i} className="hover:bg-gray-50/50">
                        <td className="px-4 py-3 font-medium text-gray-900">
                          {sec.name}
                        </td>
                        <td className="px-4 py-3 text-center text-gray-600">
                          {sec.totalQuestions}
                        </td>
                        <td className="px-4 py-3 text-center text-gray-600">
                          {sec.attemptedQuestions}
                        </td>
                        <td className="px-4 py-3 text-center font-medium text-emerald-600">
                          {sec.correctAnswers}
                        </td>
                        <td className="px-4 py-3 text-right font-bold text-gray-900">
                          {sec.score}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {result && (
            <button
              type="button"
              onClick={handleDownloadResult}
              className="mr-3 rounded-md border border-[#005a9c] px-6 py-2.5 text-sm font-bold text-[#005a9c] uppercase hover:bg-blue-50"
            >
              Download Result
            </button>
          )}

          <button
            type="button"
            onClick={handleStartNew}
            className="rounded-md bg-login-btn px-6 py-2.5 text-sm font-bold text-white uppercase hover:opacity-90"
          >
            Start New Assessment
          </button>
        </div>
      </main>
    </div>
  );
}
