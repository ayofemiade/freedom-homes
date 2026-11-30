# Assets and their sources

| Asset | Where it lives | Source | Licence / status |
| :-- | :-- | :-- | :-- |
| Listing data (99 listings) | `src/data/listings.json` (from `research/listings-snapshot-2026-11-30.json`) | `FreedomHomes_listings.xlsx`, MoyoCode research of Freedom Homes' Nigeria Property Centre listings, 30 Nov 2026 | Freedom Homes' own listing facts. Shown as a dated snapshot; not live. |
| Business facts (name, office, phones) | `src/data/business.ts` | `FreedomHomes_brief.md` and the master brief | Confirmed by the brief. The WhatsApp number is the one that replied. |
| Typeface: Archivo (variable, width 62–125) | Self-hosted at build by `next/font/google` | Omnibus-Type, via Google Fonts | SIL Open Font Licence 1.1 (commercial use and self-hosting allowed). |
| Street and building drawings | `src/components/board/buildings.tsx` (inline SVG) | Drawn in code for this project by MoyoCode | Original. **Illustrations of property types, not specific listings**, and labelled as such on the page and in the footer. |
| Icons (two arrows) | `src/components/ui/Icons.tsx` | Drawn in code | Original. |
| Listing photographs | **None used** | Nigeria Property Centre listing pages | **Not licensed for reuse.** NPC's terms exclude listing photos and descriptions from its CC BY 4.0 licence. Needs Freedom Homes' permission, ideally with the original files. |
| Stock, AI-generated or "mood" photography | None | n/a | Deliberately not used. |
| Logo / brand colours | None | n/a | Freedom Homes has no known logo. The wordmark is set in Archivo as part of the concept. |

## Adding photographs later
1. Freedom Homes sends the original photos (or written permission).
2. Put the originals in `research/originals/<FH-ref>/` (git-ignored).
3. Write `scripts/optimize-images.mjs` (sharp is installed) to produce WebP at 640/1080/1600 widths in `public/listings/<FH-ref>/`.
4. Fill `photos: []` for that listing in `src/data/inventory.ts`.
5. Render the image field in `Board.tsx`: 4:5 for houses, 16:9 for land and commercial; exteriors square-on, in daylight.
