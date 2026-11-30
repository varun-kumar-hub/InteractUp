import { useEffect, useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { IMMERSION, LINKS } from '../data/content'
import { CheckIcon, CloseIcon, ExternalIcon } from '../components/Icons'

const STARTING_RATE = 3000
const formatINR = (n) => `₹${n.toLocaleString('en-IN')}`

const GAME_CATEGORIES = [
  { id: 'all', label: 'All (10)' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'technical', label: 'Technical & Quant' },
]

export default function Immersion() {
  const [gameCat, setGameCat] = useState('all')
  const [selectedGameTitle, setSelectedGameTitle] = useState(IMMERSION.games[0].title)
  const [dayIdx, setDayIdx] = useState(0)
  const [students, setStudents] = useState(40)
  const [days, setDays] = useState(3)

  const [modalOpen, setModalOpen] = useState(false)
  const [proposal, setProposal] = useState({
    university: '',
    coordinator: '',
    email: '',
    phone: '',
    month: '',
  })
  const [formError, setFormError] = useState('')
  const [waFallbackUrl, setWaFallbackUrl] = useState('')

  useEffect(() => {
    if (!modalOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setModalOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [modalOpen])

  const filteredGames = useMemo(() => {
    if (gameCat === 'all') return IMMERSION.games
    return IMMERSION.games.filter((g) => g.cat === gameCat)
  }, [gameCat])

  const activeGame =
    filteredGames.find((g) => g.title === selectedGameTitle) || filteredGames[0]

  const currentDay = IMMERSION.days[dayIdx]
  const perStudent = STARTING_RATE * days
  const cohortTotal = perStudent * students

  const quickWaUrl = `${LINKS.immersionWhatsApp}&text=${encodeURIComponent(
    `Hi InteractUp, we'd like a proposal for the University Immersion Program in New Delhi: about ${students} students for ${days} days.`
  )}`

  const submitProposal = (e) => {
    e.preventDefault()
    if (
      !proposal.university.trim() ||
      !proposal.coordinator.trim() ||
      !proposal.email.trim() ||
      !proposal.phone.trim()
    ) {
      setFormError('Please fill in university name, coordinator name, official email, and phone.')
      return
    }
    setFormError('')

    const msg =
      `New InteractUp Immersion Inquiry\n` +
      `Institution: ${proposal.university.trim()}\n` +
      `Coordinator: ${proposal.coordinator.trim()} (${proposal.phone.trim()}, ${proposal.email.trim()})\n` +
      `Cohort: ${students} students | Duration: ${days} days\n` +
      `Preferred Month: ${proposal.month.trim() || 'Upcoming Term'}\n` +
      `Starting Estimate: ${formatINR(cohortTotal)}`

    const url = `${LINKS.immersionWhatsApp}&text=${encodeURIComponent(msg)}`
    setWaFallbackUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      <PageHeader
        eyebrow="University Immersion Program · New Delhi"
        title="Where academic theory meets real-world execution."
        intro="InteractUp partners with universities and colleges to deliver customizable, multi-day immersion programmes in New Delhi—combining live market challenges, strategic mind games, and 360° behavioural observation."
      >
        <button
          type="button"
          onClick={() => document.getElementById('estimator')?.scrollIntoView({ behavior: 'smooth' })}
          className="btn btn-primary"
        >
          Estimate Cohort Budget
        </button>
        <button
          type="button"
          onClick={() => {
            setWaFallbackUrl('')
            setModalOpen(true)
          }}
          className="btn btn-accent"
        >
          Request University Proposal
        </button>
      </PageHeader>

      {/* Hairline Facts Strip */}
      <section className="border-b border-rule bg-surface px-4 py-8 sm:px-6 lg:px-8">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-6 lg:grid-cols-4">
          {IMMERSION.facts.map((fact) => (
            <div key={fact.label} className="border-l-2 border-ochre/60 pl-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {fact.label}
              </dt>
              <dd className="font-display mt-1 text-xl font-bold tabular-nums text-ink sm:text-2xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 01 Pedagogy & 12 Competencies */}
      <section data-tour-stop="immersion-overview" className="border-b border-rule px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
                01 · Pedagogical Architecture
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-4xl">
                Designed for Deans, IQAC &amp; Placement Cells
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-ink-soft">
              Every module follows a four-stage experiential cycle so students internalize habits of
              leadership and rigour rather than merely completing isolated activities.
            </p>
          </div>

          <ol className="mt-10 grid overflow-hidden rounded-2xl border border-rule bg-surface sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-rule">
            {IMMERSION.cycle.map((stage) => (
              <li key={stage.num} className="border-b border-rule p-6 last:border-b-0 lg:border-b-0">
                <span className="font-display text-xs font-bold text-vermilion">{stage.num}</span>
                <h3 className="font-display mt-2 text-lg font-semibold text-ink">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{stage.desc}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
                12 Core Competencies &amp; Technical Capabilities
              </h3>
              <span className="text-xs text-ink-muted">
                Calibrated for Management, Engineering, Law &amp; Liberal Arts cohorts
              </span>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {IMMERSION.competencies.map((comp) => (
                <li
                  key={comp}
                  className="rounded-xl border border-rule bg-surface px-4 py-3 text-xs font-medium text-ink sm:text-sm"
                >
                  {comp}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 02 Workshops & InteractUp Credits */}
      <section className="border-b border-rule bg-paper-warm/70 px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl space-y-10">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
              02 · Workshops &amp; Performance Arenas
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-4xl">
              High-Accountability Stages
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {IMMERSION.workshops.map((w) => (
                <div key={w.title} className="surface-card rounded-2xl p-5 sm:p-6">
                  <h3 className="font-display text-lg font-semibold text-ink">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="spotlight-panel grid gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-[1fr_1.3fr] lg:items-center">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-contrast-accent">
                Behavioural Assessment System
              </span>
              <h3 className="font-editorial mt-2 text-2xl font-medium text-contrast-ink sm:text-3xl">
                Individual Tracking &amp; InteractUp Credits
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-contrast-muted">
                Participants are observed across behavioural dimensions beyond classroom exams.
                Performance across rounds earns <strong className="text-contrast-ink">InteractUp Credits</strong>
                —a simulation currency driving resource allocation, accountability, and final honours.
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {IMMERSION.assessment.map((dim) => (
                <li
                  key={dim}
                  className="rounded-xl border border-contrast-rule bg-contrast-inner px-3.5 py-3 text-xs font-medium text-contrast-ink"
                >
                  {dim}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 03 Real Delhi Market Challenge & Mind Games Explorer */}
      <section data-tour-stop="immersion-games" className="border-b border-rule px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-vermilion">
                03 · Flagship Field Simulation
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-4xl">
                The Real Delhi Market Challenge
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                {IMMERSION.market.body}
              </p>
            </div>
            <ul className="grid grid-cols-2 gap-3">
              {IMMERSION.market.skills.map((skill) => (
                <li
                  key={skill}
                  className="border-b border-rule-strong py-2.5 text-sm font-medium text-ink"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Mind Games Split-Pane Explorer */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
                  Interactive Explorer
                </span>
                <h3 className="font-editorial mt-1 text-3xl font-medium text-ink">
                  Curated Mind Games &amp; Applied Arenas
                </h3>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter mind games by category">
                {GAME_CATEGORIES.map((c) => {
                  const active = gameCat === c.id
                  return (
                    <button
                      key={c.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setGameCat(c.id)}
                      className={`min-h-[38px] rounded-[3px] px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                        active
                          ? 'bg-vermilion text-accent-on shadow-sm'
                          : 'border border-rule-strong bg-surface text-ink-soft hover:border-ink hover:text-ink'
                      }`}
                    >
                      {c.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:items-start">
              <div className="grid gap-2">
                {filteredGames.map((game, idx) => {
                  const selected = activeGame.title === game.title
                  return (
                    <button
                      key={game.title}
                      type="button"
                      onClick={() => setSelectedGameTitle(game.title)}
                      className={`hover-card flex min-h-[46px] items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-xs sm:text-sm ${
                        selected
                          ? 'border-vermilion bg-vermilion-soft text-ink shadow-sm'
                          : 'border-rule bg-surface text-ink'
                      }`}
                    >
                      <span className="font-display font-semibold">
                        {String(idx + 1).padStart(2, '0')}. {game.title}
                      </span>
                      <span
                        className={`shrink-0 text-xs ${
                          selected ? 'text-vermilion-ink font-medium' : 'text-ink-muted'
                        }`}
                      >
                        {game.focus}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="surface-card rounded-3xl p-6 sm:p-8" aria-live="polite">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-vermilion-ink">
                    {activeGame.focus}
                  </span>
                  <span className="rounded-full border border-rule-strong bg-elevated px-3 py-1 text-xs font-medium text-ink-soft">
                    Fit: {activeGame.fit}
                  </span>
                </div>
                <h4 className="font-editorial mt-3 text-3xl font-medium text-ink">
                  {activeGame.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                  {activeGame.desc}
                </p>
                <p className="mt-6 border-t border-rule pt-4 text-xs text-ink-muted">
                  Plus custom formats calibrated to your department&apos;s academic goals before the
                  cohort arrives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 Delhi Landmarks & Culture */}
      <section className="border-b border-rule bg-paper-warm/70 px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
            04 · Delhi Exposure &amp; Cultural Circuit
          </span>
          <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-4xl">
            The city is part of the classroom
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-ink-soft sm:text-base">
            Guided sightseeing across New Delhi heritage, governance, and commercial landmarks—paired
            with evening live music, open-stage student showcases, and the Grand Finale.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {IMMERSION.featuredLandmarks.map((l) => (
              <div key={l.name} className="surface-card rounded-2xl p-4">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ochre">
                  {l.tag}
                </span>
                <p className="font-display mt-1 text-base font-bold text-ink">{l.name}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{l.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {IMMERSION.landmarks.map((name) => (
              <span
                key={name}
                className="rounded-full border border-rule-strong bg-surface px-3.5 py-1.5 text-xs font-medium text-ink"
              >
                {name}
              </span>
            ))}
          </div>

          <p className="mt-6 text-sm text-ink-soft">
            Post-immersion pathway: Top performers may qualify for the{' '}
            <strong className="text-ink">International Youth Summit (December edition)</strong> and{' '}
            <strong className="text-ink">Special Winners&apos; Arena</strong>, subject to selection.
          </p>
        </div>
      </section>

      {/* 05 Flexible Itinerary */}
      <section className="border-b border-rule px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
            05 · Flexible &amp; Extendable Schedule
          </span>
          <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-4xl">
            From a 2-day core to a 7-day circuit
          </h2>

          <div role="tablist" aria-label="Immersion schedule tabs" className="mt-6 flex flex-wrap gap-2">
            {IMMERSION.days.map((d, i) => {
              const selected = dayIdx === i
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setDayIdx(i)}
                  className={`min-h-[42px] rounded-[3px] px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                    selected
                      ? 'bg-vermilion text-accent-on shadow-sm'
                      : 'border border-rule-strong bg-surface text-ink-soft hover:border-ink hover:text-ink'
                  }`}
                >
                  {d.label}
                </button>
              )
            })}
          </div>

          <div role="tabpanel" className="surface-card mt-5 rounded-2xl p-6 sm:p-7">
            <h3 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
              {currentDay.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {currentDay.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-soft sm:text-base">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-vermilion-ink" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 06 Cohort Budget Estimator & Inclusions */}
      <section id="estimator" data-tour-stop="immersion-estimator" className="px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
            06 · Institutional Investment
          </span>
          <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-5xl">
            Cohort Budget Estimator
          </h2>

          <div className="mt-8 grid gap-8 rounded-3xl border border-rule bg-paper-warm/80 p-6 sm:p-10 lg:grid-cols-2">
            <div className="space-y-7">
              <label className="block">
                <span className="flex items-center justify-between font-display text-sm font-semibold text-ink">
                  <span>Cohort Size</span>
                  <span className="tabular-nums text-vermilion-ink">{students} students</span>
                </span>
                <input
                  type="range"
                  min="20"
                  max="300"
                  step="5"
                  value={students}
                  onChange={(e) => setStudents(Number(e.target.value))}
                  className="mt-3 w-full accent-[#D94E14]"
                />
                <span className="mt-1 flex justify-between text-[11px] text-ink-muted">
                  <span>20 min</span>
                  <span>300 max</span>
                </span>
              </label>

              <fieldset>
                <legend className="font-display text-sm font-semibold text-ink">
                  Programme Duration
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[2, 3, 4, 5, 6, 7].map((d) => {
                    const active = days === d
                    return (
                      <button
                        key={d}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDays(d)}
                        className={`min-h-[40px] rounded-[3px] px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                          active
                            ? 'bg-vermilion text-accent-on shadow-sm'
                            : 'border border-rule-strong bg-surface text-ink hover:border-ink'
                        }`}
                      >
                        {d} days
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <p className="text-xs leading-relaxed text-ink-soft">
                All-inclusive programmes start at{' '}
                <strong className="text-ink">{formatINR(STARTING_RATE)} per student per day</strong>.
                Final institutional proposals adjust for accommodation tier, specialized workshops,
                and industry visits.
              </p>
            </div>

            <div className="spotlight-panel flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-contrast-muted">
                  Estimated Per Student
                </p>
                <p className="font-display mt-1 text-3xl font-bold tabular-nums text-contrast-ink">
                  {formatINR(perStudent)}
                </p>

                <p className="font-mono mt-6 text-xs font-semibold uppercase tracking-wider text-contrast-muted">
                  Starting Cohort Total ({students} × {days} days)
                </p>
                <p className="font-display mt-1 text-4xl font-bold tabular-nums text-contrast-accent sm:text-5xl">
                  {formatINR(cohortTotal)}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setWaFallbackUrl('')
                    setModalOpen(true)
                  }}
                  className="btn btn-accent"
                >
                  Request Institutional Proposal
                </button>
                <a
                  href={quickWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost-dark"
                >
                  Quick WhatsApp Quote
                  <ExternalIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="surface-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-ink">
                All-Inclusive Programme Coverage
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                {IMMERSION.coverage.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-forest" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-ink">
                Institutional &amp; Student Outcomes
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                {IMMERSION.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-vermilion-ink" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* University Proposal Request Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="proposal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalOpen(false)
          }}
        >
          <div className="surface-card max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-rule pb-4">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
                  For Institutions
                </span>
                <h3 id="proposal-modal-title" className="font-editorial mt-1 text-2xl font-medium text-ink">
                  Request University Proposal
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close proposal dialog"
                onClick={() => setModalOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-elevated text-ink hover:border-ink"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={submitProposal} noValidate className="mt-5 space-y-4">
              {formError && (
                <p role="alert" className="rounded-xl border border-vermilion/40 bg-vermilion-soft p-3 text-xs font-medium text-vermilion-ink">
                  {formError}
                </p>
              )}

              <label className="block text-xs font-semibold text-ink-soft">
                University / College Name *
                <input
                  type="text"
                  required
                  placeholder="e.g. School of Management / Engineering"
                  value={proposal.university}
                  onChange={(e) => setProposal({ ...proposal, university: e.target.value })}
                  className="input-field mt-1"
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-ink-soft">
                  Faculty / Coordinator *
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={proposal.coordinator}
                    onChange={(e) => setProposal({ ...proposal, coordinator: e.target.value })}
                    className="input-field mt-1"
                  />
                </label>
                <label className="block text-xs font-semibold text-ink-soft">
                  Official Email *
                  <input
                    type="email"
                    required
                    placeholder="faculty@university.edu"
                    value={proposal.email}
                    onChange={(e) => setProposal({ ...proposal, email: e.target.value })}
                    className="input-field mt-1"
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-ink-soft">
                  Phone / WhatsApp *
                  <input
                    type="tel"
                    required
                    placeholder="+91 98XXXXXXXX"
                    value={proposal.phone}
                    onChange={(e) => setProposal({ ...proposal, phone: e.target.value })}
                    className="input-field mt-1"
                  />
                </label>
                <label className="block text-xs font-semibold text-ink-soft">
                  Preferred Month
                  <input
                    type="text"
                    placeholder="e.g. January / March"
                    value={proposal.month}
                    onChange={(e) => setProposal({ ...proposal, month: e.target.value })}
                    className="input-field mt-1"
                  />
                </label>
              </div>

              <p className="rounded-xl bg-elevated p-3 text-xs text-ink-soft">
                Cohort configuration: <strong className="text-ink">{students} students</strong> ·{' '}
                <strong className="text-ink">{days} days</strong> · Starting estimate{' '}
                <strong className="text-vermilion-ink">{formatINR(cohortTotal)}</strong>. Opens WhatsApp
                (+91 83838 48516) with your structured brief.
              </p>

              <button type="submit" className="btn btn-accent w-full">
                Continue to WhatsApp
                <ExternalIcon className="h-4 w-4" />
              </button>

              {waFallbackUrl && (
                <div role="status" className="rounded-xl border border-forest/35 bg-forest-soft p-3 text-xs text-forest">
                  Proposal inquiry ready. If WhatsApp did not open automatically,{' '}
                  <a href={waFallbackUrl} target="_blank" rel="noreferrer" className="font-semibold underline">
                    open WhatsApp here
                  </a>
                  .
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </>
  )
}
