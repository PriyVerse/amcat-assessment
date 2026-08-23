import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import { connectDb } from './config/db.js'
import healthRouter from './routes/health.js'
import attemptRouter from './routes/attemptRoutes.js'
import { notFound } from './middleware/notFound.js'

const app = express()
const port = process.env.PORT || 5000

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  }),
)
app.use(express.json())
app.use('/api', healthRouter)
app.use('/api', attemptRouter)
app.use(notFound)

const uri = process.env.MONGODB_URI

try {
  await connectDb(uri)
  globalThis.__mongooseReady = mongoose.connection.readyState === 1
} catch (error) {
  console.warn('MongoDB connection failed:', error.message)
  globalThis.__mongooseReady = false
}

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`)
})
