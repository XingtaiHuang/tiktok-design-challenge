# design.md — token & geometry source of truth

Generated from Figma `TikTok App UI Kit (Community)`, file `cwdtDYUv5eZBqFWxO9wALN`, node `3314:8250` (FYP player).

**This file supersedes spec §1.4.** Where a value came from the node it is marked ✅. Where the node did not define it and spec §1.4 was used, it is marked ⚠️ and must be re-derived when a node covering that surface arrives.

Standing rule from the user: **when Figma and the spec conflict, build as in Figma.**

---

## Frame

| | Value | Source |
|---|---|---|
| Frame | **414 × 896** (iPhone 11/XR) | ✅ node |
| Radius | 44, overflow hidden | ⚠️ spec §1.2 |
| Safe area | 48 top / 34 bottom | ⚠️ derived from 414×896 device |

Spec §1.2 says 393 × 852. **Overridden by user decision** — the node wins. Consequence for §3.4: banner width becomes `414 − 32 = 382`, content width `382 − 24 = 358` (spec assumed 337). The locked 20-character chip budget therefore has ~21px more room than the spec's math describes; the copy is unchanged.

## Color

Figma variables, verbatim (`get_variable_defs`):

| Token | Value | Note |
|---|---|---|
| `Accent colors/Razzmatazz` | `#FE2C55` | ✅ brand red — matches spec |
| `Light/Fill/Solid/Black` | `#151923` | ✅ **differs from spec §1.4's `#161823`.** Figma wins |
| `Dark/Fill/Solid/White/Primary` | `#FFFFFF` | ✅ |
| `Dark/Fill/Text/FYP` | `#FFFFFF` | ✅ |
| `Dark/Fill/Text/Primary` | `#FFFFFF` | ✅ |
| `Dark/Fill/Text/Secondary` | `#FFFFFF` | ✅ |
| `Text/alt/1` | `#FFFFFF` | ✅ |
| `Surface/0,4` | `#00000066` → `rgba(0,0,0,0.4)` | ✅ chip fill |

Observed but not tokenised in the node:

| Purpose | Value | Source |
|---|---|---|
| Rail count text | `rgba(255,255,255,0.95)` | ✅ node |
| Nav label, inactive | `rgba(255,255,255,0.75)` | ✅ node |
| Nav bar fill | `#000000`, hairline `#333` at 0.5px | ✅ node |

⚠️ Not covered by this node — still on spec §1.4 fallbacks, pending their own nodes:
`--surface-overlay` `rgba(0,0,0,0.60)` + blur 20 · `--surface-chip` `rgba(255,255,255,0.16)` · `--hairline` `rgba(255,255,255,0.12)` · `--brand-cyan` `#25F4EE` · the entire `--l-*` light set (never used — the light screens come from screenshots).

## Type

Node specifies **Proxima Nova** (Semibold / Medium). ⚠️ Not usable — web fonts are a network request (spec §1.1). Substituted with the system sans stack; sizes preserved exactly.

| Role | Size / weight | Source |
|---|---|---|
| Rail counts | 13.125px / 600, line-height 1.46 | ✅ node |
| Nav labels | 10.349px / 600 | ✅ node |
| Attribution pill label | 15px / 500, `#151923` | ✅ node |
| Video burn-in caption | ~26px / 800, white on solid black boxes | ✅ screenshot |

## Radii

`4` — attribution pill and repost chip ✅ · `999` — avatars ✅ · `8 / 12 / 16` ⚠️ spec §1.4, for surfaces this node does not cover.

---

## Geometry (absolute, from the node)

### Right rail — `left: 360, top: 328, w: 47`, column, `gap: 31`, centred

| Item | Spec |
|---|---|
| Avatar | 47 × 47 circle; subscribe badge 22 × 22 at `left 13, top 38` |
| *(inner column, `gap: 20`, w 35)* | |
| Like | icon 35 × 35; count `256` centred at `top 37` |
| Comment | icon 34 × 34 at `top 0.25`; count `25` at `top 36.75` |
| Bookmark | vector 25 × 32.14 at `left 5, top 3.21`; count `12` at `top 36.75` |
| Share | icon 33 × 33 at `left 1, top 1.5`; count `12` at `top 36.5` |
| Each row height | 56.25 | |

Counts are the node's (`256 / 25 / 12 / 12`), **not** spec §2's (`16.2K / 730 / 3,292 / 1,502`) — Figma wins.

### Attribution row — `left: 11, top: 640`, row, `gap: 8`, centred

Two separate elements:

1. **White pill** — `bg #FFFFFF`, `h 24`, `radius 4`, `padding 4`, `gap 5`: 16px avatar → label `Sent you` (15px/500, `#151923`) → 16px private-message glyph.
2. **Repost chip** — `24 × 24`, `bg rgba(0,0,0,0.4)`, `radius 4`, `padding 4`, containing the 16 × 15 `repeat` glyph rotated −90° and flipped vertically.

The pill carries **no username** — identity is the avatar alone. Confirmed by the user against spec §3.9's `Amy`; Figma wins. This is C1's pre-trigger and must be present before any interaction.

The avatar is **lucina214**, the friend who sent the video (`src/assets/lucina.png`, 320 → 144px). The creator on the right rail is **Isabel Canto** / `@isabelcanto` (`src/assets/isabel.jpg`, 1080 → 144px, q90). Both are downscaled to 3× their largest render size before inlining.

### Quick-reply card — node `3314:8716` (card `3314:8783`)

The collapsed pill and the expanded card are **one element**. Both are anchored bottom-left at the same point, so the morph is a pure grow up-and-right:

| | Collapsed | Expanded |
|---|---|---|
| Size | 120 × 24 | 332 × 80 |
| Radius | 4 | 8 |
| Fill | `#FFFFFF` | `rgba(255,255,255,0.95)` |
| Anchor | `left 11, bottom 232` | `left 11, bottom 232` |

Both bottom edges land on **y = 664** (`640 + 24` and `584 + 80`). That shared edge is what makes it read as the label expanding rather than a new surface appearing. Collapsed width is 112px of measured content + 4px padding either side.

**Card contents** (padding 8, column, no gap):

- Countdown — `3px`, **`#FA2D6C`**, full width at the card's top edge, depleting right to left. The node captures it at `295/332` ≈ 89%, i.e. mid-depletion.
- Row 1, h 28 — 28px avatar, gap 5, then `@lucina214` semibold + ` sent you this, reply now!` at 15px `#151923`.
- Row 2, h 36 — chips, gap 8, `pl 33` (28px avatar + 5px gap, so they align under the text).
- Close — 20 × 20 hit area at `right 2, top 5`; the glyph itself is 8.25 × 8.25, fill `#192024`.

**Chips**: `h 36`, radius 24, `bg #FFFFFF`, `1px #dddddf`, `px 12`, 15px black. Copy is `🤣 LOL` · `💀 I’m ded` · `💅 Period` — the node sets emoji and word flush (`🤣LOL`), but the author asked for a space, so emoji and label are stored separately and joined. The curly apostrophe in `I’m` is verbatim. Node specifies *TikTok Sans*; ⚠️ substituted with system sans (no web fonts).

### Send sequence — nodes `3314:8916`, `3314:9075`, `3314:9182`

Tapping a chip runs three stages.

**1 · Shrink** (340ms ease-in-out). The card collapses to the module in node **`3319:10147`** — an `81 × 50` group with **no fill**: avatar 28 at `(0,0)`, bubble at `(14,14)`, so the avatar overlaps the bubble's top-left corner.

⚠️ **The card's white panel does not survive the shrink.** The module group carries no background at all; the avatar and the chosen message float directly on the video. `background-color` therefore animates `rgba(255,255,255,0.95) → rgba(255,255,255,0)` across the shrink, dissolving the panel as it contracts. Getting this wrong leaves a white slab under the sent reaction.

Height is a fixed **50**; width is `14 + the tapped chip's measured width`, so it adapts to which chip was picked (91px for `🤣 LOL`, 119px for `💀 I’m ded`). 81 is only the natural width of the node's `🤣LOL`, which has no space in it.

Both throw frames scale the *same* natural module — `3314:8916` at 0.6279, `3314:9075` at 0.3082 — which is how we know it is one element on a trajectory rather than three separate drawings. (Those two frames' containers back-compute to 86 × 51 rather than 81 × 50, because they hold the Message component at its fixed 215px width under `overflow-clip`. `3319:10147` is the authority; the trajectory scales are unaffected.)

**2 · Throw** (680ms linear). The module translates and scales into the Inbox tab, centre `(293, 831)`. Waypoints are taken straight off the mocks and expressed as fractions of the total delta, so they stay correct for any module width:

| Frame | x of Δ | y of Δ | scale | keyframe |
|---|---|---|---|---|
| `3314:8916` | 0.729 | 0.340 | 0.628 | 40% |
| `3314:9075` | 0.942 | 0.906 | 0.308 | 75% |
| lands | 1.0 | 1.0 | 0.06, fades | 100% |

Timing is `linear` on purpose — the waypoint spacing already carries the deceleration, and easing on top of it would double-apply.

**3 · Toast** — TikTok's shipped send-confirmation bar, supplied by the author as a screenshot.

~~Node `3314:9182`~~ is **superseded**. That node was a pointer bubble anchored to the Inbox tab; the author judged it the wrong component for a send confirmation and replaced it with the real pattern. Do not reinstate it.

| | Value |
|---|---|
| Box | `left 8`, `bottom 91` (8px clear of the nav at y 813), `398 × 52`, radius 16 |
| Surface | `rgba(72,74,72,0.9)` + `backdrop-blur(10px)` — a flat neutral grey, not brand red |
| Content | white check disc 22 → `Sent to Lucina214` 17px semibold white → chevron 16, right-aligned |

Motion is one `toast-cycle` keyframe covering the whole life: rises `translateY(130%) → 0` with a fade over the first 8%, holds 8–92%, drops back out over the last 8%. Total **3550ms** ≈ 280ms up, **3.0s hold**, 280ms down. `TOAST_MS` in `App.tsx` must stay equal to that duration — the phase timer and the animation both run for it, and if they diverge the toast either vanishes early or lingers after the state has moved on.

⚠️ The chosen reaction's emoji is no longer surfaced anywhere after the throw; the shipped pattern names the recipient, not the payload.

⚠️ Spec §3.8 says a thread already replied to should suppress the banner entirely. Not implemented — the pill returns and can be re-triggered, which matters more for a live demo than the suppression rule does.

**Motion** (author's instruction, not in the node): expansion 420ms ease-in-out on width/height/radius/fill. Faces cross-fade — collapsed out over 120ms, expanded in over 200ms after a 200ms lead. Chips stagger in at `200 + i × 70`ms, 260ms each, `opacity 0→1` with `translateY(8px)→0` and `scale(0.94)→1`.

### ⚠️ This node overrides eight of spec §0.3's locked decisions

| Spec §0.3 / §3.4 | This node |
|---|---|
| Banner at **top**, y=100 — "do not move it to the bottom" | Card at **bottom**, y 584–664 |
| Dark translucent + `blur(20px)` (§1.3) | Light, `rgba(255,255,255,0.95)` |
| Exactly **4** chips | **3** chips |
| `😂 IJBOL · 💀 DEAD · 🔥 PERIOD · 😭 STOP` | `🤣LOL · 💀I’m ded · 💅Period` |
| Countdown `--brand-cyan` at 60% | `#FA2D6C`, 3px |
| 36px avatar overhanging the left edge by 8px | Avatar inline, no overhang |
| Dismiss by **swipe up** | Explicit close **✕** |
| Entrance: translateY 12→0 | Expand from the chip |

Per the standing rule, the node wins. **But note the knock-on for the deck:** `tiktok-presentation-outline.md` Slide 7 argues at length *for* top placement — that the bottom third already carries five stacked layers and a sixth band there reads as more caption metadata. That speech no longer describes the prototype. Either the slide's argument or the placement needs to change before the presentation.

### Inbox — node `3319:10248` ("Direct messages")

Drawn at `417 × 904`, scaled to our `414 × 896` frame (factor `414/417`). Everything except one row is a flattened placeholder supplied by the author:

| Band | Source | Node | Built |
|---|---|---|---|
| Header, stories, New followers, Activity | `inbox-context-1.png` (834 × 846) | `417 × 423` at y 0 | `414 × 420` at y 0 |
| **Lucina214 row** | drawn | `417 × 73` at y 423 | `414 × 73` at y 420 |
| System notifications → Ronanuoran | `inbox-context-2.png` (834 × 628) | `417 × 314` at y 496 | `414 × 312` at y 493 |

Both PNGs are exactly 2× and their natural aspects land on the node's scaled heights, so they stack flush against the row with no manual sizing — `w-full` alone is correct.

**The row** (node `3319:10257`): avatar 59 at `(14.5, 6)`; `Lucina214` at `(87, 17)`, 16.13px `#151923`; `Sent just now` at `(87, 39)`, 13.741px `#8A8B8F`; and a 63 × 64 box at the right edge. That box is Figma's `IMG_4416` placeholder cropped so far into a screenshot that it lands on a camera glyph — matching the Iskrataaaaa and Ronanuoran rows in the lower PNG — so it is drawn as a camera icon rather than a video thumbnail.

This screen is the receipt for the throw: the reply the user just sent appears here as *Sent just now*. Reached by tapping the **Inbox** tab, which is why `BottomNav` was lifted out of `FypPlayer` into its own module — both screens share it and only the highlight moves. Home and Inbox are live; Discover, Create and Profile stay inert per spec §5.

### DM thread — node `3314:8111`

Drawn at `417 × 902`, scaled by `414/417`. `dm-context.png` (834 × 1804, exactly 2× the full frame) is the entire screenshot — status bar, messages, quick-reaction row, input bar, home indicator. The node patches **five** things over it to recast the thread as ours; that is all this component draws:

| Overlay | Node position | What it does |
|---|---|---|
| Header patch | `(41, 56)`, `159 × 47`, white, `p 6`, `gap 8` | Masks the screenshot's own avatar + `WATEVPDX`, replacing them with lucina's avatar 35 and `lucina214` at 20px semibold black |
| Incoming video | `(47, 110)`, `173 × 101` | Isabel's clip, `object-fit: cover; object-position: bottom`, on `#d9d9d9` |
| Quoted thumbnail | `(348, 632)`, `35 × 45`, radius 4 | Same clip, same crop |
| Sender avatar | `(13, 230)`, `26 × 26` | lucina, beside the incoming message |
| Back chevron | `(4, 58)`, 40 × 40 hit area | Invisible button over the screenshot's own chevron |

This is the **user's** thread, not the sender's phone — the reply sits on the right, outgoing. Reached two ways: tapping the toast, or the Lucina214 row in the Inbox. Back returns to the Inbox.

⚠️ **S4 ("Sender's phone", spec §3.7) was removed at the author's request.** It would have been lucina's device *receiving* the reply — the frame spec §0.3 calls the most important one in the demo, because the stated problem is that the sender hears nothing back. As built, the prototype proves the reply was sent and where it came to rest, but never shows it arriving on the other side.

**Emoji balloons.** Opening the thread fires a one-shot burst of 22 balloons of the sent reaction, rising off the top with drift and rotation and fading out — an iMessage-style screen effect, per the author's reference.

- Sizes 26–62px, durations 2.8–4.8s, delays 0–1.1s, sideways drift ±35px, rotation randomised at both ends. Randomised once per mount, so each entry gets a fresh scatter.
- **The layer is `pointer-events: none`** — it covers the whole frame at `z-50`, directly over the back chevron. Verified by hit-test: a point inside the chevron still resolves to the back button, not a balloon.
- No cleanup timer: every balloon ends at `opacity: 0` with `animation-fill-mode: forwards`, so the effect disposes of itself ~6s in. Measured: all 22 off-screen and invisible by 5.95s.
- Suppressed entirely under `prefers-reduced-motion`, since it is decorative.

**Live reply bubble.** `dm-context.png` has `🤣LOL` burned into the thread, which would pin the whole screen — bubble *and* balloons — to one reaction. A live bubble is laid over it instead.

Measured off the PNG rather than eyeballed: the burned-in bubble occupies `x 629–807, y 1381–1488` at 2×, i.e. **89.5 × 54 at (314.5, 690.5)** in node space, right edge **404**, gradient **`#7150FF → #8B4DFF`**.

The overlay is a pill: same right edge, `height 56`, `min-width 96`, `padding-inline 18`, label 17px semibold white. Coverage is not assumed — at its top row the original spans only 51px of its 179px width, *less* than an equal-box pill would, so a pill of equal height and ≥ width contains it on every side. Verified at 5× zoom: no sliver of the original survives at any edge.

The chosen reply is held in `lastSent` in `App.tsx`, **deliberately outside the scene-reset effect**. Navigating feed → toast → thread crosses a scene boundary, and if it were reset there the thread would contradict the toast the user just tapped. Balloons read the same value, so bubble and burst always agree.

### The collapsed pill is a second trigger

Tapping `Sent you` expands the card directly, alongside the like. It does **not** register a like — the heart stays empty — so the pill is an independent entry point rather than a shortcut through the like. Spec §3.2 insists the like is the *only* trigger; this is an author override.

Its `pointer-events` must be `auto` only while collapsed. At `opacity: 0` the pill still hit-tests, and it sits over the card's header.

### Suggested search — `left 11, top 768`, `392 × 36`, radius 8

`bg rgba(255,255,255,0.12)`, 13px/400 white: search glyph → `Search · who is cupcakke` → chevron at `white/50`. Replaces the community kit's gift ribbon (`Love this video? Send a gift to @someone!`) at the user's instruction. Matches spec §2's suggested-search row; rendered, inert.

### Bottom nav — `top: 813`, `414 × 82.5`

`bg #000`, `0.5px #333` border. Button row at `left 26, top 2`, `gap 48`, items 32 wide / 41.5 tall, labels at `top 31`.

Order: **Home · Discover · [+] 43×29 · Inbox · Profile**. Home active (white icon + white label); the rest `rgba(255,255,255,0.75)`.

⚠️ Spec §2 and §6 both insist the second item is **Friends, not Discover**. The node says Discover. Per the standing rule, built as **Discover** — flagged for the user.

### Flattened into the node's PNG — rebuilt from the screenshot

Not separate layers, so geometry is approximate: top nav (`LIVE · Following · Shop · For you` active + search), burn-in caption, `@whatnina` + caption + hashtags, music row, spinning disc, gift banner.

⚠️ Spec §2 lists the top nav as `LIVE · Explore · Local · Following · Shop · [For You] · 🔍`. The node shows four tabs. Built as in the node.

## Assets

localhost:3845 returned `500 Error getting image` for every asset, so nothing was retrievable over MCP. The user has since supplied five real exports, kept as source in `app/src/assets/icons/` and **inlined verbatim** (path data unchanged, `fill` swapped to `currentColor` so the nav's active/inactive states still drive colour):

| Export | Used by |
|---|---|
| `Home icon NAV SEL.svg` | bottom nav, active |
| `Discover icon NAV.svg` · `Inbox icon NAV.svg` · `Profile NAV.svg` | bottom nav, inactive — their baked `white @ 0.75` equals `--color-nav-idle` |
| `send.svg` | private-message glyph in the attribution pill. Its own fill is **`#B0B0B3`**, not `#151923` — the pill's label and its icon are different colours |

⚠️ Still **hand-drawn**, pending exports: heart, comment, bookmark, share, create button, LIVE, search, music note, repeat, chevron.

The video frame is `app/src/assets/fypvideomock.jpg`, supplied by the user at 828 × 1792 — exactly 2× the frame, so it maps with no crop. Converted from the source PNG (1.5 MB → 316 kB at q88) because it is inlined as a base64 data URI and rides in the artifact payload. It **already carries the burned-in `POV:` caption**, so the app draws no caption of its own; spec §1.1's "CSS gradient + burned-in caption" is superseded by having the real frame.

The asset is imported from `src/`, **not served from `public/`** — Vite copies `public/` verbatim and references it by URL, which would be a network request and would break §1.1. Anything else that must ship (the `.gif` files currently in `public/`) has to move to `src/assets/` and be imported the same way.
