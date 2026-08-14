import { useRef } from 'react'
// Imported, not served from public/: Vite inlines it as a data: URI, so the frame
// costs zero network requests (spec §1.1). A file in public/ would be fetched.
import videoFrame from './assets/fypvideomock.jpg'
import isabelAvatar from './assets/isabel.jpg'
import { QuickReply, type ReplyPhase } from './QuickReply'
import { BottomNav, type NavTab } from './BottomNav'
import {
  BookmarkIcon,
  ChevronRightIcon,
  CommentIcon,
  HeartIcon,
  LiveIcon,
  MusicNoteIcon,
  RepeatIcon,
  SearchIcon,
  ShareIcon,
} from './icons'

/**
 * The FYP player, from Figma node 3314:8250. Geometry in design.md.
 *
 * The node's video layer is a flattened photo, unusable here (network + not ours),
 * so it is rebuilt as a CSS gradient with a burned-in caption, per spec §1.1/§2.
 * Everything the node exposes as real layers — right rail, attribution row, bottom
 * nav — is built to its absolute coordinates.
 */

type Props = {
  /** Does this video carry an attribution chip? C1's pre-trigger (spec §3.2). */
  attributed: boolean
  liked: boolean
  onLike: () => void
  phase: ReplyPhase
  sentIndex: number | null
  onDismissReply: () => void
  onExpireReply: () => void
  onSendReply: (index: number, moduleWidth: number) => void
  onExpandReply: () => void
  onNavigate: (tab: NavTab) => void
  onOpenThread: () => void
  /** Control case: liking an unattributed video offers a repost instead (spec §3.3). */
  repostVisible: boolean
  replyCountdown: boolean
}

const RAIL_COUNT = 'text-[13.125px] font-semibold leading-[1.46] text-rail-count'

function Avatar({
  src,
  size,
  className,
}: {
  src: string
  size: number
  className?: string
}) {
  return (
    <img
      src={src}
      alt=""
      className={`shrink-0 rounded-full object-cover ${className ?? ''}`}
      style={{ width: size, height: size }}
    />
  )
}

function TopNav() {
  return (
    <div className="absolute inset-x-0 top-[48px] z-20 flex h-[36px] items-center px-[14px] text-white">
      {/* Shadow matches the export's own filter: dy 1, blur 2.15, black 49%. */}
      <LiveIcon className="h-[28px] w-[27px] drop-shadow-[0_1px_2.15px_rgba(0,0,0,0.49)]" />
      <div className="flex flex-1 items-center justify-center gap-[26px]">
        <span className="relative text-[17px] font-semibold text-white/60">
          Following
          <span className="absolute -right-[6px] top-[1px] h-[6px] w-[6px] rounded-full bg-razzmatazz" />
        </span>
        <span className="text-[17px] font-semibold text-white/60">Shop</span>
        <div className="relative">
          <span className="text-[17px] font-semibold text-white">For you</span>
          <span className="absolute -bottom-[7px] left-1/2 h-[2.5px] w-[28px] -translate-x-1/2 rounded-full bg-white" />
        </div>
      </div>
      <SearchIcon className="h-[25px] w-[25px] drop-shadow" />
    </div>
  )
}

/** Right rail — node: left 360, top 328, w 47, column gap 31. */
function RightRail({ liked, onLike }: { liked: boolean; onLike: () => void }) {
  return (
    <div className="absolute left-[360px] top-[328px] z-20 flex w-[47px] flex-col items-center gap-[31px]">
      <div className="relative h-[47px] w-[47px]">
        <Avatar src={isabelAvatar} size={47} className="ring-[1.5px] ring-white" />
        <div className="absolute left-[13px] top-[38px] grid h-[22px] w-[22px] place-items-center rounded-full bg-razzmatazz">
          <svg className="h-[12px] w-[12px]" viewBox="0 0 24 24" aria-hidden>
            <path d="M12 4.5v15M4.5 12h15" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      <div className="flex w-[35px] flex-col items-center gap-[20px]">
        <button
          type="button"
          onClick={onLike}
          className="relative flex h-[56.25px] w-[35px] flex-col items-center outline-none"
          aria-pressed={liked}
          aria-label="Like"
        >
          <HeartIcon
            key={String(liked)}
            className={`h-[35px] w-[35px] drop-shadow ${liked ? 'animate-like-pop text-razzmatazz' : 'text-white'}`}
          />
          <span className={`absolute top-[37px] ${RAIL_COUNT}`}>{liked ? 257 : 256}</span>
        </button>

        <div className="relative flex h-[56.25px] w-[35px] flex-col items-center">
          <CommentIcon className="mt-[0.25px] h-[34px] w-[34px] text-white drop-shadow" />
          <span className={`absolute top-[36.75px] ${RAIL_COUNT}`}>25</span>
        </div>

        <div className="relative flex h-[56.25px] w-[35px] flex-col items-center">
          <BookmarkIcon className="mt-[3.21px] h-[32.14px] w-[25px] text-white drop-shadow" />
          <span className={`absolute top-[36.75px] ${RAIL_COUNT}`}>12</span>
        </div>

        <div className="relative flex h-[56.25px] w-[35px] flex-col items-center">
          <ShareIcon className="mt-[1.5px] h-[33px] w-[33px] text-white drop-shadow" />
          <span className={`absolute top-[36.5px] ${RAIL_COUNT}`}>12</span>
        </div>
      </div>
    </div>
  )
}

export function FypPlayer({
  attributed,
  liked,
  onLike,
  phase,
  sentIndex,
  onDismissReply,
  onExpireReply,
  onSendReply,
  onExpandReply,
  onNavigate,
  onOpenThread,
  repostVisible,
  replyCountdown,
}: Props) {
  const lastTap = useRef(0)

  // Double-tap on the video is a like (spec §3.2). Works for mouse and touch.
  function handleTap() {
    const now = Date.now()
    if (now - lastTap.current < 300) {
      lastTap.current = 0
      onLike()
    } else {
      lastTap.current = now
    }
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {/* Video: the mock frame, drifting slowly so it reads as playing (spec §2).
          The frame already carries its own burned-in "POV:" caption. */}
      <img
        src={videoFrame}
        alt=""
        className="animate-kenburns absolute inset-0 h-full w-full origin-center object-cover"
      />
      {/* Scrim for chrome legibility, top and bottom. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(0,0,0,.45) 0%, rgba(0,0,0,0) 16%, rgba(0,0,0,0) 52%, rgba(0,0,0,.68) 100%)',
        }}
      />

      {/* Tap surface sits above the video, below the chrome. */}
      <button
        type="button"
        onClick={handleTap}
        className="absolute inset-0 z-10 cursor-default outline-none"
        aria-label="Video. Double-tap to like."
      />

      <TopNav />

      <RightRail liked={liked} onLike={onLike} />

      {attributed && (
        <QuickReply
          phase={phase}
          sentIndex={sentIndex}
          onExpand={onExpandReply}
          onDismiss={onDismissReply}
          onExpire={onExpireReply}
          onSend={onSendReply}
          onOpenThread={onOpenThread}
          countdown={replyCountdown}
        />
      )}

      {/* Control case (spec §3.3): an unattributed video offers a repost, never the
          reply card. Sits where the attribution chip would be — directly above the
          creator's handle — and borrows the repost chip's treatment from S1. */}
      {!attributed && repostVisible && (
        <div className="animate-repost-in absolute bottom-[232px] left-[11px] z-30 flex h-[24px] items-center gap-[5px] rounded-[4px] bg-surface-04 px-[6px]">
          <span className="text-[15px] font-medium leading-none text-white">Repost</span>
          <RepeatIcon className="h-[16px] w-[16px] shrink-0 text-white" />
        </div>
      )}

      {/* Caption block */}
      <div className="absolute left-[11px] top-[672px] z-20 w-[330px] text-white">
        <p className="text-[15px] font-semibold leading-[20px] drop-shadow">@isabelcanto</p>
        <p className="mt-[4px] text-[15px] leading-[20px] drop-shadow">
          Dont know how to finish this tiktok
        </p>
        <p className="mt-[2px] text-[15px] leading-[20px] drop-shadow">
          #hashtag #second #third #fourth #fift
        </p>
        <div className="mt-[6px] flex items-center gap-[6px] text-[13px] leading-[16px] drop-shadow">
          <MusicNoteIcon className="h-[14px] w-[14px] shrink-0" />
          <span className="truncate">memone · original sound - someone</span>
        </div>
      </div>

      {/* Spinning disc */}
      <div className="absolute left-[358px] top-[712px] z-20 grid h-[46px] w-[46px] place-items-center rounded-full bg-gradient-to-br from-[#3a2c3f] to-[#0d0b10]">
        <div className="animate-disc grid h-[46px] w-[46px] place-items-center">
          <div className="grid h-[22px] w-[22px] place-items-center rounded-full bg-[#171320]">
            <MusicNoteIcon className="h-[13px] w-[13px] text-white" />
          </div>
        </div>
      </div>

      {/* Suggested search — full-bleed, bottom edge flush to the nav at y=813.
          Rendered but inert (spec §2). */}
      <div className="absolute left-0 top-[777px] z-20 flex h-[36px] w-[414px] items-center gap-[8px] bg-white/12 px-[11px] text-[13px] font-normal text-white">
        <SearchIcon className="h-[15px] w-[15px] shrink-0" />
        <span className="flex-1 truncate">Search · who is cupcakke</span>
        <ChevronRightIcon className="h-[13px] w-[13px] shrink-0 text-white/50" />
      </div>

      <BottomNav active="home" onNavigate={onNavigate} />
    </div>
  )
}
