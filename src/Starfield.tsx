import { useEffect, useRef } from 'react'

const palette = ['#fff5d5', '#ffb896', '#ffcc66', '#a6b4ff', '#92dcfa']

function makeStars(width: number, height: number) {
  // Keep the constellation stable across resizes and pause/resume.
  let seed = 11735
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const count = Math.min(260, Math.max(45, Math.round(width * height / 6500)))
  return Array.from({ length: count }, () => {
    const x = random()
    const y = 0.115 + random() * 0.63
    const behindText = x < (width < 700 ? 0.77 : 0.55) && y < 0.68
    return {
      x: Math.round(x * width),
      y: Math.round(y * height),
      color: palette[Math.floor(random() * palette.length)],
      size: random() < 0.42 ? 1 : 2,
      glint: random() < 0.11 && !behindText,
      opacity: behindText ? 0.33 : 0.9,
      speed: 0.9 + random() * 1.7,
      phase: random() * Math.PI * 2,
    }
  })
}

function drawMeteor(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  const flight = (time + 6) / 8
  const progress = (flight % 1) * 6
  if (progress >= 1) return

  const alternate = Math.floor(flight) % 2
  const pixel = width < 700 ? 2 : 3
  const startX = Math.round(width * (0.96 - alternate * 0.15))
  const startY = Math.round(height * (0.14 + alternate * 0.12))
  const travel = Math.min(width * 0.31, height * 0.78)
  const head = Math.floor(progress * travel / pixel)
  const tail = Math.round(travel * 0.36 / pixel)
  const brightness = Math.min(1, progress * 8, (1 - progress) * 3)

  // Steps of two across and one down keep the streak on the pixel grid.
  for (let i = 0; i < tail && i <= head; i++) {
    const x = startX - (head - i) * pixel
    const y = startY + Math.floor((head - i) / 2) * pixel
    const strength = 1 - i / tail
    ctx.globalAlpha = strength ** 2 * brightness
    ctx.fillStyle = i < 3 ? '#fff5d5' : strength > 0.65 ? '#ffcc66' : '#ffb896'
    ctx.fillRect(x, y, pixel, i < 3 ? pixel * 2 : pixel)
  }
}

export function Starfield({ paused }: { paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    let stars: ReturnType<typeof makeStars> = []
    let frame = 0
    let previous = 0
    let visible = false

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (const { x, y, size, color, speed, phase, opacity, glint } of stars) {
        const light = 0.65 + 0.35 * Math.sin(elapsed.current * speed + phase)
        ctx.fillStyle = color
        ctx.globalAlpha = light * opacity
        if (glint) {
          const radius = size * (light > 0.84 ? 3 : 2)
          ctx.fillRect(x - radius, y, radius * 2 + size, size)
          ctx.fillRect(x, y - radius, size, radius * 2 + size)
          if (light > 0.84) ctx.fillRect(x - 1, y - 1, size + 2, size + 2)
        } else {
          ctx.fillRect(x, y, size, size)
        }
      }
      drawMeteor(ctx, width, height, elapsed.current)
    }

    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const dpr = Math.min(2, window.devicePixelRatio)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      stars = makeStars(width, height)
      draw()
    })
    const animate = (now: number) => {
      if (now - previous >= 32) {
        if (previous) elapsed.current += Math.min(100, now - previous) / 1000
        previous = now
        draw()
      }
      frame = requestAnimationFrame(animate)
    }
    const updatePlayback = () => {
      cancelAnimationFrame(frame)
      previous = 0
      if (visible && !document.hidden && !paused) frame = requestAnimationFrame(animate)
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updatePlayback()
    })
    resize.observe(canvas)
    visibility.observe(canvas)
    document.addEventListener('visibilitychange', updatePlayback)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility.disconnect()
      document.removeEventListener('visibilitychange', updatePlayback)
    }
  }, [paused])

  return <canvas className="starfield" ref={canvasRef} aria-hidden="true" />
}
