import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { LuArrowUpRight, LuCopy, LuCheck, LuGithub, LuLinkedin } from 'react-icons/lu'
import Nav from './components/Nav'
import {
  sections,
  person,
  featured,
  earlier,
  experience,
  education,
  skills,
  about,
} from './content'

// Old page URLs still land on the right section.
const legacyPaths = {
  '/about': 'about',
  '/skills': 'about',
  '/works': 'work',
  '/contact': 'contact',
}

function useActiveSection() {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return active
}

const formatKeralaTime = () =>
  new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
    .format(new Date())
    .toUpperCase()

// Local time in Kerala, kept current.
function useKeralaTime() {
  const [time, setTime] = useState(formatKeralaTime)
  useEffect(() => {
    const id = setInterval(() => setTime(formatKeralaTime()), 15000)
    return () => clearInterval(id)
  }, [])
  return time
}

// Sizes the name so it fills the width of its container on any screen.
function useFitText(ref) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const fit = () => {
      el.style.fontSize = '100px'
      // --fit sets how much of the width the name takes (1 = all of it).
      const share = parseFloat(getComputedStyle(el).getPropertyValue('--fit')) || 1
      const ratio =
        (el.parentElement.clientWidth * share) / el.getBoundingClientRect().width
      el.style.fontSize = `${Math.floor(ratio * 9950) / 100}px`
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el.parentElement)
    document.fonts?.ready.then(fit)
    return () => ro.disconnect()
  }, [ref])
}

// Letters of the name grow heavier as the pointer comes near them.
function useWeightField(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const letters = [...el.querySelectorAll('.char:not(.space)')]
    const zone = el.closest('.hero')
    let frame = 0
    let pointer = null

    const draw = () => {
      frame = 0
      letters.forEach((l) => {
        if (!pointer) {
          l.style.removeProperty('--w')
          l.style.removeProperty('--wd')
          return
        }
        const r = l.getBoundingClientRect()
        const d = Math.hypot(
          pointer.x - (r.left + r.width / 2),
          pointer.y - (r.top + r.height / 2)
        )
        const t = Math.max(0, 1 - d / (r.height * 1.4))
        // Heavier letters also get narrower, so the line keeps its width.
        l.style.setProperty('--w', Math.round(300 + 300 * t))
        l.style.setProperty('--wd', Math.round(100 - 12 * t))
      })
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const onMove = (e) => {
      pointer = { x: e.clientX, y: e.clientY }
      schedule()
    }
    const onLeave = () => {
      pointer = null
      schedule()
    }
    zone.addEventListener('pointermove', onMove)
    zone.addEventListener('pointerleave', onLeave)
    return () => {
      zone.removeEventListener('pointermove', onMove)
      zone.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
    }
  }, [ref])
}

function ExternalLink({ href, children, className }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
      <LuArrowUpRight aria-hidden="true" className="icon" />
    </a>
  )
}

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${person.email}`
    }
  }

  return (
    <button type="button" className="pill pill-outline" onClick={copy}>
      {copied ? (
        <LuCheck aria-hidden="true" className="icon" />
      ) : (
        <LuCopy aria-hidden="true" className="icon" />
      )}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span>
    </button>
  )
}

function Name() {
  const ref = useRef(null)
  useFitText(ref)
  useWeightField(ref)
  // First word on its own line on phones, so the name can be bigger there.
  const [first, ...rest] = person.name.split(' ')
  const lines = [first, rest.join(' ')]
  let i = 0
  return (
    <h1 ref={ref} className="name" aria-label={person.name}>
      {lines.map((line, li) => (
        <span key={line} className="name-line" aria-hidden="true">
          {li > 0 && (
            <span className="char space" style={{ '--i': i++ }}>
              <span className="char-in">{'\u00a0'}</span>
            </span>
          )}
          {[...line].map((c, ci) => (
            <span
              key={ci}
              className={c === ' ' ? 'char space' : 'char'}
              style={{ '--i': i++ }}
            >
              <span className="char-in">{c === ' ' ? '\u00a0' : c}</span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const active = useActiveSection()
  const time = useKeralaTime()

  useEffect(() => {
    const id = legacyPaths[pathname.toLowerCase()]
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [pathname])

  const now = experience[0]
  const learning = skills.find((s) => s.group === 'Learning now')
  const stack = skills.filter((s) => s.group !== 'Learning now')

  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Nav active={active} />

      <main id="top">
        <section className="hero" aria-label="Introduction">
          <div className="frame hero-top">
            <p className="hero-lead fade" style={{ '--d': 6 }}>
              {person.role} at {person.company} in Kochi. I build web apps, put
              them through a pipeline, and keep them running once they are live.
            </p>
            <div className="hero-meta fade" style={{ '--d': 8 }}>
              <p>{about.location}</p>
              <p className="muted">
                <time>{time}</time> local time
              </p>
            </div>
          </div>
          <div className="frame name-frame">
            <Name />
          </div>
        </section>

        <section id="work" className="section frame" aria-labelledby="work-title">
          <header className="section-head">
            <h2 id="work-title">Selected work</h2>
            <p className="muted">Things I built and still keep online.</p>
          </header>

          <article className="feature">
            <a
              href={featured.live}
              target="_blank"
              rel="noreferrer"
              className="feature-shot"
              aria-label={`Open ${featured.title}, live site`}
            >
              <img
                src={featured.image}
                alt={featured.imageAlt}
                width="1375"
                height="868"
                loading="lazy"
                decoding="async"
              />
              <span className="badge">
                <span className="live-dot" aria-hidden="true" />
                Live
              </span>
            </a>
            <div className="feature-body">
              <h3>{featured.title}</h3>
              <p className="feature-text">{featured.summary}</p>
              <p className="muted">Built with {featured.stack}</p>
              <div className="links">
                <ExternalLink href={featured.live} className="pill pill-ink">
                  Visit site
                </ExternalLink>
                <ExternalLink href={featured.source} className="pill pill-outline">
                  Source
                </ExternalLink>
              </div>
            </div>
          </article>

          <h3 className="list-title">Also built</h3>
          <ul className="index" role="list">
            {earlier.map((p) => (
              <li key={p.title}>
                <a
                  href={p.source}
                  target="_blank"
                  rel="noreferrer"
                  className="index-row"
                >
                  <span className="index-name">{p.title}</span>
                  <span className="index-text">
                    <span>{p.summary}</span>
                    <span className="index-stack">{p.stack}</span>
                  </span>
                  <span className="index-go">
                    Source
                    <LuArrowUpRight aria-hidden="true" className="icon" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="about" className="section frame" aria-labelledby="about-title">
          <header className="section-head">
            <h2 id="about-title">About</h2>
          </header>

          <div className="bento">
            <article className="tile tile-now">
              <p className="tile-label">Now</p>
              <p className="tile-big">
                {now.role} at {person.company}
              </p>
              <p className="tile-text">{now.summary}</p>
              <p className="tile-foot">Since May 2026, in {now.place}</p>
            </article>

            <article className="tile tile-clock">
              <p className="tile-label">In Kerala it is</p>
              <p className="clock">
                <time>{time}</time>
              </p>
              <p className="tile-foot">{about.location}</p>
            </article>

            <article className="tile tile-learning">
              <p className="tile-label">Learning now</p>
              <ul className="learn" role="list">
                {learning.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </article>

            <article className="tile tile-stack">
              <p className="tile-label">What I work with</p>
              {stack.map((s) => (
                <div key={s.group} className="stack-group">
                  <h3>{s.group}</h3>
                  <ul className="chips" role="list">
                    {s.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </article>

            <article className="tile tile-bio">
              <p className="tile-label">A bit about me</p>
              {about.paragraphs.map((p) => (
                <p key={p} className="tile-text">
                  {p}
                </p>
              ))}
              <p className="tile-foot">I speak {about.languages}.</p>
            </article>
          </div>
        </section>

        <section
          id="experience"
          className="section frame"
          aria-labelledby="experience-title"
        >
          <header className="section-head">
            <h2 id="experience-title">Experience</h2>
          </header>
          <ol className="timeline" role="list">
            {experience.map((e) => (
              <li key={e.role} className="timeline-row">
                <p className="timeline-when">{e.when}</p>
                <div className="timeline-what">
                  <h3>{e.role}</h3>
                  <p className="muted">
                    {e.org}, {e.place}
                  </p>
                </div>
                <p className="timeline-text">{e.summary}</p>
              </li>
            ))}
          </ol>

          <h3 className="list-title">Education</h3>
          <ol className="timeline" role="list">
            {education.map((e) => (
              <li key={e.title} className="timeline-row">
                <p className="timeline-when">{e.when}</p>
                <div className="timeline-what">
                  <h3>{e.title}</h3>
                  <p className="muted">{e.org}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer id="contact" className="contact" aria-labelledby="contact-title">
        <div className="frame">
          <h2 id="contact-title" className="contact-title">
            Have a project or a role in mind?
          </h2>
          <a className="contact-mail" href={`mailto:${person.email}`}>
            {person.email}
          </a>
          <div className="links">
            <a href={`mailto:${person.email}`} className="pill pill-light">
              Email me
            </a>
            <CopyEmail />
          </div>

          <div className="contact-foot">
            <p>© 2026 {person.name}</p>
            <div className="social">
              <a href={person.github} target="_blank" rel="noreferrer">
                <LuGithub aria-hidden="true" className="icon" />
                GitHub
              </a>
              <a href={person.linkedin} target="_blank" rel="noreferrer">
                <LuLinkedin aria-hidden="true" className="icon" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
