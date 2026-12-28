import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'
import { topics } from '../data.js'

export default function Topics() {
  return (
    <section className="block alt" id="topics">
      <div className="wrap">
        <Reveal className="head">
          <h2>Pick where to start</h2>
          <p>Five topics, plain language, about five minutes a read.</p>
        </Reveal>
        <div className="grid3 five">
          {topics.map((t, i) => (
            <Reveal key={t.title} delay={(i % 3) * 0.1}>
              <a className="topic" style={{ background: `var(--t${t.tint})` }} href={t.href}>
                <Icon name={t.icon} />
                <h3>{t.title}</h3>
                <p>{t.text}</p>
                <small>{t.count} →</small>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
