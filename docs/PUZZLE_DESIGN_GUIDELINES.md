# CHOCHA — Puzzle Design Guidelines

> **North Star:** A great puzzle makes the player feel *clever* five seconds after feeling *curious*. A bad puzzle makes the player feel like they guessed the designer's password.

---

## 1. Critique of Current Prototype Puzzles `[IMPLEMENTED]`

Auditing `src/components/PuzzleModals.tsx` (1,339 lines) reveals strong early craft alongside clear mechanical repetition:

### What Works Well
- **`radio_1963`**: Tactile slider, analog needle glow, real-time signal clarity meter, proximity audio ticks — immediate physical feedback.
- **`phone_2007`**: Dual-tone DTMF audio + Nokia-style green LCD + two-step USSD flow (`*334#` → PIN `2007`). Easily the most memorable cultural interaction in the prototype.
- **`sgr_map_2019`**: Spatial coast-to-highlands ordering feels thematic and clean (though elevation labels need factual correction — see [Historical Research](./HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md)).
- **`chest_1963`**: Combines item recovery (`flag_seal`) with cultural color ordering.

### Weaknesses to Fix in Phase 1
1. **Over-reliance on `NumericTumblers`:** Four mechanisms (`vault_1963`, `cabinet_2007`, `turnstile_2019`, and the stepper clone in `pace_clock_2019`) ask the player to click arrows on 3–4 digits whose code is printed **verbatim** in a nearby modal card (`1212`, `2004`, `01:59:40`, `2017`). Reading a number and typing it back is *transcription*, not deduction.
2. **Pass-through item checks:** Puzzles auto-read `inventory.includes(...)` without letting the player meaningfully handle or combine items.
3. **No audio-only or physical-observation puzzle:** Everything can be solved purely by reading modal text.
4. **Zero optional/secret puzzles:** Every player solves the exact same linear sequence with no extra discovery rewards.
5. **Minor usability mismatch:** `shutter_2007` presents a passive checklist modal instead of an immediate tactile lock turn.

---

## 2. Puzzle Taxonomy (Variety Budget)

To avoid lock fatigue, **no single chapter may reuse the same mechanical input pattern more than once on the critical path** (e.g., max **one** 4-digit tumbler lock per room!).

| Category | Core Cognitive Action | Target Example (CHOCHA) | Max Per Room |
| :--- | :--- | :--- | :--- |
| **Tactile Mechanical** | Rotate, slide, toggle, align physical components | Tuning a brass dial (`radio_1963`), aligning split-flap gears, rotating a rotary phone dial (`1963`). | 1–2 |
| **Cross-Clue Deduction** | Combine 2–3 separate observations to infer an answer | Comparing a calendar date, a torn stamp, and a conflicting telegram to deduce *which* hour the secret relay actually aired. | 1–2 |
| **Cultural / Device Simulation** | Operate an authentic everyday device | USSD keypad phone (`phone_2007`), vintage teletype ribbon, ticket puncher. | 1 |
| **Spatial / Physical Layout** | Arrange routes, maps, layers, or silhouettes | SGR elevation/route trace (`sgr_map_2019`), overlaying translucent map acetates. | 1 |
| **Audio / Rhythm** | Listen to distinct chimes, Morse patterns, or cadence | Matching a 3-note chime heard on shortwave (with **mandatory visual waveform/subtitle equivalent** for deaf/hard-of-hearing players!). | 0–1 |
| **Visual Cipher / Anomaly** | Spot subtle discrepancies, reflections, or layered marks | Holding a perforated card over a newspaper column to reveal an encoded word. | 0–1 |
| **Optional Deep-Cut (Meta)** | Cross-room observation rewarding curious players | Finding the 3 hidden acacia stamps across eras to unlock a secret vault compartment. | 1 hidden |

---

## 3. Difficulty Progression & Pacing Curve

Each chapter should follow a **3-Beat Tension Arc**:

1. **Hook / Quick Win (1–2 min):** One obvious, gratifying interaction (e.g., open a desk drawer, tune a crackling radio) that teaches the player the room's tactile language and awards an instant reward.
2. **Layering / Synthesis (5–10 min):** 2–3 interconnected mechanisms where solving A gives either an item or a **transformed understanding** of Clue B. Players actively feel clever here.
3. **Climax / Reveal (3–5 min):** The signature set-piece mechanism tying together items, observations, and narrative stakes — opening not just a door, but a twist leading to the next era.
4. **Optional Secret (Bonus):** Accessible to curious explorers before or upon revisiting the room, never blocking the main exit.

### Target Solve Time Benchmarks (To Validate in Playtests)
- **Quick win:** 30–90 seconds.
- **Core synthesis puzzle:** 2–5 minutes.
- **Chapter climax:** 3–6 minutes.
- **Total *Nairobi Dispatch* critical path (evolved Phase 1):** 20–30 minutes; **100% completion (with secrets):** 35–50 minutes.

---

## 4. Dependency Graph Rules

1. **Diamond Over Straight Line:** Avoid pure linear chains (`A → B → C → D`). Give players at least **2 independent threads** early in every room so getting stuck on one lets them make progress on another!
2. **Maximum Dependency Depth = 4:** No exit door should require more than 4 sequential gated steps within one room.
3. **Zero Dead Ends / Soft-Locks:**
   - Consuming an item must **never** occur before every puzzle requiring it is solved.
   - Any multi-use item stays in inventory until its final use flag is satisfied.
   - Resetting a puzzle modal must restore only that puzzle's local attempt state, never wipe collected clues.
4. **Backward Compatibility for Cross-Era Puzzles:** If a Room 3 secret requires something from Room 1, players must either have permanent access to the clue in their **Evidence Board** or be able to revisit Room 1 cleanly via the Room Switcher (on desktop **and** mobile!).

### Proposed Diamond Dependency Graph (Phase 1 Example — Room 1: 1963)
```text
              ┌─→ [Calendar + Rotary Phone] ─→ [Audio/Morse Note] ───┐
[Enter 1963] ─┤                                                       ├─→ [Dispatch Chest (Flag + Seal)] ─→ [Vault Exit]
              └─→ [Shortwave Radio] ─────────→ [Shield Medallion] ───┘                ↑
                                                                                      │
              (Optional Secret: Hidden back-of-map note + 1963 stamp ─────────────────┘→ Evidence Fragment #1)
```

---

## 5. Fairness, Clue Design & Accessibility Standards

### The Three-Clue Fairness Rule
Every non-obvious critical-path deduction must be supported by:
1. **Signifier:** Visual or narrative cue indicating *which* object accepts input.
2. **Rule / Cipher:** Inside the world, clearly readable logic explaining *how* to interpret the clue (never raw guessing).
3. **Confirmation Feedback:** Distinct audio + visual + textual confirmation on correct/incorrect attempt (no hue-only red/green signals!).

### Anti-Frustration Rules
- **No Transcription Locks:** Never print `CODE: 2004` directly next to a 4-digit lock labeled `ENTER YEAR`. Instead, split clue ownership across two discoveries or require simple inference (e.g., an event poster minus a ribbon mark, or verifying which of two conflicting dates matches a third stamp).
- **Audio Clues Always Have Visual Equivalents:** Every Morse/chime/static clue displays an optional live pulse strip, caption, or rhythmic visual dots so muted/deaf players are never blocked.
- **Colorblind-Safe Indicators:** Every color tumbler (`chest_1963`) pairs color with a **text label and/or distinct geometric symbol**. (Currently `FlagChestPuzzle` displays text labels `"Black"`, `"Red"`, `"Green"` — retain and strengthen with distinct patterns!)
- **Direct Keyboard Input Support:** Support arrow keys, `Enter` to submit, `Escape` to close, and direct digit typing inside numeric/keypad puzzles (`0–9`, `*`, `#`, `Backspace`).
- **3-Tier Hint Standard:**
  - *Tier 1 (Nudge):* Points attention to an overlooked object or contradiction.
  - *Tier 2 (Method):* Explains *how* two clues relate without spoiling the exact answer.
  - *Tier 3 (Direct Answer):* Gives the exact input clearly so no player ever quits in anger.

---

## 6. Puzzle Quality Review Checklist (Gate Before Shipping)

Before any new puzzle enters `main`:
- [ ] Does it work **without** looking anything up online?
- [ ] Does it avoid duplicating another puzzle's input mechanic in the same room?
- [ ] Can a colorblind player and a muted-audio player both solve it 100% fairly?
- [ ] Does it fail gracefully with tactile feedback (no silent dead clicks)?
- [ ] Does solving it teach us something intriguing about the story, character, or world?
- [ ] Is it solvable via mouse, touch (≥44px targets), and keyboard?
- [ ] Has at least one **unprompted first-time playtester** solved it without Tier 3 hint?

---

## 7. Related Documents
- [World & Level Design](./WORLD_AND_LEVEL_DESIGN.md)
- [Gameplay Systems](./GAMEPLAY_SYSTEMS.md)
- [QA & Playtest Strategy](./QA_AND_PLAYTEST_STRATEGY.md)
