import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader'
import {
  BOOTH_TOPICS,
  COMMUNICATION_CONCEPTS,
  FILLER_WORDS,
  LINKS,
  STOP_WORDS,
  TOPIC_KNOWLEDGE,
} from '../data/content'
import { CheckIcon, DownloadIcon, ExternalIcon, MicIcon, PlayIcon } from '../components/Icons'
import { exportSpeakScoreCard } from '../utils/exportCard'

const DURATION = 30
const SpeechRecognitionAPI =
  typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)

function buildDemoTranscript(activeTopic) {
  let domainWords = []
  for (const [key, data] of Object.entries(TOPIC_KNOWLEDGE)) {
    if (activeTopic.toLowerCase().includes(key)) {
      domainWords = data.domainTerms?.slice(0, 4) || []
      break
    }
  }
  const titleKeywords = activeTopic
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3 && !STOP_WORDS.has(w.toLowerCase()))
    .slice(0, 3)

  const anchor = domainWords.length ? domainWords.join(', ') : titleKeywords.join(' and ') || 'clarity'
  const opening = titleKeywords.join(' ') || 'this prompt'

  return (
    `When you think about ${opening}, the real takeaway comes down to ${anchor} and human trust. ` +
    `In college debates and real interviews alike, audiences connect immediately when you lead with one sharp story, ` +
    `support it with concrete perspective, and avoid rushing your pause. ` +
    `That clarity actually builds lasting confidence across every room you walk into, proving structure beats perfection every time.`
  )
}

const ABSURD_PATTERNS = [
  {
    pattern:
      /\beat\s+(linkedin|software|internet|crypto|ai|algorithm|cloud|corporate|pitch|branding|website|network)\b/i,
    label: 'nonsensical pairing',
  },
  {
    pattern: /\b(bla\s+bla|blah\s+blah|yada\s+yada|gibberish|nonsense)\b/i,
    label: 'filler babble',
  },
]

const DISCONNECT_PHRASES = [
  'not related',
  'no sense',
  'unrelated',
  'nothing to do',
  'dont know',
  "don't know",
  'makes no sense',
  'is not related',
  'are not related',
]

function pickRandomTopic(current) {
  const pool = BOOTH_TOPICS.filter((t) => t !== current)
  return pool[Math.floor(Math.random() * pool.length)] || BOOTH_TOPICS[0]
}

function checkTopicCoherence(text, activeTopic) {
  const lower = text.toLowerCase()
  const clean = lower.replace(/[^\w\s]/g, ' ')
  const words = clean.split(/\s+/).filter(Boolean)

  for (const item of ABSURD_PATTERNS) {
    if (item.pattern.test(lower)) {
      return {
        isCoherent: false,
        status: 'Incoherent statement',
        note: 'Your response contained nonsensical phrases. Focus on building a clear, realistic point around the topic.',
      }
    }
  }

  for (const phrase of DISCONNECT_PHRASES) {
    if (lower.includes(phrase)) {
      return {
        isCoherent: false,
        status: 'Topic disconnect',
        note: `Instead of saying the prompt ideas are "${phrase}", try building an original bridge or analogy between them.`,
      }
    }
  }

  let knowledge = null
  for (const [key, data] of Object.entries(TOPIC_KNOWLEDGE)) {
    if (activeTopic.toLowerCase().includes(key)) {
      knowledge = data
      break
    }
  }

  const titleWords = activeTopic
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w))

  let titleMatches = 0
  const nonTitleContent = []
  words.forEach((w) => {
    if (titleWords.includes(w)) titleMatches += 1
    else if (!STOP_WORDS.has(w) && w.length > 2) nonTitleContent.push(w)
  })

  if (words.length > 0 && titleMatches / words.length > 0.45 && new Set(nonTitleContent).size < 3) {
    return {
      isCoherent: false,
      status: 'Topic repetition',
      note: 'You mostly repeated words from the prompt without adding an argument or example.',
    }
  }

  const matched = new Set()
  titleWords.forEach((tw) => {
    if (words.includes(tw)) matched.add(tw)
  })

  const matchTerm = (term) => {
    if (term.includes(' ')) return lower.includes(term)
    return words.some((w) => {
      if (w === term) return true
      if (w.length >= 4 && term.length >= 4) {
        return w.startsWith(term.slice(0, 4)) || term.startsWith(w.slice(0, 4))
      }
      return false
    })
  }

  let domainHits = 0
  if (knowledge?.domainTerms) {
    knowledge.domainTerms.forEach((term) => {
      if (matchTerm(term)) {
        matched.add(term)
        domainHits += 1
      }
    })
  }

  let commHits = 0
  COMMUNICATION_CONCEPTS.forEach((term) => {
    if (matchTerm(term)) {
      matched.add(term)
      commHits += 1
    }
  })

  if (knowledge?.alienKeywords) {
    const alien = knowledge.alienKeywords.filter((k) => lower.includes(k))
    const analogy = (knowledge.allowedAnalogyPhrases || []).some((p) => lower.includes(p))
    if (alien.length >= 2 && !analogy) {
      return {
        isCoherent: false,
        status: 'Off-topic drift',
        note: `Your response drifted into unrelated terms (${alien.slice(0, 3).join(', ')}) without connecting back to the prompt.`,
      }
    }
  }

  const enoughSubstance =
    ((domainHits >= 1 || titleMatches >= 1) && (commHits >= 1 || domainHits >= 2)) ||
    matched.size >= 3

  if (!enoughSubstance) {
    return {
      isCoherent: false,
      status: 'Off-topic or sparse',
      note: 'Try anchoring your 30-second response directly to the prompt with one clear reason or real-life example.',
    }
  }

  return {
    isCoherent: true,
    status: 'On-topic',
    concepts: Array.from(matched).slice(0, 5),
  }
}

function evaluateTake(text, seconds, topic, voiceRatio) {
  const clean = text.toLowerCase().replace(/[^a-z'\s]/g, ' ')
  const words = clean.split(/\s+/).filter(Boolean)
  const wordCount = words.length

  if (wordCount === 0 && voiceRatio < 0.05) {
    return {
      kind: 'silent',
      score: 0,
      words: 0,
      wpm: 0,
      fillers: {},
      fillerCount: 0,
      relevance: 'No speech detected',
      headline: 'No audible speech was captured.',
      body: 'Your microphone stayed quiet or muted during the session. Check that your input device is unmuted and speak clearly on the next take.',
    }
  }

  if (wordCount < 5) {
    const wpm = seconds > 0 ? Math.round((wordCount / seconds) * 60) : 0
    return {
      kind: 'brief',
      score: 15,
      words: wordCount,
      wpm,
      fillers: {},
      fillerCount: 0,
      relevance: 'Incomplete',
      headline: 'You stepped up—keep talking past the first sentence.',
      body: 'Aim for at least 25–40 words across the 30 seconds so pace, fluency, and filler habits can be evaluated properly.',
    }
  }

  const fillers = {}
  for (const f of FILLER_WORDS) {
    const count = (clean.match(new RegExp(`\\b${f}\\b`, 'g')) || []).length
    if (count > 0) fillers[f] = count
  }
  const fillerCount = Object.values(fillers).reduce((a, b) => a + b, 0)
  const wpm = seconds > 0 ? Math.round((wordCount / seconds) * 60) : 0
  const coherence = checkTopicCoherence(text, topic)

  if (!coherence.isCoherent) {
    return {
      kind: 'incoherent',
      score: 0,
      words: wordCount,
      wpm,
      fillers,
      fillerCount,
      relevance: coherence.status,
      headline: coherence.status,
      body: coherence.note,
    }
  }

  let score = 75
  if (wpm >= 115 && wpm <= 155) score += 18
  else if ((wpm >= 95 && wpm < 115) || (wpm > 155 && wpm <= 175)) score += 8
  else if (wpm < 80 || wpm > 180) score -= 14

  if (wordCount >= 30) score += 7
  else if (wordCount < 12) score -= 12

  if (fillerCount === 0) score += 5
  else if (fillerCount <= 2) score -= 4
  else if (fillerCount <= 4) score -= 10
  else score -= Math.min(22, fillerCount * 3)

  const clamped = Math.min(98, Math.max(25, Math.round(score)))

  const notes = []
  if (wpm < 105) {
    notes.push(`Your pace was ${wpm} WPM—deliberate and calm, though slightly more momentum will keep listeners engaged.`)
  } else if (wpm > 165) {
    notes.push(`Your pace was ${wpm} WPM—high energy, try pausing briefly after each point so key arguments land.`)
  } else {
    notes.push(`Your pace (${wpm} WPM) sat in a natural, conversational range.`)
  }

  if (fillerCount === 0) {
    notes.push('Zero filler words caught—clean delivery.')
  } else if (fillerCount <= 3) {
    notes.push(`${fillerCount} filler word(s) slipped in. Replacing fillers with a 1-second silent pause builds vocal authority.`)
  } else {
    notes.push(`${fillerCount} filler words were picked up. Practising silent pauses instead of vocal crutches is what Fluency Sessions focus on.`)
  }

  return {
    kind: 'scored',
    score: clamped,
    words: wordCount,
    wpm,
    fillers,
    fillerCount,
    relevance: 'On-topic',
    concepts: coherence.concepts,
    headline: clamped >= 85 ? 'Strong, poised delivery.' : 'Good take—clear areas to sharpen.',
    body: notes.join(' '),
  }
}

function useWaveform(canvasRef) {
  const stopRef = useRef(() => {})
  const metricsRef = useRef({ audible: 0, total: 0 })

  const start = useCallback(async () => {
    metricsRef.current = { audible: 0, total: 0 }
    if (!navigator.mediaDevices?.getUserMedia) {
      return { ok: false, reason: 'unsupported' }
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      const ctx = new AudioCtx()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 512
      ctx.createMediaStreamSource(stream).connect(analyser)

      const buffer = new Uint8Array(analyser.fftSize)
      let rafId = 0

      const draw = () => {
        const canvas = canvasRef.current
        if (canvas) {
          const g = canvas.getContext('2d')
          const dpr = window.devicePixelRatio || 1
          const w = (canvas.width = canvas.clientWidth * dpr)
          const h = (canvas.height = canvas.clientHeight * dpr)

          analyser.getByteTimeDomainData(buffer)
          g.clearRect(0, 0, w, h)
          g.lineWidth = 2.5 * dpr
          const waveColor =
            window.getComputedStyle(document.documentElement).getPropertyValue('--th-vermilion-ink').trim() ||
            '#996E2B'
          g.strokeStyle = waveColor
          g.beginPath()

          let sq = 0
          for (let i = 0; i < buffer.length; i++) {
            const norm = (buffer[i] - 128) / 128
            sq += norm * norm
            const x = (i / (buffer.length - 1)) * w
            const y = (buffer[i] / 255) * h
            if (i === 0) g.moveTo(x, y)
            else g.lineTo(x, y)
          }
          g.stroke()

          const rms = Math.sqrt(sq / buffer.length)
          metricsRef.current.total += 1
          if (rms > 0.03) metricsRef.current.audible += 1
        }
        rafId = requestAnimationFrame(draw)
      }
      draw()

      stopRef.current = () => {
        cancelAnimationFrame(rafId)
        stream.getTracks().forEach((t) => t.stop())
        ctx.close().catch(() => {})
      }
      return { ok: true }
    } catch (err) {
      stopRef.current = () => {}
      const name = err?.name || ''
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        return { ok: false, reason: 'denied' }
      }
      if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        return { ok: false, reason: 'no-mic' }
      }
      return { ok: false, reason: 'error' }
    }
  }, [canvasRef])

  return useMemo(
    () => ({
      start,
      stop: () => stopRef.current(),
      getVoiceRatio: () => {
        const { audible, total } = metricsRef.current
        return total > 0 ? audible / total : 0
      },
    }),
    [start]
  )
}

export default function Booth() {
  const [topic, setTopic] = useState(() => pickRandomTopic(''))
  const [lang, setLang] = useState('en-IN')
  const [phase, setPhase] = useState('ready') // ready | countdown | live | done
  const [countdown, setCountdown] = useState(3)
  const [secondsLeft, setSecondsLeft] = useState(DURATION)
  const [finalText, setFinalText] = useState('')
  const [interimText, setInterimText] = useState('')
  const [error, setError] = useState('')
  const [micMode, setMicMode] = useState('full') // full | audio-only | timer-only
  const [result, setResult] = useState(null)
  const [isDemoRun, setIsDemoRun] = useState(false)
  const [exported, setExported] = useState(false)

  const recRef = useRef(null)
  const liveRef = useRef(false)
  const isDemoRef = useRef(false)
  const demoTimerRef = useRef(null)
  const demoRafRef = useRef(null)
  const demoScriptRef = useRef('')
  const micModeRef = useRef('full')
  const mountedRef = useRef(true)
  const startedAtRef = useRef(0)
  const finalRef = useRef('')
  const interimRef = useRef('')
  const canvasRef = useRef(null)
  const wave = useWaveform(canvasRef)

  const stopAll = useCallback(() => {
    liveRef.current = false
    if (demoTimerRef.current) {
      clearInterval(demoTimerRef.current)
      demoTimerRef.current = null
    }
    if (demoRafRef.current) {
      cancelAnimationFrame(demoRafRef.current)
      demoRafRef.current = null
    }
    if (recRef.current) {
      try {
        recRef.current.onend = null
        recRef.current.stop()
      } catch {
        // already stopped
      }
      recRef.current = null
    }
    wave.stop()
  }, [wave])

  const finish = useCallback(() => {
    if (!liveRef.current) return
    const wasDemo = isDemoRef.current
    const elapsed = wasDemo
      ? DURATION
      : Math.min(DURATION, Math.max(2, (performance.now() - startedAtRef.current) / 1000))
    const voiceRatio = wasDemo ? 0.9 : wave.getVoiceRatio()
    const combined = wasDemo
      ? demoScriptRef.current || `${finalRef.current} ${interimRef.current}`.trim()
      : `${finalRef.current} ${interimRef.current}`.trim()
    stopAll()

    if (wasDemo) {
      finalRef.current = combined
      setFinalText(combined)
      setInterimText('')
      setResult(evaluateTake(combined, DURATION, topic, voiceRatio))
      setPhase('done')
      return
    }

    if (!SpeechRecognitionAPI || micModeRef.current !== 'full') {
      setResult({
        kind: 'fallback',
        score: null,
        words: null,
        wpm: null,
        fillers: {},
        fillerCount: 0,
        voiceRatio,
        relevance: 'Timed Practice',
        headline: '30-second practice take complete.',
        body:
          voiceRatio > 0.05
            ? 'Your microphone detected steady vocal activity across the round. Because your browser does not expose SpeechRecognition, automated transcription and WPM scoring are unavailable here—ask yourself whether you paused cleanly instead of using "um" or "like".'
            : 'Timed round complete. Speech-to-text diagnostics require Chrome or Edge with microphone access enabled.',
      })
    } else {
      setResult(evaluateTake(combined, elapsed, topic, voiceRatio))
    }

    setInterimText('')
    setPhase('done')
  }, [stopAll, topic, wave])

  const goLive = useCallback(async () => {
    setError('')
    const mic = await wave.start()
    if (!mountedRef.current) {
      wave.stop()
      return
    }
    if (!mic.ok) {
      if (mic.reason === 'denied') {
        setError(
          'Microphone permission was denied. Allow microphone access for this site in your browser settings and try again.'
        )
        setPhase('ready')
        return
      }
      if (mic.reason === 'no-mic') {
        setError('No microphone was detected on this device. Connect a microphone or headset and try again.')
        setPhase('ready')
        return
      }
      micModeRef.current = 'timer-only'
      setMicMode('timer-only')
    } else {
      const nextMode = SpeechRecognitionAPI ? 'full' : 'audio-only'
      micModeRef.current = nextMode
      setMicMode(nextMode)
    }

    startedAtRef.current = performance.now()
    liveRef.current = true
    setPhase('live')

    if (!SpeechRecognitionAPI || !mic.ok) return

    const rec = new SpeechRecognitionAPI()
    rec.lang = lang
    rec.continuous = true
    rec.interimResults = true

    rec.onresult = (event) => {
      let fin = ''
      let mid = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0].transcript
        if (event.results[i].isFinal) fin += `${t} `
        else mid += t
      }
      if (fin) {
        finalRef.current += fin
        setFinalText(finalRef.current)
      }
      interimRef.current = mid
      setInterimText(mid)
    }

    rec.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        stopAll()
        setError('Microphone or speech recognition permission was blocked by the browser.')
        setPhase('ready')
      }
    }

    rec.onend = () => {
      if (liveRef.current) {
        try {
          rec.start()
        } catch {
          // ignore rapid restart
        }
      }
    }

    recRef.current = rec
    try {
      rec.start()
    } catch {
      // ignore
    }
  }, [lang, stopAll, wave])

  useEffect(() => {
    if (phase !== 'countdown') return
    if (countdown === 0) {
      goLive()
      return
    }
    const id = setTimeout(() => setCountdown((c) => c - 1), 800)
    return () => clearTimeout(id)
  }, [countdown, goLive, phase])

  useEffect(() => {
    if (phase !== 'live') return
    const id = setInterval(() => {
      const remaining = Math.max(0, DURATION - (performance.now() - startedAtRef.current) / 1000)
      setSecondsLeft(remaining)
      if (remaining <= 0) finish()
    }, 100)
    return () => clearInterval(id)
  }, [finish, phase])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      stopAll()
    }
  }, [stopAll])

  const begin = () => {
    setError('')
    setResult(null)
    setExported(false)
    setIsDemoRun(false)
    isDemoRef.current = false
    demoScriptRef.current = ''
    setFinalText('')
    setInterimText('')
    finalRef.current = ''
    interimRef.current = ''
    setSecondsLeft(DURATION)
    setCountdown(3)
    setPhase('countdown')
  }

  const runDemoSimulation = useCallback(() => {
    stopAll()
    setError('')
    setResult(null)
    setExported(false)
    const fullScript = buildDemoTranscript(topic)
    const words = fullScript.split(/\s+/)
    demoScriptRef.current = fullScript
    isDemoRef.current = true
    setIsDemoRun(true)
    micModeRef.current = 'full'
    setMicMode('full')
    finalRef.current = ''
    interimRef.current = ''
    setFinalText('')
    setInterimText('')
    setSecondsLeft(DURATION)
    liveRef.current = true
    startedAtRef.current = performance.now()
    setPhase('live')

    const totalDemoMs = 2600
    const drawWave = (now) => {
      if (!liveRef.current || !isDemoRef.current) return
      const canvas = canvasRef.current
      if (canvas) {
        const ctx = canvas.getContext('2d')
        const dpr = window.devicePixelRatio || 1
        const w = canvas.clientWidth
        const h = canvas.clientHeight
        if (w && h) {
          if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
            canvas.width = w * dpr
            canvas.height = h * dpr
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
          ctx.clearRect(0, 0, w, h)
          const bars = 32
          const gap = w / bars
          const t = now * 0.008
          const isDark = document.documentElement.dataset.theme === 'dark'
          ctx.fillStyle = isDark ? '#D6B479' : '#996E2B'
          for (let i = 0; i < bars; i++) {
            const amp = 0.35 + 0.55 * Math.abs(Math.sin(t + i * 0.45)) * Math.abs(Math.cos(t * 0.6 - i * 0.22))
            const barH = Math.max(5, amp * h * 0.72)
            ctx.fillRect(i * gap + gap * 0.22, (h - barH) / 2, gap * 0.56, barH)
          }
        }
      }
      demoRafRef.current = requestAnimationFrame(drawWave)
    }
    demoRafRef.current = requestAnimationFrame(drawWave)

    demoTimerRef.current = setInterval(() => {
      if (!liveRef.current || !isDemoRef.current) return
      const elapsedDemo = performance.now() - startedAtRef.current
      const pct = Math.min(1, elapsedDemo / totalDemoMs)
      setSecondsLeft(Math.max(0, DURATION * (1 - pct)))
      const count = Math.max(1, Math.floor(pct * words.length))
      const soFar = words.slice(0, count).join(' ')
      finalRef.current = soFar
      setFinalText(soFar)
      if (pct >= 1) {
        finish()
      }
    }, 55)
  }, [finish, stopAll, topic])

  const progress = 1 - secondsLeft / DURATION
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const shareUrl =
    result && result.score !== null
      ? `https://wa.me/?text=${encodeURIComponent(
          `I scored ${result.score}/100 on the InteractUp 30-second Speak Booth. Topic: "${topic}". Try it: ${window.location.origin}/#/booth`
        )}`
      : LINKS.boothShareGroup

  return (
    <>
      <PageHeader
        eyebrow="Interactive Practice Tool"
        title="The 30-second Speak Booth."
        intro="Stage fear fades with real reps. Draw an impromptu topic, speak for 30 seconds against a live waveform, and review your pacing, filler words, and topic focus."
      />

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[1.55fr_1fr] lg:items-start">
          {/* Interactive Console */}
          <div data-tour-stop="booth-console" className="spotlight-panel rounded-3xl p-6 shadow-lg sm:p-10" aria-live="polite">
            {phase === 'ready' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-contrast-rule pb-4">
                  <span className="font-mono inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-contrast-accent">
                    <MicIcon className="h-4 w-4" />
                    Microphone Ready
                  </span>

                  <label className="inline-flex items-center gap-2 text-xs text-contrast-muted">
                    <span>Accent / Recognition:</span>
                    <select
                      value={lang}
                      onChange={(e) => setLang(e.target.value)}
                      className="rounded-lg border border-contrast-rule bg-contrast-inner px-2.5 py-1 text-xs font-medium text-contrast-ink"
                    >
                      <option value="en-IN">English (India)</option>
                      <option value="en-US">English (US)</option>
                    </select>
                  </label>
                </div>

                <p className="font-mono mt-6 text-xs font-semibold uppercase tracking-wider text-contrast-muted">
                  Your Impromptu Topic
                </p>
                <p className="font-editorial mt-2 text-3xl font-medium leading-tight text-contrast-ink sm:text-4xl">
                  {topic}
                </p>

                <div className="mt-5">
                  <label className="block text-xs text-contrast-muted">
                    Or pick a specific prompt:
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-contrast-rule bg-contrast-inner px-3 py-2.5 text-sm text-contrast-ink"
                    >
                      {BOOTH_TOPICS.map((t) => (
                        <option key={t} value={t} className="bg-surface text-ink">
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="mt-5 rounded-xl border border-ochre/40 bg-ochre-soft p-4 text-sm text-ochre"
                  >
                    {error}
                  </p>
                )}

                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={begin} className="btn btn-accent">
                    Start 30s Challenge
                  </button>
                  <button
                    type="button"
                    onClick={runDemoSimulation}
                    className="btn btn-light-on-dark"
                  >
                    <PlayIcon className="h-3.5 w-3.5" />
                    Judges Demo Take
                  </button>
                  <button
                    type="button"
                    onClick={() => setTopic(pickRandomTopic(topic))}
                    className="btn btn-ghost-dark"
                  >
                    Shuffle Topic
                  </button>
                </div>
                <p className="mt-3 text-xs text-contrast-muted">
                  On a muted device or strict kiosk browser? Click{' '}
                  <strong className="text-contrast-ink">Judges Demo Take</strong> to simulate a live
                  spoken round and preview instant WPM, filler tracking &amp; PNG export.
                </p>
              </div>
            )}

            {phase === 'countdown' && (
              <div className="flex min-h-72 flex-col items-center justify-center text-center">
                <p className="max-w-lg text-sm text-contrast-muted">{topic}</p>
                <p className="font-display mt-5 text-8xl font-bold tabular-nums text-contrast-accent">
                  {countdown || 'Go'}
                </p>
                <p className="font-mono mt-3 text-xs uppercase tracking-[0.16em] text-contrast-muted">
                  Take a breath &amp; open strong
                </p>
              </div>
            )}

            {phase === 'live' && (
              <div>
                <div className="flex flex-wrap items-center gap-6">
                  <svg
                    width="112"
                    height="112"
                    viewBox="0 0 120 120"
                    className="shrink-0"
                    role="img"
                    aria-label={`${Math.ceil(secondsLeft)} seconds remaining`}
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="var(--th-contrast-rule)"
                      strokeWidth="7"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={radius}
                      fill="none"
                      stroke="var(--th-vermilion)"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={circumference * progress}
                      transform="rotate(-90 60 60)"
                    />
                    <text
                      x="60"
                      y="69"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                      fontSize="28"
                      fontWeight="700"
                      fill="var(--th-contrast-ink)"
                    >
                      {Math.ceil(secondsLeft)}s
                    </text>
                  </svg>

                  <div className="min-w-0 flex-1">
                    <span className="font-mono inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-contrast-accent">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-contrast-accent" />
                      {isDemoRun ? 'Judges Demo Mode · Simulated Take' : 'Live · Speak Now'}
                    </span>
                    <p className="font-editorial mt-1.5 text-2xl font-medium text-contrast-ink sm:text-3xl">
                      {topic}
                    </p>
                  </div>
                </div>

                <canvas
                  ref={canvasRef}
                  className="mt-6 h-24 w-full rounded-2xl border border-contrast-rule bg-contrast-inner"
                  aria-hidden="true"
                />

                <div className="mt-5 min-h-24 rounded-2xl border border-contrast-rule bg-contrast-inner p-4 text-sm leading-relaxed">
                  {micMode === 'full' ? (
                    <>
                      <span className="text-contrast-ink">{finalText}</span>
                      <span className="text-contrast-muted">{interimText}</span>
                      {!finalText && !interimText && (
                        <span className="text-contrast-muted">Listening for your voice...</span>
                      )}
                    </>
                  ) : (
                    <span className="text-contrast-muted">
                      {micMode === 'audio-only'
                        ? 'Microphone waveform active. Speech-to-text is unavailable in this browser, so keep speaking steadily until the timer completes.'
                        : 'Timed practice mode active. Keep speaking clearly until the 30 seconds end.'}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button type="button" onClick={finish} className="btn btn-light-on-dark">
                    Finish Early &amp; Evaluate
                  </button>
                </div>
              </div>
            )}

            {phase === 'done' && result && (
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-contrast-rule pb-6">
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-contrast-accent">
                      {isDemoRun ? 'Demo Simulation · ' : 'Take Diagnostic · '}
                      {result.relevance}
                    </span>
                    {result.score !== null ? (
                      <p className="font-display mt-2 text-6xl font-bold tabular-nums text-contrast-ink sm:text-7xl">
                        {result.score}
                        <span className="text-2xl text-contrast-muted">/100</span>
                      </p>
                    ) : (
                      <p className="font-editorial mt-2 text-3xl font-medium text-contrast-ink">
                        {result.headline}
                      </p>
                    )}
                  </div>

                  {result.score !== null && (
                    <p className="font-editorial max-w-sm text-2xl font-medium text-contrast-ink">
                      {result.headline}
                    </p>
                  )}
                </div>

                {result.words !== null && (
                  <dl className="mt-6 grid grid-cols-3 gap-3">
                    <div className="rounded-2xl border border-contrast-rule bg-contrast-inner p-4">
                      <dd className="font-display text-3xl font-bold tabular-nums text-contrast-ink">{result.words}</dd>
                      <dt className="text-xs text-contrast-muted">Words</dt>
                    </div>
                    <div className="rounded-2xl border border-contrast-rule bg-contrast-inner p-4">
                      <dd className="font-display text-3xl font-bold tabular-nums text-contrast-ink">{result.wpm}</dd>
                      <dt className="text-xs text-contrast-muted">Words / min</dt>
                    </div>
                    <div className="rounded-2xl border border-contrast-rule bg-contrast-inner p-4">
                      <dd className="font-display text-3xl font-bold tabular-nums text-contrast-ink">
                        {result.fillerCount}
                      </dd>
                      <dt className="text-xs text-contrast-muted">Filler words</dt>
                    </div>
                  </dl>
                )}

                {result.fillerCount > 0 && (
                  <p className="mt-4 text-xs text-contrast-accent">
                    Fillers noticed:{' '}
                    {Object.entries(result.fillers)
                      .map(([w, n]) => `"${w}" ×${n}`)
                      .join(', ')}
                  </p>
                )}

                {(finalText || interimText) && (
                  <div className="mt-5 rounded-2xl border border-contrast-rule bg-contrast-inner p-4">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-contrast-muted">
                      Captured Transcript
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-contrast-ink">
                      &ldquo;{`${finalText} ${interimText}`.trim()}&rdquo;
                    </p>
                  </div>
                )}

                <p className="mt-5 text-sm leading-relaxed text-contrast-muted">{result.body}</p>

                <div className="mt-7 flex flex-wrap gap-3">
                  {result.score !== null && (
                    <button
                      type="button"
                      onClick={async () => {
                        await exportSpeakScoreCard({
                          topic,
                          ...result,
                          isDemo: isDemoRun,
                          theme: document.documentElement.dataset.theme || 'light',
                        })
                        setExported(true)
                      }}
                      className="btn btn-accent"
                    >
                      {exported ? <CheckIcon className="h-4 w-4" /> : <DownloadIcon className="h-4 w-4" />}
                      {exported ? 'Score Card Downloaded' : 'Download PNG Score Card'}
                    </button>
                  )}
                  <a
                    href={LINKS.fluencyForm}
                    target="_blank"
                    rel="noreferrer"
                    className={result.score !== null ? 'btn btn-light-on-dark' : 'btn btn-accent'}
                  >
                    Practise in Fluency Batch
                    <ExternalIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={shareUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost-dark"
                  >
                    Share on WhatsApp
                    <ExternalIcon className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setIsDemoRun(false)
                      isDemoRef.current = false
                      setTopic(pickRandomTopic(topic))
                      setPhase('ready')
                    }}
                    className="btn btn-ghost-dark"
                  >
                    Try Another Topic
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Honest Guide & Browser Behavior Notes */}
          <aside data-tour-stop="booth-rubric" className="space-y-6">
            <div className="surface-card rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-lg font-bold text-ink">How the booth works</h2>
              <ol className="mt-5 space-y-5">
                {[
                  ['01', 'Draw a spontaneous topic', 'Shuffle or select an impromptu prompt just like InteractUp weekend debates.'],
                  ['02', 'Speak for 30 seconds', 'Microphone access is requested only when you begin and stops immediately when the session ends.'],
                  ['03', 'Review honest diagnostics', 'See pacing (WPM), filler counts, topic alignment, and your captured transcript.'],
                ].map(([num, heading, desc]) => (
                  <li key={num} className="flex gap-4">
                    <span className="font-mono text-sm font-bold text-vermilion-ink">{num}</span>
                    <div>
                      <p className="font-display text-base font-semibold text-ink">{heading}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-3xl border border-rule bg-paper-warm p-6 text-xs leading-relaxed text-ink-soft">
              <p className="font-semibold text-ink">Microphone &amp; Speech Processing Notice</p>
              <p className="mt-2">
                {SpeechRecognitionAPI
                  ? 'Live audio visualization runs in your browser and InteractUp does not upload or store recordings on an InteractUp server. Note that your browser’s built-in SpeechRecognition engine (such as Chrome or Edge) may route audio to your browser vendor’s speech service to generate transcripts.'
                  : 'Speech-to-text transcription is not available in this browser, so Speak Booth runs as a timed 30-second practice round with vocal activity detection where microphone access is available. For full transcript and WPM diagnostics, use Chrome or Edge.'}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
