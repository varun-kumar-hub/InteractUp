import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { BRAND, HERO_PATHS, HOME_STATS, LINKS } from '../../data/content'
import { href } from '../../router'
import { ArrowRightIcon, ExternalIcon, PlayIcon, SearchIcon } from '../Icons'

function VoiceHorizonRibbon() {
  const wave1Ref = useRef(null)
  const wave2Ref = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const buildPath = (phase, amp, freq) => {
      let d = 'M 0 28 '
      for (let x = 0; x <= 1200; x += 40) {
        const env = Math.sin((x / 1200) * Math.PI)
        const y = 28 + Math.sin(x * freq + phase) * amp * env
        d += `L ${x} ${y.toFixed(1)} `
      }
      return d
    }

    if (reduced) {
      wave1Ref.current?.setAttribute('d', buildPath(0, 11, 0.011))
      wave2Ref.current?.setAttribute('d', buildPath(1.4, 7.5, 0.008))
      return undefined
    }

    let rafId = 0
    let t = 0
    const tick = () => {
      if (!document.hidden) {
        t += 0.02
        wave1Ref.current?.setAttribute('d', buildPath(t, 12, 0.011))
        wave2Ref.current?.setAttribute('d', buildPath(-t * 0.72 + 1.2, 8, 0.008))
      }
      rafId = window.requestAnimationFrame(tick)
    }
    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  return (
    <svg
      viewBox="0 0 1200 56"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none mt-6 h-9 w-full opacity-75"
    >
      <path ref={wave1Ref} fill="none" stroke="var(--th-vermilion-ink)" strokeWidth="1.25" opacity="0.65" />
      <path ref={wave2Ref} fill="none" stroke="var(--th-rule-strong)" strokeWidth="0.9" opacity="0.9" />
    </svg>
  )
}

export default function HomeHero({
  introActive = false,
  onReplayIntro,
  onOpenPalette,
  onStartTour,
}) {
  const [activePath, setActivePath] = useState(0)
  const [pausedCycle, setPausedCycle] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    if (introActive || typeof window === 'undefined') return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-lp-hero-reveal], [data-lp-hero-portal]', {
        opacity: 0,
        y: 14,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
    }, heroRef)
    return () => ctx.revert()
  }, [introActive])

  useEffect(() => {
    if (introActive || typeof window === 'undefined' || pausedCycle) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = window.setInterval(() => {
      setActivePath((prev) => (prev + 1) % HERO_PATHS.length)
    }, 5500)
    return () => window.clearInterval(id)
  }, [introActive, pausedCycle])

  const currentPath = HERO_PATHS[activePath]

  return (
    <section
      ref={heroRef}
      data-tour-stop="home-hero"
      className="relative overflow-hidden border-b border-rule px-4 pb-5 pt-7 sm:px-6 sm:pt-9 lg:px-8 lg:pt-11"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          {/* Left Column: Playfair Display Editorial Hero */}
          <div>
            <div data-lp-hero-reveal className="flex flex-wrap items-center gap-3">
              <span className="font-mono inline-flex items-center gap-2 rounded-full border border-rule-strong bg-surface/85 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-vermilion-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-vermilion-ink" aria-hidden="true" />
                Accelerating Potential · 14+ Initiatives · Free Core
              </span>

              {onOpenPalette && (
                <button
                  type="button"
                  onClick={onOpenPalette}
                  className="font-mono inline-flex items-center gap-2 rounded-full border border-rule-strong bg-surface px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft transition-colors hover:border-vermilion-ink hover:text-ink"
                  title="Open Quick Switcher (Ctrl+K / Cmd+K)"
                >
                  <SearchIcon className="h-3 w-3 text-vermilion-ink" />
                  <span>Quick Jump</span>
                  <kbd className="rounded border border-rule bg-elevated px-1.5 py-0.5 text-[9px] font-bold text-ink">
                    Ctrl K
                  </kbd>
                </button>
              )}
            </div>

            <h1
              data-lp-hero-reveal
              className="font-editorial mt-5 text-[clamp(2.25rem,4.45vw,4.05rem)] font-bold leading-[1.03] text-ink"
            >
              You don&apos;t have to be{' '}
              <span className="text-vermilion-ink">great to start</span>, you have to start to be
              great.
            </h1>

            <p
              data-lp-hero-reveal
              className="mt-4 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base"
            >
              {BRAND.missionLead}
            </p>

            <div data-lp-hero-reveal className="mt-6 flex flex-wrap items-center gap-3">
              <a href={href('circles')} className="btn btn-accent">
                Find Your Circle
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </a>
              <a href={href('booth')} className="btn btn-secondary">
                Try 30s Speak Booth
              </a>
              {onStartTour && (
                <button
                  type="button"
                  onClick={onStartTour}
                  className="btn btn-secondary"
                  title="Auto-visit & auto-scroll through every section and page with guided captions"
                >
                  <PlayIcon className="h-3 w-3 text-vermilion-ink" />
                  Auto Showcase Tour
                </button>
              )}
              <a
                href={LINKS.community}
                target="_blank"
                rel="noreferrer"
                className="font-mono inline-flex items-center gap-1.5 border-b border-rule-strong pb-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-vermilion-ink hover:text-vermilion-ink sm:ml-1"
              >
                Join WhatsApp <ExternalIcon className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Verified Scale Telemetry Strip */}
            <dl
              data-lp-hero-reveal
              className="mt-8 grid grid-cols-2 gap-5 border-t border-rule pt-5 sm:grid-cols-4"
              aria-label="Community scale"
            >
              {HOME_STATS.map((stat) => (
                <div key={stat.label} className="group">
                  <dd className="font-display text-2xl font-bold tabular-nums text-ink transition-colors group-hover:text-vermilion-ink sm:text-3xl">
                    {stat.value}
                  </dd>
                  <dt className="font-mono mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-ink">
                    {stat.label}
                  </dt>
                  <dd className="text-[11px] text-ink-muted">{stat.note}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Archival Dispatch Mount Frame with Fine Vellum Corner Tabs */}
          <div
            data-lp-hero-portal
            onMouseEnter={() => setPausedCycle(true)}
            onMouseLeave={() => setPausedCycle(false)}
            onFocus={() => setPausedCycle(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setPausedCycle(false)
            }}
            className="group relative pt-2"
          >
            {/* Subtle corner archival mount tabs */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 top-0 z-10 h-4 w-12 -rotate-3 border border-rule-strong bg-elevated/90 shadow-xs"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-2 top-0 z-10 h-4 w-12 rotate-3 border border-rule-strong bg-elevated/90 shadow-xs"
            />

            <div className="surface-card overflow-hidden rounded-[6px] p-3">
              <a
                href={href(currentPath.route)}
                className="relative block overflow-hidden rounded-[3px] border border-rule bg-elevated"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    key={currentPath.id}
                    src={currentPath.img}
                    alt={currentPath.question}
                    loading="eager"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent"
                  />
                  <span className="font-mono absolute bottom-3 left-3 rounded-[3px] border border-[#D6B479]/50 bg-[#141311]/85 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D6B479]">
                    0{activePath + 1} · {currentPath.tag}
                  </span>
                </div>
              </a>

              <div className="mt-3.5 flex items-start justify-between gap-4 px-1 pb-1">
                <div className="min-w-0">
                  <a
                    href={href(currentPath.route)}
                    className="font-editorial text-lg font-bold text-ink transition-colors hover:text-vermilion-ink sm:text-xl"
                  >
                    {currentPath.question}
                  </a>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-soft sm:text-sm">
                    {currentPath.summary}
                  </p>
                </div>

                {/* Crisp Archival Index Dots */}
                <div
                  className="flex shrink-0 items-center gap-1.5 pt-2"
                  role="tablist"
                  aria-label="Choose your starting goal"
                >
                  {HERO_PATHS.map((item, idx) => {
                    const selected = idx === activePath
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-label={item.tag}
                        title={item.tag}
                        onClick={() => setActivePath(idx)}
                        className={`h-2 rounded-full transition-all duration-200 ${
                          selected
                            ? 'w-7 bg-vermilion-ink'
                            : 'w-2 bg-rule-strong hover:bg-ink-soft'
                        }`}
                      />
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <VoiceHorizonRibbon />
      </div>
    </section>
  )
}
