import { CreateButton, DiscoverIcon, HomeIcon, InboxIcon, ProfileIcon } from './icons'

/**
 * Bottom nav — node 3314:8250: top 813, 414 × 82.5, buttons at left 26 / gap 48.
 * Shared by the feed and the inbox, so the tab highlight is the only thing that
 * moves between screens.
 *
 * Spec §5 calls the nav decoration. Home and Inbox are now live because the send
 * throw targets the Inbox tab and the author asked for the screen behind it; the
 * remaining three stay inert.
 */

export type NavTab = 'home' | 'inbox'

const ITEMS = [
  { key: 'home' as const, label: 'Home', Icon: HomeIcon, live: true },
  { key: 'discover' as const, label: 'Discover', Icon: DiscoverIcon, live: false },
  null, // create button
  { key: 'inbox' as const, label: 'Inbox', Icon: InboxIcon, live: true },
  { key: 'profile' as const, label: 'Profile', Icon: ProfileIcon, live: false },
]

export function BottomNav({
  active,
  onNavigate,
}: {
  active: NavTab
  onNavigate: (tab: NavTab) => void
}) {
  return (
    <div className="absolute left-0 top-[813px] z-30 h-[82.5px] w-[414px] border-t-[0.5px] border-nav-hairline bg-black">
      <div className="absolute left-[26px] top-[2px] flex items-center gap-[48px]">
        {ITEMS.map((item) =>
          item === null ? (
            <CreateButton key="create" />
          ) : (
            <button
              key={item.label}
              type="button"
              disabled={!item.live}
              onClick={() => item.live && onNavigate(item.key as NavTab)}
              className="relative h-[41.5px] w-[32px] outline-none"
            >
              <item.Icon
                className={`h-[32px] w-[32px] ${item.key === active ? 'text-white' : 'text-nav-idle'}`}
              />
              <span
                className={`absolute left-1/2 top-[31px] -translate-x-1/2 whitespace-nowrap text-[10.349px] font-semibold leading-none ${
                  item.key === active ? 'text-white' : 'text-nav-idle'
                }`}
              >
                {item.label}
              </span>
            </button>
          ),
        )}
      </div>
      <div className="absolute bottom-[8px] left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-white" />
    </div>
  )
}
