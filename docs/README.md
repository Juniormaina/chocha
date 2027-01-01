# CHOCHA — Master Project Documentation

> **Product Status:** Documentation & Blueprint Phase (Phase 0). No application code was modified during this audit.  
> **Current Implementation:** Single-adventure browser escape-room prototype titled **Nairobi Dispatch** (3 illustrated rooms, 10 implemented puzzle components, client-side React 19 / TypeScript / Vite / Tailwind v4).  
> **Target Direction:** Evolve into **CHOCHA**, an atmospheric, story-driven, culturally authentic mystery-adventure anthology rooted in Kenyan history and life.

---

## Documentation Index

### Strategy & Direction
1. **[PROJECT_VISION.md](./PROJECT_VISION.md)** — Mission, vision, core design principles, brand architecture (`CHOCHA` vs. `Nairobi Dispatch`), target player personas, and entertainment-first positioning.
2. **[COMPETITIVE_AND_MARKET_ANALYSIS.md](./COMPETITIVE_AND_MARKET_ANALYSIS.md)** — Genre benchmarks (*The Room*, *Rusty Lake*, *The Case of the Golden Idol*, *Umoja* by Jiwe Studios), market white space, distribution/monetization options, and risk matrix.
3. **[DECISIONS_AND_OPEN_QUESTIONS.md](./DECISIONS_AND_OPEN_QUESTIONS.md)** — P0/P1/P2 decisions awaiting founder sign-off, explicit assumptions, and unresolved research questions.

### Game Design & Storytelling
4. **[GAME_DESIGN_DOCUMENT.md](./GAME_DESIGN_DOCUMENT.md)** — Core loop evolution, game modes, player verbs, full resolution of the **9 advertised vs. 10 implemented puzzles** discrepancy, 5-question feature evaluation, and AI runtime decision.
5. **[NARRATIVE_BIBLE.md](./NARRATIVE_BIBLE.md)** — Overarching mystery concept (*The Unsent Ledger*), recurring cross-era objects, fictional character cast with contradictions, foreshadowing rules, and exploratory future chapter concepts.
6. **[PUZZLE_DESIGN_GUIDELINES.md](./PUZZLE_DESIGN_GUIDELINES.md)** — Critique of prototype locks, puzzle variety budget, diamond dependency rules, 3-clue fairness standard, accessibility requirements, and shipping checklist.
7. **[WORLD_AND_LEVEL_DESIGN.md](./WORLD_AND_LEVEL_DESIGN.md)** — Spatial audit of the 3 existing rooms, environmental storytelling layers, hidden discovery tiers, dynamic state overlays, and room-by-room upgrade plans.
8. **[GAMEPLAY_SYSTEMS.md](./GAMEPLAY_SYSTEMS.md)** — Intentional inventory interactions, Detective Evidence Board, 3-tier hint ladder, collectibles, 3 alternate endings, achievements, profile/run save split, and deferred social features.
9. **[VISUAL_AND_AUDIO_DIRECTION.md](./VISUAL_AND_AUDIO_DIRECTION.md)** — Graphic-novel art direction, 60-30-10 color palette, Fraunces / Plus Jakarta Sans / IBM Plex Mono hierarchy, tactile motion, room soundscapes, recurring audio motif, and mobile ergonomics.

### Engineering, Research & Delivery
10. **[TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md)** — Complete repository audit (`AUD-01`–`AUD-14`), dependency review, proposed modular engine architecture, client-vs-backend boundary, performance, and accessibility targets.
11. **[HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md](./HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md)** — Fact-check audit of every date/elevation/code in the current codebase, source registry, *Umoja* (Jiwe Studios) research reference, history-vs-fiction separation, and cultural review protocol.
12. **[PRODUCT_ROADMAP.md](./PRODUCT_ROADMAP.md)** — Phased execution roadmap (Phase 0 → Phase 4) gated by Definitions of Done, dependencies, risks, and explicitly deferred scope.
13. **[QA_AND_PLAYTEST_STRATEGY.md](./QA_AND_PLAYTEST_STRATEGY.md)** — Automated test pyramid (`tsc`, `vite build`, Vitest, Playwright soft-lock graph check), silent human playtest protocol, device/accessibility QA matrix, and Phase 1 release gate.

---

## Key Audit Snapshot (At a Glance)

| Metric | Current Codebase State |
| :--- | :--- |
| **App Brand in Code** | `Nairobi Dispatch` (`metadata.json`, `index.html`, `TitleScreen.tsx`) |
| **Tech Stack** | React `19.0.1`, TypeScript `7.0.2`, Vite `8.3.0`, Tailwind CSS `4.3.3`, `lucide-react` `0.546.0` |
| **Unused Template Deps** | `@google/genai`, `express`, `dotenv`, `@types/express` (no `server.ts`, no AI calls) |
| **Rooms** | 3 (`room_1963`, `room_2007`, `room_2019`) with 20 total hotspots |
| **Puzzles** | **10 `PuzzleId` components** vs. **`9 Tactile Puzzles`** advertised on `TitleScreen.tsx:66` (`shutter_2007` is a 2-condition exit gate) |
| **Inventory Items** | 5 (`flag_seal`, `vault_key`, `phone_battery`, `stage_key`, `nfc_card`) |
| **Artifacts / Clues** | 10 readable modals (`ArtifactModal.tsx`) |
| **Audio** | Procedural Web Audio API (`sound.ts`, 11 exported triggers); no ambience, no music, mute not persisted |
| **Persistence** | Single `localStorage` key (`nairobi_dispatch_save_v1`); no schema validator or profile/run separation |
| **Automated Tests** | None (only `tsc --noEmit` and `vite build`) |
| **Critical Audit Findings** | 14 logged (`AUD-01`–`AUD-14`) in [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md) |

---

## Conventions Used Across Docs
- **`[IMPLEMENTED]`** — verified directly in the current repository files.
- **`[PARTIAL]`** — exists today with functional gaps or bugs noted.
- **`[PROPOSED]`** — blueprint specification for future phases; not yet built.
