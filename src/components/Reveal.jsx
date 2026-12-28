import { motion } from 'motion/react'

// Wrap anything in <Reveal> to fade it up the first time it scrolls into view.
export default function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={`reveal ${className}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
