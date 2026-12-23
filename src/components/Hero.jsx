import { useRef } from 'react'
import dp from '../assets/dp.jpg'
import { profile, projects } from '../data/portfolio'
import { reducedMotion, useLiveClock, useTypewriter } from '../hooks'
import { IconArrowRight, IconFile, IconMapPin } from './Icons'

export default function Hero({ paused, onOpenResume }) {
  const role = useTypewriter(profile.roles, paused)
  const clock = useLiveClock('Asia/Kolkata')
  const avatarRef = useRef(null)

  const handleMove = (e) => {
    if (e.pointerType !== 'mouse' || reducedMotion() || paused) return
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width - 0.5) * 14
    const y = ((e.clientY - r.top) / r.height - 0.5) * 14
    if (avatarRef.current) {
      avatarRef.current.style.transform = `translate3d(${x * 0.6}px, ${y * 0.6}px, 0) rotateY(${x * 0.55}deg) rotateX(${-y * 0.55}deg)`
    }
  }

  const handleLeave = () => {
    if (avatarRef.current) avatarRef.current.style.transform = ''
  }

  const exploreWork = (e) => {
    e.preventDefault()
    document.getElementById('projects')?.scrollIntoView({
      behavior: reducedMotion() ? 'auto' : 'smooth',
    })
  }

  return (
    <section
      id="top"
      className="hero hero-shift"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="hero-content">
        <div className="status-pill">
          <span className="status-dot" aria-hidden="true" />
          <IconMapPin width={13} height={13} />
          <span>{profile.status}</span>
        </div>

        <h1>{profile.name}</h1>

        <p className="hero-role" aria-live="polite">
          <span>{role || '\u00a0'}</span>
          <span className="caret" aria-hidden="true" />
        </p>

        <p className="hero-intro">{profile.intro}</p>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary" onClick={exploreWork}>
            <span>Explore My Work</span>
            <IconArrowRight width={16} height={16} />
          </a>
          <button type="button" className="btn btn-secondary" onClick={onOpenResume}>
            <IconFile width={16} height={16} />
            <span>View Resume</span>
          </button>
        </div>

        <div className="telemetry-strip" aria-label="Live status telemetry">
          <span className="tel-item">
            <span className="tel-label">COORDS</span>
            <span className="tel-val">22.57° N, 88.36° E</span>
          </span>
          <span className="tel-sep" aria-hidden="true">/</span>
          <span className="tel-item">
            <span className="tel-label">LOCAL</span>
            <span className="tel-val tabular">{clock} IST</span>
          </span>
          <span className="tel-sep" aria-hidden="true">/</span>
          <span className="tel-item">
            <span className="tel-label">BUILDS</span>
            <span className="tel-val">{projects.length} projects</span>
          </span>
        </div>
      </div>

      <div className="hero-media">
        <div className="avatar-stage" ref={avatarRef}>
          <div className="avatar-orbit" aria-hidden="true" />
          <div className="avatar-orbit avatar-orbit-inner" aria-hidden="true" />
          <div className="avatar-frame">
            <img src={dp} alt={profile.name} className="avatar-img" />
          </div>
        </div>
      </div>
    </section>
  )
}
