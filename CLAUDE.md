# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

An interview deliverable for a TikTok product design challenge. One interactive prototype gets built: **C1, FYP Quick Reply** — a friend's video arrives in the For You feed carrying their avatar, and liking it reveals four one-tap replies that expire on their own.

It is shown live on a screen share and then left as a link. **Optimize for legibility to a first-time viewer in 90 seconds, not for production robustness.**

C2 (AI Sticker Retrieval) and C3 (Guess Reaction) are static mocks drawn elsewhere and are **not coded**. Appendix A of the spec describes them only so light surfaces stay visually consistent.

## Documents

| File | Role |
|---|---|
| [tiktok-vibe-coding-spec.md](tiktok-vibe-coding-spec.md) | **The build spec.** Self-contained: frame, tokens, states S0–S6, motion timings, copy, acceptance checklist. Read it before writing any component |
| [tiktok-design-challenge.md](tiktok-design-challenge.md) | The original brief from TikTok |
| [tiktok-presentation-outline.md](tiktok-presentation-outline.md) | The 15-min presentation deck outline. Explains *why* each locked decision exists. Not a build input |
| `design.md` | Generated from the Figma nodes once they arrive. **Token source of truth**, superseding spec §1.4 |

Spec §0.2 names mock PNGs and a generated `design.md` as inputs. In practice the user sends **Figma nodes and screenshots** instead; `design.md` is authored from those.

### Precedence when inputs disagree

```
Figma node  >  design.md  >  screenshots  >  spec §1.4 fallback tokens
```

**Standing rule from the user: when Figma and the spec conflict, build as in Figma.** The spec still wins on *behavior* — timings, state transitions, what a gesture does — because an image cannot express those. Never resolve a conflict silently; record it in `design.md` and flag it at handback.

Conflicts already resolved this way:

| Spec says | Figma says | Built |
|---|---|---|
| Frame 393 × 852 (§1.2) | 414 × 896 | **414 × 896** |
| Chip label `Amy` (§3.9) | `Sent you`, avatar only | **`Sent you`** |
| Bottom nav item 2 is `Friends` (§2, §6) | `Discover` | **`Discover`** |
| Rail counts `16.2K / 730 / 3,292 / 1,502` (§2) | `256 / 25 / 12 / 12` | **Figma's** |
| Top nav has `Explore` + `Local` (§2) | four tabs only | **Figma's** |
| `--l-ink` `#161823` (§1.4) | `#151923` | **`#151923`** |

Node `3314:8716` then overrode **eight more** of §0.3's locked decisions at once — banner position, fill, chip count, chip copy, countdown colour, avatar overhang, dismiss gesture, entrance. All are tabulated in `design.md`; the important one is that the card now sits at the **bottom**, which is the exact thing §0.3 said not to do, and which the presentation deck's Slide 7 spends a paragraph arguing against. Treat spec §0.3 as historical unless a node says otherwise.

Two files the spec references are absent and must not be recreated: `tiktok-mock-instruction.md` and `2-tiktok.design.md` are both stale and wrong for this build.

## The absolute constraint: zero network requests

A request that fails in the reviewer's browser kills the demo mid-screen-share. Spec §1.1 is not negotiable:

- No remote images, CDN scripts, web fonts, `fetch`, or `XHR`
- Icons → inline SVG paths
- Video → the mock frame in `src/assets/`, inlined as a data URI, with a slow 1.0 → 1.05 scale so it reads as playing
- Avatars → solid-color circles with a letter, or an emoji
- Type → system sans only

**Images must be `import`ed from `src/assets/`, never placed in `public/`.** Vite copies `public/` verbatim and references it by URL — a network request. An import under the configured `assetsInlineLimit` becomes a base64 data URI and ships inside the single file.

Verify by hard-reloading with the network tab open. Only `file://`/`data:` entries are allowed; remote count must be zero.

Two build-time traps, both now guarded by [app/scripts/pack.mjs](app/scripts/pack.mjs):

- Stripping Vite's `<head>` drops `<meta charset>`, and the HTML sniffer only scans the first 1024 bytes — without it, `·` and emoji render as mojibake once a large inlined asset pushes past the sniffing window. The meta is re-emitted as byte 0 and its position asserted.
- Vite 8 has no `esbuild.charset` option, so the bundle cannot be forced to ASCII; the charset declaration is the only defence.

## Locked decisions

Spec §0.3 lists twelve decisions that were argued, costed, and settled — banner at top not bottom, 8-second countdown, exactly four chips, dismiss is swipe *up*, trigger is the like and only the like, and so on. **Each one looks wrong at a glance, which is why its reason is written down.**

If you believe one is wrong: say so and stop. Do not silently substitute your judgment.

The presentation outline (Slide 7, second speaking block) carries the fullest argument for the like-trigger and the repost-bubble precedence rule — useful when a decision's one-line reason isn't enough.

## Copy is fixed

Spec §3.9's copy is **superseded**. Everything below comes from Figma nodes and the author; do not restore the spec's strings:

```
Attribution chip:  Sent you          (avatar only, no name)
Card header:       @lucina214 sent you this, reply now!
Chips:             🤣 LOL   💀 I’m ded   💅 Period      (three, not four)
Send toast:        Sent to Lucina214
Inbox row:         Lucina214 / Sent just now
```

Chip copy lives in one place, [app/src/replies.ts](app/src/replies.ts) — emoji and label are stored separately because the emoji is reused alone by the DM balloons. Spec §3.4's 20-character budget no longer binds: there are three chips, not four, and the frame is wider.

| Role | Name | Avatar |
|---|---|---|
| The friend who sent the video | **lucina214** | `src/assets/lucina.png` |
| The creator of the video | **Isabel Canto**, `@isabelcanto` | `src/assets/isabel.jpg` |

`@isabelcanto` is a handle derived from the display name the user gave; if they supply a real one, change it in [app/src/FypPlayer.tsx](app/src/FypPlayer.tsx).

Chips are *reactions, not openers*: they acknowledge without handing the receiver a conversation to carry.

**Language split.** Everything inside the phone frame stays English — it is product UI, and translating it would look amateurish on a mock. Everything outside it (page header, scene panel, demo path) is Chinese, because the deck is Chinese. Product terms the audience will hear spoken in English — `chip`, `repost`, `Inbox`, `Sent you` — stay English inside the Chinese copy. This follows the language rule at the top of `tiktok-presentation-outline.md`.

## Architecture

Single page, no router, no backend. One `useState` scene machine drives everything:

```js
scene: 'S0' | 'S1' | 'S2' | 'S3' | 'S5' | 'S6' | 'S7' | 'S8'
```

`S0` unattributed · `S1` idle · `S2` card open · `S3` sent · `S5` dismissed · `S6` expired · `S7` inbox · `S8` DM thread. No state library.

**`S4` (sender's phone) was removed at the author's request.** Spec §3.7 and §0.3 still describe it as the most important frame; it is deliberately out of scope now. Do not reintroduce it from the spec.

**The scene switcher is required, not polish** (§4). The largest demo risk is a viewer who opens the link, sees a TikTok clone, and never finds the feature. Panel to the left of the phone frame on desktop; a `演示` pill under 480px. Styled as tooling, not as product. It prints the seven-step demo path.

A page header sits above both, carrying the deliverable's title. It is hidden under 480px so the frame can still fill the viewport per §1.2; `CHROME_H` in `App.tsx` accounts for its height in the frame-scaling math.

Two theme worlds, and mixing them is the most likely visual error:

- **Over-video chrome** (feed, banner) — white on video, dark translucent + blur. No elevation tier.
- **Light surfaces** (`S7` inbox, `S8` DM thread) — white bg, near-black text, grey bubbles. Built from author-supplied screenshots with live overlays, not from spec §1.4's `--l-*` set.

## Stack and delivery

Vite + React + Tailwind v4, per spec §1.1. Frame is **414 × 896** logical px, radius 44, overflow hidden, scaled to fit the viewport by `useFrameScale` in [app/src/App.tsx](app/src/App.tsx).

All work lives in [app/](app/):

```bash
cd app
npm run dev       # dev server
npm run build     # tsc → vite build → scripts/pack.mjs → dist/prototype.html
npm run lint      # oxlint
```

`npm run build` ends in [app/scripts/pack.mjs](app/scripts/pack.mjs), which strips Vite's document wrapper down to the content-only fragment Artifact requires (`<title>`, inlined `<style>`, `#root`, inlined `<script>`) and **throws** if the bundle got dropped, the mount point is missing, or any external file reference survives.

The prototype ships as a **Claude Artifact** — its CSP blocks every external host, which enforces the zero-network rule structurally rather than by discipline. Publish `app/dist/prototype.html`; redeploy by calling `Artifact` with the **same file path** to keep the URL stable.

Tokens live in `@theme` in [app/src/index.css](app/src/index.css) and mirror `design.md` name-for-name, so the two stay auditable against each other.

### Verifying

Headless Chrome is the fastest way to check a change, and it is how the §6 checklist gets run. Two traps that have already produced false results here:

- **`el.click()` does not prove a control is clickable.** It dispatches straight at the node and skips hit-testing, so it succeeds happily on a button buried under an invisible overlay. That is exactly what hid the quick-reply chips being dead behind the shrunk face. Verify interactivity with `Input.dispatchMouseEvent` at the element's centre coordinates, and assert on `document.elementFromPoint(x, y)` to confirm the intended element is the one receiving it.
- **Headless Chrome clamps `innerWidth` to a 500px minimum**, so `--window-size=414,...` will not exercise the `max-[480px]` mobile branch. Drive `Emulation.setDeviceMetricsOverride` over CDP instead, or the panel will appear to leak into the mobile layout when it does not.

Any full-bleed face inside the morphing card (`absolute inset-0`) needs explicit `pointerEvents: 'none'` unless it is the active one — opacity 0 does not stop hit-testing.

## Workflow notes

- **Before any `get_design_context` call**, load the `figma:figma-design-to-code` skill — it is a mandatory prerequisite, not optional guidance. Pull tokens via `get_variable_defs`.
- **Before writing the artifact file**, load the `artifact-design` skill.
- Record every value that fell back to spec §1.4 because Figma didn't define it, and every frame built from prose because no node covered it. Flag both at handback.

## Do not build

Real video playback · any network request · comment sheet, profile, inbox, or any nav destination (the bottom nav is decoration) · C2 or C3 · haptics · a dark variant of any themed surface · anything not in the spec.

## Acceptance

Spec §6 is the checklist — Behavior, Appearance, Robustness. Walk all three sections before handing back.
