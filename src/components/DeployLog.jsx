import React from 'react'

// The steps this site actually goes through on every push to main.
const lines = [
  { kind: 'cmd', text: 'git push origin main' },
  { kind: 'step', label: 'Install', text: 'npm install', status: 'passed' },
  { kind: 'step', label: 'Build', text: 'vite build', status: 'passed' },
  { kind: 'step', label: 'Deploy', text: 'production', status: 'ready' },
]

export default function DeployLog() {
  return (
    <figure className="deploy" aria-label="How this site is deployed">
      <div className="deploy-head">
        <span className="deploy-title">jonadh-portfolio</span>
        <span className="live">
          <span className="live-dot" aria-hidden="true" />
          Live
        </span>
      </div>
      <ol className="deploy-body">
        {lines.map((l, i) => (
          <li
            key={l.text}
            className={`deploy-line deploy-${l.kind}`}
            style={{ '--i': i }}
          >
            {l.kind === 'cmd' ? (
              <>
                <span className="deploy-prompt" aria-hidden="true">$</span>
                <code>{l.text}</code>
              </>
            ) : (
              <>
                <span className="deploy-label">{l.label}</span>
                <code className="deploy-arg">{l.text}</code>
                <span className={`deploy-status is-${l.status}`}>
                  {l.status === 'ready' ? 'Ready' : 'Passed'}
                </span>
              </>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="deploy-foot" style={{ '--i': lines.length }}>
        Every push to main ships here automatically.
      </figcaption>
    </figure>
  )
}
