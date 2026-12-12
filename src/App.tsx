import { useEffect, useRef, useState, type ReactNode } from 'react'
import { MontrealTime } from './MontrealTime'
import { Arrow, Star } from './Icons'
import { Portrait } from './Portrait'
import { Experience } from './Experience'
import { Work, MoreProjects, ProjectList } from './Work'
import { AdventureIntro, MotionToggle, useMotion } from './Adventure'
import { StudioWindow, Tabby } from './Studio'
import { DayStudio, NightProjects, Skyline } from './Story'
import { CityPrint } from './ProjectPrint'
import { DeskPrint } from './DeskPrint'
import { RainSound } from './RainSound'
import { Harbour, BelowWater, Lighthouse } from './Voyage'
import { SeaSound } from './SeaSound'
import { CitySound } from './CitySound'
import { Plateau, Station, Rooftops } from './Montreal'

const EMAIL = 'mohammed.alassad2001@gmail.com'
const preview = new URLSearchParams(location.search).get('test')
const versions = [
  { id: '1', theme: undefined, color: '#f8f8f6' },
  { id: '2', theme: 'expedition', color: '#090e30' },
  { id: '3', theme: 'expedition studio', color: '#07191b' },
  { id: '4', theme: 'edition', color: '#f8f8f6' },
  { id: '5', theme: 'edition chroma', color: '#fff3cd' },
  { id: '6', theme: 'expedition studio studio-sans', color: '#07191b' },
  { id: '7', theme: 'edition story', color: '#f8f8f6' },
  { id: '8', theme: 'edition folio', color: '#f8f8f6' },
  { id: '9', theme: 'edition folio journey voyage', color: '#faf3e3' },
  { id: '10', theme: 'edition folio journey metro', color: '#f6f5eb' },
]
const { id: test, theme, color } = versions.find(v => v.id === preview) ?? versions[versions.length - 1]
const studio = test === '3' || test === '6'
const story = test === '7'
const voyage = test === '9'
const metro = test === '10'
const folio = test === '8' || voyage || metro

function MontrealClock() {
  return (
    <span className="local-time">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" /><path d="M12 5v7l5 2" />
      </svg>
      <MontrealTime />
    </span>
  )
}

function Header({ children }: { children?: ReactNode }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 741px)')
    const close = () => setOpen(false)
    desktop.addEventListener('change', close)
    document.addEventListener('keydown', dismiss)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('keydown', dismiss)
    }
  }, [open])

  return (
    <header
      className="shell header"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <a className="wordmark" href="#top" aria-label="Mohammed Al Assad, back to top" onClick={() => setOpen(false)}>MA<span>.</span></a>
      <span className="location">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd">
          <path d="M12 23S3.7 14.3 3.7 9.3a8.3 8.3 0 1 1 16.6 0C20.3 14.3 12 23 12 23ZM12 4.4a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 1 0 0-9.8Z" />
        </svg>
        Montréal, QC
      </span>
      <MontrealClock />
      <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
        <svg viewBox="0 0 20 20" aria-hidden="true" stroke="currentColor" strokeWidth="1.6">
          <path d={open ? 'M3 3l14 14M3 17 17 3' : 'M0 7h20M0 13h20'} />
        </svg>
      </button>
      <nav id="navigation" className={open ? 'nav is-open' : 'nav'} aria-label="Main" onClick={() => setOpen(false)}>
        <a href="#work">Work</a>
        {story && <a href="#more-projects">Studio</a>}
        <a href="#experience">Experience</a>
        <a className="pill" href={story || folio ? '#contact' : `mailto:${EMAIL}`}>Let’s talk <Arrow /></a>
      </nav>
      {children}
    </header>
  )
}

function Socials() {
  return (
    <>
      <a href="https://github.com/Pluhs" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
      <a href="https://www.linkedin.com/in/mohammed-alassad/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
    </>
  )
}

function lettering(word: string) {
  if (test === '1') return word
  return Array.from(word, (letter, index) => <i key={index}>{letter}</i>)
}

function Intro({ paused }: { paused: boolean }) {
  return (
    <section className="shell intro" aria-labelledby="name">
      <h1 id="name" aria-label="Mohammed Al Assad">
        <b>{lettering('Mohammed')}</b><br /><b>{lettering('Al Assad')}<span aria-hidden="true">.</span></b>
      </h1>
      <Portrait interactive={test !== '1'} chroma={test === '5'} paused={paused} voyage={voyage}
        title={metro ? 'Switch between daylight and dusk in Montréal' : undefined} />
      <p>DevOps Developer at <a href="#experience">Ericsson<svg viewBox="0 0 140 12" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M1 8Q68 -1 138 5Q70 1 13 11" stroke="currentColor" fill="none" strokeWidth="2.5" />
      </svg></a>. I build backend systems and desktop tools for training machine learning models.</p>
      <div className="intro-links">
        <a className="pill" href="#work">View work <Arrow direction="down" /></a>
        <Socials />
      </div>
      {story && <Tabby nap />}
    </section>
  )
}

function Contact({ children }: { children?: ReactNode }) {
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => setMessage(''), 2600)
    return () => window.clearTimeout(timer)
  }, [message])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setMessage('Email copied')
    } catch {
      setMessage('Select the email address to copy it.')
    }
  }

  return (
    <footer id="contact">
      {children}
      <div className="shell">
        <div className="contact-main">
          <div>
            <h2><a href={`mailto:${EMAIL}`}>Let’s talk <Arrow /></a></h2>
            <div className="email">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="8" y="8" width="13" height="13" rx="1.5" />
                  <path d="M5 16H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v1" />
                </svg>
                {folio && 'Copy'}
              </button>
              <span role="status">{message}</span>
            </div>
          </div>
          {voyage || metro ? null : folio ? <CityPrint /> : <svg className="footer-orbit" viewBox="0 0 320 200" aria-hidden="true">
            {test === '5' && <>
              <circle cx="166" cy="81" r="76" fill="var(--sun)" />
              <circle cx="200" cy="134" r="47" fill="var(--pink)" />
            </>}
            <ellipse cx="160" cy="100" rx="164" ry="53" transform="rotate(-27 160 100)" fill="none" stroke="currentColor" strokeWidth="2" />
            <Star x={112} y={55} r={24} /><Star x={229} y={128} r={25} />
          </svg>}
        </div>
        <div className="contact-links">
          <span>© {new Date().getFullYear()} Mohammed Al Assad</span>
          <Socials />
          <a href="#top">Back to top <Arrow direction="up" /></a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [paused, toggleMotion] = useMotion(test, color)
  useEffect(() => {
    // Resolve incoming project links after React has added the matching anchors.
    if (location.hash && !window.scrollY) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  const intro = test === '2' || studio
    ? <AdventureIntro studio={studio} paused={paused}><Socials /></AdventureIntro>
    : <Intro paused={paused} />
  const projects = <>
    <Work illustrated={folio} print={metro ? 'ticket' : voyage ? 'stamp' : undefined} />
    {folio ? (
      <section className="shell section more" id="more-projects" aria-labelledby="more-heading">
        <div className="project-list"><ProjectList numbered exclusive /></div>
        <DeskPrint scene={metro ? 'apartment' : voyage ? 'submarine' : 'desk'} />
      </section>
    ) : story ? <NightProjects paused={paused} /> : <MoreProjects />}
  </>

  return (
    <div id="top" className={theme} data-paused={test === '1' ? undefined : paused}>
      <a className="skip-link" href="#work">Skip to selected work</a>
      <Header>
        {studio && <RainSound />}
        {voyage && <SeaSound />}
        {metro && <CitySound />}
        {test !== '1' && <MotionToggle paused={paused} toggle={toggleMotion} />}
        {story && <RainSound />}
      </Header>
      <main>
        {metro ? <>
          <Plateau paused={paused}>{intro}</Plateau>
          <Station>{projects}</Station>
        </> : voyage ? <>
          <Harbour paused={paused}>{intro}</Harbour>
          <BelowWater paused={paused}>{projects}</BelowWater>
        </> : <>{intro}{projects}</>}
        <Experience>{(story || folio) && <Skyline planeOnly={folio} />}</Experience>
      </main>
      <Contact>
        {voyage && <Lighthouse />}
        {metro && <Rooftops paused={paused} />}
        {studio && <StudioWindow paused={paused} />}
        {story && <DayStudio />}
      </Contact>
    </div>
  )
}
