import { useEffect, useState } from 'react'
import { BRAND, LINKS, ROUTES } from '../data/content'
import { href } from '../router'
import {
  ArrowRightIcon,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  NavRouteIcon,
  PinIcon,
  PlayIcon,
  SearchIcon,
  SunIcon,
  VolumeIcon,
} from './Icons'

const ROUTE_BY_ID = Object.fromEntries(ROUTES.map((r) => [r.id, r]))

const SIDEBAR_GROUPS = [
  {
    title: 'Main',
    ids: ['home', 'circles', 'immersion', 'gallery', 'announcements'],
  },
  {
    title: 'Explore',
    ids: ['booth', 'streak', 'startup', 'nutrients'],
  },
  {
    title: 'Organization',
    ids: ['committee', 'impact'],
  },
]

const ROUTE_NUM = Object.fromEntries(
  ROUTES.map((r, idx) => [r.id, String(idx + 1).padStart(2, '0')]),
)

export default function Sidebar({
  route,
  pinned,
  onTogglePin,
  theme,
  onToggleTheme,
  soundOn,
  onToggleSound,
  onReplayIntro,
  onOpenPalette,
  onStartTour,
}) {
  const [hovered, setHovered] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const expanded = pinned || hovered

  useEffect(() => {
    setMobileOpen(false)
    if (!pinned) setHovered(false)
  }, [route, pinned])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const activeRoute = ROUTE_BY_ID[route] || ROUTES[0]

  return (
    <>
      {/* Desktop Vertical Split Spacer + Spacious Scrollable Hover/Pin Rail */}
      <div
        className={`hidden shrink-0 transition-[width] duration-200 lg:block ${
          pinned ? 'lg:w-[268px]' : 'lg:w-[68px]'
        }`}
      >
        <aside
          aria-label="Primary sections navigation"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setHovered(false)
          }}
          className={`fixed left-0 top-0 z-40 flex h-svh flex-col border-r border-rule bg-paper-warm/78 backdrop-blur-md transition-[width,box-shadow] duration-200 ${
            expanded
              ? `w-[268px] ${pinned ? '' : 'shadow-2xl shadow-black/45'}`
              : 'w-[68px]'
          }`}
        >
          {/* Brand Header (Logo first in Scene 5 Handoff) */}
          <div
            data-lp-sidebar-brand
            className={`flex h-15 shrink-0 items-center border-b border-rule px-3 ${
              expanded ? 'justify-between gap-2 px-4' : 'justify-center'
            }`}
          >
            <a
              href={href('home')}
              data-sound="nav"
              className="flex min-w-0 items-center gap-2.5 focus:outline-none"
              title="InteractUp Home"
            >
              <img
                src={BRAND.logo}
                alt="InteractUp"
                width="30"
                height="30"
                className="h-8 w-8 shrink-0 rounded-lg border border-rule-strong bg-white object-contain p-0.5"
              />
              {expanded && (
                <div className="min-w-0 leading-none">
                  <span className="font-display block truncate text-sm font-bold tracking-tight text-ink">
                    INTERACT<span className="text-vermilion-ink">UP</span>
                  </span>
                  <span className="font-mono mt-0.5 block truncate text-[9px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                    Accelerating Potential
                  </span>
                </div>
              )}
            </a>

            {expanded && (
              <button
                type="button"
                data-sound="toggle"
                onClick={onTogglePin}
                aria-pressed={pinned}
                aria-label={pinned ? 'Unpin sidebar (auto-hide on mouse leave)' : 'Pin sidebar open'}
                title={pinned ? 'Unpin sidebar' : 'Pin sidebar open'}
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                  pinned
                    ? 'border-vermilion bg-vermilion text-accent-on'
                    : 'border-rule bg-surface text-ink-soft hover:border-vermilion-ink hover:text-ink'
                }`}
              >
                <PinIcon pinned={pinned} className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Spacious, Scrollable Section Index Grouped Cleanly: Main / Explore / Organization */}
          <nav
            aria-label="Site sections"
            className="rail-scroll flex-1 overflow-y-auto px-2.5 py-4"
          >
            {onOpenPalette && (
              <div className="mb-4">
                <button
                  type="button"
                  onClick={onOpenPalette}
                  aria-label="Open Quick Switcher (Ctrl+K)"
                  title="Quick Switcher (Ctrl+K)"
                  className={`flex h-9 w-full items-center rounded-[4px] border border-rule bg-surface text-ink-soft transition-colors hover:border-vermilion-ink hover:text-ink ${
                    expanded ? 'justify-between px-3' : 'justify-center'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <SearchIcon className="h-3.5 w-3.5 shrink-0 text-vermilion-ink" />
                    {expanded && (
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em]">
                        Quick Jump
                      </span>
                    )}
                  </span>
                  {expanded && (
                    <kbd className="font-mono rounded border border-rule bg-elevated px-1.5 py-0.5 text-[9px] text-ink-muted">
                      Ctrl K
                    </kbd>
                  )}
                </button>
              </div>
            )}

            <div className="space-y-5">
              {SIDEBAR_GROUPS.map((group) => (
                <div key={group.title}>
                  {expanded && (
                    <p className="font-mono mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                      {group.title}
                    </p>
                  )}
                  <ul className="space-y-2.5">
                    {group.ids.map((id) => {
                      const item = ROUTE_BY_ID[id]
                      if (!item) return null
                      const isActive = item.id === route
                      return (
                        <li key={item.id} data-lp-sidebar-item>
                          <a
                            href={href(item.id)}
                            data-sound="nav"
                            aria-current={isActive ? 'page' : undefined}
                            aria-label={!expanded ? item.label : undefined}
                            title={!expanded ? `${ROUTE_NUM[item.id]} · ${item.label}` : undefined}
                            className={`group flex h-[44px] items-center rounded-[4px] border transition-all duration-150 ${
                              expanded ? 'gap-3 px-3.5' : 'justify-center px-0'
                            } ${
                              isActive
                                ? 'border-vermilion bg-vermilion text-accent-on shadow-md shadow-vermilion/25'
                                : 'border-transparent text-ink-soft hover:-translate-y-0.5 hover:border-rule-strong hover:bg-surface hover:text-ink'
                            }`}
                          >
                            <NavRouteIcon
                              id={item.id}
                              className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                                isActive
                                  ? 'text-accent-on'
                                  : 'text-ink-muted group-hover:text-vermilion-ink'
                              }`}
                            />

                            {expanded && (
                              <>
                                <span className="truncate font-mono text-[11px] font-semibold uppercase tracking-[0.08em]">
                                  {item.label}
                                </span>
                                <span
                                  className={`font-mono ml-auto shrink-0 text-[10px] tabular-nums ${
                                    isActive ? 'text-accent-on/80' : 'text-ink-muted'
                                  }`}
                                >
                                  {ROUTE_NUM[item.id]}
                                </span>
                              </>
                            )}
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          {/* Anchored Bottom Utilities: Replay Intro, Sound, Fixed Bottom Theme Toggle, Official WhatsApp */}
          <div
            data-lp-sidebar-footer
            className="shrink-0 space-y-2 border-t border-rule p-2.5"
          >
            {!expanded ? (
              <div className="space-y-2">
                <button
                  type="button"
                  data-sound="none"
                  onClick={onToggleSound}
                  aria-pressed={soundOn}
                  aria-label={soundOn ? 'Mute UI click sounds' : 'Enable UI click sounds'}
                  title={soundOn ? 'Sound effects: On' : 'Sound effects: Muted'}
                  className="flex h-9 w-full items-center justify-center rounded-lg border border-rule bg-surface text-ink-soft transition-colors hover:border-vermilion-ink hover:text-ink"
                >
                  <VolumeIcon
                    muted={!soundOn}
                    className={`h-4 w-4 ${soundOn ? 'text-vermilion-ink' : 'text-ink-muted'}`}
                  />
                </button>

                <button
                  type="button"
                  data-sound="toggle"
                  onClick={onToggleTheme}
                  aria-pressed={theme === 'light'}
                  aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} theme`}
                  title={theme === 'dark' ? 'Switch to Light theme' : 'Switch to Dark theme'}
                  className="flex h-9 w-full items-center justify-center rounded-lg border border-rule bg-surface text-ink transition-colors hover:border-vermilion-ink"
                >
                  {theme === 'dark' ? (
                    <SunIcon className="h-4 w-4 text-champagne" />
                  ) : (
                    <MoonIcon className="h-4 w-4 text-vermilion-ink" />
                  )}
                </button>

                <a
                  href={LINKS.community}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Join InteractUp Official WhatsApp"
                  title="Join InteractUp Official WhatsApp"
                  className="flex h-9 w-full items-center justify-center rounded-[4px] bg-vermilion text-accent-on transition-colors hover:bg-vermilion-dark"
                >
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <div className="space-y-2">
                {onStartTour && (
                  <button
                    type="button"
                    onClick={onStartTour}
                    className="flex h-8 w-full items-center justify-center gap-2 rounded-[4px] border border-vermilion/45 bg-vermilion-soft px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-vermilion-ink transition-colors hover:border-vermilion-ink"
                  >
                    <PlayIcon className="h-2.5 w-2.5 text-vermilion-ink" />
                    <span>Auto Showcase Tour</span>
                  </button>
                )}
                {onReplayIntro && (
                  <button
                    type="button"
                    onClick={onReplayIntro}
                    className="flex h-8 w-full items-center justify-center gap-2 rounded-[4px] border border-rule bg-surface px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft transition-colors hover:border-vermilion-ink hover:text-ink"
                  >
                    <PlayIcon className="h-2.5 w-2.5 text-vermilion-ink" />
                    <span>Replay Light Passage</span>
                  </button>
                )}

                <div className="grid grid-cols-[1fr_auto] gap-1.5">
                  <button
                    type="button"
                    data-sound="toggle"
                    onClick={onToggleTheme}
                    aria-pressed={theme === 'light'}
                    aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} theme`}
                    className="flex h-9 items-center justify-between rounded-[4px] border border-rule bg-surface px-2.5 text-ink transition-colors hover:border-vermilion-ink"
                  >
                    <span className="flex items-center gap-2">
                      {theme === 'dark' ? (
                        <SunIcon className="h-3.5 w-3.5 shrink-0 text-vermilion-ink" />
                      ) : (
                        <MoonIcon className="h-3.5 w-3.5 shrink-0 text-vermilion-ink" />
                      )}
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em]">
                        {theme === 'dark' ? 'Light Theme' : 'Dark Theme'}
                      </span>
                    </span>
                  </button>

                  <button
                    type="button"
                    data-sound="none"
                    onClick={onToggleSound}
                    aria-pressed={soundOn}
                    aria-label={soundOn ? 'Mute UI click sounds' : 'Enable UI click sounds'}
                    title={soundOn ? 'Mute click sounds' : 'Enable click sounds'}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-rule bg-surface text-ink-soft transition-colors hover:border-vermilion-ink hover:text-ink"
                  >
                    <VolumeIcon
                      muted={!soundOn}
                      className={`h-4 w-4 ${soundOn ? 'text-vermilion-ink' : 'text-ink-muted'}`}
                    />
                  </button>
                </div>

                <a
                  href={LINKS.community}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-full items-center justify-center gap-2 rounded-[3px] bg-vermilion px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-accent-on transition-colors hover:bg-vermilion-dark"
                >
                  <span>Join WhatsApp</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Mobile Top Bar (< lg) */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-2 border-b border-rule bg-paper-warm/92 px-3.5 backdrop-blur-md lg:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation sidebar"
            aria-expanded={mobileOpen}
            aria-controls="mobile-rail-drawer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-rule bg-surface text-ink"
          >
            <MenuIcon className="h-4.5 w-4.5" />
          </button>

          <a href={href('home')} data-sound="nav" className="flex min-w-0 items-center gap-2">
            <img
              src={BRAND.logo}
              alt=""
              width="28"
              height="28"
              className="h-7 w-7 shrink-0 rounded-lg bg-white object-contain p-0.5"
            />
            <div className="min-w-0 leading-none">
              <span className="font-display block truncate text-sm font-bold tracking-tight text-ink">
                INTERACT<span className="text-vermilion-ink">UP</span>
              </span>
              <span className="font-mono mt-0.5 block truncate text-[10px] text-ink-muted">
                {ROUTE_NUM[activeRoute.id] || '01'} · {activeRoute.label}
              </span>
            </div>
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Quick Search & Jump"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-surface text-ink-soft"
            >
              <SearchIcon className="h-4 w-4 text-vermilion-ink" />
            </button>
          )}
          <button
            type="button"
            data-sound="none"
            onClick={onToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Mute UI sounds' : 'Enable UI sounds'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-surface text-ink-soft"
          >
            <VolumeIcon
              muted={!soundOn}
              className={`h-4 w-4 ${soundOn ? 'text-vermilion-ink' : 'text-ink-muted'}`}
            />
          </button>
          <button
            type="button"
            data-sound="toggle"
            onClick={onToggleTheme}
            aria-pressed={theme === 'light'}
            aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-surface text-ink"
          >
            {theme === 'dark' ? (
              <SunIcon className="h-4 w-4 text-champagne" />
            ) : (
              <MoonIcon className="h-4 w-4 text-vermilion-ink" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close navigation drawer"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />
          <aside
            id="mobile-rail-drawer"
            aria-label="Mobile sections navigation"
            className="relative z-10 flex h-full w-[min(280px,84vw)] flex-col border-r border-rule bg-paper-warm shadow-2xl"
          >
            <div className="flex h-14 items-center justify-between border-b border-rule px-4">
              <div className="flex items-center gap-2">
                <img
                  src={BRAND.logo}
                  alt=""
                  width="28"
                  height="28"
                  className="h-7 w-7 rounded-lg bg-white object-contain p-0.5"
                />
                <span className="font-display text-sm font-bold tracking-tight text-ink">
                  INTERACT<span className="text-vermilion-ink">UP</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule bg-surface text-ink"
              >
                <CloseIcon className="h-4.5 w-4.5" />
              </button>
            </div>

            <nav className="rail-scroll flex-1 overflow-y-auto px-3 py-4">
              <div className="space-y-5">
                {SIDEBAR_GROUPS.map((group) => (
                  <div key={group.title}>
                    <p className="font-mono mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                      {group.title}
                    </p>
                    <ul className="space-y-2.5">
                      {group.ids.map((id) => {
                        const item = ROUTE_BY_ID[id]
                        if (!item) return null
                        const isActive = item.id === route
                        return (
                          <li key={item.id}>
                            <a
                              href={href(item.id)}
                              data-sound="nav"
                              aria-current={isActive ? 'page' : undefined}
                              className={`flex h-[44px] items-center gap-3 rounded-[4px] border px-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] ${
                                isActive
                                  ? 'border-vermilion bg-vermilion text-accent-on shadow-sm'
                                  : 'border-transparent text-ink-soft hover:bg-surface hover:text-ink'
                              }`}
                            >
                              <NavRouteIcon
                                id={item.id}
                                className={`h-[18px] w-[18px] shrink-0 ${
                                  isActive ? 'text-accent-on' : 'text-ink-muted'
                                }`}
                              />
                              <span className="truncate">{item.label}</span>
                              <span
                                className={`font-mono ml-auto text-[10px] ${
                                  isActive ? 'text-accent-on/80' : 'text-ink-muted'
                                }`}
                              >
                                {ROUTE_NUM[item.id]}
                              </span>
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </nav>

            <div className="space-y-2 border-t border-rule p-3">
              {onStartTour && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onStartTour()
                  }}
                  className="flex h-9 w-full items-center justify-center gap-2 rounded-[4px] border border-vermilion/45 bg-vermilion-soft font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-vermilion-ink"
                >
                  <PlayIcon className="h-3 w-3 text-vermilion-ink" />
                  <span>Auto Showcase Tour</span>
                </button>
              )}
              {onReplayIntro && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onReplayIntro()
                  }}
                  className="flex h-9 w-full items-center justify-center gap-2 rounded-[4px] border border-rule bg-surface font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-soft"
                >
                  <PlayIcon className="h-3 w-3 text-vermilion-ink" />
                  <span>Replay Light Passage</span>
                </button>
              )}
              <a
                href={LINKS.community}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-full items-center justify-center gap-2 rounded-[3px] bg-vermilion px-3 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-accent-on"
              >
                <span>Join Official WhatsApp</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
