import { motion } from 'motion/react'
import CountUp from './CountUp.jsx'
import DrawingChart from './DrawingChart.jsx'

export default function Hero() {
  return (
    <div className="hero">
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <span className="pill">Free finance education, worldwide</span>
      <h1><span>Upgrade your <em>mind.</em></span><span>Build your future.</span></h1>
      <p className="lead">Simple finance, practical money tips and real stories to help you make smarter decisions, wherever you live and whatever you earn.</p>
      <div className="actions">
        <a className="btn btn-p" href="/learn.html">Start learning</a>
        <a className="btn btn-s" href="#story">Explore stories</a>
      </div>
      <div className="stats">
        <div><b><CountUp to={41} /></b><span>lessons and stories</span></div>
        <div><b><CountUp to={5} /></b><span>topics</span></div>
        <div><b><CountUp to={100} suffix="%" /></b><span>free</span></div>
      </div>
    </motion.div>
        <div className="stack" aria-hidden="true">
      <div className="card float f1">
        <div className="small">Savings growth (example)</div>
        <div className="big"><CountUp to={12480} prefix="$" duration={2} /></div>
        <DrawingChart />
      </div>
      <div className="card float f2">
        <span className="tag">Money basics · 5 min</span>
        <h3>What is compound interest?</h3>
        <div className="bar"><i style={{ width: '60%' }}></i></div>
        <div className="small">Sample lesson progress</div>
      </div>
      <div className="card float f3">
        <div className="small">Today's tip</div>
        <strong>Save before you spend.</strong>
      </div>
    </div>
      </div>
    </div>
  )
}
