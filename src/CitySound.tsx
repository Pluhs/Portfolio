import { useEffect, useRef, useState } from 'react'

// Sixteen bars at 72 BPM. One stereo buffer keeps musical time without
// scheduling individual notes on the main thread while the visitor scrolls.
function nightTrain(context: AudioContext) {
  const rate = 14400
  const beat = rate * 60 / 72
  const track = context.createBuffer(2, 64 * beat, rate)
  const left = track.getChannelData(0)
  const right = track.getChannelData(1)

  // Two original A3 samples. The tine fades faster than the body of the
  // electric piano, leaving a little pitch drift in the sustained notes.
  const keys = new Float32Array(rate * 5)
  const bell = new Float32Array(keys.length)
  for (let i = 0; i < keys.length; i++) {
    const t = i / rate
    const phase = 2 * Math.PI * 220 * t + .16 * Math.sin(3.7 * t)
    const tine = .44 * Math.exp(-4 * t) * Math.sin(2.01 * phase)
    const body = .8 * Math.sin(phase + tine) + .2 * Math.sin(phase * 1.002)
    keys[i] = (body + .17 * Math.sin(2 * phase)) * (1 - Math.exp(-85 * t)) * Math.exp(-.8 * t)
    bell[i] = (Math.sin(phase) + .2 * Math.sin(phase * 2.76)) * (1 - Math.exp(-14 * t)) * Math.exp(-.85 * t)
  }

  function note(at: number, midi: number, level: number, pan: number, beats: number, voice = keys) {
    const start = Math.round(at * beat)
    const speed = 2 ** ((midi - 57) / 12)
    const length = Math.floor(Math.min(beat * beats, (voice.length - 1) / speed))
    for (let i = 0; i < length; i++) {
      const position = i * speed
      const n = Math.floor(position)
      const sample = voice[n] + (voice[n + 1] - voice[n]) * (position - n)
      const value = sample * level * Math.min(1, (length - i) / (rate * .32))
      // Carry releases over the loop point instead of cutting off the last chord.
      const frame = (start + i) % track.length
      left[frame] += value * (1 - pan)
      right[frame] += value * (1 + pan)
    }
  }

  // Bass and close upper voices, with a different turnaround on the second pass.
  const g = [43, 59, 62, 66, 69]
  const fSharpMinor = [42, 57, 61, 64, 71]
  const bMinor = [35, 57, 62, 66, 73]
  const d = [38, 57, 61, 64, 66]
  const eMinor = [40, 55, 59, 62, 66]
  const aSus = [45, 55, 59, 62, 64]
  const score = [
    g, fSharpMinor, bMinor, [45, 57, 61, 66, 71],
    g, d, eMinor, aSus,
    g, fSharpMinor, bMinor, d,
    g, [42, 57, 62, 66, 73], eMinor, [45, 55, 59, 61, 66],
  ]
  score.forEach(([root, ...chord], bar) => {
    const start = bar * 4
    const touch = [1, .84, .96, .86][bar % 4]
    note(start, root, .021 * touch, 0, 3.94)
    chord.forEach((pitch, i) => note(start + .05 + i * .026, pitch, .018 * touch, (i - 1.5) * .16, 3.7))
    if (bar % 4 !== 3) {
      note(start + 2.56, chord[1], .012, .27, 1.45)
      note(start + 2.59, chord[2], .01, -.2, 1.48)
    }
  })

  const melody = [
    [1.56, 71], [2.1, 74], [3.55, 69], [5.02, 66], [6.58, 64],
    [8.55, 74], [10, 73], [11.55, 69], [14, 71],
    [16.6, 69], [17.55, 71], [18.06, 74], [21.02, 76], [22.57, 73],
    [30.6, 64], [31.55, 69], [33.54, 71], [34.13, 74], [35.53, 78],
    [37.05, 76], [38.59, 73], [40.6, 74], [42.04, 69], [45.54, 66],
    [48.6, 62], [49.56, 66], [50.04, 69], [53.55, 73], [55.02, 74],
    [57.56, 71], [59.03, 69], [61.54, 66], [62.58, 64],
  ]
  melody.forEach(([at, pitch], i) => note(at, pitch, i % 3 ? .027 : .022, .12, 2.1))
  note(25.5, 76, .011, -.42, 2, bell)
  note(26.3, 71, .012, -.36, 3, bell)

  // A quiet city bed and two passing trains. Stagger the rumble between
  // channels, with paired soft rail sounds under each pass.
  for (const channel of [left, right]) {
    let rumble = 0
    let air = 0
    for (let i = 0; i < channel.length; i++) {
      const noise = Math.random() * 2 - 1
      rumble += .046 * (noise - rumble)
      air += .23 * (noise - air)
      const time = i / beat
      const side = channel === left ? -.8 : .8
      const distance = Math.min(Math.abs(time - 11 - side), Math.abs(time - 31 + side))
      const pass = Math.max(0, 1 - distance / 6.5) ** 2
      const wheel = time % .75
      const joint = Math.max(0, 1 - 16 * Math.min(Math.abs(wheel - .1), Math.abs(wheel - .23)))
      const edge = Math.min(1, i / 400, (channel.length - 1 - i) / 400)
      channel[i] += edge * (rumble * (.019 + pass * .083) + air * (.003 + pass * (.014 + .03 * joint)))
    }
  }
  return track
}

function createCity(context: AudioContext) {
  const music = context.createBufferSource()
  music.buffer = nightTrain(context)
  music.loop = true
  const master = context.createGain()
  master.gain.value = 0
  const cut = context.createBiquadFilter()
  cut.type = 'highpass'
  cut.frequency.value = 42
  cut.Q.value = -3
  music.connect(cut).connect(master).connect(context.destination)

  // A dark dotted-eighth echo trails the keys and the station chime.
  const echo = context.createDelay()
  echo.delayTime.value = .625
  const soft = context.createBiquadFilter()
  soft.frequency.value = 1250
  soft.Q.value = -3
  const send = context.createGain()
  send.gain.value = .16
  cut.connect(echo).connect(soft).connect(send).connect(master)
  send.connect(echo)
  music.start()

  let timer = 0
  let generation = 0
  function play(onError: () => void) {
    window.clearTimeout(timer)
    const request = ++generation
    void context.resume().catch(() => {
      if (request === generation) onError()
    })
    master.gain.setTargetAtTime(1, context.currentTime, .19)
  }
  function pause(hidden = false) {
    generation++
    window.clearTimeout(timer)
    if (hidden) {
      master.gain.setValueAtTime(0, context.currentTime)
      void context.suspend()
    } else {
      master.gain.setTargetAtTime(0, context.currentTime, .06)
      timer = window.setTimeout(() => void context.suspend(), 450)
    }
  }
  function dispose() {
    generation++
    window.clearTimeout(timer)
    void context.close()
  }
  return { play, pause, dispose }
}

export function CitySound() {
  const audio = useRef<ReturnType<typeof createCity> | null>(null)
  const [state, setState] = useState<'on' | 'off' | 'error'>('off')
  const playing = state === 'on'
  const unavailable = state === 'error'

  useEffect(() => () => audio.current?.dispose(), [])
  useEffect(() => {
    if (!playing) return
    function sync() {
      if (document.hidden) audio.current?.pause(true)
      else audio.current?.play(fail)
    }
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [playing])

  function fail() {
    audio.current?.dispose()
    audio.current = null
    setState('error')
  }

  function toggle() {
    if (unavailable) return
    if (playing) {
      audio.current?.pause()
      setState('off')
      return
    }
    let context: AudioContext | undefined
    try {
      if (!audio.current) {
        context = new AudioContext()
        audio.current = createCity(context)
      }
      audio.current.play(fail)
      setState('on')
    } catch {
      if (!audio.current) void context?.close()
      fail()
    }
  }

  const label = unavailable ? 'City soundtrack unavailable' : 'City soundtrack'
  return (
    <button type="button" className="city-sound" aria-label={label}
      aria-pressed={playing} aria-disabled={unavailable}
      title={unavailable ? label : playing ? 'Mute city soundtrack' : 'Play city soundtrack'}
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
