import { useEffect, useState } from 'react'
import { MontrealTime } from './MontrealTime'
import { Rain } from './Rain'

const assets = import.meta.env.BASE_URL

function Monitor() {
  const [clock, setClock] = useState(false)
  const action = clock ? 'Show the terminal' : 'Show the Montréal clock'

  return (
    <button type="button" className="monitor" aria-label={action} title={action} onClick={() => setClock(!clock)}>
      {clock ? (
        <span className="desk-clock">Montréal<MontrealTime short /></span>
      ) : (
        <span className="terminal" aria-hidden="true">
          <span>&gt; hello, world</span>
          <span>&gt; npm run dev</span>
          <span>&gt; <b>meow! </b><i /></span>
        </span>
      )}
    </button>
  )
}

function Tabby() {
  const [pets, setPets] = useState(0)
  useEffect(() => {
    if (!pets) return
    const timer = window.setTimeout(() => setPets(0), 3200)
    return () => window.clearTimeout(timer)
  }, [pets])

  return (
    <button type="button" className="tabby" aria-label="Pet the cat" title="Pet the cat"
      onClick={() => setPets(n => n + 1)}>
      <span key={pets} className={pets ? 'kitten purring' : 'kitten'} />
      {pets > 0 && (
        <svg key={-pets} className="affection" viewBox="0 0 11 10" fill="currentColor" aria-hidden="true">
          <path d="M1 1h1V0h2v1h1v1h1V1h1V0h2v1h1v1h1v3h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V2h1Z" />
          <path fill="#fff5cf" d="M2 2h2v1H3v1H2Z" />
        </svg>
      )}
    </button>
  )
}

export function StudioScene({ paused }: { paused: boolean }) {
  const [lit, setLit] = useState(true)
  return (
    <div className="room" data-lit={lit}>
      <img className="desk-art" src={`${assets}studio.webp`} fetchPriority="high" alt="" />
      <img className="desk-art lights-out" src={`${assets}afterhours.webp`} fetchPriority="low" alt="" />
      <Rain paused={paused} />
      <div className="city-lights" aria-hidden="true"><i /><i /><i /></div>
      <svg className="steam" viewBox="0 0 60 140" aria-hidden="true" fill="none" stroke="currentColor">
        <path d="M33 150 C5 112 60 101 30 81 S15 56 36 41 S44 17 30 -6" />
        <path d="M25 150 C49 121 1 96 23 83 S51 63 24 42 S14 10 28 -6" />
      </svg>
      <Monitor />
      <button type="button" className="lamp" aria-label="Desk lamp" aria-pressed={lit}
        title={lit ? 'Turn off the desk lamp' : 'Turn on the desk lamp'} onClick={() => setLit(!lit)} />
      <Tabby />
    </div>
  )
}

export function StudioWindow({ paused }: { paused: boolean }) {
  return (
    <div className="studio-window" aria-hidden="true">
      <img src={`${assets}city-window.webp`} alt="" loading="lazy" />
      <Rain paused={paused} />
    </div>
  )
}
