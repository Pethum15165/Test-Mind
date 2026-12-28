import { motion, useReducedMotion } from 'motion/react'

const LINE = 'M0 82C60 78 90 68 140 58S230 34 300 6'

// The line draws itself from left to right, then the shading fades in.
export default function DrawingChart() {
  const still = useReducedMotion()

  return (
    <svg className="chart" viewBox="0 0 300 90" preserveAspectRatio="none">
      <motion.path d={`${LINE}V90H0z`} fill="var(--glow)"
        initial={still ? false : { opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true }} transition={{ duration: 0.8, delay: 1.4 }} />
      <motion.path d={LINE} fill="none" stroke="var(--accent)" strokeWidth="3"
        initial={still ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }}
        viewport={{ once: true }} transition={{ duration: 1.8, delay: 0.3, ease: 'easeInOut' }} />
    </svg>
  )
}
