import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Arrow } from './Icons'
import { AtlasGallery } from './AtlasGallery'
import { AeroDemo, AsyncraDemo } from './Demos'
import { ProjectPrint } from './ProjectPrint'
import './work.css'

const atlasURL = import.meta.env.VITE_ATLASML_WEBSITE_URL?.trim()
const assets = import.meta.env.BASE_URL

const projects = [
  {
    id: 'atlasml' as const,
    name: 'AtlasML',
    openLabel: 'View screenshots',
    icon: 'atlasml-icon.webp',
    media: <AtlasGallery />,
    summary: (
      <>
        <p>I’m building a desktop app for training machine learning models on tabular data.</p>
        <p>Trace a prediction back to the model, cleaning steps, and dataset behind it. Your data stays local unless you export it.</p>
      </>
    ),
    description: (
      <>
        <p>I’m building a desktop app for training machine learning models on tabular data.</p>
        <p>You can trace a prediction back to the model, cleaning steps, and dataset that produced it. Everything stays on your machine unless you export it.</p>
      </>
    ),
    stack: ['Electron', 'React', 'Spring Boot', 'PostgreSQL', 'Python', 'XGBoost', 'LightGBM', 'CatBoost'],
    action: atlasURL
      ? <a href={atlasURL} target="_blank" rel="noreferrer">Visit AtlasML <Arrow /></a>
      : <span className="project-status">Website in progress</span>,
  },
  {
    id: 'asyncra' as const,
    name: 'Asyncra',
    openLabel: 'Try the simulation',
    media: <AsyncraDemo />,
    summary: (
      <>
        <p>What happens when a worker crashes halfway through a job?</p>
        <p>I built a Postgres queue that lets another worker take over when a lease expires. It guards against recording the same job twice.</p>
        <p>With 16 workers and 76,000 jobs, my local benchmark hit a median of <strong>874 jobs per second.</strong></p>
      </>
    ),
    description: (
      <>
        <p>If a worker crashes halfway through a job, how can another worker finish it safely?</p>
        <p>I built a Postgres job runner to find out. Workers renew a lease while they work. When a lease expires, the queue can retry the job and guard against duplicate completion.</p>
        <p><strong>874 jobs per second</strong> was the median in a local benchmark with 76,000 jobs and 16 workers.</p>
      </>
    ),
    stack: ['Spring Boot', 'PostgreSQL', 'TypeScript', 'React', 'SSE'],
    action: <a href="https://asyncra.vercel.app" target="_blank" rel="noreferrer">Open live console <Arrow /></a>,
  },
  {
    id: 'aeroml' as const,
    name: 'AeroML',
    openLabel: 'Explore the pipeline',
    icon: 'aeroml-logo.png',
    media: <AeroDemo />,
    summary: (
      <>
        <p>I co-led a team of more than ten engineers building a desktop machine learning app for manufacturing at Pratt &amp; Whitney Canada.</p>
        <p>We cut model development time from weeks to minutes and reduced mean absolute error by <strong>38.2%</strong> against the internal baseline.</p>
        <p>This capstone led me to build <a href="#atlasml">AtlasML</a>.</p>
      </>
    ),
    description: (
      <>
        <p>I co-led a team of more than ten engineers on a desktop machine learning app for a Pratt &amp; Whitney Canada manufacturing use case.</p>
        <p>Our model reduced mean absolute error by <strong>38.2%</strong> against the internal baseline. The workflow cut model development time from weeks to minutes.</p>
        <p>This capstone led me to build <a href="#atlasml">AtlasML</a>.</p>
      </>
    ),
    stack: ['FastAPI', 'Python', 'React', 'Electron', 'DuckDB', 'PyArrow', 'SQLite'],
    action: <Contributions />,
  },
  {
    id: 'sgtv' as const,
    name: 'SGTV App',
    openLabel: 'View artwork',
    media: (
      <div className="sgtv-art">
        <img src={`${assets}sgtv.webp`} alt="Illustrated Secret Garden TV character" width="1000" height="1000" />
      </div>
    ),
    summary: (
      <>
        <p>I’m the volunteer technical lead for Secret Garden TV’s children’s streaming app.</p>
        <p>We’re exploring how kids can interact with the characters and stories they watch. I’m planning video playback, sign-in, and cloud infrastructure with the team.</p>
      </>
    ),
    description: (
      <>
        <p>I’m the volunteer technical lead for Secret Garden TV’s children’s streaming app.</p>
        <p>We’re exploring ways for children to interact with the characters and stories they see on screen. I’m working with the team to define what we need for video playback, authentication, and cloud infrastructure.</p>
      </>
    ),
    stack: ['Product direction', 'Cloud architecture', 'Video streaming', 'Full-stack delivery'],
    action: <span className="project-status">In development</span>,
  },
]

const contributions = [
  ['Background jobs', 'I built a job registry and notifications so training progress survived page changes and refreshes.'],
  ['Delivery pipeline', 'I set up Dockerfiles, Compose, and local and Codespaces connectivity. I consolidated CI workflows and automated quality and security checks.'],
  ['Desktop app', 'I worked on Electron startup, backend health checks, installer reliability, offline behaviour, and error messages.'],
  ['Data ingestion', 'I helped optimize DuckDB imports with streaming, progress updates, size limits, and direct local file access with a browser fallback.'],
  ['Model history', 'I integrated training with MLflow and built tools to review models and either continue a training history or start a new branch.'],
  ['Portable workspaces', 'I packaged experiment artifacts with workspace exports, moved large exports into background jobs, and added downloadable AI critique notebooks.'],
  ['Release quality', 'I integrated SonarCloud and Codecov, raised backend coverage to 90%, and improved secret scanning and checks for inference and caching errors.'],
]

function Contributions() {
  return (
    <details className="contributions">
      <summary>My contributions <span className="plus" aria-hidden="true" /></summary>
      <ul>
        {contributions.map(([name, detail]) => <li key={name}><strong>{name}</strong>{detail}</li>)}
      </ul>
    </details>
  )
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="stack" aria-label="Tools and areas of work">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  )
}

function projectFromHash() {
  return projects.findIndex(project => project.id === location.hash.slice(1))
}

type Project = typeof projects[number]

function ProjectTitle({ project }: { project: Project }) {
  return (
    <h3>
      {project.icon && <img src={assets + project.icon} alt="" />}
      {project.name}
    </h3>
  )
}

function Postmark({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 180 98" className="postmark" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="48" cy="49" r="45" />
        <circle cx="48" cy="49" r="29" />
        <path id="stamp-rim" d="M11 49a37 37 0 1 1 74 0a37 37 0 1 1-74 0" stroke="none" />
        {[32, 43, 54, 65].map(y => <path key={y} d={`M87 ${y}q12 -8 23 0t23 0t23 0t23 0`} />)}
      </g>
      <text fill="currentColor" fontSize="10" letterSpacing="2.25" dy="3"><textPath href="#stamp-rim" startOffset="1%">MONTRÉAL • QC • MONTRÉAL • QC •</textPath></text>
      <text x="48" y="58" textAnchor="middle" fontSize="26" fill="currentColor">0{index + 1}</text>
    </svg>
  )
}

type PrintKind = 'stamp' | 'ticket'

function Ticket({ project }: { project: Project }) {
  return (
    <span className="ticket" aria-hidden="true">
      <span className="ticket-face">
        <ProjectPrint id={project.id} />
        <span className="ticket-stub">
          <b>0{projects.indexOf(project) + 1}</b>
          <span>Montréal</span>
          <i />
        </span>
      </span>
    </span>
  )
}

function IllustratedProject({ project, print, turn }: { project: Project, print?: PrintKind, turn: (step: number) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const drag = useRef<number | null>(null)
  const swiped = useRef(false)
  const [showDemo, setShowDemo] = useState(false)
  const { id, name, openLabel } = project
  function open() {
    if (id !== 'atlasml') setShowDemo(true)
    dialog.current?.showModal()
  }

  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (!print) return
    const cover = event.currentTarget
    const rect = cover.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    cover.style.setProperty('--pitch', `${-15 * y}deg`)
    cover.style.setProperty('--yaw', `${18 * x}deg`)
    if (drag.current !== null) cover.style.setProperty('--pull', `${(event.clientX - drag.current) * .4}px`)
  }

  function release({ currentTarget }: PointerEvent<HTMLButtonElement>) {
    drag.current = null
    for (const key of ['--pull', '--pitch', '--yaw']) currentTarget.style.removeProperty(key)
  }

  return (
    <>
      <button className="cover-art" aria-label={`${name} — ${openLabel}`} aria-haspopup="dialog"
        onPointerMove={tilt} onPointerCancel={release} onPointerLeave={release}
        onPointerDown={e => {
          if (!print || !e.isPrimary || e.button !== 0) return
          e.currentTarget.setPointerCapture(e.pointerId)
          swiped.current = false
          drag.current = e.clientX
        }}
        onPointerUp={e => {
          const delta = e.clientX - (drag.current ?? e.clientX)
          release(e)
          if (print && Math.abs(delta) > 55) {
            swiped.current = true
            turn(delta < 0 ? 1 : -1)
          }
        }}
        onClick={e => { if (e.detail === 0 || !swiped.current) open() }}>
        {print === 'ticket' ? <Ticket project={project} /> : print === 'stamp' ? <span className="postage">
          <span className="postage-face">
            <ProjectPrint id={id} />
            <Postmark index={projects.indexOf(project)} />
          </span>
        </span> : <ProjectPrint id={id} />}
      </button>
      <div className="project-info">
        <ProjectTitle project={project} />
        {project.summary}
        <Stack items={project.stack} />
        <div className="project-actions">
          <button className="open-project pill" aria-haspopup="dialog" onClick={open}>{openLabel} <Arrow /></button>
          {(id !== 'atlasml' || atlasURL) && project.action}
        </div>
      </div>
      {id === 'atlasml' ? <AtlasGallery dialogRef={dialog} /> : (
        <dialog className="project-dialog" ref={dialog} aria-label={`${name} — ${openLabel}`}
          onClose={() => setShowDemo(false)}
          onClick={event => {
            if (event.target === event.currentTarget) dialog.current?.close()
          }}>
          <div className="project-dialog-bar">
            <strong>{name}</strong>
            <button className="close-project" aria-label="Close project" onClick={() => dialog.current?.close()}>
              <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 4l16 16M20 4 4 20" />
              </svg>
            </button>
          </div>
          {showDemo && (id === 'aeroml' && print === 'ticket' ? <AeroDemo taped /> : project.media)}
        </dialog>
      )}
    </>
  )
}

export function Work({ illustrated = false, print }: { illustrated?: boolean, print?: PrintKind }) {
  const [active, setActive] = useState(() => Math.max(0, projectFromHash()))
  const tablist = useRef<HTMLDivElement>(null)
  const project = projects[active]

  useEffect(() => {
    function followHash() {
      const index = projectFromHash()
      if (index !== -1) setActive(index)
      else if (location.hash === '#work' || !location.hash) setActive(0)
    }
    window.addEventListener('hashchange', followHash)
    return () => window.removeEventListener('hashchange', followHash)
  }, [])

  function choose(index: number) {
    const next = (index + projects.length) % projects.length
    const hash = '#' + projects[next].id
    if (hash !== location.hash) history.pushState(null, '', hash)
    setActive(next)
    const tabs = tablist.current
    // Reveal the result when the user reaches the controls at the bottom of a screen.
    if (tabs && tabs.getBoundingClientRect().bottom > window.innerHeight * .5) {
      document.getElementById('work')?.scrollIntoView()
    }
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    const last = projects.length - 1
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? last
      : (index + (event.key === 'ArrowRight' ? 1 : -1) + projects.length) % projects.length
    tablist.current?.querySelectorAll('button')[next].focus()
    choose(next)
  }

  return (
    <section className="shell section work" id="work" aria-labelledby="work-heading"
      data-project={illustrated ? project.id : undefined}>
      {projects.map(item => <span className="project-anchor" key={item.id} id={item.id} />)}
      <div className="work-heading">
        <h2 id="work-heading">Selected work<sup>(0{projects.length})</sup></h2>
        <button aria-label="Previous project" onClick={() => choose(active - 1)}><Arrow direction="left" /></button>
        <button aria-label="Next project" onClick={() => choose(active + 1)}><Arrow direction="right" /></button>
      </div>
      <div className="tabs" role="tablist" ref={tablist} aria-label="Selected projects">
        {projects.map((item, index) => (
          <button key={item.id} id={`tab-${item.id}`} role="tab"
            aria-controls="project-panel" aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => choose(index)} onKeyDown={event => navigate(event, index)}>
            <span>0{index + 1}</span>{item.name}
          </button>
        ))}
      </div>
      <div key={project.id} role="tabpanel" tabIndex={0} id="project-panel"
        aria-labelledby={`tab-${project.id}`} className="project">
        {illustrated ? <IllustratedProject project={project} print={print} turn={step => choose(active + step)} /> : <>
          {project.media}
          <div className="project-info">
            <ProjectTitle project={project} />
            {project.description}
            <Stack items={project.stack} />
            {project.action}
          </div>
        </>}
      </div>
    </section>
  )
}

const moreProjects = [
  {
    name: 'ConUMaps',
    label: 'Campus navigation',
    description: 'My team at Concordia built a campus app that connects indoor and outdoor routes, shuttle data, calendars, and multi-stop planning. After the course I kept refining the routing, simplifying the architecture, and making the app easier to run.',
    stack: ['React Native', 'Expo', 'Flask', 'Mapbox', 'Google Calendar'],
  },
  {
    name: 'SEED',
    label: 'Job search tools',
    description: 'I started SEED, formerly MapleLaunch, to find job openings, score their fit, tailor application documents, and track applications in one place. Development is paused.',
    stack: ['Next.js', 'Spring Boot', 'Supabase', 'Python', 'Electron'],
  },
  {
    name: 'YTtoMedia',
    label: 'Desktop media utility',
    description: 'My YouTube downloader checks available audio and video formats, queues multiple downloads, and reports their progress. I bundled yt-dlp and FFmpeg so the app runs on macOS and Windows without extra setup.',
    stack: ['Electron', 'Node.js', 'yt-dlp', 'FFmpeg', 'GitHub Actions'],
  },
]

export function MoreProjects() {
  return (
    <section className="shell section more" id="more-projects" aria-labelledby="more-heading">
      <ProjectList />
    </section>
  )
}

export function ProjectList({ exclusive = false, numbered = false }: { exclusive?: boolean, numbered?: boolean }) {
  return (
    <>
      <h2 id="more-heading">More projects{numbered && <sup>(0{moreProjects.length})</sup>}</h2>
      {moreProjects.map((item, index) => (
        <details key={item.name} name={exclusive ? 'side-projects' : undefined}>
          <summary>
            {numbered && <span className="project-number" aria-hidden="true">0{index + 1}</span>}
            <strong>{item.name}</strong>
            <span>{item.label}</span>
            <span className="plus" aria-hidden="true" />
          </summary>
          <div>
            <p>{item.description}</p>
            <Stack items={item.stack} />
          </div>
        </details>
      ))}
    </>
  )
}
