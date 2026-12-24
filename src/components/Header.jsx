import { useState } from 'react'
import { navLinks, profile } from '../data/portfolio.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#home" onClick={() => setOpen(false)}>Ajith<span>.</span></a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '×' : '≡'}</span>
        </button>
        <nav id="main-nav" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation" onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}>
          {navLinks.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
          <a className="nav-resume" href={profile.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Résumé <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  )
}
