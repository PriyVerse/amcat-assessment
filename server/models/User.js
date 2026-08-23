import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    passwordHash: { type: String, required: true },
    language: { type: String, default: 'en-US' },
  },
  { timestamps: true },
)

export default mongoose.model('User', userSchema)
