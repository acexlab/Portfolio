import React from 'react'

export default function ProjectCard({ title, img, desc, deptLink, liveLink, className }) {
  return (
    <div className={`project-card${className ? ` ${className}` : ''}`}>
      <div className="project-img-wrap">
        <img src={img} alt={title} />
        <div className="project-img-overlay" />
      </div>
      <div className="project-card-body">
        <h3>{title}</h3>
        <p>{desc}</p>
        <div className="project-links">
          {liveLink && (
            <a href={liveLink} target="_blank" rel="noreferrer">
              Live Demo →
            </a>
          )}
          <a href={deptLink} target="_blank" rel="noreferrer">
            {liveLink ? 'Source Code →' : 'View Project →'}
          </a>
        </div>
      </div>
    </div>
  )
}
