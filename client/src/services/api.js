const API_BASE = import.meta.env.VITE_API_URL || '/api'

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
  }

  return response.json()
}

export const api = {
  startAttempt: () => request('/attempts/start', { method: 'POST' }),
  getAttempt: (attemptId) => request(`/attempts/${attemptId}`),
  saveAnswer: (attemptId, payload) =>
    request(`/attempts/${attemptId}/answer`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  saveQuestionState: (attemptId, payload) =>
    request(`/attempts/${attemptId}/question-state`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  runCode: (attemptId, payload) =>
    request(`/attempts/${attemptId}/run-code`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  submitCoding: (attemptId, payload) =>
    request(`/attempts/${attemptId}/submit-coding`, {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  submitAttempt: (attemptId) =>
    request(`/attempts/${attemptId}/submit`, { method: 'POST' }),
  getResult: (attemptId) => request(`/attempts/${attemptId}/result`),
}
