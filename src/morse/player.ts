import { letterToMorse } from './alphabet'
import { getTiming, type SpeedSetting } from './timing'

let audioCtx: AudioContext | null = null
let playing = false

function getCtx(): AudioContext {
  if (!audioCtx) audioCtx = new AudioContext()
  return audioCtx
}

export function resumeAudio(): void {
  const ctx = getCtx()
  if (ctx.state === 'suspended') void ctx.resume()
}

function beep(durationMs: number, speed: SpeedSetting): Promise<void> {
  const ctx = getCtx()
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.value = 600
  gain.gain.value = 0.3
  osc.connect(gain)
  gain.connect(ctx.destination)
  const now = ctx.currentTime
  osc.start(now)
  osc.stop(now + durationMs / 1000)
  return new Promise((r) => setTimeout(r, durationMs + getTiming(speed).symbolGap))
}

export async function playMorse(
  morse: string,
  speed: SpeedSetting = 'normal',
  onSymbol?: (index: number, symbol: '.' | '-') => void,
): Promise<void> {
  if (playing) return
  playing = true
  const t = getTiming(speed)
  try {
    for (let i = 0; i < morse.length; i++) {
      const sym = morse[i]!
      onSymbol?.(i, sym as '.' | '-')
      await beep(sym === '.' ? t.unit : t.dash, speed)
    }
    await new Promise((r) => setTimeout(r, t.letterGap))
  } finally {
    playing = false
  }
}

export async function playLetter(letter: string, speed: SpeedSetting = 'normal'): Promise<void> {
  const code = letterToMorse(letter)
  if (!code) return
  await playMorse(code, speed)
}

export async function playWord(word: string, speed: SpeedSetting = 'normal'): Promise<void> {
  for (const ch of word) {
    await playLetter(ch, speed)
    await new Promise((r) => setTimeout(r, getTiming(speed).letterGap))
  }
}

export function isPlaying(): boolean {
  return playing
}
