import { Star } from './Icons'

const assets = import.meta.env.BASE_URL

// Keep each ink layer in the coordinate space of its underlying print.
function Mountain() {
  const route = 'M215 654 Q267 588 325 570 C405 545 422 480 504 469 S604 367 687 355 S745 284 852 189'
  return (
    <svg viewBox="0 0 1384 1136" className="mountain">
      <path className="orbit-line" pathLength="1" d="M220 693C-46 885 1 992 259 902M1002 331C1276 241 1424 282 1190 470" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path className="climb" pathLength="1" d={route} stroke="white" strokeWidth="16" />
        <path className="climb" pathLength="1" d={route} stroke="#008256" strokeWidth="8" />
        <g fill="white" stroke="#008256" strokeWidth="7" className="waypoints">
          <circle cx="325" cy="570" r="20" /><circle cx="504" cy="469" r="20" />
          <circle cx="687" cy="355" r="20" /><circle cx="852" cy="189" r="21" />
        </g>
        <path className="emphasis" d="M296 206l-62-10m88-37-52-37m99 1-25-55" />
      </g>
      <Star x={1125} y={108} r={35} /><Star x={160} y={1016} r={24} />
    </svg>
  )
}

function Handoff() {
  return (
    <svg viewBox="0 0 1397 1126" className="handoff">
      <g fill="none" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
        <path className="retry" pathLength="1" stroke="white"
          d="M949 322C1087 366 1159 522 1080 580C1008 631 1003 489 1094 497C1242 510 1138 732 974 717" />
        <path className="retry-tip" d="M1027 672l-57 45 62 38" stroke="white" />
        <path className="emphasis" d="M359 626l69 23m-92 57 82-7m-52 84 63-41" stroke="white" />
      </g>
      <Star x={1209} y={158} r={39} /><Star x={244} y={968} r={29} />
    </svg>
  )
}

function Flight() {
  return (
    <svg viewBox="0 0 1396 1127" className="takeoff">
      <g className="slipstream" strokeLinecap="round" stroke="white" strokeWidth="8">
        <path d="M275 280l293-115" /><path d="M429 281l464-184" /><path d="M790 882l345-139" />
      </g>
      <g className="reflections" color="white">
        <Star x={610} y={414} r={30} /><Star x={1285} y={159} r={38} />
      </g>
      <Star x={175} y={170} r={35} /><Star x={1217} y={908} r={25} />
    </svg>
  )
}

function Garden() {
  return (
    <>
      <img className="character" src={assets + 'sgtv.webp'} alt="" width="1000" height="1000" />
      <svg viewBox="0 0 1396 1127" className="garden">
        <path d="M887 93Q929 13 1016 63C1082 103 978 126 991 73S1092 66 1124 94"
          stroke="currentColor" strokeWidth="5" strokeDasharray="13 13" strokeLinecap="round" fill="none" />
        <Star x={410} y={245} r={27} /><Star x={1002} y={795} r={37} />
        <Star x={393} y={200} r={13} />
      </svg>
    </>
  )
}

const prints = {
  atlasml: { file: 'atlas', Ink: Mountain },
  asyncra: { file: 'asyncra', Ink: Handoff },
  aeroml: { file: 'aeroml', Ink: Flight },
  sgtv: { file: 'garden', Ink: Garden },
}

export function ProjectPrint({ id }: { id: keyof typeof prints }) {
  const { file, Ink } = prints[id]
  return (
    <span className="cover-print" aria-hidden="true">
      <img src={`${assets}prints/${file}.webp`} alt="" />
      <Ink />
    </span>
  )
}

export function CityPrint() {
  return (
    <div className="city-print" aria-hidden="true">
      <img src={assets + 'prints/city.webp'} width="1921" height="819" alt="" loading="lazy" />
      <svg viewBox="0 0 1921 819">
        <Star x={645} y={148} r={52} /><Star x={1636} y={203} r={39} />
      </svg>
    </div>
  )
}
