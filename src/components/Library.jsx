import { useState } from 'react'
import PageHero from './PageHero.jsx'
import LibrarySection from './LibrarySection.jsx'
import Icon from './Icon.jsx'

export default function Library({ sections, ...hero }) {
  const [query, setQuery] = useState('')
  const search = query.trim().toLowerCase()
  const found = sections.some((s) => s.items.some((a) => `${a.title} ${a.text}`.toLowerCase().includes(search)))

  return (
    <>
      <PageHero {...hero}>
        <input className="search" type="search" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles" aria-label="Search articles" />
      </PageHero>
      <nav className="tabs" aria-label="Sections">
        <div className="wrap">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}><Icon name={s.icon} />{s.label}</a>
          ))}
        </div>
      </nav>
      {sections.map((s, i) => (
        <LibrarySection key={s.id} section={s} query={query} alt={i % 2 === 1} />
      ))}
      {!found && <p className="wrap empty" role="status">No articles match “{query}”.</p>}
    </>
  )
}
