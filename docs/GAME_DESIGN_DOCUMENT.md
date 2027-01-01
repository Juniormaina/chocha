# CHOCHA — Game Design Document (GDD)

> **Legend used throughout this document:**  
> `[IMPLEMENTED]` = exists today in the audited codebase.  
> `[PROPOSED]` = future design specification — not yet coded.

---

## 1. High Concept & Core Loop

**Nairobi Dispatch** (first adventure under the proposed **CHOCHA** umbrella) is a 2D illustrated point-and-click mystery-escape game played in a browser on desktop, tablet, and mobile.

### Current Loop `[IMPLEMENTED]`
```text
Observe 16:9 Room → Click Hotspot → Read Artifact Clue OR Open Mechanism Modal
       ↑                                                        ↓
Unlock Next Room ← Use Recovered Item / Enter Code ← Solve Puzzle & Receive Audio Feedback
```

### Evolved Core Loop `[PROPOSED — Phases 1–2]`
```text
Observe Rich Scene → Spot Anomalies & Hidden Compartments → Collect Items & Evidence
       ↑                                                               ↓
Cross-Era Realization ← Connect Contradictions on Case Board ← Manipulate Tactile Mechanisms
       ↑                                                               ↓
Multiple Outcomes / Secret Epilogue ← Unlock Main Path OR Optional Deep-Cut Mystery
```

---

## 2. Game State Machine & Session Modes

### Current Modes `[IMPLEMENTED]` (`src/game/types.ts`, `src/App.tsx`)
- **Screens:** `TITLE_MENU` | `PLAYING` | `VICTORY`.
- **Modes:**
  - `relaxed`: Counts elapsed time upward with no failure state.
  - `timed`: Counts down from `TIMED_LIMIT_SECONDS = 1200` (20 minutes). On expiration, opens an inline `"Dawn Has Broken"` modal offering **Keep Exploring** (switches mode to `relaxed`) or **Restart Run**.
- **Persistence:** Saved automatically to `localStorage` under `nairobi_dispatch_save_v1` (see fragility audit in [Technical Architecture](./TECHNICAL_ARCHITECTURE.md)).

### Proposed Modes `[PROPOSED]`
- **Standard Investigation (Default):** Relaxed pacing, optional progressive hints, full Evidence Board, multiple endings unlocked.
- **Timed Dispatch (Challenge Mode):** 25–35 min countdown calibrated via real playtests (current 20-min limit is uncalibrated) with separate leaderboard/local best time and badge for zero-hint clears.
- **Master Archivist / New Game+ (Phase 2–3):** Unlocks after first completion; disables automatic outline affordances, adds 1–2 concealed cross-era cipher layers and alternative correspondence revealing the hidden truth behind the main story.

---

## 3. Player Verbs & Interactions

| Verb | Status | Current Behaviour | Proposed Evolution |
| :--- | :--- | :--- | :--- |
| **Inspect** | `[IMPLEMENTED]` | Click artifact hotspot → opens `ArtifactModal` card. | Add **multi-angle / flip-over inspection** (e.g., turn calendar sheet, inspect back of map frame for hidden note). |
| **Manipulate** | `[IMPLEMENTED]` | Click puzzle hotspot → opens modal widget (`PuzzleModals.tsx`). | Replace repetitive `NumericTumblers` with physical gestures: rotate brass dial, drag cassette/cable, slide panel, tap rhythm. |
| **Collect & Equip** | `[PARTIAL]` | Items auto-appear in `Satchel` when puzzle solves. `selectedItem` exists in `App.tsx`, but only `FlagChestPuzzle` (`line 383`) reads it for helper text; the other 4 item-gated puzzles bypass it via `inventory.includes(...)`. | Make item usage intentionally tactile: drag or click-to-use on **world hotspots** or close-up sockets, plus **item-on-item combination** (e.g., lens + torn slip). |
| **Compare / Deduce** | `[PROPOSED]` | None. Players keep clues in memory or reopen artifacts one by one. | **Evidence Board / Case Journal** allowing side-by-side comparison, linking contradictions, and logging theories. |
| **Revisit** | `[PARTIAL]` | Desktop room switcher allows jumping back to unlocked rooms (`hidden sm:flex` hides it on mobile). | Unified accessible room navigator across desktop + mobile; returning to earlier rooms after discovering later clues triggers **new realization states**. |
| **Ask for Help** | `[PARTIAL]` | Single-tier `Lightbulb` banner shows next unsolved room hint. Bug: increments `hintsUsed` every toggle open. | **3-tier progressive hint ladder**: Nudge → Location/Connection → Direct Solution, charging stats cleanly once per new tier revealed. |

---

## 4. Exact Audit of Current Content (`Nairobi Dispatch` v0 prototype)

### Discrepancy Resolution: "9 Tactile Puzzles" vs. 10 Implementations

`TitleScreen.tsx` (line 66) displays **`9 Tactile Puzzles`**. However, `src/game/types.ts` (lines 26–36) declares **10 `PuzzleId` values**, and `src/components/PuzzleModals.tsx` renders **10 distinct components**:

| Room | `PuzzleId` | Implemented Mechanism | Gate Type | Count Note |
| :--- | :--- | :--- | :--- | :--- |
| 1 (`1963`) | `radio_1963` | Shortwave analog slider (`1900–2000 kHz`, target `1963`) | Cipher/Tune | Puzzle 1 |
| 1 (`1963`) | `chest_1963` | 3 cycling color bands (`Black/Red/Green`) + `flag_seal` socket | Item + Color Order | Puzzle 2 |
| 1 (`1963`) | `vault_1963` | `vault_key` insert + 4-digit `NumericTumblers` (`1212`) | Item + Code Exit | Puzzle 3 |
| 2 (`2004–2007`) | `cabinet_2007` | 4-digit `NumericTumblers` (`2004`) | Code Lock | Puzzle 4 |
| 2 (`2004–2007`) | `phone_2007` | `phone_battery` insert + DTMF keypad (`*334#`, PIN `2007`) | Item + Multi-step USSD | Puzzle 5 |
| 2 (`2004–2007`) | `board_2007` | 3-column split-flap route selectors (`046 · 111 · 033`) | Pattern Match | Puzzle 6 |
| 2 (`2004–2007`) | `shutter_2007` | Status checklist requiring `board_2007_solved` + `stage_key` | **Pure Gate Check** | **10th component** (counted as part of Room 2 exit rather than a puzzle in marketing copy) |
| 3 (`2017–2019`) | `sgr_map_2019` | 4-button ordered sequence (`Mombasa → Voi → Mtito Andei → Nairobi`) | Spatial Ordering | Puzzle 7 |
| 3 (`2017–2019`) | `pace_clock_2019` | 3-column stepper (`01 : 59 : 40`, seconds step by 5) | Numeric Lock | Puzzle 8 |
| 3 (`2017–2019`) | `turnstile_2019` | `pace_clock_2019_solved` + `nfc_card` tap + 4-digit `NumericTumblers` (`2017`) | Multi-gate + Code Exit | Puzzle 9 |

**Recommended Fix (Phase 1):** Either update copy accurately to **"10 Interactive Mechanisms"** or fold `shutter_2007` into a direct physical world-interaction on the shutter keyhole when `stage_key` is used (removing the passive checklist modal), while genuinely deepening the remaining puzzles so all 9 feel unforgettable.

---

## 5. Five-Question Evaluation of Proposed Core Features

| Feature | 1. Player Desire Addressed | 2. Experience Improvement | 3. Complexity | 4. Needed for Phase 1 Launch? | 5. How We Test Success |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Fix Hint Ladder & `shutter_2007` / `selectedItem` bugs** | Fairness, frustration avoidance, tactile credibility. | Eliminates dead clicks, inflated hint counts, and misleading UI copy. | Low | **Yes (Phase 1)** | Zero broken states in playtest; <10% players stuck >3 min per puzzle. |
| **Cross-Era Recurring Mystery Layer** | "Wait — I recognize this!" thrill; reason to care beyond locks. | Turns 3 disconnected rooms into one cohesive thriller. | Medium (writing + state flags) | **Phase 1 light seed, Phase 2 full** | >70% playtesters accurately recall/describe the recurring mystery thread unprompted. |
| **Evidence Board / Case Journal** | Feeling like a sharp detective without opening Notepad. | Centralizes discovered docs, lets players link contradictions & revisit clues cleanly. | Medium-High | No (**Phase 2**) | >60% players open journal ≥2 times per room; lower hint reliance on deduction puzzles. |
| **Multiple Endings & Optional Secrets** | Rewarding curiosity & giving players stories to compare. | Creates replayability and word-of-mouth buzz. | Medium | No (**Phase 2**) | ≥30% playtesters search for missed clues or discuss alternate ending paths. |
| **Environmental Soundscapes & Dynamic Audio** | Immersion and sense of place in Nairobi. | Instant emotional elevation without heavy graphics cost. | Low-Medium | **Yes (Phase 1)** | Playtesters mention atmosphere/mood spontaneously in feedback survey. |
| **Asymmetric Co-op / Leaderboards** | Playing and competing with friends. | Social virality and repeat runs. | High (backend/realtime) | No (**Phase 4**) | Validated only after single-player completion & retention targets hit. |

---

## 6. AI Usage Assessment
We explicitly evaluate whether generative AI runtime features belong in CHOCHA:
- **Decision: Do NOT add runtime LLM chatbots or AI puzzle generators.**
  - Deterministic, hand-crafted clues guarantee fairness, historical accuracy, zero hallucinations, zero API costs, offline resilience, and instant responsiveness.
  - Using AI during *development* for concept art exploration or QA brainstorming is distinct from runtime gameplay dependencies — all shipped historical facts and puzzle solutions must remain human-authored and verified.

---

## 7. Related Documents
- [Puzzle Design Guidelines](./PUZZLE_DESIGN_GUIDELINES.md)
- [Gameplay Systems](./GAMEPLAY_SYSTEMS.md)
- [Narrative Bible](./NARRATIVE_BIBLE.md)
- [Product Roadmap](./PRODUCT_ROADMAP.md)
