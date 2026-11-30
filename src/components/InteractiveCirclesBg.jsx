/**
 * Uniform archival parchment & obsidian grain texture + warm tonal vignette backdrop.
 * Pure CSS/SVG compositor layers (zero per-frame JS loops) so Light and Dark themes
 * share the exact same tangible tactile paper feel across the entire site.
 */
const FINE_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='fg'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0.33 0.33 0.33 0 0  0.29 0.29 0.29 0 0  0.22 0.22 0.22 0 0  0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23fg)'/%3E%3C/svg%3E")`

const FIBER_PULP_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 320 320' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='fp'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.14' numOctaves='3' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0.55 0 0 0 0.25  0.45 0 0 0 0.18  0.32 0 0 0 0.12  0 0 0 0.6 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23fp)'/%3E%3C/svg%3E")`

export default function InteractiveCirclesBg({ theme = 'light' }) {
  const isDark = theme === 'dark'

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Archival warm glow + soft perimeter paper aging vignette */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 72% 52% at 55% 0%, rgba(214, 180, 121, 0.08), transparent 68%), radial-gradient(ellipse 95% 95% at 50% 50%, transparent 55%, rgba(0, 0, 0, 0.38) 100%)'
            : 'radial-gradient(ellipse 75% 54% at 55% 0%, rgba(214, 180, 121, 0.24), transparent 68%), radial-gradient(ellipse 96% 96% at 50% 50%, transparent 56%, rgba(168, 146, 114, 0.14) 100%)',
        }}
      />

      {/* Layer 1: Organic soft parchment pulp clouding (distinctly visible in Light & Dark) */}
      <div
        className="absolute inset-0"
        style={{
          opacity: isDark ? 0.14 : 0.22,
          mixBlendMode: isDark ? 'soft-light' : 'multiply',
          backgroundImage: FIBER_PULP_SVG,
          backgroundRepeat: 'repeat',
          backgroundSize: '320px 320px',
        }}
      />

      {/* Layer 2: Crisp fine archival mineral grain (zero-lag tiled SVG) */}
      <div
        className="absolute inset-0"
        style={{
          opacity: isDark ? 0.16 : 0.19,
          mixBlendMode: isDark ? 'overlay' : 'multiply',
          backgroundImage: FINE_GRAIN_SVG,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
        }}
      />
    </div>
  )
}
