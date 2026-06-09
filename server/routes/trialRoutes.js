import express from 'express'
import Trial from '../models/Trial.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const trial = new Trial(req.body)
    await trial.save()
    res.status(201).json({ message: 'Trial booked' })
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

export default router
