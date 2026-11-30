import { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { GALLERY, GALLERY_FILTERS } from '../data/content'
import { CloseIcon, PlayIcon, SearchIcon } from '../components/Icons'

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [activeItem, setActiveItem] = useState(null)

  const items = useMemo(() => {
    const q = query.trim().toLowerCase()
    return GALLERY.filter((item) => {
      const catOk = filter === 'all' || item.cat === filter
      const textOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.body.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
      return catOk && textOk
    })
  }, [filter, query])

  useEffect(() => {
    if (!activeItem) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveItem(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeItem])

  return (
    <>
      <PageHeader
        eyebrow="Community Live Archive"
        title="The Live Experience Gallery."
        intro="Verified photos and video reels from InteractUp leader talks, mock press simulations, impromptu speaking battles, and offline networking meetups."
      />

      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          {/* Filters + Search */}
          <div data-tour-stop="gallery-controls" className="surface-card flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
            <div role="group" aria-label="Filter gallery items" className="flex flex-wrap gap-2">
              {GALLERY_FILTERS.map((f) => {
                const count =
                  f.id === 'all'
                    ? GALLERY.length
                    : GALLERY.filter((g) => g.cat === f.id).length
                const active = filter === f.id
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f.id)}
                    className={`min-h-[38px] rounded-[3px] px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                      active
                        ? 'bg-vermilion text-accent-on shadow-sm'
                        : 'border border-rule-strong bg-elevated text-ink-soft hover:border-ink hover:text-ink'
                    }`}
                  >
                    {f.label} <span className="opacity-75">({count})</span>
                  </button>
                )
              })}
            </div>

            <label className="relative block sm:w-64">
              <span className="sr-only">Search gallery</span>
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search talks, cities, debates..."
                className="input-field !min-h-[38px] !py-1.5 !pl-9 text-xs"
              />
            </label>
          </div>

          {items.length === 0 ? (
            <div className="surface-card mt-10 rounded-3xl border-dashed p-10 text-center">
              <p className="font-editorial text-2xl font-medium text-ink">No archive items matched</p>
              <button
                type="button"
                onClick={() => {
                  setFilter('all')
                  setQuery('')
                }}
                className="btn btn-primary mt-5"
              >
                Reset Gallery Filters
              </button>
            </div>
          ) : (
            <ul data-tour-stop="gallery-grid" className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
              {items.map((item) => (
                <li key={item.id} className="mb-6 break-inside-avoid">
                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    className="surface-card group block w-full overflow-hidden rounded-2xl text-left transition-colors hover:border-vermilion"
                  >
                    {item.type === 'video' ? (
                      <div className="relative flex aspect-video items-center justify-center border-b border-rule bg-elevated text-ink">
                        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-vermilion text-accent-on shadow-lg transition-transform group-hover:scale-105">
                          <PlayIcon className="ml-0.5 h-6 w-6" />
                        </span>
                        <span className="font-mono absolute bottom-3 left-3 rounded-[3px] border border-rule-strong bg-surface/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-vermilion-ink">
                          Video Reel · Click to Play
                        </span>
                      </div>
                    ) : (
                      <div className="overflow-hidden bg-elevated">
                        <img
                          src={item.src}
                          alt={item.title}
                          loading="lazy"
                          className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}

                    <div className="p-5">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-vermilion-ink">
                        {item.tag}
                      </span>
                      <h2 className="font-display mt-1 text-lg font-bold leading-snug text-ink">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.body}</p>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveItem(null)
          }}
        >
          <div className="surface-card max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-3xl p-5 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-vermilion-ink">
                  {activeItem.tag}
                </span>
                <h3 id="lightbox-title" className="font-editorial mt-1 text-2xl font-medium text-ink">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close media viewer"
                onClick={() => setActiveItem(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rule bg-elevated text-ink hover:border-ink"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-rule bg-elevated">
              {activeItem.type === 'video' ? (
                <video
                  src={activeItem.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[60svh] w-full"
                />
              ) : (
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="mx-auto max-h-[60svh] w-full object-contain"
                />
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-soft">{activeItem.body}</p>
          </div>
        </div>
      )}
    </>
  )
}
