import { Star } from './Icons'
import { Steam, StudioScene } from './Studio'
import { ProjectList } from './Work'

const assets = import.meta.env.BASE_URL

export function NightProjects({ paused }: { paused: boolean }) {
  return (
    <section className="night" id="more-projects" aria-labelledby="more-heading">
      <div className="section more">
        <svg className="crescent" viewBox="0 0 136 76" aria-hidden="true">
          <path d="M43 12C21 41 43 64 66 55C49 84 6 75 7 46Q9 19 43 12Z"
            stroke="currentColor" strokeWidth="5" strokeLinejoin="round" fill="none" />
          <Star x={89} y={33} r={14} /><Star x={120} y={15} r={12} />
        </svg>
        <ProjectList exclusive />
      </div>
      <StudioScene projects paused={paused} />
    </section>
  )
}

export function Skyline({ planeOnly = false }: { planeOnly?: boolean }) {
  return (
    <div className="dawn" aria-hidden="true">
      {!planeOnly && <div className="river">
        <img src={`${assets}montreal-morning.webp`} alt="" width="2172" height="724" loading="lazy" />
      </div>}
      <svg className="paper-plane" viewBox="0 0 550 110" fill="none" stroke="currentColor"
        strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <path id="trail" pathLength="1" d="M8 65C137 132 257 6 167 14C102 20 107 150 297 80Q387 48 460 41" />
          <mask id="draw-trail">
            <use href="#trail" stroke="white" strokeWidth="6" strokeDasharray="1" />
          </mask>
        </defs>
        <use href="#trail" strokeDasharray=".014 .012" mask="url(#draw-trail)" />
        <g className="plane">
          <path d="M455 22 537 6 496 57 484 47 468 57V33Z" fill="var(--sky)" />
          <path d="M468 33 537 6 476 41 468 57M476 41l8 6" />
        </g>
        {planeOnly && <path className="plane-rays" strokeWidth="4" d="m541 -6 5-15m5 24 14-9m-11 19 15-3" />}
      </svg>
    </div>
  )
}

export function DayStudio() {
  return (
    <div className="daylight" aria-hidden="true">
      <img src={`${assets}day-studio.webp`} alt="" width="1942" height="809" loading="lazy" />
      <Steam />
      <svg className="sign-off" viewBox="0 0 135 120">
        <path d="M12 85 54 30 53 48 76 49 52 64 51 87 36 71 12 85M67 17l3-11m9 17 9-14m3 24 16-7m-9 20 10 1"
          stroke="currentColor" strokeLinejoin="round" strokeLinecap="round" strokeWidth="5" fill="none" />
        <Star x={111} y={86} r={23} />
      </svg>
    </div>
  )
}
