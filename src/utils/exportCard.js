/**
 * Client-side HTML5 Canvas generators for downloadable 1200x630 PNG cards
 * (30s Speak Booth Diagnostics & Certificate Streak Rank Credentials).
 * Zero backend required; renders crisp typography using active page theme tokens.
 */

function wrapLines(ctx, text, maxWidth, maxLines = 3) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return []
  const lines = []
  let line = ''

  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i]
    if (ctx.measureText(test).width <= maxWidth) {
      line = test
    } else {
      if (line) lines.push(line)
      line = words[i]
      if (lines.length === maxLines - 1) {
        const rest = [line, ...words.slice(i + 1)].join(' ')
        let trimmed = rest
        while (ctx.measureText(`${trimmed}...`).width > maxWidth && trimmed.length > 4) {
          trimmed = trimmed.slice(0, -1).trimEnd()
        }
        lines.push(rest === trimmed ? trimmed : `${trimmed}...`)
        return lines
      }
    }
  }
  if (line) lines.push(line)
  return lines
}

function getThemePalette(theme) {
  if (theme === 'dark') {
    return {
      bg: '#131210',
      surface: '#1D1B18',
      elevated: '#25221E',
      ink: '#FAF5EC',
      muted: '#ABA396',
      rule: '#353129',
      accent: '#D6B479',
      accentInk: '#E5C890',
      onAccent: '#141311',
    }
  }
  return {
    bg: '#F4EFE6',
    surface: '#FCF9F2',
    elevated: '#F1EAE0',
    ink: '#171513',
    muted: '#5D564E',
    rule: '#CFC4B2',
    accent: '#D6B479',
    accentInk: '#996E2B',
    onAccent: '#161412',
  }
}

async function prepareFontFace() {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 350)),
    ])
  }
}

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r)
  } else {
    const rad = Math.min(r, w / 2, h / 2)
    ctx.moveTo(x + rad, y)
    ctx.arcTo(x + w, y, x + w, y + h, rad)
    ctx.arcTo(x + w, y + h, x, y + h, rad)
    ctx.arcTo(x, y + h, x, y, rad)
    ctx.arcTo(x, y, x + w, y, rad)
    ctx.closePath()
  }
}

function triggerPngDownload(canvas, filename) {
  const url = canvas.toDataURL('image/png')
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export async function exportSpeakScoreCard({
  topic,
  score,
  words,
  wpm,
  fillerCount,
  relevance,
  headline,
  isDemo = false,
  theme = 'light',
}) {
  if (typeof document === 'undefined') return
  await prepareFontFace()

  const W = 1200
  const H = 630
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const p = getThemePalette(theme)

  // Archival paper / obsidian background
  ctx.fillStyle = p.bg
  ctx.fillRect(0, 0, W, H)

  // Subtle card frame
  ctx.fillStyle = p.surface
  ctx.strokeStyle = p.rule
  ctx.lineWidth = 2
  drawRoundRect(ctx, 42, 42, W - 84, H - 84, 18)
  ctx.fill()
  ctx.stroke()

  // Top editorial rule & eyebrow
  ctx.fillStyle = p.accentInk
  ctx.font = '600 15px "JetBrains Mono", monospace'
  ctx.fillText(
    `INTERACTUP // 30-SECOND SPEAK BOOTH${isDemo ? ' · DEMO PREVIEW' : ''}`,
    86,
    98
  )

  // Coherence pill at top right
  const badgeText = String(relevance || 'SCORED TAKE').toUpperCase()
  ctx.font = '600 14px "JetBrains Mono", monospace'
  const badgeW = Math.min(340, ctx.measureText(badgeText).width + 32)
  ctx.fillStyle = p.elevated
  ctx.strokeStyle = p.rule
  drawRoundRect(ctx, W - 86 - badgeW, 74, badgeW, 34, 4)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = p.ink
  ctx.fillText(badgeText, W - 86 - badgeW + 16, 96)

  // Prompt topic heading
  ctx.fillStyle = p.muted
  ctx.font = '600 14px "JetBrains Mono", monospace'
  ctx.fillText('IMPROMPTU TOPIC', 86, 152)

  ctx.fillStyle = p.ink
  ctx.font = '600 34px "Playfair Display", Georgia, serif'
  const topicLines = wrapLines(ctx, topic, 690, 3)
  topicLines.forEach((ln, idx) => {
    ctx.fillText(ln, 86, 198 + idx * 44)
  })

  // Big Score Readout Box on right
  ctx.fillStyle = p.elevated
  ctx.strokeStyle = p.rule
  drawRoundRect(ctx, 820, 148, 294, 196, 14)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = p.muted
  ctx.font = '600 13px "JetBrains Mono", monospace'
  ctx.fillText('DELIVERY SCORE', 848, 184)

  ctx.fillStyle = p.ink
  ctx.font = '700 92px "Playfair Display", Georgia, serif'
  const scoreStr = score !== null ? String(score) : '--'
  ctx.fillText(scoreStr, 848, 282)

  const numW = ctx.measureText(scoreStr).width
  ctx.fillStyle = p.accentInk
  ctx.font = '600 28px "Playfair Display", Georgia, serif'
  ctx.fillText('/100', 854 + numW, 282)

  ctx.fillStyle = p.muted
  ctx.font = '500 13px Inter, system-ui, sans-serif'
  const hlLines = wrapLines(ctx, headline || '', 245, 2)
  hlLines.forEach((ln, i) => ctx.fillText(ln, 848, 314 + i * 18))

  // Metrics Strip (3 equal boxes)
  const metrics = [
    { label: 'WORDS SPOKEN', val: words ?? '--' },
    { label: 'PACE (WPM)', val: wpm ?? '--' },
    { label: 'FILLER WORDS', val: fillerCount ?? 0 },
  ]
  const boxW = 216
  metrics.forEach((m, i) => {
    const x = 86 + i * (boxW + 18)
    const y = 376
    ctx.fillStyle = p.bg
    ctx.strokeStyle = p.rule
    drawRoundRect(ctx, x, y, boxW, 112, 12)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = p.muted
    ctx.font = '600 12px "JetBrains Mono", monospace'
    ctx.fillText(m.label, x + 22, y + 36)

    ctx.fillStyle = p.ink
    ctx.font = '700 42px "Playfair Display", Georgia, serif'
    ctx.fillText(String(m.val), x + 22, y + 88)
  })

  // Watermark Footer
  ctx.strokeStyle = p.rule
  ctx.beginPath()
  ctx.moveTo(86, 526)
  ctx.lineTo(W - 86, 526)
  ctx.stroke()

  ctx.fillStyle = p.ink
  ctx.font = '700 16px "Playfair Display", Georgia, serif'
  ctx.fillText('InteractUp', 86, 560)

  ctx.fillStyle = p.muted
  ctx.font = '500 13px "JetBrains Mono", monospace'
  ctx.fillText('ACCELERATING POTENTIAL  ·  interactup.in/#/booth', 192, 560)

  const slug = String(topic || 'speak-booth')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32)
  triggerPngDownload(canvas, `interactup-booth-${slug}.png`)
}

export async function exportRankCredentialCard({
  rankName,
  tier = 'unranked',
  tierDesc = '',
  streak = 0,
  needsReclaim = false,
  customWin = '',
  theme = 'light',
}) {
  if (typeof document === 'undefined') return
  await prepareFontFace()

  const W = 1200
  const H = 630
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const p = getThemePalette(theme)
  const tierColors = {
    gold: theme === 'dark' ? '#E3C48C' : '#996E2B',
    silver: theme === 'dark' ? '#CBD5E1' : '#475569',
    bronze: theme === 'dark' ? '#D69E74' : '#9A5528',
    unranked: p.accentInk,
  }
  const seal = tierColors[tier] || p.accentInk

  ctx.fillStyle = p.bg
  ctx.fillRect(0, 0, W, H)

  // Outer credential border + inset double rule
  ctx.fillStyle = p.surface
  ctx.strokeStyle = seal
  ctx.lineWidth = 3
  drawRoundRect(ctx, 40, 40, W - 80, H - 80, 18)
  ctx.fill()
  ctx.stroke()

  ctx.strokeStyle = p.rule
  ctx.lineWidth = 1
  drawRoundRect(ctx, 56, 56, W - 112, H - 112, 12)
  ctx.stroke()

  // Eyebrow + Status
  ctx.fillStyle = seal
  ctx.font = '600 15px "JetBrains Mono", monospace'
  ctx.fillText('INTERACTUP // CERTIFICATE STREAK CREDENTIAL', 92, 114)

  const statusText = needsReclaim
    ? 'RANK PAUSED · 1 WIN TO RECLAIM'
    : streak > 0
      ? `ACTIVE STREAK · ${streak} WIN${streak === 1 ? '' : 'S'}`
      : 'OPEN TRACK · READY TO COMPETE'
  ctx.font = '600 13px "JetBrains Mono", monospace'
  const stW = ctx.measureText(statusText).width + 30
  ctx.fillStyle = p.elevated
  ctx.strokeStyle = p.rule
  drawRoundRect(ctx, W - 92 - stW, 90, stW, 34, 4)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = p.ink
  ctx.fillText(statusText, W - 92 - stW + 15, 112)

  // Large Rank Headline
  ctx.fillStyle = p.muted
  ctx.font = '600 14px "JetBrains Mono", monospace'
  ctx.fillText('VERIFIED SPEAKING TIER', 92, 182)

  ctx.fillStyle = p.ink
  ctx.font = 'italic 700 84px "Playfair Display", Georgia, serif'
  ctx.fillText(rankName, 92, 274)

  if (tierDesc) {
    ctx.fillStyle = seal
    ctx.font = '600 20px Inter, system-ui, sans-serif'
    ctx.fillText(tierDesc, 92, 324)
  }

  // Right emblem crest
  ctx.fillStyle = p.elevated
  ctx.strokeStyle = seal
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.arc(980, 260, 96, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = seal
  ctx.font = '700 44px "Playfair Display", Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText(String(streak), 980, 262)
  ctx.fillStyle = p.muted
  ctx.font = '600 12px "JetBrains Mono", monospace'
  ctx.fillText('WIN STREAK', 980, 294)
  ctx.textAlign = 'left'

  // Custom Reflection Box
  ctx.fillStyle = p.bg
  ctx.strokeStyle = p.rule
  ctx.lineWidth = 1.5
  drawRoundRect(ctx, 92, 368, W - 184, 120, 12)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = p.muted
  ctx.font = '600 12px "JetBrains Mono", monospace'
  ctx.fillText('MILESTONE REFLECTION', 118, 400)

  ctx.fillStyle = p.ink
  ctx.font = '500 21px Inter, system-ui, sans-serif'
  const noteText =
    customWin.trim() ||
    'Pause-Safe Progression: losing a round freezes your rank instead of wiping out earned progress.'
  const noteLines = wrapLines(ctx, `"${noteText}"`, W - 240, 2)
  noteLines.forEach((ln, idx) => {
    ctx.fillText(ln, 118, 434 + idx * 28)
  })

  // Footer
  ctx.fillStyle = p.ink
  ctx.font = '700 17px "Playfair Display", Georgia, serif'
  ctx.fillText('InteractUp', 92, 542)

  const today = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
  ctx.fillStyle = p.muted
  ctx.font = '500 13px "JetBrains Mono", monospace'
  ctx.fillText(`ACCELERATING POTENTIAL  ·  ${today}  ·  interactup.in/#/streak`, 204, 542)

  const slug = String(rankName).toLowerCase().replace(/[^a-z0-9]+/g, '-')
  triggerPngDownload(canvas, `interactup-rank-${slug}.png`)
}
