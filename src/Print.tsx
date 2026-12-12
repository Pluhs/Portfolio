import { useEffect, useRef, useState, type ReactNode } from 'react'

// Trace the pen strokes individually so the greeting writes in reading order.
export function Greeting() {
  return (
    <g className="greeting" stroke="var(--blue)" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <g transform="translate(556 19) rotate(-6 50 25)" strokeWidth="5">
        <path pathLength="1" d="M25 1 Q14 16 3 39 C11 30 19 20 22 22 S13 46 29 35 C33 33 36 29 38 27" />
        <path pathLength="1" d="M36 30 C52 30 58 14 46 19 C33 24 28 44 48 36 Q56 33 68 20 C64 27 58 39 66 35 Q74 31 82 20 C75 34 66 59 54 59 C45 59 54 42 76 37" />
        <path pathLength="1" d="M111 1 Q101 15 95 27 M90 37 l1-1" strokeWidth="5.6" />
      </g>
      <g strokeWidth="4.5">
        <path pathLength="1" d="M571 73 C558 100 514 91 526 73 C534 62 549 72 536 85 Q522 99 485 96" />
        <path pathLength="1" d="M495 87 L483 96 L496 103" />
      </g>
    </g>
  )
}

type PrintProps = { children: ReactNode, paused: boolean, chroma: boolean, title?: string }

export function Print({ paused, chroma, title, children }: PrintProps) {
  const [alternate, setAlternate] = useState(false)
  const frame = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const button = frame.current!
    const svg = button.querySelector('svg')!
    if (paused) {
      svg.pauseAnimations()
      return
    }
    svg.unpauseAnimations()

    // Keep the focal point in the artwork's 720-unit space across breakpoints.
    // Transforms are interpolated by CSS, without re-rendering the photo in React.
    function aim(event: PointerEvent) {
      if (event.pointerType === 'touch') return
      const rect = button.getBoundingClientRect()
      if (rect.bottom <= 0) return
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height
      const tilt = (v: number) => Math.max(-1, Math.min(1, (v - .5) * 2))
      button.style.setProperty('--dx', String(tilt(x)))
      button.style.setProperty('--dy', String(tilt(y)))
      if (x >= 0 && x <= 1 && y >= 0 && y <= 1) {
        button.style.setProperty('--lens-x', `${720 * x}px`)
        button.style.setProperty('--lens-y', `${720 * y}px`)
        button.style.setProperty('--lens-size', '.95')
      }
    }
    function reset() {
      button.style.removeProperty('--dx')
      button.style.removeProperty('--dy')
      button.style.removeProperty('--lens-size')
    }
    window.addEventListener('pointermove', aim, { passive: true })
    document.addEventListener('pointerleave', reset)
    return () => {
      window.removeEventListener('pointermove', aim)
      document.removeEventListener('pointerleave', reset)
      reset()
    }
  }, [paused])

  return (
    <button ref={frame} className="portrait" type="button" title={title}
      aria-label={chroma ? 'Show Mohammed’s portrait in poster colours with the Montréal skyline'
        : 'Show Mohammed’s graduation portrait in colour with the Montréal skyline'}
      aria-pressed={alternate} onClick={() => setAlternate(!alternate)}>
      {children}
    </button>
  )
}
