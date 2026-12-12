import { useEffect, useRef } from 'react'

const colours = ['#ffba4b', '#ff8769', '#9ce5ff', '#fff5a0']
type Ember = { x: number, y: number, vx: number, vy: number, life: number, colour: string, size: number }

export function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    let width = 0, height = 0, frame = 0, last = 0, timer = 0, turn = 0, visible = false
    const sparks: Ember[] = []
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, .04)
      last = now
      ctx.clearRect(0, 0, width, height)
      ctx.lineCap = 'round'
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i]
        p.life -= dt
        if (p.life <= 0) { sparks.splice(i, 1); continue }
        const drag = Math.exp(-1.95 * dt)
        p.vx *= drag
        p.vy = p.vy * drag + dt * height * .11
        p.x += p.vx * dt
        p.y += p.vy * dt
        ctx.strokeStyle = p.colour
        ctx.lineWidth = p.size
        ctx.globalAlpha = Math.min(1, p.life * 1.2)
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(p.x - p.vx * .056, p.y - p.vy * .056)
        ctx.stroke()
      }
      frame = sparks.length ? requestAnimationFrame(draw) : 0
    }

    const burst = (x: number, y: number) => {
      if (!visible || !width || sparks.length > 380) return
      const colour = colours[turn++ % colours.length]
      const power = height * (.22 + Math.random() * .12)
      for (let i = 0; i < 66; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = power * (.35 + Math.random() * .75)
        sparks.push({
          x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - height * .06,
          life: .65 + Math.random() * 1.25, colour: i % 5 ? colour : '#fff7d9',
          size: Math.max(1, width / 1050) * (.6 + Math.random()),
        })
      }
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw) }
    }
    const show = () => {
      burst(width * (.46 + Math.random() * .26), height * (.19 + Math.random() * .115))
      timer = window.setTimeout(show, turn % 2 ? 850 : 6200)
    }
    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const dpr = Math.min(2, window.devicePixelRatio)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    })
    const stop = () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      frame = 0
      sparks.length = 0
      ctx.clearRect(0, 0, width, height)
    }
    const sync = () => {
      stop()
      if (visible && !document.hidden) timer = window.setTimeout(show, 520)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const button = canvas.parentElement!
    const launch = (event: MouseEvent) => {
      if (!event.detail) return burst(width * .63, height * .24)
      const rect = canvas.getBoundingClientRect()
      burst(event.clientX - rect.left, event.clientY - rect.top)
    }
    button.addEventListener('click', launch)
    resize.observe(canvas)
    observer.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    return () => {
      stop()
      resize.disconnect()
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      button.removeEventListener('click', launch)
    }
  }, [])
  return (
    <button className="fireworks" type="button" aria-label="Launch fireworks over Montréal" title="Launch fireworks">
      <canvas ref={ref} aria-hidden="true" />
    </button>
  )
}
