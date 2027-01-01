# CHOCHA — Technical Architecture & Repository Audit

> **Audit Scope:** Every file in the repository at the time of documentation (zero application code modified during this assignment).

---

## 1. Current Repository Inventory `[IMPLEMENTED]`

```text
/
├── .env.example                 # Template env vars (GEMINI_API_KEY, APP_URL) — unused at runtime
├── .gitignore
├── bun.lock
├── index.html                   # Google Fonts (Fraunces, Plus Jakarta Sans, IBM Plex Mono) + meta
├── metadata.json                # Name: "Nairobi Dispatch", declares unused MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API
├── package.json                 # name: "react-example", React 19, Vite 8.3, Tailwind 4.3, TS 7.0.2
├── tsconfig.json                # Strictness gaps: no strict: true explicitly set
├── vite.config.ts               # React + Tailwind v4 + custom copy-unbundled-src-assets plugin
└── src/
    ├── main.tsx                 # React createRoot mount
    ├── index.css                # Tailwind v4 @import + font classes + shake/fade keyframes
    ├── App.tsx                  # 683 lines — state machine, timer, localStorage, HUD, modals
    ├── assets/images/           # 4 × 16:9 JPGs (hero + 3 rooms)
    ├── game/
    │   ├── types.ts             # 106 lines — core unions & interfaces
    │   ├── roomsData.ts         # 497 lines — items, artifacts, 3 rooms, 20 hotspots, 10 hints
    │   └── sound.ts             # 150 lines — procedural Web Audio API synthesizer
    └── components/
        ├── TitleScreen.tsx      # 129 lines — hero, mode toggle, start/continue
        ├── GameScene.tsx        # 110 lines — 16:9 image + percentage hotspots
        ├── ArtifactModal.tsx    # 200 lines — parchment/blueprint/receipt/poster clue modal
        ├── PuzzleModals.tsx     # 1,339 lines — 10 puzzle components + NumericTumblers
        ├── ItemIcon.tsx         # 147 lines — 5 bespoke inline SVG icons
        └── VictoryScreen.tsx    # 117 lines — stats + historical summary + restart
```

### Build & Dependencies Audit (`package.json`)
| Package | Version | Actually Used in `src/`? | Recommendation |
| :--- | :--- | :---: | :--- |
| `react` / `react-dom` | `^19.0.1` | Yes | Retain. |
| `lucide-react` | `^0.546.0` | Yes | Retain. |
| `tailwindcss` / `@tailwindcss/vite` | `^4.3.3` | Yes | Retain. |
| `vite` / `@vitejs/plugin-react` | `^8.3.0` / `^6.1.1` | Yes | Retain. |
| `typescript` | `^7.0.2` | Yes (`npm run lint`) | Retain; enable `"strict": true` after checking compatibility. |
| `@google/genai` | `^2.4.0` | **No** (starter template leftover) | Leave untouched while in AI Studio template; remove if migrating standalone (no runtime AI needed). |
| `express` / `dotenv` / `@types/express` | `^4.21.2` / `^17.2.3` | **No** (no `server.ts` exists) | Unused today; only needed if Phase 4 adds a backend. |

---

## 2. Specific Bugs & Fragilities Discovered in Code Audit

| ID | File & Line(s) | Issue | Severity | Fix Target |
| :--- | :--- | :--- | :---: | :--- |
| **AUD-01** | `TitleScreen.tsx:66` vs `types.ts:26–36` | Copy advertises **`9 Tactile Puzzles`**, while `PuzzleId` & `PuzzleModals.tsx` implement **10** (because `shutter_2007` is a passive gate check). | Medium | Phase 1 |
| **AUD-02** | `App.tsx:131–133` | `setTimeExpiredOpen(true)` called *inside* `setSave` updater function — React anti-pattern (side effect in pure reducer/updater; can double-invoke in StrictMode). | Medium | Phase 1 |
| **AUD-03** | `App.tsx:286–292` | `hintsUsed` increments **every time** the user toggles the hint banner open, inflating stats when re-reading the same hint. | Medium | Phase 1 |
| **AUD-04** | `App.tsx:358` | Room switcher uses `hidden sm:flex` — players on mobile (`<640px`) **cannot revisit** unlocked rooms. | High | Phase 1 |
| **AUD-05** | `GameScene.tsx:18` | `imageFailed` boolean never resets when `room.imageUrl` changes — if Room 1 fails to load, Rooms 2 and 3 remain stuck on fallback cards. | Medium | Phase 1 |
| **AUD-06** | `App.tsx:57–76` | `loadSave()` lacks explicit `schemaVersion`, enum validation (`screen`, `mode`, `currentRoomId`), and `ItemId` filtering. Corrupted `localStorage` can crash `ITEMS[selectedItem]`. | Medium | Phase 1 |
| **AUD-07** | `PuzzleModals.tsx:1–1339` | Single **1,339-line monolith** bundling all 10 puzzles and shared widgets. Hard to test, review, or expand for new chapters. | Medium | Phase 1 |
| **AUD-08** | `PuzzleModals.tsx` (various) | `selectedItem` prop is ignored by 4 of 5 item-gated puzzles (auto-checks `inventory.includes(...)`). | Low-Med | Phase 1 |
| **AUD-09** | `PuzzleModals.tsx:952–957` | `SGR_STATIONS` lists inaccurate elevations (`Mombasa: 0 m`, `Nairobi Terminus: 1,795 m` — city altitude rather than Syokimau terminus). | Medium | Phase 1 |
| **AUD-10** | `PuzzleModals.tsx:1145–1160`, `1315+` | Arrow buttons are `h-8` (`32px`), below the `44px` mobile touch target recommendation; no keyboard digit/Enter input or modal focus trap. | Medium | Phase 1 |
| **AUD-11** | `sound.ts:2` | `muted` is not persisted across refreshes; no ambient bed or volume channel separation. | Low | Phase 1 |
| **AUD-12** | `roomsData.ts:431–439` | `drawer_2019` hotspot is static `artifact` text even though `sgr_map_2019` claims the drawer popped open with `nfc_card`. | Low-Med | Phase 1 |
| **AUD-13** | `vite.config.ts:15–29` | Relies on custom `closeBundle` copying `src/assets` to `dist/src/assets` with root-relative `/src/assets/images/...` URLs (breaks if hosted under a subpath like GitHub Pages `/chocha/` without `base` handling). | Medium | Phase 1 |
| **AUD-14** | `package.json:2` | Still named `"react-example"`, zero unit/E2E test scripts (`vitest`, `playwright`). | Low | Phase 1 |

---

## 3. Target Modular Architecture `[PROPOSED — Phases 1–3]`

Keep **React 19 + TypeScript + Vite + Tailwind v4**. Do **not** migrate to Unity, Godot, or Next.js for a 2D illustrated web mystery — the browser stack offers zero-install instant sharing, tiny bundle size, strong accessibility, and effortless cross-platform reach.

### Proposed Directory Layout
```text
src/
├── main.tsx
├── index.css
├── app/
│   ├── App.tsx                  # Thin shell & routing between adventures/screens
│   └── providers/               # AudioProvider, StorageProvider
├── engine/                      # Pure adventure engine (reusable across ALL chapters!)
│   ├── state/
│   │   ├── gameReducer.ts       # Pure reducer (no side effects inside updaters)
│   │   ├── selectors.ts         # Derived progress, active hints, puzzle unlock checks
│   │   └── migrations.ts        # Schema-versioned localStorage validator & migrator
│   ├── audio/
│   │   └── audioEngine.ts       # Ambient stems + SFX channels + persisted volume
│   ├── puzzles/
│   │   ├── dependencyGraph.ts   # Evaluates requiresFlags / requiresItems / soft-lock validator
│   │   └── registry.ts          # Maps puzzleType → React interactive component
│   └── types.ts                 # AdventureDefinition, RoomDef, EvidenceCard, EndingDef
├── content/
│   └── nairobi-dispatch/        # Self-contained Adventure #1 data pack
│       ├── index.ts
│       ├── rooms.ts
│       ├── artifacts.ts
│       ├── evidence.ts          # Phase 2 contradictions & deduction links
│       ├── endings.ts           # Phase 2 multi-ending evaluators
│       ├── hints.ts             # 3-tier hint ladders
│       └── puzzles/             # 1 file per puzzle mechanism (clean, testable!)
│           ├── ShortwaveRadio.tsx
│           ├── FlagChest.tsx
│           ├── VaultDial.tsx
│           ├── BotanicalLock.tsx
│           ├── KeypadUSSD.tsx
│           ├── SplitFlapBoard.tsx
│           ├── SgrCorridorMap.tsx
│           ├── PaceClock.tsx
│           └── ExitTurnstile.tsx
├── components/
│   ├── scene/                   # GameScene, HotspotLayer, AtmosphericOverlay
│   ├── modals/                  # BaseDialog (focus trap + Esc), ArtifactModal, EvidenceBoard
│   ├── hud/                     # TopBar, MobileRoomSheet, SatchelTray, HintDrawer
│   └── screens/                 # TitleScreen, ChapterTransition, VictoryScreen, ArchiveScreen
└── assets/                      # Static ES-imported WebP/JPG + short OGG stems
```

### Data-Driven Architecture Flow
```mermaid
flowchart LR
  Content["content/<adventureId>/*"] --> Engine["engine/state/gameReducer.ts"]
  Engine --> Deps["dependencyGraph.ts\n(Prerequisites & Item Checks)"]
  Engine --> Storage["migrations.ts\n(profile + activeRun v2)"]
  Engine --> UI["GameScene + Satchel + EvidenceBoard"]
  UI -->|dispatch action| Engine
  Engine -->|side-effect events| Audio["audioEngine.ts"]
```

---

## 4. Client-Side vs. Backend Strategy (Cost & Simplicity Discipline)

| Capability | Keep Client-Side? | Justification |
| :--- | :---: | :--- |
| Core game loop, rooms, puzzles, endings | **Yes** | Zero latency, offline-capable (PWA in Phase 2/3), $0 hosting cost. |
| Save game, achievements, collectibles, best times | **Yes** (initially) | `localStorage` + optional JSON export/import cover file solves device transfers without accounts. |
| Audio stems & room art | **Yes** (static CDN) | Cheap/free via static hosting (Cloudflare Pages / Vercel / GitHub Pages). |
| Cloud cross-device sync & player accounts | **Later (Phase 3–4 only)** | Only justified once players play multi-chapter seasons across phone & desktop. Candidate: Supabase or Firebase Auth + Firestore. |
| Leaderboards & Daily/Community Challenges | **Later (Phase 4)** | Requires thin API validation to prevent trivial `localStorage` score editing. |
| Realtime Asymmetric Co-op | **Later (Phase 4)** | WebSockets / WebRTC room codes — defer completely until single-player proves sticky demand. |

---

## 5. Performance, Mobile & Accessibility Targets
- **Asset Budget:** ≤350 KB per room image (`WebP`), ≤150 KB per ambient audio stem; preload *next* room asset silently once player solves 2 puzzles in current room.
- **Subpath-Safe Assets:** Replace root-relative `/src/assets/images/...` strings with static ES imports (`import room1963Img from './room_1963.webp'`) so Vite hashes and bundles cleanly regardless of deployment base path.
- **PWA Offline Mode (Phase 2):** Add manifest + service worker so commuters on unreliable mobile connections can finish chapters uninterrupted.
- **Accessibility Baseline (WCAG 2.1 AA):**
  - `>=44×44px` touch targets for mobile controls.
  - Proper modal focus trap + return focus to triggering hotspot on close.
  - `aria-describedby` + live region (`aria-live="polite"`) for toast notifications and puzzle error feedback.
  - Non-color-only state cues + visual equivalents for every audio clue.

---

## 6. Related Documents
- [QA & Playtest Strategy](./QA_AND_PLAYTEST_STRATEGY.md)
- [Product Roadmap](./PRODUCT_ROADMAP.md)
- [Visual & Audio Direction](./VISUAL_AND_AUDIO_DIRECTION.md)
