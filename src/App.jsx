import { useCallback, useEffect, useState } from 'react'
import About from './components/About'
import CommandPalette from './components/CommandPalette'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import ResumeModal from './components/ResumeModal'
import Skills from './components/Skills'
import SpaceBackdrop from './components/SpaceBackdrop'
import { useShortcutLabel } from './hooks'

export default function App() {
  const shortcutLabel = useShortcutLabel()
  const [paused, setPaused] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)

  const togglePause = useCallback(() => setPaused((p) => !p), [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((open) => !open)
      }
    }
    addEventListener('keydown', onKeyDown)
    return () => removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className={paused ? 'motion-paused' : undefined}>
      <SpaceBackdrop paused={paused} />

      <div className="page-shell">
        <Navbar
          shortcutLabel={shortcutLabel}
          onOpenPalette={() => setPaletteOpen(true)}
        />

        <main className="main-shift">
          <Hero paused={paused} onOpenResume={() => setResumeOpen(true)} />
          <About />
          <Skills paused={paused} />
          <Projects
            selectedProject={selectedProject}
            onSelectProject={setSelectedProject}
            onCloseProject={() => setSelectedProject(null)}
          />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>

      <button
        type="button"
        className="motion-toggle"
        onClick={togglePause}
        aria-label={paused ? 'Resume background motion' : 'Pause background motion'}
      >
        <span className="motion-dot" aria-hidden="true" />
        <span>{paused ? 'Play motion' : 'Pause motion'}</span>
      </button>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={setSelectedProject}
        onOpenResume={() => setResumeOpen(true)}
        onTogglePause={togglePause}
        paused={paused}
        shortcutLabel={shortcutLabel}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  )
}
