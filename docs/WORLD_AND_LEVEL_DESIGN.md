# CHOCHA — World & Level Design

> **Design Rule:** Every room must feel like a place real people inhabited five minutes ago — never a sterile box holding three padlocks.

---

## 1. Current Room Inventory `[IMPLEMENTED]`

All three rooms use single static 16:9 raster images (`src/assets/images/`) overlaid with percentage-positioned `<button>` hotspots (`src/game/roomsData.ts`, `src/components/GameScene.tsx`).

| Room ID | Title & Era | Asset File | Hotspots | Observations from Code Audit |
| :--- | :--- | :--- | :---: | :--- |
| `room_1963` | **The Uhuru Telegraph Room** (`1963`) | `room_1963_telegraph_1798817825825.jpg` | 7 | Strong warm/indigo palette. Unused visual props drawn in artwork: **rotary telephone** on center desk, **side-table drawer** under radio, **tall arched Nairobi night window**. |
| `room_2007` | **The Matatu Stage Kiosk** (`2004–2007`) | `room_2007_stage_1798817825314.jpg` | 8 | Distinct twilight kiosk framing. Unused props: **service window interior**, **individual terracotta pots** (grouped as 1 giant hotspot), **filament bulbs**. |
| `room_2019` | **The Nairobi Terminus** (`2017–2019`) | `room_2019_terminus_1798817827147.jpg` | 5 | Lowest hotspot density — feels sparser than Rooms 1 & 2. **Savannah glass vista**, **ceiling arches**, and **separate brass departure lever** are unexploited. |

> **Critical Hotspot Audit Note (`drawer_2019`):** In `room_2019`, solving `sgr_map_2019` immediately puts `nfc_card` into inventory with a toast claiming *"desk drawer popped open with Boarding Card!"*, yet `hs_2019_drawer` remains a static `artifact` hotspot showing text only. In Phase 1, separate **unlocking the drawer** from **opening/inspecting it** to preserve spatial credibility.

---

## 2. Spatial Composition & Environmental Storytelling Standards `[PROPOSED]`

### The Three-Zone Sightline Rule
Every room composition uses three balanced depth zones readable in 1 second:
1. **Left Anchor (Discovery & History):** Tools, maps, shelves, archival cabinets where the player's eye naturally begins left-to-right.
2. **Center Focal Set-Piece (Mystery & Transformation):** Hero window/viewpoint + primary workbench/device (telegraph desk, matatu kiosk window, terminus arch).
3. **Right Anchor (Threshold & Exit):** The locked boundary leading forward (steel vault door, shutter gate, glass turnstile) — always visibly hinting at what awaits beyond.

### Environmental Storytelling Layers (To Add Per Room)
- **Layer 1 — Utility:** Functional clocks, calendars, receipts, power cords, worn brass handles.
- **Layer 2 — Inhabitation:** Half-drunk *chai* mug, crooked newspaper, chalk marks, pencil shavings, rain droplets on glass.
- **Layer 3 — Narrative Anomaly (The Hook):** One subtle detail that feels *slightly wrong* (a calendar sheet torn unevenly, a fresh sticker on an old box, a shadow pointing the wrong way, a second set of initials).

---

## 3. Hidden Discoveries & Micro-Exploration `[PROPOSED]`

To fulfill *"constantly feel there is something else to discover"*, every room should house **3 tiers of interactables**:

| Tier | Quantity / Room | Purpose | Visual Signifier |
| :--- | :---: | :--- | :--- |
| **Critical Path** | 4–6 | Necessary to unlock the next room. | Clear silhouette, lit by warm lamp/sunset rim. |
| **World Flavor / Character** | 3–5 | Builds humor, warmth, cultural texture, and unreliable narrator cues (e.g., rotary phone voicemail, kiosk tea thermos, terminus timetable). | Subtle natural placement; responds to hover/click with tactile audio + concise note. |
| **Hidden Secrets / Compartments** | 1–2 | Rewards careful observation (lift mat, flip frame, slide baseboard, wait 3s for distant light flash). Grants collectible stamps or unlocks secret epilogue clues. | Zero glow by default; discoverable through curiosity, Evidence Board tips, or NG+. |

### Concrete Upgrade Plan for Existing Three Rooms (Phase 1–2)

#### Room 1: **1963 · The Uhuru Telegraph Room**
- **Activate existing drawn props:**
  - **Rotary Telephone:** Clicking dials out a faint recorded midnight busy-tone / operator snippet *(with subtitle caption)*.
  - **Side-Table Drawer:** Opens via a tiny hidden catch under the radio frame to reveal **Muthoni's suppressed carbon copy** (Evidence Fragment #1).
  - **Arched Nairobi Window:** Clicking opens a closer skyline view — distant celebratory amber flares illuminate a silhouette code along the rooftop horizon.
- **Visual State Transformation:** When `radio_1963_solved` triggers, swap subtle CSS/SVG overlay so the **green banker lamp flickers warmly** and a tiny amber indicator glows on the radio dial face inside the main scene!

#### Room 2: **2004–2007 · The Matatu Stage Kiosk**
- **Activate existing drawn props:**
  - **Split 3 Terracotta Pots into distinct inspection/lift states:** Lifting the middle sapling saucer reveals a faint grease-smudged **Acacia Stamp #2** / spare SIM note.
  - **Kiosk Service Window:** Inspecting the dim interior shows a hanging chalkboard reflecting a route contradiction linked to Tariq's SMS.
  - **Visual State Transformation:** When `board_2007_solved` triggers, render a crisp glowing SVG overlay over the **split-flap board** showing `046 · 111 · 033` right in the room scene, and shift the shutter lock lamp from amber to emerald!

#### Room 3: **2017–2019 · The Nairobi Terminus**
- **Raise hotspot density from 5 → 8+:**
  - **Separate `hs_2019_drawer` as a physical pickup/stateful compartment** after solving `sgr_map_2019`.
  - **Add Horizon / Acacia Vista Hotspot:** Panoramic dusk view toward Tsavo with subtle train headlights approaching once `pace_clock_2019_solved` fires.
  - **Add Separate Brass Departure Lever Interaction:** Pull down with a smooth animated rotation to slide open the glass platform gate as the sunset brightens.
  - **Visual State Transformation:** Render the glowing `01:59:40` mark directly onto the circular pillar chronograph overlay once solved.

---

## 4. Dynamic Lighting & Scene Layer Architecture `[PROPOSED]`

Static flat JPEGs feel dead if nothing changes after solving a puzzle. Without migrating to expensive 3D engines, we can achieve dramatic *living illustration* polish using **compositor-only SVG/CSS state overlays** synced to room `flags`:
- **Layer 0:** Base high-res room artwork (`webp` + `jpg` fallback, preloaded for next room).
- **Layer 1:** Subtle atmospheric animation layer (drifting dust motes in desk lamp cone, twilight sky flicker, gentle filament bulb sway — disabled under `prefers-reduced-motion`).
- **Layer 2:** Flag-driven **Prop State Patches** (lit radio needle, open drawer gleam, green shutter beacon, `01:59:40` clock face, glowing horizon train).
- **Layer 3:** Interactive accessible `<button>` hotspot targets with clean keyboard focus rings.

---

## 5. Multi-Room Navigation & Chapter Architecture `[PROPOSED]`

- **Desktop + Mobile Parity:** Replace the `hidden sm:flex` room bar in `App.tsx` (line 358) with a compact, accessible room selector button/drawer visible at **all** viewport widths (`320px+`).
- **Cross-Chapter Pacing:** Between rooms, introduce a **2–4 second atmospheric chapter transition card** (*date stamp + 1-line evocative sound/narration beat + smooth fade*) so entering a new decade feels cinematic rather than an instant image swap.
- **Optional Side Rooms (Phase 3):** Architecture supports `parentRoomId` sub-scenes (e.g., stepping *behind* the kiosk counter or down into a telegraph basement) without breaking the main chapter index.

---

## 6. Related Documents
- [Visual & Audio Direction](./VISUAL_AND_AUDIO_DIRECTION.md)
- [Puzzle Design Guidelines](./PUZZLE_DESIGN_GUIDELINES.md)
- [Technical Architecture](./TECHNICAL_ARCHITECTURE.md)
