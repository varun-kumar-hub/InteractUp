import PageHeader from '../components/PageHeader'
import { LINKS, NUTRIENTS, STARTUP } from '../data/content'
import { CheckIcon, ExternalIcon } from '../components/Icons'

export function Startup() {
  return (
    <>
      <PageHeader
        eyebrow="Builders Launchpad"
        title="Startup Launchpad."
        intro={STARTUP.intro}
      >
        <a
          href={LINKS.blueprintForm}
          target="_blank"
          rel="noreferrer"
          className="btn btn-accent"
        >
          Submit Pitch Outline
          <ExternalIcon className="h-4 w-4" />
        </a>
        <a
          href={`${LINKS.partnerChat}?text=${encodeURIComponent("Hi! I'm interested in joining the InteractUp Start-Up Group.")}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary"
        >
          Join Start-Up Group (WhatsApp)
          <ExternalIcon className="h-4 w-4" />
        </a>
      </PageHeader>

      <section data-tour-stop="startup-pillars" className="border-b border-rule px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <p className="font-editorial max-w-3xl text-2xl leading-snug text-ink sm:text-3xl">
            {STARTUP.checkin}
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {STARTUP.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="surface-card rounded-2xl p-5 sm:p-6"
              >
                <span className="font-mono text-xs font-bold text-vermilion-ink">0{idx + 1}</span>
                <h2 className="font-display mt-2 text-xl font-bold text-ink">{pillar.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-tour-stop="startup-matching" className="px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="spotlight-panel mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-2xl p-7 sm:p-8 md:flex-row md:items-center">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-contrast-accent">
              Blueprint Syndicate &amp; Co-Founders
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-contrast-ink sm:text-4xl">
              Co-Founder Matching Portal
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-contrast-muted sm:text-base">
              {STARTUP.portal}
            </p>
          </div>
          <a
            href={LINKS.blueprintForm}
            target="_blank"
            rel="noreferrer"
            className="btn btn-accent shrink-0"
          >
            Submit Your Idea
            <ExternalIcon className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  )
}

export function Nutrients() {
  return (
    <>
      <PageHeader
        eyebrow="Peer Intellectual Hub"
        title="Mind Nutrients."
        intro={NUTRIENTS.intro}
      >
        <a
          href={LINKS.mindNutrientsForm}
          target="_blank"
          rel="noreferrer"
          className="btn btn-accent"
        >
          Apply for Invite Allocation
          <ExternalIcon className="h-4 w-4" />
        </a>
      </PageHeader>

      <section data-tour-stop="nutrients-cycle" className="border-b border-rule px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <p className="font-editorial max-w-3xl text-2xl leading-snug text-ink sm:text-3xl">
            {NUTRIENTS.how}
          </p>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {NUTRIENTS.steps.map((s) => (
              <li
                key={s.step}
                className="surface-card rounded-2xl p-5 sm:p-6"
              >
                <span className="font-mono text-2xl font-bold text-vermilion-ink">
                  {s.step}
                </span>
                <h2 className="font-display mt-2 text-xl font-bold text-ink">{s.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
              </li>
            ))}
          </ol>

          <ul className="mt-9 grid gap-5 md:grid-cols-3">
            {NUTRIENTS.benefits.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 border-t-2 border-vermilion pt-4 text-sm leading-relaxed text-ink sm:text-base"
              >
                <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-vermilion-ink" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-tour-stop="nutrients-invite" className="px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="surface-card mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-2xl p-7 sm:p-8 md:flex-row md:items-center">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ochre">
              Curated Quality
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-ink">
              Invite-Only Weekly Circles
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-soft sm:text-base">
              {NUTRIENTS.invite}
            </p>
          </div>
          <a
            href={LINKS.mindNutrientsForm}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary shrink-0"
          >
            Request Invite
            <ExternalIcon className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  )
}
