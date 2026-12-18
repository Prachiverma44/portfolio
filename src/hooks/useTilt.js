import { useEffect, useRef } from 'react'

/**
 * 3D tilt that follows the mouse over an element.
 * Writes --rx / --ry CSS variables; the element's CSS turns them into a transform.
 * (Ref + CSS variables = no React re-render on every mouse move.)
 */
export default function useTilt(max = 8) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      el.style.setProperty('--rx', `${(x * max).toFixed(2)}deg`)
      el.style.setProperty('--ry', `${(-y * max).toFixed(2)}deg`)
    }
    const onLeave = () => {
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [max])

  return ref
}