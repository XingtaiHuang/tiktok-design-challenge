import { useMemo } from 'react'

/**
 * A one-shot burst of emoji balloons rising off the top of the frame, fired when
 * the DM thread opens. Purely decorative: the layer is pointer-events-none so the
 * back chevron underneath stays live, and every balloon ends at opacity 0, so
 * after ~5s the effect has cleaned itself up without any timer.
 *
 * Randomised once per mount via useMemo — DmScreen remounts on every entry, so
 * each visit gets a fresh scatter rather than the same frozen arrangement.
 */

const COUNT = 22

export function EmojiBalloons({ emoji }: { emoji: string }) {
  const balloons = useMemo(
    () =>
      Array.from({ length: COUNT }, (_, i) => {
        const size = 26 + Math.random() * 36
        return {
          id: i,
          left: Math.random() * 100,
          size,
          // Gentle sideways drift so they don't rise in rigid columns.
          dx: (Math.random() - 0.5) * 70,
          rise: 900 + size + Math.random() * 140,
          duration: 2800 + Math.random() * 2000,
          delay: Math.random() * 1100,
          r0: (Math.random() - 0.5) * 30,
          r1: (Math.random() - 0.5) * 50,
        }
      }),
    [],
  )

  return (
    <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden" aria-hidden>
      {balloons.map((b) => (
        <span
          key={b.id}
          className="animate-balloon absolute select-none"
          style={
            {
              left: `${b.left}%`,
              bottom: -b.size,
              fontSize: b.size,
              lineHeight: 1,
              animationDuration: `${b.duration}ms`,
              animationDelay: `${b.delay}ms`,
              '--dx': `${b.dx}px`,
              '--rise': `${b.rise}px`,
              '--r0': `${b.r0}deg`,
              '--r1': `${b.r1}deg`,
            } as React.CSSProperties
          }
        >
          {emoji}
        </span>
      ))}
    </div>
  )
}
