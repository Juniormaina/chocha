# CHOCHA — Technical Architecture & Repository Audit

> **Audit Scope:** Verified directly against the workspace source files (no application code modified).  
> **Status Labels:** `[IMPLEMENTED]` · `[PARTIAL]` · `[PROPOSED]` · `[NEEDS VERIFICATION]`

---

## 1. Current Repository Inventory `[IMPLEMENTED]`

```text
/
├── .env.example                 # Template env vars (GEMINI_API_KEY, APP_URL) — unused at runtime
├── .gitignore
├── bun.lock
├── index.html                   # Fonts (Fraunces, Plus Jakarta Sans, IBM Plex Mono) + metadata
├── metadata.json                # Name: "Nairobi Dispatch"; declares unused MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API
├── package.json                 # name: "react-example", version: "0.0.0"
├── tsconfig.json                # Note: does not explicitly enable "strict": true
├── vite.config.ts               # 51 lines — React, Tailwind v4, copy-unbundled-src-assets plugin
└── src/
    ├── main.tsx                 # React createRoot mount
    ├── index.css                # 77 lines — Tailwind v4 @import + fonts + shake/fade keyframes
    ├── App.tsx                  # 683 lines — state machine, timer, localStorage, HUD, modals
    ├── assets/images/           # 4 × 16:9 JPGs (hero + 3 rooms)
    ├── game/
    │   ├── types.ts             # 106 lines — unions & interfaces
    │   ├── roomsData.ts         # 497 lines — 5 items, 10 artifacts, 3 rooms, 20 hotspots, 10 hints
    │   └── sound.ts             # 150 lines — Web Audio API (13 exported functions: 2 mute helpers + 11 SFX)
    └── components/
        ├── TitleScreen.tsx      # 129 lines — hero, mode toggle, start/continue
        ├── GameScene.tsx        # 110 lines — 16:9 image + percentage-positioned hotspots
        ├── ArtifactModal.tsx    # 200 lines — parchment/blueprint/receipt/poster clue viewer
        ├── PuzzleModals.tsx     # 1,339 lines — 10 puzzle components + shared NumericTumblers
        ├── ItemIcon.tsx         # 147 lines — 5 bespoke inline SVG icons
        └── VictoryScreen.tsx    # 117 lines — stats + historical summary + restart
```

### Exact Verified Content Counts
- **Rooms:** 3 (`room_1963`, `room_2007`, `room_2019`)
- **Hotspots:** 20 total (`hs_1963_`: 7 · `hs_2007_`: 8 · `hs_2019_`: 5)
- **Puzzle IDs / Components:** 10 (`radio_1963`, `chest_1963`, `vault_1963`, `cabinet_2007`, `phone_2007`, `board_2007`, `shutter_2007`, `sgr_map_2019`, `pace_clock_2019`, `turnstile_2019`)
- **Inventory Items:** 5 (`flag_seal`, `vault_key`, `phone_battery`, `stage_key`, `nfc_card`)
- **Artifacts / Clues:** 10 (`calendar_1963`, `map_1963`, `papers_1963`, `banner_1963`, `seedlings_2007`, `leaf_print_2007`, `matatu_panel_2007`, `receipt_2007`, `runner_poster_2019`, `drawer_2019`)
- **Hint Steps (`flagMissing`):** 10 total (Room 1: 3 · Room 2: 4 · Room 3: 3)
- **Sound Exports (`src/game/sound.ts`):** 13 (`setMuted`, `isMuted`, `playInspect`, `playClick`, `playFlapClack`, `playWrong`, `playPickup`, `playUnlock`, `playVictory`, `playDTMF`, `playPhoneBoot`, `playRadioTick`, `playStadiumChime`)

### Dependencies Audit (`package.json`)
| Package | Version | Used in `src/`? | Action |
| :--- | :--- | :---: | :--- |
| `react` / `react-dom` | `^19.0.1` | Yes | Retain. |
| `lucide-react` | `^0.546.0` | Yes | Retain. |
| `tailwindcss` / `@tailwindcss/vite` | `^4.3.3` | Yes | Retain. |
| `vite` / `@vitejs/plugin-react` | `^8.3.0` / `^6.1.1` | Yes | Retain. |
| `typescript` | `^7.0.2` | Yes (`npm run lint`) | Retain; evaluate enabling `"strict": true`. |
| `@google/genai` | `^2.4.0` | **No** | Unused starter template dependency; keep inside template or remove on standalone export (`D-12`). |
| `express` / `dotenv` / `@types/express` | `^4.21.2` / `^17.2.3` / `^4.17.21` | **No** | No `server.ts` exists; defer backend until actual justified need. |

---

## 2. Verified Audit Findings (`AUD-01`–`AUD-15`)

| ID | Exact File & Line(s) | Finding | Severity |
| :--- | :--- | :--- | :---: |
| **AUD-01** | `TitleScreen.tsx:66` vs `types.ts:26–36` | Copy advertises **`9 Tactile Puzzles`**, while `PuzzleId` & `PuzzleModals.tsx` implement **10** (`shutter_2007` is a two-condition exit gate). | Medium |
| **AUD-02** | `App.tsx:131–133` | Calls `setTimeExpiredOpen(true)` *inside* the `setSave` updater callback — React purity anti-pattern (can double-invoke under StrictMode). | Medium |
| **AUD-03** | `App.tsx:286–292` | `hintsUsed` increments **every time** the hint banner is toggled open, inflating the counter when re-reading the same hint. | Medium |
| **AUD-04** | `App.tsx:358` | Room switcher `<nav>` has `hidden sm:flex` — mobile players (`< 640px`) cannot revisit unlocked rooms. | High |
| **AUD-05** | `GameScene.tsx:18` | `imageFailed` state is not reset when `room.imageUrl` changes — one failed room image locks subsequent rooms on fallback cards. | Medium |
| **AUD-06** | `App.tsx:57–76` | `loadSave()` lacks explicit `schemaVersion`, enum validation (`screen`, `mode`, `currentRoomId`), and `ItemId` sanitization; corrupt JSON values could crash `ITEMS[selectedItem]`. | Medium |
| **AUD-07** | `PuzzleModals.tsx` (1,339 lines) | Single monolith holds all 10 puzzles and `NumericTumblers`. Harder to test, review, and expand. | Medium |
| **AUD-08** | `PuzzleModals.tsx:383` & props | Only `FlagChestPuzzle` reads `selectedItem` (solely for helper copy). `vault_1963`, `phone_2007`, `shutter_2007`, and `turnstile_2019` auto-check `inventory.includes(...)`. | Low-Med |
| **AUD-09** | `PuzzleModals.tsx:952–957` | `SGR_STATIONS` lists `Mombasa Terminus: 0 m` and `Nairobi Terminus: 1,795 m` (city elevation rather than Syokimau terminus). See `SRC-08`. | Medium |
| **AUD-10** | `PuzzleModals.tsx:848, 859, 1148, 1159, 1319, 1330` | Up/down arrow buttons are `h-8` (`32px`, below `44px` mobile touch target comfort). Modals lack focus traps, focus restoration, and keyboard digit/Enter input. | Medium |
| **AUD-11** | `sound.ts:2` | `muted` resets on page reload (not saved in `localStorage`); no ambient beds, music motif, or separate SFX/Ambience volumes. | Low |
| **AUD-12** | `roomsData.ts:431–439` | `hs_2019_drawer` stays a static `artifact` hotspot even though solving `sgr_map_2019` grants `nfc_card` with copy claiming the drawer popped open. | Low-Med |
| **AUD-13** | `vite.config.ts:15–29` | Relies on custom `closeBundle` copying `src/assets` to `dist/src/assets` with root-relative `/src/assets/images/...` URLs; fragile for subpath hosting (e.g., `/chocha/` on GitHub Pages) and skips Vite asset hashing. | Medium |
| **AUD-14** | `package.json:2, 6–12` | Package name is still `"react-example"`; zero unit (`Vitest`) or E2E (`Playwright`) scripts configured. | Low |
| **AUD-15** | `ArtifactModal.tsx:41–52` | Simplified Kenyan flag SVG draws black/white/red/white/green bands and a black oval shield, **omitting the two crossed white spears** required by the Constitution's Second Schedule (`SRC-03`). | Medium |

---

## 3. Why Stay on React + TypeScript + Vite?

**Do NOT migrate frameworks.** For a 2D illustrated point-and-click web mystery with a limited budget:
- React + TypeScript + Vite delivers tiny bundles, zero-install browser sharing, straightforward accessibility semantics (`<button>`, `aria-label`, focus management), and $0 static hosting options.
- Moving to Unity, Godot, or Next.js would add massive build/hosting/loading overhead without solving any real bottleneck in the current prototype.

---

## 4. Proposed Modular Evolution `[PROPOSED]`

Grow incrementally from the existing files — refactor **when starting Milestone 2**, not prematurely:

```text
src/
├── main.tsx
├── index.css
├── app/App.tsx                  # Thin shell + modals + live region
├── engine/
│   ├── state/
│   │   ├── gameReducer.ts       # Pure transitions (zero side effects inside updaters)
│   │   ├── selectors.ts         # Derived hints, unlocks, progress counts
│   │   └── migrations.ts        # Schema-versioned validator splitting profile vs activeRun
│   ├── audio/audioEngine.ts     # Web Audio SFX + optional compressed ambient loop + persisted prefs
│   └── puzzles/dependencyGraph.ts # Prerequisite & soft-lock validator
├── content/nairobi-dispatch/    # Self-contained Case 01 data & per-puzzle modules
│   ├── rooms.ts
│   ├── artifacts.ts
│   ├── hints.ts
│   └── puzzles/                 # 1 small file per mechanism
└── components/                  # BaseDialog (focus trap), GameScene, SatchelTray, MobileRoomSheet
```

### Asset & Deployment Recommendations
- Convert shipped room art from `.jpg` to `.webp` (`1600×900`, quality ~82%) with `.jpg` fallback via standard **ES imports** (`import room1963 from './room_1963.webp'`) so Vite bundles/hashes cleanly on both root domains and subpath hosts (e.g., GitHub Pages).
- Remove reliance on `copy-unbundled-src-assets` in `vite.config.ts` once all asset URLs use ES imports.
- Keep **no backend** until cross-device sync or verified leaderboards are actually demanded after public release. Optional JSON export/import of saves covers backup needs at $0 cost.

---

## 5. Related Documents
- [QA & Playtest Strategy](./QA_AND_PLAYTEST_STRATEGY.md)
- [Product Roadmap](./PRODUCT_ROADMAP.md)
- [Visual & Audio Direction](./VISUAL_AND_AUDIO_DIRECTION.md)
