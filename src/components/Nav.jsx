import React, { useEffect, useRef, useState } from 'react'
import { LuMenu, LuX } from 'react-icons/lu'
import { person, sections } from '../content'

export default function Nav({ active }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const buttonRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="nav" data-scrolled={scrolled || open} data-open={open}>
      <div className="nav-inner">
        <a href="#top" className="nav-name" onClick={() => setOpen(false)}>
          {person.name}
        </a>

        <nav aria-label="Sections" className="nav-links">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              aria-current={active === s.id ? 'true' : undefined}
            >
              {s.label}
            </a>
          ))}
        </nav>

        <a href={`mailto:${person.email}`} className="nav-cta">
          Email me
        </a>

        <button
          ref={buttonRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-sheet"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="nav-sheet"
        aria-label="Sections"
        className="nav-sheet"
        inert={!open}
      >
        {sections.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            style={{ '--n': i }}
            onClick={() => setOpen(false)}
          >
            {s.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
