import Layout from '../components/Layout.jsx'
import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/Reveal.jsx'
import Icon from '../components/Icon.jsx'
import { Growth } from '../components/art.jsx'
import { links } from '../data.js'
import { sections } from '../articles.js'

const values = [
  { icon: 'bulb', tint: 1, title: 'Smart', text: "We explain complex ideas in simple, precise language. Intelligence isn't about complexity — it's about clarity." },
  { icon: 'chart', tint: 4, title: 'Modern', text: 'Finance education that looks and feels current. We build for how people actually learn today — short, visual, direct.' },
  { icon: 'check', tint: 2, title: 'Trustworthy', text: 'No ads disguised as advice. No affiliate gimmicks. We say what we mean and stand behind what we publish.' },
  { icon: 'target', tint: 3, title: 'Practical', text: 'Every article, tip, and strategy has one goal: to help you make a better financial decision in the real world.' },
]

const types = [
  [sections.tips, 'Quick, actionable tips you can apply immediately. Practical, not theoretical.'],
  [sections.stories, 'True financial journeys — with honest mistakes, turning points, and lasting lessons.'],
  [sections.basics, 'Economic ideas and accounting fundamentals — inflation, interest rates, budgets, profit and loss — explained simply.'],
  [sections.words, 'One word at a time. The language of money decoded with real examples and context.'],
  [sections.tricks, 'Proven, real-world money strategies built for people at every income level.'],
]

// Add each profile address here; a platform shows as a link once it has one.
const social = [
  { name: 'YouTube', text: 'In-depth finance videos and full explanations', url: '' },
  { name: 'Instagram', text: 'Daily tips, quote cards, and money reels', url: '' },
  { name: 'TikTok', text: 'Short-form finance lessons under 60 seconds', url: '' },
  { name: 'Facebook', text: 'Community discussions and full article shares', url: '' },
]

export default function About() {
  return (
    <Layout page="about">
      <PageHero eyebrow="About MindWallet" title="We make finance simple for everyone."
        text="Financial education, real stories and practical knowledge for modern learners worldwide. No jargon. No gatekeeping. Just real knowledge." />

      <section className="block alt">
        <div className="wrap split">
          <Reveal>
            <div className="mission-art" style={{ background: 'var(--t4)' }}>
              <svg className="art" viewBox="0 0 360 150" aria-hidden="true"><Growth /></svg>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="prose">
              <span className="tag">Our mission</span>
              <h2>Financial knowledge should be free and accessible to all.</h2>
              <p>Most people never received proper financial education. Schools rarely teach it. Parents can only share what they know. And the finance industry profits from confusion.</p>
              <p>MindWallet exists to change that. We believe that understanding money — how it works, how to grow it, how to protect it — is a fundamental life skill that everyone deserves access to.</p>
              <p>No paywalls. No complicated jargon. No agenda. Just honest, practical finance education delivered in a way that actually makes sense.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <Reveal className="head"><span className="tag">Our values</span><h2>What MindWallet stands for</h2></Reveal>
          <div className="grid4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="topic" style={{ background: `var(--t${v.tint})` }}>
                  <Icon name={v.icon} /><h3>{v.title}</h3><p>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="block alt">
        <div className="wrap">
          <Reveal className="head"><span className="tag">What we create</span><h2>Five types of content, one goal</h2></Reveal>
          <div className="grid3 five">
            {types.map(([s, text], i) => (
              <Reveal key={s.id} delay={(i % 3) * 0.1}>
                <a className="topic" style={{ background: `var(--t${s.tint})` }}
                  href={`${s.id === 'tips' || s.id === 'stories' ? links.content : links.learn}#${s.id}`}>
                  <Icon name={s.icon} /><h3>{s.label}</h3><p>{text}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <Reveal className="head">
            <span className="tag">Follow MindWallet</span>
            <h2>Finance content, wherever you are</h2>
            <p>We're building a community of financially aware people across all major platforms.</p>
          </Reveal>
          <div className="grid4">
            {social.map((s) => {
              const Card = s.url ? 'a' : 'div'
              return (
                <Card key={s.name} className="card social" href={s.url || undefined}>
                  <h3>{s.name}</h3><p>{s.text}</p>{!s.url && <span className="small">Link coming soon</span>}
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="cta">
              <h2>Ready to upgrade your financial mindset?</h2>
              <p className="lead" style={{ margin: '14px auto 0' }}>Start with one article. Every piece of knowledge compounds.</p>
              <div className="actions">
                <a className="btn btn-p" href={links.learn}>Start learning</a>
                <a className="btn btn-s" href={links.content}>Browse content</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
