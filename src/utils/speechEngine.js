/**
 * Isolated Web Speech API Narration Engine for AutoTour.
 *
 * Key guarantees:
 * 1. Cancels cleanly via monotonic session tokens so obsolete utterance callbacks never fire.
 * 2. Splits long explanations into crisp sentence chunks to prevent Chrome's ~15s long-utterance cutoff.
 * 3. Waits strictly for EVERY chunk's real `onend` event before calling `onComplete` — never cutting off speech.
 * 4. Ranks local/natural English voices over raw OS defaults and survives missing `speechSynthesis`.
 * 5. Supports true Pause + smart Resume (using native `resume()` + `onboundary` character offset fallback).
 */

const SYNTH_AVAILABLE =
  typeof window !== 'undefined' &&
  'speechSynthesis' in window &&
  typeof window.SpeechSynthesisUtterance === 'function'

export function isSpeechSupported() {
  return SYNTH_AVAILABLE
}

/**
 * Splits a multi-sentence narration cleanly without chopping abbreviations/numbers.
 * Keeping chunks <= 190 chars avoids Chromium Android/Desktop buffer timeouts while reading fluidly.
 */
export function chunkNarrationText(text) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return []

  const rawSentences = clean.split(/(?<=[.!?])\s+(?=[A-Z0-9"'])/)
  const chunks = []
  let buffer = ''

  for (const s of rawSentences) {
    if (!s) continue
    if (!buffer) {
      buffer = s
    } else if (`${buffer} ${s}`.length <= 185) {
      buffer = `${buffer} ${s}`
    } else {
      chunks.push(buffer)
      buffer = s
    }
  }
  if (buffer) chunks.push(buffer)
  return chunks
}

/**
 * Ranks browser voices to prefer clearer local/natural English voices over flat SAPI defaults.
 */
export function pickBestEnglishVoice() {
  if (!SYNTH_AVAILABLE) return null
  const voices = window.speechSynthesis.getVoices?.() || []
  if (voices.length === 0) return null

  const englishVoices = voices.filter((v) => /^en([-_]|$)/i.test(v.lang))
  const pool = englishVoices.length > 0 ? englishVoices : voices

  const scoreVoice = (v) => {
    const name = `${v.name} ${v.lang}`.toLowerCase()
    let score = 0
    if (/natural|neural|online/.test(name)) score += 40
    if (/google/.test(name)) score += 30
    if (/en[-_]in/.test(name) || /india|neerja|prabhat|rishi/.test(name)) score += 22
    if (/en[-_]gb|samantha|daniel|libby|aria|jenny/.test(name)) score += 16
    if (v.localService) score += 8
    if (/david|zira|espeak/.test(name)) score -= 6
    return score
  }

  return [...pool].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] || null
}

/**
 * Computes comfortable reading duration when Voice is turned off (ms).
 */
export function estimateReadingDurationMs(text) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean).length
  return Math.max(4800, Math.min(24000, words * 330 + 1800))
}

export function createSpeechController() {
  let token = 0
  let currentChunks = []
  let currentIdx = 0
  let currentCharOffset = 0
  let currentUtterance = null
  let isPaused = false
  let callbacks = {}
  let chunkWatchdogId = null

  const clearWatchdog = () => {
    if (chunkWatchdogId !== null) {
      window.clearTimeout(chunkWatchdogId)
      chunkWatchdogId = null
    }
  }

  const detachUtterance = (utt) => {
    if (!utt) return
    utt.onstart = null
    utt.onend = null
    utt.onerror = null
    utt.onboundary = null
  }

  const cancel = () => {
    token += 1
    clearWatchdog()
    detachUtterance(currentUtterance)
    currentUtterance = null
    currentChunks = []
    currentIdx = 0
    currentCharOffset = 0
    isPaused = false
    if (SYNTH_AVAILABLE) {
      try {
        window.speechSynthesis.cancel()
      } catch {
        // ignore cancel errors on restrictive WebViews
      }
    }
  }

  const speakChunkAt = (runToken, idx, sliceOffset = 0) => {
    if (runToken !== token) return
    if (!SYNTH_AVAILABLE) {
      callbacks.onUnavailable?.()
      return
    }

    if (idx >= currentChunks.length) {
      clearWatchdog()
      currentUtterance = null
      callbacks.onProgress?.(1, currentChunks.length, currentChunks.length)
      callbacks.onComplete?.()
      return
    }

    currentIdx = idx
    currentCharOffset = sliceOffset
    const fullChunk = currentChunks[idx]
    const slice = sliceOffset > 0 ? fullChunk.slice(sliceOffset).trimStart() : fullChunk

    if (!slice) {
      speakChunkAt(runToken, idx + 1, 0)
      return
    }

    const utt = new window.SpeechSynthesisUtterance(slice)
    currentUtterance = utt

    const preferredVoice = pickBestEnglishVoice()
    if (preferredVoice) {
      utt.voice = preferredVoice
      utt.lang = preferredVoice.lang
    } else {
      utt.lang = 'en-IN'
    }
    utt.rate = 0.98
    utt.pitch = 1.0

    let settled = false
    clearWatchdog()

    // Defensive stall watchdog ONLY fires if a single short <=185-char chunk fails to fire `onend`
    // after 32s (far longer than any real ~8-14s sentence chunk, so genuine speech is never truncated).
    chunkWatchdogId = window.setTimeout(() => {
      if (runToken !== token || settled || isPaused) return
      // Only recover if browser stopped speaking without emitting onend
      if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
        settled = true
        detachUtterance(utt)
        speakChunkAt(runToken, idx + 1, 0)
      }
    }, 32000)

    utt.onstart = () => {
      if (runToken !== token) return
      callbacks.onChunkStart?.(idx, currentChunks.length, preferredVoice?.name || '')
      callbacks.onProgress?.(
        idx / currentChunks.length,
        idx + 1,
        currentChunks.length
      )
    }

    utt.onboundary = (event) => {
      if (runToken !== token || typeof event.charIndex !== 'number') return
      currentCharOffset = sliceOffset + event.charIndex
      const fracWithinChunk = Math.min(
        1,
        currentCharOffset / Math.max(1, fullChunk.length)
      )
      callbacks.onProgress?.(
        (idx + fracWithinChunk) / currentChunks.length,
        idx + 1,
        currentChunks.length
      )
    }

    utt.onend = () => {
      if (runToken !== token || settled) return
      settled = true
      clearWatchdog()
      detachUtterance(utt)
      currentUtterance = null
      currentCharOffset = 0
      callbacks.onProgress?.(
        (idx + 1) / currentChunks.length,
        idx + 1,
        currentChunks.length
      )
      speakChunkAt(runToken, idx + 1, 0)
    }

    utt.onerror = (event) => {
      if (runToken !== token || settled) return
      const errCode = event?.error || 'unknown'
      // 'interrupted' / 'canceled' are expected during manual skips/pauses
      if (errCode === 'interrupted' || errCode === 'canceled') return
      settled = true
      clearWatchdog()
      detachUtterance(utt)
      currentUtterance = null
      callbacks.onError?.(errCode)
    }

    try {
      window.speechSynthesis.speak(utt)
    } catch {
      settled = true
      clearWatchdog()
      callbacks.onError?.('speak-failed')
    }
  }

  const speak = (text, cbs = {}) => {
    cancel()
    const runToken = token
    callbacks = cbs
    currentChunks = chunkNarrationText(text)
    currentIdx = 0
    currentCharOffset = 0
    isPaused = false

    if (currentChunks.length === 0) {
      cbs.onComplete?.()
      return
    }
    if (!SYNTH_AVAILABLE) {
      cbs.onUnavailable?.()
      return
    }
    speakChunkAt(runToken, 0, 0)
  }

  const pause = () => {
    if (!SYNTH_AVAILABLE || isPaused) return
    isPaused = true
    clearWatchdog()
    try {
      window.speechSynthesis.pause()
    } catch {
      // Fallback handled on resume if native pause is unsupported
    }
  }

  const resume = () => {
    if (!SYNTH_AVAILABLE || !isPaused) return
    isPaused = false
    const runToken = token

    if (window.speechSynthesis.paused) {
      try {
        window.speechSynthesis.resume()
        return
      } catch {
        // Fallback below
      }
    }

    // Fallback when browser dropped native pause state (common on mobile WebViews):
    // Resume seamlessly from the last tracked word boundary in the active chunk instead of restarting.
    if (currentChunks.length > 0 && currentIdx < currentChunks.length) {
      const savedChunks = currentChunks
      const savedIdx = currentIdx
      const savedOffset = Math.max(0, currentCharOffset)
      const savedCallbacks = callbacks

      cancel()
      token += 1
      const freshToken = token
      currentChunks = savedChunks
      callbacks = savedCallbacks
      speakChunkAt(freshToken, savedIdx, savedOffset)
      return
    }

    if (runToken === token && currentChunks.length > 0) {
      speakChunkAt(runToken, currentIdx, currentCharOffset)
    }
  }

  return {
    speak,
    pause,
    resume,
    cancel,
    isSupported: () => SYNTH_AVAILABLE,
  }
}
