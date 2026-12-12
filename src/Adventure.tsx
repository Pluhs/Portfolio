import { useEffect, useState, type ReactNode } from 'react'
import { Arrow } from './Icons'
import { Starfield } from './Starfield'
import { Explorer } from './Explorer'
import { StudioScene } from './Studio'

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

export function useMotion(test: string, themeColor: string) {
  const classic = test === '1'
  const [paused, setPaused] = useState(() => {
    if (classic || reduceMotion.matches) return true
    try { return localStorage.getItem('portfolio:pause') === 'true' } catch { return false }
  })

  useEffect(() => {
    const preview = new URLSearchParams(location.search).has('test')
    document.title = `${preview ? 'Test ' + test + ' · ' : ''}Mohammed Al Assad — Software Engineer`
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor)
    if (classic) return
    const onChange = () => {
      if (reduceMotion.matches) setPaused(true)
    }
    reduceMotion.addEventListener('change', onChange)
    return () => reduceMotion.removeEventListener('change', onChange)
  }, [classic, test, themeColor])

  useEffect(() => {
    if (classic || paused) return

    // Everything stays visible without the observer, including deep links.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('arrived')
        observer.unobserve(entry.target)
      }
    })
    const sections = document.querySelectorAll(
      '.work-heading, .tabs, .more, #experience-heading, .experience-entries li, .contact-main, ' +
      '.studio .more details, .edition .more details, .edition .project',
    )
    for (const element of sections) {
      element.classList.add('rising')
      observer.observe(element)
    }
    return () => {
      observer.disconnect()
      for (const element of sections) element.classList.remove('rising', 'arrived')
    }
  }, [classic, paused])

  function toggleMotion() {
    setPaused(!paused)
    try { localStorage.setItem('portfolio:pause', String(!paused)) } catch { /* Private browsing. */ }
  }

  return [paused, toggleMotion] as const
}

export function MotionToggle({ paused, toggle }: { paused: boolean, toggle: () => void }) {
  const label = paused ? 'Play animations' : 'Pause animations'
  return (
    <button className="motion-toggle" aria-label={label} title={label} onClick={toggle}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={paused ? 'M5 2v20l16-10Z' : 'M4 2h5v20H4zM15 2h5v20h-5z'} />
      </svg>
    </button>
  )
}

type IntroProps = { studio: boolean, paused: boolean, children: ReactNode }

export function AdventureIntro({ studio, paused, children }: IntroProps) {
  return (
    <section className={studio ? 'studio-intro' : 'launch'} aria-labelledby="name">
      {!studio && (
        <>
          <img className="city" fetchPriority="high" src={`${import.meta.env.BASE_URL}montreal-dusk.webp`} alt="" />
          <Starfield paused={paused} />
        </>
      )}
      <div className="shell flight-deck">
        <h1 id="name"><span>Mohammed</span>{' '}<span>Al Assad.</span></h1>
        {!studio && <Explorer paused={paused} />}
        <div className="bio">
          <img src={`${import.meta.env.BASE_URL}mohammed-graduation.jpg`} alt="Mohammed Al Assad in his Concordia graduation gown" />
          <p>DevOps Developer at <a href="#experience">Ericsson</a></p>
          <p>I build backend systems and desktop tools for training machine learning models.</p>
        </div>
        <div className="launch-links">
          <a className="start" href="#work">View work <Arrow direction="down" /></a>
          {children}
        </div>
      </div>
      {studio && <StudioScene paused={paused} />}
      <a className="descend" href="#work" aria-label="Scroll to projects">
        <svg viewBox="0 0 12 7" fill="currentColor" aria-hidden="true">
          <path d="M0 0h2v1h1v1h1v1h1v1h2V3h1V2h1V1h1V0h2v2h-1v1h-1v1H9v1H8v1H7v1H5V6H4V5H3V4H2V3H1V2H0Z" />
        </svg>
      </a>
    </section>
  )
}
