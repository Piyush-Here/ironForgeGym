import styles from '../css/ticker.module.css'

const items = [
  'Strength Training', '·', 'Cardio Zone', '·', 'CrossFit', '·',
  'Yoga Studio', '·', 'Personal Training', '·', 'Open 5AM – 11PM',
  'Strength Training', '·', 'Cardio Zone', '·', 'CrossFit', '·',
  'Yoga Studio', '·', 'Personal Training', '·', 'Open 5AM – 11PM',
]

function Ticker() {
  return (
    <div className={styles.ticker}>
      <div className={styles.tickerTrack}>
        {items.map((item, i) => <span key={i}>{item}</span>)}
      </div>
    </div>
  )
}

export default Ticker
