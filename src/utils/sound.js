// Lightweight Web Audio UI tactile sound synthesizer (zero external audio files required).

let audioCtx = null
let soundEnabled = true

export function setSoundEnabled(enabled) {
  soundEnabled = Boolean(enabled)
}

export function isSoundEnabled() {
  return soundEnabled
}

function getContext() {
  if (typeof window === 'undefined' || !soundEnabled) return null
  const Ctor = window.AudioContext || window.webkitAudioContext
  if (!Ctor) return null
  if (!audioCtx) {
    try {
      audioCtx = new Ctor()
    } catch {
      return null
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

/**
 * Crisp organic tactile wood/ceramic tap for buttons, links, tabs, and cards.
 */
export function playClickSound(variant = 'tap') {
  const ctx = getContext()
  if (!ctx) return

  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  if (variant === 'toggle') {
    osc.type = 'sine'
    osc.frequency.setValueAtTime(540, now)
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.055)
    gain.gain.setValueAtTime(0.065, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.08)
    return
  }

  if (variant === 'nav') {
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(420, now)
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.048)
    gain.gain.setValueAtTime(0.055, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.07)
    return
  }

  // Default subtle tactile click
  osc.type = 'sine'
  osc.frequency.setValueAtTime(680, now)
  osc.frequency.exponentialRampToValueAtTime(320, now + 0.036)
  gain.gain.setValueAtTime(0.055, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(now)
  osc.stop(now + 0.05)
}
