import mongoose from 'mongoose'

const assessmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    status: { type: String, enum: ['draft', 'active', 'completed'], default: 'draft' },
    durationSeconds: { type: Number, default: 0 },
    sections: [
      {
        name: { type: String, required: true },
        type: { type: String, enum: ['mcq', 'verbal', 'aptitude', 'coding'], required: true },
        questionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
      },
    ],
  },
  { timestamps: true },
)

export default mongoose.model('Assessment', assessmentSchema)
