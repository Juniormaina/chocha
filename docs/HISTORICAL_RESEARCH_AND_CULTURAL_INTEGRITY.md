# CHOCHA — Historical Research & Cultural Integrity

> **Standard:** Real dates, people, institutions, symbols, and geography must be verified against reliable institutional or primary sources. Fictional mysteries may inhabit real Kenyan settings, **but history and fiction must remain transparently separated**. Never invent sources, quotes, dates, or historical claims.

---

## 1. Authoritative Source Registry

Direct URLs checked during the second-pass documentation audit (HTTP status noted honestly as of audit run; some government/publisher sites rate-limit automated requests):

| ID | Topic | Source & Institution | Direct URL | What This Source Supports |
| :--- | :--- | :--- | :--- | :--- |
| **SRC-01** | **Kenya Independence (1963)** | UK Legislation — *Kenya Independence Act 1963* (1963 c. 54, Royal Assent Dec 3, 1963) | [legislation.gov.uk/ukpga/1963/54](https://www.legislation.gov.uk/ukpga/1963/54/contents) *(returned HTTP 503 to automated curl — verify in browser)* | Legal provision for Kenya attaining fully responsible status within the Commonwealth effective **December 12, 1963**. |
| **SRC-02** | **Republic of Kenya (1964)** | UK Legislation — *Kenya Republic Act 1965* (1965 c. 5, Royal Assent Mar 23, 1965) | [legislation.gov.uk/ukpga/1965/5](https://www.legislation.gov.uk/ukpga/1965/5/contents) *(returned HTTP 503 to automated curl — verify in browser)* | Legal recognition of Kenya's transition to a **Republic** within the Commonwealth (established **December 12, 1964**, one year after independence). |
| **SRC-03** | **Kenya National Flag & Symbols** | Kenya Law — *Constitution of Kenya, 2010* (Article 9 & Second Schedule: National Symbols) | [new.kenyalaw.org — Constitution of Kenya](https://new.kenyalaw.org/akn/ke/act/2010/constitution/eng@2010-09-03) *(HTTP 202 — Akoma Ntoso portal)* | Official legal description of the National Flag: black, red, and green equal horizontal stripes separated by narrow white strips, with a symmetrical **black, red, and white Maasai shield and crossed white spears** superimposed centrally. *(Secondary check: Kenya Law Reform Commission `klrc.go.ke` returned HTTP 500 during curl.)* |
| **SRC-04** | **Wangari Maathai — 2004 Nobel Peace Prize** | The Nobel Prize — Official Facts, Press Release & Nobel Lecture | [Facts](https://www.nobelprize.org/prizes/peace/2004/maathai/facts/) · [Press Release](https://www.nobelprize.org/prizes/peace/2004/press-release/) · [Lecture](https://www.nobelprize.org/prizes/peace/2004/maathai/lecture/) *(all HTTP 200)* | Confirms 2004 award *"for her contribution to sustainable development, democracy and peace,"* first African woman to win the Nobel Peace Prize, founded Green Belt Movement in 1977, >30 million trees planted by 2004. |
| **SRC-05** | **Green Belt Movement** | Green Belt Movement (official organization) | [greenbeltmovement.org](https://www.greenbeltmovement.org/) *(HTTP 200)* | Background on community tree planting, indigenous nurseries, and Wangari Maathai's conservation legacy. |
| **SRC-06** | **M-Pesa Commercial Launch (2007) & SIM Toolkit** | Vodafone Group (official M-Pesa history & technology pages) | [vodafone.com — M-Pesa](https://www.vodafone.com/about-vodafone/what-we-do/technology/m-pesa) *(HTTP 200)* | Confirms Safaricom commercial launch on **March 6, 2007** and early rollout architecture (early users required 32KB SIM cards to run M-Pesa via the **SIM Toolkit [STK]** menu, distinct from modern USSD shortcuts like `*334#`). `[NEEDS VERIFICATION — cite archived Vodafone launch PDF/press URL for STK 32KB technical quote and Safaricom official *334# page, which returned HTTP 403 to curl.]` |
| **SRC-07** | **Madaraka Express (SGR) Launch & Stations** | Kenya Railways Corporation (official operator) | [krc.co.ke](https://krc.co.ke/) · [Madaraka Express Service](https://krc.co.ke/madaraka-express-passenger-service/) *(both HTTP 200)* | Confirms Madaraka Express passenger service launched **May 31, 2017** connecting Mombasa and Nairobi, including inter-county stations such as Voi and Mtito Andei. |
| **SRC-08** | **SGR Station Elevations** | Topographic & Geographic Reference *(primary survey still recommended before shipping numbers)* | `[NEEDS VERIFICATION — Kenya Railways engineering profile or Survey of Kenya topographic sheet]` | Secondary topographic lookups place **Mombasa Terminus (Miritini)** at **~35–68 m**, **Voi** at **~578–580 m**, **Mtito Andei** at **~731–756 m**, and **Nairobi Terminus (Syokimau)** at **~1,618–1,624 m** — distinct from Nairobi city proper (~1,795 m). |
| **SRC-09** | **Eliud Kipchoge — INEOS 1:59 Challenge (2019)** | INEOS 1:59 Challenge (official event) & World Athletics (governing body) | [ineos159challenge.com](https://www.ineos159challenge.com/) · [worldathletics.org](https://worldathletics.org/) *(both HTTP 200)* | Confirms **October 12, 2019** Vienna run of **1:59:40.2** (commonly displayed as `1:59:40`), `"No Human Is Limited"` motto, and World Athletics' rule distinction: **NOT eligible as an official world record** (not an open race; rotating pacemakers; pacing car laser; moving-bicycle hydration). |
| **SRC-10** | **Kenyan Historical Game Research Reference** | *Umoja: The Game* — Jiwe Studios, UNESCO, SOAS University of London | [jiwe.studio](https://jiwe.studio/) · [unesco.org](https://www.unesco.org/) · [soas.ac.uk](https://www.soas.ac.uk/) *(all HTTP 200)* | Demonstrates collaborative, community-led Kenyan historical game design (Swahili Coast slavery-resistance narratives). Research benchmark only — **no content borrowed**, and **CHOCHA does not claim to be the first Kenyan historical game**. |
| **SRC-11** | **Nairobi Matatu Route Corridors** | Nairobi public transit mapping (`moovitapp.com`, `nairobimaps.com`) | `[NEEDS VERIFICATION — confirm official NTSA/County route registry + local commuter check]` | Confirms general corridors: Route **46** (Kawangware via Valley Rd/Kilimani/Lavington), Route **111** (Ngong via Ngong Rd/Karen), Route **33** (Eastlands variants including Pipeline/Fedha/Embakasi/Utawala via Jogoo Rd/Outering Rd). |

> **Research Rule:** Primary/institutional sources (laws, archives, Nobel Foundation, Kenya Railways, World Athletics, universities) always outrank blogs or encyclopedias. Add Kenya National Archives and National Museums of Kenya consultations during Phase 1–2 historical sign-off.

---

## 2. Historical Accuracy Audit of the Current Prototype (`Nairobi Dispatch`)

Every historical detail currently hardcoded in `src/` was inspected directly:

### A. Kenya's Independence (1963) vs. Republic (1964) — **NEEDS CORRECTION**
- **Current code:** `roomsData.ts:53` (`"Midnight — Uhuru Gardens"`), `roomsData.ts:80` (`"dial Jamhuri Day"`), `roomsData.ts:277` (`"1212 (Jamhuri Day, 12th December)"`), `roomsData.ts:282` (`"Independence & Jamhuri Day"`), `PuzzleModals.tsx:468` (`"Jamhuri Day code"`).
- **Issue:** Conflates **Independence Day (December 12, 1963 — *Uhuru*)** with **Republic Day (December 12, 1964 — *Jamhuri*)**. Today's Jamhuri Day holiday commemorates both dates together, but *on the night of December 12, 1963*, Kenya was newly independent **within the Commonwealth** and had not yet become a republic.
- **Required Fix (Phase 1):** Distinguish clearly in 1963-era in-world artifacts (`"Independence Day / Uhuru"` on the night of Dec 12, 1963) while noting in the historical archive summary that Kenya became a republic exactly one year later on Dec 12, 1964 (`Jamhuri Day`).

### B. Kenyan National Flag Visuals — **NEEDS CORRECTION**
- **Current code:** `src/game/roomsData.ts:67, 92` accurately describes the black, red, green, white strips, and *"shield and crossed spears"*. However, `src/components/ArtifactModal.tsx:41–52` renders only the horizontal stripes plus a **simple black oval inside a white border — omitting the crossed white spears and red/white shield detailing**.
- **Required Fix (Phase 1):** Update the SVG flag illustration in `ArtifactModal.tsx` to accurately depict the symmetrical black, red, and white **Maasai shield and two crossed white spears** matching the Constitution's Second Schedule (`SRC-03`).

### C. Wangari Maathai (2004 Nobel Peace Prize) — **ACCURATE (Source Note Recommended)**
- **Current code:** `src/game/roomsData.ts:118` states she won the **2004 Nobel Peace Prize** and became the first African woman to receive it for founding the **Green Belt Movement**.
- **Status:** Verified against `SRC-04` and `SRC-05`. Note: Verify the exact wording and source attribution of the *"I will do the best I can"* hummingbird story before quoting it verbatim as a direct quotation inside any historical archive card.

### D. M-Pesa in 2007 (SIM Toolkit vs. `*334#` USSD) — **NEEDS CORRECTION**
- **Current code:** `src/game/roomsData.ts:139–148` calls the flyer `"Crumpled March 2007 Flyer"` and instructs players to **`Dial *334# and press Send`**. `PuzzleModals.tsx:625, 639` requires `*334#`.
- **Issue:** While `*334#` **is** Safaricom's real *modern* personal M-Pesa USSD code, the original **March 6, 2007** M-Pesa service launched via the **SIM Toolkit (STK) menu** embedded on 32KB SIM cards (`SRC-06`), *not* `*334#` USSD. Presenting `*334#` as a March 2007 interface is an **anachronism**.
- **Required Fix (Phase 1):** Either:
  - *Option 1 (Highest authenticity):* Redesign the 2007 candybar phone interaction to simulate an authentic **SIM Toolkit (`STK`) text menu** (`Safaricom → M-PESA → Send Money → Enter PIN`), **or**
  - *Option 2 (Transitional fix):* Set the flyer date accurately to **March 6, 2007**, clearly label the kiosk phone note as a later-era upgrade / modern shortcut nod, and never claim `*334#` was the 2007 launch interface. *(Tracked in [D-05](./DECISIONS_AND_OPEN_QUESTIONS.md).)*

### E. Standard Gauge Railway (SGR) Dates, Stations & Elevations — **NEEDS CORRECTION**
- **Current code:** `roomsData.ts:171, 493` correctly gives **May 31, 2017**. However, `src/components/PuzzleModals.tsx:952–957` lists:
  - `Mombasa Terminus: 0 m · Coast` *(actual Miritini terminus area: ~35–68 m)*
  - `Voi: 560 m` *(topographic lookups: ~578–580 m)*
  - `Mtito Andei: 760 m` *(topographic lookups: ~731–756 m)*
  - `Nairobi Terminus: 1,795 m` *(incorrect — **1,795 m** is Nairobi city proper's approximate elevation, NOT the Syokimau terminus, which sits lower around **~1,618–1,624 m**!)*
- **Required Fix (Phase 1):** Confirm exact official figures via Kenya Railways engineering data or Survey of Kenya sheets (`SRC-08`), **or** avoid fragile single-meter claims and display **verified approximate bands** (or station order along the corridor from Coast to Highlands) without confusing Nairobi city elevation with Nairobi Terminus (Syokimau).

### F. Eliud Kipchoge (October 12, 2019 — INEOS 1:59 Challenge) — **NEEDS CLARIFICATION**
- **Current code:** `roomsData.ts:157` states `"On October 12, 2019, Kenyan champion Eliud Kipchoge broke the marathon barrier in Vienna — proving ... 'No Human Is Limited.'"` with time `01:59:40`.
- **Issue:** Omits the essential athletics distinction that **`1:59:40` (1:59:40.2) was NOT an official World Athletics marathon world record** because the INEOS 1:59 Challenge was a controlled, non-open exhibition with rotating pacemakers, a laser pace car, and moving-bicycle hydration (`SRC-09`).
- **Required Fix (Phase 1):** Add one concise, respectful clarifying sentence on the poster/archive card noting it was an unofficial barrier-breaking challenge in Vienna, distinct from his official open-race world records.

### G. Matatu Routes (`046 · 111 · 033`) — `[NEEDS VERIFICATION]`
- Corridors match public Nairobi transit listings (`SRC-11`), with Route **33** serving multiple Eastlands estate branches (e.g., Pipeline, Fedha, Embakasi, Utawala). Confirm exact stage naming with local Nairobi commuters during Phase 1 cultural review.

---

## 3. Rules for Separating Documented History from Fiction

1. **Archive Labelling:** Label entries cleanly in the Victory/Archive view as either **`Verified History`** (with source reference) or **`Fictional Case File`** (*Muthoni Wanjiru*, *Tariq Omondi*, *Director Ndegwa*, *The Unsent Ledger*).
2. **Real Historical Figures:** Never cast real people (e.g., Wangari Maathai, Eliud Kipchoge) as suspects, villains, or speakers of fabricated dialogue.
3. **No Invented Primary Evidence:** Do not put fabricated quotes inside real archival newspaper/telegram dates without making it unmistakably clear the document is a fictional dispatch.
4. **Difficult History Protocol:** Any future chapter touching colonial repression, slavery, land conflict, or political violence must undergo **early local historian & community consultation**, emphasize human agency and dignity, and avoid gratuitous violence or partisan oversimplification.

---

## 4. Cultural Review Gate (Pre-Release Requirement)

Before publishing any chapter:
- [ ] Minimum **2 independent Kenyan cultural reviewers** familiar with the era/region sign off on dialogue, slang, geography, and visual depictions.
- [ ] Every date, person, symbol, and technical detail verified against Section 1 sources (`SRC-xx`).
- [ ] Every fictional character & conspiracy explicitly distinguished from verified history in documentation and the Archive screen.
- [ ] Flag, coats of arms, and national symbols visually checked for respectful, accurate geometry.
- [ ] Swahili/Sheng expressions reviewed by fluent speakers for naturalness and spelling.

---

## 5. Related Documents
- [Narrative Bible](./NARRATIVE_BIBLE.md)
- [Competitive & Market Analysis](./COMPETITIVE_AND_MARKET_ANALYSIS.md)
- [Decisions & Open Questions](./DECISIONS_AND_OPEN_QUESTIONS.md)
