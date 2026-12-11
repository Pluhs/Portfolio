import { Star } from './Icons'
import { Greeting, Print } from './Print'

const photo = `${import.meta.env.BASE_URL}mohammed-graduation.jpg`

// The silhouette follows the original 1200 × 1800 graduation photograph.
// Keeping the clipping paths in photo coordinates preserves the actual portrait.
export function Portrait({ interactive, paused }: { interactive: boolean, paused: boolean }) {
  const art = (
    <svg className={interactive ? 'print' : 'portrait'} viewBox="0 0 720 720" role="img" aria-label="Mohammed Al Assad in his Concordia graduation gown">
      <defs>
        <filter id="newsprint" colorInterpolationFilters="sRGB">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.32" intercept="-.07" />
            <feFuncG type="linear" slope="1.32" intercept="-.07" />
            <feFuncB type="linear" slope="1.32" intercept="-.07" />
          </feComponentTransfer>
        </filter>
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
          <clipPath id="disc"><circle cx="360" cy="322" r="243" /></clipPath>
          <clipPath id="lens"><circle r="110" /></clipPath>
        </>}
      </defs>
      <g className="backdrop">
        <circle cx="360" cy="322" r="243" fill="var(--blue)" />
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
          <image filter="url(#newsprint)" href={photo} x="17" y="-134" width="648" height="972" />
          <rect width="720" height="720" fill="url(#screen)" opacity=".33" />
          {interactive && <image clipPath="url(#lens)" href={photo} x="17" y="-134" width="648" height="972" />}
          <path d="M344 525Q510 502 670 440" fill="none" stroke="white" strokeWidth="3.3" />
        </g>
      </g>
      <g className="sparkles">
        <Star x={92} y={303} r={15} />
        <Star x={interactive ? 635 : 591} y={118} r={19} />
        <Star x={interactive ? 668 : 655} y={interactive ? 428 : 441} r={14} />
      </g>
      {interactive && <Greeting />}
    </svg>
  )
  return interactive ? <Print paused={paused}>{art}</Print> : art
}
