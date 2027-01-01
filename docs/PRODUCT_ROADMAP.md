# CHOCHA — Phased Product Roadmap

> **Planning Principle:** Phases are gated by **Definition of Done**, not arbitrary calendar deadlines. Solo or lean-team velocity stays sustainable by shipping tight, complete slices rather than sprawling unfinished systems.

```text
Phase 0 (Foundation) ──→ Phase 1 (Make Nairobi Dispatch Exceptional)
                              │
                              ▼
                     Phase 2 (The Deeper Mystery)
                              │
                              ▼
                     Phase 3 (Expand the Universe)
                              │
                              ▼
                     Phase 4 (Social & Distribution)
```

---

## Phase 0 — Foundation & Validation *(Current Step)*

- **Objectives:** Audit the existing codebase, formalize product vision & brand decisions, verify core historical facts, and align architecture before writing new features.
- **Deliverables / Features:**
  - Full repository audit (`AUD-01` through `AUD-14` documented).
  - Complete 14-document blueprint in `docs/`.
  - Founder sign-off on brand identity (`CHOCHA` vs `Nairobi Dispatch`), core MacGuffin, and target platform priorities ([Decisions & Open Questions](./DECISIONS_AND_OPEN_QUESTIONS.md)).
- **Dependencies:** None.
- **Estimated Complexity:** Low (documentation & planning).
- **Risks:** Analysis paralysis delaying actual player testing.
- **Definition of Done:** Founder approves `DECISIONS_AND_OPEN_QUESTIONS.md` P0 items and greenlights Phase 1 backlog.
- **Explicitly Deferred:** Any application code edits, new art generation, backend setup, multiplayer.

---

## Phase 1 — Make *Nairobi Dispatch* Exceptional

- **Objectives:** Fix every real audit bug, elevate puzzle variety and atmosphere across the existing 3 rooms, verify historical accuracy, and deliver a polished, mobile-friendly, replayable standalone game ready for real player testing.
- **Features & Tasks:**
  1. **Bug & Copy Fixes (`AUD-01`–`AUD-06`, `AUD-09`, `AUD-12`, `AUD-13`):**
     - Reconcile `"9 Tactile Puzzles"` vs. `10` mechanisms (fold `shutter_2007` checklist into tactile shutter lock OR update copy accurately).
     - Fix `hintsUsed` inflation bug + implement **3-tier hint ladder** (Nudge → Method → Direct).
     - Fix `setTimeExpiredOpen` side effect inside state updater; migrate `App.tsx` to pure `gameReducer.ts` + schema-versioned `localStorage` (`profile` vs `activeRun`).
     - Add **mobile Room Switcher** (remove `hidden sm:flex` deadlock).
     - Reset `imageFailed` on room change; switch to ES-imported WebP/JPG assets (subpath-safe).
     - Correct SGR station elevations, Jamhuri/Uhuru 1963/1964 wording, and March 6, 2007 M-Pesa copy (with brief archival note on STK vs `*334#`).
     - Make `drawer_2019` an actual unlocked compartment holding `nfc_card`.
  2. **Modular Refactor (`AUD-07`):** Split 1,339-line `PuzzleModals.tsx` into 1 file per puzzle under `src/content/nairobi-dispatch/puzzles/` + reusable `BaseDialog` with focus trap & keyboard support.
  3. **Puzzle & Affordance Polish:**
     - Upgrade `NumericTumblers` arrow hit targets (`h-8` → `h-11` / ≥44px) + add keyboard digit/Enter input.
     - Enforce intentional item use (Path A select-to-use + Path B low-friction socket picker).
     - Add 1 tactile/deduction upgrade per room so players aren't just transcribing printed 4-digit codes (e.g., rotary phone detail in 1963, visual split-flap fold in 2007, separate lever pull in 2019).
  4. **Living Atmosphere & Audio:**
     - Persist mute + add subtle Web Audio/compressed looping ambient beds per room + recurring 3-note chime motif.
     - Add subtle flag-driven visual prop overlays (glowing radio needle, live `046 · 111 · 033` board, glowing `01:59:40` clock face).
     - Add chapter transition cards between rooms.
  5. **Automated Test Baseline:** Add Vitest unit tests for reducer, save migrations, dependency graph, and zero-soft-lock verification.
- **Dependencies:** Phase 0 brand/copy decisions (`D-01`, `D-03`).
- **Estimated Complexity:** Medium.
- **Risks:** Scope creep into Evidence Board too early; asset regression when splitting components.
- **Definition of Done:** Zero critical/high bugs, `tsc --noEmit` + `vite build` + unit tests green, playable start-to-finish on desktop + mobile (`375px` width), **5–8 external first-time playtesters** complete the game with median completion 15–30 min and ≥4/5 enjoyment rating.
- **Explicitly Deferred:** Evidence Board UI, multiple endings, new chapters, accounts/cloud saves, multiplayer.

---

## Phase 2 — Introduce the Deeper Mystery

- **Objectives:** Transform *Nairobi Dispatch* from a polished 3-room escape into a **memorable, talk-worthy mystery** players investigate and replay.
- **Features:**
  - **Recurring Characters & Correspondence:** Muthoni (`M.W.`), Tariq, and Director Ndegwa woven across all 3 eras via layered notes, conflicting accounts, and foreshadowed twists.
  - **Detective Evidence Board / Case Journal:** Auto-pinned clues, era filters, horizontal contradiction timeline, and optional snap-together **Theory Links**.
  - **Hidden Discoveries & Collectibles:** 3 hidden Acacia Seals, 6 optional cultural postcards, multi-angle/flip-over inspection on key items/artifacts.
  - **Multiple Endings (3 total):** *Standard Dispatch*, *The Redacted Truth*, and *The Fourth Envelope (Secret True Ending)*.
  - **Persistent Profile & Achievements:** 7+ achievements + Archive Gallery + **Spoiler-Free Share Card** (client-side generated PNG/text).
  - **PWA Offline Support:** Web App Manifest + Service Worker for reliable commuter/mobile play.
- **Dependencies:** Phase 1 refactored engine + playtest validation of pacing.
- **Estimated Complexity:** Medium-High.
- **Risks:** Narrative exposition bloating puzzle pace; Evidence Board feeling overwhelming on small phones.
- **Definition of Done:** Playtesters organically notice ≥1 cross-era contradiction, ≥30% pursue optional secrets on replay, mobile journal remains crisp and readable at `375px`, zero soft-locks across all 3 endings.
- **Explicitly Deferred:** New adventures/art packs, backend accounts, leaderboards, co-op.

---

## Phase 3 — Expand the Adventure Universe

- **Objectives:** Prove CHOCHA is a **repeatable anthology engine** by shipping a second full adventure pack reusing the exact `src/engine/` core.
- **Features:**
  - **Case 02 (Pick 1 candidate after audience validation):** *The Lamu Ledger* (coastal maritime) **or** *Rift Line 1901* (railway survey) **or** *Karura Zero* (highland forest conservation).
  - **New Puzzle Archetypes:** Celestial/compass alignment, UV/filter lens overlay, audio-pattern matching (with visual strip), physical weight balancing.
  - **Optional Sub-Rooms (`parentRoomId`):** Steppable side alcoves and secret vaults inside chapters.
  - **Optional Cloud Save & Account Sync:** Evaluate only if player retention across devices warrants Supabase/Firebase overhead.
- **Dependencies:** Phase 2 proven engagement & completion metrics; community/cultural consultations for the chosen Case 02 region.
- **Estimated Complexity:** High (new bespoke art pipeline + full historical research + soundscapes).
- **Risks:** Art cost & visual inconsistency across chapters; spreading thin before Case 01 finds its audience.
- **Definition of Done:** Case 02 ships cleanly inside the same app shell using zero engine rewrites; cross-case continuity Easter egg connects back to *Nairobi Dispatch*.
- **Explicitly Deferred:** Real-time multiplayer servers, UGC puzzle editors.

---

## Phase 4 — Community & Advanced Experiences

- **Objectives:** Amplify word-of-mouth, social play, and multi-platform distribution **only after** strong single-player traction.
- **Features:**
  - **Asymmetric 2-Player Co-op Spin-off:** Split-era experience (e.g., Player A operates `1963` telegraph, Player B operates `2007` kiosk over voice/video — code-paired, minimal server relay).
  - **Community Timed Challenges & Verified Leaderboards:** Thin backend validating completion hashes.
  - **Additional Distribution:** Wrapped mobile builds (Capacitor / Play Store / App Store) or PC desktop wrapper (Steam / itch.io) depending on audience platform data.
  - **Case 03+ & Season Finale.**
- **Dependencies:** Validated audience demand from Phases 1–3.
- **Estimated Complexity:** High.
- **Risks:** Premature server/moderation costs, low concurrent player pool for co-op matchmaking.
- **Definition of Done:** Clear revenue/sustainability model supports ongoing infrastructure before launch.

---

## 5. Related Documents
- [QA & Playtest Strategy](./QA_AND_PLAYTEST_STRATEGY.md)
- [Technical Architecture](./TECHNICAL_ARCHITECTURE.md)
- [Decisions & Open Questions](./DECISIONS_AND_OPEN_QUESTIONS.md)
