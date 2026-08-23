export default function QuestionPalette({
  questions = [],
  currentIndex = 0,
  answers = {},
  questionStates = {},
  onSelectQuestion,
}) {
  return (
    <aside className="flex w-16 shrink-0 flex-col items-center border-l border-hairline bg-white py-3">
      <button type="button" className="mb-2 text-xs text-[#888]" aria-label="Previous questions">
        ▲
      </button>
      <div className="flex flex-1 flex-col items-center gap-2 overflow-y-auto px-1">
        {questions.map((q, idx) => {
          const isCurrent = currentIndex === idx
          const ans = answers[q.id]
          const isAnswered = ans !== undefined && ans !== null && ans !== ''
          const qState = questionStates[q.id] || {}
          const isMarked = qState.markedForReview

          let bg = '#e5e7eb'
          let color = '#374151'
          let border = 'none'

          if (isAnswered && isMarked) {
            bg = '#8b5cf6' // Purple
            color = '#ffffff'
            border = '2px solid #5aa12e'
          } else if (isMarked) {
            bg = '#8b5cf6' // Purple
            color = '#ffffff'
          } else if (isAnswered) {
            bg = '#5aa12e' // SHL Green
            color = '#ffffff'
          } else if (qState.visited) {
            bg = '#f3f4f6'
            color = '#1f2937'
            border = '1px solid #9ca3af'
          }

          if (isCurrent) {
            border = '2px solid #1e3a8a' // Highlight current question
          }

          return (
            <button
              key={q.id || idx}
              type="button"
              onClick={() => onSelectQuestion && onSelectQuestion(idx)}
              className="relative flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all"
              style={{ background: bg, color, border }}
            >
              {idx + 1}
            </button>
          )
        })}
      </div>
      <button type="button" className="mt-2 text-xs text-[#888]" aria-label="Next questions">
        ▼
      </button>
    </aside>
  )
}
