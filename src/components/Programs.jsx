import styles from '../css/programs.module.css'

const programs = [
  { icon: '🏋️', title: 'Strength & Powerlifting', desc: 'Progressive overload, compound lifts, structured periodization for maximum strength gains.', tag: 'Beginner → Advanced' },
  { icon: '🔥', title: 'HIIT & Fat Burn', desc: 'High-intensity intervals designed for maximum calorie burn in minimal time. 45 min sessions.', tag: 'All Levels' },
  { icon: '🥊', title: 'Combat Fitness', desc: 'Boxing, MMA conditioning, bag work, agility drills — build functional power and endurance.', tag: 'Intermediate' },
  { icon: '🧘', title: 'Yoga & Mobility', desc: 'Hatha and Vinyasa yoga, flexibility training, joint health — for recovery and balance.', tag: 'All Levels' },
  { icon: '⚡', title: 'CrossFit WOD', desc: 'Daily varied functional workouts. Competitive atmosphere, community push, measurable results.', tag: 'Intermediate → Advanced' },
  { icon: '👤', title: 'Personal Training', desc: '1-on-1 tailored coaching. Body composition goals, injury rehab, competition prep — done right.', tag: 'Customised' },
]

function Programs() {
  return (
    <section className={styles.programs} id="programs">
      <div className={styles.secTop}>
        <div>
          <div className={styles.secTag}>Training Programs</div>
          <h2>Choose Your Fight</h2>
        </div>
      </div>
      <div className={styles.progGrid}>
        {programs.map((p, i) => (
          <div className={`${styles.progCard} animate-on-scroll`} key={i}>
            <div className={styles.progIcon}>{p.icon}</div>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <span className={styles.progTag}>{p.tag}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Programs
