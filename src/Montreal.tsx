import { useEffect, useRef, type ReactNode } from 'react'
import { MetroTrain } from './MetroTrain'
import { Fireworks } from './Fireworks'

const assets = import.meta.env.BASE_URL + 'metro/'

function Clouds() {
  return (
    <div className="city-clouds" aria-hidden="true">
      {[0, 1, 2, 3].map(i => (
        <svg key={i} viewBox="0 0 320 62" fill="currentColor">
          <path d="M0 49Q20 44 57 45Q62 38 81 39Q88 18 114 24Q142 -11 178 18Q200 11 219 37Q245 34 250 46L320 49Z" />
          <path d="M67 57 Q111 53 134 57Z M170 60Q221 55 287 60Z M259 39Q275 27 290 39Z" />
        </svg>
      ))}
    </div>
  )
}

function Neighbourhood() {
  return (
    <div className="plateau" aria-hidden="true">
      <img alt="" width="2172" height="724" fetchPriority="high" src={assets + 'city.webp'} />
      <svg viewBox="0 0 2172 724" preserveAspectRatio="none" fill="#ffce65">
        {/* Point lights on the distant towers and the windows of the turret. */}
        {[[15,338,7],[160,297,5],[390,377,8],[457,418,6],[280,423,4],[562,445,4]].map(([x,y,n]) =>
          <g key={x} transform={`translate(${x} ${y})`}>
            {Array.from({ length: n * 5 }, (_,i) => (i * 7 + x) % 11 < 4 &&
              <rect key={i} x={(i % 5) * 12} y={Math.floor(i / 5) * 13} width="6" height="4" />)}
          </g>)}
        <g opacity=".82">
          <path d="M1809 269l33 -6v48l-33 6ZM1810 324l32 -6v50l-32 5ZM1879 265l18 4v44l-18 -4Z" />
          <path d="M1808 482l34 -5v54l-34 5ZM1808 542l34 -4v56l-34 4Z" />
          <path d="M2023 296l25 -6v30l-25 5ZM2070 289l14 -3v31l-14 3ZM2077 506l27 -3v44l-27 3Z" />
        </g>
        <circle cx="1324" cy="224" r="4" fill="#ff4d36" />
      </svg>
    </div>
  )
}

export function Plateau({ children, paused }: { children: ReactNode, paused: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const scene = ref.current
    if (!scene || paused) return
    let frame = 0
    const update = () => {
      frame = 0
      const { height, top } = scene.getBoundingClientRect()
      scene.style.setProperty('--pass', Math.max(0, Math.min(1, -top / height)).toFixed(4))
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update) }
    const resize = new ResizeObserver(queue)
    resize.observe(scene)
    window.addEventListener('scroll', queue, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', queue)
      resize.disconnect()
      cancelAnimationFrame(frame)
      scene.style.removeProperty('--pass')
    }
  }, [paused])

  return (
    <div className="panorama city-hero" ref={ref}>
      <Clouds />
      {children}
      <Neighbourhood />
      <MetroTrain paused={paused} />
    </div>
  )
}

// Parallel routes share a scale so their bends and interchange stops line up.
function Lines() {
  return (
    <svg className="connections" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <path id="east" pathLength="1" d="M-120 39H330Q346 39 358 51L382 75Q394 87 410 87H792Q808 87 820 75L873 22Q883 12 899 12H1540" />
        <path id="west" pathLength="1" d="M1540 69H1094Q1080 69 1068 57L1034 23Q1023 12 1009 12H563Q547 12 535 24L501 58Q490 69 476 69H-120" />
        <path id="loop" pathLength="1" d="M-120 54H148Q164 54 176 42L200 18Q210 8 226 8H382Q398 8 410 20L448 58Q459 69 475 69H743Q759 69 771 57L803 25Q815 13 831 13H900Q916 13 928 25L978 75Q990 87 1006 87H1540" />
      </defs>
      <g strokeWidth="8" strokeLinejoin="round" fill="none">
        <use href="#east" stroke="#19c48d" />
        <use href="#west" stroke="#ff7036" />
        <use href="#loop" stroke="#448bff" />
        <g className="trains" stroke="white" strokeLinecap="round">
          <use href="#east" /><use href="#west" /><use href="#loop" />
        </g>
      </g>
      {[[107,39],[260,8],[470,69],[671,12],[689,87],[860,13],[1158,69],[1282,87],[1378,12]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="7" stroke="#101c30" strokeWidth="3" fill="#fff8e4" />
      ))}
    </svg>
  )
}

export function Station({ children }: { children: ReactNode }) {
  return (
    <div className="after-dark station">
      <Lines />
      {children}
    </div>
  )
}

export function Rooftops({ paused }: { paused: boolean }) {
  return (
    <div className="rooftops">
      <img src={assets + 'night.webp'} width="2061" height="763" loading="lazy" alt="A tabby watches the moon rise over Montréal." />
      {!paused && <Fireworks />}
    </div>
  )
}
