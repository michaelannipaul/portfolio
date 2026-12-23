import { navSections, profile } from '../data/portfolio'
import { reducedMotion, useScrollState } from '../hooks'
import { IconSearch } from './Icons'

const ids = navSections.map((s) => s.id)

export default function Navbar({ shortcutLabel, onOpenPalette }) {
  const { progress, active, scrolled } = useScrollState(ids)

  const jump = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({
      behavior: reducedMotion() ? 'auto' : 'smooth',
    })
  }

  const pct = String(Math.round(progress * 100)).padStart(3, '0')

  return (
    <>
      <div className="progress" style={{ width: `${progress * 100}%` }} aria-hidden="true" />
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-shell">
          <a
            href="#top"
            className="nav-brand"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })
            }}
            aria-label={profile.name}
          >
            <span className="brand-mark" aria-hidden="true">
              <span>{profile.initials}</span>
              <i />
            </span>
            <span className="brand-word">
              Aniruddha<strong>.paul</strong>
            </span>
          </a>

          <nav aria-label="Primary" className="nav-links">
            {navSections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={jump(s.id)}
                aria-current={active === s.id ? 'true' : undefined}
              >
                {s.label}
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <span className="nav-depth" aria-hidden="true">{pct}%</span>
            <button
              type="button"
              className="nav-cmd"
              onClick={onOpenPalette}
              aria-label={`Open command palette (${shortcutLabel})`}
            >
              <IconSearch width={14} height={14} />
              <span>Command</span>
              <kbd>{shortcutLabel}</kbd>
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
