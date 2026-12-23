import { useEffect, useMemo, useRef, useState } from 'react'
import { navSections, profile, projects } from '../data/portfolio'
import { reducedMotion } from '../hooks'

export default function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onOpenResume,
  onTogglePause,
  paused,
  shortcutLabel,
}) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)
  const prevFocusRef = useRef(null)

  const items = useMemo(() => {
    const go = (id) => () => {
      onClose()
      document.getElementById(id)?.scrollIntoView({
        behavior: reducedMotion() ? 'auto' : 'smooth',
      })
    }

    const list = [
      ...navSections.map((s) => ({
        id: `sec-${s.id}`,
        group: 'Navigate',
        label: `Go to ${s.label}`,
        meta: `#${s.id}`,
        action: go(s.id),
      })),
      ...projects.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Case Studies',
        label: p.title,
        meta: p.category,
        action: () => {
          onClose()
          onSelectProject(p)
        },
      })),
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'View Resume',
        meta: 'Preview',
        action: () => {
          onClose()
          onOpenResume()
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: copied ? 'Email copied!' : 'Copy Email',
        meta: profile.email,
        action: async () => {
          try {
            await navigator.clipboard.writeText(profile.email)
            setCopied(true)
            setTimeout(() => {
              setCopied(false)
              onClose()
            }, 650)
          } catch {
            onClose()
            document.getElementById('contact')?.scrollIntoView({
              behavior: reducedMotion() ? 'auto' : 'smooth',
            })
          }
        },
      },
      {
        id: 'act-motion',
        group: 'Actions',
        label: paused ? 'Resume Motion' : 'Pause Motion',
        meta: 'Backdrop & parallax',
        action: () => {
          onTogglePause()
          onClose()
        },
      },
    ]

    const q = query.trim().toLowerCase()
    if (!q) return list
    return list.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q),
    )
  }, [query, copied, paused, onClose, onSelectProject, onOpenResume, onTogglePause])

  useEffect(() => {
    if (!open) return
    prevFocusRef.current = document.activeElement
    setQuery('')
    setActiveIndex(0)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const id = requestAnimationFrame(() => inputRef.current?.focus())
    return () => {
      cancelAnimationFrame(id)
      document.body.style.overflow = prevOverflow
      if (prevFocusRef.current && typeof prevFocusRef.current.focus === 'function') {
        prevFocusRef.current.focus()
      }
    }
  }, [open])

  useEffect(() => {
    if (activeIndex >= items.length) setActiveIndex(Math.max(0, items.length - 1))
  }, [items.length, activeIndex])

  if (!open) return null

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (items.length ? (i + 1) % items.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (items.length ? (i - 1 + items.length) % items.length : 0))
    } else if (e.key === 'Enter' && items[activeIndex]) {
      e.preventDefault()
      items[activeIndex].action()
    }
  }

  return (
    <div
      className="modal-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={onKeyDown}
      >
        <div className="palette-head">
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            placeholder="Jump to a section, project, or action..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            aria-label="Filter commands"
          />
          <kbd className="palette-esc">Esc</kbd>
        </div>

        <div className="palette-list" role="listbox" aria-label="Commands">
          {items.length === 0 ? (
            <div className="palette-empty">No matching commands.</div>
          ) : (
            items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`palette-item ${idx === activeIndex ? 'active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={item.action}
              >
                <span className="palette-item-main">
                  <span className="palette-group">{item.group}</span>
                  <span className="palette-label">{item.label}</span>
                </span>
                <span className="palette-meta">{item.meta}</span>
              </button>
            ))
          )}
        </div>

        <div className="palette-foot">
          <span>Use ↑ ↓ to navigate · Enter to select</span>
          <span>{shortcutLabel}</span>
        </div>
      </div>
    </div>
  )
}
