# Implementation plan: The Board

## Architecture
- **Next.js 16.4 App Router**, one route (`/`). Server Components by default; the page is fully static (no `searchParams`, no fetches).
- **Client islands**, each with minimal props:
  - `Nav`: scroll state, menu, active section.
  - `Street`: building buttons that set the filter.
  - `Find`: the register and its filters.
  - `AreaLinks`, `PaperLinks`: filter buttons.
  - `Composer`: the WhatsApp message builder.
  - `Reveal`: adds the "inview" class for the board wipes.
- **Shared filter state:** a tiny external store (`lib/filter-store.ts`, read with `useSyncExternalStore`). Street, Areas, Papers and Commercial set it; Find reads it. There is no context provider, so the server tree stays server.
- **Data:**
  - `src/data/listings.json` is the snapshot, copied from `research/`.
  - `src/data/inventory.ts` holds the types, the `category` derivation, formatters and aggregate counts, all computed at build time.
  - `src/data/featured.ts` holds the curated references.
  - `src/data/copy.ts` holds all copy, with `// pending` marks.
  - `src/data/business.ts` holds the confirmed contact facts.
- **Future backend:** components consume `Listing[]`, so a CMS or database later replaces the JSON import with a fetch. Nothing else changes.

## Component structure
```
src/app/layout.tsx         fonts, metadata (noindex), skip link
src/app/page.tsx           section order
src/app/globals.css        tokens (@theme), type roles (@utility), motion keyframes
src/components/
  layout/ConceptStrip.tsx, Nav.tsx (client), Footer.tsx
  board/Hero.tsx, Street.tsx (client), buildings.tsx (SVG parts shared by Street and Glyph), Glyph.tsx
  range/Range.tsx, Board.tsx (one listing board), Ladder.tsx (client, small)
  find/Find.tsx (client), FindRow.tsx, filters.ts
  areas/Areas.tsx, AreaButton.tsx (client)
  commercial/Commercial.tsx
  papers/Papers.tsx, PaperButton.tsx (client)
  enquire/Enquire.tsx, Composer.tsx (client)
  ui/Action.tsx (WhatsApp/phone links), Reveal.tsx (client)
src/lib/whatsapp.ts, format.ts, filter-store.ts
```

## Dependencies (already installed; nothing new)
- `gsap` with Flip only: dynamically imported inside Find on first filter change, so it never touches the first load.
- `@gsap/react`: not needed (no timelines). **It will be removed** to avoid an unused dependency.
- `lucide-react`: three icons at most (WhatsApp is drawn as a simple SVG glyph; arrow-up-right; menu/close are drawn in CSS). **It will be removed if unused.**
- Motion for React: not added. CSS covers the hover and menu transitions, and GSAP Flip covers the one layout animation.

## Assets
- **Fonts:** Archivo variable via `next/font/google` with `axes: ['wdth']`, subsets latin + latin-ext, self-hosted at build, `display: swap`, with an automatic fallback to limit layout shift.
- **Drawings:** inline SVG, hand-drawn in code. About 6 buildings at roughly 1–2 KB each, no image requests.
- **Photographs:** none (blocked; see `docs/RESEARCH.md`). `Listing.photos` is an empty array.
  - When photos arrive: originals go into `/research/originals` (git-ignored), `scripts/optimize-images.mjs` builds WebP at 640/1080/1600 widths, and Board renders a `next/image` field.
- **OG image:** `app/opengraph-image.tsx`, generated at build: the hero lettering on paper.

## Animation implementation
| Motion | How it's built | Reduced motion |
| :-- | :-- | :-- |
| Street draw | `stroke-dasharray`/`dashoffset` keyframes, `pathLength="1"` on each path, staggered `animation-delay` per building, 1.6s total, `ease-camera` | `@media (prefers-reduced-motion: reduce)` sets `animation: none` |
| Lettering wipe | Each line is a span with `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)`, 520ms each, 90ms stagger. The hero runs it on load. Range boards run it when `Reveal` sets `.inview`; the hidden state only applies under `.js-reveal`, a class added by script, so without JS the lettering is visible. | No clip at all |
| Register re-order | `Flip.getState(rows)`, change state, then `Flip.from(state, {duration: .22, ease: "power2.out", absolute: false, onEnter: fade 0→1, onLeave: fade})` in a layout effect | Skipped |
| Menu | `clip-path: inset(0 0 100% 0)` → `inset(0)`, 280ms | Instant |
| Hovers | `transition: color, background-color, border-color, transform` 180ms | Kept (no spatial motion except a 4px arrow nudge, which is removed) |

There are no scroll-scrubbed animations, so the phone layer-memory risk is minimal. It will still be measured.

## Responsive strategy
- **Breakpoints:** phone <640, tablet 640–1023 (portrait tablets use the phone/tablet composition), desktop ≥1024, wide ≥1600 (content capped at 1680px; the street extends full bleed).
- **Display sizes** use `min(vw, svh, rem)` so short laptop screens (1265×598) fit the hero.
- **Street:** desktop is a single SVG scaled to full width; phones get a horizontal snap strip of the same SVG at a fixed 900px drawing width.
- **Find:** the desktop grid row becomes the two-line phone row via container queries on the register.

## Accessibility requirements
- A skip link to `#find`. Landmarks: header/nav, main, sections with `aria-labelledby`, footer.
- One `h1` (the board lettering), with `h2` for each section.
- Every street building is a `<button>` with a name ("Show 36 detached houses"). The SVG drawing is `aria-hidden`; the buttons carry the meaning.
- Filters are native `select`, radio and checkbox controls with labels. The result count is announced in an `aria-live="polite"` region.
- Focus is `:focus-visible` with a 2px outline (currentColor) at 3px offset, and `scroll-padding-top` clears the sticky nav (WCAG 2.4.11).
- Targets are at least 44×44px for primary actions and at least 24px for everything else.
- External links: `target="_blank" rel="noopener"` plus an sr-only "(opens in a new tab)".
- Contrast tokens are measured in CREATIVE_DIRECTION.md §7. The red is never used for body copy on the wall below 18px bold (4.65:1 passes AA anyway).
- Reduced motion is honoured everywhere. Content is never hidden waiting for JavaScript.

## Performance strategy
- Static HTML, with only small client islands. GSAP loads on demand.
- **Target:** under 90 KB of JS gzipped on first load.
- One variable font file per subset.
- No images in the first view: the LCP element is the hero lettering (text), so LCP should be close to FCP.
- No layout shift: font fallback metrics, fixed SVG aspect ratios.

## SEO
- Title: "Freedom Homes · Property for sale and to let across Lagos (concept)". A description built from real inventory facts.
- **`robots: noindex, nofollow` while it is an unapproved concept,** so it can't compete with or impersonate the business in search.
- **No structured data claiming ratings.** A `RealEstateAgent` JSON-LD with name, address and phone could be added after Freedom Homes approves; it is left out of the concept.

## Testing approach
1. `npm run typecheck`, `lint`, `build` after every section.
2. Production server on :3125, then `qa-screenshots.mjs` at 1265×598@1.5, 1440×900, 1920×1080, 768×1024, 390×844@3 and 375×667. **Every frame is opened and critiqued.**
3. A throwaway interaction script (playwright-core):
   - clicks each street building and asserts the Find filter and count;
   - applies each filter, the empty state and clear;
   - checks "show more";
   - parses every WhatsApp href and asserts the reference;
   - checks every `tel:` link;
   - checks the menu's open, Esc and focus trap;
   - asserts that every anchor target exists.
4. Reduced motion and JS disabled: first frame screenshots.
5. Axe-style checks via playwright: names, labels, contrast spot checks. Plus a keyboard tab-through recording focus positions against the nav height.
6. Lighthouse (desktop and mobile) and layer memory at 390×844@3.
