import { useEffect, useRef } from 'react'

// Realistic stellar temperature palette (O/B blue-white, A white, G pale warm, K soft amber)
const STAR_COLORS = ['#f8fafc', '#e2e8f0', '#dbeafe', '#bae6fd', '#fef3c7', '#fde68a']

function makeAsteroidShape(sides = 8) {
  return Array.from({ length: sides }, (_, i) => {
    const a = (Math.PI * 2 * i) / sides
    const jitter = 0.68 + Math.random() * 0.42
    return { cos: Math.cos(a) * jitter, sin: Math.sin(a) * jitter }
  })
}

export default function SpaceBackdrop({ paused = false }) {
  const ref = useRef(null)
  const pausedRef = useRef(paused)
  pausedRef.current = paused

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const root = document.documentElement

    const mouse = { x: -999, y: -999, active: false }
    const shift = { tx: 0, ty: 0, cx: 0, cy: 0 }

    let stars = []
    let asteroids = []
    let comets = []
    let ripples = []
    let sparks = []
    let sat = { t: Math.random() * 100 }
    let frame = 0
    let w = 0
    let h = 0
    let lastScroll = scrollY
    let cometTimer = 75

    const spawnField = () => {
      const starCount = Math.min(210, Math.floor((w * h) / 5800))
      stars = Array.from({ length: starCount }, (_, i) => {
        const layer = (i % 4) + 1 // 1 = far background, 4 = close foreground
        const vx = -0.05 - layer * 0.055 + (Math.random() - 0.5) * 0.06
        const vy = 0.015 + layer * 0.012 + (Math.random() - 0.5) * 0.04
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx,
          vy,
          baseVx: vx,
          baseVy: vy,
          r: 0.55 + layer * 0.4 + (i % 17 === 0 ? 0.85 : 0),
          layer,
          sparkle: i % 19 === 0,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 1.2 + Math.random() * 2.2,
          color: STAR_COLORS[i % STAR_COLORS.length],
        }
      })

      const asteroidCount = Math.max(5, Math.min(10, Math.floor(w / 180)))
      asteroids = Array.from({ length: asteroidCount }, (_, i) => {
        const radius = 6 + Math.random() * 11
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (i % 2 === 0 ? 1 : -1) * (0.14 + Math.random() * 0.24),
          vy: (Math.random() - 0.5) * 0.14,
          r: radius,
          angle: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.008,
          layer: 1 + (i % 3),
          pts: makeAsteroidShape(7 + (i % 3)),
        }
      })
    }

    const resize = () => {
      cancelAnimationFrame(frame)
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = innerWidth
      h = innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      spawnField()
      draw()
    }

    const drawSparkle = (x, y, size, color, alpha) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.fillStyle = color
      ctx.globalAlpha = alpha
      ctx.beginPath()
      ctx.moveTo(0, -size)
      ctx.lineTo(size * 0.2, -size * 0.2)
      ctx.lineTo(size, 0)
      ctx.lineTo(size * 0.2, size * 0.2)
      ctx.lineTo(0, size)
      ctx.lineTo(-size * 0.2, size * 0.2)
      ctx.lineTo(-size, 0)
      ctx.lineTo(-size * 0.2, -size * 0.2)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
    }

    const drawGasGiant = (px, py, radius, t) => {
      ctx.save()
      ctx.translate(px, py)

      // Atmospheric scatter halo
      const halo = ctx.createRadialGradient(0, 0, radius * 0.78, 0, 0, radius * 1.9)
      halo.addColorStop(0, 'rgba(56, 189, 248, 0.20)')
      halo.addColorStop(0.5, 'rgba(30, 41, 59, 0.08)')
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(0, 0, radius * 1.9, 0, Math.PI * 2)
      ctx.fill()

      const ringTilt = -0.28 + Math.sin(t * 0.16) * 0.025

      // Back half of multi-band ring system
      ctx.save()
      ctx.rotate(ringTilt)
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.18)'
      ctx.lineWidth = radius * 0.12
      ctx.beginPath()
      ctx.ellipse(0, 0, radius * 1.88, radius * 0.38, 0, Math.PI, Math.PI * 2)
      ctx.stroke()
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)'
      ctx.lineWidth = radius * 0.06
      ctx.beginPath()
      ctx.ellipse(0, 0, radius * 2.18, radius * 0.45, 0, Math.PI, Math.PI * 2)
      ctx.stroke()
      ctx.restore()

      // Planet sphere clipped for cloud bands
      ctx.save()
      ctx.beginPath()
      ctx.arc(0, 0, radius, 0, Math.PI * 2)
      ctx.clip()

      const sphereGrad = ctx.createRadialGradient(
        -radius * 0.42,
        -radius * 0.38,
        radius * 0.1,
        0,
        0,
        radius * 1.15,
      )
      sphereGrad.addColorStop(0, '#7dd3fc')
      sphereGrad.addColorStop(0.24, '#334155')
      sphereGrad.addColorStop(0.68, '#0f172a')
      sphereGrad.addColorStop(1, '#02040a')
      ctx.fillStyle = sphereGrad
      ctx.fillRect(-radius, -radius, radius * 2, radius * 2)

      // Subtle drifting atmospheric bands
      ctx.rotate(-0.18)
      const bandShift = Math.sin(t * 0.25) * 4
      ctx.fillStyle = 'rgba(186, 230, 253, 0.07)'
      ctx.fillRect(-radius * 1.4, -radius * 0.42 + bandShift, radius * 2.8, radius * 0.16)
      ctx.fillStyle = 'rgba(148, 163, 184, 0.08)'
      ctx.fillRect(-radius * 1.4, radius * 0.08 - bandShift, radius * 2.8, radius * 0.2)
      ctx.fillStyle = 'rgba(56, 189, 248, 0.06)'
      ctx.fillRect(-radius * 1.4, radius * 0.45 + bandShift * 0.5, radius * 2.8, radius * 0.14)

      // Night-side terminator shadow
      const shadow = ctx.createLinearGradient(-radius * 0.5, -radius * 0.3, radius, radius * 0.7)
      shadow.addColorStop(0, 'rgba(0,0,0,0)')
      shadow.addColorStop(0.55, 'rgba(2,4,10,0.45)')
      shadow.addColorStop(1, 'rgba(2,4,10,0.92)')
      ctx.fillStyle = shadow
      ctx.fillRect(-radius * 1.4, -radius * 1.4, radius * 2.8, radius * 2.8)
      ctx.restore()

      // Crescent atmospheric rim
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.35)'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.arc(0, 0, radius - 0.5, Math.PI * 0.82, Math.PI * 1.65)
      ctx.stroke()

      // Front half of multi-band ring system
      ctx.save()
      ctx.rotate(ringTilt)
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.29)'
      ctx.lineWidth = radius * 0.11
      ctx.beginPath()
      ctx.ellipse(0, 0, radius * 1.88, radius * 0.38, 0, 0, Math.PI)
      ctx.stroke()
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.24)'
      ctx.lineWidth = radius * 0.055
      ctx.beginPath()
      ctx.ellipse(0, 0, radius * 2.18, radius * 0.45, 0, 0, Math.PI)
      ctx.stroke()
      ctx.restore()

      // Orbiting moon around the gas giant
      const mx = Math.cos(t * 0.42) * radius * 2.5
      const my = Math.sin(t * 0.42) * radius * 0.68 - radius * 0.14
      const moonGrad = ctx.createRadialGradient(mx - 2, my - 2, 1, mx, my, 8)
      moonGrad.addColorStop(0, '#f8fafc')
      moonGrad.addColorStop(0.55, '#64748b')
      moonGrad.addColorStop(1, '#0f172a')
      ctx.fillStyle = moonGrad
      ctx.beginPath()
      ctx.arc(mx, my, 7.5, 0, Math.PI * 2)
      ctx.fill()

      ctx.restore()
    }

    const drawExoplanet = (x, y, radius) => {
      ctx.save()
      ctx.translate(x, y)
      const g = ctx.createRadialGradient(-radius * 0.38, -radius * 0.35, 2, 0, 0, radius)
      g.addColorStop(0, '#93c5fd')
      g.addColorStop(0.32, '#1e3a5f')
      g.addColorStop(0.8, '#090f1f')
      g.addColorStop(1, '#02040a')
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(0, 0, radius, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.28)'
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.arc(0, 0, radius, Math.PI * 0.85, Math.PI * 1.65)
      ctx.stroke()
      ctx.restore()
    }

    const drawSatellite = (t) => {
      // Smooth diagonal orbital pass across the sky
      const progress = ((t * 0.022) % 1.35) - 0.175
      const sx = progress * w - shift.cx * 22
      const sy = h * 0.14 + Math.sin(progress * Math.PI) * (h * 0.24) - shift.cy * 16
      const angle = Math.atan2(Math.cos(progress * Math.PI) * h * 0.24 * Math.PI, w) * 0.5

      ctx.save()
      ctx.translate(sx, sy)
      ctx.rotate(angle)

      // Faint trailing ion glint
      const trail = ctx.createLinearGradient(-26, 0, 0, 0)
      trail.addColorStop(0, 'rgba(56, 189, 248, 0)')
      trail.addColorStop(1, 'rgba(186, 230, 253, 0.28)')
      ctx.strokeStyle = trail
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.moveTo(-26, 0)
      ctx.lineTo(0, 0)
      ctx.stroke()

      // Solar panels
      ctx.fillStyle = '#38bdf8'
      ctx.globalAlpha = 0.72
      ctx.fillRect(-10, -2.5, 6, 5)
      ctx.fillRect(4, -2.5, 6, 5)
      ctx.globalAlpha = 1

      // Core body
      ctx.fillStyle = '#e2e8f0'
      ctx.fillRect(-3.5, -3.5, 7, 7)

      // Blinking telemetry beacon
      const blink = Math.sin(t * 6) > 0.35
      if (blink) {
        ctx.fillStyle = '#38bdf8'
        ctx.beginPath()
        ctx.arc(0, 0, 2.2, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
    }

    const drawAsteroids = (isPaused) => {
      for (const a of asteroids) {
        if (!isPaused) {
          a.x = (a.x + a.vx + w + 40) % (w + 40)
          a.y = (a.y + a.vy + h + 40) % (h + 40)
          a.angle += a.rotSpeed
        }
        const rx = a.x - 20 - shift.cx * a.layer * 11
        const ry = a.y - 20 - shift.cy * a.layer * 9
        ctx.save()
        ctx.translate(rx, ry)
        ctx.rotate(a.angle)
        ctx.beginPath()
        a.pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.cos * a.r, p.sin * a.r)
          else ctx.lineTo(p.cos * a.r, p.sin * a.r)
        })
        ctx.closePath()

        const grad = ctx.createRadialGradient(-a.r * 0.35, -a.r * 0.35, 1, 0, 0, a.r * 1.1)
        grad.addColorStop(0, '#64748b')
        grad.addColorStop(0.55, '#1e293b')
        grad.addColorStop(1, '#090e1a')
        ctx.fillStyle = grad
        ctx.fill()
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)'
        ctx.lineWidth = 0.8
        ctx.stroke()
        ctx.restore()
      }
    }

    const draw = () => {
      const isPaused = pausedRef.current
      ctx.clearRect(0, 0, w, h)

      const curScroll = scrollY
      const scrollDelta = curScroll - lastScroll
      lastScroll = curScroll

      if (!isPaused) {
        shift.cx += (shift.tx - shift.cx) * 0.06
        shift.cy += (shift.ty - shift.cy) * 0.06
        sat.t += 0.016
      } else {
        shift.cx += (0 - shift.cx) * 0.08
        shift.cy += (0 - shift.cy) * 0.08
      }
      root.style.setProperty('--px', shift.cx.toFixed(4))
      root.style.setProperty('--py', shift.cy.toFixed(4))

      const t = sat.t

      // 1. Subtle distant Milky Way diagonal glow band
      ctx.save()
      ctx.translate(w * 0.5 - shift.cx * 10, h * 0.45 - shift.cy * 8)
      ctx.rotate(-0.36)
      const mw = ctx.createLinearGradient(0, -h * 0.32, 0, h * 0.32)
      mw.addColorStop(0, 'rgba(56, 189, 248, 0)')
      mw.addColorStop(0.5, 'rgba(56, 189, 248, 0.045)')
      mw.addColorStop(1, 'rgba(56, 189, 248, 0)')
      ctx.fillStyle = mw
      ctx.fillRect(-w, -h * 0.32, w * 2, h * 0.64)
      ctx.restore()

      // 2. Banded ringed gas giant in upper-right
      const planetX = w * 0.86 - shift.cx * 28
      const planetY =
        h * 0.22 - shift.cy * 22 - ((curScroll * 0.045) % (h * 0.38)) + Math.sin(t * 0.5) * 6
      const planetR = Math.max(36, Math.min(72, Math.min(w, h) * 0.082))
      drawGasGiant(planetX, planetY, planetR, t)

      // 3. Distant blue-ice exoplanet drifting lower-left
      const exoX = w * 0.09 - shift.cx * 16 + Math.sin(t * 0.22) * 14
      const exoY = h * 0.78 - shift.cy * 13 + Math.cos(t * 0.3) * 10
      drawExoplanet(exoX, exoY, 20)

      // 4. Orbiting satellite cruising across the sky
      drawSatellite(t)

      // 5. Tumbling rocky asteroids gliding through space
      drawAsteroids(isPaused)

      // 6. Supernova click ripples & sparks
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]
        if (!isPaused) {
          rp.r += 4.8
          rp.alpha *= 0.955
        }
        ctx.save()
        ctx.strokeStyle = rp.color
        ctx.globalAlpha = Math.max(0, rp.alpha * 0.65)
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2)
        ctx.stroke()
        ctx.restore()
        if (rp.alpha < 0.02 || rp.r > 290) ripples.splice(i, 1)
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i]
        if (!isPaused) {
          sp.x += sp.vx
          sp.y += sp.vy
          sp.vx *= 0.96
          sp.vy *= 0.96
          sp.life -= 0.026
        }
        ctx.save()
        ctx.fillStyle = sp.color
        ctx.globalAlpha = Math.max(0, sp.life)
        ctx.beginPath()
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
        if (sp.life <= 0) sparks.splice(i, 1)
      }

      // 7. Frequent glowing comets / shooting stars
      if (!isPaused) {
        cometTimer--
        if (cometTimer <= 0) {
          cometTimer = 70 + Math.random() * 120
          comets.push({
            x: Math.random() * w * 0.9 + w * 0.05,
            y: Math.random() * h * 0.42,
            vx: -(7.5 + Math.random() * 5),
            vy: 3 + Math.random() * 2.5,
            life: 1,
          })
        }
      }
      for (let i = comets.length - 1; i >= 0; i--) {
        const m = comets[i]
        if (!isPaused) {
          m.x += m.vx
          m.y += m.vy
          m.life -= 0.02
        }
        const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 18, m.y - m.vy * 18)
        grad.addColorStop(0, '#ffffff')
        grad.addColorStop(0.24, '#38bdf8')
        grad.addColorStop(1, 'transparent')
        ctx.save()
        ctx.strokeStyle = grad
        ctx.globalAlpha = Math.max(0, m.life * 0.92)
        ctx.lineWidth = 2.1
        ctx.beginPath()
        ctx.moveTo(m.x, m.y)
        ctx.lineTo(m.x - m.vx * 18, m.y - m.vy * 18)
        ctx.stroke()
        ctx.restore()
        if (m.life <= 0) comets.splice(i, 1)
      }

      // 8. Multi-depth drifting starfield
      for (const s of stars) {
        if (!isPaused) {
          s.vx += (s.baseVx - s.vx) * 0.025
          s.vy += (s.baseVy - s.vy) * 0.025
          s.y -= scrollDelta * (0.04 * s.layer)
          s.x = (s.x + s.vx + w) % w
          s.y = (s.y + s.vy + h) % h
        }
      }

      const renderPos = stars.map((s) => ({
        x: s.x - shift.cx * s.layer * 11,
        y: s.y - shift.cy * s.layer * 9,
        s,
      }))

      // Delicate constellation tether near pointer
      ctx.lineWidth = 0.7
      ctx.strokeStyle = '#94a3b8'
      for (let i = 0; i < renderPos.length; i++) {
        const a = renderPos[i]
        if (a.s.layer < 3) continue
        for (let j = i + 1; j < renderPos.length; j++) {
          const b = renderPos[j]
          if (b.s.layer < 3) continue
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 105) {
            ctx.globalAlpha = (1 - dist / 105) * 0.14
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      for (const p of renderPos) {
        const { s } = p
        const twinkle = isPaused ? 0.8 : 0.45 + Math.sin(t * s.twinkleSpeed + s.twinklePhase) * 0.45
        if (s.sparkle) {
          drawSparkle(p.x, p.y, 4.2 + twinkle * 3, s.color, Math.min(1, twinkle + 0.15))
        } else {
          ctx.fillStyle = s.color
          ctx.globalAlpha = twinkle
          ctx.beginPath()
          ctx.arc(p.x, p.y, s.r, 0, Math.PI * 2)
          ctx.fill()
        }

        if (mouse.active) {
          const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y)
          if (dist < 160) {
            ctx.strokeStyle = '#38bdf8'
            ctx.globalAlpha = (1 - dist / 160) * 0.4
            ctx.lineWidth = 0.9
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }
      }
      ctx.globalAlpha = 1

      frame = requestAnimationFrame(draw)
    }

    const move = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
      shift.tx = (e.clientX / Math.max(1, w) - 0.5) * 2
      shift.ty = (e.clientY / Math.max(1, h) - 0.5) * 2
      root.style.setProperty('--cursor-x', `${e.clientX}px`)
      root.style.setProperty('--cursor-y', `${e.clientY}px`)
    }
    const leave = () => {
      mouse.active = false
      mouse.x = -999
      mouse.y = -999
      shift.tx = 0
      shift.ty = 0
    }
    const burst = (e) => {
      if (pausedRef.current) return
      const x = e.clientX
      const y = e.clientY
      ripples.push({
        x,
        y,
        r: 10,
        alpha: 0.92,
        color: ripples.length % 2 === 0 ? '#38bdf8' : '#e2e8f0',
      })
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.35
        const speed = 1.6 + Math.random() * 3
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.2 + Math.random() * 1.5,
          life: 1,
          color: i % 2 === 0 ? '#38bdf8' : '#f8fafc',
        })
      }
      for (const s of stars) {
        const dx = s.x - shift.cx * s.layer * 11 - x
        const dy = s.y - shift.cy * s.layer * 9 - y
        const dist = Math.hypot(dx, dy)
        if (dist > 0 && dist < 240) {
          const force = (1 - dist / 240) * 4.4
          s.vx += (dx / dist) * force
          s.vy += (dy / dist) * force
        }
      }
    }

    resize()
    addEventListener('resize', resize)
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerleave', leave)
    addEventListener('pointerdown', burst, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('resize', resize)
      removeEventListener('pointermove', move)
      removeEventListener('pointerleave', leave)
      removeEventListener('pointerdown', burst)
    }
  }, [])

  return (
    <>
      <div className="space-backdrop" aria-hidden="true">
        <i className="nebula-glow n1" />
        <i className="nebula-glow n2" />
      </div>
      <div className="cursor-glow" aria-hidden="true" />
      <canvas ref={ref} aria-hidden="true" />
    </>
  )
}
