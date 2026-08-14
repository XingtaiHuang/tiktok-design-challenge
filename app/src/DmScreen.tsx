import dmContext from './assets/dm-context.png'
import lucinaAvatar from './assets/lucina.png'
import videoFrame from './assets/fypvideomock.jpg'
import { EmojiBalloons } from './EmojiBalloons'
import type { Reply } from './replies'

/**
 * The DM thread with lucina214 — node 3314:8111, drawn at 417 × 902.
 *
 * This is the user's own thread, not the sender's phone: the reply sits on the
 * right, outgoing. It is where the thrown message actually came to rest, reached
 * by tapping the toast or the Lucina214 row in the Inbox.
 *
 * `dm-context.png` is the whole screenshot — status bar, messages, quick-reaction
 * row, input bar. The node then patches five things over it to recast the thread
 * as ours, which is all this component draws.
 */

/** Node is 417 wide; the frame is 414. Everything below is in node coordinates. */
const S = 414 / 417

const at = (x: number, y: number, w: number, h: number) => ({
  left: x * S,
  top: y * S,
  width: w * S,
  height: h * S,
})

/**
 * The reply bubble is burned into `dm-context.png` as "🤣LOL", which would pin the
 * whole screen to one reaction. Measured off the PNG so a live bubble can be laid
 * over it: x 629–807, y 1381–1488 at 2x → 89.5 × 54 at (314.5, 690.5) in node
 * space, right edge 404, gradient #7150FF → #8B4DFF.
 *
 * The overlay is a pill of the same height, right-aligned to the same edge and
 * never narrower. At its top row the original spans less than an equal-box pill
 * would, so a pill of equal height and ≥ width covers it completely — checked
 * against the pixels rather than assumed.
 */
const BUBBLE = { top: 689.5, right: 13, height: 56, minWidth: 96, padding: 18, font: 17 }

export function DmScreen({ onBack, reply }: { onBack: () => void; reply: Reply }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-white">
      <img src={dmContext} alt="" className="absolute inset-0 h-full w-full object-cover" />

      {/* The incoming video, recast as Isabel's clip. Node crops to the bottom. */}
      <div className="absolute bg-[#d9d9d9]" style={at(47, 110, 173, 101)}>
        <img src={videoFrame} alt="" className="h-full w-full object-cover object-bottom" />
      </div>

      {/* Same clip again as the thumbnail inside the quoted-post bubble. */}
      <div className="absolute overflow-hidden rounded-[4px] bg-[#d9d9d9]" style={at(348, 632, 35, 45)}>
        <img src={videoFrame} alt="" className="h-full w-full object-cover object-bottom" />
      </div>

      {/* White patch over the screenshot's own header, carrying our sender. */}
      <div
        className="absolute flex items-center gap-[8px] overflow-hidden bg-white p-[6px]"
        style={{ ...at(41, 56, 159, 47), height: undefined }}
      >
        <img
          src={lucinaAvatar}
          alt=""
          className="shrink-0 rounded-full object-cover"
          style={{ width: 35 * S, height: 35 * S }}
        />
        <p
          className="whitespace-nowrap font-semibold leading-none text-black"
          style={{ fontSize: 20 * S }}
        >
          lucina214
        </p>
      </div>

      {/* Sender's avatar beside the incoming message. */}
      <img
        src={lucinaAvatar}
        alt=""
        className="absolute rounded-full object-cover"
        style={at(13, 230, 26, 26)}
      />

      {/* Live reply bubble, covering the one burned into the screenshot. */}
      <div
        className="absolute flex items-center justify-center rounded-full text-white"
        style={{
          top: BUBBLE.top * S,
          right: BUBBLE.right * S,
          height: BUBBLE.height * S,
          minWidth: BUBBLE.minWidth * S,
          paddingInline: BUBBLE.padding * S,
          background: 'linear-gradient(120deg, #7150FF 0%, #8B4DFF 100%)',
        }}
      >
        <span className="whitespace-nowrap font-semibold" style={{ fontSize: BUBBLE.font * S }}>
          {reply.emoji} {reply.label}
        </span>
      </div>

      {/* Fires once on entry, then cleans itself up. */}
      <EmojiBalloons emoji={reply.emoji} />

      {/* The screenshot's back chevron, made live. */}
      <button
        type="button"
        onClick={onBack}
        aria-label="Back to inbox"
        className="absolute left-[4px] top-[58px] h-[40px] w-[40px] outline-none"
      />
    </div>
  )
}
