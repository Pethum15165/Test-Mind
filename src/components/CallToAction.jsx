import Reveal from './Reveal.jsx'

export default function CallToAction() {
  return (
    <section className="block" style={{ paddingTop: '0' }}>
      <div className="wrap">
        <Reveal>
        <div className="cta">
          <h2>Your financial future starts with knowledge.</h2>
          <p className="lead" style={{ margin: '14px auto 0' }}>Start with one article. Every piece of knowledge compounds.</p>
          <div className="actions"><a className="btn btn-p" href="#topics">Start learning</a><a className="btn btn-s" href="/about.html">About us</a></div>
        </div>
        </Reveal>
      </div>
    </section>
  )
}
