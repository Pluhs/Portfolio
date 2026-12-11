export function Arrow({ direction = 'external' }: { direction?: 'right' | 'left' | 'down' | 'up' | 'external' }) {
  const rotation = { right: 0, left: 180, down: 90, up: -90, external: -45 }
  return (
    <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path transform={`rotate(${rotation[direction]} 12 12)`} d="M2 12h19M12 3l9 9-9 9" />
    </svg>
  )
}

export function Star({ x, y, r }: { x: number, y: number, r: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${r / 20})`}>
      <path fill="currentColor" d="M0-20C2-4 4-2 20 0 4 2 2 4 0 20-2 4-4 2-20 0-4-2-2-4 0-20" />
    </g>
  )
}
