import { useState } from 'react'
import { LINKS, PARTNER_OFFERS } from '../data/content'
import { ExternalIcon } from './Icons'

export default function Partners({ defaultTab = 'brand' }) {
  const [tab, setTab] = useState(defaultTab === 'college' ? 'college' : 'brand')
  const [form, setForm] = useState({ name: '', org: '', message: '' })
  const [error, setError] = useState('')
  const [preparedUrl, setPreparedUrl] = useState('')

  const offer = PARTNER_OFFERS[tab]

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    const org = form.org.trim()
    const message = form.message.trim()

    if (!name || !org) {
      setError('Please enter both your name and organization or college.')
      return
    }
    setError('')

    const scope = tab === 'brand' ? 'brand partnership' : 'college / campus chapter'
    const text = `Hi InteractUp, I'm ${name} from ${org}. I'm interested in a ${scope}.\n\n${message || 'Looking forward to discussing collaboration opportunities.'}`
    const url = `${LINKS.partnerChat}?text=${encodeURIComponent(text)}`
    setPreparedUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="partner" data-tour-stop="impact-partners" className="px-4 py-10 sm:px-6 lg:px-8 lg:py-12" aria-labelledby="partner-title">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
              Collaborate With InteractUp
            </span>
            <h2 id="partner-title" className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-5xl">
              Partner with us
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Partnership category"
            className="inline-flex rounded-full border border-rule-strong bg-surface p-1"
          >
            {[
              ['brand', 'For Brands'],
              ['college', 'For Colleges'],
            ].map(([id, label]) => {
              const active = tab === id
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setTab(id)
                    setPreparedUrl('')
                  }}
                  className={`min-h-[38px] rounded-[3px] px-5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                    active ? 'bg-vermilion text-accent-on shadow-sm' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-start">
          <div role="tabpanel">
            <h3 className="font-editorial text-2xl font-medium text-vermilion-ink sm:text-4xl">
              {offer.title}
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
              {offer.intro}
            </p>

            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              {offer.ways.map((item, idx) => (
                <div key={item.title} className="border-t border-rule pt-4">
                  <span className="font-mono text-xs font-semibold text-ink-muted">
                    0{idx + 1}
                  </span>
                  <dt className="font-display mt-1 text-lg font-semibold text-ink">
                    {item.title}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.desc}</dd>
                </div>
              ))}
            </dl>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="surface-card rounded-3xl p-6 sm:p-8"
          >
            <h3 className="font-display text-xl font-bold text-ink">Start a conversation</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
              Submitting prepares a pre-filled inquiry and opens WhatsApp (+91 83838 48516) so you
              can send it directly to the InteractUp team.
            </p>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-vermilion/40 bg-vermilion-soft px-3.5 py-2.5 text-xs font-medium text-vermilion-ink"
              >
                {error}
              </p>
            )}

            <div className="mt-5 space-y-4">
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-soft">
                Your Name *
                <input
                  required
                  type="text"
                  autoComplete="name"
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-field mt-1.5 font-normal normal-case tracking-normal"
                />
              </label>

              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-soft">
                {tab === 'brand' ? 'Company or Brand *' : 'College or University *'}
                <input
                  required
                  type="text"
                  autoComplete="organization"
                  placeholder={tab === 'brand' ? 'Organization name' : 'Institution name'}
                  value={form.org}
                  onChange={(e) => setForm({ ...form, org: e.target.value })}
                  className="input-field mt-1.5 font-normal normal-case tracking-normal"
                />
              </label>

              <label className="block text-xs font-semibold uppercase tracking-wider text-ink-soft">
                What do you have in mind?
                <textarea
                  rows="3"
                  placeholder="Brief note on sponsorship, campus showcase, or immersion dates..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="input-field mt-1.5 resize-y font-normal normal-case tracking-normal"
                />
              </label>
            </div>

            <button type="submit" className="btn btn-accent mt-6 w-full">
              Continue to WhatsApp
              <ExternalIcon className="h-4 w-4" />
            </button>

            {preparedUrl && (
              <div
                role="status"
                className="mt-4 rounded-xl border border-forest/35 bg-forest-soft p-3 text-xs text-forest"
              >
                WhatsApp draft prepared. If it did not open in a new tab,{' '}
                <a
                  href={preparedUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold underline"
                >
                  click here to open WhatsApp
                </a>
                .
              </div>
            )}

            <p className="mt-4 text-center text-xs text-ink-muted">
              Prefer a form instead?{' '}
              <a
                href={LINKS.partnerForm}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-vermilion-ink underline underline-offset-4"
              >
                Open the Partner Google Form
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
