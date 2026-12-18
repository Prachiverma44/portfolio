import { useEffect, useRef } from 'react'

/**
 * Writes the mouse position (-0.5 to 0.5) into CSS variables --mx / --my.
 * We use a ref + CSS variables instead of state, so moving the mouse
 * never re-renders React. CSS does the actual movement.
 */
export default function useMouseParallax() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onMove = (e) => {
      el.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3))
      el.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3))
    }

    el.addEventListener('mousemove', onMove)
    return () => el.removeEventListener('mousemove', onMove)
  }, [])

  return ref
}