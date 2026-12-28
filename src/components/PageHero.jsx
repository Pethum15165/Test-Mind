import { motion } from 'motion/react'

export default function PageHero({ eyebrow, title, text, children }) {
  return (
    <div className="page-hero">
      <motion.div className="wrap" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <span className="pill">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        {children}
      </motion.div>
    </div>
  )
}
