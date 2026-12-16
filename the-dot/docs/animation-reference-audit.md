# Animation Reference & Pre-Implementation Audit

**Date:** 2026-12-15  
**Repository:** `The-Dot-Official-Co` (`main` @ `d6301d1`, clean working tree, 1 commit ahead of `origin/main`)  
**Application Root:** `the-dot/`  
**Status:** Pre-implementation audit complete (Sections 3.A, 3.B, 3.C). Ready for Phase 1.

---

## 1. Repository Audit (Section 3.A)

### Stack & Configuration (`the-dot/package.json`)
- Next.js `16.3.8`, React `19.2.8`, TypeScript `^5`, Tailwind CSS `^4`
- GSAP `^3.15.0` (with `ScrollTrigger`), Motion (`motion`) `^14.1.0`, Lenis `^1.3.26`
- `@react-three/fiber` `^9.3.0`, `@react-three/drei` `^10.7.4`, `three` `^0.179.1` (retained for `About.tsx` → `RobotScene3D.tsx`)
- Local Next.js docs checked per `AGENTS.md` at `the-dot/node_modules/next/dist/docs/index.md`.

### Current Scrolling & Scene Architecture
- `src/app/layout.tsx` renders `<Navigation />` globally above `{children}`.
- `src/app/page.tsx` renders `<SectionManager />`.
- `SectionManager.tsx` manages four scenes (`hero`, `services`, `work`, `team`), each inside an independent `[data-scene-scroll][data-active="true"|"false"]` scroll container (`h-[100svh] overflow-x-hidden`).
- **Critical note on `SmoothScroll.tsx`:** `SmoothScroll.tsx` exists in `src/components/` but is not currently mounted in `layout.tsx` or `SectionManager.tsx`. Homepage GSAP `ScrollTrigger` instances (`About.tsx`, `WhyUs.tsx`) bind explicitly to `section.closest('[data-scene-scroll][data-active="true"]') ?? section.closest('[data-scene-scroll]') ?? undefined`.
- Standalone routes: `/about`, `/services`, `/contact`, `/book-a-call`, `/privacy-policy`, `/terms-and-conditions`, `/cookie-policy`.

### Affected Components & Consumer Map
| Component | Consumers | Current Implementation Summary |
|---|---|---|
| `Button.tsx` | `ContactCTA.tsx`, `MobileMenu.tsx` | Magnetic pull (`translate3d`), `hover:scale-[1.02]`, `active:scale-[0.98]`, arrow shift (`group-hover:translate-x-1`), variants `primary`, `secondary`, `darkContext`. |
| Primary CTAs outside `Button.tsx` | `Hero.tsx` (`Start a Project` → `/contact`), `Footer.tsx` (`Contact Us` → `/contact`) | Custom `<Link>` pill implementations separate from `Button.tsx`. |
| `SelectedWork.tsx` / `WorkStack.tsx` / `WorkCube3D.tsx` / `WorkCard.tsx` | `SectionManager.tsx` (`work` scene) | 4-face R3F cube with page-mapped 6 projects, 5s autoplay, wheel interception (`WHEEL_COOLDOWN = 1000`), `WorkCard.tsx` exports `WorkProject`. No `/work` routes exist at `d6301d1`. |
| `Services.tsx` / `ServiceCard.tsx` | `SectionManager.tsx` (`services` scene), `src/app/services/page.tsx` | 3D perspective carousel (`rotateY: ±19deg`), 5s autoplay, drag gesture, `ServiceVisual` artwork embedded in `ServiceCard.tsx`. |
| `WhyUs.tsx` | `HomeScene.tsx` | Vertical curved SVG route (`ROUTE_PATH`), scrubbed `strokeDashoffset`, alternating 5-item image/copy layout. |
| `Approach.tsx` | Unused at `d6301d1` | Separate 4-step dark card ("How we partner"); untouched. |

### Mascot Event Contracts (`NavigationTrigger.tsx`)
- **Work scene (`work`):**
  - Dispatched by `NavigationTrigger`: `dot:work-docked-state`, `dot:work-header-show`, `dot:work-intro-pull`, `dot:work-reset`.
  - Listened by `NavigationTrigger`: `dot:work-pull-start`, `dot:work-settled`, `dot:work-interaction`.
  - DOM anchors: `[data-dot-work-home]`.
  - **Baseline bug observed:** `SelectedWork.tsx` hides its header until `dot:work-header-show`, and `WorkStack.tsx` keeps right-panel project copy hidden until `WorkCube3D` `onSettled` fires (~2.5s after entering scene).
- **Services scene (`services`):**
  - Listened by `NavigationTrigger`: `dot:services-change`, `dot:services-carousel`, `dot:services-explore`.
  - DOM anchors: `[data-dot-services-home]`, `[data-dot-services-explore-anchor]`.

---

## 2. Visual Baseline (Section 3.B)

Captured across all 5 required viewports (`1440×900`, `1920×1080`, `1024×768`, `768×1024`, `390×844`) in `the-dot/docs/screenshots/baseline/`:
- `baseline-1440x900-hero.png`, `baseline-1440x900-why-us.png`, `baseline-1440x900-footer.png`, `baseline-1440x900-services.png`, `baseline-1440x900-work.png`
- `baseline-1920x1080-hero.png`, `baseline-1024x768-hero.png`, `baseline-768x1024-hero.png`
- `baseline-390x844-hero.png`, `baseline-390x844-why-us.png`, `baseline-390x844-services.png`, `baseline-390x844-work.png`

### Recorded Baseline Issues & Behaviour
- **Console:** 0 errors, 0 warnings across `/`, `/#services`, `/#work`, and `/services`.
- **Hero + Preloader:** Preloader (`role="status"`) clears cleanly; at `390×844`, right-edge curved nav handle overlaps Hero subtitle and `Explore Our Work` button.
- **Primary CTAs:** `Hero.tsx` (`Start a Project` → `/contact`), `Footer.tsx` (`Contact Us` → `/contact`), `ContactCTA.tsx` (`Book a discovery call` → `/book-a-call`), `MobileMenu.tsx` (`Book a discovery call` → `/book-a-call`) do not share a unified Dot Button interaction.
- **Services (`#services` & `/services`):** Perspective carousel (`01`–`04`); `/services` renders a duplicate heading above `<Services />`; card `04` tag overlaps bottom-right circular arrow.
- **Selected Projects (`#work`):** Right-hand project copy invisible on initial entry until cube settles/scrolls; fixed top-left `THE DOT` overlaps `SELECTED WORK` eyebrow; mobile text overflows bottom into `SCROLL TO ROTATE`.
- **Why Us (`#why-us`):** Alternating 5-item layout with curved SVG stroke route (`why-01`..`why-05`).
- **Footer:** Black sticky curtain reveal behind `Why Us`'s rounded bottom edge.

---

## 3. Reference Extraction (Section 3.C)

> Extracted via live Chrome DevTools inspection at `1440×900`, `390×844`, and `prefers-reduced-motion: reduce`. Where Chrome DevTools truncated JS chunks (>10–12 KB) or `evaluate_script` was unavailable, unverified internals are marked `UNKNOWN`.

### Reference 1 — Primary Button (`https://dot-button.framer.ai/`)
- **Component:** "Dot Button" by Zelo Studio (Light & Dark variants).
- **Dimensions & Layout:**
  - Pill size: `137.53px × 43.2px` (Light), `137.36px × 43.2px` (Dark); `display: flex; align-items: center; justify-content: center; gap: 8px`.
  - Border radius: `999px`; `overflow: clip`.
  - Initial padding: `12px 16px 12px 21px` (`top/bottom 12px, right 16px, left 21px`).
  - Hover padding: `12px 26px` (same `43.2px` pill height & total width; dot absorbed into fill while text shifts smoothly into center).
  - Label typography in ref: `16px` bold (`line-height: 19.2px`, `letter-spacing: -0.02em`), preserved as Sora on The Dot.
- **Colors & States:**
  - Light: `#fafafa` bg, `#010101` text & ~`7px` dot (`137.525 - 85.525 - 21 - 16 - 8 = 7px`) → on hover, dark dot expands to fill pill, text inverts to `#fafafa`.
  - Dark: `#010101` bg, `#fafafa` text & dot → on hover, light dot expands to fill pill, text inverts to `#010101`.
- **Transform Origin / Transition / Reduced Motion:**
  - Container `transform-origin: 50% 50%`. Exact JS spring/duration & dot `transform-origin`: `UNKNOWN` (bundle truncated).
  - Mobile: maintains pill layout without reflow; reduced motion still switches variant cleanly.
- **Planned Implementation:** Build clean pill Dot Button with `overflow-hidden`, ~`7px` dot (`scale` / expand fill from dot center to cover pill on hover/focus-visible), text & arrow color inversion (`z-10`), `min-h-[44px]` touch target, no competing magnetic/scale-up effects on `primary` / `darkContext` variants, `prefers-reduced-motion` instant inversion.

### Reference 2 — Services Card Folder (`https://cards-folder.framer.website/`)
- **Component:** "Card — Folder" by Gennady Muzych.
- **Visual Layers & Structure (back to front):**
  1. Outer frame with solid border (`10px` thick on ref, adapted cleanly to site's neutral tokens), `overflow: hidden`/`clip`.
  2. Top recessed cavity showing subtle gradient/grain surface and metadata/tag strip.
  3. Mid-layer artwork / visual element tucked behind the folder front sheet (rises upward on hover).
  4. Front folder sheet with SVG shoulder/tab cutout on top-left (`M20 0C8.954 0 0 8.954 0 20v12h150v-2h-25.95a20 20 0 0 1-13.324-5.085L88.528 5.085A20 20 0 0 0 75.203 0Z` pattern), containing large index number (`01`..`04`), top-right `24×24` diagonal arrow, title, and description/items.
- **Hover / Focus / Reduced Motion:**
  - **Initial:** Front folder sheet covers ~70% of card height; artwork peeks/rests behind sheet.
  - **Hover / Focus:** Front folder sheet translates downward (`translateY`) revealing upper cavity while mid-layer artwork rises upward cleanly behind the tab; outer frame clips motion.
  - Exact reference outer card `width`/`height` and Framer spring config: `UNKNOWN`.
  - Reduced motion: still activates crisp resting/open visual state without excessive spring travel.
- **Planned Implementation:** Responsive grid (`grid-cols-1 md:grid-cols-2 xl:grid-cols-4` — 4 folders on desktop, 2-col on tablet, 1-col on mobile), preserving `ServiceVisual` extracted from `ServiceCard.tsx` inside the rising folder cavity, keyboard focus equivalence, touch-friendly interaction, and `dot:services-change` / `dot:services-carousel` mascot coordination.

### Reference 3 — Selected Projects Scroll Cards (`https://excited-badge-047946.framer.app/`)
- **Component:** "Scroll Cards" (Scroll Story Cards v1.1) by Ayush Apte.
- **Measured Architecture & Exact Formulas (`shared-lib.Dw2P0Soj.mjs`):**
  - Outer scrollable `<section>` (`overflow-x: clip; overflow-y: visible`) containing a sticky viewport stage + crossfading full-bleed background layers behind the centered card.
  - Centered split card (`article`, `overflow: hidden`, `1px` border): alternating media + content column (`row` / `row-reverse` on desktop; vertical `imageTop` column on `<960px` / `<600px`).
  - Media pane: `border-radius: max(0, radius - inset)`, `overflow: hidden`, parallax inner image wrapper with `inset: -32px` translating `clamp(-(e - n) * 28, -28, 28)px`.
  - Content pane: eyebrow + `1px` hairline rule (`opacity: 0.16`) + editorial heading + summary + tags.
  - **Slide transition formulas observed in reference:**
    - `scale = 0.97 + 0.03 * (1 - min(1, |i|))`
    - `translateY` progress slide + `blur` (`<= 3–4px`, disabled on touch devices)
    - Background layer crossfade opacity across active index `t`
  - Exact preset defaults (`cardW`, `cardH`, `De`): `UNKNOWN` (past truncation).
  - **Mobile & Reduced Motion:** Switches to `flex-direction: column` (image above text, `24px` padding) on narrow viewports; under `prefers-reduced-motion: reduce`, switches to **stacked mode** rendering all cards sequentially in normal flow (`opacity` reveal on view).
- **Planned Implementation:** Replace `WorkCube3D.tsx` + 5s autoplay + wheel hijack in `WorkStack.tsx` with scroll-driven Scroll Cards bound to `[data-scene-scroll]` (and fallback to `window`), progressing through all 6 projects (`01 Neel Dentistry` → `06 VYBN`) forward & backward, releasing the sticky pin after `06 VYBN`, syncing `dot:work-settled` once per active project change without per-frame updates, and keeping header/cards immediately visible.

### Reference 4 — Why Us Type Reveal (`https://horizonx.so/tools/type-reveal`)
- **Component:** HorizonX "Type Reveal".
- **Measured Properties (`eyCOOGbG.js` & `get_css_styles`):**
  - Each statement block (`article`) has eyebrow (`01`..`05`), large display `h2` (`line-height: 1.05`, `letter-spacing: -0.05em`) with an inline expanding image slot (`aspect: 1.78`, `border-radius: 48px` pill-rounded or proportional radius, `gap: 24px`, trailing word skew `-20deg` during expansion), and supporting body paragraph (`max-width: 46ch`, `line-height: 1.65`, `opacity` fading `1.0 → 0.2` via `--tex-drift` & `--tex-fade: 0.2`).
  - **Exact Progress & Easing Math:**
    - `easeInOutQuad(w) = w < 0.5 ? 2*w*w : 1 - (-2*w + 2)**2 / 2`
    - `--tex-open = easeInOutQuad(clamp((containerH - (blockTop - containerTop)) / (1.35 * containerH), 0, 1))`, smoothed at `0.12` per GSAP ticker frame (`> 0.002` paint threshold).
    - `--tex-drift = clamp((0.25 * containerH - (bodyTop - containerTop)) / (0.25 * containerH + bodyH), 0, 1)`.
  - Exact internal `.tex-frame` / `.tex-word` CSS string formula: `UNKNOWN`.
  - **Reduced Motion:** Locks `--tex-open: 1.0`, `--tex-drift: 0.0` (all inline images and text fully open & static).
- **Documented Inline Image Slot Positions for Existing 5 Statements (`WhyUs.tsx`):**
  1. `01`: `"Strategy before [IMAGE] execution"` — splits cleanly before final noun (`execution`).
  2. `02`: `"Creativity with [IMAGE] purpose"` — splits cleanly before final noun (`purpose`).
  3. `03`: `"Technology [IMAGE] that works"` — splits cleanly after subject (`Technology`), keeping `that works` together.
  4. `04`: `"One team, [IMAGE] multiple capabilities"` — splits cleanly at the comma (`One team,`).
  5. `05`: `"Built for [IMAGE] what comes next"` — splits cleanly after `Built for`.
- **Planned Implementation:** Remove `ROUTE_PATH` SVG stroke, glow filters, alternating grid, and `progressPathRef` from `WhyUs.tsx`. Drive `--tex-open` and `--tex-drift` against the active `[data-scene-scroll]` container on GSAP ticker (with `easeInOutQuad` and `0.12` smoothing, zero React state updates per frame), plus clean mobile inline/between-lines responsive fallback and full static open state under `prefers-reduced-motion`.

---

## 4. Resolved Content Decisions (Owner Confirmed)

1. **Selected Projects:** Keep the current 6 client projects (`Neel Dentistry`, `DHARAA Fashions`, `Poster Theory`, `Chandra Productions`, `HYPX Wholesale`, `VYBN`), `Selected Work` heading, and **no** `/work` detail pages or `All projects` link.
2. **Services:** Keep the current 4 services (`Web & App Development`, `Custom Software Solutions`, `Content Creation & Production`, `Social Media & Digital Marketing`) without `Explore all services`.
3. **Why Us:** Keep the current 5 statements (`Strategy before execution`, `Creativity with purpose`, `Technology that works`, `One team, multiple capabilities`, `Built for what comes next`).
4. **CTAs:** Preserve existing labels and destinations (`Hero.tsx` `Start a Project` → `/contact`, `Footer.tsx` `Contact Us` → `/contact`, `ContactCTA.tsx` / `MobileMenu.tsx` `Book a discovery call` → `/book-a-call`).
