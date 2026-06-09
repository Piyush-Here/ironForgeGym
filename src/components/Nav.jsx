import styles from '../css/nav.module.css'

function Nav() {
  function handleTrial() {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <nav className={styles.nav}>
      <div className={styles.navInner}>
        <div className={styles.logo}>IRON <span className={styles.g}>FORGE</span></div>
        <ul className={styles.navLinks}>
          <li><a href="#programs">Programs</a></li>
          <li><a href="#trainers">Trainers</a></li>
          <li><a href="#membership">Membership</a></li>
          <li><a href="#booking">Join Now</a></li>
        </ul>
        <button className={styles.navBtn} onClick={handleTrial}>Free Trial</button>
      </div>
    </nav>
  )
}

export default Nav
