import PageHeader from '../components/PageHeader'
import HouseSeats from '../components/HouseSeats'
import Partners from '../components/Partners'
import { IMPACT } from '../data/content'
import { ExternalIcon } from '../components/Icons'

export default function Impact() {
  return (
    <>
      <PageHeader
        eyebrow={IMPACT.heroTag}
        title={IMPACT.heroTitle}
        intro={IMPACT.heroLead}
      />

      {/* Elevated Floating Impact Showcase Section (matching InteractUp's floating Impact & Brand container) */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="surface-card overflow-hidden rounded-3xl">
          {/* 100-Seat Footprint & All 5 Verifiable Metrics */}
          <HouseSeats />

          {/* The Goodwill Foundations of InteractUp */}
          <section data-tour-stop="impact-foundations" className="border-b border-rule px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
            <div className="mx-auto max-w-7xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
                Goodwill Architecture
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-4xl">
                The Goodwill Foundations of InteractUp
              </h2>

              <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {IMPACT.pillars.map((p) => (
                  <div
                    key={p.title}
                    className="hover-card rounded-2xl border border-rule bg-elevated/60 p-5"
                  >
                    <span className="font-mono text-xs font-bold text-vermilion-ink">{p.num}</span>
                    <h3 className="font-display mt-2 text-lg font-bold text-ink">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Landmark Milestones & Student Voices */}
          <section className="border-b border-rule bg-paper-warm/50 px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
            <div className="mx-auto max-w-7xl space-y-12">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
                  Documented Milestones
                </span>
                <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-4xl">
                  Landmark Milestones &amp; Hall of Fame
                </h2>

                <div className="mt-7 grid gap-6 md:grid-cols-3">
                  {IMPACT.hallOfFame.map((h) => (
                    <article
                      key={h.title}
                      className="hover-card rounded-2xl border border-rule bg-surface p-6"
                    >
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ochre">
                        {h.tag}
                      </span>
                      <h3 className="font-display mt-2 text-lg font-bold leading-snug text-ink">
                        {h.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{h.desc}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
                  Member Voices
                </span>
                <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-4xl">
                  Voices of Student Transformation
                </h2>

                <div className="mt-7 grid gap-6 md:grid-cols-3">
                  {IMPACT.testimonials.map((t) => (
                    <blockquote
                      key={t.name}
                      className="hover-card flex flex-col justify-between rounded-2xl border border-rule bg-surface p-6"
                    >
                      <p className="font-editorial text-lg leading-relaxed text-ink">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <footer className="mt-5 border-t border-rule pt-4">
                        <cite className="font-display not-italic text-sm font-bold text-ink">
                          {t.name}
                        </cite>
                        <p className="text-xs text-ink-muted">{t.role}</p>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>

              {/* Ready to Experience the Movement? Official CTA */}
              <div className="spotlight-panel rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div>
                    <h2 className="font-editorial text-2xl font-medium text-contrast-ink sm:text-3xl">
                      {IMPACT.ctaHeading}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-contrast-muted sm:text-base">
                      {IMPACT.ctaBody}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 shrink-0">
                    <a
                      href={IMPACT.ctaWhatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-accent"
                    >
                      Join WhatsApp Community
                      <ExternalIcon className="h-4 w-4" />
                    </a>
                    <a
                      href={IMPACT.ctaPartnerUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost-dark"
                    >
                      Partner / Start a Chapter
                      <ExternalIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Brand & College Partnerships */}
          <Partners defaultTab="brand" />
        </div>
      </div>
    </>
  )
}
