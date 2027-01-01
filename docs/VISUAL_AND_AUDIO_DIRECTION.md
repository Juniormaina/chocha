# CHOCHA — Visual & Audio Direction

> **Creative Target:** Warm editorial graphic-novel adventure — tactile, sunlit, deeply atmospheric, and unmistakably East African without cliché or visual noise.

---

## 1. Visual Identity `[IMPLEMENTED BASELINE]`

### Color System (60-30-10 Budget)
| Role | Hex Token | Current Usage | Evolution Guidance |
| :--- | :--- | :--- | :--- |
| **60% Dominant Frame** | `#14110F` (Warm Espresso-Obsidian) | Full-viewport framing behind 16:9 artwork | Retain — lets painted amber/indigo scenes glow like cinema stills. |
| **30% Structural UI** | `#1E1916` / `#1B1613` (Walnut Dark), `#F6EFE3` (Ivory Parchment) | Modals, satchel tray, readable letters/clues | Expand theme variants per era (blueprint cyan `#1C2833`, thermal receipt `#F8F5EE`, poster crimson/ochre). |
| **10% Accent Budget** | `#D99B3C` / `#E5B15A` (Brass Ochre) | Primary CTAs, hover rings, active tabs, selected items | Strictly reserve for interactive intent and key discoveries. |
| **Semantic Feedback** | `#1E6B43` / `#4CC98B` (Forest Green), `#B83227` / `#E57363` (Maasai Red) | Solved ticks, error shakes, low-timer alert | **Always pair color with icon + text label** (WCAG colorblind compliance). |

### Typography (2+1 Font Rule — Verified in `index.html` & `src/index.css`)
- **Display Serif:** `Fraunces` (editorial warmth, historic authority for titles, chapter cards, artifact headers).
- **UI & Body Sans:** `Plus Jakarta Sans` (clean legibility at 12–16px across desktop and mobile).
- **Tabular / Codes / Clocks:** `IBM Plex Mono` (`font-variant-numeric: tabular-nums` for dials, frequencies, timers, USSD screens).

### Illustration Style Lock (For Future Asset Commissioning / Generation)
Maintain strict consistency across future chapters:
- Straight-on wide architectural 16:9 interior framing with crisp separated prop silhouettes.
- Painterly ink-line graphic-novel aesthetic (inspired by *Broken Sword* / *Framed* / *Rusty Lake* warmth, zero glossy 3D plastic, zero cyberpunk neon, zero baked-in garish text).
- Warm physical material vocabulary: teak/mahogany wood, hammered brass, sandstone, corrugated tin, woven *kiondo* textures, terracotta clay, red Rift earth.
- **Asset Hygiene:** Convert production images to optimized `.webp` (`1600×900` @ quality ~82% + optional `2x` hero) with `.jpg` fallback to keep initial mobile load fast on Kenyan 3G/4G connections.

---

## 2. Animation & Interface Polish `[PARTIAL → PROPOSED]`

### Existing Animations (`src/index.css`)
- `animate-shake` (280ms horizontal shake on wrong puzzle input).
- `animate-soft-fade` (220ms fade + 6px rise on modals/toasts).
- Full `@media (prefers-reduced-motion: reduce)` override present.

### Proposed Motion Upgrades `[PROPOSED — Phase 1–2]`
- **Routine micro-interactions:** ≤200ms (`cubic-bezier(0.16, 1, 0.3, 1)`), strictly compositor-only (`transform`, `opacity`, `filter`).
- **Room Transition Sequence:** 1.2s–2.0s warm crossfade with a subtle centered era title card (*"December 12, 1963 · 23:48"*) — skippable on click/key.
- **Tactile Mechanical Feedback:** Rotating CSS brass dial wheel on `vault_1963`, real split-flap vertical fold animation on `board_2007`, rising lever swing on `turnstile_2019`, and subtle green LCD flicker on `phone_2007`.
- **Anti-Clutter Rule:** Zero pulsing neon hotspots, zero floating sparkle particles over active puzzles, zero arrival popups.

---

## 3. Audio Direction & Soundscapes

### Current State `[IMPLEMENTED]` (`src/game/sound.ts`)
- Pure procedural **Web Audio API** synthesizer (zero external audio files, zero bandwidth cost).
- **13 exported functions:** 2 mute helpers (`setMuted`, `isMuted`) + **11 SFX triggers** (`playInspect`, `playClick`, `playFlapClack`, `playWrong`, `playPickup`, `playUnlock`, `playVictory`, `playDTMF`, `playPhoneBoot`, `playRadioTick`, `playStadiumChime`).
- **Gaps:**
  - Zero ambient room soundscapes.
  - Zero music or recurring narrative audio motif.
  - `muted` state resets on page reload (`not persisted`).
  - No separate SFX vs. Ambience volume sliders.
  - `playRadioTick` uses sawtooth pings instead of realistic filtered white/pink radio static fading into a clear broadcast voice/melody.

### Target Soundscape Identity Per Room `[PROPOSED — Phase 1–2]`

| Room | Ambient Bed (Subtle Loop, -22dB) | Signature Diegetic Sound | Recurring Musical Motif |
| :--- | :--- | :--- | :--- |
| **1963 · Uhuru Telegraph** | Warm cricket night bed, faint wooden clock tick, distant soft wind through stone arch, occasional muted telegraph clack. | Band-pass filtered radio static resolving cleanly into a warm midnight chord chime at `1963 kHz`. | **3-note kalimba/chime phrase** (played softly on unlock). |
| **2004–2007 · Matatu Stage** | Muffled evening Nairobi street pulse, distant low diesel rumble, gentle sheet-metal warmth, rare soft matatu horn far away. | Authentic DTMF tones + classic candybar boot chime + snappy mechanical split-flap clack. | Same **3-note phrase**, rendered as a playful **2000s polyphonic ringtone**. |
| **2017–2019 · Nairobi Terminus** | Airy concrete concourse reverb, quiet distant wind over savannah glass, crisp terminal chime echo. | NFC reader beep, rhythmic stadium heartbeat build on `01:59:40`, heavy hydraulic glass door glide. | Same **3-note phrase**, broadened into a warm **orchestral/marimba dusk chord**. |

### Audio Engineering & Bandwidth Discipline
- Use **hybrid Web Audio + compressed short looping OGG/MP3 stems** (`≤150KB` each, lazy-loaded per room) so total page weight stays tiny on mobile data.
- Respect browser autoplay policies (unlock `AudioContext` on first click of **Start Escape** / **Continue**).
- Always provide **visual caption strips / waveforms** for puzzle-critical audio cues.
- Persist `muted`, `ambienceVolume`, and `sfxVolume` in `localStorage` profile state.

---

## 4. UI & HUD Ergonomics `[PROPOSED]`

- **Framing:** Keep the 16:9 room scene as the undisputed focal hero (occupying ~70–75% of desktop viewport height).
- **Zero-Pill Restraint:** Unboxed metadata separated by `·`, clean hairline borders (`rgba(224,189,134,0.16)`), no capsule badge clutter.
- **Mobile Layout (`320px–768px`):**
  - Provide a compact **Room Switcher button/sheet** on mobile (currently hidden via `hidden sm:flex`).
  - Optional **"Landscape Recommended"** non-blocking inline tip on narrow portrait phones while still keeping portrait fully playable with pinch/scroll zoom or stacked inspect controls!
  - Minimum `44px × 44px` touch targets on all puzzle buttons (currently up/down arrow buttons in `SplitFlapPuzzle`, `PaceClockPuzzle`, and `NumericTumblers` are `h-8` = `32px`, below mobile touch comfort — upgrade to `h-11`).

---

## 5. Related Documents
- [World & Level Design](./WORLD_AND_LEVEL_DESIGN.md)
- [Technical Architecture](./TECHNICAL_ARCHITECTURE.md)
- [QA & Playtest Strategy](./QA_AND_PLAYTEST_STRATEGY.md)
