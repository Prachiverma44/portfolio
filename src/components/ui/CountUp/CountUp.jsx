import useCountUp from '../../../hooks/useCountUp'
import useInView from '../../../hooks/useInView'

/** <CountUp to={8.45} decimals={2} /> counts up when it scrolls into view. */
export default function CountUp({ to, decimals = 0, suffix = '' }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const value = useCountUp(to, { start: inView })

  return (
    <span ref={ref}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  )
}