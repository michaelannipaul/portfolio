import { useEffect, useRef } from 'react'
import { projects } from '../data/portfolio'
import {
  IconActivity,
  IconArrowRight,
  IconArrowUpRight,
  IconCode,
  IconCpu,
  IconGitHub,
  IconSparkles,
  IconTrophy,
} from './Icons'

const projectIcon = {
  pulsebridge: IconActivity,
  swasthyasetu: IconActivity,
  'wish-master': IconSparkles,
  'phoenix-legends': IconTrophy,
  'navhat-pro': IconCpu,
}

function ProjectLinks({ project }) {
  if (!project.liveUrl && !project.repoUrl) return null
  return (
    <div className="project-links">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary btn-sm"
          onClick={(e) => e.stopPropagation()}
        >
          <span>Live Demo</span>
          <IconArrowUpRight width={14} height={14} />
        </a>
      )}
      {project.repoUrl && (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary btn-sm"
          onClick={(e) => e.stopPropagation()}
        >
          <IconGitHub width={14} height={14} />
          <span>GitHub</span>
        </a>
      )}
    </div>
  )
}

function CaseStudyDrawer({ project, onClose, triggerRef }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!project) return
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
      if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
        triggerRef.current.focus()
      }
    }
  }, [project, onClose, triggerRef])

  if (!project) return null

  return (
    <div
      className="drawer-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
        <div className="drawer-head">
          <div>
            <p className="eyebrow">{project.category}</p>
            <h3 id="drawer-title">{project.title}</h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close case study"
          >
            ×
          </button>
        </div>

        <div className="drawer-meta">
          <div>
            <span className="drawer-meta-label">Role</span>
            <span>{project.role}</span>
          </div>
          <div>
            <span className="drawer-meta-label">Status</span>
            <span>{project.status}</span>
          </div>
        </div>

        <div className="drawer-body">
          <div className="drawer-block">
            <h4>Problem</h4>
            <p>{project.problem}</p>
          </div>

          <div className="drawer-block">
            <h4>Approach</h4>
            <p>{project.approach}</p>
          </div>

          <div className="drawer-block">
            <h4>Key Highlights</h4>
            <ul className="drawer-list">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="drawer-block">
            <h4>Stack</h4>
            <ul className="tag-list">
              {project.stack.map((tech) => (
                <li key={tech} className="tag-chip">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <ProjectLinks project={project} />
        </div>
      </aside>
    </div>
  )
}

export default function Projects({ selectedProject, onSelectProject, onCloseProject }) {
  const flagship = projects.find((p) => p.flagship) || projects[0]
  const others = projects.filter((p) => p.id !== flagship.id)
  const triggerRef = useRef(null)
  const FlagIcon = projectIcon[flagship.id] || IconActivity

  const openStudy = (project) => (e) => {
    triggerRef.current = e.currentTarget
    onSelectProject(project)
  }

  return (
    <section id="projects" className="section">
      <div className="section-head">
        <p className="eyebrow">Selected Work</p>
        <h2>Projects</h2>
      </div>

      {/* Flagship full-width spotlight card */}
      <article className="card flagship-card">
        <div className="flagship-top">
          <span className="category-label with-icon">
            <span className="icon-badge sm">
              <FlagIcon width={15} height={15} />
            </span>
            <span>Flagship · {flagship.category}</span>
          </span>
          <span className="status-label">{flagship.status}</span>
        </div>

        <svg className="ecg-line" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 22 H180 L192 8 L206 34 L220 4 L232 22 H360 L372 13 L384 22 H600" />
        </svg>

        <div className="flagship-grid">
          <div className="flagship-copy">
            <h3>{flagship.title}</h3>
            <p className="project-summary">{flagship.summary}</p>
            <p className="project-outcome">
              <strong>Outcome:</strong> Designed to prioritize the safest reachable hospital and support mid-journey rerouting when conditions change.
            </p>
          </div>

          <div className="flagship-aside">
            <ul className="tag-list" aria-label={`${flagship.title} stack`}>
              {flagship.stack.map((tech) => (
                <li key={tech} className="tag-chip">
                  {tech}
                </li>
              ))}
            </ul>

            <div className="project-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={openStudy(flagship)}
              >
                <span>Case Study</span>
                <IconArrowRight width={14} height={14} />
              </button>
              <ProjectLinks project={flagship} />
            </div>
          </div>
        </div>
      </article>

      {/* Balanced 3-column supporting projects grid */}
      <div className="projects-grid shifted-grid">
        {others.map((project) => {
          const PIcon = projectIcon[project.id] || IconCode
          return (
            <article key={project.id} className="card project-card">
              <div className="project-card-top">
                <span className="category-label with-icon">
                  <span className="icon-badge sm">
                    <PIcon width={15} height={15} />
                  </span>
                  <span>{project.category}</span>
                </span>
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
              </div>

              <div className="project-card-foot">
                <ul className="tag-list" aria-label={`${project.title} stack`}>
                  {project.stack.slice(0, 6).map((tech) => (
                    <li key={tech} className="tag-chip">
                      {tech}
                    </li>
                  ))}
                  {project.stack.length > 6 && (
                    <li className="tag-chip muted-chip">+{project.stack.length - 6}</li>
                  )}
                </ul>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={openStudy(project)}
                  >
                    <span>Case Study</span>
                    <IconArrowRight width={14} height={14} />
                  </button>
                  <ProjectLinks project={project} />
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={onCloseProject}
        triggerRef={triggerRef}
      />
    </section>
  )
}
