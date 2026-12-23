import { useEffect, useState } from 'react'

export const reducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function useTypewriter(words, paused = false) {
  const [state, setState] = useState({ word: 0, length: words[0].length, deleting: true })
  useEffect(() => {
    if (reducedMotion() || paused) return
    const { word, length, deleting } = state
    const current = words[word]
    const full = length === current.length
    const delay = !deleting && full ? 2100 : deleting ? 36 : 68
    const id = setTimeout(() => {
      if (!deleting && full) setState({ word, length, deleting: true })
      else if (deleting && length === 0) {
        setState({ word: (word + 1) % words.length, length: 0, deleting: false })
      } else {
        setState({ word, length: length + (deleting ? -1 : 1), deleting })
      }
    }, delay)
    return () => clearTimeout(id)
  }, [state, words, paused])

  if (reducedMotion()) return words[0]
  return words[state.word].slice(0, state.length)
}

export function useScrollState(ids) {
  const [state, setState] = useState({ progress: 0, active: ids[0] ?? '', scrolled: false })
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      const atEnd = max > 0 && scrollY >= max - 4
      const active = atEnd
        ? ids.at(-1)
        : ids.findLast((id) => {
            const el = document.getElementById(id)
            return el && el.getBoundingClientRect().top < 170
          }) ?? ids[0] ?? ''
      setState({
        progress: max > 0 ? scrollY / max : 0,
        active,
        scrolled: scrollY > 36,
      })
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [ids])
  return state
}

export function useShortcutLabel() {
  const [isMac, setIsMac] = useState(false)
  useEffect(() => {
    const platform =
      navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || ''
    setIsMac(/mac|iphone|ipad|ipod/i.test(platform))
  }, [])
  return isMac ? '⌘K' : 'Ctrl+K'
}

export function useLiveClock(timeZone = 'Asia/Kolkata') {
  const format = () =>
    new Intl.DateTimeFormat('en-IN', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())

  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 1000)
    return () => clearInterval(id)
  }, [timeZone])
  return time
}
