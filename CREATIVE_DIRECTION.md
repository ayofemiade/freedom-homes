# Creative direction: The Board

> **The concept in one sentence:** Freedom Homes' website is built like a Lagos property signboard, and the line drawing of a Lagos street at the top is how you search.

Status: selected. The three earlier concepts were rejected by MoyoCode on 30 Nov 2026 and are archived in `docs/rejected/`.

---

## 1. The question
*If one of the best studios in the world designed Freedom Homes' website, what would make it recognisably different from every other real estate site?*

It would start from the material that only this business has, not from "luxury":
1. **A developer in Lagos.** In Lagos, property is sold on painted boards: a board on the wall or the fence that says what the property is, what papers it has, and a phone number. It is the most local, most trusted and most direct property medium in the city. No property website uses it.
2. **Breadth that a "luxury" site would hide.** Mini flats at ₦3m a year, Omole duplexes at ₦700m, Banana Island at ₦7bn, warehouses, two filling stations and Eko Atlantic land. A Lagos street holds all of these side by side, so the site shows a street.
3. **Papers.** Lagos owners paint "THIS HOUSE IS NOT FOR SALE" on their walls to stop fraudulent sales (a common inscription; see Jarus Hub, *Acquiring a Property in Nigeria*). Title is the city's anxiety. A board that states the papers plainly, while saying they still need a lawyer, answers it.
4. **No permitted photographs.** Every image on a property website is normally a photo. Here, until Freedom Homes says yes, there are none. The board format doesn't need photos to be complete: real Lagos boards are lettering. When photos arrive, they take the board's image field.

## 2. Internal evaluation (directions weighed privately, then rejected)
| Direction | Why it was rejected |
| :-- | :-- |
| Editorial "dossier" serif on limestone (the earlier Concept 1) | Looks like every AI "quiet luxury" site: serif plus sans, hatched boxes. |
| Price scale as the hero (the earlier Concept 3) | Spectacle that rests on asking prices and on a doubtful ₦18m record. |
| Schematic map of Lagos | Wrong in places locals will notice; poor on phones. |
| Lagos place photography (Creative Commons) as the mood | Real but generic. The photos show the city, not the business, and would read as stock. |
| Typological museum catalogue (drawings only) | Elegant but cold and not Lagos-specific. **Its drawings survive inside The Board** as the street. |
| "This house is not for sale" as the whole concept | Negative, and a one-liner. **It survives as one moment**: the papers section. |
| Danfo-yellow field (Lagos bus yellow) | Loud, reads as caution tape, and is close to Kéré Architecture's ochre. |

**Scores (1–5):** The Board scored 5 for originality, 5 for brand relevance, 4 for visual quality, 5 for usability/conversion (the phone number is the call to action), 4 for feasibility, a pass on the honesty gate, and 5 for mobile. No other direction scored above 21 of 30.

## 3. Brand interpretation
- **Who Freedom Homes is (from the record):** a Lagos developer and agency, based in Omole Phase 1, Ikeja, with 99 listings across 20 areas.
- **What it should feel like:** the most competent board on the street. It's direct and local, specific about what's for sale, honest about the papers, and one call away. Its confidence comes from the precision of the lettering, not from gold.
- **What it must never pretend:** verification, history, testimonials, live availability.

## 4. Audience and emotional direction
The audiences are in `DESIGN_STRATEGY.md` §2: high-value buyers, mid-market buyers, tenants, commercial investors, land buyers and Nigerians abroad.

**The emotional arc:**

| Stage | Visitor's feeling | Section |
| :-- | :-- | :-- |
| Beginning | Recognition: "that's how property is sold here, done properly" | Board and street |
| Middle | Range: "they have something at my level" | The range |
| | Reach: "they're in my area" | Areas |
| | Seriousness: "they handle real assets" | Commercial and land |
| | Reassurance: "they tell me the papers" | Papers |
| End | Action: one tap to WhatsApp | Enquiry |

## 5. Visual identity
- **The board** is the unit of the system. It is a flat, rectangular panel of "board white" with lettering, a papers line and a phone line, a hairline frame, and square corners. There are no posts, no rust and no fake wood: the board is a typographic format, not an illustration of a board.
- **The street** is a single continuous architectural elevation of one Lagos street in fine ink line. From left to right:
  - a warehouse
  - a filling station canopy
  - a block of flats
  - a detached duplex with its BQ
  - a terrace
  - a fenced plot with a "LAND FOR SALE" board

  These are the five categories the inventory falls into. Every building is a button. The drawing is labelled "Drawing of property types. Not a specific listing."
- **The wall** is the page ground (warm cement). Boards and the street stand on it. The papers section switches to the night field (ink).

## 6. Typography: one family, the sign-writer's widths
**Archivo** (Omnibus-Type, SIL Open Font Licence), a variable font with width 62–125 and weight 100–900. It contains ₦ (tested in Edge).

**Why one family:** Lagos sign-writers letter a whole board in one alphabet, condensing it to fit. The system does the same, so hierarchy comes from width, weight and case, not from pairing a "fashionable serif" with a sans.

| Role | Width | Weight | Case | Size | Leading | Tracking |
| :-- | :-- | :-- | :-- | :-- | :-- | :-- |
| `board`: lettering on the hero board and the range boards | 62 | 800 | Caps | min(8.4vw, 13.5svh, 9.5rem) | 0.88 | 0 |
| `head`: section titles | 70 | 750 | Caps | clamp(2.2rem, 4.6vw, 4.4rem) | 0.92 | |
| `lead`: standfirsts | 100 | 400 | Sentence | clamp(1.15rem, 1.6vw, 1.45rem) | 1.4 | max 38ch |
| `body` | 100 | 400 | Sentence | 1.0625rem | 1.55 | max 62ch |
| `price` | 85 | 650 | | | | tabular figures |
| `meta`: areas, references, papers | 100 | 500 | | 0.8125rem | | +0.02em, tabular figures |
| `label` | 110 | 600 | Caps | 0.75rem | | +0.06em |

The `label` style is used only for real labels (sale/rent, the document), never decoratively.

## 7. Colour: a sign-writer's palette
Lagos boards are painted in blue-black and red on white. Contrast measured (WCAG):

| Token | Hex | Use |
| :-- | :-- | :-- |
| `paper` (board white) | #F3F1EC | Boards, nav, inputs |
| `wall` (cement) | #E2DDD2 | Page ground |
| `ink` (sign-writer blue-black) | #141A28 | Lettering and text; night field. Ink on paper 15.40:1; on wall 12.84:1 |
| `ink-2` | #4A5163 | Secondary text and control borders. 7.02:1 on paper, 5.86:1 on wall |
| `red` (sign-writer red) | #B2301C | **The phone/WhatsApp action and nothing else.** On paper 5.58:1, on wall 4.65:1, paper on red 5.58:1 |
| `rule` | #C7C0B2 | Decorative hairlines only (1.60:1; never a control border) |
| `paper-dim` | #B9BDC7 | Secondary text on ink: 9.24:1 |

**Forbidden pair:** red on ink (2.76:1). On the night field, the action inverts to paper on ink. The red appears only where the action is "contact Freedom Homes"; its uses are counted in QA.

## 8. Photography direction
- **Now:** no listing photographs (NPC terms; permission pending). No stock, no AI imagery and no Lagos "mood" photos. The drawings and the lettering carry the page.
- **When Freedom Homes supplies photos:**
  - Each board gains a photo field (4:5 for houses, 16:9 for land and commercial), shot or cropped square-on, like an elevation, so the photos rhyme with the street drawing.
  - Exteriors in daylight come first; interiors only on the property's own page (future scope).
  - No sky replacement and no retouching that changes the property.
- The data model already has `photos: []` per listing. When it's empty, the board is pure lettering, which is still a complete design.

## 9. Composition principles
1. **Boards stand on lines.** Every board and drawing aligns to a ground line (a 1px ink rule). The page reads as a street receding downward.
2. **Twelve columns, used asymmetrically.** Lettering occupies 7–8 columns; the opposite side holds the plain-language facts. Sections alternate their weight from left to right; nothing is centred except the phone number in the enquiry section.
3. **The scale of a board follows its content, not its price.** A land board is wide because a plot is wide; a mini-flat board is not made small.
4. **No cards.** Lists are registers: rows on rules. The boards are the only panels, and they mean something.
5. **Density changes with purpose:** the hero is sparse, the range is generous, the register is dense and efficient, the papers section is quiet, and the enquiry is one large line.

## 10. Motion philosophy: "lettered on"
**One verb: lettering is painted on, a line is drawn.** Motion shows the making of a sign, then stops.

| Motion | Where | Engine | Reduced motion |
| :-- | :-- | :-- | :-- |
| Street drawing draws on (stroke dash), building by building, about 1.6s once | Hero | CSS keyframes (no JS needed; it runs on the first frame) | Drawn at rest |
| Board lettering wipes on left to right, line by line, like a brush stroke (`clip-path`), about 0.5s per line once | Hero board; each range board on first entry | CSS + IntersectionObserver class | Shown at rest |
| Register rows re-order and settle when filters change (FLIP) | Find | GSAP Flip, dynamically imported | Instant |
| Building highlight on hover/focus (paper fill, label underline) | Street | CSS | Same (no movement) |
| Menu panel opens with a clip reveal from the top | Mobile menu | CSS | Instant |

Nothing moves while someone reads: no parallax on text and no looping animations. Content is never hidden waiting for JavaScript: the hero is complete in the server HTML, and range boards are hidden for the wipe only once JS has confirmed that the IntersectionObserver is running.

## 11. What makes it different from other real estate websites
- The hero isn't a photo of a mansion with a slogan. It's lettering that says what's for sale, a phone number, and a drawn street you can click.
- The search starts from *a kind of building on a street*, not a dropdown.
- Every price point gets the same board. A ₦3m mini flat and a ₦7bn house are lettered with equal care.
- The papers are on the board, in the same alphabet as the price, with a plain statement of what that does and doesn't mean.
- One alphabet, one red, one action.
- It could belong only to a Lagos property firm.
