import { CONTACT, SITE } from '../../data/site'
import Reveal from '../ui/Reveal/Reveal'
import styles from './Contact.module.css'

const YEAR = new Date().getFullYear()

export default function Contact() {
  return (
    <Reveal as="section" id="contact" className={styles.contact} aria-labelledby="contact-title">
      <h2 id="contact-title" className={styles.heading}>
        {CONTACT.before}
        <br />
        {CONTACT.lineTwoBefore}
        <em>{CONTACT.accent}</em>
      </h2>

      <a className={styles.button} href={`mailto:${CONTACT.email}`}>
        {CONTACT.cta}
      </a>

      <ul className={styles.links}>
        {CONTACT.links.map(({ label, href }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          </li>
        ))}
      </ul>

      <p className={styles.footer}>
        © {YEAR} {SITE.name}. Built with React.
      </p>
    </Reveal>
  )
}