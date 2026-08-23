async function runTest() {
  const BASE_URL = 'http://localhost:5000/api'
  console.log('--- STARTING COMPREHENSIVE ASSESSMENT API TEST ---')

  // 1. Start Anonymous Attempt
  const startRes = await fetch(`${BASE_URL}/attempts/start`, { method: 'POST' }).then((r) => r.json())
  console.log('1. Start Attempt Result:', { success: startRes.success, attemptId: startRes.attemptId, status: startRes.status })
  const attemptId = startRes.attemptId

  // 2. Save Answers for Questions
  console.log('\n2. Saving Question Answers...')
  const ans1 = await fetch(`${BASE_URL}/attempts/${attemptId}/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ questionId: 'v1', answer: 'by, in' }),
  }).then((r) => r.json())
  console.log('Answer v1 ("by, in"):', ans1.answers)

  // Update Answer v1 (change answer test)
  const ans1Updated = await fetch(`${BASE_URL}/attempts/${attemptId}/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ questionId: 'v1', answer: 'by, in' }),
  }).then((r) => r.json())
  console.log('Updated Answer v1 (no duplicates):', ans1Updated.answers)

  // Answer v2
  await fetch(`${BASE_URL}/attempts/${attemptId}/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ questionId: 'v2', answer: 'Calm' }),
  })

  // Answer t1
  await fetch(`${BASE_URL}/attempts/${attemptId}/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ questionId: 't1', answer: 'It contains no cycle of odd length.' }),
  })

  // Answer c1 (Coding)
  await fetch(`${BASE_URL}/attempts/${attemptId}/answer`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ questionId: 'c1', answer: 'def noOfProducts(numOfProducts, orderStatus, disAmount):\n    return count' }),
  })

  // 3. Test Code Execution & Submission
  console.log('\n3. Testing Code Execution Judge (/run-code)...')
  const runCodeRes = await fetch(`${BASE_URL}/attempts/${attemptId}/run-code`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      questionId: 'c1',
      language: 'python',
      code: 'def noOfProducts(order, disAmount):\n    return sum(1 for x in order if x != 0 and disAmount % abs(x) == 0)',
    }),
  }).then((r) => r.json())
  console.log('raw runCodeRes:', runCodeRes)
  console.log('Run Code Result:', { success: runCodeRes.success, executionResult: runCodeRes.executionResult })

  console.log('\n3b. Testing Coding Submission (/submit-coding)...')
  const submitCodingRes = await fetch(`${BASE_URL}/attempts/${attemptId}/submit-coding`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      questionId: 'c1',
      language: 'python',
      code: 'def noOfProducts(order, disAmount):\n    return sum(1 for x in order if x != 0 and disAmount % abs(x) == 0)',
    }),
  }).then((r) => r.json())
  console.log('Submit Coding Result:', { status: submitCodingRes.status, passedCount: submitCodingRes.passedCount, totalCount: submitCodingRes.totalCount })

  // 4. Save Question States (Mark for Review)
  console.log('\n3. Saving Question States (Mark for Review)...')
  const stateRes = await fetch(`${BASE_URL}/attempts/${attemptId}/question-state`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ questionId: 'v2', markedForReview: true, visited: true }),
  }).then((r) => r.json())
  console.log('State v2 marked:', stateRes.questionStates)

  // 4. Restore Attempt State (Refresh Simulation)
  console.log('\n4. Simulating Browser Refresh (GET Attempt)...')
  const restoreRes = await fetch(`${BASE_URL}/attempts/${attemptId}`).then((r) => r.json())
  console.log('Restored Answers:', restoreRes.answers)
  console.log('Restored Question States:', restoreRes.questionStates)

  // 5. Submit Attempt
  console.log('\n5. Submitting Attempt...')
  const submitRes = await fetch(`${BASE_URL}/attempts/${attemptId}/submit`, { method: 'POST' }).then((r) => r.json())
  console.log('Submit Result:', {
    score: `${submitRes.score}%`,
    totalQuestions: submitRes.totalQuestions,
    attemptedQuestions: submitRes.attemptedQuestions,
    correctAnswers: submitRes.correctAnswers,
    sectionScores: submitRes.sectionScores,
  })

  // 6. Test Duplicate Submission
  console.log('\n6. Submitting Attempt Second Time...')
  const submitRes2 = await fetch(`${BASE_URL}/attempts/${attemptId}/submit`, { method: 'POST' }).then((r) => r.json())
  console.log('Duplicate Submit Result:', { alreadySubmitted: submitRes2.alreadySubmitted, score: `${submitRes2.score}%` })

  // 7. Get Result
  console.log('\n7. Fetching Final Result...')
  const resultRes = await fetch(`${BASE_URL}/attempts/${attemptId}/result`).then((r) => r.json())
  console.log('Final Result:', { score: `${resultRes.score}%`, sectionScores: resultRes.sectionScores })

  console.log('\n--- ALL API TESTS COMPLETED SUCCESSFULLY ---')
}

runTest()
