import { useEffect, useMemo, useRef, useState } from 'react'
import { projects, skillCategories } from '../data/portfolio'
import { BrandLogo } from './BrandIcons'
import { IconCode, IconLayout } from './Icons'

const ORBIT_RINGS = [
  { key: 'Languages', radius: 92, speed: 0.24, dir: 1 },
  { key: 'Frontend', radius: 148, speed: 0.16, dir: -1 },
  { key: 'Backend & Data', radius: 204, speed: 0.115, dir: 1 },
  { key: 'Cloud & Tools', radius: 262, speed: 0.085, dir: -1 },
]

export default function Skills({ paused = false }) {
  const [view, setView] = useState('orbit')
  const [activeCat, setActiveCat] = useState('All')
  const [activeSkill, setActiveSkill] = useState({
    name: 'GitHub',
    category: 'Cloud & Tools',
    desc: skillCategories[3].description,
  })
  const [lockedRing, setLockedRing] = useState('Cloud & Tools')

  // Exact real project cross-reference for the selected skill
  const usedInProjects = useMemo(() => {
    const key = activeSkill.name.toLowerCase().replace(' (neon)', '')
    return projects.filter((p) => {
      const stackLower = p.stack.map((s) => s.toLowerCase())
      if (stackLower.includes(key)) return true
      if (key === 'vercel' && p.liveUrl && p.liveUrl.toLowerCase().includes('vercel.app')) return true
      if ((key === 'git' || key === 'github') && p.repoUrl && p.repoUrl.includes('github.com/michaelannipaul/')) return true
      if (key === 'css' && stackLower.includes('tailwind css')) return true
      if (key === 'rest apis' && stackLower.some((s) => s.includes('rest'))) return true
      const hay = `${p.summary} ${p.approach}`.toLowerCase()
      if (key === 'c') return /\bc\b/.test(hay) && stackLower.includes('c')
      return hay.includes(key)
    })
  }, [activeSkill.name])

  const pausedRef = useRef(paused)
  pausedRef.current = paused
  const hoveredRingRef = useRef(null)
  const ringRefs = useRef({})
  const nodeRefs = useRef({})
  const anglesRef = useRef(ORBIT_RINGS.map(() => 0))
  const dragRef = useRef({ active: false, lastAngle: 0, velocity: 0 })

  const filteredCategories = skillCategories.filter(
    (cat) => activeCat === 'All' || cat.title === activeCat,
  )

  useEffect(() => {
    if (view !== 'orbit') return
    let raf = 0
    let lastT = performance.now()

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastT) / 1000)
      lastT = now

      // Ease any manual drag spin velocity back to zero
      if (!dragRef.current.active) {
        dragRef.current.velocity *= 0.94
      }

      ORBIT_RINGS.forEach((ring, ri) => {
        const ringEl = ringRefs.current[ring.key]
        if (!ringEl) return
        const isRingHovered = hoveredRingRef.current === ring.key

        if (!pausedRef.current && !isRingHovered && !dragRef.current.active) {
          anglesRef.current[ri] += ring.dir * ring.speed * dt * 57.2958
        }
        if (Math.abs(dragRef.current.velocity) > 0.001 && !dragRef.current.active) {
          anglesRef.current[ri] += dragRef.current.velocity * ring.dir * 0.6
        }

        const ringDeg = anglesRef.current[ri]
        ringEl.style.transform = `rotate(${ringDeg.toFixed(2)}deg)`

        // Counter-rotate every skill node so every brand icon stays 100% upright
        const cat = skillCategories.find((c) => c.title === ring.key)
        if (!cat) return
        const count = cat.items.length
        cat.items.forEach((item, idx) => {
          const el = nodeRefs.current[item]
          if (!el) return
          const baseAngle = (360 / count) * idx
          el.style.transform = `rotate(${(-ringDeg - baseAngle).toFixed(2)}deg)`
        })
      })

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [view])

  const getPointerAngle = (e, el) => {
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    return (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI
  }

  const onArenaDown = (e) => {
    if (e.target.closest('button')) return
    const el = e.currentTarget
    el.setPointerCapture(e.pointerId)
    dragRef.current = {
      active: true,
      lastAngle: getPointerAngle(e, el),
      velocity: 0,
    }
    el.classList.add('dragging')
  }

  const onArenaMove = (e) => {
    if (!dragRef.current.active) return
    const angle = getPointerAngle(e, e.currentTarget)
    let delta = angle - dragRef.current.lastAngle
    if (delta > 180) delta -= 360
    if (delta < -180) delta += 360
    dragRef.current.lastAngle = angle
    dragRef.current.velocity = delta
    ORBIT_RINGS.forEach((_, ri) => {
      anglesRef.current[ri] += delta
    })
  }

  const onArenaUp = (e) => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    e.currentTarget.classList.remove('dragging')
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {}
  }

  return (
    <section id="skills" className="section">
      <div className="section-head skills-header-bar">
        <div>
          <p className="eyebrow">Skills &amp; Orbit</p>
          <h2>Technical Constellation</h2>
        </div>

        <div className="view-switch" role="group" aria-label="Skills view mode">
          <button
            type="button"
            className={`switch-btn ${view === 'orbit' ? 'active' : ''}`}
            onClick={() => setView('orbit')}
          >
            <IconCode width={14} height={14} />
            <span>Orbit</span>
          </button>
          <button
            type="button"
            className={`switch-btn ${view === 'tiles' ? 'active' : ''}`}
            onClick={() => setView('tiles')}
          >
            <IconLayout width={14} height={14} />
            <span>Tiles</span>
          </button>
        </div>
      </div>

      <div className="skill-filter-row" role="group" aria-label="Filter skills by category">
        {['All', ...skillCategories.map((c) => c.title)].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-chip ${activeCat === cat ? 'active' : ''}`}
            onClick={() => setActiveCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {view === 'orbit' && (
        <div className={`orbit-layout ${paused ? 'orbit-paused' : ''}`}>
          <div
            className="orbit-arena"
            aria-label="Interactive rotational skill orbit — drag to spin"
            onPointerDown={onArenaDown}
            onPointerMove={onArenaMove}
            onPointerUp={onArenaUp}
            onPointerCancel={onArenaUp}
          >
            <div className="orbit-core" aria-hidden="true">
              <span>AP</span>
              <small>CORE</small>
            </div>

            {ORBIT_RINGS.map((ring) => {
              const cat = skillCategories.find((c) => c.title === ring.key)
              if (!cat) return null
              const dimmed = activeCat !== 'All' && activeCat !== ring.key
              const items = cat.items
              return (
                <div
                  key={ring.key}
                  ref={(el) => {
                    ringRefs.current[ring.key] = el
                  }}
                  className={`orbit-ring ${dimmed ? 'dimmed' : ''} ${lockedRing === ring.key && activeCat === 'All' ? 'ring-active' : ''}`}
                  style={{ '--r': `${ring.radius}px` }}
                >
                  {items.map((item, idx) => {
                    const angle = (360 / items.length) * idx
                    const isActive = activeSkill.name === item
                    const selectSkill = () => {
                      setLockedRing(ring.key)
                      setActiveSkill({
                        name: item,
                        category: cat.title,
                        desc: cat.description,
                      })
                    }
                    return (
                      <div
                        key={item}
                        className="orbit-arm"
                        style={{ transform: `rotate(${angle}deg)` }}
                      >
                        <div
                          ref={(el) => {
                            nodeRefs.current[item] = el
                          }}
                          className="orbit-node-pos"
                        >
                          <button
                            type="button"
                            className={`orbit-node ${isActive ? 'active' : ''}`}
                            aria-label={`${item} (${cat.title})`}
                            onClick={selectSkill}
                            onMouseEnter={() => {
                              hoveredRingRef.current = ring.key
                              selectSkill()
                            }}
                            onMouseLeave={() => {
                              hoveredRingRef.current = null
                            }}
                            onFocus={() => {
                              hoveredRingRef.current = ring.key
                              selectSkill()
                            }}
                            onBlur={() => {
                              hoveredRingRef.current = null
                            }}
                          >
                            <span className="orbit-node-inner">
                              <BrandLogo name={item} />
                            </span>
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>

          <aside className="card orbit-hud" aria-live="polite">
            <div className="hud-tag">
              <span className="hud-pulse" aria-hidden="true" />
              <span>TARGET LOCKED</span>
            </div>
            <div className="hud-logo">
              <BrandLogo name={activeSkill.name} />
            </div>
            <h3>{activeSkill.name}</h3>
            <p className="hud-cat">{activeSkill.category}</p>
            <p className="hud-desc">{activeSkill.desc}</p>
            {usedInProjects.length > 0 && (
              <div className="hud-projects">
                <span className="hud-proj-label">Used in</span>
                <div className="hud-proj-chips">
                  {usedInProjects.map((p) => (
                    <a key={p.id} href="#projects" className="hud-proj-chip">
                      {p.title}
                    </a>
                  ))}
                </div>
              </div>
            )}
            <div className="hud-hint">
              Click or hover any icon on any ring to inspect it. Drag the background to spin the whole constellation.
            </div>
          </aside>
        </div>
      )}

      <div className={`skills-groups ${view === 'orbit' ? 'mobile-only-tiles' : ''}`}>
        {filteredCategories.map((cat) => (
          <div key={cat.title} className="skill-group">
            <h3 className="skill-group-title">{cat.title}</h3>
            <div className="skill-tile-grid">
              {cat.items.map((item) => (
                <div key={item} className="skill-tile">
                  <div className="skill-tile-icon">
                    <BrandLogo name={item} />
                  </div>
                  <span className="skill-tile-name">{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
