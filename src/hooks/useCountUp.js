import { useEffect, useState } from 'react'

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Animates a number from 0 to `target` once `start` becomes true.
 * Uses requestAnimationFrame (smooth, pauses in background tabs).
 * With "reduced motion" on, it skips the animation and shows the final value.
 */
export default function useCountUp(target, { start = false, duration = 1400 } = {}) {
  const [value, setValue] = useState(0)
  const reduceMotion = prefersReducedMotion()

  useEffect(() => {
    if (!start || reduceMotion) return

    let frame
    const startTime = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      setValue(target * easeOutCubic(progress))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, target, duration, reduceMotion])

  return reduceMotion && start ? target : value
}