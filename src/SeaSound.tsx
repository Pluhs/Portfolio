import { useEffect, useRef, useState } from 'react'

function createSea(context: AudioContext) {
  const mix = context.createBiquadFilter()
  mix.type = 'highpass'
  mix.frequency.value = 48
  mix.Q.value = -3

  // The swell, breaking wave and foam drift in and out of phase. Slightly
  // offset crests move the water across the stereo field without hard panning.
  function wave(seconds: number, cutoff: number, level: number, floor: number, offset: number, drift: number) {
    const rate = 16000
    const buffer = context.createBuffer(2, Math.round(rate * seconds), rate)
    for (let side = 0; side < 2; side++) {
      const channel = buffer.getChannelData(side)
      const start = offset + side * drift
      for (let i = 0; i < channel.length; i++) {
        const phase = (start + i / channel.length) % 1
        // A quick rise and a long, smooth retreat.
        const t = phase < .3 ? phase / .3 : (1 - phase) / .7
        const swell = t * t * (3 - 2 * t)
        channel[i] = (Math.random() * 2 - 1) * level * (floor + (1 - floor) * swell)
      }
    }
    const source = context.createBufferSource()
    source.buffer = buffer
    source.loop = true
    const tone = context.createBiquadFilter()
    tone.type = 'lowpass'
    tone.frequency.value = cutoff
    tone.Q.value = -3
    source.connect(tone).connect(mix)
    source.start()
  }

  wave(13.71, 175, .23, .4, .21, -.035)
  wave(8.37, 720, .093, .1, .03, .065)
  wave(6.19, 2350, .024, .04, .94, -.085)

  const air = context.createGain()
  const water = context.createGain()
  const depth = context.createBiquadFilter()
  depth.type = 'lowpass'
  depth.frequency.value = 245
  depth.Q.value = -3
  const master = context.createGain()
  master.gain.value = 0
  water.gain.value = 0
  mix.connect(air).connect(master)
  mix.connect(depth).connect(water).connect(master)
  master.connect(context.destination)

  let lastDepth = 0
  function submerge(amount: number) {
    if (amount === lastDepth) return
    lastDepth = amount
    air.gain.setTargetAtTime(1 - amount, context.currentTime, .22)
    water.gain.setTargetAtTime(.8 * amount, context.currentTime, .22)
  }

  let fadeTimer = 0
  let generation = 0
  function play(onError: () => void) {
    window.clearTimeout(fadeTimer)
    const request = ++generation
    void context.resume().catch(() => {
      if (request === generation) onError()
    })
    master.gain.setTargetAtTime(1, context.currentTime, .35)
  }

  function pause(immediate = false) {
    generation++
    window.clearTimeout(fadeTimer)
    if (immediate) {
      master.gain.setValueAtTime(0, context.currentTime)
      void context.suspend()
    } else {
      master.gain.setTargetAtTime(0, context.currentTime, .055)
      fadeTimer = window.setTimeout(() => void context.suspend(), 420)
    }
  }

  function dispose() {
    generation++
    window.clearTimeout(fadeTimer)
    void context.close()
  }

  return { play, pause, submerge, dispose }
}

export function SeaSound() {
  const sea = useRef<ReturnType<typeof createSea> | null>(null)
  const [state, setState] = useState<'off' | 'on' | 'error'>('off')
  const playing = state === 'on'
  const unavailable = state === 'error'

  useEffect(() => () => sea.current?.dispose(), [])

  useEffect(() => {
    const audio = sea.current
    if (!playing || !audio) return
    const water = document.querySelector('.below-water')
    function updateDepth() {
      if (!water) return
      const { top, bottom } = water.getBoundingClientRect()
      // Crossfade as either edge of the water passes through the
      // middle half of the viewport, including when project heights change.
      const middle = Math.max(1, window.innerHeight / 2)
      const amount = .5 + Math.min(middle - top, bottom - middle) / middle
      audio?.submerge(Math.max(0, Math.min(amount, 1)))
    }
    function visibility() {
      if (document.hidden) audio?.pause(true)
      else audio?.play(unavailableAudio)
    }
    updateDepth()
    const resize = new ResizeObserver(updateDepth)
    if (water) resize.observe(water)
    window.addEventListener('scroll', updateDepth, { passive: true })
    window.addEventListener('resize', updateDepth)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', updateDepth)
      window.removeEventListener('resize', updateDepth)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [playing])

  function unavailableAudio() {
    sea.current?.dispose()
    sea.current = null
    setState('error')
  }

  function toggle() {
    if (unavailable) return
    if (playing) {
      sea.current?.pause()
      setState('off')
      return
    }

    // Create and resume on the user gesture, including on mobile Safari.
    let context: AudioContext | undefined
    try {
      if (!sea.current) {
        context = new AudioContext()
        sea.current = createSea(context)
      }
      sea.current.play(unavailableAudio)
      setState('on')
    } catch {
      if (!sea.current) void context?.close()
      unavailableAudio()
    }
  }

  const label = unavailable ? 'Ocean sounds unavailable' : 'Ocean sounds'
  return (
    <button type="button" className="sea-sound" aria-label={label}
      aria-pressed={playing} aria-disabled={unavailable}
      title={unavailable ? label : playing ? 'Mute ocean sounds' : 'Play ocean sounds'}
      onClick={toggle}>
      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <line x1="3" x2="3" y1="9" y2="13" />
        <line x1="7" x2="7" y1="5" y2="17" />
        <line x1="11" x2="11" y1="2" y2="20" />
        <line x1="15" x2="15" y1="7" y2="15" />
        <line x1="19" x2="19" y1="4" y2="18" />
      </svg>
    </button>
  )
}
