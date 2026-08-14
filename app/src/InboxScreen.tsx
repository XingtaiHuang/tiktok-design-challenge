import inboxTop from './assets/inbox-context-1.png'
import inboxBottom from './assets/inbox-context-2.png'
import lucinaAvatar from './assets/lucina.png'
import { BottomNav, type NavTab } from './BottomNav'
import { CameraIcon } from './icons'

/**
 * Inbox — node 3319:10248 ("Direct messages"), drawn at 417 × 904 and scaled to
 * our 414 × 896 frame.
 *
 * Everything except the Lucina214 row is a flattened placeholder, per the author:
 * `inbox-context-1.png` is the node's 417 × 423 rectangle (status bar, header,
 * stories, New followers, Activity) and `inbox-context-2.png` its 417 × 314 one
 * (System notifications through Ronanuoran). At 414 wide their natural aspects
 * give 419.9 and 311.7 — exactly the node's heights scaled by 414/417 — so they
 * stack flush against the row with no fudging.
 *
 * This is the receipt for the throw: the reply the user just sent shows up here
 * as "Sent just now".
 */

export function InboxScreen({
  onNavigate,
  onOpenThread,
}: {
  onNavigate: (tab: NavTab) => void
  onOpenThread: () => void
}) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-white">
      <img src={inboxTop} alt="" className="block w-full" />

      {/* The live row — node 3319:10257. Everything above and below is a placeholder. */}
      <button
        type="button"
        onClick={onOpenThread}
        className="relative block h-[73px] w-full text-left outline-none"
      >
        <img
          src={lucinaAvatar}
          alt=""
          className="absolute left-[14.5px] top-[6px] h-[59px] w-[59px] rounded-full object-cover"
        />
        <p className="absolute left-[87px] top-[17px] whitespace-nowrap text-[16.13px] leading-none text-tt-black">
          Lucina214
        </p>
        <p className="absolute left-[87px] top-[38.98px] whitespace-nowrap text-[13.741px] leading-none text-[#8a8b8f]">
          Sent just now
        </p>
        {/* The node's 63 × 64 "IMG_4416" box at the right edge is a placeholder
            cropped so far into a screenshot that it lands on a camera glyph —
            matching the Iskrataaaaa and Ronanuoran rows below. Drawn as an icon. */}
        <div className="absolute right-0 top-1/2 grid h-[64px] w-[63px] -translate-y-1/2 place-items-center">
          <CameraIcon className="h-[20px] w-[24px] text-[#8a8b8f]" />
        </div>
      </button>

      <img src={inboxBottom} alt="" className="block w-full" />

      <BottomNav active="inbox" onNavigate={onNavigate} />
    </div>
  )
}
