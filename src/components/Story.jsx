import Reveal from './Reveal.jsx'
import SavingsCalculator from './SavingsCalculator.jsx'

export default function Story() {
  return (
    <section className="block alt" id="story">
      <div className="wrap split">
        <Reveal><div>
          <span className="tag">Real story · 6 min</span>
          <p className="quote" style={{ margin: '16px 0' }}>She paid off $28,000 in 18 months on a teacher's salary.</p>
          <p className="lead">Not a windfall. Not a second job. Just a system applied with consistency.</p>
          <div className="actions"><a className="btn btn-s" href="/story-teacher-debt.html">Read the story</a></div>
        </div></Reveal>
        <Reveal delay={0.15}><SavingsCalculator /></Reveal>
      </div>
    </section>
  )
}
