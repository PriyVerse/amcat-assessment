import express from 'express'
import {
  startAttempt,
  getAttempt,
  saveAnswer,
  saveQuestionState,
  submitAttempt,
  getResult,
  runCode,
  submitCoding,
} from '../controllers/attemptController.js'

const router = express.Router()

router.post('/attempts/start', startAttempt)
router.get('/attempts/:attemptId', getAttempt)
router.post('/attempts/:attemptId/answer', saveAnswer)
router.post('/attempts/:attemptId/question-state', saveQuestionState)
router.post('/attempts/:attemptId/run-code', runCode)
router.post('/attempts/:attemptId/submit-coding', submitCoding)
router.post('/attempts/:attemptId/submit', submitAttempt)
router.get('/attempts/:attemptId/result', getResult)

export default router
