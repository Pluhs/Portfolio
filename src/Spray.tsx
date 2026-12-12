import { useEffect, useRef } from 'react'

// Eject short bursts from the breaking crests. Each droplet has a ballistic
// arc. Below the water, entrained air drifts up, expanding as it ascends.
const crests = [[.90, .055], [.85, .15], [.743, .34], [.703, .403], [.622, .63], [.513, .704], [.34, .85]]

export function Spray({ paused, submerged = false }: { paused: boolean, submerged?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || paused) return
    let w = 0, h = 0, time = 0, last = 0, frame = 0, visible = false
    const particles = Array.from({ length: submerged ? 98 : 122 }, (_, i) => {
      const [x, y] = crests[i % crests.length]
      const r = Math.random
      return {
        x: submerged ? r() : x + (r() - .5) * .056,
        y: submerged ? r() : y + (r() - .5) * .04,
        phase: r(), speed: .6 + r() * .7,
        size: r() ** 2 * (submerged ? 5 : 2.6) + .55,
        vy: (.05 + r() ** 2 * .17) * (i % crests.length < 4 ? 1 : .48),
        vx: (.5 - r() * 1.5) * .12,
      }
    })
    function draw(now: number) {
      frame = requestAnimationFrame(draw)
      if (now - last < 32) return
      time += Math.min(.05, (now - last) / 1000)
      last = now
      const c = ctx!
      const size = Math.min(1.4, Math.max(.65, w / 1400))
      c.clearRect(0, 0, w, h)
      for (const p of particles) {
        const r = p.size * size
        if (submerged) {
          const age = (p.y + time * p.speed * .045) % 1
          const x = w * p.x + 19 * Math.sin(p.phase * 20 + time * p.speed)
          const y = h * (1 - age)
          const radius = (.48 + age * .62) * r
          c.globalAlpha = Math.sin(age * Math.PI) * ((p.x < .08 || p.x > .92) ? .73 : .23)
          c.strokeStyle = '#8ddfe6'
          c.beginPath()
          c.arc(x, y, radius, 0, Math.PI * 2)
          c.stroke()
          c.fillStyle = '#e0ffff'
          c.beginPath()
          c.arc(x - radius * .32, y - radius * .38, radius * .28, 0, Math.PI * 2)
          c.fill()
        } else {
          const age = (p.phase + time * p.speed * .6) % 1
          const x = w * p.x + p.vx * age * h
          const y = h * (p.y - 4 * age * (p.vy - age * p.vy))
          const size = r * Math.sin(age * Math.PI)
          c.globalAlpha = .72
          c.fillStyle = '#fff8e3'
          c.strokeStyle = '#254769'
          c.beginPath()
          c.arc(x, y, size, 0, Math.PI * 2)
          c.fill()
          c.stroke()
        }
      }
    }
    function sync() {
      cancelAnimationFrame(frame)
      if (!document.hidden && visible) frame = requestAnimationFrame(draw)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio, submerged ? 1 : 1.5)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.lineWidth = submerged ? 1 : .6
    })
    resize.observe(canvas)
    observer.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    return () => {
      resize.disconnect()
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      cancelAnimationFrame(frame)
    }
  }, [paused, submerged])
  return paused ? null : <canvas className="spray" ref={ref} aria-hidden="true" />
}
