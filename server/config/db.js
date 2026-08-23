import mongoose from 'mongoose'

export async function connectDb(uri) {
  if (!uri) {
    console.warn('MONGODB_URI is not set. API will start without a database connection.')
    return null
  }

  mongoose.set('strictQuery', true)
  await mongoose.connect(uri)
  console.log('MongoDB connected')
  return mongoose.connection
}
