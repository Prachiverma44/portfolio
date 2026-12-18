import { Fragment } from 'react'
import { WHY, WHY_STATS } from '../../data/site'
import CountUp from '../ui/CountUp/CountUp'
import Eyebrow from '../ui/Eyebrow/Eyebrow'
import Reveal from '../ui/Reveal/Reveal'
import styles from './Why.module.css'

export default function Why() {
  const [leftStat, rightStat, bottomStat] = WHY_STATS
  const stats = { left: leftStat, right: rightStat, bottom: bottomStat }

  const renderStat = ({ id, value, decimals, suffix, label, position }) => (
    <div key={id} className={`${styles.stat} ${styles[position]}`}>
      <strong className={styles.statValue}>
        <CountUp to={value} decimals={decimals} suffix={suffix} />
      </strong>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )

  return (
    <Reveal as="section" className={styles.why} aria-labelledby="why-title">
      {renderStat(stats.left)}

      <div className={styles.arch}>
        <Eyebrow>{WHY.eyebrow}</Eyebrow>
        <h2 id="why-title" className={styles.headline}>
          {WHY.headline.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h2>
        <p className={styles.body}>{WHY.body}</p>
        <span className={styles.signature}>{WHY.signature}</span>
      </div>

      {renderStat(stats.right)}
      {renderStat(stats.bottom)}
    </Reveal>
  )
}