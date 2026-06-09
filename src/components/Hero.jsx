import styles from '../css/hero.module.css'

function Hero() {
  function scrollTo(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <section className={styles.hero}>
      <div className={styles.heroNoise}></div>
      <div className={styles.heroInner}>
        <div>
          <div className={styles.heroTag}>→ Bhubaneswar's Elite Training Facility</div>
          <h1>
            <span className={styles.stroke}>BUILD</span><br />
            <span className={styles.accent}>STRONGER</span><br />
            EVERYDAY
          </h1>
          <p>Real equipment. Expert coaches. Zero excuses. Join 1200+ members who chose results over comfort.</p>
          <div className={styles.heroCtas}>
            <button className={styles.ctaGreen} onClick={() => scrollTo('membership')}>Join Now</button>
            <button className={styles.ctaOutline} onClick={() => scrollTo('booking')}>Book Free Trial</button>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.hStat}><strong>1200+</strong><span>Active Members</span></div>
            <div className={styles.hStat}><strong>12</strong><span>Expert Trainers</span></div>
            <div className={styles.hStat}><strong>5000</strong><span>Sq Ft Space</span></div>
          </div>
        </div>
        <div className={styles.heroImg}>Hero Gym Image Here</div>
      </div>
    </section>
  )
}

export default Hero
