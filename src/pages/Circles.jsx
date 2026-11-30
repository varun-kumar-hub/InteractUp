import { useMemo, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader'
import CircleQuiz from '../components/CircleQuiz'
import { INITIATIVES } from '../data/content'
import { CheckIcon, ExternalIcon, SearchIcon } from '../components/Icons'

const CATEGORIES = ['All', 'Speaking & Skills', 'Social & Wellness', 'Startups & Execution', 'Career & Branding']
const COST_FILTERS = [
  { id: 'all', label: 'All Access Types' },
  { id: 'free', label: 'Free' },
  { id: 'invite', label: 'Invite Only' },
  { id: 'paid', label: 'Paid' },
]

export default function Circles() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [costType, setCostType] = useState('all')
  const [expandedId, setExpandedId] = useState(null)
  const explorerRef = useRef(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return INITIATIVES.filter((item) => {
      const catOk = category === 'All' || item.category === category
      const costOk = costType === 'all' || item.costType === costType
      const textOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.who.toLowerCase().includes(q)
      return catOk && costOk && textOk
    })
  }, [query, category, costType])

  const resetFilters = () => {
    setQuery('')
    setCategory('All')
    setCostType('all')
  }

  return (
    <>
      <PageHeader
        eyebrow="Initiatives & Circle Matches"
        title="Find the circle that fits where you are right now."
        intro={`InteractUp runs ${INITIATIVES.length} core student-led initiatives across speaking, mental wellness, startups, and career networks. Take the 3-step matcher or filter every programme below.`}
      />

      {/* Interactive Matcher */}
      <section data-tour-stop="circles-quiz" className="border-b border-rule px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <CircleQuiz
            onBrowseAll={() =>
              explorerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
          />
        </div>
      </section>

      {/* Searchable & Filterable Initiatives Explorer */}
      <section ref={explorerRef} data-tour-stop="circles-explorer" className="border-b border-rule bg-paper-warm/50 px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
                Opportunity &amp; Initiative Explorer
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-5xl">
                Explore all {INITIATIVES.length} programmes
              </h2>
            </div>
            <p className="font-mono text-xs font-medium text-ink-muted">
              Showing {filtered.length} of {INITIATIVES.length} verified programmes
            </p>
          </div>

          {/* Search and Filter Controls */}
          <div className="surface-card mt-8 space-y-4 rounded-2xl p-4 sm:p-5">
            <div className="grid gap-3 md:grid-cols-[1.5fr_1fr]">
              <label className="relative block">
                <span className="sr-only">Search initiatives by title or topic</span>
                <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by title, focus, or audience (e.g. fluency, startup, MBA)..."
                  className="input-field !pl-10"
                />
              </label>

              <label className="block">
                <span className="sr-only">Filter by access type</span>
                <select
                  value={costType}
                  onChange={(e) => setCostType(e.target.value)}
                  className="input-field font-medium"
                >
                  {COST_FILTERS.map((cf) => (
                    <option key={cf.id} value={cf.id}>
                      {cf.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
              {CATEGORIES.map((cat) => {
                const active = category === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(cat)}
                    className={`min-h-[38px] rounded-[3px] px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                      active
                        ? 'bg-vermilion text-accent-on shadow-sm'
                        : 'border border-rule-strong bg-elevated text-ink-soft hover:border-ink hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="surface-card mt-8 rounded-3xl border-dashed p-10 text-center">
              <p className="font-editorial text-2xl font-medium text-ink">
                No programmes matched your filters
              </p>
              <p className="mt-2 text-sm text-ink-soft">
                Try clearing your search keyword or switching categories.
              </p>
              <button type="button" onClick={resetFilters} className="btn btn-primary mt-5">
                Reset All Filters
              </button>
            </div>
          ) : (
            <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => {
                const isExpanded = expandedId === item.id
                return (
                  <li
                    key={item.id}
                    className="surface-card flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-vermilion/60"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                          {item.category}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            item.costType === 'free'
                              ? 'bg-forest-soft text-forest'
                              : item.costType === 'invite'
                                ? 'bg-ochre-soft text-ochre'
                                : 'bg-vermilion-soft text-vermilion-ink'
                          }`}
                        >
                          {item.cost}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-xl font-bold text-ink">{item.name}</h3>
                      <p className="mt-1 text-xs font-medium text-ink-muted">
                        Cadence: {item.duration}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.desc}</p>

                      {isExpanded && (
                        <div className="mt-4 space-y-3 border-t border-rule pt-4 text-xs text-ink-soft">
                          <p className="leading-relaxed">{item.details}</p>
                          <p>
                            <strong className="text-ink">Ideal for:</strong> {item.who}
                          </p>
                          <ul className="space-y-1.5">
                            {item.benefits.map((b) => (
                              <li key={b} className="flex items-start gap-2">
                                <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-rule pt-4">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        className="text-xs font-semibold text-ink underline underline-offset-4 hover:text-vermilion-ink"
                      >
                        {isExpanded ? 'Hide details' : 'View details'}
                      </button>

                      <a
                        href={item.applyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary !min-h-[36px] !px-3.5 !py-1.5 text-xs"
                      >
                        {item.cta}
                        <ExternalIcon className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
