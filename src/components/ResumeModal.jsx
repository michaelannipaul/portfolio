import { useEffect, useRef } from 'react'
import {
  achievementsList,
  education,
  experience,
  profile,
  projects,
  skillCategories,
} from '../data/portfolio'

export default function ResumeModal({ open, onClose }) {
  const closeBtnRef = useRef(null)
  const prevFocusRef = useRef(null)

  useEffect(() => {
    if (!open) return
    prevFocusRef.current = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const id = requestAnimationFrame(() => closeBtnRef.current?.focus())

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(id)
      document.body.style.overflow = prevOverflow
      removeEventListener('keydown', onKey)
      if (prevFocusRef.current && typeof prevFocusRef.current.focus === 'function') {
        prevFocusRef.current.focus()
      }
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="modal-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className="resume-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
      >
        <div className="resume-head">
          <div>
            <h2 id="resume-modal-title">Resume Preview</h2>
            <p className="resume-sub">{profile.name} · {profile.status}</p>
          </div>
          <div className="resume-actions">
            {profile.resumeUrl ? (
              <>
                <a
                  className="btn btn-secondary btn-sm"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open PDF ↗
                </a>
                <a className="btn btn-primary btn-sm" href={profile.resumeUrl} download="Aniruddha_Paul_Resume.pdf">
                  Download PDF
                </a>
              </>
            ) : (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => window.print()}
              >
                Print / Save PDF
              </button>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              ×
            </button>
          </div>
        </div>

        <div className="resume-body">
          {profile.resumeUrl ? (
            <iframe
              className="resume-frame"
              src={profile.resumeUrl}
              title={`${profile.name} Resume PDF`}
            />
          ) : (
            <article className="resume-sheet">
              <div className="resume-sheet-top">
                <div>
                  <h3>{profile.name}</h3>
                  <p>{profile.degree} · {profile.college}</p>
                </div>
                <div className="resume-sheet-contact">
                  <span>{profile.email}</span>
                  <span>{profile.phone}</span>
                  <span>github.com/michaelannipaul</span>
                </div>
              </div>

              <div className="resume-section">
                <h4>Skills</h4>
                <div className="resume-skills">
                  {skillCategories.map((cat) => (
                    <p key={cat.title}>
                      <strong>{cat.title}:</strong> {cat.items.join(', ')}
                    </p>
                  ))}
                </div>
              </div>

              <div className="resume-section">
                <h4>Education</h4>
                {education.map((ed) => (
                  <div key={ed.institution} className="resume-entry">
                    <div className="resume-entry-head">
                      <strong>{ed.institution}</strong>
                      <span>{ed.period}</span>
                    </div>
                    <p>{ed.program} — {ed.score}</p>
                  </div>
                ))}
              </div>

              <div className="resume-section">
                <h4>Experience</h4>
                {experience.slice(0, 1).map((x) => (
                  <div key={x.title} className="resume-entry">
                    <div className="resume-entry-head">
                      <strong>{x.title} | {x.org}</strong>
                      <span>{x.date}</span>
                    </div>
                    <p>{x.detail}</p>
                  </div>
                ))}
              </div>

              <div className="resume-section">
                <h4>Projects</h4>
                {projects.map((p) => (
                  <div key={p.id} className="resume-entry">
                    <div className="resume-entry-head">
                      <strong>{p.title}</strong>
                      <span>{p.category}</span>
                    </div>
                    <p>{p.summary}</p>
                    <p className="resume-stack">{p.stack.join(' · ')}</p>
                  </div>
                ))}
              </div>

              <div className="resume-section">
                <h4>Achievements</h4>
                <ul className="drawer-list">
                  {achievementsList.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </article>
          )}
        </div>
      </div>
    </div>
  )
}
