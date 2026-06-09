import styles from '../css/membership.module.css'

const plans = [
  {
    label: 'Basic', price: '₹999', unit: '/mo', hot: false,
    desc: 'Everything you need to get started.',
    features: ['Full Gym Access', 'Locker Room', 'Group Classes (2/week)', 'Open 5AM–11PM'],
    cta: 'Choose Basic',
  },
  {
    label: 'Pro — Most Popular', price: '₹1,799', unit: '/mo', hot: true,
    desc: 'Maximum access, serious results.',
    features: ['Full Gym Access', 'Unlimited Group Classes', '2 PT Sessions/month', 'Diet Consultation', 'Guest Pass (1/mo)', 'Priority Booking'],
    cta: 'Choose Pro →',
  },
  {
    label: 'Elite', price: '₹3,499', unit: '/mo', hot: false,
    desc: 'All-in coaching for peak performance.',
    features: ['Everything in Pro', '8 PT Sessions/month', 'Monthly Body Assessment', 'Custom Meal Plan', 'Supplement Guidance'],
    cta: 'Choose Elite',
  },
]

function Membership() {
  function scrollToBooking() {
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <section className={styles.membership} id="membership">
      <div className={styles.secTag}>Pricing</div>
      <h2>Membership Plans</h2>
      <div className={styles.memGrid}>
        {plans.map((plan, i) => (
          <div className={`${styles.memCard} ${plan.hot ? styles.hot : ''} animate-on-scroll`} key={i}>
            <div className={styles.memLabel}>{plan.label}</div>
            <div className={styles.memPrice}>{plan.price}<small>{plan.unit}</small></div>
            <div className={styles.memDesc}>{plan.desc}</div>
            <ul className={styles.memList}>
              {plan.features.map((f, j) => <li key={j}>{f}</li>)}
            </ul>
            <button className={styles.memBtn} onClick={scrollToBooking}>{plan.cta}</button>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Membership
