import { useCallback, useEffect, useRef, useState } from 'react'
import { ROUTES } from '../data/content'
import { navigateTo } from '../router'
import { playClickSound } from '../utils/sound'
import { ArrowRightIcon, CloseIcon, PlayIcon, VolumeIcon } from './Icons'

const SECTION_HOLD_MS = 4600

const TOUR_NOTES = {
  home: {
    overview:
      'Welcome to InteractUp — a free, peer-led ecosystem helping 5,000+ students across 45+ colleges eliminate stage fear and build real networks.',
    sections: [
      'Home Lounge Hero highlights our mission and the 4 core student tracks: Connect Circles, Certified Fluency, Weekend Showcases, and Career Catalysts.',
      'Below the fold, the Growth Promise and 4-Stage Student Journey trace progression from nervous beginner to confident campus leader.',
      'Our verified student impact stories and Centralized Application Portal sit immediately accessible across every page.',
    ],
  },
  circles: {
    overview:
      'Explore all 9 InteractUp initiatives and take the 3-step Circle Matchmaker Quiz to match directly with your ideal free program.',
    sections: [
      'Take the 3-question interactive Circle Quiz to get an instant personalized recommendation.',
      'Browse the complete catalog of 9 free speaking, networking, and venture programs.',
    ],
  },
  immersion: {
    overview:
      'University Immersion brings college cohorts to New Delhi for customizable, multi-day corporate simulations and 360-degree behavioral observation.',
    sections: [
      'Overview of the customizable New Delhi Immersion framework bridging academics and industry.',
      'Explore interactive strategy, leadership, and technical mind games alongside the day-by-day curriculum.',
      'Adjust student count and trip duration in real time with the interactive INR Budget Estimator and WhatsApp proposal brief.',
    ],
  },
  booth: {
    overview:
      'The 30-Second Speak Booth trains impromptu expression using live microphone waveforms, WPM pacing, filler detection, and semantic topic checks.',
    sections: [
      'Choose an impromptu prompt, try Live Mic mode or click Judges Demo Take on a muted laptop, then download your 1200x630 PNG Score Card.',
    ],
  },
  gallery: {
    overview:
      'Browse photos and video reels from real leader talks, mock press battles, JAM nights, and city meetups across India.',
    sections: [
      'Filter verified moments across Expert Talks, Speaking Battles, Mock Presses, and Community Meetups.',
    ],
  },
  streak: {
    overview:
      'Our Streak Arena builds consistency without anxiety: even if you lose a weekend debate round, your rank pauses instead of resetting.',
    sections: [
      'Inspect the Bronze 1 through Gold 1 pause-safe rules designed to encourage healthy speaking reps.',
      'Simulate winning and losing rounds to watch your Bronze, Silver, or Gold Rank Credential Card update live and export to PNG.',
      'Format completed milestones straight into a structured LinkedIn update draft.',
    ],
  },
  announcements: {
    overview:
      'Track upcoming speaker cohorts, fluency coaching batch openings, and Pan-India chapter announcements.',
    sections: [
      'Filter announcements by Speaking, Chapters, and Ecosystem updates in one feed.',
    ],
  },
  committee: {
    overview:
      'Meet the National Core Committee of student and alumni leaders running Tenure 2026–2027 across India.',
    sections: [
      'Filter committee rosters by tenure, inspect President & General Secretary spotlights, and view Core Member privileges.',
    ],
  },
  startup: {
    overview:
      'Startup Launchpad pairs early student builders with structured pitch clinics, MVP feedback, and weekly accountability.',
    sections: [
      'Review MVP co-creation pillars, founder tracks, and community build support.',
    ],
  },
  nutrients: {
    overview:
      'Mind Nutrients is an invite-only micro-learning collective where small circles teach hard skills and frameworks in focused 10-minute rounds.',
    sections: [
      'Explore weekly peer-teaching formats and request a curated seat.',
    ],
  },
  impact: {
    overview:
      'Review verified national metrics, the 4 Goodwill Foundations of InteractUp, Championship Hall of Fame highlights, and campus partnership avenues.',
    sections: [
      'Verified national footprint: 5,000+ members, 120+ showcases, 45+ campus chapters, and 98% reported stage-anxiety reduction.',
      'The 4 Goodwill Foundations, National Championship milestones, and real student transformation stories.',
      'Campus Chapter & Brand Sponsorship tracks plus direct filtered access to every official InteractUp form.',
    ],
  },
}

function getSectionHeading(el) {
  if (!el) return ''
  const heading = el.querySelector('h1, h2, h3')
  return heading?.textContent?.replace(/\s+/g, ' ').trim() || ''
}

export default function AutoTour({ open, route, onClose }) {
  const [paused, setPaused] = useState(false)
  const [voiceOn, setVoiceOn] = useState(false)
  const [sectionIdx, setSectionIdx] = useState(0)
  const [sectionCount, setSectionCount] = useState(1)
  const [sectionTitle, setSectionTitle] = useState('')
  const [progress, setProgress] = useState(0)
  const [pauseReason, setPauseReason] = useState('')
  const [finishedTour, setFinishedTour] = useState(false)

  const sectionsRef = useRef([])
  const timerRef = useRef(null)
  const stepStartRef = useRef(0)
  const pausedElapsedRef = useRef(0)
  const programmaticScrollUntilRef = useRef(0)
  const dockRef = useRef(null)

  const routeIdx = Math.max(
    0,
    ROUTES.findIndex((r) => r.id === route)
  )
  const activeRouteMeta = ROUTES[routeIdx] || ROUTES[0]
  const noteConfig = TOUR_NOTES[activeRouteMeta.id] || TOUR_NOTES.home

  const clearSectionHighlights = useCallback(() => {
    if (typeof document === 'undefined') return
    document.querySelectorAll('[data-tour-active="true"]').forEach((el) => {
      el.removeAttribute('data-tour-active')
    })
  }, [])

  const cancelSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel()
      } catch {
        // ignore speech cancel failures
      }
    }
  }, [])

  const speakText = useCallback(
    (text) => {
      if (!voiceOn || typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
        return
      }
      try {
        window.speechSynthesis.cancel()
        const utt = new window.SpeechSynthesisUtterance(text)
        utt.rate = 1.03
        utt.pitch = 1
        window.speechSynthesis.speak(utt)
      } catch {
        // fallback cleanly to silent captions
      }
    },
    [voiceOn]
  )

  const collectSections = useCallback(() => {
    if (typeof document === 'undefined') return []
    const candidates = Array.from(
      document.querySelectorAll('#main > section, #main section, #portal')
    ).filter((el, i, arr) => {
      // keep top-level distinct visual blocks with meaningful height
      if (el.parentElement?.closest('#main section')) return false
      const rect = el.getBoundingClientRect()
      return rect.height >= 120 && arr.indexOf(el) === i
    })
    // Include at most 3 major stops per route so the guided sweep feels smooth and tight
    return candidates.slice(0, 3)
  }, [])

  const focusSection = useCallback(
    (idx) => {
      const list = sectionsRef.current
      clearSectionHighlights()
      const target = list[idx]
      if (!target) {
        setSectionTitle(activeRouteMeta.label)
        return
      }
      target.setAttribute('data-tour-active', 'true')
      const heading = getSectionHeading(target)
      setSectionTitle(heading || activeRouteMeta.label)

      const top = window.scrollY + target.getBoundingClientRect().top - 24
      programmaticScrollUntilRef.current = performance.now() + 950
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })

      const sectionNarration =
        noteConfig.sections[idx] ||
        noteConfig.overview ||
        activeRouteMeta.description
      speakText(
        idx === 0
          ? `${activeRouteMeta.label}. ${sectionNarration}`
          : sectionNarration
      )
    },
    [activeRouteMeta.description, activeRouteMeta.label, clearSectionHighlights, noteConfig, speakText]
  )

  const goToNextStop = useCallback(() => {
    if (finishedTour) return
    const nextSec = sectionIdx + 1
    if (nextSec < sectionsRef.current.length) {
      pausedElapsedRef.current = 0
      stepStartRef.current = performance.now()
      setProgress(0)
      setSectionIdx(nextSec)
      focusSection(nextSec)
      return
    }

    // Advance to next route
    if (routeIdx < ROUTES.length - 1) {
      playClickSound('nav')
      pausedElapsedRef.current = 0
      setProgress(0)
      setSectionIdx(0)
      navigateTo(ROUTES[routeIdx + 1].id)
    } else {
      setFinishedTour(true)
      setPaused(true)
      setPauseReason('Full 11-page showcase complete!')
      speakText(
        'Website tour complete. You have explored all eleven hubs of InteractUp. Feel free to explore or launch any tool directly.'
      )
    }
  }, [finishedTour, focusSection, routeIdx, sectionIdx, speakText])

  const goToPrevStop = useCallback(() => {
    setFinishedTour(false)
    if (sectionIdx > 0) {
      pausedElapsedRef.current = 0
      stepStartRef.current = performance.now()
      setProgress(0)
      setSectionIdx(sectionIdx - 1)
      focusSection(sectionIdx - 1)
      return
    }
    if (routeIdx > 0) {
      playClickSound('nav')
      pausedElapsedRef.current = 0
      setProgress(0)
      setSectionIdx(0)
      navigateTo(ROUTES[routeIdx - 1].id)
    }
  }, [focusSection, routeIdx, sectionIdx])

  // Discover route sections whenever route changes while tour is open
  useEffect(() => {
    if (!open || typeof window === 'undefined') {
      clearSectionHighlights()
      cancelSpeech()
      return undefined
    }

    setFinishedTour(false)
    setPauseReason('')
    pausedElapsedRef.current = 0
    setProgress(0)
    setSectionIdx(0)

    const settleId = window.setTimeout(() => {
      const list = collectSections()
      sectionsRef.current = list
      setSectionCount(Math.max(1, list.length))
      stepStartRef.current = performance.now()
      focusSection(0)
    }, 460)

    return () => {
      window.clearTimeout(settleId)
      clearSectionHighlights()
    }
  }, [open, route, collectSections, focusSection, clearSectionHighlights, cancelSpeech])

  // Main timed progress tick driving section & route transitions
  useEffect(() => {
    if (!open || paused || finishedTour || typeof window === 'undefined') {
      if (timerRef.current) window.clearInterval(timerRef.current)
      return undefined
    }

    stepStartRef.current = performance.now() - pausedElapsedRef.current
    timerRef.current = window.setInterval(() => {
      const elapsed = performance.now() - stepStartRef.current
      pausedElapsedRef.current = elapsed
      const ratio = Math.min(1, elapsed / SECTION_HOLD_MS)
      setProgress(ratio)
      if (ratio >= 1) {
        goToNextStop()
      }
    }, 60)

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [open, paused, finishedTour, goToNextStop])

  // Pause immediately if judge scrolls manually so tour never fights user input; Escape exits
  useEffect(() => {
    if (!open || typeof window === 'undefined') return undefined

    const handleUserScrollIntent = (e) => {
      if (dockRef.current?.contains(e.target)) return
      if (performance.now() < programmaticScrollUntilRef.current) return
      if (!paused) {
        setPaused(true)
        setPauseReason('Paused on manual scroll')
        cancelSpeech()
      }
    }

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        cancelSpeech()
        clearSectionHighlights()
        onClose()
      }
    }

    window.addEventListener('wheel', handleUserScrollIntent, { passive: true })
    window.addEventListener('touchstart', handleUserScrollIntent, { passive: true })
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('wheel', handleUserScrollIntent)
      window.removeEventListener('touchstart', handleUserScrollIntent)
      window.removeEventListener('keydown', handleKey)
    }
  }, [open, paused, onClose, cancelSpeech, clearSectionHighlights])

  // Stop voice speech cleanly when Voice toggle turns off or component unmounts
  useEffect(() => {
    if (!voiceOn) cancelSpeech()
  }, [voiceOn, cancelSpeech])

  useEffect(() => {
    return () => {
      cancelSpeech()
      clearSectionHighlights()
    }
  }, [cancelSpeech, clearSectionHighlights])

  if (!open) return null

  const activeCaption =
    noteConfig.sections[sectionIdx] || noteConfig.overview || activeRouteMeta.description

  return (
    <aside
      ref={dockRef}
      aria-label="Automated guided website tour controls"
      className="fixed bottom-4 left-3 right-3 z-55 mx-auto max-w-xl rounded-2xl border border-rule-strong bg-contrast p-4 text-contrast-ink shadow-2xl sm:left-auto sm:right-6 sm:w-[460px] sm:p-5"
    >
      {/* Top Status Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              paused ? 'bg-contrast-muted' : 'animate-pulse bg-contrast-accent'
            }`}
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-contrast-accent">
            Auto Showcase · Page {String(routeIdx + 1).padStart(2, '0')}/
            {String(ROUTES.length).padStart(2, '0')} · Sec {sectionIdx + 1}/{sectionCount}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-sound="none"
            onClick={() => {
              const next = !voiceOn
              setVoiceOn(next)
              if (next && !paused) {
                speakText(`${activeRouteMeta.label}. ${activeCaption}`)
              }
            }}
            aria-pressed={voiceOn}
            title={voiceOn ? 'Mute spoken voiceover' : 'Read explanations aloud (Browser Voice)'}
            className={`inline-flex h-7 items-center gap-1.5 rounded-[3px] border px-2 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors ${
              voiceOn
                ? 'border-contrast-accent bg-vermilion text-accent-on'
                : 'border-contrast-rule bg-contrast-inner text-contrast-muted hover:text-contrast-ink'
            }`}
          >
            <VolumeIcon muted={!voiceOn} className="h-3.5 w-3.5" />
            <span>{voiceOn ? 'Voice On' : 'Voice'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              cancelSpeech()
              clearSectionHighlights()
              onClose()
            }}
            aria-label="Stop and close guided tour"
            className="inline-flex h-7 w-7 items-center justify-center rounded-[3px] border border-contrast-rule bg-contrast-inner text-contrast-muted hover:text-contrast-ink"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Live Explainer Text */}
      <div className="mt-2.5">
        <p className="font-display text-sm font-bold text-contrast-ink sm:text-base">
          {activeRouteMeta.label}
          {sectionTitle && sectionTitle !== activeRouteMeta.label && (
            <span className="font-normal text-contrast-muted"> — {sectionTitle}</span>
          )}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-contrast-muted">
          {activeCaption}
        </p>
        {pauseReason && (
          <p className="font-mono mt-1.5 text-[10px] uppercase tracking-wider text-contrast-accent">
            {pauseReason}
          </p>
        )}
      </div>

      {/* Section Timer Bar */}
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-contrast-inner">
        <div
          className="h-full bg-vermilion transition-[width] duration-75"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      {/* Playback Controls */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goToPrevStop}
            disabled={routeIdx === 0 && sectionIdx === 0}
            className="rounded-[3px] border border-contrast-rule bg-contrast-inner px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-contrast-ink transition-colors hover:border-contrast-accent disabled:opacity-40"
          >
            ← Prev
          </button>

          <button
            type="button"
            onClick={() => {
              if (finishedTour) {
                setFinishedTour(false)
                setPaused(false)
                setPauseReason('')
                navigateTo(ROUTES[0].id)
                return
              }
              if (paused) {
                setPaused(false)
                setPauseReason('')
                if (voiceOn) speakText(activeCaption)
              } else {
                setPaused(true)
                setPauseReason('Paused by user')
                cancelSpeech()
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-[3px] bg-vermilion px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-on transition-colors hover:bg-vermilion-dark"
          >
            {finishedTour ? (
              <>
                <PlayIcon className="h-2.5 w-2.5" />
                Restart Tour
              </>
            ) : paused ? (
              <>
                <PlayIcon className="h-2.5 w-2.5" />
                Resume
              </>
            ) : (
              'Pause'
            )}
          </button>

          <button
            type="button"
            onClick={goToNextStop}
            className="rounded-[3px] border border-contrast-rule bg-contrast-inner px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-contrast-ink transition-colors hover:border-contrast-accent"
          >
            Next →
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            cancelSpeech()
            clearSectionHighlights()
            onClose()
          }}
          className="font-mono text-[10px] font-semibold uppercase tracking-wider text-contrast-muted underline-offset-4 hover:text-contrast-ink hover:underline"
        >
          Exit Tour
        </button>
      </div>
    </aside>
  )
}
