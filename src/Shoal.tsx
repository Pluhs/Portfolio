import { useEffect, useRef } from 'react'

// Stagger neighbours across the current and taper each school towards its leader.
function school(count: number, direction: number) {
  return Array.from({ length: count }, (_, i) => {
    const slot = (i + 0.5) / count
    const phase = i * 4.13 + direction
    const red = i === Math.floor(count * 0.73)
    return {
      direction, slot, phase,
      lane: ((i * 0.382 + 0.35) % 1 - 0.5) * (0.64 - slot * 0.26),
      depth: red ? 1 : 0.48 + Math.sin(phase * 1.35) * 0.46,
      color: red ? '#ff6c49' : i % 3 ? '#b7d6dd' : '#5ab5b2',
      offset: 0, heading: 0,
    }
  })
}

function drawFish(ctx: CanvasRenderingContext2D, color: string, beat: number) {
  const bend = Math.sin(beat) * 4
  const tail = Math.sin(beat - 0.94) * 10
  const tip = -54 + Math.abs(tail) * 0.55

  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(46, -1)
  ctx.bezierCurveTo(37, -10, 22, -14, 6, -12)
  ctx.lineTo(-6, -18)
  ctx.lineTo(-4, -10)
  ctx.quadraticCurveTo(-18, -5 + bend, -31, -2 + bend)
  ctx.quadraticCurveTo(-41, -5 + bend, tip, tail - 14)
  ctx.lineTo(-44, tail)
  ctx.lineTo(tip, tail + 14)
  ctx.quadraticCurveTo(-41, 5 + bend, -31, 2 + bend)
  ctx.quadraticCurveTo(-12, 5 + bend, 1, 10)
  ctx.lineTo(-1, 15)
  ctx.lineTo(8, 11)
  ctx.quadraticCurveTo(33, 15, 46, -1)
  ctx.fill()

  ctx.fillStyle = '#03233880'
  ctx.beginPath()
  ctx.moveTo(44, -2)
  ctx.quadraticCurveTo(22, -23, -27, bend)
  ctx.quadraticCurveTo(14, -8, 44, -2)
  ctx.fill()
  ctx.fillStyle = '#082331'
  ctx.beginPath()
  ctx.arc(33, -1, 2.7, 0, 2 * Math.PI)
  ctx.fill()
}

export function Shoal({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  const fish = useRef<ReturnType<typeof school>>([])

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0, height = 0
    let visible = false, frame = 0, last = 0
    let pointer: PointerEvent | null = null

    const draw = (dt: number) => {
      if (!width || !height) return
      const time = elapsed.current
      const band = Math.min(165, height * 0.155, width * 0.12 + 54)
      const scale = Math.max(0.68, Math.min(1.13, width / 1180))
      const radius = 150 * scale
      const rect = pointer && canvas.getBoundingClientRect()
      const px = pointer && rect ? pointer.clientX - rect.left : -radius
      const py = pointer && rect ? pointer.clientY - rect.top : -radius
      ctx.clearRect(0, 0, width, band + 24)
      ctx.clearRect(0, height - band - 24, width, band + 24)

      for (const f of fish.current) {
        const { direction, phase, depth, slot } = f
        const speed = (direction > 0 ? 39 : 32) * scale
        const origin = width * (direction > 0 ? 0.66 : 0.34)
        const drift = speed * time + 4 * scale * Math.sin(time * 0.7 + phase)
        const along = origin + direction * (drift + (slot - 0.5) * width * 0.62)
        const x = ((along + 32) % (width + 64) + width + 64) % (width + 64) - 32
        const wave = time * 0.78 + slot * 6 + direction
        const sway = time * 1.25 + phase
        const line = band * (0.5 + f.lane + 0.13 * Math.sin(wave) + 0.025 * Math.sin(sway))
        const home = direction > 0 ? line : height - line

        // Part around a nearby pointer, then ease back into the moving formation.
        const near = Math.max(0, 1 - Math.hypot(x - px, home - py) / radius)
        const away = home + f.offset < py ? -1 : 1
        const target = away * near * near * band * 0.58
        const velocity = (target - f.offset) * (near ? 5 : 2.2)
        f.offset += velocity * dt
        const margin = Math.max(13 * scale, Math.min(band - 13 * scale, line + direction * f.offset))
        const y = direction > 0 ? margin : height - margin
        const rise = direction * band * (0.1 * Math.cos(wave) + 0.03 * Math.cos(sway))
        const angle = Math.atan2(rise + velocity, speed * 1.25)
        f.heading += (Math.max(-0.72, Math.min(0.72, angle)) - f.heading) * (time ? dt * 6 : 1)

        const size = (16 + 24 * depth) * scale / 100
        ctx.save()
        ctx.translate(x, y)
        ctx.scale(direction * size, size)
        ctx.rotate(f.heading)
        ctx.globalAlpha = (0.22 + depth * 0.55) * Math.min(1, 0.55 + Math.abs(x / width - 0.5) * 2)
        drawFish(ctx, f.color, phase + time * (10 - depth * 3) + f.offset * 0.06)
        ctx.restore()
      }
    }

    const tick = (now: number) => {
      if (now - last >= 32) {
        const dt = last ? Math.min(0.07, (now - last) / 1000) : 0
        elapsed.current += dt
        last = now
        draw(dt)
      }
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      if (!visible || document.hidden) return
      last = 0
      if (paused || reduced.matches) draw(0)
      else frame = requestAnimationFrame(tick)
    }
    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const ratio = Math.min(window.devicePixelRatio, width > 1200 ? 1.5 : 2)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.min(38, Math.round(width / 57) + 6)
      const lowerCount = Math.round(count * 0.72)
      if (fish.current.length !== count + lowerCount) {
        fish.current = [...school(count, 1), ...school(lowerCount, -1)]
      }
      if (visible && !document.hidden) draw(0)
    })
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const follow = (event: PointerEvent) => {
      if (visible && event.pointerType !== 'touch') pointer = event
    }
    const leave = () => { pointer = null }
    resize.observe(canvas)
    observer.observe(canvas)
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    window.addEventListener('pointermove', follow, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      window.removeEventListener('pointermove', follow)
      document.removeEventListener('pointerleave', leave)
    }
  }, [paused])

  return <canvas className="shoal" ref={ref} aria-hidden="true"
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
}
