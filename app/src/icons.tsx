// All glyphs are hand-drawn inline SVG.
//
// The Figma design-to-code skill normally requires using Figma's exported assets,
// but two things override that here: spec §1.1 mandates inline SVG ("Icons → inline
// SVG paths, drawn in this file") because any remote asset is a network request, and
// localhost:3845 returned 500 for every asset in this node anyway. Glyphs are matched
// to the node's screenshot by eye.

type IconProps = { className?: string }

/**
 * LIVE, Figma export. The export carries an SVG drop-shadow filter; that is
 * reproduced as a CSS `drop-shadow` at the call site instead, so no filter `id`
 * ships — duplicated ids collide across inlined SVGs.
 */
export function LiveIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 33" fill="none" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.5069 3.5929C12.1164 3.20237 11.4832 3.20237 11.0927 3.5929C10.7022 3.98342 10.7022 4.61659 11.0927 5.00711L13.3856 7.3H7.7998C5.86681 7.3 4.2998 8.86701 4.2998 10.8C4.2998 11.3523 4.74752 11.8 5.2998 11.8C5.85209 11.8 6.2998 11.3523 6.2998 10.8C6.2998 9.97158 6.97138 9.3 7.7998 9.3H15.7998H23.7998C24.6282 9.3 25.2998 9.97158 25.2998 10.8C25.2998 11.3523 25.7475 11.8 26.2998 11.8C26.8521 11.8 27.2998 11.3523 27.2998 10.8C27.2998 8.86701 25.7328 7.3 23.7998 7.3H18.214L20.5069 5.00711C20.8974 4.61659 20.8974 3.98342 20.5069 3.5929C20.1164 3.20237 19.4832 3.20237 19.0927 3.5929L15.7998 6.88579L12.5069 3.5929ZM6.2998 23.3C6.2998 22.7477 5.85209 22.3 5.2998 22.3C4.74752 22.3 4.2998 22.7477 4.2998 23.3C4.2998 25.5091 6.09067 27.3 8.2998 27.3H23.2998C25.5089 27.3 27.2998 25.5091 27.2998 23.3C27.2998 22.7477 26.8521 22.3 26.2998 22.3C25.7475 22.3 25.2998 22.7477 25.2998 23.3C25.2998 24.4046 24.4044 25.3 23.2998 25.3H8.2998C7.19524 25.3 6.2998 24.4046 6.2998 23.3ZM15.7229 13.9154C15.5105 13.4056 14.925 13.1645 14.4152 13.3769C13.9054 13.5893 13.6643 14.1748 13.8767 14.6846L16.3767 20.6846C16.532 21.0573 16.8961 21.3 17.2998 21.3C17.7035 21.3 18.0676 21.0573 18.2229 20.6846L20.7229 14.6846C20.9353 14.1748 20.6942 13.5893 20.1844 13.3769C19.6746 13.1645 19.0891 13.4056 18.8767 13.9154L17.2998 17.7L15.7229 13.9154ZM6.2998 14.3C6.2998 13.7477 5.85209 13.3 5.2998 13.3C4.74752 13.3 4.2998 13.7477 4.2998 14.3V20.3C4.2998 20.8523 4.74752 21.3 5.2998 21.3H8.2998C8.85209 21.3 9.2998 20.8523 9.2998 20.3C9.2998 19.7477 8.85209 19.3 8.2998 19.3H6.2998V14.3ZM12.2998 14.3C12.2998 13.7477 11.8521 13.3 11.2998 13.3C10.7475 13.3 10.2998 13.7477 10.2998 14.3V20.3C10.2998 20.8523 10.7475 21.3 11.2998 21.3C11.8521 21.3 12.2998 20.8523 12.2998 20.3V14.3ZM23.2998 13.3C22.7475 13.3 22.2998 13.7477 22.2998 14.3V17.3V20.3C22.2998 20.8523 22.7475 21.3 23.2998 21.3H26.2998C26.8521 21.3 27.2998 20.8523 27.2998 20.3C27.2998 19.7477 26.8521 19.3 26.2998 19.3H24.2998V18.3H26.2998C26.8521 18.3 27.2998 17.8523 27.2998 17.3C27.2998 16.7477 26.8521 16.3 26.2998 16.3H24.2998V15.3H26.2998C26.8521 15.3 27.2998 14.8523 27.2998 14.3C27.2998 13.7477 26.8521 13.3 26.2998 13.3H23.2998Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="10.5" cy="10.5" r="6.9" stroke="currentColor" strokeWidth="2" />
      <path d="m15.6 15.6 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function HeartIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="currentColor" aria-hidden>
      <path d="M24 42.3c-.6 0-1.1-.2-1.6-.6C8.2 31.2 2 23.6 2 15.9 2 8.8 7.7 3 14.7 3c3.9 0 7.3 1.8 9.3 4.7C26 4.8 29.4 3 33.3 3 40.3 3 46 8.8 46 15.9c0 7.7-6.2 15.3-20.4 25.8-.5.4-1 .6-1.6.6Z" />
    </svg>
  )
}

export function CommentIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="currentColor" aria-hidden>
      <path d="M24 4C12.4 4 3 12.1 3 22.1c0 5.7 3 10.7 7.8 14L8.4 43a1 1 0 0 0 1.4 1.2l8.6-4.2c1.8.4 3.7.6 5.6.6 11.6 0 21-8.1 21-18.1S35.6 4 24 4Z" />
      <circle cx="15.5" cy="21.5" r="2.6" fill="#000" fillOpacity=".35" />
      <circle cx="24" cy="21.5" r="2.6" fill="#000" fillOpacity=".35" />
      <circle cx="32.5" cy="21.5" r="2.6" fill="#000" fillOpacity=".35" />
    </svg>
  )
}

export function BookmarkIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 41" fill="currentColor" aria-hidden>
      <path d="M4.6 1h22.8A3.6 3.6 0 0 1 31 4.6v33.6a1.9 1.9 0 0 1-2.9 1.6L16 32.2 3.9 39.8A1.9 1.9 0 0 1 1 38.2V4.6A3.6 3.6 0 0 1 4.6 1Z" />
    </svg>
  )
}

export function ShareIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="currentColor" aria-hidden>
      <path d="M28.4 6.6a1.6 1.6 0 0 1 2.7-1.2l14.4 13.4a1.6 1.6 0 0 1 0 2.4L31.1 34.6a1.6 1.6 0 0 1-2.7-1.2v-6.7c-11 .3-18.3 3.5-23.2 10.6a1.6 1.6 0 0 1-2.9-1C3.6 22.7 13.6 14.4 28.4 13.4V6.6Z" />
    </svg>
  )
}

export function MusicNoteIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20 3.2a1 1 0 0 0-1.2-1L9.4 4.4a1 1 0 0 0-.8 1v10.2a3.9 3.9 0 1 0 2 3.4V9.2l7.4-1.7v5.6a3.9 3.9 0 1 0 2 3.4V3.2Z" />
    </svg>
  )
}

/** The private-message glyph inside the white attribution pill. Figma export. */
export function SendIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M13.9269 3.27174C13.8295 3.10359 13.6494 3 13.4546 3H2.54547C2.32953 3 2.13392 3.12693 2.0466 3.32371C1.95928 3.52049 1.99669 3.75007 2.14201 3.90921L4.98928 7.0274C5.1401 7.1926 5.377 7.24905 5.58655 7.1697L9.5409 5.67215C9.58695 5.65475 9.6078 5.66195 9.6169 5.66555C9.63285 5.67185 9.6557 5.68825 9.6736 5.7185C9.69155 5.74875 9.6949 5.7766 9.69275 5.79355C9.69155 5.80325 9.68775 5.82495 9.65025 5.85665L6.40355 8.60045C6.23625 8.74185 6.17025 8.9694 6.236 9.17795L7.47965 13.1195C7.54455 13.3251 7.7253 13.4731 7.9404 13.4967C8.15545 13.5203 8.3642 13.4149 8.4724 13.2282L13.9269 3.81522C14.0244 3.64707 14.0244 3.43989 13.9269 3.27174Z"
        fill="currentColor"
      />
    </svg>
  )
}

/** The repost/"repeat" glyph in the 24×24 chip beside the attribution pill. */
export function RepeatIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 9.5A3.5 3.5 0 0 1 7.5 6H18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="m15.2 3 3.4 3-3.4 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M20 14.5A3.5 3.5 0 0 1 16.5 18H6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="m8.8 21-3.4-3 3.4-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** White disc with the check knocked out — the send-confirmation toast's leading mark. */
export function CheckCircleIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="12" fill="white" />
      <path
        d="m6.6 12.4 3.5 3.5 7.3-7.3"
        stroke="#55585a"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** The camera affordance on inbox conversation rows. */
export function CameraIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 20" fill="none" aria-hidden>
      <rect x="1.1" y="3.6" width="21.8" height="15.3" rx="3.4" stroke="currentColor" strokeWidth="1.9" />
      <path d="M8.2 3.4l1.3-2.2h5l1.3 2.2" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="12" cy="11.3" r="4.1" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  )
}

/** close-small, Figma export. Its own fill is #192024. */
export function CloseIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 8.25 8.25" fill="none" aria-hidden>
      <path
        d="M5.3 4.125L8.25 7.075L7.075 8.25L4.125 5.3L1.175 8.25L0 7.075L2.95 4.125L0 1.175L1.175 0L4.125 2.95L7.075 0L8.25 1.175L5.3 4.125Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function ChevronRightIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ---- bottom nav: all four are verbatim Figma exports ---- */

export function HomeIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16.6335 5.22667C16.2648 4.92444 15.7341 4.92444 15.3655 5.22669L4.63214 14.0267C4.30543 14.2945 4.1823 14.7389 4.32454 15.1367C4.46678 15.5345 4.84368 15.8 5.26616 15.8H6.82057L7.6153 24.4852C7.69377 25.3433 8.41337 26 9.27504 26H14.3332C14.7014 26 14.9998 25.7015 14.9998 25.3333V18.8769C14.9998 18.5087 15.2983 18.2102 15.6665 18.2102H16.3332C16.7014 18.2102 16.9998 18.5087 16.9998 18.8769V25.3333C16.9998 25.7015 17.2983 26 17.6665 26H22.7248C23.5864 26 24.306 25.3433 24.3845 24.4852L25.1792 15.8H26.7332C27.1557 15.8 27.5326 15.5345 27.6748 15.1367C27.8171 14.7388 27.694 14.2945 27.3672 14.0267L16.6335 5.22667Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function DiscoverIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24.9 16.5C24.9 21.6915 20.6915 25.9 15.5 25.9C10.3085 25.9 6.1 21.6915 6.1 16.5C6.1 11.3085 10.3085 7.1 15.5 7.1C20.6915 7.1 24.9 11.3085 24.9 16.5ZM27 16.5C27 22.8513 21.8513 28 15.5 28C9.14873 28 4 22.8513 4 16.5C4 10.1487 9.14873 5 15.5 5C21.8513 5 27 10.1487 27 16.5ZM18.1681 17.7666L19.4559 10.9458L13.1897 14.5663L11.2598 22L18.1681 17.7666ZM14.2597 17.9498L14.8167 15.8043L16.8401 14.6352L16.47 16.5954L14.2597 17.9498Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function InboxIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M24.0361 21.3333H18.5242L15.9982 24.4208L13.472 21.3333H7.96035L7.99545 8H24.0008L24.0361 21.3333ZM24.3704 23.3333H19.472L17.2882 26.0026C16.6214 26.8176 15.3752 26.8176 14.7083 26.0026L12.5242 23.3333H7.62614C6.70395 23.3333 5.95705 22.5845 5.95948 21.6623L5.99634 7.66228C5.99875 6.74352 6.74423 6 7.663 6H24.3332C25.252 6 25.9974 6.7435 25.9999 7.66224L26.037 21.6622C26.0395 22.5844 25.2926 23.3333 24.3704 23.3333ZM12.6646 14C12.2964 14 11.9979 14.2985 11.9979 14.6667V15.3333C11.9979 15.7015 12.2964 16 12.6646 16H19.3312C19.6994 16 19.9979 15.7015 19.9979 15.3333V14.6667C19.9979 14.2985 19.6994 14 19.3312 14H12.6646Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function ProfileIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.9999 7.66663C13.9748 7.66663 12.3332 9.30823 12.3332 11.3333C12.3332 13.3584 13.9748 15 15.9999 15C18.0249 15 19.6665 13.3584 19.6665 11.3333C19.6665 9.30823 18.0249 7.66663 15.9999 7.66663ZM10.3332 11.3333C10.3332 8.20369 12.8703 5.66663 15.9999 5.66663C19.1295 5.66663 21.6665 8.20369 21.6665 11.3333C21.6665 14.4629 19.1295 17 15.9999 17C12.8703 17 10.3332 14.4629 10.3332 11.3333ZM15.9999 20.3333C12.7637 20.3333 10.0389 22.5302 9.23832 25.5141C9.14292 25.8697 8.80232 26.116 8.43919 26.0551L7.78172 25.9448C7.41859 25.8839 7.17119 25.539 7.25899 25.1814C8.22392 21.2498 11.7704 18.3333 15.9999 18.3333C20.2293 18.3333 23.7758 21.2498 24.7407 25.1814C24.8285 25.539 24.5811 25.8839 24.218 25.9448L23.5605 26.0551C23.1974 26.116 22.8568 25.8697 22.7614 25.5141C21.9609 22.5302 19.2361 20.3333 15.9999 20.3333Z"
        fill="currentColor"
      />
    </svg>
  )
}

/** The 43×29 create button: cyan and red plates offset behind a white plate. */
export function CreateButton({ className }: IconProps) {
  return (
    <div className={`relative h-[29px] w-[43px] ${className ?? ''}`} aria-hidden>
      <div className="absolute inset-y-0 left-0 w-[38px] rounded-[9px] bg-[#25f4ee]" />
      <div className="absolute inset-y-0 right-0 w-[38px] rounded-[9px] bg-razzmatazz" />
      <div className="absolute inset-y-0 left-[2.5px] right-[2.5px] rounded-[9px] bg-white" />
      <svg className="absolute inset-0 m-auto h-[14px] w-[14px]" viewBox="0 0 24 24" aria-hidden>
        <path d="M12 3.5v17M3.5 12h17" stroke="#161823" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    </div>
  )
}
