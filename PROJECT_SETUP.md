# Project setup

Freedom Homes homepage demo: an independent concept by MoyoCode, not the official Freedom Homes website.

## Starting state (30 Nov 2026)
- The folder held only an empty git repository (branch `main`, no commits).
- The research files were found outside the project, in `Documents/Moyo-AI/docs/revenue/clients/`:
  - `FreedomHomes_brief.md`
  - `FreedomHomes_listings.xlsx`
- The workbook was copied into `research/`.

## Stack
| Layer | Choice | Version |
| :-- | :-- | :-- |
| Framework | Next.js App Router, `src/`, Turbopack (`cacheComponents: true` from the scaffold) | 16.4.6 |
| UI | React, Server Components by default | 19.3.0 |
| Language | TypeScript, strict, `@/*` alias | 5 |
| Styling | Tailwind CSS 4 (CSS-first `@theme`) | 4.3.3 |
| Motion | GSAP (Flip only, dynamically imported by the register). Everything else is CSS. | 3.x |
| Images | None yet. `sharp` is installed for the photo pipeline once Freedom Homes approves photos. | |
| QA | `playwright-core` driving the installed Microsoft Edge (no browser download) | |
| Lint and format | ESLint 9 flat config (`eslint-config-next`), Prettier + `prettier-plugin-tailwindcss` | |

Removed or not installed on purpose:
- **`@gsap/react` and `lucide-react`.** Installed at setup, removed when unused.
- **Motion for React.** GSAP covers the few motions planned.
- **Smooth-scroll libraries.** No scroll hijacking.
- **Component kits.** They produce the template look this project avoids.

## Scripts
| Command | What it does |
| :-- | :-- |
| `npm run dev` | Development server on http://localhost:3000 |
| `npm run build` / `npm start` | Production build and server |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run format` / `format:check` | Prettier |

(The `images` script entry is reserved for the future photo pipeline; `scripts/optimize-images.mjs` does not exist yet.)

## Verified (30 Nov 2026)
- `typecheck`, `lint` and `build` all pass on the scaffold.
- `next start -p 3125` serves the page.
- Edge screenshots at 1440×900 and 390×844 show no console errors and no horizontal overflow.

## Running locally
1. Install Node 20 or newer (built with Node 24.16).
2. Run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

After any `npm run build`, restart `npm run dev`, because a parallel build can leave the dev server serving stale CSS.

## Folders
- `research/`: the workbook, plus `listings-snapshot-2026-11-30.json` (structured copy of all 99 listings, with stable `FH-<ref>` references).
- `docs/`: research, references, creative direction, and `comps/` (static HTML concept comps that open from disk).
- `qa-shots/`: screenshots (git-ignored).
