import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'
import { links } from '../data.js'

const pages = [
  ['home', 'Home', links.home],
  ['content', 'Content', links.content],
  ['learn', 'Learn', links.learn],
  ['about', 'About', links.about],
  ['app', 'Finance App', links.app],
  ['signin', 'Sign In', links.signin],
]

export default function Header({ page }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try { localStorage.setItem('mw-theme', next) } catch { /* storage can be blocked */ }
  }

  return (
    <header>
      <div className="wrap nav">
        <a className="logo" href={links.home}>MindWallet</a>
        <nav className={open ? 'links open' : 'links'} id="links" aria-label="Main" onClick={() => setOpen(false)}>
          {pages.map(([id, label, href]) => (
            <a key={id} href={href} aria-current={page === id ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
        <button className="icon-btn" id="theme" type="button" onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </button>
        <button className="icon-btn" id="menu" type="button" aria-label="Menu" aria-expanded={open}
          aria-controls="links" onClick={() => setOpen(!open)}>
          <Icon name="menu" />
        </button>
        <a className="btn btn-p" href={links.learn}>Start learning</a>
      </div>
    </header>
  )
}
