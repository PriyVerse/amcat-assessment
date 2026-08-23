export default function CodingProblem({ question, selectedLanguage = 'python' }) {
  if (!question) return null

  const displayLang =
    selectedLanguage === 'python'
      ? 'Python 3.7'
      : selectedLanguage === 'java'
        ? 'Java 11'
        : selectedLanguage === 'cpp'
          ? 'C++ 17'
          : 'JavaScript (Node.js)'

  return (
    <article className="h-full min-h-0 flex-1 overflow-y-auto bg-white px-8 py-6 text-[14px] leading-7 text-ink">
      <h1 className="mb-3 text-lg font-bold text-ink">Question</h1>

      {/* Top Notice Box matching coding-screen.png */}
      <div className="mb-6 rounded-md bg-[#f8f9fa] p-4 text-[13px] leading-6 text-[#555] border border-[#eaebed]">
        The current selected programming language is <span className="font-semibold text-gray-900">{displayLang}</span>. We emphasize the submission of a fully working code over partially correct but efficient code. Once submitted, you cannot review this problem again. You can use print to debug your code. The print may not work in case of syntax/runtime error.
      </div>

      {/* Problem Title & Description */}
      {question.title ? <h2 className="mb-3 text-base font-bold text-gray-900">{question.title}</h2> : null}
      <div className="mb-6 whitespace-pre-line text-ink">{question.description}</div>

      {/* Input Format */}
      {question.inputFormat ? (
        <div className="mb-6">
          <h3 className="mb-1 font-bold text-ink">Input</h3>
          <p className="whitespace-pre-line text-[#444]">{question.inputFormat}</p>
        </div>
      ) : null}

      {/* Output Format */}
      {question.outputFormat ? (
        <div className="mb-6">
          <h3 className="mb-1 font-bold text-ink">Output</h3>
          <p className="whitespace-pre-line text-[#444]">{question.outputFormat}</p>
        </div>
      ) : null}

      {/* Constraints */}
      {question.constraints ? (
        <div className="mb-6">
          <h3 className="mb-1 font-bold text-ink">Constraints</h3>
          <p className="font-mono text-[13px] text-[#444] whitespace-pre-line">{question.constraints}</p>
        </div>
      ) : null}

      {/* Examples */}
      {question.examples && question.examples.length > 0 ? (
        <div className="mb-6">
          <h3 className="mb-3 font-bold text-ink">Examples</h3>
          <div className="space-y-4">
            {question.examples.map((ex, idx) => (
              <div key={idx} className="rounded-lg border border-hairline bg-[#fafafa] p-4">
                <div className="mb-2">
                  <span className="text-xs font-bold uppercase text-gray-500">Sample Input {idx + 1}:</span>
                  <pre className="mt-1 rounded bg-[#f1f3f5] p-2.5 font-mono text-xs text-gray-800">{ex.input}</pre>
                </div>
                <div className="mb-2">
                  <span className="text-xs font-bold uppercase text-gray-500">Sample Output {idx + 1}:</span>
                  <pre className="mt-1 rounded bg-[#f1f3f5] p-2.5 font-mono text-xs text-gray-800">{ex.output}</pre>
                </div>
                {ex.explanation ? (
                  <div className="text-xs text-gray-600">
                    <span className="font-semibold text-gray-700">Explanation: </span>
                    {ex.explanation}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </article>
  )
}
