import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { LuArrowUpRight, LuCopy, LuCheck, LuGithub, LuLinkedin } from 'react-icons/lu'
import Nav from './components/Nav'
import DeployLog from './components/DeployLog'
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
  '/skills': 'skills',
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

function ExternalLink({ href, children, className = 'text-link' }) {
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
    <button type="button" className="button button-secondary" onClick={copy}>
      {copied ? (
        <LuCheck aria-hidden="true" className="icon" />
      ) : (
        <LuCopy aria-hidden="true" className="icon" />
      )}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span>
    </button>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const active = useActiveSection()

  useEffect(() => {
    const id = legacyPaths[pathname.toLowerCase()]
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [pathname])

  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Nav active={active} />

      <main id="top">
        <section className="hero container" aria-labelledby="hero-name">
          <div className="hero-copy">
            <p className="hero-role reveal" style={{ '--d': 0 }}>
              {person.role} at {person.company}
            </p>
            <h1 id="hero-name" className="hero-name reveal" style={{ '--d': 1 }}>
              {person.name}
            </h1>
            <p className="hero-lead reveal" style={{ '--d': 2 }}>
              I build web apps, put them through a pipeline, and keep them
              running once they are live.
            </p>
            <div className="hero-actions reveal" style={{ '--d': 3 }}>
              <a href="#work" className="button button-primary">
                See my work
              </a>
              <a href={`mailto:${person.email}`} className="text-link">
                Email me
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <DeployLog />
          </div>
        </section>

        <section id="work" className="section container" aria-labelledby="work-title">
          <h2 id="work-title" className="section-title">
            Work
          </h2>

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
            </a>
            <div className="feature-body">
              <div>
                <h3 className="feature-title">
                  {featured.title}
                  <span className="live">
                    <span className="live-dot" aria-hidden="true" />
                    Live
                  </span>
                </h3>
                <p className="feature-summary">{featured.summary}</p>
                <p className="meta">{featured.stack}</p>
              </div>
              <div className="feature-links">
                <ExternalLink href={featured.live} className="button button-primary">
                  Open live site
                </ExternalLink>
                <ExternalLink href={featured.source}>View source</ExternalLink>
              </div>
            </div>
          </article>

          <h3 className="subhead">Earlier projects</h3>
          <ul className="rows">
            {earlier.map((p) => (
              <li key={p.title} className="row">
                <div className="row-main">
                  <h4 className="row-title">{p.title}</h4>
                  <p className="row-text">{p.summary}</p>
                  <p className="meta">{p.stack}</p>
                </div>
                {p.source && (
                  <div className="row-side">
                    <ExternalLink href={p.source}>Source</ExternalLink>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section
          id="experience"
          className="section container"
          aria-labelledby="experience-title"
        >
          <h2 id="experience-title" className="section-title">
            Experience
          </h2>
          <ul className="rows">
            {experience.map((job) => (
              <li key={job.role + job.org} className="row row-job">
                <p className="row-date">{job.when}</p>
                <div className="row-main">
                  <h3 className="row-title">{job.role}</h3>
                  <p className="row-org">
                    {job.org}, {job.place}
                  </p>
                  <p className="row-text">{job.summary}</p>
                </div>
              </li>
            ))}
          </ul>

          <h3 className="subhead">Education</h3>
          <ul className="rows">
            {education.map((e) => (
              <li key={e.title} className="row row-job">
                <p className="row-date">{e.when}</p>
                <div className="row-main">
                  <h4 className="row-title">{e.title}</h4>
                  <p className="row-org">{e.org}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" className="section container" aria-labelledby="skills-title">
          <h2 id="skills-title" className="section-title">
            Skills
          </h2>
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group} className="skill-group">
                <h3 className="skill-name">{g.group}</h3>
                <ul className="skill-list">
                  {g.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="section container" aria-labelledby="about-title">
          <h2 id="about-title" className="section-title">
            About
          </h2>
          <div className="about">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="meta">
              Based in {about.location}. Speaks {about.languages}.
            </p>
          </div>
        </section>

        <section
          id="contact"
          className="section section-contact container"
          aria-labelledby="contact-title"
        >
          <h2 id="contact-title" className="contact-title">
            Have a project or a role in mind?
          </h2>
          <p className="contact-text">
            I take on freelance web projects and collaborations. Email is the
            quickest way to reach me.
          </p>
          <div className="contact-actions">
            <a href={`mailto:${person.email}`} className="button button-primary">
              Email me
            </a>
            <CopyEmail />
          </div>
          <p className="meta contact-address">{person.email}</p>
        </section>
      </main>

      <footer className="footer container">
        <p>
          © {new Date().getFullYear()} {person.name}
        </p>
        <div className="footer-links">
          <a href={person.github} target="_blank" rel="noreferrer" className="footer-link">
            <LuGithub aria-hidden="true" className="icon" />
            GitHub
          </a>
          <a href={person.linkedin} target="_blank" rel="noreferrer" className="footer-link">
            <LuLinkedin aria-hidden="true" className="icon" />
            LinkedIn
          </a>
        </div>
      </footer>
    </>
  )
}
