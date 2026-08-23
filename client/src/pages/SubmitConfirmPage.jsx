import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AssessmentHeader from '../components/AssessmentHeader.jsx'
import { api } from '../services/api.js'

export default function SubmitConfirmPage() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({ answered: 0, unanswered: 0, marked: 0, total: 0 })
  const [submitting, setSubmitting] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadStats() {
      try {
        const attemptId = sessionStorage.getItem('attemptId')
        if (!attemptId) {
          navigate('/')
          return
        }
        const res = await api.getAttempt(attemptId)
        if (res.status === 'submitted') {
          navigate('/complete')
          return
        }

        const answers = res.answers || {}
        const states = res.questionStates || {}
        let totalCount = 0
        let answeredCount = 0
        let markedCount = 0

        res.assessment.sections.forEach((sec) => {
          sec.questions.forEach((q) => {
            totalCount += 1
            const ans = answers[q.id]
            if (ans !== undefined && ans !== null && ans !== '') {
              answeredCount += 1
            }
            if (states[q.id]?.markedForReview) {
              markedCount += 1
            }
          })
        })

        setStats({
          answered: answeredCount,
          unanswered: totalCount - answeredCount,
          marked: markedCount,
          total: totalCount,
        })
      } catch (err) {
        console.error('Failed to load stats:', err)
      } finally {
        setLoading(false)
      }
    }
    loadStats()
  }, [navigate])

  const handleSubmit = async () => {
    try {
      setSubmitting(true)
      const attemptId = sessionStorage.getItem('attemptId')
      if (attemptId) {
        await api.submitAttempt(attemptId)
      }
      navigate('/complete')
    } catch (err) {
      console.error('Failed to submit attempt:', err)
      alert('Error submitting assessment. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-page">
      <AssessmentHeader time="00 : 00" utilities={['fullscreen', 'help']} />
      <div className="flex flex-1 items-center justify-center bg-black/25 px-4">
        <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
          <h1 className="mb-3 text-xl font-bold text-ink">Submit Assessment?</h1>
          <p className="mb-6 text-sm leading-6 text-[#555]">
            Are you sure you want to finalize and submit your assessment answers? You will not be able to modify your answers once submitted.
          </p>

          {loading ? (
            <div className="py-4 text-center text-sm text-gray-500">Calculating attempt summary...</div>
          ) : (
            <div className="mb-6 rounded-lg bg-gray-50 p-4 text-sm">
              <div className="flex justify-between py-1.5 border-b border-gray-200">
                <span className="text-gray-600">Total Questions:</span>
                <span className="font-semibold text-gray-900">{stats.total}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gray-200">
                <span className="text-emerald-700 font-medium">Answered Questions:</span>
                <span className="font-semibold text-emerald-700">{stats.answered}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-gray-200">
                <span className="text-gray-600">Unanswered Questions:</span>
                <span className="font-semibold text-gray-900">{stats.unanswered}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-purple-700 font-medium">Marked for Review:</span>
                <span className="font-semibold text-purple-700">{stats.marked}</span>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              disabled={submitting}
              onClick={() => navigate('/assessment')}
              className="rounded-md border border-hairline px-4 py-2 text-sm text-ink hover:bg-gray-50"
            >
              Resume Test
            </button>
            <button
              type="button"
              disabled={submitting || loading}
              onClick={handleSubmit}
              className="rounded-md bg-submit px-5 py-2 text-sm font-bold text-white uppercase hover:bg-submit-hover disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Confirm Submit'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
