import styles from '../css/contact.module.css'

function Contact() {
  return (
    <>
      <section className={styles.contact} id="contact">
        <div>
          <div className={styles.secTag}>Location</div>
          <h2>Find Us</h2>
          <div className={styles.cLine}><span className={styles.cArrow}>→</span>Plot 12, Satya Nagar, Bhubaneswar 751007</div>
          <div className={styles.cLine}><span className={styles.cArrow}>→</span>+91 98765 43210 (WhatsApp)</div>
          <div className={styles.cLine}><span className={styles.cArrow}>→</span>ironforge.bbsr@gmail.com</div>
          <div className={styles.cLine}><span className={styles.cArrow}>→</span>Mon–Sun: 5:00 AM – 11:00 PM</div>
        </div>
        <div className={styles.mapBox}>Google Map Embed Here</div>
      </section>
      <footer className={styles.footer}>© 2025 IRON FORGE GYM · BHUBANESWAR · ALL RIGHTS RESERVED</footer>
    </>
  )
}

export default Contact
