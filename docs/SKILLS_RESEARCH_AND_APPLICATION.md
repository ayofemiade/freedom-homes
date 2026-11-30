# Skills and tools actually used

| Skill / tool | Read | What it changed |
| :-- | :-- | :-- |
| **world-class-website** (SKILL.md + creative-direction, design-system, stack, QA, skills references; `tools/qa-screenshots.mjs`, `tools/browser.mjs`) | Yes | Set the process: research, then the concept, then a section-by-section build checked in Edge at fixed review sizes. Honesty rules (no invented facts, labelled drawings, `// pending` copy). Type sized by width *and* height (`min(vw, svh)`), red reserved for one action, scroll-padding for focus. Its "three concepts then stop" step was overridden by MoyoCode's instruction for this round: one concept, no stop. |
| **frontend-design** | Yes | Commit to one bold direction; distinctive type. Its suggestions of grain, gradient meshes and custom cursors were **not** used (the brief forbids them). |
| **ui-ux-pro-max** (rules and checklist only) | Yes | Pre-delivery checks: cursor on clickables, hover feedback 150–300ms, no layout-shifting hovers, review widths 375/768/1024/1440. Its style generator was not used. |
| **gsap-scrolltrigger** | Yes (useGSAP, matchMedia, cleanup) | Kept GSAP to one job, Flip for register re-ordering, loaded on demand. No ScrollTrigger: nothing is scroll-scrubbed. `@gsap/react` was removed as unnecessary. |
| **accessibility** (WCAG 2.2) | Yes | 2.4.11 focus not obscured (sticky filter bar removed), 2.5.8 target size (register links enlarged), 2.5.3 label in name (aria-labels replaced), skip link, native controls. |
| **vercel-react-best-practices** | Yes (rule index) | Server components by default; small client islands; GSAP dynamically imported; derived state during render instead of setState in an effect (paging reset). |
| **animation-designer**, **motion-framer**, **modern-web-design**, **performance**, **core-web-vitals** | Listed and skimmed, not studied in depth | Motion for React was not installed (the CSS + Flip pair covers the four motions). Performance was handled by measurement (Lighthouse, transfer sizes) rather than these skills' checklists. |
| Next.js 16 bundled docs (`node_modules/next/dist/docs`) | Fonts (`axes`, `display`, fallback) and caching sections | Archivo loaded with `axes: ['wdth']`; static page compatible with `cacheComponents`. |
| Playwright (MCP and playwright-core with Edge) | n/a | Reference research, every screenshot, the 32-check interaction script, contrast and focus scripts. |
| Lighthouse 13.6 (npx, Edge) | n/a | Performance, accessibility and best-practice measurements, run several times because of variance. |
| WebSearch | n/a | Freedom Homes' public presence; Lagos "not for sale" inscription; Awwwards references. |
