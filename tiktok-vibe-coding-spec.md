# TikTok Design Challenge — C1 Build Spec

**Audience: the agent building this.** This document is self-contained. You do not need any other conversation, file, or person to complete the work described here, except for the inputs named in §0.2 and the open items in §7.

Supersedes `tiktok-mock-instruction.md` in this folder. That file is stale; do not read it.

---

## 0. Read first

### 0.1 What you are building

One interactive prototype: **C1, FYP Quick Reply**. A friend's video arrives in the For You feed carrying their avatar. Liking it reveals four one-tap replies that expire on their own.

Two other concepts exist as static mocks and are **not** coded. They appear in Appendix A only so your work stays visually consistent with them.

| | Concept | Your job |
|---|---|---|
| **C1** | **FYP Quick Reply** | **Build it. Interactive.** |
| C2 | AI Sticker Retrieval | Nothing. Static mock, drawn elsewhere |
| C3 | Guess Reaction | Nothing. Static mock, drawn elsewhere |

This is an interview deliverable, shown live on a screen share and then left as a link. Optimize for **legibility to a first-time viewer in 90 seconds**, not for production robustness.

### 0.2 Inputs you will be given

| Input | What it is | Authority |
|---|---|---|
| **Mock PNGs** | The four C1 frames, drawn in Figma | **Highest. Match them for layout, color, type, and spacing** |
| **A generated `design.md`** | Tokens auto-generated from those mocks | **Token source of truth.** Use its values, not the fallbacks in §1.4 |
| Screenshots in this folder | Real TikTok UI, light mode | Ground truth for anything the mocks do not cover |
| This document | Behavior, timing, states, rules | Authority for everything an image cannot express |

**Precedence when two inputs disagree:** mock PNG > generated `design.md` > screenshots > this document's fallback values. This document always wins on *behavior*; images always win on *appearance*.

`2-tiktok.design.md` in this folder is **superseded and wrong for this build**. It was generated against a login wall, covers desktop only, and states that no light variant exists, which is false. Do not open it. If you already have, discard: its claim that `#161823` is a modal surface (it is a text color), its "magenta" naming for `#FE2C55` (it is red), and its bottom nav labels (Discover became Friends).

### 0.3 Locked decisions

**These were argued, costed, and settled. Do not improve them.** Each one looks wrong at a glance, which is exactly why the reason is written down.

| Decision | Why it is not a mistake |
|---|---|
| **Banner sits at the top, below the tab row** | The bottom third already carries five stacked layers: attribution chip, creator name, hashtags, suggested search, bottom nav. A sixth band there gets read as one more line of caption metadata. Do not move it to the bottom |
| **Banner does not touch the status bar** | An iOS notification always hugs the status bar. A dark blurred card arriving there is swiped away before it is read |
| **Entrance travel is 12px, not a slide from off-screen** | Same reason. Short travel reads as the interface revealing something; a long slide reads as the system delivering something |
| **Countdown is 8 seconds, low contrast** | Reading four chips takes 2 to 3 seconds while a video plays, plus a hand shift to reach the top. Do not shorten it. Do not make the bar prominent: it exists to say *no reply is owed*, not to rush anyone |
| **Exactly 4 chips, never horizontally scrollable** | The row is on a timer. A scroll that hides options contradicts the timer. Do not add a fifth |
| **Chip labels: 6 characters each, 20 total** | Derived from real width. See §3.4. Do not lengthen the copy |
| **Chip height 44, not 36** | Top placement costs a hand shift. That cost cannot be removed, only paid down with a bigger target |
| **Dismiss is swipe UP** | The banner is top-anchored. Dragging it down would pull it further into the screen |
| **Trigger is the like, and only the like** | Not view, not scroll, not pause, not long-press. A passive trigger makes the banner fire everywhere, which is the nagging this design exists to avoid |
| **The like still sends nothing on its own** | Overloading a like with a social consequence breaks the gesture's existing meaning. The banner is an offer behind its own tap |
| **The repost bubble is replaced, never stacked** | See §3.3. Two prompts on one tap is prompt fatigue |
| **S4, the sender's phone, must be built** | The problem is that the sender hears nothing back. A receiver-only prototype never shows the loop closing. This is the single most important frame in the demo |
| **The scene switcher must exist** | The largest demo risk is a viewer who does not know the trigger, opens the link, sees a TikTok clone, and never finds the feature |

If you believe one of these is wrong, say so and stop. Do not silently substitute your judgment.

### 0.4 Definition of done

A reviewer opens the link on a laptop, follows the printed demo path in §4 without help, and sees all seven states including the sender's phone and the repost-bubble contrast. Nothing loads from the network. Nothing is off-screen or clipped. See the checklist in §6.

---

## 1. Setup

### 1.1 Stack and hard constraints

```
React + Tailwind. Single page. No router, no backend, no data fetching.
State: one useState scene machine (§4). No state library.

NO external assets of any kind:
  - No remote images, no CDN icons, no web fonts, no fetch, no XHR
  - Avatars      → solid-color circles with a letter, or an emoji
  - Video        → CSS gradient + a burned-in caption in heavy uppercase
  - Icons        → inline SVG paths, drawn in this file
```

A network request that fails in the reviewer's browser kills the demo. This constraint is absolute.

### 1.2 Frame

```
Phone frame:  393 x 852 logical px (iPhone 15 Pro), radius 44, overflow hidden
Safe area:    59px top, 34px bottom
Desktop:      frame centered on a neutral page background, scene panel to its left
Under 480px:  frame fills the viewport, scene panel collapses to a "DEMO" pill
```

### 1.3 Theme

**Light mode is the system default for every themed surface.** The DM thread, sheets, menus, and cards are all light. Build no dark variants of them.

Two surfaces are not themed and stay as they are:

| Surface | Treatment | Why |
|---|---|---|
| The FYP player | Video full-bleed, chrome in white over it | The video is the canvas. There is no light or dark version of this screen in the real product |
| The C1 banner | Dark translucent + blur, over the video | It floats on arbitrary video content and needs contrast. A white blurred card pinned near the top of an iOS screen **is** an iOS notification, which is the exact read this design spends four rules avoiding |

### 1.4 Fallback tokens

**Use the generated `design.md` instead of this block.** These values exist only so you are never blocked.

```css
/* Over-video chrome */
--ink:             #FFFFFF
--ink-2:           rgba(255,255,255,0.75)
--ink-3:           rgba(255,255,255,0.50)
--surface-overlay: rgba(0,0,0,0.60)      /* + backdrop-blur(20px) */
--surface-chip:    rgba(255,255,255,0.16)
--hairline:        rgba(255,255,255,0.12)

/* Light surfaces */
--l-surface:     #FFFFFF                 /* cards, sheets, menus, thread bg */
--l-surface-2:   #F1F1F2                 /* bubbles, input pills, grouped rows */
--l-ink:         #161823                 /* TikTok's black. A TEXT color */
--l-ink-2:       rgba(22,24,35,0.75)
--l-ink-3:       rgba(22,24,35,0.50)
--l-hairline:    rgba(22,24,35,0.12)
--scrim:         rgba(0,0,0,0.40)
--l-shadow:      0 8px 32px rgba(0,0,0,0.16)

/* Brand */
--brand-red:     #FE2C55                 /* red, not magenta */
--brand-cyan:    #25F4EE

Type:  system sans. 11 / 12 / 13 / 14 / 16 / 24. Weight 400 body, 600 labels
Radii: 8 / 12 / 16 / 999
```

**Light surfaces carry a real elevation tier** (scrim plus soft shadow). The over-video chrome carries none. Do not flatten the sheets to match the feed.

---

## 2. Screen: the FYP player

Reproduce the shipped mobile layout. Reference: `D7F4EC77-D430-4FB9-93F9-9133F4C385B3_4_5005_c.jpeg` in this folder.

Vertical order, bottom to top:

```
y=818  Bottom nav        Home · Friends · [+] · Inbox · Profile      h 49
y=770  Suggested search  "🔍  Search · harp cover"  full-width pill  h 36
y=738  Hashtags + "more"
y=714  @creator name
y=690  Caption line, with the attribution chip at its head
       (the right rail runs vertically through this whole band)
 ...
y=100  ← the C1 banner lands here
y=59   Top nav           LIVE · Explore · Local · Following · Shop · [For You] · 🔍
```

| Element | Spec |
|---|---|
| Top nav | Labels at 14px/600. Active tab in `--ink` with a 2px underline; inactive `--ink-3`. **For You is the active tab and sits at the right end**, not the left. Search glyph far right |
| Video surface | Full-bleed gradient. Burn in a caption at 24px/900 uppercase with a black stroke. Add a slow 1.0 → 1.05 scale so it reads as playing |
| Right rail | Right edge, ~56px wide. Top to bottom: avatar 48 circle with a red `+` badge; heart + `16.2K`; comment + `730`; bookmark + `3,292`; share + `1,502`; spinning disc 40. Gap 20. Counts 11px/600 |
| Caption block | `@username` 14px/600; caption 14px/400; hashtags `--ink-2`; `more` in `--ink-3` |
| **Attribution chip** | Inline pill at the head of the caption line. 20px avatar + label at 12px/600. `--surface-chip`, radius 999, padding 4/8. **This is C1's pre-trigger and must be present before any interaction** |
| Suggested search | Full-width pill, `rgba(255,255,255,0.12)`, 13px/400. Rendered, inert |
| Bottom nav | 5 items, 10px labels, inline SVG. Rendered, inert |

The bottom nav's second item is **Friends**, not Discover.

---

## 3. C1 behavior

### 3.1 One line

A friend's send arrives in your For You feed carrying their avatar. Liking it hands you the reply.

### 3.2 Trigger

```
Fires on:  a like (heart tap OR double-tap on the video)
           AND the video carries an attribution chip
Never on:  view, scroll, pause, long-press, or any unattributed video

The like registers as a like and sends nothing. Nothing is sent until a chip is tapped.
```

### 3.3 Precedence over the shipped repost bubble

TikTok already fires a repost prompt when you like a video. The rule is **replacement, not coexistence**:

| Video | On like |
|---|---|
| Carries an attribution chip | Reply banner. **Repost bubble suppressed** |
| Everything else | Repost bubble, unchanged |

Never show both. Build the repost bubble too: it appears in S0 and is step 6 of the demo path, and it is what makes the rule visible rather than merely claimed.

```
Repost bubble
Anchor:   the share icon on the right rail, bubble to its left with a pointer
Size:     hugs its label, h ~36, radius 8 to 12
Surface:  --surface-overlay, no blur
Timing:   appears on like, auto-dismisses after a few seconds
Copy:     see §7. Do not invent it
```

### 3.4 The banner

```
Position:  top edge at y=100, below the tab row. Margins 16 left and right
Size:      361 x 80, radius 16
Surface:   --surface-overlay + backdrop-blur(20px), 1px --hairline border
```

Four rules keep it from reading as a system notification. All four are load-bearing:

1. It does not touch the status bar
2. **A 36px sender avatar overhangs the container's left edge by 8px.** Avatars are TikTok's visual language; notifications never have a face breaking their bounding box
3. No timestamp, no app-icon glyph
4. Entrance travel is 12px (§3.5)

**Row 1** (h 24, padding 10/12/0)
`[avatar 36, overhanging]  Reply to Amy` at 13px/600, `--ink-2`.

**Row 2** (h 44) — four chips, `justify-between`, each hugging its content.

```
Chip:  h 44, radius 22, bg --surface-chip
       padding 0 10, emoji 16px, gap 6, label 12px/600 uppercase
```

**Character budget**, derived from real width:

```
per-chip chrome = 20 padding + 16 emoji + 6 gap            = 42
4 chips of chrome + 3 gaps of 8                            = 192
content width 337 − 192, left for text across four labels  = 145px
at 12px semibold uppercase, ~7px per character             ≈ 20 characters
```

- Per chip: **6 characters max**
- All four summed: **20 characters max**

Shipping set: `😂 IJBOL` · `💀 DEAD` · `🔥 PERIOD` · `😭 STOP` = 19. Fits.

**Countdown**: 2px hairline pinned to the banner's top edge, full width, `--brand-cyan` at 60% opacity, depleting right to left over 8 seconds, linear.

### 3.5 Motion

| Beat | Spec |
|---|---|
| Like registers | Heart fills `--brand-red`, scale 1.0 → 1.3 → 1.0, 400ms spring |
| Banner enters | At like + 400ms. translateY 12 → 0, opacity 0 → 1, 300ms ease-out. **Never from off-screen** |
| Chip tap | scale 1.0 → 1.08 → 1.0, 200ms |
| Sent | Tapped chip fills `--brand-red`, label swaps to `Sent`. Other three fade to 0.3. Countdown stops |
| Exit, sent | Hold 900ms, then opacity → 0 and translateY 0 → 8, 250ms ease-in |
| Exit, dismissed or expired | opacity → 0, 200ms. Nothing sent |
| Flip to S4 | 1.2s after Sent. Y-axis flip of the whole frame, 500ms |

### 3.6 States

| ID | State | Screen |
|---|---|---|
| S0 | Unattributed video | No chip, no banner. Liking fires the **repost bubble**. Exists to demonstrate §3.3 |
| S1 | Attributed, idle | Attribution chip visible, no banner |
| S2 | Liked | Banner up, countdown running |
| S3 | Chip tapped | Sent state, banner clears |
| S4 | Sender's phone | §3.7 |
| S5 | Dismissed | Banner gone, like stays |
| S6 | Expired | Banner gone, like stays |

### 3.7 S4, the sender's phone

**This screen is light.** Everything before it is over-video chrome, which makes this the most likely place to apply the wrong palette. Use the `--l-*` tokens.

```
A label pill sits above the phone frame reading "Amy's phone".
A "← back to my phone" control returns to S1.
```

| Element | Spec |
|---|---|
| Thread background | `--l-surface` |
| Nav row | Back chevron, `Amy` at 16px/600 `--l-ink`, `--l-hairline` beneath |
| The sent video | Bubble on the right, ~140 x 186, radius 12, gradient standing in for the clip |
| The reply landing | `😂 IJBOL` in a bubble beneath it. `--l-surface-2` fill, `--l-ink` text, 200ms pop-in with slight overshoot |
| Timestamp | 11px `--l-ink-3`, right-aligned under the bubble |

Label the frame explicitly. A demo device that announces itself reads as confident; one that pretends is confusing.

### 3.8 Edge cases

| Case | Behavior |
|---|---|
| Dismiss | **Swipe up** on the banner, or tap anywhere outside it |
| | The swipe must be scoped to the banner's hit area and **must not propagate to the feed's vertical paging** |
| Unlike while the banner is up | Clears immediately. The offer was predicated on the like |
| Two friends sent the same video | Show the most recent sender only. Avatar is **tappable to cycle**. Never fan out to both |
| | **No horizontal swipe.** Swipe-left on the FYP is reserved for the creator profile |
| Already replied in that thread | Banner suppressed entirely |
| Repeated dismissal | Suppress after the 3rd dismissal in-session, and show a small toast saying so. A silent nothing is unreadable in a demo |
| Scroll to the next video | Banner clears with the video |

### 3.9 Copy

```
Attribution chip:  Amy
Banner label:      Reply to Amy
Chips:             😂 IJBOL   💀 DEAD   🔥 PERIOD   😭 STOP
Sent state:        Sent
Sender frame:      Amy's phone
Suppression toast: Muted for now
```

Chips are **reactions, not openers**. They acknowledge; they do not hand the receiver a conversation to carry. `Got you` and `you get me` fail this test. Do not substitute your own copy.

---

## 4. Scene machine and demo controls

```js
scene: 'S0' | 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6'
```

The scene switcher is **required**, not optional polish.

```
Desktop: a control panel to the LEFT of the phone frame, outside it.
         Every scene as a labeled button. Styled as tooling, not as product.
Mobile:  a "DEMO" pill top-right, outside the safe area, expanding to the same list.
```

Print this path on the panel as a numbered hint:

```
1. Land on S1. Notice "Amy" on the caption line.
2. Double-tap the video.
3. Banner rises. Watch the bar deplete and do nothing. It expires. Nothing was sent.
4. Double-tap again. Tap "💀 DEAD".
5. The frame flips to Amy's phone. The reply has landed.
6. Switch to S0, a video with no attribution. Like it: the repost bubble
   appears instead. Same trigger, different offer, never both.
```

Step 3 matters more than step 4: the ignore path is what proves the design does not nag. Step 6 matters more than either: it is the live proof of the precedence rule.

---

## 5. Do not build

- Real video playback. A gradient plus a slow scale reads as video and never buffers
- Any network request, for any reason
- Comment sheet, profile, inbox, or any nav destination. The bottom nav is decoration
- C2 or C3
- Haptics. Not available on web. Do not fake them with animation
- A dark variant of any themed surface
- Any feature not in this document

---

## 6. Acceptance checklist

Verify each before handing back.

**Behavior**
- [ ] Liking an attributed video reveals the banner after ~400ms; liking an unattributed one shows the repost bubble instead
- [ ] The banner and the repost bubble never appear at the same time
- [ ] Liking, on its own, sends nothing
- [ ] The countdown runs 8 seconds and the banner then clears with nothing sent
- [ ] Swipe up dismisses; the feed does not page while dismissing
- [ ] Tapping outside dismisses
- [ ] Unliking while the banner is up clears it instantly
- [ ] Tapping a chip shows `Sent`, then flips to Amy's phone ~1.2s later
- [ ] The back control returns from S4 to S1
- [ ] Every one of the seven scenes is reachable from the panel

**Appearance**
- [ ] The banner's top edge is below the tab row, not against the status bar
- [ ] The sender avatar overhangs the banner's left edge
- [ ] Exactly four chips, all visible, no horizontal scroll
- [ ] Chip labels total 20 characters or fewer
- [ ] S4 is light: white background, near-black text, grey bubbles
- [ ] For You is the active top tab and sits at the right end
- [ ] The bottom nav reads Home · Friends · + · Inbox · Profile
- [ ] The frames match the mock PNGs

**Robustness**
- [ ] Zero network requests in the browser network tab on a hard reload
- [ ] Nothing clipped or off-screen at 393 x 852
- [ ] Works in a desktop browser at default zoom without horizontal page scroll

---

## 7. Open items: ask, do not invent

| Item | Status |
|---|---|
| **The repost bubble's real copy and appearance** | Unknown. Nobody in this document's chain has seen it captured. A screenshot is being taken. Use a neutral placeholder and flag it, rather than inventing a string |
| **Exact light-surface values** | Come from the generated `design.md`. If it has not arrived, use §1.4 and flag which values you fell back on |
| **The mock PNGs** | If any of the four frames is missing, build that state from this document and flag it as unverified against the mock |

Flag these in your handback. Do not resolve them by guessing.

---

## Appendix A. C2 and C3, for consistency only

**You are not building these.** They are drawn as static mocks. Read only so your light surfaces match theirs.

### C2, AI Sticker Retrieval

The host surface is TikTok's shipped reaction pattern, visible in `emoji react.PNG`: a **compact light card anchored above the long-pressed message**, with an `emoji | Avatar` segmented toggle and a horizontally scrolling emoji row, plus a **separate context menu card below it**, over a scrimmed screen. Destructive rows (`Delete for me`, `Report`) in `--brand-red`.

The concept adds one row beneath the emoji row: six stickers retrieved from the user's own saved library, above them a match-basis line reading `Matched to: "cat falls off table"` at 11px `--l-ink-3`.

The rule the concept exists to demonstrate: **AI widens and surfaces the palette, it never picks from it.** Selection carries the meaning; retrieval is pure friction. The sticker is already the user's own, so no effort is being faked.

### C3, Guess Reaction

Two frames. Post-send, a card floats above the send-confirmation state: `What will Amy do? 🎯`, six emoji, a visible `Skip`. Then a reveal notification: `Amy reacted 💀. You called it.`

It sits **after** the send, never before it. Intercepting the send button would add a confirmation step to an action the user already committed to.

---

## Appendix B. Prompt seed

Attach mock frames 1 and 2 as images. Lead with:

> Match the attached screens exactly for layout, color, type, and spacing. Use the text below only for behavior the images cannot show.

Then:

> Build a single-page React + Tailwind prototype of a TikTok For You feed inside a 393x852 phone frame, centered on a neutral page. No external assets: inline SVG for all icons, CSS gradients for video, colored circles with letters for avatars. No network requests of any kind.
>
> The feed video carries a small pill at the head of its caption line showing a friend's avatar and the name "Amy," marking it as a video that friend sent to the user.
>
> When the user double-taps the video or taps the heart, the like registers normally and sends nothing. 400ms later a 361x80 blurred dark banner appears near the top of the screen, positioned below the tab row rather than against the status bar, fading in while moving up 12 pixels. It carries a 36px sender avatar overhanging its left edge, the label "Reply to Amy," and four 44px-tall pill buttons: 😂 IJBOL, 💀 DEAD, 🔥 PERIOD, 😭 STOP. A 2px cyan bar along the banner's top edge depletes right to left over 8 seconds.
>
> Tapping a pill turns it red, changes its label to "Sent," fades the other three, and clears the banner after 900ms. The frame then flips to a second screen labeled "Amy's phone": a light DM thread, white background, near-black text, grey bubbles, where the reaction lands. Everything before this screen is dark chrome over video; do not carry that treatment into it.
>
> Letting the bar run out, tapping outside the banner, or swiping the banner upward clears it and sends nothing. Unliking while the banner is up clears it immediately.
>
> Include a second feed video with no friend attribution. Liking that one shows a small dark repost tooltip beside the share icon instead of the reply banner. The two never appear together.
>
> Include a scene-switcher control panel outside the phone frame that jumps directly to each state.
