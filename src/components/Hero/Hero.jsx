import portrait from '../../assets/prachi.png'
import { HERO, HERO_CARDS, HERO_CHIPS, SITE } from '../../data/site'
import useMouseParallax from '../../hooks/useMouseParallax'
import styles from './Hero.module.css'

export default function Hero() {
  const heroRef = useMouseParallax()

  return (
    <section id="top" ref={heroRef} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.glow} aria-hidden="true" />

      {/* Decorative floating project cards */}
      <div className={styles.cards} aria-hidden="true">
        {HERO_CARDS.map(({ id, title, tag, variant, position, depth }) => (
          <div
            key={id}
            className={`${styles.card} ${styles[variant]} ${styles[position]}`}
            style={{ '--d': depth }}
          >
            <span className={styles.cardBar} />
            <div className={styles.cardTitle}>{title}</div>
            <span className={styles.line} />
            <span className={styles.line} />
            <span className={styles.cardTag}>{tag}</span>
          </div>
        ))}
      </div>

      {/* Decorative glass chips */}
      <div aria-hidden="true">
        {HERO_CHIPS.map(({ id, label }) => (
          <div key={id} className={`${styles.chip} ${styles[id]}`}>
            <span className={styles.chipDot} />
            {label}
          </div>
        ))}
      </div>

      <div className={styles.halo} aria-hidden="true" />
      <img
        className={styles.portrait}
        src={portrait}
        alt={SITE.name}
        width="590"
        height="720"
        fetchPriority="high"
      />
      <div className={styles.fade} aria-hidden="true" />

      <div className={styles.bottom}>
        <div className={styles.bottomLeft}>
          <h1 id="hero-title" className={styles.title}>
            {HERO.titleLine}
            <br />
            <em>{HERO.titleAccent}</em>
          </h1>
          <p className={styles.pill}>
            <span className={styles.pillDot} aria-hidden="true" />
            {HERO.status}
          </p>
        </div>
        <p className={styles.intro}>{HERO.intro}</p>
      </div>
    </section>
  )
}