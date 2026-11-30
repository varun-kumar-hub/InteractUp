import { useEffect, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { COMMITTEE, COMMITTEE_BENEFITS, LINKS, TENURES } from '../data/content'
import { CloseIcon, ExternalIcon } from '../components/Icons'

const getInitials = (name) => name.slice(0, 2).toUpperCase()

function CommitteePortrait({ src, alt, name, className = '', priority = false }) {
  const [status, setStatus] = useState('loading')
  const imgRef = useRef(null)

  useEffect(() => {
    const el = imgRef.current
    if (el && el.complete && el.naturalWidth > 0) {
      setStatus('loaded')
    } else {
      setStatus('loading')
    }
  }, [src])

  if (!src || status === 'error') {
    return (
      <div
        className={`flex aspect-square w-full items-center justify-center bg-elevated ${className}`}
        aria-label={name}
      >
        <span className="font-display text-3xl font-bold text-ink-soft sm:text-4xl">
          {getInitials(name)}
        </span>
      </div>
    )
  }

  return (
    <div className={`relative aspect-square w-full overflow-hidden bg-elevated ${className}`}>
      {status === 'loading' && (
        <div
          className="absolute inset-0 animate-pulse bg-elevated"
          aria-hidden="true"
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          status === 'loaded' ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}

export default function Committee() {
  const [activeTenure, setActiveTenure] = useState(TENURES[0])
  const [confirmOpen, setConfirmOpen] = useState(false)

  const members = COMMITTEE.filter((m) => m.tenure === activeTenure)
  const officers = members.filter(
    (m) => m.role === 'President' || m.role === 'General Secretary'
  )
  const coreMembers = members.filter(
    (m) => m.role !== 'President' && m.role !== 'General Secretary'
  )

  const volunteerWaUrl = `${LINKS.partnerChat}?text=${encodeURIComponent(
    'I want to volunteer for the NGO, please let me know if there is any space and also let me know Round 1 of selection process.'
  )}`

  useEffect(() => {
    if (!confirmOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setConfirmOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [confirmOpen])

  return (
    <>
      <PageHeader
        eyebrow="Leadership & Governance"
        title="National Core Committee."
        intro="The student and alumni leaders who steer InteractUp, united by a shared purpose: empowering individuals, nurturing talent, and creating equal opportunities for growth."
      >
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="btn btn-accent"
        >
          Volunteer to Join Committee
        </button>
      </PageHeader>

      {/* Tenure Tabs & Roster */}
      <section data-tour-stop="committee-roster" className="border-b border-rule px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div role="tablist" aria-label="Committee tenure" className="flex flex-wrap gap-2">
              {TENURES.map((tenure) => {
                const active = tenure === activeTenure
                return (
                  <button
                    key={tenure}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTenure(tenure)}
                    className={`min-h-[40px] rounded-[3px] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                      active
                        ? 'bg-vermilion text-accent-on shadow-sm'
                        : 'border border-rule-strong bg-surface text-ink-soft hover:border-ink hover:text-ink'
                    }`}
                  >
                    {tenure}
                  </button>
                )
              })}
            </div>
            <p className="font-mono text-xs font-medium text-ink-muted">
              {members.length > 0
                ? `${members.length} Committee Leaders`
                : 'Archive under curation'}
            </p>
          </div>

          {members.length === 0 ? (
            <div className="surface-card mt-8 rounded-3xl border-dashed p-10 text-center">
              <p className="font-editorial text-2xl font-medium text-ink">
                {activeTenure}: Profiles Under Curation
              </p>
              <p className="mt-2 text-sm text-ink-soft">
                Historical alumni rosters for {activeTenure} are being verified for public archive
                display.
              </p>
            </div>
          ) : (
            <div className="mt-8 space-y-10">
              {/* Executive Officers Spotlight (President + General Secretary) */}
              <div className="grid gap-6 md:grid-cols-2">
                {officers.map((leader) => (
                  <article
                    key={leader.id}
                    className="surface-card grid gap-5 rounded-3xl p-5 sm:grid-cols-[160px_1fr] sm:items-center sm:p-6"
                  >
                    <CommitteePortrait
                      src={leader.img}
                      alt={`${leader.name}, ${leader.role}`}
                      name={leader.name}
                      priority
                      className="rounded-2xl border border-rule"
                    />
                    <div>
                      <span className="font-mono inline-block rounded-full bg-vermilion-soft px-3 py-1 text-xs font-semibold text-vermilion-ink">
                        {leader.role}
                      </span>
                      <h2 className="font-editorial mt-2 text-4xl font-medium text-ink">
                        {leader.name}
                      </h2>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {leader.traits.map((t) => (
                          <li
                            key={t}
                            className="rounded-full border border-rule-strong bg-elevated px-2.5 py-1 text-xs text-ink-soft"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>

              {/* Core Members Grid */}
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {coreMembers.map((m) => (
                  <li
                    key={m.id}
                    className="surface-card overflow-hidden rounded-2xl"
                  >
                    <CommitteePortrait
                      src={m.img}
                      alt={m.name}
                      name={m.name}
                    />
                    <div className="p-4">
                      <h3 className="font-display text-lg font-bold text-ink">{m.name}</h3>
                      <p className="text-xs font-medium text-vermilion-ink">{m.role}</p>
                      {m.traits.length > 0 && (
                        <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                          {m.traits.join(' · ')}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Committee Privileges & Benefits Charter */}
      <section data-tour-stop="committee-benefits" className="bg-paper-warm/70 px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
            Executive &amp; Volunteer Privilege Charter
          </span>
          <h2 className="font-editorial mt-2 max-w-3xl text-3xl font-medium text-ink sm:text-5xl">
            Benefits of National Core Committee Members
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-ink-soft sm:text-base">
            Members volunteering on the National Core Committee for the NGO receive these
            documented tenure benefits and post-tenure privileges:
          </p>

          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COMMITTEE_BENEFITS.map((item) => (
              <li
                key={item.title}
                className="surface-card rounded-2xl p-6"
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ochre">
                  {item.when}
                </span>
                <h3 className="font-display mt-2 text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{item.desc}</p>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="btn btn-primary"
            >
              Inquire About Volunteering
            </button>
          </div>
        </div>
      </section>

      {/* Volunteering Confirmation Dialog */}
      {confirmOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="volunteer-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmOpen(false)
          }}
        >
          <div className="surface-card w-full max-w-md rounded-3xl p-6 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
              <h3 id="volunteer-dialog-title" className="font-editorial text-2xl font-medium text-ink">
                Confirm Volunteering Inquiry
              </h3>
              <button
                type="button"
                aria-label="Close dialog"
                onClick={() => setConfirmOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-elevated text-ink hover:border-ink"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              Proceed to WhatsApp (<strong className="text-ink">+91 83838 48516</strong>) to apply
              for volunteering with the InteractUp NGO and learn about Round 1 of the selection
              process.
            </p>

            <div className="mt-4 rounded-xl border border-rule bg-elevated p-3.5 text-xs text-ink-soft">
              <span className="font-mono block text-[10px] font-semibold uppercase tracking-wider text-vermilion-ink">
                Pre-filled WhatsApp Message
              </span>
              <p className="mt-1 text-ink">
                &ldquo;I want to volunteer for the NGO, please let me know if there is any space and
                also let me know Round 1 of selection process.&rdquo;
              </p>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <a
                href={volunteerWaUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setConfirmOpen(false)}
                className="btn btn-accent"
              >
                Open WhatsApp
                <ExternalIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
