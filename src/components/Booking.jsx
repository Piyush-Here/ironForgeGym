import { useState } from 'react'
import axios from 'axios'
import styles from '../css/booking.module.css'

function Booking() {
  const [form, setForm] = useState({
    fullName: '', phone: '', email: '',
    goal: 'Build Muscle', experienceLevel: 'Complete Beginner',
    interestedIn: 'General Gym Access', notes: ''
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit() {
    try {
      await axios.post('/api/trials', form)
      setSubmitted(true)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <section className={styles.booking} id="booking">
      <div className={styles.bookingInner}>
        <h2>Start Your Free Trial</h2>
        <p>3 days free. No credit card. Walk in ready to sweat.</p>
        <div className={styles.bkGrid}>
          <div className={styles.fg}><label>Full Name *</label><input name="fullName" type="text" placeholder="Your name" onChange={handleChange} /></div>
          <div className={styles.fg}><label>Phone *</label><input name="phone" type="tel" placeholder="+91 XXXXX XXXXX" onChange={handleChange} /></div>
          <div className={styles.fg}><label>Email</label><input name="email" type="email" placeholder="your@email.com" onChange={handleChange} /></div>
          <div className={styles.fg}>
            <label>Goal</label>
            <select name="goal" onChange={handleChange}>
              <option>Build Muscle</option><option>Lose Weight</option><option>Improve Fitness</option>
              <option>Competition Prep</option><option>Stress Relief</option>
            </select>
          </div>
          <div className={styles.fg}>
            <label>Experience Level</label>
            <select name="experienceLevel" onChange={handleChange}>
              <option>Complete Beginner</option><option>Some Experience</option>
              <option>Intermediate</option><option>Advanced</option>
            </select>
          </div>
          <div className={styles.fg}>
            <label>Interested In</label>
            <select name="interestedIn" onChange={handleChange}>
              <option>General Gym Access</option><option>Personal Training</option>
              <option>Group Classes</option><option>CrossFit</option><option>Yoga</option>
            </select>
          </div>
          <div className={`${styles.fg} ${styles.full}`}>
            <label>Anything Specific?</label>
            <textarea name="notes" placeholder="Injuries, health conditions, specific goals..." onChange={handleChange}></textarea>
          </div>
          <button className={styles.bkSubmit} onClick={handleSubmit}>Claim Free Trial →</button>
          {submitted && (
            <div className={styles.bkSuccess}>✓ TRIAL BOOKED. Show this screen at reception. Someone will call you to confirm.</div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Booking
