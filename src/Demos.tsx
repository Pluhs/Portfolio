import { useEffect, useState } from 'react'
import './demos.css'

const bolt = 'M18 2 5 18h10l-1 12 13-17H17z'
const queuePhases = [
  {
    label: 'Online',
    icon: bolt,
    detail: 'Worker 01 is processing a job and renewing its lease.',
  },
  {
    label: 'Offline',
    icon: 'm7 7 18 18M25 7 7 25',
    detail: 'Worker 01 crashed. Its heartbeat stopped and its lease expired.',
  },
  {
    label: 'Retrying',
    icon: bolt,
    detail: 'The job returned to the queue. Worker 02 picked it up.',
  },
  {
    label: 'Recovered',
    icon: 'm4 16 8 8L28 8',
    detail: 'Worker 02 finished the job. The queue recorded one completion.',
  },
]

export function AsyncraDemo() {
  const [phase, setPhase] = useState(0)
  const { label, icon, detail } = queuePhases[phase]
  const recovering = phase === 1 || phase === 2

  useEffect(() => {
    if (!recovering) return
    const timer = window.setTimeout(() => setPhase(phase + 1), 2200)
    return () => window.clearTimeout(timer)
  }, [phase, recovering])

  return (
    <div className="queue-demo" data-phase={label}>
      <div className="queue-demo__header">
        Job simulation
        <span>{label}</span>
      </div>
      <div className="queue-demo__path" aria-hidden="true">
        <div>
          <svg viewBox="0 0 32 32">
            <path d="m9 10-6 6 6 6m14-12 6 6-6 6M19 5l-6 22" />
          </svg>
          API
        </div>
        <span />
        <div>
          <svg viewBox="0 0 32 32">
            <ellipse cx="16" cy="7" rx="11" ry="4.5" />
            <path d="M5 7v18c0 6 22 6 22 0V7M5 16c0 6 22 6 22 0" />
          </svg>
          PostgreSQL
        </div>
        <span />
        <div>
          <svg viewBox="0 0 32 32">
            <path d={icon} />
          </svg>
          Worker {phase < 2 ? '01' : '02'}
        </div>
      </div>
      <div className="queue-demo__result">
        <p role="status">{detail}</p>
        <button type="button" disabled={recovering} onClick={() => setPhase(1)}>
          {recovering ? 'Recovering…' : 'Crash a worker'}
        </button>
      </div>
    </div>
  )
}

const pipeline = [
  {
    name: 'Bronze',
    title: 'Import and profile the data',
    detail: 'I helped stream large CSV and Excel files, adding progress updates and size limits so the app stayed responsive.',
  },
  {
    name: 'Silver',
    title: 'Reapply a cleaning plan',
    detail: 'I worked on validation, caching and error handling so teams could repeat a cleaning step and keep the original data intact.',
  },
  {
    name: 'Gold',
    title: 'Train and compare models',
    detail: 'I made training progress survive a refresh, packaged workspaces for sharing and added quality checks before the demo.',
  },
]

export function TeamPhoto({ taped = false }: { taped?: boolean }) {
  const photo = (
    <img
      src={`${import.meta.env.BASE_URL}aeroml-team.jpg`}
      alt="The AeroML capstone team presenting their work at Concordia"
      width="1086"
      height="724"
      loading="lazy"
    />
  )
  if (!taped) return photo

  return (
    <figure className="team-photo">
      {photo}
      <figcaption>Our AeroML team at Concordia</figcaption>
    </figure>
  )
}

export function AeroDemo({ taped = false }: { taped?: boolean }) {
  const [step, setStep] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(() => {
      if (step === pipeline.length - 1) setRunning(false)
      else setStep(step + 1)
    }, 2500)
    return () => window.clearTimeout(timer)
  }, [running, step])

  return (
    <div className="aero-demo">
      <TeamPhoto taped={taped} />
      <div className="aero-demo__steps" role="group" aria-label="AeroML pipeline stages">
        {pipeline.map(({ name }, index) => (
          <button
            type="button"
            key={name}
            aria-pressed={step === index}
            onClick={() => {
              setRunning(false)
              setStep(index)
            }}
          >
            <span>0{index + 1}</span> {name}
          </button>
        ))}
      </div>
      <div className="aero-demo__description" role="status">
        {pipeline.map(({ name, title, detail }, index) => (
          <div key={name} aria-hidden={index !== step}>
            <strong>{title}</strong>
            <p>{detail}</p>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="aero-demo__play"
        disabled={running}
        onClick={() => {
          setStep(0)
          setRunning(true)
        }}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1 15 8 3 15Z" /></svg>
        {running ? 'Pipeline running…' : 'Run the pipeline'}
      </button>
    </div>
  )
}
