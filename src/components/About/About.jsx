import portrait from '../../assets/prachi.png'
import { ABOUT, SITE } from '../../data/site'
import Eyebrow from '../ui/Eyebrow/Eyebrow'
import Reveal from '../ui/Reveal/Reveal'
import styles from './About.module.css'

export default function About() {
  return (
    <Reveal as="section" id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.layout}>
        <div className={styles.frame}>
          <img src={portrait} alt={`Portrait of ${SITE.name}`} width="590" height="720" loading="lazy" />
        </div>

        <div>
          <Eyebrow>{ABOUT.eyebrow}</Eyebrow>
          <h2 id="about-title" className={styles.headline}>
            {ABOUT.before}
            <em>{ABOUT.highlight}</em>
            {ABOUT.after}
          </h2>
          <p className={styles.body}>{ABOUT.body}</p>
          <ul className={styles.timeline}>
            {ABOUT.timeline.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  )
}