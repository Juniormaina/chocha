# CHOCHA — Gameplay Systems Specification

> **Legend:** `[IMPLEMENTED]` = exists in repo today. `[PROPOSED]` = future Phase 1–4 system.

---

## 1. Inventory & Item Interaction System

### Current State `[IMPLEMENTED]` (`src/App.tsx`, `src/components/PuzzleModals.tsx`)
- Flat `inventory: ItemId[]` and `usedItems: ItemId[]` arrays in `SaveData`.
- 5 items total (`flag_seal`, `vault_key`, `phone_battery`, `stage_key`, `nfc_card`), rendered in a docked bottom `Satchel` tray with bespoke SVG icons (`ItemIcon.tsx`).
- **Known UX Gap:** Selecting an item highlights it and displays `shortNote`, but **no puzzle enforces item selection** — clicking `"Insert Seal"`, `"Insert Key"`, `"Fit Battery"`, or `"Tap Card"` succeeds automatically via `inventory.includes(...)`.

### Proposed Evolution `[PROPOSED — Phase 1 & 2]`
1. **Intentional Item Use (Two Accessible Paths):**
   - *Path A (Classic):* Select item in Satchel → click target hotspot or socket inside close-up modal to apply it.
   - *Path B (Low-Friction):* Clicking an empty socket directly opens a subtle prompt showing matching Satchel items (prevents frustrating "pixel/verb hunting" on mobile).
2. **Item Inspection & Flip:** Double-clicking or clicking an `"Examine"` icon on a Satchel item opens a full-size rotating/flip-over card revealing hidden engravings (e.g., flipping the `flag_seal` reveals initials `"M.W. 1963"`!).
3. **Item Combination (Phase 2):** Pure declarative recipe table (`ITEM_COMBINATIONS`), e.g. `torn_map_left + torn_map_right → complete_corridor_map`.

---

## 2. Detective Evidence Board / Case Journal `[PROPOSED — Phase 2]`

> **Critical Constraint:** Must feel **exciting and tactile**, never like filling out a spreadsheet.

### Core Structure (3 Lightweight Tabs)
1. **Clues & Documents:** Automatic gallery of every discovered artifact/note — filterable by era (`All`, `1963`, `2007`, `2019`). Players never have to revisit a room solely to re-read a date.
2. **People & Timeline:** Visual horizontal timeline showing real historical anchors above and fictional character actions/quotes below — automatically highlighting **Contradictions** when two entries conflict!
3. **Connections (The Fun Part):** Simple snap-together pinboard where players link **2 evidence cards** to form a **Deduction** (e.g., link *Calendar `M.W.`* + *Sticky Note `M.W.`* → unlocks Theory: *"Same courier operated across 44 years"*).

### Anti-Tedium Rules
- Auto-pins discovered artifacts — zero manual copy-pasting required.
- Optional **Theory Links** reward bonus story reveals and the **True Ending**, never gating the casual main escape path until a player deliberately plays a deduction-heavy chapter.
- Max 15–20 crisp cards per adventure so the board stays readable on phones and tablets.

---

## 3. Hint System

### Current State `[IMPLEMENTED]`
- Single button (`Lightbulb`) toggles an inline hint banner showing the first `HintStep` whose `flagMissing` is unset.
- **Known Bug (`App.tsx` lines 286–292):** `hintsUsed` increments **every time the banner is opened**, inflating the count if a player closes and re-opens the same hint.

### Proposed 3-Tier Hint Ladder `[PROPOSED — Phase 1]`
- Track `revealedHintTiers: Record<string, 1 | 2 | 3>` keyed by puzzle/objective ID.
- Re-opening an already-unlocked hint tier is **free** (never double-counts).
- **Tier 1 (Nudge — Subtle):** Points eyes to an overlooked clue or anomaly.
- **Tier 2 (Method — Logic):** Explains how two pieces connect.
- **Tier 3 (Direct — Unblock):** Reveals the exact code/order clearly so nobody abandons the game.
- Optional **Zero-Hint Honour Mark** on the Victory Card for bragging rights (never shames players who used hints).

---

## 4. Collectibles & Hidden Discoveries `[PROPOSED — Phase 2]`

| Collectible Type | Example in *Nairobi Dispatch* | Reward |
| :--- | :--- | :--- |
| **Acacia Seals (3 Hidden Stamps)** | Behind 1963 radio speaker backplate, under 2007 middle pot saucer, engraved on 2019 plaque hinge. | Unlocks **Secret Epilogue Card** ("The Fourth Envelope"). |
| **Cultural Postcards (6 Optional)** | Short, punchy illustrated notes honoring everyday Nairobi life (e.g., *Matatu artwork*, *Kenya's first telegraph lines*, *Green Belt nurseries*). | Populates permanent **Archive Gallery** across playthroughs. |
| **Recorded Voice/Audio Fragments** | Short ambient/chime keepsakes playable from the Journal. | Deepens atmospheric reward. |

---

## 5. Branching Outcomes & Alternate Endings `[PROPOSED — Phase 2]`

At the climax of **Nairobi Dispatch** (Room 3), the player's discoveries determine which ending envelope opens:

| Ending | Requirement | Narrative Outcome |
| :--- | :--- | :--- |
| **1. Standard Dispatch** | Escape all 3 rooms normally. | You catch the evening train and deliver the sealed envelope safely — the mystery of *"The Night Clerk"* remains enticingly open. |
| **2. The Redacted Truth** | Uncover at least 2 contradiction links on the Evidence Board + press the secondary override lever. | Reveals *why* Director Ndegwa locked the rooms — opening a cliffhanger lead toward **Case 02 (The Lamu Ledger)**. |
| **3. The Fourth Envelope (True / Secret Ending)** | Find all **3 Acacia Seals** + link the `M.W.` timeline contradiction + enter the hidden meta-frequency. | Unlocks Muthoni's final midnight broadcast, closing the 56-year mystery with emotional payoff and unlocking **Master Archivist Mode**. |

---

## 6. Achievements & Replayability `[PROPOSED — Phase 2]`

Stored client-side in persistent `profile` state (separate from active `run` save so restarting never erases achievements!):

- **First Light:** Complete *Nairobi Dispatch*.
- **Sharp Eyes:** Finish with zero `Outline clickable objects` activations.
- **Pure Deduction:** Complete a room without unlocking Tier 2 or Tier 3 hints.
- **Keepers of Memory:** Collect all 3 hidden Acacia Seals.
- **No Human Is Limited:** Clear Timed Dispatch Mode under **15:00** (or calibrated target post-playtest).
- **The Night Clerk's Equal:** Unlock the True Ending.
- **Full Archive:** Read every optional cultural postcard.

---

## 7. Progression & Save Separation `[PROPOSED]`

Split current monolithic `localStorage` object (`nairobi_dispatch_save_v1`) into two clean scopes:
1. **`profile` (Persistent across runs):** `achievements`, `unlockedEndings`, `collectiblesFound`, `bestTimedSeconds`, `audioPrefs` (`muted`, `ambientVolume`, `sfxVolume`), `accessibilityPrefs` (`highContrastOutlines`, `reducedMotionOverride`, `fontScale`).
2. **`activeRun` (Reset on Restart):** `adventureId`, `mode`, `currentRoomId`, `unlockedRooms`, `inventory`, `usedItems`, `flags`, `evidenceLinks`, `revealedHintTiers`, `elapsedSeconds`.

---

## 8. Social & Future Systems (Phase 4 — Deferred)
- Shareable **spoiler-free completion card** (canvas/PNG or copyable text card with time, ending icon, seals found — **zero server required**, could actually ship late Phase 2!).
- Asymmetric 2-player co-op mode (Player A holds `1963` view, Player B holds `2007/2019` view, relaying clues over voice/chat — modeled after the proven success of *The Past Within* / *Keep Talking and Nobody Explodes*).
- Verified community speedrun leaderboards (requires lightweight backend + anti-cheat validation).

---

## 9. Related Documents
- [Game Design Document](./GAME_DESIGN_DOCUMENT.md)
- [Technical Architecture](./TECHNICAL_ARCHITECTURE.md)
- [Product Roadmap](./PRODUCT_ROADMAP.md)
