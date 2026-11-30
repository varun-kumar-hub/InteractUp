import { useEffect, useMemo, useRef, useState } from 'react'
import { IMPACT } from '../data/content'

// 100 seats arranged in curved amphitheatre rows: each seat represents 50 of 5,000+ members.
const ROWS = [12, 14, 16, 18, 20, 20]

export default function HouseSeats() {
  const seats = useMemo(() => {
    const out = []
    const cx = 300
    const cy = -115
    ROWS.forEach((count, rowIndex) => {
      const radius = 195 + rowIndex * 34
      const spread = 0.9 + rowIndex * 0.04
      for (let i = 0; i < count; i++) {
        const angle = Math.PI / 2 + spread / 2 - (spread * i) / (count - 1)
        out.push({
          x: cx + radius * Math.cos(angle),
          y: cy + radius * Math.sin(angle),
          row: rowIndex,
          i,
        })
      }
    })
    return out
  }, [])

  const figRef = useRef(null)
  const [lit, setLit] = useState(false)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setLit(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLit(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    if (figRef.current) observer.observe(figRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section data-tour-stop="impact-houses" className="border-b border-rule bg-paper-warm/65 px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-vermilion-ink">
            Our Scale &amp; Verifiable Impact
          </span>
          <h2 className="font-editorial mt-2 text-3xl font-medium text-ink sm:text-5xl">
            Every seat stands for 50 active builders.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-soft sm:text-base">
            Students, MBAs, CAs, founders, and creatives across India who stepped forward without
            ego and built a free, supportive community together.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
            {IMPACT.metrics.map((m) => (
              <div key={m.label} className="border-t border-rule-strong pt-3">
                <dd className="font-display text-3xl font-bold tabular-nums text-ink sm:text-4xl">
                  {m.num}
                </dd>
                <dt className="mt-1 text-xs font-semibold text-ink">{m.label}</dt>
                <dd className="mt-0.5 text-xs text-ink-muted">{m.sub}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure ref={figRef} className="spotlight-panel rounded-3xl p-6 sm:p-8">
          <svg
            viewBox="0 0 600 335"
            className="w-full"
            role="img"
            aria-label="100-seat amphitheatre chart representing 5,000+ InteractUp members"
          >
            <path d="M150 22 Q300 62 450 22 L450 8 L150 8 Z" fill="var(--th-vermilion)" />
            <ellipse
              cx="300"
              cy="24"
              rx="145"
              ry="10"
              fill="var(--th-vermilion-ink)"
              opacity={lit ? 0.28 : 0}
              style={{ transition: 'opacity 0.9s ease' }}
            />
            {seats.map((s, idx) => (
              <rect
                key={idx}
                x={s.x - 7}
                y={s.y - 6}
                width="14"
                height="11"
                rx="3"
                fill={
                  lit
                    ? s.row < 2
                      ? 'var(--th-vermilion-ink)'
                      : 'var(--th-contrast-ink)'
                    : 'var(--th-contrast-inner)'
                }
                style={{
                  transition: `fill 0.35s ease ${lit ? (s.row * 0.1 + s.i * 0.012).toFixed(2) : 0}s`,
                }}
              />
            ))}
          </svg>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-contrast-muted">
            <span>100 seats visualized · 50 members per seat</span>
            <span className="font-semibold text-contrast-accent">5,000+ Active Community</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
