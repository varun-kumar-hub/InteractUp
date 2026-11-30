import { useState } from 'react'
import {
  ANNOUNCEMENTS,
  BRAND,
  COMMITTEE,
  GALLERY,
  GROWTH_PROMISE,
  IMPACT,
  LINKS,
  NOW_SHOWING,
  STUDENT_JOURNEY,
} from '../../data/content'
import { href } from '../../router'
import { ArrowRightIcon, ExternalIcon } from '../Icons'

export default function HomeSections() {
  const [journeyIdx, setJourneyIdx] = useState(0)
  const currentStage = STUDENT_JOURNEY[journeyIdx]
  const galleryPreview = GALLERY.filter((item) => item.type === 'image').slice(0, 4)
  const executiveLeads = COMMITTEE.slice(0, 2)

  return (
    <>
      {/* 1. About InteractUp + Ruled Growth Pillars (Varied Editorial Index) */}
      <section
        id="about"
        className="border-b border-rule bg-surface/42 px-4 py-10 sm:px-6 lg:px-8 lg:py-12"
        aria-labelledby="about-title"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.3fr]">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
              About InteractUp
            </span>
            <h2
              id="about-title"
              className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-4xl"
            >
              Development &amp; happiness, built without ego.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
              {BRAND.shortDescription}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a href={href('impact')} className="btn btn-secondary">
                Impact &amp; Brand Report
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a href={href('committee')} className="btn btn-secondary">
                Core Committee
              </a>
            </div>
          </div>

          <div className="divide-y divide-rule border-y border-rule">
            {GROWTH_PROMISE.map((pillar) => (
              <div
                key={pillar.num}
                className="hover-card -mx-3 grid gap-2 rounded-xl border border-transparent px-3 py-4 sm:grid-cols-[3.5rem_1fr] sm:items-baseline"
              >
                <span className="font-mono text-sm font-bold text-vermilion-ink">
                  {pillar.num}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">{pillar.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft sm:text-sm">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive Student Progression Journey */}
      <section
        data-tour-stop="home-journey"
        className="border-b border-rule px-4 py-10 sm:px-6 lg:px-8 lg:py-12"
        aria-labelledby="journey-title"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
                How Members Grow
              </span>
              <h2
                id="journey-title"
                className="font-editorial mt-1.5 text-3xl font-medium text-ink sm:text-4xl"
              >
                From your first 30 seconds to leading a chapter
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-ink-soft sm:text-sm">
              Trace how students move through InteractUp without fees, politics, or transactional
              networking.
            </p>
          </div>

          <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-[0.92fr_1.28fr]">
            <div className="grid gap-2.5" role="tablist" aria-label="Student progression stages">
              {STUDENT_JOURNEY.map((stage, idx) => {
                const active = idx === journeyIdx
                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setJourneyIdx(idx)}
                    className={`hover-card flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left ${
                      active
                        ? 'border-vermilion bg-vermilion-soft text-ink'
                        : 'border-rule bg-surface text-ink'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-base font-bold tabular-nums ${
                          active ? 'text-vermilion-ink' : 'text-ink-muted'
                        }`}
                      >
                        {stage.step}
                      </span>
                      <div>
                        <span className="font-mono block text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                          {stage.phase}
                        </span>
                        <span className="font-display text-sm font-semibold sm:text-base">
                          {stage.title}
                        </span>
                      </div>
                    </div>
                    <ArrowRightIcon
                      className={`h-4 w-4 shrink-0 ${
                        active ? 'text-vermilion-ink' : 'text-ink-muted'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            <div
              role="tabpanel"
              className="spotlight-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono rounded-[3px] border border-contrast-rule bg-contrast-inner px-3 py-1 text-xs font-semibold text-contrast-accent">
                    Stage {currentStage.step} · {currentStage.phase}
                  </span>
                  <span className="font-mono text-xs font-medium text-contrast-muted">
                    {currentStage.metrics}
                  </span>
                </div>
                <h3 className="font-editorial mt-4 text-3xl font-medium text-contrast-ink">
                  {currentStage.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-contrast-muted sm:text-base">
                  {currentStage.desc}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-contrast-rule pt-5">
                <a href={href(currentStage.route)} className="btn btn-accent">
                  {currentStage.cta}
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
                  href={LINKS.community}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost-dark"
                >
                  Join Open WhatsApp
                  <ExternalIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Active Events & Explore Programmes Ecosystem */}
      <section
        data-tour-stop="home-showcases"
        className="border-b border-rule px-4 py-10 sm:px-6 lg:px-8 lg:py-12"
        aria-labelledby="showcases-title"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
                Events &amp; Programmes
              </span>
              <h2
                id="showcases-title"
                className="font-editorial mt-1.5 text-3xl font-medium text-ink sm:text-4xl"
              >
                Active competitions, circles &amp; accelerators
              </h2>
            </div>
            <a href={href('circles')} className="btn btn-secondary">
              See All 9 Initiatives
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          <ul className="mt-6 grid items-stretch gap-4 lg:grid-cols-3">
            {NOW_SHOWING.map((ev) => (
              <li key={ev.id} className="surface-card flex flex-col justify-between rounded-2xl p-5">
                <div>
                  <span className="font-mono inline-block rounded-full border border-rule-strong bg-elevated px-2.5 py-0.5 text-[11px] font-semibold text-ochre">
                    {ev.kind}
                  </span>
                  <h3 className="font-display mt-3 text-lg font-semibold text-ink sm:text-xl">
                    {ev.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{ev.body}</p>
                </div>
                <div className="mt-5 border-t border-rule pt-4">
                  <a
                    href={ev.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary w-full"
                  >
                    {ev.cta}
                    <ExternalIcon className="h-4 w-4" />
                  </a>
                </div>
              </li>
            ))}
          </ul>

          {/* Direct Feature Strip: Booth, Streak, Startup, Mind Nutrients */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Speak Booth', '30-second live mic pacing & filler check', 'booth'],
              ['Streak Arena', 'Interactive competition rank & LinkedIn post builder', 'streak'],
              ['Startup Launch', 'Founder accountability & pitch outline room', 'startup'],
              ['Mind Nutrients', 'Curated peer reading & weekly idea exchange', 'nutrients'],
            ].map(([name, summary, target]) => (
              <a
                key={target}
                href={href(target)}
                className="hover-card flex items-center justify-between gap-3 rounded-xl border border-rule bg-surface p-4"
              >
                <div>
                  <p className="font-display text-sm font-bold text-ink">{name}</p>
                  <p className="mt-0.5 text-xs text-ink-soft">{summary}</p>
                </div>
                <ArrowRightIcon className="h-4 w-4 shrink-0 text-vermilion-ink" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Live Experience Gallery Archive Preview (Below-the-Fold Lazy Loaded) */}
      <section
        className="border-b border-rule bg-paper-warm/38 px-4 py-10 sm:px-6 lg:px-8 lg:py-12"
        aria-labelledby="gallery-glimpse-title"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
                Community Live Archive
              </span>
              <h2
                id="gallery-glimpse-title"
                className="font-editorial mt-1.5 text-3xl font-medium text-ink sm:text-4xl"
              >
                Real rooms, real speakers
              </h2>
            </div>
            <a href={href('gallery')} className="btn btn-secondary">
              Explore Gallery (19 Items)
              <ArrowRightIcon className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryPreview.map((item) => (
              <a
                key={item.id}
                href={href('gallery')}
                className="surface-card group flex flex-col overflow-hidden rounded-2xl"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-elevated">
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-vermilion-ink">
                    {item.tag}
                  </span>
                  <p className="font-display mt-1 line-clamp-1 text-sm font-semibold text-ink sm:text-base">
                    {item.title}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Community Announcements + Core Committee Leadership + University Immersion */}
      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto grid max-w-7xl items-stretch gap-5 lg:grid-cols-2">
          <div className="surface-card flex flex-col justify-between rounded-2xl p-6">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-rule pb-3.5">
                <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
                  Latest Announcements
                </h2>
                <a
                  href={href('announcements')}
                  className="font-mono text-xs font-semibold uppercase tracking-wider text-vermilion-ink hover:underline"
                >
                  All Updates →
                </a>
              </div>
              <ul className="mt-4 divide-y divide-rule">
                {ANNOUNCEMENTS.slice(0, 2).map((ann) => (
                  <li key={ann.id} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="font-mono text-[11px] font-medium text-ochre">
                      {ann.tag} · {ann.date}
                    </p>
                    <h3 className="font-display mt-1 text-base font-semibold text-ink sm:text-lg">
                      {ann.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">{ann.body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
              <div className="flex items-center gap-2">
                {executiveLeads.map((exec) =>
                  exec.img ? (
                    <img
                      key={exec.id}
                      src={exec.img}
                      alt={exec.name}
                      loading="lazy"
                      className="h-8 w-8 rounded-full border border-rule-strong object-cover"
                    />
                  ) : null,
                )}
                <span className="text-xs text-ink-soft">
                  Guided by the National Core Committee ({COMMITTEE.length} verified profiles)
                </span>
              </div>
              <a
                href={href('committee')}
                className="font-mono text-xs font-semibold text-vermilion-ink hover:underline"
              >
                Meet Team →
              </a>
            </div>
          </div>

          <div className="spotlight-panel flex flex-col justify-between rounded-2xl p-6 sm:p-7">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-contrast-accent">
                For Universities &amp; Impact Partners
              </span>
              <h2 className="font-editorial mt-2.5 text-3xl font-medium text-contrast-ink">
                University Immersion — New Delhi
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-contrast-muted sm:text-base">
                Bring cohorts of 20+ students to New Delhi for 2–7 days of live market simulations,
                10 strategic mind games, and 360° behavioural observation starting at ₹3,000 per
                student per day.
              </p>
              <p className="mt-3 border-l-2 border-contrast-rule pl-3 text-xs italic text-contrast-muted">
                &ldquo;{IMPACT.testimonials[0]?.quote}&rdquo; — {IMPACT.testimonials[0]?.name}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href={href('immersion')} className="btn btn-accent">
                Explore Immersion &amp; Budget Estimator
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a href={href('impact')} className="btn btn-ghost-dark">
                Partner With InteractUp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
