import { useCallback, useEffect, useRef, useState } from 'react'
import { TOUR_STOPS } from '../data/tourScript'
import { navigateTo } from '../router'
import { playClickSound } from '../utils/sound'
import {
  createSpeechController,
  estimateReadingDurationMs,
  isSpeechSupported,
} from '../utils/speechEngine'
import { ArrowRightIcon, CloseIcon, PlayIcon, VolumeIcon } from './Icons'

const STEP_TRANSITION_GAP_MS = 900

function isEditableOrButton(el) {
  if (!el || typeof el.tagName !== 'string') return false
  const tag = el.tagName.toUpperCase()
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    tag === 'BUTTON' ||
    tag === 'A' ||
    Boolean(el.isContentEditable)
  )
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)
  )
}

function getStatusBadgeText(status, chunkInfo, voiceOn) {
  switch (status) {
    case 'preparing':
      return 'Preparing destination'
    case 'navigating':
      return 'Navigating to page'
    case 'scrolling':
      return 'Framing feature'
    case 'explaining':
      return voiceOn && chunkInfo.total > 0
        ? `Explaining (${chunkInfo.current}/${chunkInfo.total})`
        : 'Explaining · Reading guide'
    case 'narration-completed':
      return 'Narration completed'
    case 'paused':
      return 'Paused'
    case 'completed':
      return 'Tour completed'
    default:
      return 'Ready'
  }
}

export default function AutoTour({ open, route, onClose }) {
  const [stopIdx, setStopIdx] = useState(0)
  const [status, setStatus] = useState('preparing') // preparing | navigating | scrolling | explaining | narration-completed | paused | completed
  const [voiceOn, setVoiceOn] = useState(false)
  const [voiceAvailable, setVoiceAvailable] = useState(() => isSpeechSupported())
  const [voiceNotice, setVoiceNotice] = useState('')
  const [stepProgress, setStepProgress] = useState(0)
  const [chunkInfo, setChunkInfo] = useState({ current: 0, total: 0 })
  const [pauseReason, setPauseReason] = useState('')

  const runTokenRef = useRef(0)
  const stopIdxRef = useRef(0)
  const statusRef = useRef('preparing')
  const voiceOnRef = useRef(false)
  const routeRef = useRef(route)
  const expectedRouteRef = useRef(null)

  const speechRef = useRef(null)
  if (!speechRef.current) {
    speechRef.current = createSpeechController()
  }

  const observerRef = useRef(null)
  const waitTimeoutRef = useRef(null)
  const scrollDelayRef = useRef(null)
  const advanceDelayRef = useRef(null)
  const readingIntervalRef = useRef(null)
  const readingStartRef = useRef(0)
  const readingElapsedRef = useRef(0)
  const readingTotalRef = useRef(6000)

  const programmaticScrollUntilRef = useRef(0)
  const dockRef = useRef(null)

  // Sync volatile refs without triggering pipeline re-runs
  routeRef.current = route
  stopIdxRef.current = stopIdx
  statusRef.current = status

  const clearHighlights = useCallback(() => {
    if (typeof document === 'undefined') return
    document.querySelectorAll('[data-tour-active="true"]').forEach((el) => {
      el.removeAttribute('data-tour-active')
    })
  }, [])

  const clearAsyncWork = useCallback(
    (preserveSpeech = false) => {
      if (observerRef.current) {
        observerRef.current.disconnect()
        observerRef.current = null
      }
      if (waitTimeoutRef.current !== null) {
        window.clearTimeout(waitTimeoutRef.current)
        waitTimeoutRef.current = null
      }
      if (scrollDelayRef.current !== null) {
        window.clearTimeout(scrollDelayRef.current)
        scrollDelayRef.current = null
      }
      if (advanceDelayRef.current !== null) {
        window.clearTimeout(advanceDelayRef.current)
        advanceDelayRef.current = null
      }
      if (readingIntervalRef.current !== null) {
        window.clearInterval(readingIntervalRef.current)
        readingIntervalRef.current = null
      }
      if (!preserveSpeech) {
        speechRef.current?.cancel()
      }
    },
    []
  )

  const startReadingProgression = useCallback(
    (stop, token, startFromElapsed = 0, onReadingDone) => {
      if (readingIntervalRef.current !== null) {
        window.clearInterval(readingIntervalRef.current)
        readingIntervalRef.current = null
      }
      const total = estimateReadingDurationMs(stop.caption)
      readingTotalRef.current = total
      readingElapsedRef.current = startFromElapsed
      readingStartRef.current = performance.now() - startFromElapsed
      setStepProgress(Math.min(1, startFromElapsed / total))

      readingIntervalRef.current = window.setInterval(() => {
        if (token !== runTokenRef.current || statusRef.current === 'paused') {
          window.clearInterval(readingIntervalRef.current)
          readingIntervalRef.current = null
          return
        }
        const elapsed = performance.now() - readingStartRef.current
        readingElapsedRef.current = elapsed
        const ratio = Math.min(1, elapsed / total)
        setStepProgress(ratio)
        if (ratio >= 1) {
          window.clearInterval(readingIntervalRef.current)
          readingIntervalRef.current = null
          onReadingDone?.()
        }
      }, 65)
    },
    []
  )

  const startStepRef = useRef(null)

  const scheduleNextAfterCompletion = useCallback((completedIdx, token) => {
    if (token !== runTokenRef.current) return
    setStepProgress(1)

    if (completedIdx >= TOUR_STOPS.length - 1) {
      setStatus('completed')
      statusRef.current = 'completed'
      setPauseReason('Full 11-hub platform walkthrough finished.')
      return
    }

    setStatus('narration-completed')
    statusRef.current = 'narration-completed'
    advanceDelayRef.current = window.setTimeout(() => {
      if (token !== runTokenRef.current) return
      startStepRef.current?.(completedIdx + 1)
    }, STEP_TRANSITION_GAP_MS)
  }, [])

  const beginStopNarration = useCallback(
    (stop, idx, token) => {
      if (token !== runTokenRef.current) return
      setStatus('explaining')
      statusRef.current = 'explaining'
      setPauseReason('')
      setVoiceNotice('')
      readingElapsedRef.current = 0

      if (voiceOnRef.current && speechRef.current?.isSupported()) {
        setChunkInfo({ current: 1, total: 1 })
        speechRef.current.speak(stop.spokenScript || stop.caption, {
          onChunkStart: (chunkIdx, total) => {
            if (token !== runTokenRef.current) return
            setChunkInfo({ current: chunkIdx + 1, total })
          },
          onProgress: (frac) => {
            if (token !== runTokenRef.current) return
            setStepProgress(frac)
          },
          onComplete: () => {
            if (token !== runTokenRef.current) return
            scheduleNextAfterCompletion(idx, token)
          },
          onUnavailable: () => {
            if (token !== runTokenRef.current) return
            setVoiceAvailable(false)
            setVoiceOn(false)
            voiceOnRef.current = false
            setVoiceNotice('Voice unavailable on this browser — reading guide active')
            startReadingProgression(stop, token, 0, () =>
              scheduleNextAfterCompletion(idx, token)
            )
          },
          onError: () => {
            if (token !== runTokenRef.current) return
            setVoiceNotice('Voice synthesis interrupted — switched to timed reading')
            startReadingProgression(stop, token, 0, () =>
              scheduleNextAfterCompletion(idx, token)
            )
          },
        })
      } else {
        setChunkInfo({ current: 0, total: 0 })
        startReadingProgression(stop, token, 0, () =>
          scheduleNextAfterCompletion(idx, token)
        )
      }
    },
    [scheduleNextAfterCompletion, startReadingProgression]
  )

  const scrollAndHighlightElement = useCallback(
    (el, stop, idx, token) => {
      if (token !== runTokenRef.current) return
      clearHighlights()

      if (el) {
        el.setAttribute('data-tour-active', 'true')
        const rect = el.getBoundingClientRect()
        const vpH = window.innerHeight || 768
        const dockReserve = window.innerWidth < 640 ? 188 : 148
        const availableH = Math.max(220, vpH - dockReserve)
        const idealOffset =
          rect.height < availableH
            ? Math.max(24, Math.min(84, (availableH - rect.height) / 2))
            : 24
        const targetY = Math.max(0, window.scrollY + rect.top - idealOffset)

        const reduced = prefersReducedMotion()
        setStatus('scrolling')
        statusRef.current = 'scrolling'
        programmaticScrollUntilRef.current = performance.now() + (reduced ? 120 : 880)
        window.scrollTo({
          top: targetY,
          behavior: reduced ? 'auto' : 'smooth',
        })

        // Brief settle wait so the scrolled target is framed before speech/reading begins
        scrollDelayRef.current = window.setTimeout(
          () => beginStopNarration(stop, idx, token),
          reduced ? 30 : 380
        )
      } else {
        beginStopNarration(stop, idx, token)
      }
    },
    [beginStopNarration, clearHighlights]
  )

  const waitForStopTargetAndRun = useCallback(
    (stop, idx, token) => {
      if (token !== runTokenRef.current || typeof document === 'undefined') return

      const findMountedElement = () => {
        const el = document.querySelector(`[data-tour-stop="${stop.id}"]`)
        if (!el) return null
        const rect = el.getBoundingClientRect()
        return rect.height > 0 ? el : null
      }

      const immediate = findMountedElement()
      if (immediate) {
        // Double-RAF guarantees lazy chunk paint is settled cleanly before measuring scrollTop
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            if (token !== runTokenRef.current) return
            scrollAndHighlightElement(immediate, stop, idx, token)
          })
        })
        return
      }

      setStatus('preparing')
      statusRef.current = 'preparing'

      const finishWith = (el) => {
        if (observerRef.current) {
          observerRef.current.disconnect()
          observerRef.current = null
        }
        if (waitTimeoutRef.current !== null) {
          window.clearTimeout(waitTimeoutRef.current)
          waitTimeoutRef.current = null
        }
        if (token !== runTokenRef.current) return
        window.requestAnimationFrame(() => {
          scrollAndHighlightElement(el, stop, idx, token)
        })
      }

      const observer = new window.MutationObserver(() => {
        const el = findMountedElement()
        if (el) finishWith(el)
      })
      observer.observe(document.getElementById('main') || document.body, {
        childList: true,
        subtree: true,
      })
      observerRef.current = observer

      waitTimeoutRef.current = window.setTimeout(() => {
        finishWith(findMountedElement())
      }, 3600)
    },
    [scrollAndHighlightElement]
  )

  const startStep = useCallback(
    (targetIdx) => {
      const clampedIdx = Math.max(0, Math.min(TOUR_STOPS.length - 1, targetIdx))
      runTokenRef.current += 1
      const token = runTokenRef.current

      clearAsyncWork(false)
      clearHighlights()

      const stop = TOUR_STOPS[clampedIdx]
      setStopIdx(clampedIdx)
      stopIdxRef.current = clampedIdx
      setStepProgress(0)
      setPauseReason('')
      setVoiceNotice('')
      setChunkInfo({ current: 0, total: 0 })

      if (routeRef.current !== stop.route) {
        expectedRouteRef.current = stop.route
        setStatus('navigating')
        statusRef.current = 'navigating'
        playClickSound('nav')
        navigateTo(stop.route)
      } else {
        expectedRouteRef.current = null
        setStatus('preparing')
        statusRef.current = 'preparing'
      }

      waitForStopTargetAndRun(stop, clampedIdx, token)
    },
    [clearAsyncWork, clearHighlights, waitForStopTargetAndRun]
  )

  startStepRef.current = startStep

  const pauseTour = useCallback(
    (reason = 'Paused by user') => {
      if (statusRef.current === 'paused' || statusRef.current === 'completed') return
      clearAsyncWork(true)
      speechRef.current?.pause()
      setStatus('paused')
      statusRef.current = 'paused'
      setPauseReason(reason)
    },
    [clearAsyncWork]
  )

  const resumeTour = useCallback(() => {
    const idx = stopIdxRef.current
    const stop = TOUR_STOPS[idx]
    if (!stop) return

    if (statusRef.current === 'completed') {
      startStep(0)
      return
    }
    if (statusRef.current !== 'paused') return

    const token = runTokenRef.current
    setStatus('explaining')
    statusRef.current = 'explaining'
    setPauseReason('')

    if (voiceOnRef.current && speechRef.current?.isSupported()) {
      speechRef.current.resume()
    } else {
      const elapsed = readingElapsedRef.current
      startReadingProgression(stop, token, elapsed, () =>
        scheduleNextAfterCompletion(idx, token)
      )
    }
  }, [scheduleNextAfterCompletion, startReadingProgression, startStep])

  const exitTour = useCallback(() => {
    runTokenRef.current += 1
    clearAsyncWork(false)
    clearHighlights()
    expectedRouteRef.current = null
    if (typeof document !== 'undefined') {
      document.body.classList.remove('iu-tour-open')
    }
    onClose()
  }, [clearAsyncWork, clearHighlights, onClose])

  const toggleVoice = useCallback(() => {
    if (!speechRef.current?.isSupported()) {
      setVoiceAvailable(false)
      setVoiceNotice('Voice synthesis is unavailable in this browser.')
      return
    }

    const next = !voiceOnRef.current
    voiceOnRef.current = next
    setVoiceOn(next)
    setVoiceNotice('')

    // Stay right on the current stop without resetting page or section progress
    if (statusRef.current === 'completed' || statusRef.current === 'paused') {
      if (!next) speechRef.current?.cancel()
      return
    }

    if (statusRef.current === 'explaining' || statusRef.current === 'narration-completed') {
      runTokenRef.current += 1
      const token = runTokenRef.current
      clearAsyncWork(false)
      const idx = stopIdxRef.current
      const stop = TOUR_STOPS[idx]
      if (stop) beginStopNarration(stop, idx, token)
    }
  }, [beginStopNarration, clearAsyncWork])

  // Start / Clean teardown driven strictly by `open` (StrictMode safe!)
  useEffect(() => {
    if (!open || typeof window === 'undefined') {
      runTokenRef.current += 1
      clearAsyncWork(false)
      clearHighlights()
      if (typeof document !== 'undefined') {
        document.body.classList.remove('iu-tour-open')
      }
      return undefined
    }

    document.body.classList.add('iu-tour-open')
    setVoiceAvailable(isSpeechSupported())

    const onVoicesChanged = () => {
      setVoiceAvailable(isSpeechSupported())
    }
    if (isSpeechSupported()) {
      window.speechSynthesis.addEventListener?.('voiceschanged', onVoicesChanged)
    }

    // Start from the stop matching current route if launched outside Home, else stop 0
    const initialIdx = Math.max(
      0,
      TOUR_STOPS.findIndex((s) => s.route === routeRef.current)
    )
    startStep(routeRef.current === 'home' ? 0 : initialIdx)

    return () => {
      runTokenRef.current += 1
      clearAsyncWork(false)
      clearHighlights()
      document.body.classList.remove('iu-tour-open')
      if (isSpeechSupported()) {
        window.speechSynthesis.removeEventListener?.('voiceschanged', onVoicesChanged)
      }
    }
  }, [open, startStep, clearAsyncWork, clearHighlights])

  // Sync gracefully if visitor manually clicks a route link / Back button while tour stays open
  useEffect(() => {
    if (!open) return
    if (expectedRouteRef.current) {
      if (expectedRouteRef.current === route) {
        expectedRouteRef.current = null
      }
      return
    }
    const currentStop = TOUR_STOPS[stopIdxRef.current]
    if (currentStop && currentStop.route !== route) {
      const targetIdx = TOUR_STOPS.findIndex((s) => s.route === route)
      if (targetIdx >= 0) {
        startStep(targetIdx)
      }
    }
  }, [open, route, startStep])

  // Manual scroll intent pauses tour without fighting; Esc / Arrows / Space keyboard support
  useEffect(() => {
    if (!open || typeof window === 'undefined') return undefined

    const handleUserScroll = (e) => {
      if (dockRef.current?.contains(e.target)) return
      if (performance.now() < programmaticScrollUntilRef.current) return
      if (statusRef.current !== 'paused' && statusRef.current !== 'completed') {
        pauseTour('Paused on manual scroll')
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        exitTour()
        return
      }
      if (isEditableOrButton(document.activeElement)) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        if (stopIdxRef.current < TOUR_STOPS.length - 1) {
          startStep(stopIdxRef.current + 1)
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        if (stopIdxRef.current > 0) {
          startStep(stopIdxRef.current - 1)
        }
      } else if (e.key === ' ') {
        e.preventDefault()
        if (statusRef.current === 'paused' || statusRef.current === 'completed') {
          resumeTour()
        } else {
          pauseTour('Paused with Spacebar')
        }
      }
    }

    window.addEventListener('wheel', handleUserScroll, { passive: true })
    window.addEventListener('touchstart', handleUserScroll, { passive: true })
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('wheel', handleUserScroll)
      window.removeEventListener('touchstart', handleUserScroll)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, pauseTour, resumeTour, exitTour, startStep])

  if (!open) return null

  const stop = TOUR_STOPS[stopIdx] || TOUR_STOPS[0]
  const routeStops = TOUR_STOPS.filter((s) => s.route === stop.route)
  const localStopIndex = Math.max(0, routeStops.findIndex((s) => s.id === stop.id)) + 1
  const overallFraction = Math.min(1, (stopIdx + stepProgress) / TOUR_STOPS.length)

  return (
    <aside
      ref={dockRef}
      role="region"
      aria-label="Guided InteractUp Tour"
      className="fixed bottom-2.5 left-2.5 right-2.5 z-55 mx-auto w-auto max-w-[460px] rounded-2xl border border-contrast-rule bg-contrast p-3.5 text-contrast-ink shadow-xl sm:bottom-5 sm:left-auto sm:right-5 sm:w-[440px] sm:p-4"
    >
      {/* Header Telemetry & Voice Control */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={`h-2 w-2 shrink-0 rounded-full ${
              status === 'paused' || status === 'completed'
                ? 'bg-contrast-muted'
                : 'bg-contrast-accent'
            }`}
            aria-hidden="true"
          />
          <span className="font-mono truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-contrast-accent">
            Page {stop.routeNumber}/11 · Step {stopIdx + 1}/{TOUR_STOPS.length} ({localStopIndex}/
            {routeStops.length})
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            data-sound="none"
            disabled={!voiceAvailable}
            onClick={toggleVoice}
            aria-pressed={voiceOn}
            title={
              !voiceAvailable
                ? 'Browser speech synthesis unavailable'
                : voiceOn
                  ? 'Turn off voice narration'
                  : 'Turn on spoken explanation'
            }
            className={`inline-flex h-7 items-center gap-1.5 rounded-[3px] border px-2 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors disabled:opacity-45 ${
              voiceOn
                ? 'border-contrast-accent bg-vermilion text-accent-on'
                : 'border-contrast-rule bg-contrast-inner text-contrast-muted hover:text-contrast-ink'
            }`}
          >
            <VolumeIcon muted={!voiceOn || !voiceAvailable} className="h-3.5 w-3.5" />
            <span>{voiceOn ? 'Voice On' : 'Voice'}</span>
          </button>

          <button
            type="button"
            onClick={exitTour}
            aria-label="Exit guided tour"
            title="Exit Tour (Esc)"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[3px] border border-contrast-rule bg-contrast-inner text-contrast-muted hover:text-contrast-ink"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Title, Status Pill & Complete Readable Explanation */}
      <div className="mt-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-sm font-bold text-contrast-ink sm:text-base">
            {stop.routeLabel}{' '}
            <span className="font-normal text-contrast-muted">· {stop.stepTitle}</span>
          </p>
          <span
            aria-live="polite"
            className="font-mono rounded-[3px] border border-contrast-rule bg-contrast-inner px-1.5 py-0.5 text-[9.5px] uppercase tracking-wider text-contrast-muted"
          >
            {getStatusBadgeText(status, chunkInfo, voiceOn)}
          </span>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-contrast-muted sm:text-[13px]">
          {stop.caption}
        </p>

        {stop.actionHint && (
          <p className="mt-1.5 text-[11px] font-medium text-contrast-accent">
            Explore: {stop.actionHint}
          </p>
        )}

        {(pauseReason || voiceNotice) && (
          <p className="font-mono mt-1 text-[10px] uppercase tracking-wider text-contrast-accent">
            {pauseReason || voiceNotice}
          </p>
        )}
      </div>

      {/* Step & Overall Progress Bars */}
      <div className="mt-2.5 space-y-1">
        <div
          className="h-1 w-full overflow-hidden rounded-full bg-contrast-inner"
          aria-label={`Current step progress ${Math.round(stepProgress * 100)}%`}
        >
          <div
            className="h-full bg-vermilion transition-[width] duration-150"
            style={{ width: `${Math.round(stepProgress * 100)}%` }}
          />
        </div>
        <div
          className="h-0.5 w-full overflow-hidden rounded-full bg-contrast-inner/70"
          title={`Overall tour progress ${Math.round(overallFraction * 100)}%`}
        >
          <div
            className="h-full bg-contrast-muted/60 transition-[width] duration-200"
            style={{ width: `${Math.round(overallFraction * 100)}%` }}
          />
        </div>
      </div>

      {/* Accessible Action Controls */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => startStep(stopIdx - 1)}
            disabled={stopIdx === 0}
            title="Previous explanation (Left Arrow)"
            className="rounded-[3px] border border-contrast-rule bg-contrast-inner px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-contrast-ink transition-colors hover:border-contrast-accent disabled:opacity-40"
          >
            ← Prev
          </button>

          {status === 'completed' ? (
            <button
              type="button"
              onClick={() => startStep(0)}
              className="inline-flex items-center gap-1 rounded-[3px] bg-vermilion px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-on transition-colors hover:bg-vermilion-dark"
            >
              <PlayIcon className="h-2.5 w-2.5" />
              Restart
            </button>
          ) : status === 'paused' ? (
            <button
              type="button"
              onClick={resumeTour}
              title="Resume explanation (Space)"
              className="inline-flex items-center gap-1 rounded-[3px] bg-vermilion px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-on transition-colors hover:bg-vermilion-dark"
            >
              <PlayIcon className="h-2.5 w-2.5" />
              Resume
            </button>
          ) : (
            <button
              type="button"
              onClick={() => pauseTour('Paused by user')}
              title="Pause explanation (Space)"
              className="rounded-[3px] bg-vermilion px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-on transition-colors hover:bg-vermilion-dark"
            >
              Pause
            </button>
          )}

          <button
            type="button"
            onClick={() => startStep(stopIdx)}
            title="Replay current explanation"
            className="rounded-[3px] border border-contrast-rule bg-contrast-inner px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-contrast-muted transition-colors hover:border-contrast-accent hover:text-contrast-ink"
          >
            Replay
          </button>

          <button
            type="button"
            onClick={() => {
              if (stopIdx < TOUR_STOPS.length - 1) {
                startStep(stopIdx + 1)
              } else {
                clearAsyncWork(false)
                setStatus('completed')
                statusRef.current = 'completed'
                setStepProgress(1)
              }
            }}
            disabled={status === 'completed'}
            title="Skip to next step (Right Arrow)"
            className="inline-flex items-center gap-1 rounded-[3px] border border-contrast-rule bg-contrast-inner px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-contrast-ink transition-colors hover:border-contrast-accent disabled:opacity-40"
          >
            <span>Next</span>
            <ArrowRightIcon className="h-2.5 w-2.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={exitTour}
          className="font-mono text-[10px] font-semibold uppercase tracking-wider text-contrast-muted underline-offset-4 hover:text-contrast-ink hover:underline"
        >
          Exit
        </button>
      </div>
    </aside>
  )
}
