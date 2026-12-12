import './metro-train.css'

function TrainParts() {
  return (
    <defs>
      <linearGradient id="mt-glass" x2="0" y2="1">
        <stop stopColor="#163853" />
        <stop offset="1" stopColor="#699eb1" />
      </linearGradient>
      <linearGradient id="mt-light">
        <stop stopColor="#fff4aa" stopOpacity=".6" />
        <stop offset="1" stopColor="#fff4aa" stopOpacity="0" />
      </linearGradient>
      <g id="mt-wheel">
        <circle r="11" fill="#09152a" />
        <circle r="6.5" fill="#46536c" />
        <circle r="3" fill="#1a2941" />
      </g>
      <g id="mt-bogie">
        <use href="#mt-wheel" />
        <use href="#mt-wheel" x="45" />
        <path d="M0 0H45" stroke="#233757" strokeWidth="5" />
        <path d="M7 0H38" stroke="#6d8090" strokeWidth="2" />
      </g>
      <g id="mt-joint">
        <rect x="-11" y="14" width="22" height="73" fill="#0a1a36" />
        <path d="M-2 15V86M2 15V86" stroke="#475971" strokeWidth="2" />
        <path d="M-9 90H9" stroke="#101c32" strokeWidth="4" />
      </g>
      <g id="mt-seat" fill="#142844">
        <circle cy="46" r="5" />
        <path d="M-9 61Q-8 50 0 50T9 61Z" />
      </g>
      <g id="mt-standing" fill="#122340">
        <circle cy="35" r="5" />
        <path d="M-7 61V47Q-6 39 0 39T7 47V61Z" />
        <path d="M4 45 12 39 15 26" fill="none" stroke="#122340" strokeWidth="3" />
      </g>
      <g id="mt-window">
        <rect y="23" width="86" height="40" rx="6" fill="#0c203c" />
        <rect x="2" y="25" width="82" height="36" rx="4" fill="url(#mt-glass)" />
        <path d="M4 27H82M43 27V61" stroke="#f4d9a1" strokeWidth="1.6" />
        <path d="M2 34H84" stroke="#0c203c" />
      </g>
      <g id="mt-door">
        <rect x="-1" y="18" width="50" height="69" rx="3" fill="#102d52" />
        <path fill="#1363aa" d="M1 20H23V85H1ZM25 20H47V85H25Z" />
        <path d="M1 21H47M2 84H46" stroke="#90ceea" />
        {[4, 28].map(x => (
          <g key={x} transform={`translate(${x} 0)`}>
            <rect y="26" width="16" height="35" rx="3" fill="url(#mt-glass)" stroke="#082648" strokeWidth="2" />
            <path d="M2 50V35L7 28H14Z" fill="#a9e5fa" opacity=".29" />
            <path d="M5 65H11" stroke="#9cc5dc" strokeWidth="2" />
          </g>
        ))}
        <path d="M20 14H28" stroke="#ffca59" strokeWidth="3" />
      </g>
      <g id="mt-vent" stroke="#516782" strokeWidth="1.8">
        <path d="M0 12H37M0 15H37M0 18H37" />
      </g>
      <g id="mt-end">
        <rect x="410" y="24" width="29" height="38" rx="5" fill="url(#mt-glass)" stroke="#102544" strokeWidth="3" />
        <path d="M411 33H438" stroke="#0f2643" strokeWidth="2" />
        <path d="M412 57V44L423 26H431Z" fill="#b6deee" opacity=".4" />
      </g>
    </defs>
  )
}

function PassengerWindow({ x, variant }: { x: number, variant: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <use href="#mt-window" />
      {variant % 2 === 0 && <use href="#mt-seat" x="16" />}
      {variant % 3 !== 0 && <use href="#mt-standing" x={variant % 2 ? 26 : 51} />}
      {variant === 17 ? (
        <g>
          <path fill="#0b1831" d="M62 61V46L68 51H73L79 46V61Z" />
          <path stroke="#ffdd77" strokeWidth="2" d="M66 55H69M72 55H75" />
        </g>
      ) : (
        <use href="#mt-seat" x={variant % 3 ? 72 : 54} />
      )}
      <path d="M10 61 30 25H44L24 61ZM28 61 48 25H52L32 61ZM61 61 81 25H84V32L68 61Z" fill="#d6f5fd" opacity=".18" />
    </g>
  )
}

function Car({ index }: { index: number }) {
  const cab = index === 0 || index === 8
  return (
    <g transform={`translate(${index * 450} 0)`}>
      {index > 0 && <use href="#mt-joint" />}
      <g transform={index === 0 ? 'translate(450 0) scale(-1 1)' : undefined}>
        <path fill="#112340" d="M14 74H420V91H364L356 96H106L98 91H14Z" />
        <use href="#mt-bogie" x="35" y="89" />
        <use href="#mt-bogie" x="353" y="89" />
        <path d="M25 11V5L31 1H140L147 6H295L302 1H389L399 8V11Z" fill="#56687b" />
        <path d="M30 2H140M303 2H389" stroke="#e9dcc5" strokeWidth="2" />
        <path fill="#f8efda" stroke="#142943" strokeWidth="2"
          d={cab ? 'M5 87V15Q5 7 14 7H404Q424 7 432 26L447 62Q451 78 432 87Z'
            : 'M5 87V15Q5 7 14 7H436Q445 7 445 15V87Z'} />
        <path d={cab ? 'M5 65H447Q450 81 432 87H5Z' : 'M5 65H445V87H5Z'} fill="#115db1" />
        <path d="M5 67H444" stroke="#4db3d5" strokeWidth="3" />
        <path d="M6 85H434" stroke="#092e67" strokeWidth="4" />
        <path d="M108 75H187M262 75H341" stroke="#418dc5" strokeWidth="2" />
        <use href="#mt-end" transform="translate(450 0) scale(-1 1)" />
        <use href="#mt-vent" x="108" />
        <use href="#mt-vent" x="151" />
        {[47, 201, 355].map(x => <use key={x} href="#mt-door" x={x} />)}
        <PassengerWindow x={104} variant={index * 2} />
        <PassengerWindow x={259} variant={index * 2 + 1} />
        <circle cx="22" cy="75" r="6.7" fill="#f8efda" />
        <path d="M22 70V79M18 75 22 79 26 75" fill="none" stroke="#115db1" strokeWidth="2" />
        {cab ? (
          <>
            <path fill="#105cb8" d="M386 7H404Q424 7 432 26L447 62 447 69H403V24Q403 11 386 7Z" />
            <path fill="#0a213d" d="M405 14Q421 14 428 31L441 60H406Z" />
            <path fill="#6ba5b8" d="M409 21Q420 22 425 34L433 54H409Z" />
            <path fill="#b8edf5" d="M410 26 425 35 430 46 410 34Z" opacity=".7" />
            <path d="M417 45 435 52V56H410V40Z" fill="#142844" />
            <path d="M420 79H442" stroke="#0c315d" strokeWidth="4" />
            <rect x="431" y="68" width="14" height="6" rx="3" fill={index ? '#fff8bc' : '#ff5534'} />
          </>
        ) : <use href="#mt-end" />}
      </g>
      {index === 8 ? (
        <>
          <rect x="271" y="9" width="63" height="12" rx="2" fill="#14233a" />
          <text x="302" y="18" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#ffc04d">CÔTE-VERTU</text>
          <path d="M445 68L511 60V86L445 74Z" fill="url(#mt-light)" />
        </>
      ) : <use href="#mt-vent" x={index === 0 ? 132 : 282} />}
    </g>
  )
}

export function MetroTrain({ paused }: { paused: boolean }) {
  return (
    <div className="metro-crossing" data-paused={paused} aria-hidden="true">
      <svg className="metro-crossing__train" viewBox="0 0 4950 100">
        <TrainParts />
        {/* Nine 450-unit cars, with 900 units of open track between trains. */}
        <g id="mt-consist" transform="translate(900 0)">
          {Array.from({ length: 9 }, (_, i) => <Car key={i} index={i} />)}
        </g>
        <use href="#mt-consist" x="-4950" />
        <use href="#mt-consist" x="4950" />
      </svg>
      <svg className="metro-crossing__deck" viewBox="0 0 3600 36">
        <defs>
          <pattern id="mt-track" width="48" height="36" patternUnits="userSpaceOnUse">
            <path d="M0 0H48V3H0Z" fill="#c4ba9c" />
            <path d="M0 3H48V6H0Z" fill="#536b7a" />
            <path d="M8 6H24L21 11H5Z" fill="#334c68" />
          </pattern>
          <pattern id="mt-truss" width="180" height="36" patternUnits="userSpaceOnUse">
            <path d="M0 11H180V32H0Z" fill="#192f4e" />
            <path d="M0 32 45 12 90 32 135 12 180 32M0 12V32M90 12V32" stroke="#3d5770" strokeWidth="5" fill="none" />
            <path d="M0 12H180M0 32H180" stroke="#0c1b34" strokeWidth="5" />
            <path d="M0 10H180" stroke="#8293a0" strokeWidth="2" />
            <path d="M2 10H14" stroke="#ffb144" strokeWidth="3" />
            <path d="M90 17V27" stroke="#9caeb6" strokeWidth="2" strokeDasharray="2 6" />
          </pattern>
        </defs>
        <path fill="#0c1b34" d="M0 0H3600V36H0Z" />
        <rect className="metro-crossing__track" width="3780" height="36" fill="url(#mt-track)" />
        <rect className="metro-crossing__truss" width="3780" height="36" fill="url(#mt-truss)" />
      </svg>
    </div>
  )
}
