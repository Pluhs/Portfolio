import { Star } from './Icons'
import { Greeting, Print } from './Print'

const photo = `${import.meta.env.BASE_URL}mohammed-graduation.jpg`

function PaperCutouts() {
  return (
    <>
      <path className="scallop" fill="var(--sun)" d="
        M101 370 C51 372 32 322 70 290 C24 269 41 217 91 201
        C62 171 77 127 113 118 C89 73 126 33 171 50
        C177 9 219 -7 257 28 C279 -12 322 -7 346 22
        L424 256 L220 378 Z" />
      <path className="ribbon" fill="var(--pink)" d="
        M-7 649 C8 582 84 486 163 472 L520 450
        C603 403 690 288 733 397 C774 504 648 550 580 607
        L282 697 C202 715 169 652 98 682 C57 699 -20 751 -7 649 Z" />
    </>
  )
}

type PortraitProps = { interactive: boolean, chroma: boolean, paused: boolean, voyage?: boolean, title?: string }

// The silhouette follows the original 1200 × 1800 graduation photograph.
// Keeping the clipping paths in photo coordinates preserves the actual portrait.
export function Portrait({ interactive, chroma, paused, voyage, title }: PortraitProps) {
  const disc = chroma ? { cx: 347, cy: 322, r: 253 } : { cx: 360, cy: 322, r: voyage ? 261 : 243 }
  const art = (
    <svg className={interactive ? 'print' : 'portrait'} viewBox="0 0 720 720" role="img" aria-label="Mohammed Al Assad in his Concordia graduation gown">
      <defs>
        <filter id="newsprint" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          {chroma ? (
            <feComponentTransfer>
              <feFuncR type="table" tableValues=".06 .23 .8 1 1" />
              <feFuncG type="table" tableValues=".05 .12 .29 .61 .94" />
              <feFuncB type="table" tableValues=".21 .67 .66 .55 .75" />
            </feComponentTransfer>
          ) : (
            <feComponentTransfer>
              <feFuncR type="linear" slope="1.32" intercept="-.07" />
              <feFuncG type="linear" slope="1.32" intercept="-.07" />
              <feFuncB type="linear" slope="1.32" intercept="-.07" />
            </feComponentTransfer>
          )}
        </filter>
        {voyage && <linearGradient id="sunset" x1="0" x2="0" y2="1">
          <stop stopColor="#ff4126" />
          <stop offset=".55" stopColor="#ff582d" />
          <stop offset="1" stopColor="#ff9e46" />
        </linearGradient>}
        <clipPath id="bust">
          <circle cx="352" cy="398" r="319" />
          <rect x="180" width="320" height="300" />
        </clipPath>
        <clipPath id="silhouette">
          <path transform="translate(17 -134) scale(.54)" d="
            M431 580C429 520 407 453 424 404Q418 383 437 369
            C441 324 508 291 562 284Q615 257 687 278
            C755 293 816 329 802 385Q847 437 831 568
            C853 548 865 574 862 591C890 630 845 675 860 690
            C859 735 821 729 809 713Q795 777 799 851L848 921
            C948 926 913 905 983 987L1199 1107V1700H57
            L142 1459Q107 1399 143 1351L286 1096Q294 1065 342 1079
            L509 988Q506 949 518 924L470 852Q444 807 440 737
            C409 729 428 697 420 689Q405 671 422 616C412 592 415 575 431 580Z" />
        </clipPath>
        <pattern id="screen" width="3.3" height="3.3" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
          <circle cx="1.5" cy="1.5" r=".88" fill="black" />
          <circle r=".65" cx="0" cy="0" fill="white" />
        </pattern>
        <path id="orbit" pathLength="1" d="M635 189C775 173 720 274 529 405S55 599 16 519C-22 441 371 222 635 189Z" />
        {interactive && <>
          <clipPath id="disc"><circle {...disc} /></clipPath>
          <clipPath id="lens"><circle r="110" /></clipPath>
        </>}
      </defs>
      {chroma && <PaperCutouts />}
      <g className="backdrop">
        <circle {...disc} fill="var(--blue)" />
        {voyage && <circle className="sunset" {...disc} fill="url(#sunset)" />}
        {interactive && <>
          <g clipPath="url(#disc)">
            <image className="skyline" href={`${import.meta.env.BASE_URL}montreal-ink.webp`} x="80" y="204" width="560" height="188" />
          </g>
          <g className="rays" stroke="white" strokeWidth="6.5" strokeLinecap="round">
            <path d="M221 190l-13-16" />
            <path d="M209 208l-26-9" />
            <path d="M207 228l-29 7" />
          </g>
        </>}
      </g>
      <g className="loop">
        <use href="#orbit" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle className="satellite" r="10" fill="var(--blue)">
          <animateMotion dur={interactive ? '8s' : '24s'} repeatCount="indefinite"><mpath href="#orbit" /></animateMotion>
        </circle>
        <circle className="satellite-static" cx="635" cy="189" r="10" fill="var(--blue)" />
      </g>
      <g className="bust" clipPath="url(#bust)">
        <g clipPath="url(#silhouette)">
          <image filter={chroma ? undefined : 'url(#newsprint)'} href={photo} x="17" y="-134" width="648" height="972" />
          <rect width="720" height="720" fill="url(#screen)" opacity={chroma ? '.1' : '.33'} />
          {interactive && <g clipPath="url(#lens)">
            <image filter={chroma ? 'url(#newsprint)' : undefined} href={photo} x="17" y="-134" width="648" height="972" />
            {chroma && <rect width="720" height="720" fill="url(#screen)" opacity=".33" />}
          </g>}
          <path d="M344 525Q510 502 670 440" fill="none" stroke="white" strokeWidth="3.3" />
        </g>
      </g>
      <g className="sparkles">
        <Star x={chroma ? 26 : 92} y={303} r={chroma ? 22 : 15} />
        <Star x={interactive ? 635 : 591} y={118} r={chroma ? 23 : 19} />
        <Star x={interactive ? 668 : 655} y={interactive ? 428 : 441} r={chroma ? 22 : 14} />
      </g>
      {interactive && <Greeting />}
    </svg>
  )
  return interactive ? <Print paused={paused} chroma={chroma} title={title}>{art}</Print> : art
}
