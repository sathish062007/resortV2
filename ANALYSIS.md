# Reference Repository Analysis: `alagappan567/restaurant-premium`

This document separates the analyzed repository (**The Wok — Chinese Kitchen & Cocktail Bar**) into three distinct layers: **1. UI & Structural Elements**, **2. Quantitative Figures, Assets & Design Tokens**, and **3. Modular Code Architecture**.

---

## 1. Separated Elements (UI & Interactive Sections)

| # | Element / Section | Visual & Interactive Composition |
|---|---|---|
| **00** | **Global Chrome** | **Floating Top Nav Pill** (`THE WOK` flame logo, links `HOME / COCKTAILS / MENU / KITCHEN`, scroll progress underline, `BOOK IN 3D` outline button, `BOOK A TABLE →` sun-yellow CTA) + **Bottom Crimson-Orange Marquee Ticker** with `✦` separators. |
| **01** | **Hero: Rotating Table** | Full-viewport split layout. Left: `镬气` vertical Chinese accent + eyebrow, `03 / 08 — FROM THE WOK` counter, two-line `Anton` display title (white + sun-yellow), description, dietary square badge, price in `₹`, `VIEW THE DISH →` pill, `←` / `→` buttons + 8-segment indicator bar, drag hint. Right: oversized cream linen circular dinner table with concentric rings, circular watermark (`SEA · FIRE & SMOKE · THE WOK`), 8 dishes arranged every `45°`, active orange brush-halo ring, drag-to-rotate + snap, progressive low-to-high image swap, live `OPEN NOW · UNTIL 23:30` status pill, and radial ingredient-burst dish detail overlay. |
| **02** | **Set Your Own Table** | Three-column interactive pre-order builder. Left: circular dark-wood-rimmed linen table where tapped dishes drop in with bounce + dark `×N` quantity badges. Center: crimson `SET YOUR OWN TABLE` headline, 5 category filter pills (`TO START`, `FROM THE WOK`, `FROM THE ROAST`, `NOODLES & RICE`, `SOMETHING SWEET`), scrollable dish rows with thumbnail, dietary dot, description, price, and `+` button. Right: sticky `"YOUR TABLE"` striped receipt ticket (`N ITEMS`, `CLEAR TABLE`, line items with `−` buttons, serrated bottom edge, live `TOTAL`, and `ORDER WITH MY BOOKING →` handoff button). |
| **03** | **The Kitchen + Combos** | Full-bleed dark wok-fire banner (`CLEAN FLAVOURS, FIERCE FIRE, HONEST INGREDIENTS`, `SEE THE MENU →` pill, `01 FULL FLAME · LIVE FROM THE LINE`), overlapped at the bottom by a 4-column combo grid (`DIM SUM PARTY BOX`, `ROAST DUCK FEAST`, `WOK & SPRITZ FOR TWO`, `SUNSET TABLE FOR SIX`) featuring category badge, yellow occasion tag (`CHEF'S PICK`, `SIGNATURE`, `DATE NIGHT`, `GROUP`), star rating + review count, strikethrough original price, current price, and green `Save ₹…` badge. |
| **04** | **Dining at The Wok** | Centered `FOOD & DRINKS` header + `DINING AT THE WOK` display title + 9 tall rounded photo strips (`Roast Duck`, `Dim Sum`, `Wok Station`, `Hand-Pulled`, `Oolong Service`, `Sichuan Pantry`, `Dumpling Bar`, `The Bar`, `Long Tables`). Inactive strips show rotated vertical labels; active strip expands smoothly (hover on desktop, tap + scroll-aware with 1/3-viewport tap lock on mobile). |
| **05** | **Cocktail Reel & Jelly Ribbon** | Top burgundy SVG wavy **Jelly Ribbon** (`NEGRONI ◆ LYCHEE SPRITZ ◆ CHAMPAGNE NIGHTS ◆ SUNSET SESSIONS ◆ NEON FRIDAYS`) with continuous sine sway and pointer-reactive curve displacement. Below: pinned scroll section with cycling typing/deleting prefix (`Wildly` / `Seriously` / `Deliciously`) + `DELICIOUS.`, 8 portrait cocktail cards (`01`–`08`) with oversized orange index numbers, horizontal scroll driven by vertical scroll, velocity-based card tilt wobble, and bottom `SCROLL → [bar] 01 / 08` indicator. |
| **06** | **Offers Slider** | Centered rounded crimson radial/striped promo banner (`Hand-folded DIM SUM BRUNCH FEAST`, `Happy Hour`, `Sunset Table`, `Tea Pairing`) with left/right circular arrows, pagination dots, central top-down dish plate + radial dashed ring + loose ingredient garnish, dashed `UP TO SAVE 30% OFF` circle badge, and `ORDER NOW` CTA. |
| **07** | **The Menu Book** | Scroll-driven 3D paper-flip book (`OPEN THE BOOK`). Faint geometric crimson backdrop + centered leather cover that opens into two-page cream spreads (`02`/`03`, etc.) with spine shading, Chinese chapter seals (`点`, `镬`, `烧`, `面`, `茶`), wavy red rules, dietary marks, dotted price leaders, and zero-depth flat snapping for crisp text. Bottom navigation bar with `←` / `→` buttons and chapter chips (`COVER`, `DIM SUM`, `FROM THE WOK`, `ROAST`, `NOODLES & RICE`, `BAR & TEA`, `TASTING`). |
| **08** | **Fire & Steam Split Wipe** | Outlined & solid marquee text behind a rounded `16:9` dual-station viewport (`02 FIRE · WOK HEI AT 400°` vs `03 STEAM · BAMBOO, SLOW & SOFT`). Interactive vertical divider with draggable white `← →` handle (gently auto-oscillates until user interaction), centered `TWO STATIONS. ONE KITCHEN.` + `BOOK A RESERVATION →`, and top-right glass card `TONIGHT · FROM 6 PM / Pick your seat in 3D / EXPLORE THE VENUE →`. |
| **09** | **Every Night Has a Mood** | Rounded crimson container (`AT THE BAR THIS WEEK — EVERY NIGHT HAS A MOOD.`). Endless seamless marquee of slightly tilted photo cards (`LATE NIGHT`, `RED ROOM`, `SICHUAN RITA`, `NEON FRIDAYS`, `SUNSET SESSIONS`, `LIVE SETS`) with yellow day/category pill, white footer with crimson title + round `↗` button. Hover/tap pauses strip, straightens & lifts card, fills arrow crimson, and reveals description drawer underneath. |
| **10** | **Booking Card & 3D Seat Picker** | One-screen reservation studio (`BOOK A TABLE`). Left: rotating seat-zone photo panel + live booking ticket (displays attached pre-order from Section 02). Right: date chips (next 7 days, closed days disabled from hours config), time slot chips, visual zone selector (`Bar counter`, `Terrace`, `Lounge`, `Sunset deck`), guest stepper (`1–20`), name/phone inputs, `REQUEST MY TABLE` (validates & stamps `REQUESTED` on ticket), and `BOOK IN 3D VIEW` modal trigger for interactive 3D-perspective seat selection. |

---

## 2. Separated Figures, Metrics & Design Tokens

### Visual & Color Tokens
- **Primary Crimson**: `#9E0B2D` (deep `#6E071E`, bright `#B11234`)
- **Hero Espresso / Ember**: `#5B2311` → `#43180A`
- **Sun Yellow**: `#F7C61F` / `#F5B81E`
- **Fiery Orange**: `#E84E1B`
- **Cream Linen / Book Paper**: `#EDE0CA` / `#F3ECE0`
- **Card Blush Surface**: `#FDF8F5`
- **Savings Badge Green**: `#1F7A3E` (bg `#ECFDF3`)
- **Typography**: `Anton` (display & prices), `Archivo` / `Archivo Expanded` (eyebrows, nav, UI controls), `Caveat` (handwritten offer accents), `Noto Serif SC` (Chinese seals/characters)

### Menu, Combos & Operational Figures
- **Signature Hero Ring (8 dishes @ 45° intervals)**:
  1. `Truffle Xiao Long Bao` — `₹595` (Non-veg, To Start)
  2. `Red Oil Wontons` — `₹475` (Non-veg, To Start)
  3. `Kung Pao Prawns` — `₹895` (Non-veg, From the Wok)
  4. `Charred Pak Choi` — `₹445` (Veg, From the Wok)
  5. `Cantonese Roast Duck` — `₹1,295` (Non-veg, From the Roast)
  6. `Dan Dan Noodles` — `₹545` (Non-veg, Noodles & Rice)
  7. `Prawn XO Fried Rice` — `₹645` (Non-veg, Noodles & Rice)
  8. `Mango Pomelo Sago` — `₹395` (Veg, Something Sweet)
- **Additional Menu Items (Set Your Own Table & Menu Book)**:
  - `Crispy Spring Rolls` (`₹345`, Veg)
  - `Prawn Har Gow` (`₹495`, Non-veg)
  - `Golden Pot Stickers` (`₹445`, Non-veg)
  - `Jade Spinach Dumplings` (`₹425`, Veg)
  - `Black Pepper Tenderloin` (`₹945`, Non-veg)
  - `Mapo Tofu` (`₹525`, Veg)
  - `Crispy Aromatic Duck` (`₹1,450`, Non-veg)
  - `Char Siu Pork Belly` (`₹795`, Non-veg)
  - `Wok-Tossed Hakka Noodles` (`₹465`, Veg)
  - `Jasmine Coconut Pudding` (`₹365`, Veg)
- **Kitchen Combos (4 cards)**:
  - `Dim Sum Party Box`: ~~₹2,180~~ `₹1,690` (`Save ₹490`, `4.9 ★ · 3.8K`, `CHEF'S PICK` / `STEAMER`)
  - `Roast Duck Feast`: ~~₹3,450~~ `₹2,750` (`Save ₹700`, `4.9 ★ · 2.1K`, `SIGNATURE` / `ROAST`)
  - `Wok & Spritz For Two`: ~~₹2,690~~ `₹2,190` (`Save ₹500`, `4.8 ★ · 1.6K`, `DATE NIGHT` / `WOK`)
  - `Sunset Table For Six`: ~~₹8,900~~ `₹6,990` (`Save ₹1,910`, `5.0 ★ · 940`, `GROUP` / `SHARING`)
- **Cocktail Reel (8 cocktails)**:
  `01 LYCHEE SPRITZ` (`₹650`), `02 NEON SOUR` (`₹725`), `03 JASMINE NEGRONI` (`₹750`), `04 OOLONG FASHIONED` (`₹795`), `05 YUZU SUNSET` (`₹695`), `06 SICHUAN MARGARITA` (`₹725`), `07 PANDAN COLADA` (`₹675`), `08 BLACK SESAME MARTINI` (`₹785`)
- **Opening Hours & Booking Rules**:
  - Open Tue–Sun `12:00 – 23:30` (Mon closed in date picker)
  - Guest capacity stepper: `1` to `20` guests
  - 4 Seat Zones: `Bar counter`, `Terrace`, `Lounge`, `Sunset deck`
  - Performance constraints from `HOW-WE-MADE.md`: cached geometry measurements (re-measured only on resize), RAF skip-when-idle, zero-3D-depth snap on resting book pages, lazy video/canvas activation when visible.

---

## 3. Separated Code Architecture

The original repo intentionally omits source code and documents the system design via `HOW-WE-MADE.md`, `PROMPTS.md`, and `PSEUDOCODE.md`. Our clean implementation separates concerns into:

1. **`js/data.js`** — Single source of truth for brand config, opening hours, dishes, combos, dining strips, cocktails, offers, menu book spreads, bar nights, and seat zones.
2. **`css/tokens.css` & `css/base.css` & `css/sections.css`** — Design tokens, shared chrome (nav pill, ticker, badges), and responsive section rules (`1600×900` desktop & `390×844` mobile).
3. **Feature Modules (`js/*.js`)** — Isolated vanilla ES/IIFE modules per interactive component:
   - `hero-table.js` (ring layout, drag/snap, ingredient burst modal, live open badge)
   - `set-table.js` (table drop slots, quantity badges, sticky receipt, booking pre-order bridge)
   - `dining-strips.js` (desktop hover + mobile scroll/tap lock)
   - `cocktail-reel.js` (typing prefix, scroll-to-X pin, velocity tilt, SVG jelly ribbon)
   - `offers-slider.js` (promo carousel)
   - `menu-book.js` (scroll-driven 3D rotateY leaves + zero-depth sharpness snap)
   - `fire-steam.js` (canvas wok embers & steam wisps + split wipe drag handle)
   - `mood-cards.js` (infinite loop + expandable details drawer)
   - `booking.js` (hours-aware date chips, live ticket, pre-order integration, 3D venue seat picker modal)
   - `main.js` (nav scroll spy, progress bar, smooth scroll, initialization)
