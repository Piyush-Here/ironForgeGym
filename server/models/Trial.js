import mongoose from 'mongoose'

const TrialSchema = new mongoose.Schema({
  fullName:        { type: String, required: true },
  phone:           { type: String, required: true },
  email:           { type: String },
  goal:            { type: String },
  experienceLevel: { type: String },
  interestedIn:    { type: String },
  notes:           { type: String },
  createdAt:       { type: Date, default: Date.now }
})

export default mongoose.model('Trial', TrialSchema)
