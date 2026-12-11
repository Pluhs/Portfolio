import { useEffect, useRef, useState } from 'react'

function makeRain(context: AudioContext) {
  // Render once on first play. No timers or new audio nodes per drop.
  const rate = 24000
  const buffer = context.createBuffer(2, rate * 29, rate)
  const left = buffer.getChannelData(0)
  const right = buffer.getChannelData(1)
  const noise = () => Math.random() * 2 - 1
  for (const channel of [left, right]) {
    let wash = 0
    for (let i = 0; i < channel.length; i++) {
      wash += 0.18 * (noise() - wash)
      channel[i] = wash
    }
  }

  // Fine scattered impacts, with a few closer drops ringing against the glass.
  for (let n = 0; n < buffer.duration * 125; n++) {
    const start = Math.floor(Math.random() * buffer.length)
    const close = Math.random() < 0.012
    const length = Math.floor(rate * (close ? 0.11 : 0.025 + Math.random() * 0.04))
    const level = close ? 1.3 : 0.12 + Math.random() ** 4 * 0.72
    const pan = noise() * 0.7
    const pitch = 2 * Math.PI * (750 + Math.random() * 1300) / rate
    for (let i = 0; i < length; i++) {
      const t = i / length
      const decay = (1 - t) ** 2
      const envelope = Math.min(1, i / 24) * decay * decay
      const ring = close ? 0.32 * Math.sin(pitch * i * (1 + t * 0.1)) : 0
      const drop = level * envelope * (noise() + ring)
      const at = (start + i) % buffer.length
      left[at] += drop * (1 - pan)
      right[at] += drop * (1 + pan)
    }
  }

  const rain = context.createBufferSource()
  rain.buffer = buffer
  rain.loop = true
  const bassCut = context.createBiquadFilter()
  bassCut.type = 'highpass'
  bassCut.frequency.value = 135
  const windowPane = context.createBiquadFilter()
  windowPane.frequency.value = 3400
  const volume = context.createGain()
  volume.gain.value = 0
  rain.connect(bassCut).connect(windowPane).connect(volume).connect(context.destination)
  rain.start()
  return volume.gain
}

export function RainSound() {
  const [state, setState] = useState<'off' | 'on' | 'error'>('off')
  const context = useRef<AudioContext | null>(null)
  const volume = useRef<AudioParam | null>(null)
  const playing = state === 'on'
  const unavailable = state === 'error'

  useEffect(() => () => { void context.current?.close() }, [])

  useEffect(() => {
    const audio = context.current
    const gain = volume.current
    if (!audio || !gain) return
    if (!playing) {
      gain.setTargetAtTime(0, audio.currentTime, 0.045)
      const timer = window.setTimeout(() => void audio.suspend(), 320)
      return () => window.clearTimeout(timer)
    }

    const sync = () => {
      if (document.hidden) {
        gain.setValueAtTime(0, audio.currentTime)
        void audio.suspend()
      } else {
        gain.setTargetAtTime(0.085, audio.currentTime, 0.24)
        void audio.resume().catch(() => setState('error'))
      }
    }
    sync()
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [playing])

  function toggle() {
    if (unavailable) return
    try {
      context.current ??= new AudioContext()
      volume.current ??= makeRain(context.current)
      setState(playing ? 'off' : 'on')
    } catch {
      void context.current?.close()
      context.current = null
      setState('error')
    }
  }

  const label = unavailable ? 'Rain sounds unavailable' : 'Rain sounds'
  return (
    <button
      type="button"
      className="rain-sound"
      aria-label={label}
      aria-pressed={playing}
      aria-disabled={unavailable}
      title={unavailable ? label : playing ? 'Mute rain sounds' : 'Play rain sounds'}
      onClick={toggle}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        <path d="M3 9h4l5-4v14l-5-4H3Z" />
        <path d={playing ? 'M16 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14' : 'm16 9 6 6m0-6-6 6'} />
      </svg>
    </button>
  )
}
