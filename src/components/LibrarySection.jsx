import { useState } from 'react'
import * as art from './art.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { articleUrl } from '../data.js'

export default function LibrarySection({ section, query, alt }) {
  const [expanded, setExpanded] = useState(false)
  const Art = art[section.art]
  const search = query.trim().toLowerCase()
  const matches = section.items.filter((a) => `${a.title} ${a.text}`.toLowerCase().includes(search))
  if (matches.length === 0) return null

  // Searching shows plain results; otherwise the first article is featured.
  const featured = search ? null : matches[0]
  const rest = search ? matches : matches.slice(1)
  const shown = search || expanded ? rest : rest.slice(0, 3)
  const background = `var(--t${section.tint})`

  return (
    <section className={alt ? 'block alt' : 'block'} id={section.id}>
      <div className="wrap">
        <Reveal className="head">
          <span className="tag">{section.label}</span>
          <h2>{section.title}</h2>
          <p>{section.blurb}</p>
        </Reveal>
        {featured && (
          <Reveal>
            <a className="card feature" href={articleUrl(featured.slug)}>
              <div className="cover" style={{ background }}>
                <svg className="art" viewBox="0 0 360 150" aria-hidden="true"><Art /></svg>
              </div>
              <div className="body">
                <span className="tag">Start here</span>
                <h3>{featured.title}</h3>
                <p>{featured.text}</p>
                <span className="small">{featured.meta}</span>
              </div>
            </a>
          </Reveal>
        )}
        <div className="grid3">
          {shown.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.08}>
              <a className="card post" href={articleUrl(a.slug)}>
                <div className="body">
                  <span className="badge" style={{ background }}><Icon name={section.icon} /></span>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                  <span className="small">{a.meta}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        {!search && rest.length > 3 && (
          <button className="btn btn-s more" type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show fewer' : `See ${rest.length - 3} more`}
          </button>
        )}
      </div>
    </section>
  )
}
