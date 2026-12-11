import { useEffect, useState } from 'react'

const timeFormat = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Toronto',
  hourCycle: 'h23',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  timeZoneName: 'short',
})

export function MontrealTime({ short = false }: { short?: boolean }) {
  const [time, setTime] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const label = timeFormat.format(time)
  return <time dateTime={time.toISOString()}>{short ? label.slice(0, 8) : label}</time>
}
