import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import ApplicationPortal from './components/ApplicationPortal'
import Footer from './components/Footer'
import InteractiveCirclesBg from './components/InteractiveCirclesBg'
import LightPassageIntro from './components/intro/LightPassageIntro'
import CommandPalette from './components/CommandPalette'
import AutoTour from './components/AutoTour'
import Home from './pages/Home'
import { COMMITTEE, TENURES } from './data/content'
import { navigateTo, useRoute } from './router'
import { playClickSound, setSoundEnabled } from './utils/sound'

const Immersion = lazy(() => import('./pages/Immersion'))
const Booth = lazy(() => import('./pages/Booth'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Streak = lazy(() => import('./pages/Streak'))
const Circles = lazy(() => import('./pages/Circles'))
const Announcements = lazy(() => import('./pages/Announcements'))
const Committee = lazy(() => import('./pages/Committee'))
const Impact = lazy(() => import('./pages/Impact'))
const Startup = lazy(() => import('./pages/Programs').then((m) => ({ default: m.Startup })))
const Nutrients = lazy(() => import('./pages/Programs').then((m) => ({ default: m.Nutrients })))

const PAGES = {
  home: Home,
  immersion: Immersion,
  booth: Booth,
  gallery: Gallery,
  streak: Streak,
  circles: Circles,
  announcements: Announcements,
  committee: Committee,
  startup: Startup,
  nutrients: Nutrients,
  impact: Impact,
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  try {
    const saved = window.localStorage.getItem('iu-theme-v2')
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // ignore storage errors
  }
  return 'light'
}

function getInitialPinned() {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem('iu-sidebar-pinned') === 'true'
  } catch {
    return false
  }
}

function getInitialSound() {
  if (typeof window === 'undefined') return true
  try {
    return window.localStorage.getItem('iu-sound') !== 'false'
  } catch {
    return true
  }
}

function shouldShowIntroInitially() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    if (window.sessionStorage.getItem('iu-intro-seen') === '1') return false
  } catch {
    // ignore storage errors
  }
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase()
  return !hash || hash === 'home'
}

function PageFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" role="status" aria-live="polite">
      <div className="h-7 w-52 animate-pulse rounded-lg bg-elevated" />
      <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded-lg bg-elevated" />
    </div>
  )
}

export default function App() {
  const route = useRoute()
  const Page = PAGES[route] || Home
  const [theme, setTheme] = useState(getInitialTheme)
  const [pinned, setPinned] = useState(getInitialPinned)
  const [soundOn, setSoundOn] = useState(getInitialSound)
  const [showIntro, setShowIntro] = useState(shouldShowIntroInitially)
  const [introRunId, setIntroRunId] = useState(0)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [tourOpen, setTourOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#131210' : '#F4EFE6')
    try {
      window.localStorage.setItem('iu-theme-v2', theme)
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event('iu-theme-change'))
  }, [theme])

  useEffect(() => {
    try {
      window.localStorage.setItem('iu-sidebar-pinned', String(pinned))
    } catch {
      // ignore storage errors
    }
  }, [pinned])

  useEffect(() => {
    setSoundEnabled(soundOn)
    try {
      window.localStorage.setItem('iu-sound', String(soundOn))
    } catch {
      // ignore storage errors
    }
  }, [soundOn])

  // Global delegated tactile click sound across interactive UI controls
  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    function handleInteractiveClick(e) {
      const target = e.target?.closest?.('button, a, [role="tab"], [role="button"], select, summary')
      if (!target) return
      const mode = target.getAttribute('data-sound')
      if (mode === 'none') return
      playClickSound(mode === 'toggle' || mode === 'nav' ? mode : 'tap')
    }
    document.addEventListener('click', handleInteractiveClick, { passive: true })
    return () => document.removeEventListener('click', handleInteractiveClick)
  }, [])

  // Global Ctrl+K / Cmd+K Quick Switcher command palette
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    function handlePaletteShortcut(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (showIntro) return
        setPaletteOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', handlePaletteShortcut)
    return () => window.removeEventListener('keydown', handlePaletteShortcut)
  }, [showIntro])

  useEffect(() => {
    if (showIntro || typeof window === 'undefined') return undefined

    let cancelled = false
    const prewarmCommitteeAssets = () => {
      try {
        import('./pages/Committee')
        if (cancelled) return
        const currentTenure = TENURES[0]
        const sortedUrls = [
          ...COMMITTEE.filter((m) => m.tenure === currentTenure && m.img),
          ...COMMITTEE.filter((m) => m.tenure !== currentTenure && m.img),
        ].map((m) => m.img)

        sortedUrls.forEach((src) => {
          const img = new window.Image()
          img.decoding = 'async'
          img.src = src
        })
      } catch {
        // non-critical background prewarm
      }
    }

    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(prewarmCommitteeAssets, { timeout: 1800 })
      return () => {
        cancelled = true
        window.cancelIdleCallback(idleId)
      }
    }

    const timer = window.setTimeout(prewarmCommitteeAssets, 900)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [showIntro])

  const startTour = useCallback(() => {
    setPaletteOpen(false)
    navigateTo('home')
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    setTourOpen(true)
  }, [])

  const completeIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem('iu-intro-seen', '1')
    } catch {
      // ignore storage errors
    }
    setShowIntro(false)
  }, [])

  const replayIntro = useCallback(() => {
    setTourOpen(false)
    setPaletteOpen(false)
    navigateTo('home')
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    setIntroRunId((n) => n + 1)
    setShowIntro(true)
  }, [])

  return (
    <div className="relative flex min-h-svh flex-col bg-paper text-ink lg:flex-row">
      {showIntro && (
        <LightPassageIntro
          key={introRunId}
          active={showIntro}
          onComplete={completeIntro}
        />
      )}

      <InteractiveCirclesBg theme={theme} paused={showIntro} />

      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="skip-link"
      >
        Skip to content
      </a>

      <Sidebar
        route={route}
        pinned={pinned}
        onTogglePin={() => setPinned((p) => !p)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        soundOn={soundOn}
        onToggleSound={() =>
          setSoundOn((prev) => {
            const next = !prev
            setSoundEnabled(next)
            if (next) playClickSound('toggle')
            return next
          })
        }
        onReplayIntro={replayIntro}
        onOpenPalette={() => setPaletteOpen(true)}
        onStartTour={startTour}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        route={route}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        soundOn={soundOn}
        onToggleSound={() =>
          setSoundOn((prev) => {
            const next = !prev
            setSoundEnabled(next)
            if (next) playClickSound('toggle')
            return next
          })
        }
        onReplayIntro={replayIntro}
        onStartTour={startTour}
      />

      <AutoTour
        open={tourOpen}
        route={route}
        onClose={() => setTourOpen(false)}
      />

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <main id="main" tabIndex={-1} className="flex-1 outline-none">
          <Suspense fallback={<PageFallback />}>
            <Page
              key={route}
              introActive={showIntro}
              onReplayIntro={replayIntro}
              onOpenPalette={() => setPaletteOpen(true)}
              onStartTour={startTour}
            />
          </Suspense>
        </main>

        <ApplicationPortal />

        <Footer onReplayIntro={replayIntro} />
      </div>
    </div>
  )
}
