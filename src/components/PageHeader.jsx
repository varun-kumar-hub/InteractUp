import { ROUTES } from '../data/content'
import { href } from '../router'

export default function PageHeader({ eyebrow, title, intro, children }) {
  const routeIndex = ROUTES.findIndex(
    (r) => eyebrow && r.label.toLowerCase().includes(eyebrow.toLowerCase()),
  )
  const chapterCode = routeIndex >= 0 ? String(routeIndex + 1).padStart(2, '0') : null

  return (
    <section className="relative border-b border-rule bg-paper-warm/40 px-4 py-7 backdrop-blur-[1px] sm:px-6 sm:py-9 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-medium text-ink-muted">
          <a href={href('home')} className="underline underline-offset-4 hover:text-ink">
            01 · Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="font-semibold uppercase tracking-[0.14em] text-vermilion-ink">
            {chapterCode ? `${chapterCode} · ${eyebrow}` : eyebrow}
          </span>
        </div>

        <h1 className="font-editorial mt-2.5 max-w-4xl text-3xl font-medium leading-[1.04] text-ink sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        {intro && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft sm:text-base">
            {intro}
          </p>
        )}

        {children && <div className="mt-5 flex flex-wrap gap-2.5">{children}</div>}
      </div>
    </section>
  )
}
