import { useReducer, useState } from 'react'
import PageHeader from '../components/PageHeader'
import {
  BRAND,
  LINKEDIN_ACCOMPLISHMENTS,
  LINKS,
  STREAK_LEVELS,
  STREAK_RULES,
} from '../data/content'
import { CheckIcon, DownloadIcon, ExternalIcon } from '../components/Icons'
import { exportRankCredentialCard } from '../utils/exportCard'

const INITIAL_SIM = {
  levelIdx: -1, // -1 represents Newcomer
  streak: 0,
  needsReclaim: false,
  feed: ['Win or lose a simulated round to see how the InteractUp Streak Ladder works.'],
}

function streakReducer(state, action) {
  const pushLog = (msg) => [msg, ...state.feed].slice(0, 6)

  if (action === 'win') {
    if (state.needsReclaim && state.levelIdx >= 0) {
      const rank = STREAK_LEVELS[state.levelIdx].name
      return {
        ...state,
        streak: 1,
        needsReclaim: false,
        feed: pushLog(`Rank defended! You reclaimed ${rank} and restarted a 1-win streak.`),
      }
    }
    const nextStreak = state.streak + 1
    if (state.levelIdx < STREAK_LEVELS.length - 1) {
      const nextIdx = state.levelIdx + 1
      return {
        levelIdx: nextIdx,
        streak: nextStreak,
        needsReclaim: false,
        feed: pushLog(`Win! Promoted to ${STREAK_LEVELS[nextIdx].name} (Streak: ${nextStreak}).`),
      }
    }
    return {
      ...state,
      streak: nextStreak,
      needsReclaim: false,
      feed: pushLog(`Win! Held peak rank Gold 1 (Streak: ${nextStreak}).`),
    }
  }

  if (action === 'lose') {
    if (state.levelIdx >= 0) {
      const rank = STREAK_LEVELS[state.levelIdx].name
      return {
        ...state,
        streak: 0,
        needsReclaim: true,
        feed: pushLog(
          `Loss paused your streak at 0—your ${rank} rank is saved. Win once to reclaim & resume.`
        ),
      }
    }
    return {
      ...state,
      streak: 0,
      feed: pushLog('Match lost while at Newcomer. Your starting slate stays open—try again!'),
    }
  }

  return {
    ...INITIAL_SIM,
    feed: ['Simulator reset to Newcomer.'],
  }
}

const TIER_STYLES = {
  bronze: 'border-vermilion/45 bg-vermilion-soft text-ink',
  silver: 'border-rule-strong bg-elevated text-ink',
  gold: 'border-ochre/55 bg-ochre-soft text-ochre',
}

export default function Streak() {
  const [sim, dispatch] = useReducer(streakReducer, INITIAL_SIM)
  const [selectedAccomp, setSelectedAccomp] = useState(LINKEDIN_ACCOMPLISHMENTS[0].id)
  const [customWin, setCustomWin] = useState('')
  const [copyState, setCopyState] = useState('idle') // idle | ok | err

  const currentRank = sim.levelIdx >= 0 ? STREAK_LEVELS[sim.levelIdx] : null
  const currentRankName = currentRank ? currentRank.name : 'Newcomer'
  const activeTemplate =
    LINKEDIN_ACCOMPLISHMENTS.find((a) => a.id === selectedAccomp) || LINKEDIN_ACCOMPLISHMENTS[0]
  const winLine = customWin.trim() || 'I spoke for two minutes without notes and kept my composure.'
  const generatedPost = activeTemplate.build(winLine)

  const copyPost = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('unavailable')
      await navigator.clipboard.writeText(generatedPost)
      setCopyState('ok')
      setTimeout(() => setCopyState('idle'), 2500)
    } catch {
      setCopyState('err')
      setTimeout(() => setCopyState('idle'), 3500)
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Skill Progression & Personal Branding"
        title="Climb the certificate ladder without fear of losing your rank."
        intro="Consistent speaking reps build lasting confidence. InteractUp's competition streak system rewards showing up—even if you lose a debate round, your rank pauses instead of resetting."
      >
        <a href={LINKS.community} target="_blank" rel="noreferrer" className="btn btn-accent">
          Enter Live Competitions
          <ExternalIcon className="h-4 w-4" />
        </a>
      </PageHeader>

      {/* Streak Rules */}
      <section data-tour-stop="streak-rules" className="border-b border-rule bg-surface px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {STREAK_RULES.map((rule, idx) => (
            <div key={rule.title} className="border-t-2 border-vermilion pt-4">
              <span className="font-display text-xs font-bold text-ink-muted">0{idx + 1}</span>
              <h2 className="font-display mt-1 text-xl font-bold text-ink">{rule.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{rule.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Ladder Simulator */}
      <section data-tour-stop="streak-simulator" className="border-b border-rule px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
                Interactive Preview
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-5xl">
                Try the Streak Simulator
              </h2>
            </div>
            <p className="max-w-md text-xs text-ink-muted">
              Interactive preview only: demonstrates how ranks advance and pause in official
              InteractUp competitions. Does not issue official certificates on its own.
            </p>
          </div>

          <div className="surface-card mt-8 grid gap-8 rounded-3xl p-6 sm:p-9 lg:grid-cols-[1fr_1.1fr]">
            {/* Visual Ladder */}
            <ol className="flex flex-col-reverse gap-2.5" aria-label="Streak rank ladder">
              {STREAK_LEVELS.map((lvl, idx) => {
                const reached = idx <= sim.levelIdx
                const current = idx === sim.levelIdx
                return (
                  <li
                    key={lvl.id}
                    aria-current={current ? 'step' : undefined}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 transition-all ${
                      reached
                        ? TIER_STYLES[lvl.tier]
                        : 'border-rule bg-elevated/60 text-ink-muted'
                    } ${current ? 'ring-2 ring-vermilion' : ''}`}
                  >
                    <div>
                      <span className="font-display text-lg font-bold">{lvl.name}</span>
                      <span className="ml-2 text-xs opacity-80">{lvl.desc}</span>
                    </div>
                    {current && (
                      <span className="font-mono rounded-[3px] bg-vermilion px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-on">
                        {sim.needsReclaim ? 'Paused (Reclaim)' : 'Current'}
                      </span>
                    )}
                  </li>
                )
              })}
            </ol>

            {/* Controls & Live Feed */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-5 rounded-2xl border border-rule bg-elevated p-5">
                  <img
                    src={BRAND.badge}
                    alt="InteractUp Gold Medal Badge"
                    className={`h-20 w-20 shrink-0 object-contain transition-all duration-300 ${
                      sim.levelIdx === STREAK_LEVELS.length - 1 ? '' : 'opacity-45 grayscale'
                    }`}
                  />
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Current Simulation Rank
                    </p>
                    <p className="font-editorial text-4xl font-medium text-ink">{currentRankName}</p>
                    <p className="mt-1 text-xs font-medium text-ink-soft">
                      Win streak: <strong className="tabular-nums text-ink">{sim.streak}</strong>
                      {sim.needsReclaim && (
                        <span className="ml-2 text-vermilion-ink font-semibold">
                          · Win 1 round to reclaim rank
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => dispatch('win')}
                    className="btn btn-accent"
                  >
                    Win Match
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch('lose')}
                    className="btn btn-secondary"
                  >
                    Lose Match
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch('reset')}
                    className="btn border border-transparent text-ink-muted hover:text-ink"
                  >
                    Reset Simulator
                  </button>
                </div>

                {/* Live Rank Credential Card Preview & PNG Download */}
                <div className="mt-6 rounded-2xl border border-rule bg-paper p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-vermilion-ink">
                      Live Credential Preview · {currentRankName}
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted">
                      1200×630 PNG Card
                    </span>
                  </div>
                  <div className="mt-3 rounded-xl border border-rule bg-surface p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          InteractUp Streak Verification
                        </p>
                        <p className="font-editorial mt-1 text-2xl font-medium italic text-ink">
                          {currentRankName}
                        </p>
                        <p className="mt-0.5 text-xs text-ink-soft">
                          {currentRank?.desc || 'Climb from Bronze 1 to Gold 1 through weekend rounds'}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 flex-col items-center rounded-lg border border-rule bg-elevated px-3 py-1.5 text-center">
                        <strong className="font-display text-lg leading-none text-vermilion-ink">
                          {sim.streak}
                        </strong>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                          Streak
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        exportRankCredentialCard({
                          rankName: currentRankName,
                          tier: currentRank?.tier || 'unranked',
                          tierDesc: currentRank?.desc || '',
                          streak: sim.streak,
                          needsReclaim: sim.needsReclaim,
                          customWin,
                          theme: document.documentElement.dataset.theme || 'light',
                        })
                      }
                      className="btn btn-secondary !min-h-[40px] text-xs"
                    >
                      <DownloadIcon className="h-3.5 w-3.5" />
                      Download Rank Credential PNG
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-7 rounded-2xl border border-rule bg-paper p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Simulation Activity Feed
                </p>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed" aria-live="polite">
                  {sim.feed.map((entry, idx) => (
                    <li
                      key={`${idx}-${entry}`}
                      className={idx === 0 ? 'font-semibold text-ink' : 'text-ink-muted'}
                    >
                      {entry}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LinkedIn Portfolio Post Builder */}
      <section data-tour-stop="streak-linkedin" className="bg-paper-warm/70 px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
            Personal Branding Tool
          </span>
          <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-5xl">
            Turn your real wins into a LinkedIn post
          </h2>
          <p className="mt-3 max-w-xl text-sm text-ink-soft sm:text-base">
            Choose what you actually completed this week, add one honest sentence in your own words,
            and copy a structured draft ready to customize.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <fieldset>
                <legend className="font-display text-sm font-bold text-ink">
                  1. Select Milestone Completed
                </legend>
                <div className="mt-3 space-y-2.5">
                  {LINKEDIN_ACCOMPLISHMENTS.map((item) => {
                    const active = selectedAccomp === item.id
                    return (
                      <label
                        key={item.id}
                        className={`hover-card flex min-h-[46px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
                          active
                            ? 'border-vermilion bg-vermilion-soft font-medium text-ink'
                            : 'border-rule bg-surface text-ink-soft'
                        }`}
                      >
                        <input
                          type="radio"
                          name="accomplishment"
                          value={item.id}
                          checked={active}
                          onChange={() => setSelectedAccomp(item.id)}
                          className="accent-[var(--th-vermilion-ink)]"
                        />
                        <span>{item.label}</span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <label className="block">
                <span className="font-display text-sm font-bold text-ink">
                  2. Describe Your Win in 1 Sentence
                </span>
                <input
                  type="text"
                  maxLength={180}
                  value={customWin}
                  onChange={(e) => setCustomWin(e.target.value)}
                  placeholder="I spoke for two minutes without notes for the first time."
                  className="input-field mt-2"
                />
              </label>
            </div>

            <div className="surface-card flex flex-col justify-between rounded-3xl p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-3 border-b border-rule pb-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[4px] bg-vermilion font-mono text-sm font-bold text-accent-on">
                    IB
                  </span>
                  <div>
                    <p className="font-display text-sm font-bold text-ink">
                      InteractUp Student Builder
                    </p>
                    <p className="text-xs text-ink-muted">
                      Upskilling in Public Speaking &amp; Leadership
                    </p>
                  </div>
                </div>

                <p className="mt-5 whitespace-pre-line text-sm leading-relaxed text-ink">
                  {generatedPost}
                </p>
              </div>

              <div className="mt-6 border-t border-rule pt-5">
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={copyPost} className="btn btn-primary">
                    {copyState === 'ok' ? (
                      <>
                        <CheckIcon className="h-4 w-4" />
                        Copied to Clipboard
                      </>
                    ) : (
                      'Copy Post Text'
                    )}
                  </button>
                  <a
                    href={LINKS.linkedInFeed}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                  >
                    Open LinkedIn
                    <ExternalIcon className="h-4 w-4" />
                  </a>
                </div>

                {copyState === 'err' && (
                  <p role="alert" className="mt-3 text-xs font-medium text-ochre">
                    Clipboard access was blocked by your browser—select the post text manually to copy.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
