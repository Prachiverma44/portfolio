import { useEffect, useRef, useState } from 'react'

/**
 * Tells you when an element enters the viewport.
 * Returns [ref, inView]. Attach `ref` to the element you want to watch.
 * With once = true (default) it fires a single time, then stops observing.
 */
export default function useInView({ threshold = 0.15, once = true } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, once])

  return [ref, inView]
}