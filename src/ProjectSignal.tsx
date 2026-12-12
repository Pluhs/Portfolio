import './studio-monitor.css'

export function ProjectSignal() {
  return (
    <svg className="project-signal" display="none" aria-hidden="true" viewBox="0 0 64 44"
      fill="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <g className="signal-route" display="none">
        <circle cx="8" cy="34" r="4" />
        <path fill="none" stroke="currentColor" strokeWidth="3" pathLength="1"
          d="M8 34H17Q22 34 22 29V14Q22 9 27 9H30Q35 9 35 14V22Q35 27 40 27H52" />
        <path fillRule="evenodd"
          d="M52 27Q43 17 43 12a9 9 0 1 1 18 0Q61 17 52 27ZM55.5 12a3.5 3.5 0 1 0-7 0 3.5 3.5 0 1 0 7 0" />
      </g>
      <g className="signal-seed" display="none">
        <ellipse cx="32" cy="39" rx="5" ry="2.5" />
        <g>
          <path fill="none" stroke="currentColor" strokeWidth="3" d="M32 38V26Q32 18 41 13M32 31Q31 25 23 21" />
          <path d="M36 18Q36 3 55 3Q53 20 36 18ZM29 25Q12 27 9 12Q27 11 29 25Z" />
        </g>
      </g>
      <g className="signal-audio" display="none" stroke="currentColor" strokeWidth="6" strokeLinecap="butt">
        <path d="M8 39V21" />
        <path d="M20 39V10" />
        <path d="M32 39V4" />
        <path d="M44 39V16" />
        <path d="M56 39V10" />
      </g>
    </svg>
  )
}
