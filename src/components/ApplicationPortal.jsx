import { useMemo, useState } from 'react'
import { PORTAL_FORMS } from '../data/content'
import { ExternalIcon } from './Icons'

const FORM_CATEGORY = {
  'portal-whatsapp': 'speaking',
  'portal-fluency': 'speaking',
  'portal-theatre': 'speaking',
  'portal-connect': 'networking',
  'portal-nutrients': 'networking',
  'portal-linkedin': 'careers',
  'portal-blueprint': 'careers',
  'portal-mba': 'chapters',
  'portal-pro': 'chapters',
}

const PORTAL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'speaking', label: 'Speaking' },
  { id: 'networking', label: 'Networking' },
  { id: 'careers', label: 'Careers' },
  { id: 'chapters', label: 'Chapters' },
]

/**
 * Shared 9-form Centralized Application Portal rendered consistently across every route above the Footer.
 */
export default function ApplicationPortal() {
  const [filter, setFilter] = useState('all')

  const visibleForms = useMemo(() => {
    if (filter === 'all') return PORTAL_FORMS
    return PORTAL_FORMS.filter((f) => FORM_CATEGORY[f.id] === filter)
  }, [filter])

  const counts = useMemo(() => {
    const map = { all: PORTAL_FORMS.length, speaking: 0, networking: 0, careers: 0, chapters: 0 }
    PORTAL_FORMS.forEach((f) => {
      const cat = FORM_CATEGORY[f.id]
      if (cat && cat in map) map[cat] += 1
    })
    return map
  }, [])

  return (
    <section
      id="portal"
      aria-labelledby="shared-portal-title"
      className="border-t border-rule bg-paper-warm/38 px-4 py-10 sm:px-6 lg:px-8 lg:py-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
            Direct Registration Directory
          </span>
          <h2
            id="shared-portal-title"
            className="font-editorial mt-1.5 text-3xl font-medium text-ink sm:text-4xl"
          >
            Centralized Application Portal
          </h2>
          <p className="mx-auto mt-2.5 max-w-2xl text-xs leading-relaxed text-ink-soft sm:text-sm">
            Access open registration forms and contact community admins directly. All student
            matches are completely free.
          </p>

          <div
            role="tablist"
            aria-label="Filter application portal forms"
            className="mt-6 flex flex-wrap justify-center gap-2"
          >
            {PORTAL_FILTERS.map((cat) => {
              const active = filter === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat.id)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-[4px] border px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                    active
                      ? 'border-vermilion bg-vermilion text-accent-on'
                      : 'border-rule bg-surface text-ink-soft hover:border-vermilion-ink hover:text-ink'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={active ? 'opacity-80' : 'text-ink-muted'}>
                    ({counts[cat.id]})
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleForms.map((frm) => (
            <li
              key={frm.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ochre">
                  {frm.tag}
                </span>
                <h3 className="font-display mt-1.5 text-base font-bold text-ink sm:text-lg">
                  {frm.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft sm:text-sm">
                  {frm.desc}
                </p>
              </div>

              <div className="mt-4 pt-2">
                <a
                  href={frm.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary w-full !min-h-[40px] text-xs"
                >
                  {frm.cta}
                  <ExternalIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
