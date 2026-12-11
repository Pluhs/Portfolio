import { useEffect, useRef, type PointerEvent } from 'react'

type Drag = { id: number, x: number, y: number, scale: number }

// Both layers use a 1000-unit square. Rotate the cable socket with the pack.
function tether(x: number, y: number, angle: number, time: number, scale = 1) {
  const startX = x + 500 + scale * (330 * Math.cos(angle) + 170 * Math.sin(angle))
  const startY = y + 500 + scale * (330 * Math.sin(angle) - 170 * Math.cos(angle))
  const bend = 485 + 70 * Math.sin(time * 1.1) + y * .35
  return `M${startX} ${startY} C${startX + 210} ${startY - 45} 1020 ${bend} 1160 ${bend}
    C1390 ${bend} 1220 170 1550 190 S2020 440 2800 220`
}

export function Explorer({ paused }: { paused: boolean }) {
  const suit = useRef<HTMLButtonElement>(null)
  const cable = useRef<SVGPathElement>(null)
  const trail = useRef<SVGGElement>(null)
  const drag = useRef<Drag | null>(null)
  const moved = useRef(false)
  const motion = useRef({ time: 0, spin: 1, x: 0, y: 0, vx: 0, vy: 0 })

  useEffect(() => {
    const sprite = suit.current
    const path = cable.current
    const sparks = trail.current?.children
    if (!sprite || !path || !sparks || paused) return

    const state = motion.current
    let frame = 0
    let last = 0
    let pointerX = 0
    let pointerY = 0
    let visible = false

    const animate = (now: number) => {
      const dt = Math.min(.035, (now - last) / 1000)
      last = now
      const spinning = state.spin < 1
      state.time += dt
      state.spin = Math.min(1, state.spin + dt / 1.1)
      if (!drag.current) {
        // A damped spring returns the explorer to its orbit on release.
        state.vx += ((pointerX - state.x) * 58 - state.vx * 8) * dt
        state.vy += ((pointerY - state.y) * 58 - state.vy * 8) * dt
        state.x += state.vx * dt
        state.y += state.vy * dt
      }
      const { time, spin } = state
      const arc = Math.sin(spin * Math.PI)
      // Dip into the distance to give the star room to clear the surrounding text.
      const scale = 1 - arc * .18
      const x = state.x + Math.sin(time * .92) * 30
      const y = state.y + Math.sin(time * 1.4) * 44 - arc * 24
      const roll = spin * spin * (3 - 2 * spin) * 2 * Math.PI
      const angle = roll + .065 * Math.sin(time * 1.23) + state.x * .0006
      sprite.style.transform = `translate3d(${x / 10}%, ${y / 10}%, 0) rotate(${angle}rad) scale(${scale})`
      path.setAttribute('d', tether(x, y, angle, time, scale))

      // Scatter sparks along the arc traced by the star in the explorer's palm.
      if (spinning) {
        for (let i = 0; i < sparks.length; i++) {
          const age = (i + 1) / sparks.length
          const phase = Math.max(0, spin - age * .26)
          const theta = phase * phase * (3 - 2 * phase) * Math.PI * 2 - 2.2
          const radius = (616 + Math.sin(i * 5) * 65 * age) * scale
          const sx = x + 500 + Math.cos(theta) * radius
          const sy = y + 500 + Math.sin(theta) * radius
          const size = Math.sin(spin * Math.PI) * (1 - age * .8)
          sparks[i].setAttribute('transform', `translate(${sx},${sy}) scale(${size})`)
        }
      }
      frame = requestAnimationFrame(animate)
    }

    const follow = (event: globalThis.PointerEvent) => {
      if (!visible || event.pointerType !== 'mouse') return
      pointerX = (event.clientX / innerWidth - .5) * 85
      pointerY = (event.clientY / innerHeight - .5) * 80
    }
    const play = () => {
      cancelAnimationFrame(frame)
      if (!visible || document.hidden) return
      last = performance.now()
      frame = requestAnimationFrame(animate)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      play()
    })
    observer.observe(sprite)
    document.addEventListener('visibilitychange', play)
    window.addEventListener('pointermove', follow)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      drag.current = null
      document.removeEventListener('visibilitychange', play)
      window.removeEventListener('pointermove', follow)
    }
  }, [paused])

  function grab(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || paused) return
    event.currentTarget.setPointerCapture(event.pointerId)
    moved.current = false
    const scale = 1000 / event.currentTarget.offsetWidth
    drag.current = {
      id: event.pointerId, scale,
      x: event.clientX - motion.current.x / scale,
      y: event.clientY - motion.current.y / scale,
    }
    motion.current.vx = motion.current.vy = 0
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const start = drag.current
    if (!start || event.pointerId !== start.id) return
    const x = (event.clientX - start.x) * start.scale
    const y = (event.clientY - start.y) * start.scale
    if (!moved.current && Math.hypot(x - motion.current.x, y - motion.current.y) < 5 * start.scale) return
    moved.current = true
    motion.current.x = Math.max(-385, Math.min(340, x))
    motion.current.y = Math.max(-250, Math.min(310, y))
  }

  return (
    <div className="flight">
      <svg className="tether" viewBox="0 0 1000 1000" fill="none" aria-hidden="true">
        <defs>
          <path ref={cable} id="cable" d={tether(0, 0, 0, 0)} />
          <path id="spark" d="M-5-26H5V-5H26V5H5V26H-5V5H-26V-5H-5Z" />
        </defs>
        <use href="#cable" stroke="#31195a" strokeWidth="21" />
        <use href="#cable" stroke="#cfacde" strokeWidth="11" />
        <use href="#cable" stroke="#ffe1a3" strokeWidth="5" y="-4" />
        <use href="#cable" stroke="#59407e" strokeWidth="13" strokeDasharray="5 30" />
        <g ref={trail}>
          {Array.from({ length: 14 }, (_, i) => (
            <use key={i} href="#spark" transform="scale(0)" fill={i % 2 ? '#ffc65e' : '#fff2cd'} />
          ))}
        </g>
      </svg>
      <button
        ref={suit}
        className="explorer"
        title={paused ? undefined : 'Drag me or tap for a spin'}
        aria-label="Spin the astronaut"
        disabled={paused}
        onPointerDown={grab}
        onPointerMove={move}
        onLostPointerCapture={() => { drag.current = null }}
        onClick={event => {
          if ((!moved.current || event.detail === 0) && motion.current.spin === 1) motion.current.spin = 0
        }}
      >
        <img src={`${import.meta.env.BASE_URL}explorer.webp`} alt="" draggable="false" fetchPriority="high" />
        <span className="nova" aria-hidden="true" />
      </button>
    </div>
  )
}
