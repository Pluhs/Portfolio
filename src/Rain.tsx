import { useEffect, useRef, useState } from 'react'

export function Rain({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  const [drops] = useState(() => Array.from({ length: 320 }, () => ({
    x: Math.random(), y: Math.random(), depth: Math.random(),
  })))

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let visible = false
    let frame = 0
    let previous = 0

    const draw = () => {
      const { width, height } = canvas
      if (!width || !height) return
      const scale = Math.max(0.6, Math.min(1.2, width / 720))
      const count = Math.min(drops.length, width * height / (1600 * scale))
      const time = elapsed.current
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < count; i++) {
        const drop = drops[i]
        const depth = drop.depth
        if (i % 5 === 0) {
          // Beads on the glass catch, then slide, leaving a thin wet trail.
          const phase = time * (0.5 + depth) + drop.x * 10
          const slide = phase - Math.sin(phase)
          const x = Math.floor(drop.x * width)
          const y = Math.floor((drop.y * height + slide * 7 * scale) % (height + 22))
          const length = Math.round((11 - 9 * Math.cos(phase)) * scale)
          ctx.fillStyle = '#7bdfff'
          ctx.globalAlpha = 0.21
          ctx.fillRect(x, y - length, 1, length)
          ctx.fillRect(x - 1, y, 3, 2)
          ctx.fillStyle = '#d6faff'
          ctx.globalAlpha = 0.55 + 0.28 * Math.sin(phase * 3)
          ctx.fillRect(x, y, 1, 2)
          continue
        }

        // Nearer rain moves faster and makes a longer, brighter stepped streak.
        const travel = time * (170 + 320 * depth) * scale
        const x = Math.floor((width * (1 + drop.x) - (travel * 0.11) % width) % width)
        const y = Math.floor((drop.y * height + travel) % (height + 28))
        const step = Math.round((2 + 6 * depth) * scale)
        const opacity = 0.19 + 0.47 * depth
        ctx.fillStyle = depth > 0.75 ? '#a5edff' : '#58c5f4'
        ctx.globalAlpha = opacity
        ctx.fillRect(x, y, depth > 0.86 ? 2 : 1, step)
        ctx.globalAlpha = opacity * 0.65
        ctx.fillRect(x + 1, y - step, 1, step)
        ctx.globalAlpha = opacity * 0.32
        ctx.fillRect(x + 2, y - step * 2, 1, step)
      }
    }

    const tick = (now: number) => {
      if (now - previous >= 32) {
        if (previous) elapsed.current += Math.min(80, now - previous) / 1000
        previous = now
        draw()
      }
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      if (!visible || document.hidden) return
      previous = 0
      if (paused) draw()
      else frame = requestAnimationFrame(tick)
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const size = new ResizeObserver(() => {
      // A single pixel per CSS pixel is intentional for the stepped artwork.
      if (canvas.width !== canvas.clientWidth) canvas.width = canvas.clientWidth
      if (canvas.height !== canvas.clientHeight) canvas.height = canvas.clientHeight
      if (visible && !document.hidden) draw()
    })
    visibility.observe(canvas)
    size.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    return () => {
      cancelAnimationFrame(frame)
      visibility.disconnect()
      size.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [drops, paused])

  return <canvas className="rainfall" ref={ref} aria-hidden="true" />
}
