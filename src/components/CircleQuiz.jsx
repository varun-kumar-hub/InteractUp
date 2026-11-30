import { useMemo, useState } from 'react'
import { QUIZ_STEPS, matchInitiatives } from '../data/content'
import { ArrowRightIcon, CheckIcon, ExternalIcon } from './Icons'

export default function CircleQuiz({ onBrowseAll }) {
  const [answers, setAnswers] = useState({})
  const stepIndex = Object.keys(answers).length
  const currentStep = QUIZ_STEPS[stepIndex]
  const done = stepIndex >= QUIZ_STEPS.length

  const matches = useMemo(() => {
    if (!done) return []
    return matchInitiatives(answers)
  }, [answers, done])

  const selectOption = (stepId, optionId) => {
    setAnswers((prev) => ({ ...prev, [stepId]: optionId }))
  }

  const goBack = () => {
    if (stepIndex === 0) return
    const prevKey = QUIZ_STEPS[stepIndex - 1].id
    setAnswers((prev) => {
      const next = { ...prev }
      delete next[prevKey]
      return next
    })
  }

  const restart = () => setAnswers({})

  const topMatch = matches[0]
  const runnersUp = matches.slice(1, 3)

  return (
    <div className="surface-card rounded-3xl p-6 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
            3-Step Circle Matcher
          </span>
          <h2 className="font-editorial mt-1 text-2xl font-medium text-ink sm:text-3xl">
            {done ? 'Your recommended InteractUp circles' : 'Match your goals to the right group'}
          </h2>
        </div>

        {onBrowseAll && (
          <button
            type="button"
            onClick={onBrowseAll}
            className="text-sm font-medium text-ink underline underline-offset-4 hover:text-vermilion-ink"
          >
            Skip quiz &amp; browse all 9 initiatives
          </button>
        )}
      </div>

      {!done && currentStep ? (
        <div className="pt-6">
          <div className="flex items-center justify-between text-xs font-medium text-ink-muted">
            <span>
              Question {stepIndex + 1} of {QUIZ_STEPS.length}
            </span>
            {stepIndex > 0 && (
              <button
                type="button"
                onClick={goBack}
                className="font-semibold text-ink hover:text-vermilion-ink"
              >
                ← Previous question
              </button>
            )}
          </div>

          <div
            className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-elevated"
            role="progressbar"
            aria-valuenow={stepIndex}
            aria-valuemin={0}
            aria-valuemax={QUIZ_STEPS.length}
          >
            <div
              className="h-full rounded-full bg-vermilion transition-all duration-300"
              style={{ width: `${(stepIndex / QUIZ_STEPS.length) * 100}%` }}
            />
          </div>

          <h3 className="font-display mt-7 text-2xl font-semibold text-ink sm:text-3xl">
            {currentStep.question}
          </h3>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {currentStep.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => selectOption(currentStep.id, opt.id)}
                className="hover-card group flex min-h-[54px] items-center justify-between gap-3 rounded-2xl border border-rule-strong bg-elevated px-5 py-3.5 text-left text-sm font-medium text-ink"
              >
                <span>{opt.label}</span>
                <ArrowRightIcon className="h-4 w-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-vermilion-ink" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="pt-6" aria-live="polite">
          <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            <div className="spotlight-panel rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono rounded-[3px] bg-vermilion px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-on">
                  Best Match
                </span>
                <span className="rounded-[3px] border border-contrast-rule px-3 py-1 text-xs text-contrast-muted">
                  {topMatch.cost} · {topMatch.duration}
                </span>
              </div>

              <h3 className="font-editorial mt-4 text-3xl font-medium text-contrast-ink sm:text-4xl">
                {topMatch.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-contrast-muted sm:text-base">
                {topMatch.details}
              </p>

              <ul className="mt-5 grid gap-2 text-xs text-contrast-muted sm:grid-cols-2">
                {topMatch.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-contrast-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={topMatch.applyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-accent"
                >
                  {topMatch.cta}
                  <ExternalIcon className="h-4 w-4" />
                </a>
                <button type="button" onClick={restart} className="btn btn-ghost-dark">
                  Retake Quiz
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-rule bg-elevated p-6">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Also Strong Fits For You
                </p>
                <ul className="mt-4 divide-y divide-rule">
                  {runnersUp.map((item) => (
                    <li key={item.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-base font-semibold text-ink">
                          {item.name}
                        </span>
                        <span className="text-xs font-medium text-ochre">{item.cost}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft">{item.desc}</p>
                      <a
                        href={item.applyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-vermilion-ink hover:underline"
                      >
                        {item.cta} <ExternalIcon className="h-3 w-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
