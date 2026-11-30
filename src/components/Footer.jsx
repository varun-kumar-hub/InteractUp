import { BRAND, LINKS, ROUTES } from '../data/content'
import { href } from '../router'
import { ArrowRightIcon, ExternalIcon, PlayIcon } from './Icons'

export default function Footer({ onReplayIntro }) {
  return (
    <footer className="relative z-10 border-t border-rule bg-paper-warm/58 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 lg:px-8">
        <div className="spotlight-panel rounded-[6px] p-6 sm:p-7">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-contrast-accent">
                Pan-India Youth &amp; Speaking Movement
              </p>
              <h2 className="font-editorial mt-2 max-w-2xl text-2xl font-medium leading-[1.1] text-contrast-ink sm:text-3xl">
                Your voice belongs in the room. Start whenever you are ready.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:justify-end">
              <a
                href={LINKS.community}
                target="_blank"
                rel="noreferrer"
                className="btn btn-accent"
              >
                Join Official WhatsApp
                <ArrowRightIcon className="h-4 w-4" />
              </a>
              <a
                href={LINKS.partnerChat}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost-dark"
              >
                Contact Team (+91 83838 48516)
                <ExternalIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-8 py-9 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src={BRAND.logo}
                alt=""
                width="32"
                height="32"
                className="h-8 w-8 rounded-lg border border-rule bg-white object-contain p-0.5"
              />
              <span className="font-display text-lg font-bold tracking-tight text-ink">
                INTERACT<span className="text-vermilion-ink">UP</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-ink-soft sm:text-sm">
              {BRAND.shortDescription}
            </p>
            <p className="mt-3 text-xs text-ink-muted">
              Verified portal:{' '}
              <a
                href={LINKS.officialSite}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-ink"
              >
                www.interactup.in
              </a>
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Explore Pages
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
              {ROUTES.map((r) => (
                <li key={r.id}>
                  <a
                    href={href(r.id)}
                    className="text-ink-soft transition-colors hover:text-vermilion-ink"
                  >
                    {r.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
              Official Channels
            </p>
            <ul className="mt-3 space-y-2 text-xs text-ink-soft sm:text-sm">
              <li>
                <a
                  href={LINKS.community}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-vermilion-ink"
                >
                  WhatsApp Main Community <ExternalIcon className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={LINKS.partnerForm}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-vermilion-ink"
                >
                  Connect Circle / Partner Form <ExternalIcon className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={LINKS.fluencyForm}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-vermilion-ink"
                >
                  Fluency Coaching Application <ExternalIcon className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={LINKS.linkedInProgram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-vermilion-ink"
                >
                  LinkedIn Branding Programme <ExternalIcon className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 text-xs text-ink-muted">
          <p>© {new Date().getFullYear()} InteractUp Community. Made for students and builders.</p>
          <div className="flex flex-wrap items-center gap-4">
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 font-semibold text-vermilion-ink hover:underline"
              >
                <PlayIcon className="h-3 w-3" />
                Replay Light Passage
              </button>
            )}
            <span>Static client app • Preferences stored locally</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
