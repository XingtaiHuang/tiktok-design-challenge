import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FypPlayer } from './FypPlayer'
import { InboxScreen } from './InboxScreen'
import { DmScreen } from './DmScreen'
import type { NavTab } from './BottomNav'
import type { ReplyPhase } from './QuickReply'
import { QUICK_REPLIES } from './replies'

/** Spec §4. One useState scene machine, no state library. */
type Scene = 'S0' | 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6' | 'S7' | 'S8'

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
  /** False until the Figma node covering this state arrives. */
  built: boolean
}

const SCENES: SceneDef[] = [
  { id: 'S0', name: 'Unattributed', note: 'No chip. Liking fires the repost bubble', attributed: false, liked: false, phase: 'collapsed', sentIndex: null, screen: 'feed', built: true },
  { id: 'S1', name: 'Attributed, idle', note: 'Chip collapsed. Like to expand it', attributed: true, liked: false, phase: 'collapsed', sentIndex: null, screen: 'feed', built: true },
  { id: 'S2', name: 'Liked', note: 'Card expanded, countdown running', attributed: true, liked: true, phase: 'open', sentIndex: null, screen: 'feed', built: true },
  { id: 'S3', name: 'Sent', note: 'Thrown to Inbox, toast up', attributed: true, liked: true, phase: 'landed', sentIndex: 0, screen: 'feed', built: true },
  { id: 'S4', name: "Sender's phone", note: 'Light DM thread, reply landed', attributed: true, liked: true, phase: 'collapsed', sentIndex: null, screen: 'feed', built: false },
  { id: 'S5', name: 'Dismissed', note: 'Card collapsed, like stays', attributed: true, liked: true, phase: 'collapsed', sentIndex: null, screen: 'feed', built: true },
  { id: 'S6', name: 'Expired', note: 'Card collapsed, like stays', attributed: true, liked: true, phase: 'collapsed', sentIndex: null, screen: 'feed', built: true },
  { id: 'S7', name: 'Inbox', note: 'Where the reply landed — "Sent just now"', attributed: true, liked: true, phase: 'collapsed', sentIndex: null, screen: 'inbox', built: true },
  { id: 'S8', name: 'DM thread', note: 'The reply at rest, in the thread', attributed: true, liked: true, phase: 'collapsed', sentIndex: null, screen: 'dm', built: true },
]

/** Send sequence, in ms: shrink to the module, throw it, run the toast cycle. */
const SHRINK_MS = 340
const THROW_MS = 680
/** Must match `toast-cycle` in index.css: ~280ms up, 3s hold, ~280ms down. */
const TOAST_MS = 3550

const DEMO_PATH = [
  'Land on S1. Notice the "Sent you" chip above the caption.',
  'Double-tap the video.',
  'The chip expands into the reply card. Watch the bar deplete and do nothing. It expires. Nothing was sent.',
  'Double-tap again. Tap "💀 I’m ded".',
  'The card shrinks to just that message and is thrown into Inbox. "Sent to" says where it went.',
  'Tap the toast, or the Inbox tab then the Lucina214 row: the thread, with the reply at rest.',
  'Switch to S0, a video with no attribution. Like it: the repost bubble appears instead. Same trigger, different offer, never both.',
]

const FRAME_W = 414
const FRAME_H = 896

/** Scale the logical 414×896 frame to whatever the viewport can give it. */
function useFrameScale() {
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    function measure() {
      const narrow = window.innerWidth < 480
      const availW = narrow ? window.innerWidth : window.innerWidth - 300
      const availH = window.innerHeight - (narrow ? 0 : 48)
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
      <p className="mb-[10px] text-[10px] uppercase tracking-[0.14em] text-neutral-500">
        C1 · FYP Quick Reply
      </p>

      <div className="flex flex-col gap-[2px]">
        {SCENES.map((s) => {
          const active = s.id === scene
          return (
            <button
              key={s.id}
              type="button"
              disabled={!s.built}
              onClick={() => onPick(s.id)}
              className={`rounded-[4px] border px-[8px] py-[6px] text-left transition-colors ${
                active
                  ? 'border-neutral-500 bg-neutral-800 text-white'
                  : 'border-neutral-800 bg-neutral-900/60 text-neutral-400 hover:border-neutral-700'
              } ${s.built ? '' : 'cursor-not-allowed opacity-40'}`}
            >
              <span className="text-neutral-500">{s.id}</span>{' '}
              <span className={active ? 'text-white' : ''}>{s.name}</span>
              <span className="mt-[2px] block text-[10px] leading-[13px] text-neutral-600">
                {s.built ? s.note : 'awaiting Figma node'}
              </span>
            </button>
          )
        })}
      </div>

      <p className="mb-[6px] mt-[16px] text-[10px] uppercase tracking-[0.14em] text-neutral-500">
        Demo path
      </p>
      <ol className="flex flex-col gap-[5px] text-[10px] leading-[14px] text-neutral-500">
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
    if (!def.attributed) return

    if (nowLiked) {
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
    <div className="flex min-h-full w-full items-center justify-center gap-[28px] overflow-hidden p-[24px] max-[480px]:gap-0 max-[480px]:p-0">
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
              onExpandReply={() => setPhase('open')}
              onDismissReply={() => setPhase('collapsed')}
              onExpireReply={() => setPhase('collapsed')}
              onSendReply={handleSend}
              onNavigate={handleNavigate}
              onOpenThread={() => pick('S8')}
            />
          )}
        </div>
      </div>

      {/* Mobile: the panel collapses to a DEMO pill, outside the safe area. */}
      <button
        type="button"
        onClick={() => setPanelOpen((v) => !v)}
        className="fixed right-[10px] top-[10px] z-50 hidden rounded-full bg-white/15 px-[12px] py-[6px] font-mono text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur max-[480px]:block"
      >
        Demo
      </button>
      {panelOpen && (
        <div className="fixed inset-0 z-40 hidden overflow-y-auto bg-neutral-950/95 p-[20px] pt-[52px] max-[480px]:block">
          <ScenePanel scene={scene} onPick={pick} />
        </div>
      )}
    </div>
  )
}
