import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FypPlayer } from './FypPlayer'
import { InboxScreen } from './InboxScreen'
import { DmScreen } from './DmScreen'
import type { NavTab } from './BottomNav'
import type { ReplyPhase } from './QuickReply'
import { QUICK_REPLIES } from './replies'

/**
 * Spec §4. One useState scene machine, no state library.
 *
 * Panel copy is Chinese: this is presentation scaffolding, and the deck is Chinese.
 * Product terms the audience will hear spoken in English stay English — `chip`,
 * `repost`, `Inbox`, `Sent you`, the chip labels — matching the language rule in
 * `tiktok-presentation-outline.md`. Nothing inside the phone frame is translated.
 */
type Scene = 'S0' | 'S1' | 'S2' | 'S3' | 'S5' | 'S6' | 'S7' | 'S8'

type SceneDef = {
  id: Scene
  name: string
  note: string
  attributed: boolean
  /** Does the scene start with the video already liked? */
  liked: boolean
  phase: ReplyPhase
  /** Index of the chip already tapped, if any. */
  sentIndex: number | null
  /** Which screen the frame shows. */
  screen: 'feed' | 'inbox' | 'dm'
  /** Overrides the default 场景N label. */
  label?: string
}

const SCENES: SceneDef[] = [
  { id: 'S0', name: '无归属', note: '没有 chip。点赞弹出 repost 气泡', attributed: false, liked: false, phase: 'collapsed', sentIndex: null, screen: 'feed', label: 'Production（对照组）' },
  { id: 'S1', name: '带归属，静止', note: '点赞→计时展开;点 chip→常驻展开', attributed: true, liked: false, phase: 'collapsed', sentIndex: null, screen: 'feed' },
  { id: 'S2', name: '已点赞', note: '卡片展开，倒计时进行中', attributed: true, liked: true, phase: 'open', sentIndex: null, screen: 'feed' },
  { id: 'S3', name: '已发送', note: '抛进 Inbox，浮层提示', attributed: true, liked: true, phase: 'landed', sentIndex: 0, screen: 'feed' },
  { id: 'S5', name: '被忽略', note: '卡片收起，点赞保留', attributed: true, liked: true, phase: 'collapsed', sentIndex: null, screen: 'feed' },
  { id: 'S6', name: '已过期', note: '卡片收起，点赞保留', attributed: true, liked: true, phase: 'collapsed', sentIndex: null, screen: 'feed' },
  { id: 'S7', name: '收件箱', note: '回复落地的地方 —— Sent just now', attributed: true, liked: true, phase: 'collapsed', sentIndex: null, screen: 'inbox' },
  { id: 'S8', name: '私信会话', note: '回复静静躺在会话里', attributed: true, liked: true, phase: 'collapsed', sentIndex: null, screen: 'dm' },
]

/** Send sequence, in ms: shrink to the module, throw it, run the toast cycle. */
const SHRINK_MS = 340
const THROW_MS = 680
/** Must match `toast-cycle` in index.css: ~280ms up, 3s hold, ~280ms down. */
const TOAST_MS = 3550

/**
 * Scene ids stay `S0…S8` in code so they keep mapping to spec §3.6; only the
 * label shown to the audience is Chinese. Note there is no 场景4 — S4 was removed.
 *
 * S0 carries its own label: it is not a scene of the proposal, it is the shipped
 * behaviour the proposal is measured against.
 */
const sceneLabel = (s: SceneDef) => s.label ?? `场景${s.id.slice(1)}`

const DEMO_PATH = [
  '从场景1开始。注意文案上方那个 "Sent you" chip。',
  '双击视频。',
  'chip 展开成回复卡片。看着倒计时走完，什么都别做。它自己过期，什么都没发出去。',
  '再双击一次。点 "💀 I’m ded"。',
  '卡片收缩成那一条消息，被抛进 Inbox。浮层告诉你发给了谁。',
  '点那个浮层，或者先点 Inbox 再点 Lucina214 那一行：进入会话，回复已经躺在那里。',
  '切到 Production（对照组），一条没有归属的视频。点赞：弹出来的是 repost 气泡。同一个触发，不同的邀请，两者永不同时出现。',
]

const TITLE = 'TikTok Design Challenge: FYP quick reaction to share reels'

const FRAME_W = 414
const FRAME_H = 896
/** Header height + the content row's vertical padding. */
const CHROME_H = 53 + 48

/** Scale the logical 414×896 frame to whatever the viewport can give it. */
function useFrameScale() {
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    function measure() {
      const narrow = window.innerWidth < 480
      const availW = narrow ? window.innerWidth : window.innerWidth - 300
      const availH = window.innerHeight - (narrow ? 0 : CHROME_H)
      setScale(Math.min(narrow ? availW / FRAME_W : 1, availH / FRAME_H))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])
  return scale
}

function ScenePanel({
  scene,
  onPick,
  className,
}: {
  scene: Scene
  onPick: (s: Scene) => void
  className?: string
}) {
  return (
    <div className={`font-mono text-[11px] text-neutral-300 ${className ?? ''}`}>
      <p className="mb-[10px] text-[10px] tracking-[0.14em] text-neutral-500">
        C1 · FYP 快捷回复
      </p>

      <div className="flex flex-col gap-[2px]">
        {SCENES.map((s) => {
          const active = s.id === scene
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onPick(s.id)}
              className={`relative rounded-[4px] border py-[6px] pl-[8px] pr-[18px] text-left transition-colors ${
                active
                  ? 'border-neutral-500 bg-neutral-800 text-white'
                  : 'border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:border-neutral-700'
              }`}
            >
              <span className="text-neutral-500">{sceneLabel(s)}</span>{' '}
              <span className={active ? 'text-white' : ''}>{s.name}</span>
              <span className="mt-[2px] block text-[10px] leading-[15px] text-neutral-600">
                {s.note}
              </span>
              {/* You-are-here marker, in TikTok's brand red (Razzmatazz #FE2C55). */}
              {active && (
                <span className="absolute right-[8px] top-1/2 h-[6px] w-[6px] -translate-y-1/2 rounded-full bg-razzmatazz" />
              )}
            </button>
          )
        })}
      </div>

      <p className="mb-[6px] mt-[16px] text-[10px] tracking-[0.14em] text-neutral-500">
        演示路径
      </p>
      <ol className="flex flex-col gap-[5px] text-[10px] leading-[16px] text-neutral-500">
        {DEMO_PATH.map((step, i) => (
          <li key={i} className="flex gap-[6px]">
            <span className="shrink-0 text-neutral-600">{i + 1}.</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function App() {
  const [scene, setScene] = useState<Scene>('S1')
  const [liked, setLiked] = useState(false)
  const [phase, setPhase] = useState<ReplyPhase>('collapsed')
  const [sentIndex, setSentIndex] = useState<number | null>(null)
  /**
   * Which reply the DM thread should show. Deliberately NOT reset by the scene
   * effect below — navigating feed → toast → thread would otherwise throw away
   * the choice the user just made and the thread would contradict the toast.
   */
  const [lastSent, setLastSent] = useState(0)
  /** Control case: the repost offer on an unattributed video (spec §3.3). */
  const [repostVisible, setRepostVisible] = useState(false)
  /** The card only expires when a like opened it — see QuickReply's `countdown`. */
  const [replyCountdown, setReplyCountdown] = useState(true)
  const [panelOpen, setPanelOpen] = useState(false)
  const scale = useFrameScale()
  const timers = useRef<number[]>([])

  const def = SCENES.find((s) => s.id === scene)!

  function clearTimers() {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  function after(ms: number, fn: () => void) {
    timers.current.push(setTimeout(fn, ms))
  }

  // Entering a scene resets the interaction state it declares.
  useEffect(() => {
    clearTimers()
    setLiked(def.liked)
    setPhase(def.phase)
    setSentIndex(def.sentIndex)
    setRepostVisible(false)
    setReplyCountdown(def.phase === 'open')
  }, [def])

  useEffect(() => clearTimers, [])

  function pick(next: Scene) {
    setScene(next)
    setPanelOpen(false)
  }

  /**
   * The like is the only trigger (spec §3.2), and it sends nothing on its own.
   * Card follows 400ms later (§3.5); unliking retracts the offer immediately (§3.8).
   */
  function handleLike() {
    clearTimers()
    const nowLiked = !liked
    setLiked(nowLiked)

    // Unattributed: the repost offer fires instead of the card, and never both.
    if (!def.attributed) {
      setRepostVisible(nowLiked)
      if (nowLiked) after(3000, () => setRepostVisible(false))
      return
    }

    if (nowLiked) {
      setReplyCountdown(true)
      after(400, () => setPhase('open'))
    } else {
      setPhase('collapsed')
      setSentIndex(null)
    }
  }

  /** The Inbox tab is where the throw lands, so it navigates; Home comes back. */
  function handleNavigate(tab: NavTab) {
    pick(tab === 'inbox' ? 'S7' : 'S1')
  }

  /** Shrink to the module, throw it at the Inbox tab, hold the tooltip, reset. */
  function handleSend(index: number) {
    clearTimers()
    setSentIndex(index)
    setLastSent(index)
    setPhase('shrinking')
    after(SHRINK_MS, () => setPhase('throwing'))
    after(SHRINK_MS + THROW_MS, () => setPhase('landed'))
    after(SHRINK_MS + THROW_MS + TOAST_MS, () => {
      setPhase('collapsed')
      setSentIndex(null)
    })
  }

  return (
    <div className="flex min-h-full w-full flex-col overflow-hidden">
      {/* Hidden under 480px, where the frame is meant to fill the viewport (§1.2). */}
      <header className="flex shrink-0 items-baseline gap-[8px] border-b border-neutral-800 px-[24px] py-[16px] max-[480px]:hidden">
        <h1 className="text-[13px] font-semibold tracking-[0.01em] text-neutral-200">{TITLE}</h1>
        <span className="font-mono text-[10px] tracking-[0.14em] text-neutral-600">C1</span>
      </header>

      {/* items-start: the panel is shorter than the frame, so centring it left the
          scene list floating halfway down. Both now start at the same top edge. */}
      <div className="flex flex-1 items-start justify-center gap-[28px] overflow-hidden p-[24px] max-[480px]:gap-0 max-[480px]:p-0">
        <ScenePanel
          scene={scene}
          onPick={pick}
          className="w-[248px] shrink-0 max-[480px]:hidden"
        />

        <div
          className="relative shrink-0"
          style={{ width: FRAME_W * scale, height: FRAME_H * scale }}
        >
          <div
            className="absolute left-0 top-0 origin-top-left overflow-hidden rounded-[44px] bg-black max-[480px]:rounded-none"
            style={{ width: FRAME_W, height: FRAME_H, transform: `scale(${scale})` }}
          >
            {def.screen === 'dm' ? (
              <DmScreen onBack={() => pick('S7')} reply={QUICK_REPLIES[lastSent]} />
            ) : def.screen === 'inbox' ? (
              <InboxScreen onNavigate={handleNavigate} onOpenThread={() => pick('S8')} />
            ) : (
              <FypPlayer
                attributed={def.attributed}
                liked={liked}
                onLike={handleLike}
                phase={phase}
                sentIndex={sentIndex}
                onExpandReply={() => {
                  setReplyCountdown(false)
                  setPhase('open')
                }}
                onDismissReply={() => setPhase('collapsed')}
                onExpireReply={() => setPhase('collapsed')}
                onSendReply={handleSend}
                onNavigate={handleNavigate}
                onOpenThread={() => pick('S8')}
                repostVisible={repostVisible}
                replyCountdown={replyCountdown}
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile: the panel collapses to a DEMO pill, outside the safe area. */}
      <button
        type="button"
        onClick={() => setPanelOpen((v) => !v)}
        className="fixed right-[10px] top-[10px] z-50 hidden rounded-full bg-white/15 px-[12px] py-[6px] text-[11px] tracking-[0.14em] text-white backdrop-blur max-[480px]:block"
      >
        演示
      </button>
      {panelOpen && (
        <div className="fixed inset-0 z-40 hidden overflow-y-auto bg-neutral-950/95 p-[20px] pt-[52px] max-[480px]:block">
          <ScenePanel scene={scene} onPick={pick} />
        </div>
      )}
    </div>
  )
}
