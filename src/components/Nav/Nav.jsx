import { NAV_LINKS, SITE } from '../../data/site'
import styles from './Nav.module.css'

export default function Nav() {
  return (
    <header className={styles.bar}>
      <a href="#top" className={styles.logo}>
        {SITE.shortName}
        <span className={styles.dot} aria-hidden="true" />
      </a>

      <nav aria-label="Primary">
        <ul className={styles.links}>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}