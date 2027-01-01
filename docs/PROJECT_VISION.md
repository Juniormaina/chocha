# CHOCHA — Project Vision & Product Positioning

> **Status:** Strategic Blueprint — Proposal awaiting founder confirmation.  
> **Current Implementation `[IMPLEMENTED]`:** Single-adventure prototype titled **Nairobi Dispatch** (3 rooms, 10 implemented puzzle components vs. `9 Tactile Puzzles` advertised, client-side React/TypeScript/Vite). See [Technical Architecture](./TECHNICAL_ARCHITECTURE.md) for the exact repository audit.

---

## 1. Mission & Vision

### Mission
Build an unforgettable, atmospheric, story-driven mystery-adventure experience rooted in authentic Kenyan history and contemporary life — designed so players feel compelled to investigate, discuss, replay, and share it.

### Vision
Evolve the current **Nairobi Dispatch** escape-room prototype into **CHOCHA**, an expandable adventure anthology where each chapter places players inside richly illustrated environments across different eras, regions, and subcultures. Rather than isolated lock-and-key rooms, players uncover connected correspondence, recurring figures, contradictions, physical mechanisms, and hidden truths spanning decades.

### Core Design Philosophy
> **Make players curious enough to investigate, clever enough to solve things, and intrigued enough to keep playing.**

---

## 2. Strategic Design Principles

Every proposed feature, puzzle, or narrative beat must uphold these eight principles:

| Principle | Operational Meaning | Anti-Pattern to Avoid |
| :--- | :--- | :--- |
| **Fun before complexity** | Every mechanic must deliver tactile delight or genuine curiosity. | Adding multi-tab UI or inventory crafting just because other games have it. |
| **Mystery before exposition** | Show conflicting scraps, half-erased stamps, and sealed rooms before explaining them. | Front-loading paragraphs of history textbook text on arrival. |
| **Discovery before instruction** | Environment geometry, lighting, and props communicate what matters. | Tutorial popups telling players the exact sequence of clicks. |
| **Fair puzzles before arbitrary difficulty** | Every answer has at least one unambiguous logical path verifiable inside the game world. | Obscure trivia requiring external Google searches or pixel-hunting 4px specks. |
| **Atmosphere before visual clutter** | Crisp figure-ground separation, warm color hierarchy, and restrained UI chrome. | Pulsing HUD dots, heavy overlays, or competing neon glows over room art. |
| **Cultural authenticity before superficial references** | Real dates, geography, material culture, and community perspectives verified against primary/secondary sources. | Token Swahili buzzwords, caricatures, or invented historical facts. |
| **Replayability before unnecessary content volume** | Layer hidden secrets, alternate endings, and detective connections inside great spaces first. | Shipping 15 shallow rooms with recycled padlock codes. |
| **Strong fundamentals before advanced technology** | Solid state architecture, crisp mobile UX, real soundscapes, and tight puzzles first. | Premature multiplayer servers, live-ops backends, or bolted-on AI chatbots. |

---

## 3. Product Identity & Brand Architecture (Decision Pending)

> **Important:** The live codebase is currently branded **Nairobi Dispatch** (`metadata.json`, `index.html`, `TitleScreen.tsx`). Do **not** silently rename the app. Confirming the brand hierarchy is tracked as **[D-01] in [Decisions and Open Questions](./DECISIONS_AND_OPEN_QUESTIONS.md)**.

### Recommended Brand Hierarchy (Option A — Shared Umbrella Universe)

```text
CHOCHA (Umbrella Brand & Adventure Anthology)
├── Season / Collection 01: Nairobi Dispatch  [CURRENT PROTOTYPE — 1963 · 2004–2007 · 2017–2019]
├── Future Case 02 (Concept): The Lamu Ledger [Swahili Coast Maritime Mystery]
├── Future Case 03 (Concept): Rift Line 1901  [Railway Archives & Forgotten Survey]
└── Future Case 04 (Concept): Karura Zero     [Highland Conservation & Modern Conspiracies]
```

### Evaluating Brand Alternatives

| Architecture Option | Pros | Cons | Recommendation |
| :--- | :--- | :--- | :--- |
| **A. Shared Universe under CHOCHA** | Builds cumulative brand equity; enables recurring clues, objects, and characters across releases; natural community theory-crafting. | Requires careful canon tracking and continuity bible discipline. | Candidate if committing to 2+ linked adventures (not yet approved). |
| **B. Independent Anthology under CHOCHA** | Zero continuity risk; each chapter can test wildly different tones/eras. | Weakens the "larger story" hook and cross-chapter payoff. | Viable fallback for standalone experimental mini-cases. |
| **C. Single Product: Nairobi Dispatch** | Simplest near-term messaging; matches current repo branding. | Constrains expansion beyond Nairobi-specific stories. | Only recommended if scope stops at 1 standalone game. |

### Naming & Tone Notes
- **CHOCHA** (Sheng / Kenyan urban slang conveying sparking excitement, energy, or getting hyped/fired up) is short, memorable, and distinctly East African. Final trademark clearance, domain availability, and cultural connotation checks remain pending (`[NEEDS VERIFICATION]` — see [D-02](./DECISIONS_AND_OPEN_QUESTIONS.md)).
- Subtitle conventions should remain clean and literary: e.g., **Nairobi Dispatch** rather than mechanical tags (`CHOCHA_EP01_V2`).

---

## 4. Target Audience & Player Personas `[NEEDS VERIFICATION — Hypotheses]`

> No live player analytics exist yet. Confirm primary audience focus in [D-04](./DECISIONS_AND_OPEN_QUESTIONS.md) and validate with Milestone 6 playtests.

| Persona | Profile | Primary Motivation | Needs from CHOCHA |
| :--- | :--- | :--- | :--- |
| **The Curious Explorer (Primary)** | Casual-to-midcore puzzle/adventure fans (global & diaspora, 18–45) who enjoyed *The Room*, *Rusty Lake*, or *Monument Valley*. | Atmosphere, "aha!" moments, tactile mechanisms, and a story that feels fresh and outside typical European/Victorian settings. | Clear visual affordances, fair hints, forgiving Relaxed Mode, 15–45 min sessions. |
| **The Kenyan Cultural Insider (Primary Core)** | Kenyan urban players (Nairobi, Mombasa, Kisumu, Nakuru, diaspora) hungry for sharp, stylish local storytelling that doesn't patronize them. | Recognition of authentic details (matatu routes, keypad phones, architecture, slang) elevated into smart mystery entertainment. | Accuracy, respect, humor, non-textbook tone, zero cringe stereotypes. |
| **The Deduction Enthusiast (Secondary)** | Dedicated mystery/logic players who love *The Case of the Golden Idol*, *Return of the Obra Dinn*, or *Escape Simulator*. | Interconnected clues, contradictions, optional secrets, and theories that connect across chapters. | Evidence board depth, optional high-difficulty puzzles, alternate endings, zero forced hand-holding. |
| **The Social/Creator Player (Growth)** | Puzzle streamers, friend groups playing side-by-side on laptop/tablet, educators looking for supplementary experiences. | Memorable twists, shareable completion stats, "did you catch the 1963 clue?" conversation starters. | Clean visual clarity for screen-sharing, spoiler-free end cards, optional future timed challenges. |

---

## 5. Entertainment First, History Naturally

History in the current prototype is mostly presented through readable modal cards (`ArtifactModal.tsx`) that state dates and explain events cleanly. To reach our vision, **history must act as active machinery inside a fiction-driven mystery**:

- **Current state (implemented):** Player reads a calendar stating `1963 kHz`, tunes radio to `1963`, reads `2004`, unlocks padlock `2004`.
- **Target state (proposed):** Player discovers *why* an anonymous dispatcher chose a specific night, notices a discrepancy between two telegrams from December 12, 1963, and realizes an innocent-looking seal carries a hidden instruction into 2007. Real Kenyan history provides the authentic **world, stakes, and texture** — never a pop quiz.

We do **not** claim to be the first Kenyan historical game (see [Competitive and Market Analysis](./COMPETITIVE_AND_MARKET_ANALYSIS.md) and [Historical Research](./HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md), referencing *Umoja* by Jiwe Studios and other regional pioneers). Our differentiation lies in blending **tight, tactile escape-room puzzle architecture** with a **serialized, time-spanning mystery thriller** crafted with museum-grade editorial design.

---

## 6. Related Documents
- [Game Design Document](./GAME_DESIGN_DOCUMENT.md)
- [Narrative Bible](./NARRATIVE_BIBLE.md)
- [Competitive & Market Analysis](./COMPETITIVE_AND_MARKET_ANALYSIS.md)
- [Decisions & Open Questions](./DECISIONS_AND_OPEN_QUESTIONS.md)
