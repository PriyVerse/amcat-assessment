export default function NavButtons({
  onPrev,
  hasPrev = true,
  onNext,
  hasNext = true,
  onMarkForReview,
  isMarked = false,
  onClearResponse,
  hasResponse = false,
  onSubmit,
  isLastQuestion = false,
}) {
  return (
    <div className="flex items-center justify-between border-t border-hairline bg-white px-6 py-3">
      <div className="flex items-center gap-2">
        {onMarkForReview ? (
          <button
            type="button"
            onClick={onMarkForReview}
            className={`rounded-md border px-3.5 py-1.5 text-xs font-semibold tracking-wide transition-colors ${
              isMarked
                ? 'border-purple-600 bg-purple-50 text-purple-700'
                : 'border-hairline bg-white text-ink hover:bg-gray-50'
            }`}
          >
            {isMarked ? '✓ Marked for Review' : 'Mark for Review'}
          </button>
        ) : null}

        {onClearResponse ? (
          <button
            type="button"
            onClick={onClearResponse}
            disabled={!hasResponse}
            className="rounded-md border border-hairline bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-50 disabled:opacity-40"
          >
            Clear Response
          </button>
        ) : null}
      </div>

      <div className="flex items-center gap-3">
        {hasPrev && onPrev ? (
          <button
            type="button"
            onClick={onPrev}
            className="rounded-md border border-hairline px-4 py-2 text-xs font-semibold text-ink hover:bg-gray-50"
          >
            Previous
          </button>
        ) : null}

        {hasNext && onNext ? (
          <button
            type="button"
            onClick={onNext}
            className="rounded-md border border-hairline px-4 py-2 text-xs font-semibold text-ink hover:bg-gray-50"
          >
            Next
          </button>
        ) : null}

        {onSubmit ? (
          <button
            type="button"
            onClick={onSubmit}
            className="rounded-md bg-submit px-5 py-2 text-xs font-bold tracking-wide text-white uppercase hover:bg-submit-hover"
          >
            {isLastQuestion ? 'FINISH ASSESSMENT' : 'SUBMIT ANSWER'}
          </button>
        ) : null}
      </div>
    </div>
  )
}
