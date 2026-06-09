import styles from '../css/trainers.module.css'

const trainers = [
  { name: 'Rajesh Nayak', role: 'Head Strength Coach', cert: 'NSCA-CSCS · 10 yrs' },
  { name: 'Preeti Singh',  role: 'Yoga & Mobility',     cert: 'RYT-500 · 8 yrs' },
  { name: 'Kiran Behera',  role: 'CrossFit & HIIT',     cert: 'CF-L2 · 6 yrs' },
  { name: 'Suresh Das',    role: 'Combat Fitness',       cert: 'Boxing Coach · 12 yrs' },
]

function Trainers() {
  return (
    <section className={styles.trainers} id="trainers">
      <div className={styles.trainersInner}>
        <div className={styles.secTag}>The Coaches</div>
        <h2>Train With the Best</h2>
        <div className={styles.trainerGrid}>
          {trainers.map((t, i) => (
            <div className={`${styles.trainerCard} animate-on-scroll`} key={i}>
              <div className={styles.tImg}>Trainer Photo</div>
              <div className={styles.tInfo}>
                <h4>{t.name}</h4>
                <div className={styles.role}>{t.role}</div>
                <div className={styles.cert}>{t.cert}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Trainers
