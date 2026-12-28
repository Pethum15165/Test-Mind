import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

// Counts from 0 to `to` the first time it is on screen.
export default function CountUp({ to, prefix = '', suffix = '', duration = 1.6 }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  const still = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!seen || still) return
    const controls = animate(0, to, { duration, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [seen, still, to, duration])

  return <span ref={ref} className="count">{prefix}{(still ? to : value).toLocaleString('en-US')}{suffix}</span>
}
