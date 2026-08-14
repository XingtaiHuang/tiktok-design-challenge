import { useRef, useState } from 'react'
import lucinaAvatar from './assets/lucina.png'
import { CheckCircleIcon, ChevronRightIcon, CloseIcon, RepeatIcon, SendIcon } from './icons'
import { QUICK_REPLIES } from './replies'

/**
 * C1's attribution chip, the quick-reply card it becomes, and the send throw.
 * Figma nodes 3314:8716 (card), 3314:8916 + 3314:9075 (throw), 3314:9182 (tooltip).
 * Geometry in design.md.
 *
 * Collapsed, expanded and shrunk are all ONE element, anchored bottom-left at the
 * same point. The pill's bottom edge and the card's bottom edge both land on y=664,
 * which is why the expansion reads as the label growing rather than a new surface.
 */

/** w = 112px of measured content + 4px padding each side. */
const COLLAPSED = { w: 120, h: 24, r: 4 }
const EXPANDED = { w: 332, h: 80, r: 8 }
/**
 * The shrunk module, node 3319:10147: an 81 × 50 group with **no fill** — avatar
 * 28 at (0,0), bubble at (14,14). The card's white panel does not survive the
 * shrink; only the avatar and the chosen message remain, floating on the video.
 * Width is measured per chip, so 81 is only the natural width of "🤣 LOL".
 */
const MODULE_H = 50
const MODULE_PAD = 14
const MODULE_FALLBACK_W = 85
/** The repost chip sits one 8px gap past the collapsed pill's right edge. */
const REPOST_LEFT = 11 + COLLAPSED.w + 8

const MORPH = 420
const SHRINK = 340
const CHIP_STAGGER = 70
const CHIP_LEAD = 200

/** Inbox tab centre: buttons start at x=26, gap 48, so Inbox spans 277–309. */
const INBOX_CENTRE = { x: 293, y: 831 }

export type ReplyPhase = 'collapsed' | 'open' | 'shrinking' | 'throwing' | 'landed'

type Props = {
  phase: ReplyPhase
  sentIndex: number | null
  onExpand: () => void
  onDismiss: () => void
  onExpire: () => void
  onSend: (index: number, moduleWidth: number) => void
  onOpenThread: () => void
  /**
   * Does the offer expire on its own? True when the like opened it. False when the
   * user opened it by tapping the pill — a deliberate open should not be snatched
   * away, so the card then persists until it is closed.
   */
  countdown: boolean
}

export function QuickReply({
  phase,
  sentIndex,
  onExpand,
  onDismiss,
  onExpire,
  onSend,
  onOpenThread,
  countdown,
}: Props) {
  const chipRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [moduleW, setModuleW] = useState(MODULE_FALLBACK_W)

  const open = phase === 'open'
  const shrunk = phase === 'shrinking' || phase === 'throwing'

  const size = shrunk
    ? { w: moduleW, h: MODULE_H, r: 8 }
    : open
      ? EXPANDED
      : COLLAPSED

  // Card panel dissolves as it shrinks — the module carries no background.
  const surface = shrunk
    ? 'rgba(255,255,255,0)'
    : open
      ? 'rgba(255,255,255,0.95)'
      : '#ffffff'

  // The throw is expressed as a delta from the module's resting centre, so the
  // keyframes can stay in fractions of that delta regardless of the chip's width.
  const start = { x: 11 + moduleW / 2, y: 896 - 232 - MODULE_H / 2 }
  const dx = INBOX_CENTRE.x - start.x
  const dy = INBOX_CENTRE.y - start.y

  function handleChip(index: number) {
    const el = chipRefs.current[index]
    const w = el ? MODULE_PAD + Math.round(el.offsetWidth) : MODULE_FALLBACK_W
    setModuleW(w)
    onSend(index, w)
  }

  const selected = sentIndex === null ? null : QUICK_REPLIES[sentIndex]

  return (
    <>
      {/* The repost chip sits beside the pill and is swallowed by the expansion. */}
      <div
        className="absolute bottom-[232px] z-20 grid h-[24px] w-[24px] place-items-center overflow-hidden rounded-[4px] bg-surface-04 p-[4px] transition-opacity duration-200 ease-in-out"
        style={{ left: REPOST_LEFT, opacity: phase === 'collapsed' ? 1 : 0 }}
      >
        <RepeatIcon className="h-[16px] w-[16px] text-white" />
      </div>

      {phase !== 'landed' && (
        <div
          className={`absolute bottom-[232px] left-[11px] z-30 overflow-hidden transition-[width,height,border-radius,background-color] ease-in-out ${
            phase === 'throwing' ? 'animate-throw' : ''
          }`}
          style={{
            width: size.w,
            height: size.h,
            borderRadius: size.r,
            backgroundColor: surface,
            transitionDuration: `${open ? MORPH : SHRINK}ms`,
            ...({ '--dx': `${dx}px`, '--dy': `${dy}px` } as React.CSSProperties),
          }}
        >
          {/* Countdown: 3px, #FA2D6C, depleting right to left over 8s (spec §3.5).
              Absent entirely when the card was opened by tapping the pill. */}
          {open && countdown && (
            <div
              className="animate-countdown absolute left-0 top-0 h-[3px] bg-[#FA2D6C]"
              onAnimationEnd={onExpire}
            />
          )}

          {/* Collapsed face: the "Sent you" pill. Tapping it opens the card, so the
              offer has a direct entry point as well as the like (spec §3.2's trigger).
              pointer-events must be off unless collapsed — at opacity 0 this still
              hit-tests and would swallow taps meant for the card. */}
          <button
            type="button"
            onClick={onExpand}
            aria-label="Open quick reply"
            className="absolute left-[4px] top-[4px] flex items-center gap-[5px] outline-none transition-opacity ease-in-out"
            style={{
              opacity: phase === 'collapsed' ? 1 : 0,
              transitionDuration: phase === 'collapsed' ? '200ms' : '120ms',
              transitionDelay: phase === 'collapsed' ? `${MORPH - 160}ms` : '0ms',
              pointerEvents: phase === 'collapsed' ? 'auto' : 'none',
            }}
          >
            <img src={lucinaAvatar} alt="" className="h-[16px] w-[16px] shrink-0 rounded-full object-cover" />
            <span className="whitespace-nowrap text-[15px] font-medium leading-none text-tt-black">
              Sent you
            </span>
            <SendIcon className="h-[16px] w-[16px] shrink-0 text-[#b0b0b3]" />
          </button>

          {/* Expanded face: the reply card. */}
          <div
            className="absolute inset-0 p-[8px] transition-opacity ease-in-out"
            style={{
              opacity: open ? 1 : 0,
              transitionDuration: open ? '200ms' : '140ms',
              transitionDelay: open ? `${MORPH - 220}ms` : '0ms',
              pointerEvents: open ? 'auto' : 'none',
            }}
          >
            <div className="flex h-[28px] items-center gap-[5px]">
              <img
                src={lucinaAvatar}
                alt=""
                className="h-[28px] w-[28px] shrink-0 rounded-full object-cover"
              />
              <p className="whitespace-nowrap text-[15px] leading-none text-tt-black">
                <span className="font-semibold">@lucina214</span> sent you this, reply now!
              </p>
            </div>

            <div className="flex h-[36px] items-center gap-[8px] pl-[33px]">
              {QUICK_REPLIES.map(({ emoji, label }, i) => (
                <button
                  key={label}
                  ref={(el) => {
                    chipRefs.current[i] = el
                  }}
                  type="button"
                  onClick={() => handleChip(i)}
                  className="h-[36px] shrink-0 whitespace-nowrap rounded-[24px] border border-[#dddddf] bg-white px-[12px] text-[15px] leading-none text-black transition-[opacity,transform] ease-out active:scale-[0.96]"
                  style={{
                    // Staggered reveal: each chip trails the one before it.
                    opacity: open ? 1 : 0,
                    transform: open ? 'translateY(0) scale(1)' : 'translateY(8px) scale(0.94)',
                    transitionDuration: '260ms',
                    transitionDelay: open ? `${CHIP_LEAD + i * CHIP_STAGGER}ms` : '0ms',
                  }}
                >
                  {emoji} {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss"
              className="absolute right-[2px] top-[5px] grid h-[20px] w-[20px] place-items-center text-[#192024]"
            >
              <CloseIcon className="h-[8.25px] w-[8.25px]" />
            </button>
          </div>

          {/* Shrunk face: just the sender and the message that was picked.
              pointer-events:none is load-bearing — this covers the whole card and
              would otherwise swallow every chip tap while invisible. */}
          <div
            className="absolute inset-0 transition-opacity ease-in-out"
            style={{
              opacity: shrunk ? 1 : 0,
              transitionDuration: '160ms',
              transitionDelay: shrunk ? '140ms' : '0ms',
              pointerEvents: 'none',
            }}
          >
            {selected && (
              <>
                <div className="absolute left-[14px] top-[14px] flex h-[36px] items-center whitespace-nowrap rounded-[24px] border border-[#dddddf] bg-white px-[12px] text-[15px] leading-none text-black">
                  {selected.emoji} {selected.label}
                </div>
                <img
                  src={lucinaAvatar}
                  alt=""
                  className="absolute left-0 top-0 h-[28px] w-[28px] rounded-full object-cover"
                />
              </>
            )}
          </div>
        </div>
      )}

      {/* Send confirmation — TikTok's shipped toast: a full-width bar above the nav
          that rises from the bottom, holds 3s, then drops away. It replaces an
          earlier pointer-bubble, which was the wrong component for this job. */}
      {phase === 'landed' && (
        <button
          type="button"
          onClick={onOpenThread}
          className="animate-toast absolute bottom-[91px] left-[8px] z-40 flex h-[52px] w-[398px] items-center gap-[12px] rounded-[16px] px-[16px] backdrop-blur-[10px] [background:rgba(72,74,72,0.9)] text-left outline-none">
          <CheckCircleIcon className="h-[22px] w-[22px] shrink-0" />
          <span className="flex-1 truncate text-[17px] font-semibold leading-none text-white">
            Sent to Lucina214
          </span>
          <ChevronRightIcon className="h-[16px] w-[16px] shrink-0 text-white" />
        </button>
      )}
    </>
  )
}
