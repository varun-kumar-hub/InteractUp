import { useEffect, useMemo, useRef, useState } from 'react'
import { PORTAL_FORMS, ROUTES } from '../data/content'
import { navigateTo } from '../router'
import { playClickSound } from '../utils/sound'
import {
  ArrowRightIcon,
  CloseIcon,
  ExternalIcon,
  MoonIcon,
  NavRouteIcon,
  PlayIcon,
  SearchIcon,
  SunIcon,
  VolumeIcon,
} from './Icons'

export default function CommandPalette({
  open,
  onClose,
  route,
  theme,
  onToggleTheme,
  soundOn,
  onToggleSound,
  onReplayIntro,
  onStartTour,
}) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)

  const allItems = useMemo(() => {
    const pageItems = ROUTES.map((r, idx) => ({
      key: `route-${r.id}`,
      group: 'Pages',
      label: r.label,
      note: `#/${r.id} · ${r.description}`,
      badge: `${String(idx + 1).padStart(2, '0')}${route === r.id ? ' · Current' : ''}`,
      kind: 'route',
      id: r.id,
      keywords: `${r.id} ${r.label} ${r.title} ${r.description}`,
    }))

    const actionItems = [
      {
        key: 'act-tour',
        group: 'Quick Actions',
        label: 'Start Auto Showcase Tour (All 11 Pages)',
        note: 'Automatically scroll & explain every section across the entire website',
        badge: 'Autopilot',
        kind: 'action',
        action: () => onStartTour?.(),
        sound: 'nav',
        keywords: 'auto tour autopilot guide walkthrough explain showcase scroll',
      },
      {
        key: 'act-theme',
        group: 'Quick Actions',
        label: `Switch to ${theme === 'dark' ? 'Light Parchment' : 'Dark Obsidian'} Theme`,
        note: 'Toggle visual theme palette across the entire site',
        badge: 'Theme',
        kind: 'action',
        action: () => onToggleTheme(),
        sound: 'toggle',
        keywords: 'theme dark light parchment obsidian color mode',
      },
      {
        key: 'act-sound',
        group: 'Quick Actions',
        label: soundOn ? 'Mute UI Click Sounds' : 'Enable UI Click Sounds',
        note: 'Toggle synthesized Web Audio button & card clicks',
        badge: soundOn ? 'On' : 'Muted',
        kind: 'action',
        action: () => onToggleSound(),
        sound: 'none',
        keywords: 'sound audio mute volume click effects',
      },
      {
        key: 'act-intro',
        group: 'Quick Actions',
        label: 'Replay The Light Passage Intro',
        note: 'Jump home and replay the 4-scene cinematic threshold intro',
        badge: 'Intro',
        kind: 'action',
        action: () => onReplayIntro?.(),
        sound: 'nav',
        keywords: 'intro replay light passage animation threshold welcome',
      },
    ]

    const formItems = PORTAL_FORMS.map((f) => ({
      key: `form-${f.id}`,
      group: 'Official Application Forms',
      label: f.name,
      note: f.desc,
      badge: f.tag,
      kind: 'external',
      url: f.url,
      keywords: `${f.name} ${f.tag} ${f.desc} form apply`,
    }))

    return [...pageItems, ...actionItems, ...formItems]
  }, [route, theme, soundOn, onToggleTheme, onToggleSound, onReplayIntro, onStartTour])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allItems
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    )
  }, [allItems, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, open])

  useEffect(() => {
    if (!open) return undefined
    setQuery('')
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 20)
    return () => {
      clearTimeout(focusTimer)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  const executeItem = (item) => {
    if (!item) return
    playClickSound(item.sound || 'nav')
    onClose()
    if (item.kind === 'route') {
      navigateTo(item.id)
    } else if (item.kind === 'action') {
      item.action?.()
    } else if (item.kind === 'external' && item.url) {
      window.open(item.url, '_blank', 'noopener,noreferrer')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
      return
    }
    if (filtered.length === 0) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % filtered.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      executeItem(filtered[activeIndex])
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-60 flex items-start justify-center bg-black/72 px-4 pt-[10vh] backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command navigation palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-rule-strong bg-surface shadow-2xl">
        {/* Search Header */}
        <div className="flex items-center gap-3 border-b border-rule px-4 py-3.5">
          <SearchIcon className="h-4.5 w-4.5 shrink-0 text-vermilion-ink" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to Speak Booth, Circle Quiz, Core Committee, forms, or actions..."
            aria-label="Search pages, tools, actions, and application forms"
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick switcher"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-rule bg-elevated text-ink-soft hover:text-ink"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="rail-scroll max-h-[58vh] overflow-y-auto p-2.5">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="font-display text-base font-semibold text-ink">No matching destination</p>
              <p className="mt-1 text-xs text-ink-muted">
                Try searching &ldquo;booth&rdquo;, &ldquo;committee&rdquo;, &ldquo;streak&rdquo;,
                &ldquo;intro&rdquo;, or &ldquo;theme&rdquo;.
              </p>
            </div>
          ) : (
            <ul role="listbox" aria-label="Quick navigation results" className="space-y-1">
              {filtered.map((item, idx) => {
                const isSelected = idx === activeIndex
                const showGroupHeader = idx === 0 || filtered[idx - 1].group !== item.group
                return (
                  <li key={item.key}>
                    {showGroupHeader && (
                      <p className="font-mono px-3 pb-1 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                        {item.group}
                      </p>
                    )}
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => executeItem(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isSelected
                          ? 'bg-vermilion text-accent-on'
                          : 'text-ink hover:bg-elevated'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                            isSelected
                              ? 'border-accent-on/25 bg-accent-on/10 text-accent-on'
                              : 'border-rule bg-elevated text-vermilion-ink'
                          }`}
                        >
                          {item.kind === 'route' ? (
                            <NavRouteIcon id={item.id} className="h-4 w-4" />
                          ) : item.key === 'act-theme' ? (
                            theme === 'dark' ? (
                              <SunIcon className="h-4 w-4" />
                            ) : (
                              <MoonIcon className="h-4 w-4" />
                            )
                          ) : item.key === 'act-sound' ? (
                            <VolumeIcon muted={!soundOn} className="h-4 w-4" />
                          ) : item.key === 'act-intro' ? (
                            <PlayIcon className="h-3.5 w-3.5" />
                          ) : (
                            <ExternalIcon className="h-4 w-4" />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-display text-sm font-bold">
                            {item.label}
                          </span>
                          <span
                            className={`block truncate text-xs ${
                              isSelected ? 'text-accent-on/80' : 'text-ink-muted'
                            }`}
                          >
                            {item.note}
                          </span>
                        </span>
                      </span>

                      <span className="flex shrink-0 items-center gap-2">
                        <span
                          className={`font-mono hidden rounded-[3px] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider sm:inline-block ${
                            isSelected
                              ? 'bg-accent-on/15 text-accent-on'
                              : 'bg-elevated text-ink-soft'
                          }`}
                        >
                          {item.badge}
                        </span>
                        <ArrowRightIcon
                          className={`h-3.5 w-3.5 ${
                            isSelected ? 'text-accent-on' : 'text-ink-muted'
                          }`}
                        />
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Footer Keyboard Guide */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-rule bg-paper-warm/70 px-4 py-2.5 text-[11px] text-ink-muted">
          <div className="flex items-center gap-3 font-mono">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>Esc Close</span>
          </div>
          <span className="font-mono uppercase tracking-wider text-vermilion-ink">
            InteractUp Quick Switcher
          </span>
        </div>
      </div>
    </div>
  )
}
