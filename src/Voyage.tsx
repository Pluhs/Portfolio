import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Shoal } from './Shoal'
import { Spray } from './Spray'

const tide = import.meta.env.BASE_URL + 'tide/'
type Scene = { children: ReactNode, paused: boolean }
const clamp = (v: number) => Math.max(0, Math.min(1, v))

// Tie depth planes to actual positions. Anchor navigation, scroll restoration and
// expanding the project descriptions all work with native browser scrolling.
function useDepth(paused: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const harbour = ref.current
    if (!harbour || paused) return
    const sea = document.querySelector<HTMLElement>('.below-water')!
    const whale = sea.querySelector<HTMLElement>('.desk-print')!
    const more = sea.querySelector<HTMLElement>('#more-projects')!
    let raf = 0
    function paint() {
      raf = 0
      const surface = harbour!.getBoundingClientRect()
      const below = more.getBoundingClientRect()
      const height = window.innerHeight
      const progress = clamp(-surface.top / surface.height)
      const entry = clamp((height - below.top) / (height * .64))
      const exit = clamp(-below.bottom / height + .75)
      harbour!.style.setProperty('--pass', progress.toFixed(4))
      sea.style.setProperty('--dive', clamp(1 - surface.bottom / height).toFixed(4))
      whale.style.setProperty('--swim', ((1 - entry) ** 2 * 26 - exit * 3).toFixed(3) + '%')
    }
    function refresh() { if (!raf) raf = requestAnimationFrame(paint) }
    const resize = new ResizeObserver(refresh)
    resize.observe(harbour)
    resize.observe(sea)
    window.addEventListener('scroll', refresh, { passive: true })
    window.addEventListener('resize', refresh)
    paint()
    return () => {
      resize.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', refresh)
      window.removeEventListener('resize', refresh)
      harbour.style.removeProperty('--pass')
      sea.style.removeProperty('--dive')
      whale.style.removeProperty('--swim')
    }
  }, [paused])
  return ref
}

function Gulls() {
  return (
    <div className="gulls" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6].map(i => (
        <svg key={i} viewBox="0 0 68 30" fill="currentColor">
          <path d="M34 19Q28 6 19 6Q9 2 0 6Q14 5 21 13L32 23Z" />
          <path d="M32 20Q38 5 51 5L68 2Q60 7 52 9L36 22Z" />
          <path d="M27 20Q33 16 40 19L44 22L36 21Q31 27 26 20Z" />
        </svg>
      ))}
    </div>
  )
}

function PaperBoat({ paused }: { paused: boolean }) {
  const [jumping, jump] = useState(false)
  useEffect(() => { if (paused) jump(false) }, [paused])
  return (
    <div className="skiff-track">
      <button type="button" className="skiff" aria-label="Make the paper boat jump" disabled={paused}
        title="Jump the wave" data-jump={jumping} onClick={() => jump(true)}
        onAnimationEnd={event => { if (event.animationName === 'leap') jump(false) }}>
        <svg viewBox="0 0 132 94" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" aria-hidden="true">
          <path d="M67 12v44" />
          <path fill="#ff4527" d="M67 10Q59 5 52 9T35 8L41 17L35 23Q45 27 52 22T67 21Z" />
          <path d="M4 53l63-19 61 19-33 30H31Z" fill="#c7cddb" />
          <path d="M24 72l43-43 39 43Z" fill="#fdf7e7" />
          <path d="M67 29l-1 47 35-7Z" fill="#c2d9e7" />
          <path d="M4 53l64 12 60-12-30 32H32Z" fill="#fff8e9" />
          <path d="M4 53l64 12-36 20Z" fill="#f05a30" />
          <path d="M32 85l36-20 30 20Z" fill="#f4e5c7" />
          <path d="M33 80 18 63m15 12-8-10m11 7-6-6m51 0 37-8" strokeWidth=".85" />
        </svg>
      </button>
    </div>
  )
}

export function Harbour({ children, paused }: Scene) {
  const ref = useDepth(paused)
  return (
    <div ref={ref} className="panorama harbour">
      <div className="waterfront" aria-hidden="true">
        <img src={tide + 'port.webp'} width="2172" height="724" alt="" fetchPriority="high" />
      </div>
      {children}
      <Gulls />
      <div className="breakers">
        <img className="swell" src={tide + 'surf.webp'} width="2172" height="724" alt="" fetchPriority="high" />
        <Spray paused={paused} />
        <PaperBoat paused={paused} />
        <img className="whitecap" src={tide + 'surf.webp'} width="2172" height="724" alt="" />
      </div>
    </div>
  )
}

export function BelowWater({ paused, children }: Scene) {
  return (
    <div className="after-dark below-water">
      <div aria-hidden="true" className="light-shafts"><i /><i /><i /></div>
      <Shoal paused={paused} />
      <Spray paused={paused} submerged />
      {children}
      <div className="reef" aria-hidden="true">
        <img src={tide + 'reef.webp'} width="1536" height="1024" alt="" loading="lazy" />
        <img src={tide + 'reef.webp'} width="1536" height="1024" alt="" loading="lazy" />
      </div>
    </div>
  )
}

export function Lighthouse() {
  return (
    <div className="lighthouse" aria-hidden="true">
      <img src={tide + 'beacon.webp'} alt="" width="2060" height="763" loading="lazy" />
      <div className="lantern"><div /></div>
      <i /><i /><i />
    </div>
  )
}
