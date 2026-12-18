import useInView from '../../hooks/useInView'
import useTilt from '../../hooks/useTilt'
import styles from './Mocks.module.css'

/** Fake "app window" that tilts in 3D when you hover it. */
function MockWindow({ children }) {
  const ref = useTilt(8)

  return (
    <div ref={ref} className={styles.window} aria-hidden="true">
      <div className={styles.dots}>
        <span />
        <span />
        <span />
      </div>
      {children}
    </div>
  )
}

export function ChatMock({ messages }) {
  return (
    <MockWindow>
      <div className={styles.chat}>
        {messages.map(({ role, text }) => (
          <div key={text} className={`${styles.message} ${styles[role]}`}>
            {text}
          </div>
        ))}
      </div>
    </MockWindow>
  )
}

export function BarsMock({ values }) {
  const [ref, inView] = useInView({ threshold: 0.3 })

  return (
    <MockWindow>
      <div ref={ref} className={styles.bars}>
        {values.map((value, i) => (
          <span
            key={i}
            className={styles.bar}
            style={{ height: inView ? `${value}%` : '0%', transitionDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    </MockWindow>
  )
}