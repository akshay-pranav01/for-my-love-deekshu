// Tiny synthesised sound kit (Web Audio), so no audio files are needed.
let ctx: AudioContext | null = null
export function audio() {
  ctx = ctx || new (window.AudioContext || (window as any).webkitAudioContext)()
  ctx.resume?.()
  return ctx
}
const safe = <A extends any[]>(fn: (a: AudioContext, ...args: A) => void) => (...args: A) => { try { fn(audio(), ...args) } catch {} }

let noiseBuf: AudioBuffer | null = null
function noise(a: AudioContext) {
  if (noiseBuf && noiseBuf.sampleRate === a.sampleRate) return noiseBuf
  const len = a.sampleRate * .5; noiseBuf = a.createBuffer(1, len, a.sampleRate)
  const d = noiseBuf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1
  return noiseBuf
}
function tone(a: AudioContext, freq: number, at: number, dur: number, vol = .2, type: OscillatorType = 'sine', glideTo?: number) {
  const o = a.createOscillator(), g = a.createGain()
  o.type = type; o.frequency.setValueAtTime(freq, at); if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, at + dur)
  g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .008); g.gain.exponentialRampToValueAtTime(.0001, at + dur)
  o.connect(g).connect(a.destination); o.start(at); o.stop(at + dur + .02)
}
function burst(a: AudioContext, at: number, dur: number, vol: number, freq: number, q = 1, type: BiquadFilterType = 'bandpass') {
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain()
  s.buffer = noise(a); f.type = type; f.frequency.value = freq; f.Q.value = q
  g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(.0001, at + dur)
  s.connect(f).connect(g).connect(a.destination); s.start(at, Math.random() * .4, dur + .02)
}
const sparkle = (a: AudioContext, at: number, notes: number[], step = .07, vol = .12) =>
  notes.forEach((n, i) => { tone(a, n, at + i * step, .5, vol, 'triangle'); tone(a, n * 2, at + i * step, .3, vol * .3) })

/** Slot machine: lever clunk, then ticking reels that each land with a clunk. */
export const slotSpin = safe((a, reels: number[]) => {
  const t = a.currentTime
  burst(a, t, .12, .5, 220, 2, 'lowpass'); tone(a, 140, t, .15, .25, 'square', 60)
  reels.forEach((dur, r) => {
    // ticks slow down as each reel decelerates
    for (let x = 0; x < 1; x += .02 + x * x * .09) {
      const at = t + .1 + dur * (1 - (1 - x) ** 2)
      if (at > t + dur - .05) break
      tone(a, 900 + r * 160, at, .03, .05, 'square')
    }
    burst(a, t + dur, .09, .45, 380, 3); tone(a, 180, t + dur, .12, .2, 'square', 90)
  })
})
/** Normal result: a short bright ding-ding. */
export const slotWin = safe(a => sparkle(a, a.currentTime, [784, 1175], .09, .14))
/** Jackpot: bell fanfare plus a shower of coins. */
export const jackpot = safe(a => {
  const t = a.currentTime
  ;[523, 659, 784, 1047].forEach((n, i) => { tone(a, n, t + i * .11, .35, .16, 'square'); tone(a, n / 2, t + i * .11, .3, .08, 'triangle') })
  ;[1047, 1319, 1568, 2093].forEach(n => tone(a, n, t + .5, 1.1, .08, 'triangle'))
  for (let i = 0; i < 26; i++) { const at = t + .45 + i * .06 + Math.random() * .04; tone(a, 2400 + Math.random() * 1800, at, .09, .06, 'sine'); tone(a, 3600 + Math.random() * 1200, at + .02, .06, .03) }
})

/** One grain of scratchy foil noise; call repeatedly while scratching. */
let lastScratch = 0
export const scratch = safe(a => {
  const now = performance.now(); if (now - lastScratch < 45) return; lastScratch = now
  burst(a, a.currentTime, .06 + Math.random() * .04, .22, 2500 + Math.random() * 3500, .9)
})
/** Card fully revealed: twinkly reward arpeggio. */
export const reward = safe(a => {
  const t = a.currentTime
  sparkle(a, t, [659, 784, 988, 1319, 1568], .075, .13)
  ;[1319, 1661, 1976].forEach(n => tone(a, n, t + .42, 1, .06, 'triangle'))
})

/** "Yes!": party popper bang, a few bubbly pops, then a happy chord. */
export const celebrate = safe(a => {
  const t = a.currentTime
  burst(a, t, .25, .9, 1400, .6); tone(a, 180, t, .12, .5, 'sine', 50)
  for (let i = 0; i < 7; i++) { const at = t + .12 + i * .07 + Math.random() * .05; tone(a, 500 + Math.random() * 700, at, .08, .22, 'sine', 1400 + Math.random() * 900) }
  sparkle(a, t + .3, [523, 659, 784, 1047, 1319], .06, .12)
})
