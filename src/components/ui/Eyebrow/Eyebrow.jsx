import styles from './Eyebrow.module.css'

/** Small mono label above a heading. Colour/gap can be themed via CSS variables. */
export default function Eyebrow({ children }) {
  return <p className={styles.eyebrow}>{children}</p>
}