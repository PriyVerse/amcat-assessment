import mongoose from 'mongoose'

export function health(_req, res) {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting']
  const readyState = mongoose.connection.readyState

  res.json({
    ok: true,
    service: 'assessment-api',
    db: states[readyState] || 'unknown',
  })
}
