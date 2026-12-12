import { useEffect, useRef, useState } from 'react'
import { Star } from './Icons'
import { MontrealTime } from './MontrealTime'
import { ProjectSignal } from './ProjectSignal'
import { Steam } from './Studio'
import './desk-print.css'

export function DeskPrint({ submarine = false }: { submarine?: boolean }) {
  const monitor = useRef<HTMLButtonElement>(null)
  const [clock, setClock] = useState(false)
  const label = clock ? 'Return to the project display' : 'Show the Montréal clock'

  useEffect(() => {
    if (!clock) return
    const section = monitor.current?.closest('#more-projects')
    const showProject = () => setClock(false)
    // A details toggle doesn't bubble, so listen during capture.
    section?.addEventListener('toggle', showProject, true)
    return () => section?.removeEventListener('toggle', showProject, true)
  }, [clock])

  return (
    <div className="desk-print">
      {submarine ? <>
        <img src={`${import.meta.env.BASE_URL}tide/whale.webp`} alt="A little study inside a mechanical whale" width="2149" height="732" loading="lazy" />
        <div className="lanterns" aria-hidden="true"><i /><i /><i /></div>
      </> : <>
        <img src={`${import.meta.env.BASE_URL}prints/desk.webp`} alt="" width="1374" height="1145" loading="lazy" />
        <svg className="desk-stars" viewBox="0 0 1374 1145" aria-hidden="true">
          <Star x={365} y={128} r={27} />
          <Star x={1295} y={530} r={26} />
        </svg>
      </>}
      <Steam />
      <button ref={monitor} type="button" className="monitor" aria-label={label} title={label}
        onClick={() => setClock(!clock)}>
        {clock ? (
          <span className="desk-clock">Montréal<MontrealTime short /></span>
        ) : (
          <>
            <svg className="terminal" viewBox="0 0 68 48" fill="currentColor" aria-hidden="true">
              <path d="M1 1 30 17V23L1 40V31L21 20 1 10Z" />
              <path d="M34 39H68V47H34Z" />
            </svg>
            <ProjectSignal />
          </>
        )}
      </button>
    </div>
  )
}
