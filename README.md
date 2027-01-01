# CHOCHA — *Nairobi Dispatch*

> **Project Stage:** Working browser prototype (`Nairobi Dispatch`) + Phase 0 master blueprint documentation (`docs/`).  
> **Brand Note:** Whether **CHOCHA** becomes the umbrella anthology brand over **Nairobi Dispatch** or remains a standalone title is still an **open founder decision** — see [`docs/DECISIONS_AND_OPEN_QUESTIONS.md`](./docs/DECISIONS_AND_OPEN_QUESTIONS.md).

**Nairobi Dispatch** is an illustrated, browser-based point-and-click escape-room game inspired by pivotal moments in Kenyan history (1963, 2004–2007, and 2017–2019). The longer-term **CHOCHA** vision is to evolve this three-room prototype into a culturally grounded, story-driven mystery-adventure series with interconnected clues, recurring fictional characters, richer exploration, and optional future expansions.

---

## Current Prototype vs. Long-Term Vision

| Area | Implemented Today `[IMPLEMENTED]` | Long-Term Vision `[PROPOSED]` |
| :--- | :--- | :--- |
| **Rooms & Setting** | 3 illustrated 16:9 rooms (`1963` Telegraph Office, `2004–2007` Matatu Stage Kiosk, `2017–2019` Nairobi Terminus) with 20 hotspots | Deeper multi-layer exploration, hidden compartments, animated prop states, optional side rooms, and future Kenyan chapters |
| **Puzzles** | **10 puzzle components** defined in `src/components/PuzzleModals.tsx` (note: title screen copy currently states `9 Tactile Puzzles` — flagged as `AUD-01`) | Greater mechanical variety, fewer verbatim code transcriptions, cross-era clues, optional secret puzzles |
| **Inventory** | 5 items (`flag_seal`, `vault_key`, `phone_battery`, `stage_key`, `nfc_card`) rendered as custom SVGs in a bottom `Satchel` tray | Intentional equip/use interactions, flip-over item inspection, item combinations |
| **Clues & Story** | 10 readable historical artifact cards (`ArtifactModal.tsx`); standalone era vignettes with no named characters or dialogue yet | Overarching fictional mystery (*The Unsent Ledger*), recurring characters, conflicting accounts, Detective Evidence Board, 3 alternate endings |
| **Audio** | Procedural Web Audio API synthesizer (`src/game/sound.ts` — 13 exported functions: mute helpers + 11 SFX triggers) | Looping ambient room soundscapes, recurring musical motif, persisted mute/volume controls |
| **Modes & Saves** | `Relaxed Mode` and `20-Min Countdown`, saved to `localStorage` (`nairobi_dispatch_save_v1`) | Schema-versioned save validation, split `profile` vs. `activeRun` storage, achievements, calibrated timer |
| **Navigation & Accessibility** | Desktop room switcher (currently hidden below `640px`), `Outline clickable objects` toggle, Escape-key modal close, `prefers-reduced-motion` CSS | Mobile room switcher, `>=44px` touch targets on all puzzle controls, modal focus traps, keyboard digit input, automated test suite |

---

## Technology Stack

Verified from [`package.json`](./package.json) and source files:

- **UI & Language:** React `19.0.1`, TypeScript `7.0.2`, Vite `8.3.0`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/vite`), Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `IBM Plex Mono`)
- **Icons:** `lucide-react` `0.546.0` plus custom inline SVGs (`src/components/ItemIcon.tsx`)
- **Audio:** Native browser Web Audio API (`src/game/sound.ts`)
- **Persistence:** Browser `localStorage` (no backend database or authentication today)
- **Unused starter dependencies present in `package.json`:** `@google/genai`, `express`, `dotenv`, `@types/express` (no `server.ts` or runtime AI calls exist in `src/`).

---

## Local Development

### Prerequisites
- Node.js (LTS recommended) and npm (or Bun, as `bun.lock` is present)

### Install & Run
```bash
npm install
npm run dev
```

The dev server starts Vite on port `3000` (`vite --port=3000 --host=0.0.0.0`).

### Type Check & Production Build
```bash
npm run lint     # Runs tsc --noEmit
npm run build    # Builds production bundle into dist/
npm run preview  # Previews the built dist/ bundle locally
```

> **Note on Environment Variables:** `.env.example` lists `GEMINI_API_KEY` and `APP_URL` as starter-template placeholders. The current game runs 100% client-side and requires **no API keys** to play locally.

---

## Documentation Blueprint

Full repository audit, game design, narrative bible, historical research, market analysis, roadmap, and open founder decisions live in **[`docs/README.md`](./docs/README.md)**.

Key starting points:
- [`docs/TECHNICAL_ARCHITECTURE.md`](./docs/TECHNICAL_ARCHITECTURE.md) — Actual codebase audit (`AUD-01`–`AUD-15`) and modular refactor plan
- [`docs/HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md`](./docs/HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md) — Verified primary sources and prototype historical corrections needed before release
- [`docs/PRODUCT_ROADMAP.md`](./docs/PRODUCT_ROADMAP.md) — Phased plan focused on making *Nairobi Dispatch* excellent before expanding
- [`docs/DECISIONS_AND_OPEN_QUESTIONS.md`](./docs/DECISIONS_AND_OPEN_QUESTIONS.md) — Unresolved founder decisions awaiting sign-off

---

## Known Prototype Gaps

Before any public release, see the prioritized audit log in [`docs/TECHNICAL_ARCHITECTURE.md`](./docs/TECHNICAL_ARCHITECTURE.md). Notable items include:
- Title screen says **`9 Tactile Puzzles`** while 10 puzzle components exist (`shutter_2007` is a two-condition exit gate).
- Room switcher is hidden on mobile widths (`< 640px`).
- Several historical details need refinement (SGR terminus vs. city elevations, 1963 independence vs. 1964 republic wording, March 6, 2007 M-Pesa SIM Toolkit vs. `*334#`, and crossed white spears missing from the simplified flag graphic).
- Automated unit and end-to-end tests are not yet configured.

---

## Contribution & Development Notes

1. **Documentation before scope expansion:** Check [`docs/DECISIONS_AND_OPEN_QUESTIONS.md`](./docs/DECISIONS_AND_OPEN_QUESTIONS.md) before renaming brands, changing narrative canon, or introducing new platforms/backends.
2. **Respect history vs. fiction:** Any change touching dates, names, geography, or cultural symbols must follow [`docs/HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md`](./docs/HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md).
3. **Keep it client-first and lean:** Do not add runtime AI APIs, external databases, or multiplayer infrastructure without a validated need.
4. **Verify before merging:** Run `npm run lint` and `npm run build` after any code change.
