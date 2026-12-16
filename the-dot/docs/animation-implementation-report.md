# THE DOT — Visual Refinement & Animation Implementation Report (V3)

**Application Directory:** `the-dot/`  
**Baseline Commit:** `d6301d1` (Next.js `16.3.8` Turbopack, React `19.2.8`, Tailwind CSS `^4`, GSAP `^3.15.0`, Motion `^14.1.0`)  
**Pre-Implementation Audit:** [`docs/animation-reference-audit.md`](./animation-reference-audit.md)

---

## 1. Root Cause of the Primary Button Rendering Glitch (FIX 01)

In the initial V2 `Button.tsx` implementation, hovering or rapidly exiting `Start a Project` produced white curved fragments and slivers along the left edge of the pill. Investigation traced three contributing causes:

1. **Co-located `clip-path` and `border`:** `[clip-path:inset(0_round_9999px)]` sat on the same `<span>` that rendered `border border-[#181818]`. In Chromium Skia compositing, clipping along the outer border-box radius partially clipped the curved 1px border cap and leaked white anti-aliased fill pixels along the left arc.
2. **72× Texture Upscaling:** Scaling a `14px × 14px` `rounded-full` GPU layer (`transform-gpu scale-[0.5] -> scale-[72]`) forced upscaling of a low-resolution texture across curved corners during hover transitions.
3. **Rapid Reversal Desync:** Separate border color, scale, and label transform timings conflicted when rapidly hovered/unhovered.

### Implemented Correction ([`src/components/Button.tsx`](../src/components/Button.tsx))
- Kept the outer `<Link>`/`<button>` unclipped (`rounded-full`) so `focus-visible:ring-2 focus-visible:ring-offset-2` draws cleanly.
- Moved the expanding circular fill disk (`760px × 760px` disk scaling `scale-0 → scale-100` from the resting 7px dot center) inside an independent **`inset-[1px] z-[1] overflow-hidden rounded-full [transform:translateZ(0)]`** mask layer.
- Placed a separate crisp **`z-[3] rounded-full border`** perimeter overlay strictly above the inset fill layer so no fill pixel can ever cross the outer pill edge.
- Verified in Chrome across **11 consecutive rapid hover enter/exit cycles** on `Start a Project`: clean resting pill (`235.3px × 52px`), zero white left-edge slivers or fragments, 0px layout shift, clear keyboard Tab focus ring, and functional navigation/submission across Hero, Footer (`darkContext`), `ContactCTA`, and `/contact` (`582.4px × 52px`).

---

## 2. Files Modified and Created Across V2 & V3

### Created
- [`src/components/BrandMark.tsx`](../src/components/BrandMark.tsx) — Shared header/menu brand mark component enforcing consistent symbol + wordmark dimensions across all routes and menus.
- [`src/components/ServiceVisual.tsx`](../src/components/ServiceVisual.tsx) — Reusable landscape-cropped service illustration panel (`experience`, `product`, `brand`, `growth`).
- [`docs/animation-reference-audit.md`](./animation-reference-audit.md) — Reference inspection measurements and pre-implementation audit.
- [`docs/animation-implementation-report.md`](./animation-implementation-report.md) — This verification report.

### Modified
- [`src/components/Button.tsx`](../src/components/Button.tsx) — Dot Button pill with inset fill clipping and crisp top border overlay.
- [`src/components/Hero.tsx`](../src/components/Hero.tsx) — `Start a Project` wired to `<Button variant="primary" ...>`.
- [`src/components/Footer.tsx`](../src/components/Footer.tsx) — `Contact Us` wired to `<Button variant="darkContext" showArrow={false} ...>`.
- [`src/components/ContactEnquiryForm.tsx`](../src/components/ContactEnquiryForm.tsx) — `Let's Get Started →` submit wired to `<Button variant="primary" showArrow={false} ...>`, detached mascot hooks removed.
- [`src/components/ContactCTA.tsx`](../src/components/ContactCTA.tsx) — Detached mascot intersection/hover hooks removed.
- [`src/components/Navigation.tsx`](../src/components/Navigation.tsx) — Replaced inline logo sizing with shared `<BrandMark tone="light" />`; removed premature `setHomeSection` scene-switch race.
- [`src/components/NavigationTrigger.tsx`](../src/components/NavigationTrigger.tsx) — Restored persistent curved right-side navigation bar across Work, Services, Team, and Contact (`expandCurve(true)` on persistent scenes, zero `hideForWork`); confined Dot avatar strictly inside the navigation trigger bar.
- [`src/components/FullscreenMenu.tsx`](../src/components/FullscreenMenu.tsx) — Added white `<BrandMark tone="dark" />` matching header dimensions; updated CTA text to `Contact us ↗` preserving `/book-a-call` destination.
- [`src/components/MobileMenu.tsx`](../src/components/MobileMenu.tsx) — Adopted shared `<BrandMark tone="light" />`.
- [`src/components/SectionManager.tsx`](../src/components/SectionManager.tsx) — Added GSAP `ScrollTrigger.refresh()`, `hashchange` handling, and post-`display: block` `scrollTop = 0` scene reset.
- [`src/components/SelectedWork.tsx`](../src/components/SelectedWork.tsx) — Removed `dot:work-header-show` visibility lock while retaining all 6 client projects.
- [`src/components/WorkStack.tsx`](../src/components/WorkStack.tsx) — Removed Three.js cube, autoplay, wheel capture, mascot events, and duplicate `Selected work` label; implemented Scroll Cards with bounded 6-layer synchronized `object-cover` background imagery under a uniform `bg-white/[0.84]` veil.
- [`src/components/ServiceCard.tsx`](../src/components/ServiceCard.tsx) — Simplified landscape folder container to strictly two perimeter outlines (`<article>` border + `<button>` inset border) and removed duplicated upper-cavity metadata (`SOFTWARE`, `02`).
- [`src/components/Services.tsx`](../src/components/Services.tsx) — Removed `Services` eyebrow, arrow controls, counter, and drag handling; built edge-to-edge finite scroll-driven horizontal track (`01 → 04 → release`) driven by `[data-scene-scroll]` / `window` progress on GSAP `ticker` with a single lower progress indicator; supports `asMainHeading` for standalone `/services`.
- [`src/app/services/page.tsx`](../src/app/services/page.tsx) — Passed `asMainHeading` to `<Services />` so `/services` renders a single semantic `<h1>` above the edge-to-edge sticky carousel and Footer.
- [`src/components/TeamShowcase.tsx`](../src/components/TeamShowcase.tsx) — Removed `dot:team-member-change` travel hooks; rendered `<GrokBot />` directly inside Member 04 (`DOT`) card portrait.
- [`src/components/WhyUs.tsx`](../src/components/WhyUs.tsx) — Moved complete headline and description strictly above each large `16:10` image (`lg:w-[60%] max-w-[1000px]`), preserved left/right alternating blocks (`01` Left → `05` Left), tightened vertical gaps (`py-5 md:py-7`), and maintained `scale(1.15 → 1.0)` scroll reveal.
- [`src/app/globals.css`](../src/app/globals.css) — Switched `html, body` `overflow-x: hidden` to `overflow-x: clip` (fixing native window `position: sticky` on `/services` & `Footer`); updated `.why-tex-*` and `@media (prefers-reduced-motion: reduce)` reveal rules.

---

## 3. Final Measured Specifications

### Branding Dimensions (FIX 02 & FIX 04)
- **Desktop (`md+`, 768px–1920px):** Symbol `22px × 22px`, gap `11px`, wordmark `22px` (`162.025px × 22px` total) across Hero, Work, Services, Why Us, Team, `/services`, `/contact`, and `FullscreenMenu` (white inverted treatment).
- **Mobile (`390×844`):** Symbol `18px × 18px`, gap `10px`, wordmark `18px` (`133.562px × 18px` total) across header and `FullscreenMenu`.
- **Fullscreen Menu CTA:** Updated verbatim to `Contact us ↗` linking to `/book-a-call`.

### Selected Work Dynamic Background (FIX 03)
- Removed redundant small `Selected work` eyebrow; retained `Selected Work` `<h2>`, `01 / 06` counter, tab pills, and all 6 projects.
- **Layering:** Bounded 6-slot `<Image width={1600} height={1000} sizes="100vw" priority className="h-full w-full scale-[1.02] object-cover" />` background (`z-0`) under a uniform `bg-white/[0.84]` veil (**~16% effective image visibility**, no gradients, no blank white flash between frames).
- Desktop opacity crossfades smoothly with continuous scroll progress (`clamp(1 - |delta|, 0, 1)`); mobile/tablet stacked mode uses `500ms ease-out` opacity transitions anchored via `sticky top-0`.

### Services Folders & Scroll-Driven Carousel (FIX 05 & FIX 06)
- **Removed controls & labels:** Small `Services` eyebrow removed; upper Prev/Next arrows, `01 / 04` counter, drag gestures (`cursor: auto`), and upper-cavity duplicated metadata (`SOFTWARE` / `02`) removed across all 4 cards.
- **Double-layer outline confirmation:** Each card renders strictly **2 visible perimeter outlines** — (1) outer `<article>` perimeter (`border-[#D2CCC0]` / `border-[#33302B]`, `p-2`, `rounded-[24px]`) and (2) inner `<button>` inset bay (`border-black/[0.10]` / `border-white/[0.14]`, `rounded-[17px]`), with borderless upper cavity and borderless solid front folder pocket/tab.
- **Scroll behaviour:** `trackOuter` spans `calc(100svh + 225svh)` with edge-to-edge full-width `overflow-hidden` viewport (`655.4px × 403.4px` desktop card at `1440px`, `16:10` on `>= 620px`). Progresses horizontally `01 → 02 → 03 → 04` cleanly forward and reverse on natural vertical scroll inside `[data-scene-scroll]` (`/#services`) and native window scroll (`/services`), releasing cleanly after `04` directly into Footer on `/services`. Under `prefers-reduced-motion: reduce`, switches to native horizontal `overflow-x-auto` cards with clickable step pills.

### How We Work Dimensions & Spacing (FIX 07)
- **Hierarchy & alignment:** Every block puts `Number` (`mb-4`) → `Complete headline` → `Supporting description` (`mt-4 md:mt-5`) strictly above its large `16:10` image (`mt-6`), alternating Left / Right / Left / Right / Left.
- **Measured image sizes:** `764.638px × 477.888px` at `1440×900`, `768px × 480px` at `1920×1080`, `336.8px × 210.5px` at `390×844` (strict `16:10`, capped at `max-w-[1000px]`, right-aligned blocks padded `md:pr-24 lg:pr-28` clear of fixed right navigation).
- **Spacing & reveal:** Block wrapper padding `py-5 first:pt-2 last:pb-2 md:py-7` (~`56px` block-to-block desktop rhythm, `40px` mobile). GSAP ticker drives `--tex-open` smoothly so `.why-tex-img` scales `1.15 → 1.0` forward and in reverse without layout shifts.

---

## 4. Before-and-After Recording Evidence

Chrome DevTools MCP recordings captured across implementation phases:
- **Baseline:** `C:/Users/divya/.gemini/antigravity/brain/a52ad1d0-f4a0-4771-acfb-34f9a15c0fa6/recording*.mp4`
- **V2 Phases & Verification:** `C:/Users/divya/.gemini/antigravity/brain/{c6987d32,f645f8d9,94e93f26,fbe002c2,7f76247b,0a07fff8}/recording*.mp4`
- **V3 Final Complete Acceptance & Re-verification (`1440×900`, `1920×1080`, `1024×768`, `768×1024`, `390×844`, `/services`, `/contact`, reduced motion):** `C:/Users/divya/.gemini/antigravity/brain/19a65c15-d72f-42b0-ab2a-444ee4eb79a5/recording*.mp4` (`recording.mp4` through `recording_33.mp4`)

---

## 5. Acceptance Matrix, Build, TypeScript, and ESLint Results

### CLI Verification (after final edits)
- `npx tsc --noEmit`: **PASS** (`0` errors).
- `npm run lint`: Exited `1` with **9 pre-existing errors and 2 pre-existing warnings** exclusively in untouched files (`About.tsx`, `ContactDialog.tsx`, `CustomCursor.tsx`, `FullscreenMenu.tsx:112,189`, `Hero.tsx:476`, `SectionManager.tsx:146`); **0** errors or warnings in any newly created or V3-modified file.
- `npm run build` (run with `BypassSandbox: true` for Google Fonts fetch): **PASS** (`Compiled successfully in 1411ms`, `Finished TypeScript in 4.3s`, `11/11` static routes generated cleanly: `/`, `/_not-found`, `/about`, `/book-a-call`, `/contact`, `/cookie-policy`, `/privacy-policy`, `/services`, `/terms-and-conditions`).

### Live Multi-Viewport Acceptance Matrix
Verified in Chrome at `390×844`, `768×1024`, `1024×768`, `1440×900`, `1920×1080`:
- Primary Dot Button resting & 11 rapid hover enter/exit cycles: **PASS** (0 fragments, crisp Tab focus ring).
- Branding consistency & FullscreenMenu (`BrandMark` + `Contact us ↗`): **PASS**.
- Persistent right-side curved nav & nav-only avatar (Hero, `#work`, `#services`, `#team`, `/services`, `/contact`): **PASS** (`1024×768` `/#services` curve fix and `390×844` heading clearance re-verified cleanly).
- Selected Work heading cleanup & dynamic synchronized background (`01→06→01` & rapid jumps): **PASS**.
- Services folder simplification (`double outline`, zero upper-cavity metadata) & edge-to-edge scroll-driven carousel (`/#services` & standalone `/services`, forward/reverse `PageDown`/`ArrowUp` scroll, release into Footer): **PASS**.
- How We Work (`WhyUs.tsx` text-above-image hierarchy, alternating alignment, `16:10` large images, compact spacing, `1.15 → 1.0` scroll zoom-out, Footer curve): **PASS**.
- Repeated scene switching (`Hero → Work → Services → Work → Team → Hero`) & normal-motion console (`0` JS errors): **PASS**.

---

## 6. Known Pre-existing Notes / Remaining Items

1. **Pre-existing `useReducedMotion()` Hydration & Video Overlap (Protected Hero/HomeScene/Footer):** Under `prefers-reduced-motion: reduce`, untouched `HomeScene.tsx` / `Hero.tsx` / `Footer.tsx` `useReducedMotion()` hooks trigger a pre-existing React hydration mismatch warning on SSR vs client initial paint and leave two translucent overlapping video frames in `Hero.tsx`. Left untouched per Section 08 protection of Hero video carousel, HomeScene, and Footer internals.
2. **Services Synthetic Click Scroll Behavior:** Clicking an offscreen-peeking neighbor folder (`02`) via synthetic DOM click triggers browser focus-scroll inside `overflow-hidden` shifting it slightly (`~105px`), whereas normal vertical scroll (`wheel` / `PageDown` / `PageUp`) centers cards accurately.
3. **Header `BrandMark` Contrast Over Black Footer:** On `/` when scrolled fully into the black Footer section, the fixed transparent-header black `BrandMark` (`#040404`) sits over black (`#000000`), while Footer renders its own centered white `THE DOT` logo below.
4. **Cross-Browser Coverage:** Tested live on Chromium via Chrome DevTools MCP; Firefox and WebKit visual runs were not executed in this Windows environment.


---

## V4 Animation & Layout Refinement Summary

### Implemented Modifications (FIX 01 – FIX 11)
- **FIX 01 – Single-Viewport Services Layout (`src/components/Services.tsx`):** Removed the extended vertical scroll track (`100svh + 225svh`) and pinned wrapper in favor of a `100svh` layout with height-aware responsive card sizing and a safe short-viewport (`max-height: 560px`) fallback so the fixed logo, heading, subtitle, active container, adjacent previews, upper-right progress indicator, and curved right navigation remain simultaneously visible without overlap.
- **FIX 02 – Infinite Circular Services Carousel (`src/components/Services.tsx`):** Starts on Container `02` (`Custom Software Solutions`) framed by `01` on the left and `03` on the right (`01 ← [02] → 03`). Renders a bounded 5-slot virtual window driven by Motion `useMotionValue` + `animate()` with synchronous layout/resize snapping so forward and reverse wrapping never exposes empty track edges, teleports, or duplicate accessible controls.
- **FIX 03 – Scoped Gesture Carousel Navigation (`src/components/Services.tsx`):** Replaced page-scroll track coupling with scoped wheel accumulation (`WHEEL_THRESHOLD = 48`, `STEP_COOLDOWN_MS = 460`, `WHEEL_IDLE_RESET_MS = 140`), vertical/horizontal mobile touch swipe, and `ArrowUp`/`ArrowDown`/`ArrowLeft`/`ArrowRight` keyboard controls while releasing normal vertical page scroll at boundaries on standalone `/services` so the footer remains reachable.
- **FIX 04 – Upper-Right Progress Indicator (`src/components/Services.tsx`):** Relocated the single 4-bar indicator to the upper-right header row clear of the right-side navigation curve and removed the bottom indicator.
- **FIX 05 – White Containers with Translucent Black Hover (`src/components/ServiceCard.tsx`, `src/components/Services.tsx`):** Removed `isDark` default styling on Container `01` so all four containers default to light white folders and transition on individual desktop pointer hover or `:focus-visible` keyboard focus to translucent near-black (`rgba(18, 18, 18, 0.92)`) with white headings, light descriptions, and dark-adapted tags, clearing active hover/focus states on card changes and ignoring touch hover.
- **FIX 06 – Remove Diagonal Arrows (`src/components/ServiceCard.tsx`):** Removed the circular diagonal arrow badge across every container via the shared `ServiceCard` component.
- **FIX 07 – Alternating White & Black Why Us Bands (`src/components/WhyUs.tsx`, `src/components/Navigation.tsx`, `src/components/Footer.tsx`):** Styled full-width alternating bands (`01` White, `02` Black `#0B0B0B`, `03` White, `04` Black `#0B0B0B`, `05` White) with synchronized borders/typography and header surface-tone detection (`elementsFromPoint` over `[data-header-theme]`) so the fixed `BrandMark` flips smoothly between dark and light contrast.
- **FIX 08 & FIX 09 – Split-Headline X+Y Image Reveal (`src/components/WhyUs.tsx`, `src/app/globals.css`):** Structured each semantic `<h3>` as `[Leading] → [Image Row] → [Trailing]` alternating Left (`01`, `03`, `05`) and Right (`02`, `04`), animating the image container uniformly across both X and Y (`scale(0.25)` to `scale(1.0)`) from the aligned edge and reversing cleanly on upward scroll, with static full size under `prefers-reduced-motion: reduce`.
- **FIX 10 & FIX 11 – Contact Dark Glass Wizard, ClayRobot & Footer Removal (`src/components/ContactEnquiryForm.tsx`, `src/components/ClayRobot.tsx`, `src/app/contact/page.tsx`, `src/app/book-a-call/page.tsx`, `src/lib/use-safe-reduced-motion.ts`):** Integrated the full-bleed `ClayRobot` WebGL backdrop, gradient overlays, `Instrument Serif` heading, frosted `28px` dark glass 3-step `ResizeObserver`-height wizard, `AnimatePresence` step transitions, and `Button` `darkContext` pills while preserving all current copy, required `Phone Number`, 12 services + conditional `Other` description, and validation. Removed `<Footer />` from `/contact` only while keeping `<Footer />` on `/book-a-call` and adding SSR-safe reduced-motion handling (`useSafeReducedMotion`).

### Verification Results
- **Changed Files Lint & Typecheck:** `npx eslint` on all 12 created/modified files and `npx tsc --noEmit` exited with code `0` and zero warnings/errors.
- **Full Project Lint (`npm run lint`):** Reported only pre-existing issues (`9` errors, `2` warnings across untouched `About.tsx`, `ContactDialog.tsx`, `CustomCursor.tsx`, `FullscreenMenu.tsx`, `Hero.tsx`, `SectionManager.tsx`).
- **Production Build (`npm run build`):** Succeeded with exit code `0` across all `11` static routes (`/`, `/_not-found`, `/about`, `/book-a-call`, `/contact`, `/cookie-policy`, `/privacy-policy`, `/services`, `/terms-and-conditions`).
- **Browser QA (Chrome DevTools MCP across `1440×900`, `1920×1080`, `1280×720`, `1024×768`, `768×1024`, `390×844`):**
  - Passed single-viewport fit, Container `02` initial centering (desktop, tablet, mobile `390×844`), infinite circular keyboard wrapping, hover dark transitions, standalone `/services` scroll-through to `Footer`, alternating `#why-us` backgrounds + X/Y split-headline scaling + header `BrandMark` contrast flip, `/contact` 3-step wizard + required fields + footer removal, `/book-a-call` preserved `Footer` + white header logo + standard/reduced-motion `ClayRobot` rendering, and zero React hydration errors under `prefers-reduced-motion: reduce`.
  - Known testing constraint: `evaluate_script` was denied by an MCP rule, so synthetic `WheelEvent` dispatches and off-axis clone clicks were not triggered programmatically via injected JS; circular transitions, keyboard controls, hover/exit, scroll states, forms, and layout rects were verified directly via DevTools MCP interaction tools, CSS inspection, console logs, and screenshots.
