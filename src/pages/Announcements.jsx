import { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { ANNOUNCEMENTS } from '../data/content'
import { ExternalIcon } from '../components/Icons'

const TAGS = ['All', 'Active Slots', 'Community Update', 'Milestone']

export default function Announcements() {
  const [filter, setFilter] = useState('All')

  const items = useMemo(() => {
    if (filter === 'All') return ANNOUNCEMENTS
    return ANNOUNCEMENTS.filter((a) => a.tag === filter)
  }, [filter])

  return (
    <>
      <PageHeader
        eyebrow="Live Community Updates"
        title="Announcements & Newsletters."
        intro="Verified community milestones, fluency batch slots, and offline city chapter meetups across InteractUp."
      />

      <section data-tour-stop="announcements-feed" className="px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-5xl">
          <div role="group" aria-label="Filter announcements" className="flex flex-wrap gap-2">
            {TAGS.map((tag) => {
              const active = filter === tag
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(tag)}
                  className={`min-h-[38px] rounded-[3px] px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-vermilion text-accent-on shadow-sm'
                      : 'border border-rule-strong bg-surface text-ink-soft hover:border-ink hover:text-ink'
                  }`}
                >
                  {tag}
                </button>
              )
            })}
          </div>

          <ol className="mt-10 space-y-8 border-l-2 border-rule-strong pl-6 sm:pl-8">
            {items.map((a) => (
              <li key={a.id} className="surface-card relative rounded-2xl p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-8 h-3.5 w-3.5 rounded-full border-2 border-paper bg-vermilion sm:-left-[41px]"
                />
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono rounded-full bg-vermilion-soft px-2.5 py-0.5 font-semibold text-vermilion-ink">
                    {a.tag}
                  </span>
                  <span className="font-mono font-medium text-ink-muted">{a.date}</span>
                </div>

                <h2 className="font-editorial mt-3 text-2xl font-medium text-ink sm:text-3xl">
                  {a.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">{a.body}</p>

                {a.cta && a.link && (
                  <a
                    href={a.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary mt-5"
                  >
                    {a.cta}
                    <ExternalIcon className="h-4 w-4" />
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
