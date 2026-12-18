import useInView from '../../../hooks/useInView'
import styles from './Reveal.module.css'

/**
 * Wrapper that fades + un-blurs its content when it scrolls into view.
 * `as` lets you choose the HTML tag (section, div, ...), so we keep semantic HTML.
 */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, inView] = useInView()

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${inView ? styles.visible : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}