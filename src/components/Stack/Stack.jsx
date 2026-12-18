import { STACK } from '../../data/site'
import Eyebrow from '../ui/Eyebrow/Eyebrow'
import Reveal from '../ui/Reveal/Reveal'
import styles from './Stack.module.css'

export default function Stack() {
  return (
    <Reveal as="section" id="stack" className={styles.stack} aria-labelledby="stack-title">
      <Eyebrow>{STACK.eyebrow}</Eyebrow>
      <h2 id="stack-title" className={styles.heading}>
        {STACK.before}
        <em>{STACK.accent}</em>
        {STACK.after}
      </h2>

      <ul className={styles.bubbles}>
        {STACK.items.map(({ label, tone, size }) => (
          <li key={label} className={`${styles.bubble} ${styles[tone]} ${styles[size]}`}>
            {label}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}