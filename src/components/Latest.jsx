import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import * as art from './art.jsx'
import Reveal from './Reveal.jsx'
import { filters, posts } from '../data.js'

export default function Latest() {
  const [filter, setFilter] = useState('all')
  const visible = posts.filter((p) => filter === 'all' || p.category === filter)

  return (
    <section className="block" id="latest">
      <div className="wrap">
        <Reveal className="head"><h2>Fresh from MindWallet</h2></Reveal>
        <div className="chips" role="group" aria-label="Filter articles">
          {filters.map((f) => (
            <button key={f.id} className="chip" type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
        <div className="grid3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p) => {
              const Art = art[p.art]
              return (
                <motion.div key={p.title} layout initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }}>
                  <a className="card post" href={p.href}>
                    <div className="cover" style={{ background: `var(--t${p.tint})` }}>
                      <svg className="art" viewBox="0 0 360 150" aria-hidden="true"><Art /></svg>
                    </div>
                    <div>
                      <span className="tag">{p.tag}</span>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                      <span className="small">{p.meta}</span>
                    </div>
                  </a>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
