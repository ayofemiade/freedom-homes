# Design reference analysis

## Method
- Driven in Microsoft Edge (playwright-core) at 1440×900 and at 390×844 with an iPhone user agent.
- Frames at 0 / 20 / 45 / 70% of each page, plus computed fonts, colours, headings and nav.
- Screenshots are in `qa-shots/refs/` (r0 = Inigo, r4 = Hubtown, r5 = Kinfolk).

**Limits:**
- **The Modern House** returned a Cloudflare bot check, so it was not analysed. No attempt was made to get past the check.
- **Living Architecture** sat behind a cookie wall.
- Cookie banners were not dismissed, and hover was not tested.
- Video was seen only as still frames.

## Inigo (inigo.com): estate agency for historic UK homes
- **Observations:**
  - Big Caslon italic display at 66px, Adobe Caslon for headings, Söhne 12px uppercase for UI.
  - Grounds are warm greys (#E8E5E6, #DFDBDC) with one slate panel (#4C5B61).
  - Page length is 5.6 screens.
  - The hero is a split: a full-bleed interior on one side, a small exterior on the slate panel, and one italic phrase across the seam.
  - Property cards are image-led: name and price on one line, place and tenure on the next, all in the serif.
- **What works and why:**
  - The type does the luxury work, with no gold and no black.
  - Price and **tenure (Freehold/Leasehold)** sit on the card as equals. Tenure is the UK cousin of Nigerian title documents, which proves that buyers read legal status as a headline fact.
- **What fails:**
  - A large cookie sheet covers half of the first view on phones.
  - The mobile hero is a crop of the desktop one.
- **What to learn:**
  1. Let the serif carry status.
  2. Put the legal status on the card itself.
  3. Restraint reads as confidence.

## Kinfolk (kinfolk.com): editorial magazine
- **Observations:**
  - Custom serif deck at 50px, sans at 25px for standfirsts.
  - Sage grounds (#DBDED5) alternate with white.
  - 17.6 screens long.
  - Huge all-caps statements set edge to edge ("TAKING PLAY SERIOUSLY").
  - Sections are separated by a 1px black rule with "View All" right-aligned.
- **What works:** the rule-and-heading rhythm makes a long page navigable, and the scale contrast between statement and body creates tempo.
- **What fails:**
  - Grey placeholder boxes appear while images lazy-load.
  - The length is acceptable for a magazine but not for a business homepage.
- **What to learn:**
  1. Rules as structure, not boxes.
  2. One huge statement per section at most.
  3. Use the standfirst (a large lead paragraph) instead of more headings.

## Hubtown (hubtown.co.in): Indian developer, Awwwards Site of the Day, Jun 2026
- **Observations:** after 3.5 seconds the site still showed a full-screen "LOADING CONTENT 40%" preloader on a near-black ground (#020A18).
- **What to learn (as a warning):** preloaders and heavy WebGL hold back the content. On Lagos mobile networks a serious buyer would see a progress bar instead of a property. **No preloader, and the first frame must be server-rendered.**

## Synthesis
| Principle | From | Applied to Freedom Homes |
| :-- | :-- | :-- |
| Legal status shown beside the price | Inigo (tenure) | The title document stated in each listing sits on the card at equal weight to the price |
| The serif carries status; no gold | Inigo, Kinfolk | One editorial serif, warm grounds, no black-and-gold |
| Rules, not boxes | Kinfolk | 1px rules divide content; no rounded card grid |
| A large standfirst instead of feature lists | Kinfolk | Short, specific copy from real inventory facts |
| Content first, no loader | Hubtown (counter-example) | Server-rendered first frame, no preloader |

**What none of the references does:** none treats *paperwork* as part of the experience. Each one sells mood, place or architecture. In Lagos, the first question a serious buyer (especially from abroad) asks is "what are the papers?". A site that answers that question openly, honestly and consistently, while making clear that the papers still need a lawyer's review, is where Freedom Homes can stand apart.

**Look-alike risks to avoid:**
- Inigo's split hero with a phrase across the seam.
- Kinfolk's edge-to-edge all-caps statements.
