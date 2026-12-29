import React from 'react'
import ProjectCard from '../components/ProjectCard'
import sample from '../assets/react.svg'

export default function Works() {
  const projects = [
    {
      title: 'DiecastVan — Collector Store',
      img: sample,
      desc: 'A premium storefront for limited-edition diecast models with a live drop countdown, wishlist "vault", light/dark theme and responsive product gallery. Built with React and TypeScript.',
      liveLink: 'https://diecast-van.vercel.app',
      deptLink: 'https://github.com/acexlab/diecast-van',
    },
    {
      title: 'Disaster Relief Camp Locator',
      img: sample,
      desc: 'A full-featured system to locate disaster relief camps and manage resources efficiently. Built with HTML, CSS, JavaScript with plans for full-stack implementation.',
      deptLink: 'https://github.com/acexlab/campmanager',
    },
    {
      title: 'Placement Cell Website',
      img: sample,
      desc: 'Full-stack web platform with Student, Volunteer, and Admin roles. Features include student registration, question management, and admin approval system.',
      deptLink: 'https://github.com/acexlab/Portfolio',
    },
  ]

  return (
    <section className="animate-on-scroll">
      <h2>My Projects</h2>
      <p>Real-world projects I've built and contributed to:</p>

      <div className="grid">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} {...p} className={`animate-on-scroll delay-${(i % 3) + 1}`} />
        ))}
      </div>
    </section>
  )
}
