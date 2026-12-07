# Ostaad — Technical Iteration Log

This file records the implementation history of the Ostaad website. Every future edit must append a new entry using the same structure:

## Last update

## Expected change and Functioning

## Edits made

The log is append-only. Existing entries describe what was actually implemented and pushed to the repository. All `Last update` and commit timestamps use IST (`YYYY-MM-DD HH:MM IST`).

---

## Iteration 1 — Initial website build

### Last update

Initial implementation from the Ostaad design system and copywriting brief. Commit: `1e4b897` — `Build Ostaad blueprint costing landing page`.

### Expected change and Functioning

Create a complete Ostaad marketing homepage that explains the construction journey as:

`blueprint → quantity → cost → confidence`

The page needed to communicate the three product phases — `KNOW`, `SEE`, and `BUILD` — while remaining warm, architectural, minimal, and approachable to homeowners, contractors, and enterprise users.

### Edits made

- Created the initial responsive static site from an empty GitHub repository.
- Added `index.html` with the homepage narrative:
  - Hero: “Build your bari before you build it.”
  - Problem / trust section.
  - Blueprint-to-cost process.
  - Material breakdown.
  - Bengali / Banglish warmth layer.
  - Homeowner and contractor audience cards.
  - Trust flow.
  - FAQ accordion.
  - Final CTA and footer.
- Added `styles.css` with:
  - Ostaad palette: warm paper, ivory, deep slate, sage, terracotta, taupe.
  - Responsive 12-column-inspired layout.
  - Blueprint geometry drawn in CSS.
  - Material swatches and estimate receipt visual.
  - Responsive mobile stacking.
  - Hover motion and restrained transitions.
- Added `script.js` with:
  - Mobile navigation toggle.
  - IntersectionObserver reveal transitions.
  - Smooth anchor interaction.
- Added `README.md` with local static-server instructions.
- Verified JavaScript syntax with `node --check script.js`.

---

## Iteration 2 — Softer interactive reference direction

### Last update

The supplied reference design was integrated as the primary entry point. Commit: `0f0d78b` — `Reconstruct Ostaad with softer interactive card system`.

### Expected change and Functioning

Move the visual tone toward the supplied reference while keeping the Ostaad copy and product narrative. The interface should feel softer, more tactile, more interactive, and closer to a product experience than a conventional marketing page.

### Edits made

- Replaced the first homepage composition with the supplied interactive single-file experience in `index.html`.
- Added a hybrid card material system:
  - `rgba(..., .8)` translucent surfaces.
  - `backdrop-filter: blur(18px)` and WebKit fallback.
  - Warm dual neumorphic shadows.
  - Recessed surfaces for technical information.
  - Slate, sage, and terracotta phase variants.
- Added Magic UI-inspired interaction patterns:
  - Rotating conic-gradient beam border via `@property --beam-angle`.
  - Cursor-follow spotlight cards using CSS custom properties `--mx` and `--my`.
  - Marquee material list.
  - Hover elevation and image/material zoom.
- Added scroll-based product interactions:
  - Sticky hero.
  - Blueprint fill progression.
  - Furniture reveal progression.
  - Floating metric chip reveal.
  - Number tickers for project metrics.
  - Cost confidence ring animation.
  - Section reveal and staggered card entrances.
- Added product sections and interactive components:
  - From Drawing to Cost data bento.
  - Cost orb and document preview.
  - Space viewer with “Show cost breakdown” toggle.
  - Material marquee.
  - Procurement flow with clickable stages.
  - AI activity field.
  - Decision / recommendation cards.
  - Project bento.
  - Audience cards for homeowners, contractors, and enterprise.
  - FAQ generated from JavaScript data.
  - Mobile bottom navigation.
- Preserved the Ostaad copywriting and the existing real-world language around blueprint, material, quantity, specification, cost, and decision.
- Verified inline JavaScript syntax using a Node `new Function(...)` parse check.

---

## Iteration 3 — Editorial architecture + interactive surface hybrid

### Last update

The two design worlds were combined. Commit: `ec69045` — `Blend editorial architecture with interactive card system`.

### Expected change and Functioning

Combine the first implementation’s quiet architectural/editorial composition with the supplied reference’s interactive card behavior. The site should feel like an architectural operating system: more spacious and deliberate, but still tactile and responsive.

### Edits made

- Added the `hybrid-overrides` style layer to `index.html` so the original reference implementation remained intact while the composition could be tuned independently.
- Reworked the hero layout from centered marketing composition to an editorial two-column engineering composition:
  - Left: headline, supporting copy, CTA group, and metadata.
  - Right: blueprint visual and metric chips.
  - Responsive collapse below tablet widths.
- Added an engineering frame around the hero plan:
  - Crosshair/grid treatment.
  - `LEVEL 01 / G+1` annotation.
  - `FROM DRAWING → SPACE` annotation.
  - `A-01 / 1,782 SQ FT / SCALE 1:100` metadata.
- Adjusted section headings to use left alignment for major product sections while preserving centered treatment where it supports a focused interaction.
- Reduced generic visual heaviness and kept the card system tactile through softened dual shadows and ivory translucency.
- Rounded major interactive surfaces consistently, including space, proof, and AI cards.
- Added a watermark-style Ostaad warmth layer behind the Bengal section.
- Kept the full interactive reference component set and all copywriting intact.
- Verified inline JavaScript syntax after the layout override was added.

---

## Iteration 4 — Engineering layout, section rhythm, and procurement focus

### Last update

The layout and interaction details were refined around the requested problem areas. Commit: `9fca0d7` — `Refine engineering layout and interactive section rhythm`.

### Expected change and Functioning

Improve the engineering quality of the hero, make the numbered blueprint questions more visually meaningful, correct section spacing, make the living-room visual feel like an annotated plan with a pastel palette, and make Procurement Flow feel like a major clickable product moment.

### Edits made

- Added graphic instruments to the four numbered blueprint question cards:
  - Material line drawing.
  - Cost orb with rupee marker.
  - Quantity measurement lines.
  - Comparative bar graphic.
- Added glassmorphic / recessed treatment to the new card graphics:
  - Internal light and dark shadows.
  - Fine architectural grid.
  - Technical borders and restrained accent colors.
- Normalized base section padding with a controlled `clamp(...)` rhythm instead of relying entirely on the original generic spacing.
- Gave the hero plan a stronger engineering drawing treatment with:
  - Framed grid field.
  - Crosshair guides.
  - Plan metadata.
  - Technical labels.
- Reworked the living-room background toward a pastel material palette and added an engineering grid overlay.
- Enlarged Procurement Flow:
  - Increased minimum height.
  - Increased stage dot size.
  - Increased detail panel size.
  - Added stronger stage hover motion.
  - Added active-stage pulse animation.
  - Added “CLICK A STAGE TO TRACE THE MATERIAL” visual instruction.
  - Added responsive horizontal scrolling for mobile.
- Kept the existing JavaScript click behavior for flow stages, including active, done, progress-line, detail text, and status-pill updates.
- Verified JavaScript syntax and checked the new selectors and visible interaction cue before pushing.

---

## Iteration 5 — Explicit section spacing and spatial interaction refinement

### Last update

The requested areas were refined again with explicit component-level layout rules. Commit: `52e2bab` — `Tighten section rhythm and strengthen spatial interactions`.

### Expected change and Functioning

Correct remaining spacing inconsistencies, give “One Blueprint. One Standard.” stronger hierarchy, make the living-room visual read more clearly as a pastel engineering plan, and make Procurement Flow feel larger and easier to discover as an interaction.

### Edits made

- Added explicit per-section spacing tokens for:
  - `#problem`
  - `#know`
  - `#see`
  - `#build`
  - `#way`
  - `#engine`
  - `#project`
  - `#faq`
- Converted the one-standard strip into a dedicated bridge layout with:
  - `standard-strip` section class.
  - Responsive grid layout.
  - Blueprint comparison diagram.
  - A-01 technical label.
  - Horizontal measurement lines.
  - Sage / terracotta progression marks.
  - Responsive mobile stacking.
- Added a structured `space-plan-overlay` to the living-room visual:
  - `14' — 18'` dimension label.
  - `LEVEL 01` axis label.
  - North marker.
  - Room wall overlays.
  - Pastel room wash and engineering grid.
- Added `procurement-feature` treatment:
  - Feature-scale minimum height.
  - Stronger section label hierarchy.
  - Central arrow cue above the timeline.
  - Recessed detail panel with stronger depth.
  - Existing stage click behavior retained.
- Maintained the same copywriting and data values.
- Verified inline JavaScript syntax and confirmed the explicit section selectors were present.

---

## Iteration 6 — From Drawing to Cost grouping and card-stack transition

### Last update

`2026-09-13` · Commit: `eb42968` — `Refine drawing to cost section grouping`

### Expected change and Functioning

Refine the first product section before moving on to global loading, contact, 404, and breakpoint systems. Remove the visible phase prefix from the section heading, move the Banglish decision sentence into the cost-summary group, join the estimated cost and approved document cards as one equal two-panel component, and introduce a restrained card-stacking entrance between the metric cards and cost-summary group.

### Edits made

- Removed the visible `01 / KNOW` eyebrow from the “From drawing to cost.” section.
- Removed the detached paragraph placement of:
  - `Age thekei cost-ta clear thakle, decision neowa onek easier.`
- Added a dedicated `.cost-transition-note` banner inside the cost-summary group:
  - Highlighted muted-sage surface.
  - Larger 19px desktop text.
  - Smaller mobile scale.
  - Upper micro-label for hierarchy.
- Added `.card-stack` to the estimated-cost / approved-document group.
- Joined the Estimated Project Cost and Approved Cost Plan cards into one two-column composition:
  - Zero gap between panels.
  - Equal grid columns.
  - Shared outer geometry.
  - Clear divider through the left card’s right border.
  - Shared rounded bottom corners.
- Added a responsive single-column fallback below 900px and reduced panel heights below 700px.
- Added staged entrance animation:
  - Cost card enters from the left.
  - Approved document enters from the right.
  - Transition note enters as the group header.
  - Uses the existing reveal-stagger observer; no new runtime dependency was introduced.
- Added structural verification checks to confirm:
  - Inline JavaScript still parses.
  - `01 / KNOW` is removed.
  - The transition note exists.
  - The card-stack group exists.

---

## Iteration 7 — Global loading, contact route, 404 route, and mobile foundation

### Last update

`2026-09-13` · Commit: `d4755db` — `Add global loading, contact, error, and mobile states`

### Expected change and Functioning

Add the first global infrastructure pass before continuing section-by-section visual refinement:

1. Show a skeletal loading page before the homepage is ready.
2. Provide a separate Contact Ostaad form page.
3. Provide a custom 404 error page.
4. Establish explicit mobile breakpoints instead of relying only on broad responsive rules.
5. Add visible loading states for route navigation and form submission.

### Edits made

- Updated `index.html`:
  - Added an early `#siteLoader` overlay immediately after `<body>`.
  - Added skeleton blocks for brand, headline, and visual content.
  - Added shimmer animation using `@keyframes loaderShimmer`.
  - Added `aria-live="polite"`, `role="status"`, and a loading label for accessibility.
  - Added a `releaseSiteLoader()` lifecycle function that releases the overlay after the `load` event and removes it after the fade transition.
  - Added route-loading state to `contact.html` links with `aria-busy`.
  - Added reusable `.is-loading` spinner treatment for buttons and route triggers.
  - Routed Start a Project, Contact Ostaad, final CTA, and footer Contact links to `contact.html`.
  - Added explicit breakpoints at approximately 1024px, 768px, and 480px for:
    - Navigation width and link density.
    - Hero typography and stage width.
    - Container side padding.
    - Section vertical padding.
    - Bento card columns.
    - Orb / document stack behavior.
    - Space viewer controls.
    - Mobile bottom navigation spacing.
  - Added a global button loading state with an accessible non-interactive state while loading.
- Added `contact.html`:
  - Separate Ostaad contact route.
  - Reuses the warm paper, ivory glass, slate, sage, terracotta, and taupe system.
  - Includes project name, email, project type, approximate area, and project details fields.
  - Includes required validation for name and email.
  - Includes a submit loading spinner.
  - Includes an inline success state after submission.
  - Includes mobile form stacking below 760px.
  - The current implementation is a frontend interaction state; it is ready to connect to a backend/form service in a later infrastructure pass.
- Added `404.html`:
  - Custom “04 / PAGE NOT FOUND” state.
  - Engineering-plan illustration built with CSS geometry.
  - Return-to-Ostaad CTA.
  - Responsive typography and layout.
- Verification completed:
  - Parsed inline JavaScript in `index.html` and `contact.html` with Node `new Function(...)`.
  - Confirmed `404.html`, `contact.html`, and the homepage loader hooks exist.
  - Ran `git diff --check` successfully.

---

## Iteration 8 — Walk Through the Finished Space engineering drawing and velocity rail

### Last update

`2026-09-14` · Commit: `1cb505b` — `Rebuild living room engineering section`

### Expected change and Functioning

Refine Section 2, “Walk through the finished space.” Remove the visible `02 / SEE` label, replace the visually weak room graphic with a compact engineering drawing adapted from the supplied Living Room reference, replace the previous marquee behavior with a Magic UI-style two-row scroll-velocity rail, and give the “Know what you’re buying” message its own readable surface.

### Edits made

- Updated `index.html` Section 2:
  - Removed the `02 / SEE` eyebrow.
  - Replaced the previous block-based room SVG with a responsive engineering drawing composition containing:
    - Floor plan / top view.
    - Front elevation / TV wall.
    - Side elevation / sofa wall.
    - Room dimensions and technical labels.
    - Pastel flooring, sofa, rug, wood, screen, and material markers.
    - Material notes for flooring, woodwork, and lighting.
  - Kept the existing Ostaad room annotations and cost toggle compatible with the new visual.
  - Added a dedicated `.buying-card` for:
    - `KNOW WHAT YOU'RE BUYING`
    - `A ₹10 lakh quote doesn't mean much if you don't know what's inside it. Not just a number — the numbers behind the number.`
  - Added responsive card stacking for the buying message below tablet width.
- Replaced the previous material marquee markup with a compatibility-safe velocity rail:
  - Two `.velocity-row` elements with opposite directions.
  - Material names remain sourced from the existing `materials` data array.
  - Each row duplicates the material list to create a seamless loop.
  - CSS masks provide the left/right fade from the Magic UI reference structure.
  - Plain browser JavaScript uses `requestAnimationFrame` and `translate3d(...)` for continuous motion.
  - Scroll delta modulates velocity through `velocityImpulse`, creating faster movement while scrolling and easing back to the base speed afterward.
  - No React, JSX, Tailwind, Magic UI import, or build dependency was introduced.
- Added compatibility styling for the new SVG:
  - Existing card width and height constraints are respected.
  - The large drawing uses `preserveAspectRatio="xMidYMid slice"`.
  - Tablet and mobile rules scale and horizontally position the drawing without breaking the card.
  - Pastel engineering colors remain inside the existing Ostaad palette family.
- Removed the old room overlay layer so the new engineering drawing is not visually duplicated.
- Verification completed:
  - Parsed the full inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed `02 / SEE` is removed.
  - Confirmed the engineering drawing, buying card, velocity rows, and velocity items exist.
  - Ran `git diff --check` successfully.

---

## Iteration 9 — BUILD card stack, material clarity, and guided procurement flow

### Last update

`2026-09-14` · Commit: `9e9503e` — `Build procurement flow transition and material cards`

### Expected change and Functioning

Refine Section 3, `03 / BUILD`, using the supplied material-card image and Magic Card reference as visual guidance. The Build section should enter from Section 2 as a stacked card, the material cards should be easy to understand, Procurement Flow should visually teach the user to click from Material through Site, and the stage detail card should feel like the meaningful output of each click. The Ostaad Way should sit immediately below the Build experience instead of appearing after a large spacing gap.

### Edits made

- Updated the Build section wrapper:
  - Added `.section-stack-transition` to `#build`.
  - Added a negative overlap against the SEE section to visually place BUILD on top of SEE.
  - Added rounded top corners and a soft upper shadow to create the stacked-card transition.
  - Added an intersection-driven `.stack-visible` state that settles the card into place as it enters the viewport.
  - Added a subtle terracotta top rule to reinforce the BUILD phase.
- Refined material cards to match the supplied image direction:
  - Increased material visual height.
  - Increased total card height for clearer scanning.
  - Preserved the existing labels, names, specifications, rates, and procurement status.
  - Kept the four-card composition responsive.
- Improved Procurement Flow comprehension:
  - Added four animated directional handoff arrows between Material → Supplier → Order → Truck → Site.
  - Added a `CLICK NEXT` cue on the next stage after the active stage.
  - Added stage-specific accessible `aria-label` values to every flow button.
  - Preserved the existing click-to-advance behavior and status progression.
  - Added a `magic-detail` class to the detail panel.
  - Added cursor-follow radial highlight behavior to the detail panel.
  - Added a moving border highlight and a short pulse when the detail text changes.
  - Kept the existing stage-specific information, including the order confirmation message:
    - `Order confirmed — 1,300 sq ft flooring, ₹1,92,400, arriving 16 Sept.`
- Improved section rhythm:
  - Reduced BUILD bottom padding.
  - Reduced THE OSTAAD WAY top padding.
  - Kept the Ostaad Way heading and five supporting cards directly after the Build container.
  - Added smaller mobile spacing and removed the desktop-only arrow cue on small screens where the flow becomes horizontally scrollable.
- Verification completed:
  - Parsed inline JavaScript with Node `new Function(...)`.
  - Confirmed stack transition, arrow cue, Magic Card-style detail, next-target cue, and observer hooks exist.
  - Ran `git diff --check` successfully.
- React / Next.js / Magic UI imports were not added because the repository is a dependency-free static site; the requested visual behavior was translated into compatible HTML, CSS, SVG, and browser JavaScript.

---

## Iteration 10 — Civix AI field and connected project bento

### Last update

`2026-09-14` · Commit: `d333dd1` — `Reframe Civix AI and connected project bento`

### Expected change and Functioning

Refine the “Ostaad is powered by AI” area using the supplied Civix-style reference. Place each complexity statement on its own line, remove unnecessary ambient glow from the AI containers, rename the background intelligence layer to Civix AI, and bring “One project. Everything connected.” into the same dark section. Rebuild the engineering project visual and compact bento tiles so every surface carries useful information instead of empty visual space.

### Edits made

- Updated the AI headline:
  - Split `You don't need prompts.` into its own line.
  - Split `You don't need spreadsheets.` into its own line.
  - Split `The complexity stays behind the scenes.` into its own line.
  - Added `.ai-headline` flex layout and responsive type scaling.
- Renamed the AI status layer from `OSTAAD AI` to `CIVIX AI` while keeping the existing background-working message.
- Removed AI-section glow treatments:
  - Hid the ambient dot field in the AI section.
  - Removed card box shadows within the AI section.
  - Disabled spotlight hover glow and beam pseudo-elements within the AI section.
  - Kept the reference’s quiet dark-slate surface, border, and translucent hierarchy without luminous effects.
- Merged the Project Bento into the same `#engine` section under `project-bento-block`.
- Rebuilt the main `proj-1 proj-visual spotlight` card with a denser engineering drawing:
  - Floor plan zones.
  - Living / kitchen / bath labels.
  - Dimension lines.
  - North marker.
  - W03 callout.
  - Level and scale metadata.
  - Pastel sofa, rug, table, and woodwork blocks.
- Added meaningful data content to the smaller project cards:
  - Cost confidence meter and update metadata.
  - Material identification bars.
  - Recommended Urban Stone decision panel.
  - Delivery route indicator.
  - Transit status checkpoints.
- Added dark-section bento styling:
  - Shared Civix slate background.
  - Quiet borders instead of glowing shadows.
  - Dedicated project divider and heading spacing.
  - Responsive engineering-drawing scaling for tablet and mobile.
- Preserved existing project copy, metrics, and link behavior.
- React / Next.js / Magic UI imports were not added; the supplied visual behavior was translated to static HTML, CSS, SVG, and existing browser JavaScript compatibility.
- Verification completed:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed Civix, project-bento, engineering drawing, meter, route, and status hooks exist.
  - Ran `git diff --check` successfully.

---

## Iteration 11 — Remove the Why Ostaad comparison section

### Last update

`2026-09-14` · Commit: `859ac2c` — `Remove before and after comparison section`

### Expected change and Functioning

Remove the complete section shown in the supplied screenshot: the `WHY OSTAAD` eyebrow, `Simple. Structured. Comparable.` heading, `BEFORE OSTAAD` comparison card, and `WITH OSTAAD` comparison card. The sections before and after it should remain connected without the removed comparison block.

### Edits made

- Deleted the complete `BEFORE / AFTER` section from `index.html`.
- Removed:
  - `WHY OSTAAD`
  - `Simple. Structured. Comparable.`
  - `BEFORE OSTAAD`
  - `WITH OSTAAD`
  - Blueprint / contractor quote / vendor quote comparison rows
  - Standardised quantities / structured costing comparison rows
- Preserved the surrounding Project Bento, Audience, Warmth, Proof, FAQ, CTA, footer, and mobile navigation sections.
- No copywriting was rewritten; only the explicitly requested section was removed.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed the removed heading and card labels are no longer present.
  - Ran `git diff --check`.

---

## Iteration 12 — Remove the Bengal warmth section and simplify proof continuation

### Last update

`2026-09-14` · Commit: `56968d8` — `Remove warmth section and simplify proof card`

### Expected change and Functioning

Remove the full section shown in the supplied screenshot, including its eyebrow, headline, Bengali supporting copy, and decorative background treatment. The proof card containing `"Sir, eta ₹8 lakh porbe" became a bill of 43 materials, 12 supplier quotes, and one number both sides agreed on.` should sit immediately below the preceding Audience section as a continuation. Remove the `ILLUSTRATIVE EXAMPLE` label from that card while preserving the proof copy and supporting metrics.

### Edits made

- Deleted the complete `WARMTH / BENGAL` section from `index.html`.
- Removed the screenshot content:
  - `BUILT FOR BENGAL. BUILT FOR REAL BUDGETS.`
  - `Good construction isn't about spending the most.`
  - `It's about knowing where your money is going.`
  - `Bari-ta bhalo korte hobe, kintu budget-er baire jawa jabe na.`
- Kept the `PROOF / EXAMPLE PROJECT` card directly after the Audience section so it reads as the next continuation in the page flow.
- Removed `ILLUSTRATIVE EXAMPLE · 2 KATHA G+1 HOME` from the proof card.
- Preserved the requested ₹8 lakh proof copy and all existing proof statistics.
- No other copywriting or surrounding sections were changed.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed the removed warmth content and illustrative label are absent.
  - Confirmed the requested proof copy remains present.
  - Ran `git diff --check`.

---

## Iteration 13 — Refine FAQ presentation and navigation spacing

### Last update

`2026-09-14` · Commit: `b29520c` — `Refine FAQ heading and navigation spacing`

### Expected change and Functioning

Keep the FAQ heading on one line, make the FAQ label more prominent, add FAQ to the primary navbar, and improve spacing between navbar options so the navigation remains balanced after adding the new item. Preserve mobile navigation behavior.

### Edits made

- Added a primary navbar link pointing to `#faq`.
- Changed `Trust, answered plainly.` to render as a single line with `white-space: nowrap`.
- Increased the FAQ eyebrow label size to `14px` on larger screens and `12px` on narrow mobile screens.
- Expanded the FAQ heading container to support the single-line layout.
- Tuned navbar spacing with responsive gaps for desktop and tablet widths.
- Kept the existing mobile breakpoint behavior where the desktop navbar links collapse into the mobile navigation.
- No FAQ copywriting or other page sections were changed.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed the FAQ navbar link and FAQ presentation rules are present.
  - Ran `git diff --check`.

---

## Iteration 14 — Remove navbar glow and enforce FAQ single-line layout

### Last update

`2026-09-14` · Commit: `387be29` — `Remove navbar glow and enforce FAQ single line`

### Expected change and Functioning

Remove the unnecessary visual glow from the navbar while retaining its glass surface, border, and navigation behavior. Ensure `Trust, answered plainly.` renders on one line and the larger FAQ label styling applies to the actual FAQ section shown in the screenshot.

### Edits made

- Removed the navbar neumorphic glow by overriding its hybrid `box-shadow` with `none!important`.
- Corrected the FAQ selectors from `.faq` to `#faq`, matching the actual section markup.
- Set the FAQ heading to `display:inline-block`, `max-width:none`, and `white-space:nowrap` so it cannot wrap into two lines.
- Preserved the larger FAQ label styling with responsive mobile sizing.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed the corrected FAQ one-line rule and navbar glow removal rule are present.
  - Ran `git diff --check`.

---

## Iteration 15 — Rebuild the connected project bento grid

### Last update

`2026-09-14` · Commit: `12502d5` — `Rebuild connected project bento grid`

### Expected change and Functioning

Remake the `One project. Everything connected.` section using the supplied Magic UI Bento Grid direction while keeping the existing Ostaad language, project data, engineering drawing, and visual tone. The section should communicate that the blueprint, materials, updates, cost flow, and delivery plan are connected in one project board.

### Edits made

- Replaced the previous static project tile arrangement with a responsive four-column bento layout inspired by Magic UI `BentoGrid` and `BentoCard` composition.
- Preserved the engineering drawing as the primary project-plan card, including `YOUR HOME`, `G+1`, `1,782 SQ FT`, and `68% READY` data.
- Added an animated materials marquee with the existing Ostaad material names and pricing:
  - Urban Stone flooring
  - Teak Veneer woodwork
  - Warm Ivory paint
  - Matte Ceramic sanitaryware
  - Linear LED lighting
- Added a live-updates card showing the next decision, supplier comparison, and current cost plan.
- Added a connected-flow card showing the relationship between `PLAN`, `QTY`, cost, and `SITE`.
- Added a delivery-plan calendar card with the existing 16 September delivery cue.
- Added hover-to-pause behavior for the materials marquee.
- Added responsive breakpoints:
  - Four columns on wide layouts.
  - Two columns on tablet layouts.
  - Single-column stacked cards on mobile layouts.
- Added card borders, soft paper surfaces, gradient overlays, and restrained shadows to match the existing Ostaad hybrid visual language.
- No existing section copy was rewritten; the new supporting labels describe the same connected project information.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed all new bento card structures are present.
  - Confirmed the invalid intermediate color token was removed.
  - Ran `git diff --check`.

---

## Iteration 16 — Simplify primary navbar options

### Last update

`2026-09-14` · Commit: `6e49b56` — `Simplify primary navbar options`

### Expected change and Functioning

Remove `For Homeowners` and `For Contractors` from the primary navbar while keeping the FAQ link, contact CTA, corresponding page sections, and footer navigation intact.

### Edits made

- Removed the `For Homeowners` navbar link pointing to `#audience`.
- Removed the `For Contractors` navbar link pointing to `#contractors`.
- Retained the primary `Product`, `Experience`, and `FAQ` navigation options.
- Kept the footer audience links unchanged.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Scoped the check to the primary `.nav-links` block to confirm both requested links are absent and FAQ remains.
  - Ran `git diff --check`.

---

## Iteration 17 — Balance navbar option spacing

### Last update

`2026-09-14` · Commit: `ff6ca91` — `Balance navbar option spacing`

### Expected change and Functioning

Improve the spacing between the remaining primary navbar options so `Product`, `Experience`, and `FAQ` are visually centered and evenly distributed between the Ostaad logo and the project CTA. Preserve responsive tablet spacing and the mobile collapsed-navigation behavior.

### Edits made

- Made the primary `.nav-links` region flexible so it occupies the available center space.
- Added centered alignment with `justify-content:center`.
- Increased and balanced the desktop gap using `clamp(22px,3vw,38px)`.
- Set a dedicated `22px` gap at tablet widths for consistent compact spacing.
- Kept the existing mobile breakpoint where primary links are hidden and mobile navigation is used.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed the responsive navbar spacing rule is present.
  - Ran `git diff --check`.

---

## Iteration 18 — Add dedicated About Ostaad page

### Last update

`2026-09-14` · Commit: `d88c842` — `Add dedicated About Ostaad page`

### Expected change and Functioning

Add an `About us` option to the primary navbar. Clicking it should open a separate About Ostaad page that uses the same design language as the homepage: paper and slate palette, engineering-grid references, glass surfaces, restrained shadows, mono labels, responsive spacing, loading state, and consistent CTA/footer navigation.

### Edits made

- Added `About us` to the homepage primary navbar, linking to `about.html`.
- Created a standalone `about.html` page with:
  - Shared Ostaad navigation structure and project CTA.
  - Skeleton loading screen and load-complete transition.
  - Responsive mobile navigation menu.
  - Editorial hero for `Construction has a coordination problem.`
  - Structured sections covering the blueprint/budget gap, fragmentation, quote context, blueprint-to-BOQ flow, standardisation, material information, traceable costing, role of Ostaad, AI support, trust signals, connected costing reference, decision impact, audience questions, core belief, and final CTA.
  - Reusable flow cards, quote cards, comparison pills, and connected cost/quantity visuals.
  - Responsive desktop, tablet, and mobile layouts.
  - Consistent footer links to Product, Experience, FAQ, About us, and Contact.
- Preserved the supplied About Ostaad copy, including Bengali phrases and quoted questions.
- Kept the homepage footer audience links and existing sections unchanged.
- Verification:
  - Parsed inline JavaScript in both `index.html` and `about.html` with Node `new Function(...)`.
  - Confirmed the homepage navbar points to `about.html`.
  - Confirmed the supplied About Ostaad copy blocks are present.
  - Ran `git diff --check`.

---

## Iteration 19 — Refine hero blueprint visibility and linework

### Last update

`2026-09-14` · Commit: `b79de6c` — `Refine hero blueprint visibility and linework`

### Expected change and Functioning

Apply the supplied hero direction to the homepage hero only. The text should remain readable while allowing the engineering drawing and background construction lines to show through more clearly. Add denser engineering-drawing linework without changing the existing hero copy, CTA destinations, or scroll-scrubbed plan interaction.

### Edits made

- Added a translucent glass treatment behind the hero copy with:
  - `rgba(250,247,244,.58)` background opacity.
  - Light border and restrained shadow.
  - `backdrop-filter` blur for readability over the drawing field.
- Increased the visibility and density of the hero plan-wrap construction grid from a central cross to a multi-axis grid.
- Added a dedicated SVG `hero-guide-lines` layer containing:
  - Vertical and horizontal dashed construction guides.
  - Terracotta dimension lines.
  - Dimension ticks and labels for `12' — 0"` and `14' — 0"`.
  - Corner registration marks.
- Preserved the existing engineering plan, material chips, labels, hero copy, CTA links, scroll hint, and scroll-scrubbed transform/fill/furniture behavior.
- Limited all visual changes to the homepage hero section.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed the hero translucency and engineering guide-line enhancements are present.
  - Ran `git diff --check`.

---

## Iteration 20 — Replace hero with animated plan canvas

### Last update

`2026-09-14` · Commit: `dca1b8b` — `Replace hero with animated plan canvas`

### Expected change and Functioning

Remove the previous split hero composition completely and apply the supplied full-viewport hero direction. The homepage hero should be an animated engineering-plan canvas with a visible construction background, centered translucent copy, plan labels, dimensions, and ambient line movement.

### Edits made

- Removed the previous `hero-sticky`, `hero-copy`, `hero-stage`, `plan-wrap`, `planSvg`, fill rectangles, furniture chips, and scroll-scrubbed hero markup.
- Replaced it with a full-viewport `blueprint-hero` containing:
  - Dot-grid SVG canvas.
  - Dynamic `linesGroup` for animated construction geometry.
  - Translucent hero scrim so the plan remains visible behind the content.
  - North indicator and engineering frame notes.
  - Centered hero copy based on the supplied implementation:
    - `The smarter way to build your bari.`
    - `Know what you're building.`
    - `Know what it will cost.`
    - `Know what it will look like.`
    - `Before the first tile is laid.`
  - Existing Ostaad CTA destinations preserved for Experience and How It Works.
- Ported the supplied animation behavior into the existing homepage script:
  - Fibonacci-square plan generation.
  - Staggered line-in construction animation.
  - Periodic plan fade and rebuild cycles.
  - Ambient rays entering from all four edges.
  - Reduced-motion fallback.
- Added responsive hero sizing and mobile scrim treatment.
- Limited the structural replacement to the hero section; all sections below it remain unchanged.
- Verification:
  - Parsed all inline homepage JavaScript blocks with Node `new Function(...)`.
  - Confirmed the new full-canvas hero markers are present.
  - Confirmed the old split hero markup is absent from the hero section.
  - Ran `git diff --check`.

---

## Iteration 21 — Spread hero content across blueprint canvas

### Last update

`2026-09-14` · Commit: `9101aa5` — `Spread hero content across blueprint canvas`

### Expected change and Functioning

Correct the hero composition shown in the supplied screenshot. The copy should use the available screen width instead of collapsing into a narrow vertical column, while engineering visuals must remain legible around the content and must not cross through or compete with the hero text.

### Edits made

- Expanded the desktop hero content surface to a wide `1180px` maximum layout.
- Added a translucent protected content panel with:
  - `rgba(250,247,244,.76)` surface opacity.
  - Light border and restrained shadow.
  - `backdrop-filter: blur(8px)` to separate copy from the blueprint linework.
- Kept the headline to its intended two-line composition using the existing explicit line break and a wider max-width.
- Distributed the four supporting statements across a four-column row instead of stacking them vertically.
- Added subtle dividers between supporting statements for a blueprint-instrument feel.
- Widened the supporting lede so it reads as a horizontal explanatory block.
- Added tablet and mobile fallbacks:
  - Tablet uses a narrower protected panel.
  - Mobile uses a two-column support grid and compact stacked layout.
- Preserved all supplied engineering-plan animations and hero copy.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed wide panel, distributed support grid, translucency, and blur rules are present.
  - Ran `git diff --check`.

---

## Iteration 22 — Center hero panel and reduce opacity

### Last update

`2026-09-14` · Commit: `e9c963a` — `Center hero panel and reduce opacity`

### Expected change and Functioning

Correct the hero composition shown in the supplied screenshot. The translucent hero container should sit at the vertical center of the viewport rather than near the navbar, and its surface should use 50% opacity so the engineering plan remains visible without interfering with the copy.

### Edits made

- Converted `.blueprint-hero` into a centered flex viewport using `align-items:center` and `justify-content:center`.
- Removed the content panel’s auto-margin positioning that allowed it to sit high in the hero.
- Set the hero panel background to `rgba(250,247,244,.5)` for the requested 50% opacity.
- Preserved the panel’s blur, border, and shadow so the text remains readable over the engineering canvas.
- Preserved the responsive mobile layout and existing animated plan canvas.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed vertical centering and 50% opacity rules are present.
  - Ran `git diff --check`.

---

## Iteration 23 — Apply translucent glassmorphism to hero panel

### Last update

`2026-09-14` · Commit: `70630e7` — `Apply translucent glassmorphism to hero panel`

### Expected change and Functioning

Reduce the hero container’s heavy appearance and apply a true glassmorphism treatment so the animated engineering plan remains visible through the panel while the text remains legible.

### Edits made

- Replaced the solid-looking 50% panel fill with a lower-alpha glass gradient:
  - White highlight layer at `rgba(255,255,255,.3)`.
  - Warm translucent base at `rgba(250,247,244,.16)`.
- Increased backdrop blur to `18px` and added light saturation for a frosted-glass effect.
- Added a subtle white inset highlight, restrained border, and low shadow to define the glass edge without making the panel opaque.
- Reduced the central hero scrim from the previous stronger wash to low-alpha values so the blueprint linework shows through more clearly.
- Added a softened equivalent scrim for tablet/mobile layouts.
- Preserved hero centering, distributed text layout, copy, animation, and responsive behavior.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed low-alpha glass gradient, blur/saturation, and softened scrim rules are present.
  - Ran `git diff --check`.

---

## Iteration 24 — Increase frosted glass transparency

### Last update

`2026-09-14` · Commit: `abbfc76` — `Increase frosted glass transparency`

### Expected change and Functioning

Make the hero panel read as real frosted glass. Engineering lines behind the panel should remain visible as softened, blurred forms rather than being hidden by a light opaque surface.

### Edits made

- Reduced the glass panel base alpha to `rgba(250,247,244,.12)`.
- Reduced the white highlight gradient to `rgba(255,255,255,.16)` and the warm gradient layer to `rgba(250,247,244,.06)`.
- Increased backdrop blur from `18px` to `26px` and saturation to `135%` for a stronger frosted-glass effect.
- Preserved the white top inset highlight and added a subtle warm lower inset edge.
- Reduced the central hero scrim to `14%`, `8%`, and `3%` alpha bands so blueprint lines remain visible through the glass.
- Added a lighter mobile/tablet scrim equivalent.
- Preserved hero centering, distributed content, copy, animation, and responsive behavior.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed frosted-glass transparency, blur, and softened linework rules are present.
  - Ran `git diff --check`.

---

## Iteration 25 — Reduce hero glass opacity further

### Last update

`2026-09-14` · Commit: `248c07c` — `Reduce hero glass opacity further`

### Expected change and Functioning

Reduce the hero glass panel’s visible fill further so the underlying engineering drawing becomes more prominent while the frosted blur, border, and text readability remain intact.

### Edits made

- Reduced the hero panel base fill from `12%` to `6%` alpha.
- Reduced the white glass highlight from `16%` to `8%` alpha.
- Reduced the warm glass gradient layer from `6%` to `2%` alpha.
- Reduced the panel shadow and lower inset edge slightly to avoid recreating an opaque-looking surface through contrast.
- Preserved the `26px` backdrop blur, saturation, border, centered layout, and responsive behavior.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed the lower-opacity glass rules are present.
  - Ran `git diff --check`.

---

## Iteration 26 — Darken hero canvas and lighten glass surface

### Last update

`2026-09-14` · Commit: `90ff6be` — `Darken hero canvas and lighten glass surface`

### Expected change and Functioning

Further reduce the visible glass fill and introduce a slightly darker warm-paper background behind the hero. The lower-opacity frosted glass should pop against the canvas while the engineering plan remains visible through it.

### Edits made

- Changed the hero canvas from the near-white base to a warm architectural-paper gradient:
  - `#f1ede5` to `#ebe6dc`.
- Reduced the panel base alpha to `2.5%`.
- Reduced the white glass highlight to `4%` and warm gradient layer to `1%`.
- Increased backdrop blur to `30px` and saturation to `140%` for a lighter but clearer frosted surface.
- Retained a brighter border and inset highlight to preserve the glass silhouette without adding fill density.
- Preserved all hero copy, centering, blueprint animation, line visibility, and responsive behavior.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed the darker canvas and lower-opacity glass rules are present.
  - Ran `git diff --check`.

---

## Iteration 27 — Make hero panel transparent frosted glass

### Last update

`2026-09-14` · Commit: `44ea336` — `Make hero panel transparent frosted glass`

### Expected change and Functioning

Remove the panel’s remaining self-generated color so it behaves like transparent frosted glass over the existing darker hero canvas. Blueprint linework should be visible through the panel with a softened blur, while the glass edge remains legible.

### Edits made

- Removed the hero panel’s gradient and background color entirely with `background:transparent`.
- Increased backdrop blur to `32px` and retained moderate saturation at `125%`.
- Preserved only a thin white glass border, subtle top inset highlight, and minimal lower edge.
- Reduced the panel shadow further so the card does not read as a solid floating block.
- Preserved the darker hero background, text centering, blueprint animation, and responsive layout.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed the hero panel is transparent and uses frosted backdrop blur.
  - Ran `git diff --check`.

---

## Iteration 28 — Fade hero into blueprint trust section

### Last update

`2026-09-14` · Commit: `7fbcab1` — `Fade hero into blueprint trust section`

### Expected change and Functioning

Create a visual fade from the animated engineering-plan hero into the next section, `Your blueprint should come with a number you can trust.` The transition should dissolve the plan field into the page canvas without a hard edge or abrupt section boundary.

### Edits made

- Added a bottom transition layer to `.blueprint-hero`.
- Used a 190px vertical gradient that fades the warm blueprint canvas into `var(--canvas)`.
- Positioned the transition layer above the plan background but below the hero content so it cannot obscure the centered copy.
- Preserved the next problem/trust section markup and spacing.
- Kept the transition responsive through the existing hero layout breakpoints.
- Verification:
  - Parsed inline homepage JavaScript with Node `new Function(...)`.
  - Confirmed the hero transition layer and gradient rule are present.
  - Ran `git diff --check`.

---

## Iteration 29 — Add scroll-linked hero disintegration

### Last update

`2026-09-14` · Commit: `f3b1e64` — `Add scroll-linked hero disintegration`

### Expected change and Functioning

When scrolling down from the hero into `Your blueprint should come with a number you can trust.`, the entire hero should slowly disintegrate and vanish into the following section. When scrolling back up, the hero should progressively rejoin and reappear using the same scroll position in reverse.

### Edits made

- Added a `--hero-exit` CSS progress variable driven by the hero’s viewport position.
- Added a requestAnimationFrame-throttled scroll and resize handler so the transition stays smooth without running layout work on every raw scroll event.
- Faded the engineering plan canvas progressively as the hero exits.
- Scaled the plan canvas slightly to create a subtle dispersal effect.
- Faded, translated upward, scaled down, and blurred the hero glass/content panel as it exits.
- Faded and blurred the engineering frame notes and north indicator with the same progress value.
- Faded the hero scrim progressively so the section dissolves into the next canvas.
- Added reduced-motion handling that keeps the hero fully visible and disables scroll-linked disintegration.
- Preserved the existing bottom fade, hero copy, glass treatment, blueprint animation, and next-section content.
- Verification:
  - Parsed all inline homepage JavaScript blocks with Node `new Function(...)`.
  - Confirmed the scroll-linked progress variable and visual disintegration rules are present.
  - Ran `git diff --check`.

---

## Iteration 30 — Strengthen hero disintegration animation

### Last update

`2026-09-14` · Commit: `023d7f0` — `Strengthen hero disintegration animation`

### Expected change and Functioning

Make the existing scroll-linked hero disintegration approximately ten times more noticeable while preserving the reversible behavior. The hero should dissolve rapidly and dramatically into the next section on downward scroll, then reform when scrolling upward.

### Edits made

- Shortened the scroll travel required to reach the fully dissolved state from `78%` of a viewport to `45%` of a viewport.
- Increased plan-canvas disappearance from `92%` to `99%` opacity reduction.
- Increased plan-canvas scale separation from `3.5%` to `10%`.
- Increased hero content translation from `32px` to `150px` upward.
- Increased hero content scale reduction from `2.5%` to `15%`.
- Increased hero content blur from `8px` to `28px`.
- Increased frame-note/north-indicator blur from `5px` to `18px` and added scale expansion.
- Increased scrim disappearance from `80%` to `98%` so the hero field clears quickly into the next section.
- Kept the same `--hero-exit` progress model, so upward scroll reverses every change smoothly.
- Preserved reduced-motion behavior.
- Verification:
  - Parsed all inline homepage JavaScript blocks with Node `new Function(...)`.
  - Confirmed the stronger scroll travel, displacement, blur, scale, and opacity parameters are present.
  - Ran `git diff --check`.

---

## Iteration 31 — Straighten project materials and fill bento gap

### Last update

`2026-09-14` · Commit: `2aa0099` — `Straighten project materials and fill bento gap`

### Expected change and Functioning

Correct the tilted material cards in the `One project. Everything connected.` bento section and fill the unused bottom-right grid space with a new card reading `Fix date for new materials.`.

### Edits made

- Removed the `-4deg` rotation from the materials marquee container.
- Removed rotation from the marquee keyframes so cards remain level throughout their animation.
- Added a new bottom-right `project-date-card` spanning the empty two-column grid area.
- Added the requested copy: `Fix date for new materials.`
- Added supporting scheduling copy: `Choose when the next order should arrive on site.`
- Added a date marker showing `24 SEP 2026` as the next material date.
- Added warm glass/paper styling for the scheduling card, including a bordered date tile.
- Added responsive grid spans for tablet and mobile layouts so the new card stacks correctly.
- Preserved the existing materials, activity, connected-flow, calendar, and engineering-plan cards.
- Verification:
  - Parsed all inline homepage JavaScript blocks with Node `new Function(...)`.
  - Confirmed the rotation is absent from the marquee animation.
  - Confirmed the new date card and requested copy are present.
  - Ran `git diff --check`.

---

## Iteration 32 — Improve project bento card readability

### Last update

`2026-09-14` · Commit: `b25962f` — `Improve project bento card readability`

### Expected change and Functioning

Move the animated material blocks lower within the Materials card so they do not cover the card’s existing label, heading, and description. Change the bottom-right scheduling card to the same off-white surface used by the other project bento cards.

### Edits made

- Moved `.project-materials-marquee` from `48px` to `104px` from the top of its card.
- Preserved the straight, horizontal marquee motion and hover-to-pause behavior.
- Changed `.project-date-card` from a dark translucent terracotta surface to `rgba(253,251,249,.9)` with slate text.
- Kept the scheduling card’s date marker and warm accent styling intact.
- Preserved responsive spans and the mobile marquee inset.
- Verification:
  - Parsed all inline homepage JavaScript blocks with Node `new Function(...)`.
  - Confirmed the lowered marquee position and off-white date-card surface are present.
  - Ran `git diff --check`.

---

## Iteration 33 — Add stacked card transitions to About page

### Last update

`2026-09-14` · Commit: `dbc13f4` — `Add stacked card transitions to About page`

### Expected change and Functioning

Convert the six requested About Us content parts into prominent card-stacking sections. As the visitor scrolls, each section should appear as a new card being placed over the previous one; scrolling back should reverse the reveal and restore the prior stack state.

### Edits made

- Targeted these six sections by their exact copy headings:
  - `The blueprint is not the budget.`
  - `Fragmentation.`
  - `The number on the quote isn't enough.`
  - `Your blueprint.`
  - `From blueprint to bill of quantities.`
  - `Same requirement. Clearer comparison.`
- Added runtime stack classes and labels so the existing copy markup remains unchanged.
- Added prominent sticky card behavior with:
  - `min-height: calc(100vh - 132px)` for full-screen card presence.
  - `top: 92px` stacking offset below the navbar.
  - Rounded paper/glass card surface.
  - Backdrop blur, elevated shadow, and inset highlight.
  - Initial translate/scale state that settles into the stack.
- Added visible stack markers from `STACK 01 / BLUEPRINT` through `STACK 06 / STANDARDISATION`.
- Added stack divider rules and progressive z-index ordering so later cards visibly overlap earlier cards.
- Added IntersectionObserver state toggling with `.is-stacked` so the animation reverses as the visitor scrolls back upward.
- Added mobile adjustments for sticky offset, card height, padding, radius, and marker placement.
- Preserved all other About page sections, copy, navigation, loader, footer, and responsive behavior.
- Verification:
  - Parsed About page inline JavaScript with Node `new Function(...)`.
  - Confirmed stack CSS, labels, target headings, and reverse observer state are present.
  - Ran `git diff --check`.

---

---

## Iteration 34 — Release final About stack card

### Last update

`2026-09-14` · Commit: `fb5c180` — `Release final About stack card`

### Expected change and Functioning

Fix the About Us stacked-card sequence so the sixth `STACK 06 / STANDARDISATION` card does not remain pinned after it has completed the stack. It should release into normal document flow and allow the following belief/final sections to scroll into view.

### Edits made

- Identified that all six About cards were direct body-level sticky elements.
- Kept sticky stacking behavior for cards 1–5.
- Set `.about-stack-card.stack-6` to `position:relative; top:auto;` so the final card releases naturally rather than staying fixed.
- Preserved the sixth card’s stack entrance animation, surface styling, z-index, copy, and mobile layout.
- Preserved the following belief and final CTA sections.
- Verification:
  - Parsed About page inline JavaScript with Node `new Function(...)`.
  - Confirmed the sixth-card release rule is present.
  - Ran `git diff --check`.

---

## Iteration 35 — Force final stack-card release

### Last update

`2026-09-14` · Commit: `b0687df` — `Force release of final About stack card`

### Expected change and Functioning

Ensure `STACK 06 / STANDARDISATION` cannot remain pinned after the About Us card-stack sequence. The first five cards should continue to stack, while the final card must release into normal flow so the belief and final CTA sections move into view during downward scrolling.

### Edits made

- Strengthened the final-card CSS override to use `position:relative!important` and `top:auto!important`.
- Set the final card’s stacking level to `z-index:1` so it cannot remain visually above the following About content.
- Kept the existing card-stack animation, content, surface treatment, and responsive rules unchanged for cards 1–5.
- Verification:
  - Parsed all About page inline JavaScript with Node `new Function(...)`.
  - Confirmed the forced final-card release rule is present.
  - Ran `git diff --check`.

---

## Iteration 36 — Release the complete About stack handoff

### Last update

`2026-09-14` · Pending push — `Release complete About stack handoff`

### Expected change and Functioning

Prevent the sixth About Us card from holding the viewport or allowing earlier sticky cards to affect the content after the stack. When `STACK 06 / STANDARDISATION` enters the viewport, the complete six-card stack should release into normal document flow. Scrolling back upward should restore the stacked behavior.

### Edits made

- Added the `.about-stack-complete` handoff state to release every About stack card from sticky positioning together.
- Added forced normal-flow positioning, neutral transform, full opacity, and a neutral z-index during the handoff so no prior card can remain visually pinned above subsequent sections.
- Updated the existing `IntersectionObserver` to toggle the handoff state specifically when the sixth stack card enters or leaves the viewport.
- Preserved the existing card stacking animation before the sixth card and preserved all copy, surfaces, and responsive layout.
- Verification:
  - Parsed all About page inline JavaScript with Node `new Function(...)`.
  - Confirmed the complete-stack handoff selector and sixth-card observer logic are present.
  - Ran `git diff --check`.

---

## Iteration 37 — Hard release final About stack card

### Last update

`2026-09-14` · Commit: `bf54541` — `Hard release final About stack card`

### Expected change and Functioning

Make the sixth About Us card move with normal page flow and prevent the card-stack transition from affecting content after it. The final card must not remain sticky, transformed, or visually pinned when the visitor scrolls into the following sections.

### Edits made

- Changed `.about-stack-card.stack-6` from relative positioning to `position:static!important`, removing it from sticky positioning completely.
- Changed the completed-stack state to use `position:static!important` for every stack card, with neutral transform, opacity, and z-index values.
- Replaced the final-card IntersectionObserver release dependency with a scroll-position fallback using `getBoundingClientRect().top <= 112`.
- Kept the existing IntersectionObserver only for the visual `.is-stacked` state.
- Preserved the preceding card transition and all content, layout, and responsive styles.
- Verification:
  - Parsed all About page inline JavaScript with Node `new Function(...)`.
  - Confirmed the final card is statically positioned.
  - Confirmed the scroll release fallback is present.
  - Ran `git diff --check`.

---

## Iteration 38 — Combine BOQ and standardisation cards

### Last update

`2026-09-14` · Pending push — `Combine BOQ and standardisation cards`

### Expected change and Functioning

Remove the problematic sixth About Us stack slide completely. The fifth slide should contain both the bill-of-quantities content and the standardisation/comparison content, then release into normal document flow so the following sections are unaffected.

### Edits made

- Removed the standalone `STACK 06 / STANDARDISATION` section from `about.html`.
- Moved its heading, vendor comparison cards, explanatory copy, and common-costing-reference message into the fifth BOQ section.
- Renamed the fifth stack marker to `STACK 05 / BOQ + STANDARDISATION`.
- Added a joined-content divider and responsive heading treatment so the combined material reads as one coherent card.
- Made the fifth combined card static, preventing the final stack card from becoming stuck.
- Updated stack target discovery to five cards and removed all sixth-card targeting.
- Preserved the existing first-four card stacking transition and all following sections.
- Verification:
  - Parsed all About page inline JavaScript with Node `new Function(...)`.
  - Confirmed the sixth slide is absent and the combined fifth label/content are present.
  - Ran `git diff --check`.

---

## Iteration 39 — Add supplied Ostaad logo and favicon

### Last update

`2026-09-14` · Pending commit — `Add Ostaad logo to navigation`

### Expected change and Functioning

Use the supplied Ostaad logo beside the OSTAAD wordmark in the site navigation and use the same image as the browser favicon, while preserving the existing navigation alignment and visual language.

### Edits made

- Added the supplied logo image as `ostaad-logo.png` in the repository root.
- Added an icon mark beside the OSTAAD wordmark in the home, About, and Contact navigation.
- Used an overflow-clipped, scaled presentation so the supplied square image displays as a crisp compact navigation mark despite its generous white canvas.
- Added the image as a PNG favicon on the home, About, and Contact pages.
- Preserved the existing wordmark, links, responsive navigation, and page layout.
- Verification:
  - Checked that the logo asset and favicon declarations are present.
  - Parsed inline JavaScript on every modified page with Node `new Function(...)`.
  - Ran `git diff --check`.

## Iteration 40 — Mobile nav fix, mobile graphics, cookie banner, security hardening, sitemap

### Last update

`2026-09-14` · Pending commit — `Iteration 40 — mobile nav, graphics, cookie banner, security hardening`

### Expected change and Functioning

Implement all outstanding mobile and security improvements:
1. Fix the mobile bottom nav bar so it contains all navigation options present in the desktop nav (Home, Product, Experience, FAQ, About, Contact), displays correctly across small screens, has accessible 48px tap targets, and doesn't collide with the cookie banner.
2. Fix mobile graphics: prevent the living-room engineering drawing and project engineering SVG from overflowing the viewport by wrapping them in horizontally-scrollable containers on small screens.
3. Cookie banner: relabel buttons to "Reject all / Essential only / Accept all", add a fade-out animation on dismiss, add a dark-mode CSS variant, and offset the banner above the mobile nav bar.
4. Security hardening: extend .htaccess and _headers with X-Frame-Options, X-XSS-Protection, and Content-Security-Policy headers; broaden admin-route blocking (phpmyadmin, cpanel, webmail, xmlrpc).
5. Sitemap: add thank-you.html entry to sitemap.xml.
6. Footer: wire Privacy Policy and Cookie Policy links to real pages (privacy.html and privacy.html#cookies).

### Edits made

- **cookie-consent.css**: Rewrote entirely. Added dark-mode variant via `prefers-color-scheme:dark`. Corrected mobile `bottom` offset to `90px` so the banner sits above the mobile nav bar. Added Geist font stack, hover transitions, and accessible button styling.
- **cookie-consent.js**: Rewrote entirely. Button labels changed to "Reject all / Essential only / Accept all". Added smooth fade-out + slide-down animation on dismiss. "Reject all" now clears any non-essential cookies from `document.cookie` using `SameSite=Lax`. Stores preference in `localStorage` under `ostaad-cookie-preference`.
- **index.html** (CSS, lines 589–603): Improved `.mobile-nav` with `overflow-x:auto`, `scrollbar-width:none`, `flex:1 0 52px` per link, `min-height:48px` tap targets, hover state with subtle background, and increased `body{padding-bottom}` to `84px`.
- **index.html** (CSS, lines 823–827): Added a `@media(max-width:560px)` block to make `.space-visual` and `.proj-visual-top` horizontally scrollable and override the `living-engineering` and `project-engineering` SVG transforms so they render at full width inside a scroll container instead of being clipped.
- **index.html** (HTML, lines 1535–1542): Wired footer LEGAL column links — Privacy to `privacy.html`, Cookie Policy to `privacy.html#cookies`, added Terms of Use and Procurement Policy placeholders.
- **index.html** (JS, lines 1862–1872): Improved mobile-nav active-state observer — renamed array to `mobileSections`, reduced threshold to `.35`, and scoped active toggling to hash-only links so external links (About, Contact) are never incorrectly deactivated.
- **.htaccess**: Added `X-Frame-Options: SAMEORIGIN`, `X-XSS-Protection: 1; mode=block`, and a `Content-Security-Policy` header. Extended admin-route blocking to include `phpmyadmin`, `cpanel`, `webmail`, and `xmlrpc.php`. Added `Header unset Server/X-Powered-By` and dotfile protection block.
- **_headers**: Added `X-Frame-Options`, `X-XSS-Protection`, and `Content-Security-Policy` entries for Netlify/Cloudflare Pages.
- **sitemap.xml**: Added `thank-you.html` entry (`priority 0.2`, `changefreq yearly`).
- Verification:
  - Reviewed all CSS/HTML/JS edits for correctness.
  - Confirmed mobile-nav has 6 links: Home, Product, Experience, FAQ, About, Contact.
  - Confirmed cookie banner bottom offset exceeds mobile-nav height on all breakpoints.
  - Confirmed security headers present in both .htaccess and _headers.
  - Confirmed sitemap includes all 5 pages.

---

## Iteration 41 — Mobile nav and cookie banner rolled out to all pages

### Last update

`2026-09-14` · Pending commit — `Iteration 41 — mobile nav and cookie banner on all pages`

### Expected change and Functioning

Extend the mobile bottom nav bar and cookie-banner improvements (introduced in Iteration 40 for index.html) to every other page on the site: about.html, contact.html, privacy.html, and thank-you.html. The bar should display the same 6 links on every page, with the current page highlighted as `.active`. Cookie banner should appear correctly on each page above the nav bar.

### Edits made

- **about.html**: Added `.mobile-nav` CSS block inside the existing `<style>` tag. Added `body{padding-bottom:84px}` to the ≤760px media query so footer content isn't hidden. Inserted the 6-link `<nav class="mobile-nav">` HTML just before `</body>`, with `about.html` link marked `.active`.
- **contact.html**: Added a new `<style>` block containing the `.mobile-nav` CSS and a mobile `body{padding-bottom:84px}` override. Inserted the 6-link `<nav class="mobile-nav">` HTML before `</body>`, with `contact.html` link marked `.active`.
- **privacy.html**: Added `.mobile-nav` CSS to the existing style tag. Added `id="cookies"` anchor to the "Cookies and browser storage" heading so the `privacy.html#cookies` footer link from index.html resolves correctly. Expanded the cookies section copy (localStorage key name, no tracking cookies note). Inserted the 6-link `<nav class="mobile-nav">` before `</body>` (no active link — legal page).
- **thank-you.html**: Added `.mobile-nav` CSS and `body{padding-bottom:96px}` at mobile breakpoint. Inserted the 6-link `<nav class="mobile-nav">` before `</body>` (no active link — confirmation page).
- Cookie banner: all pages already include `<script src="cookie-consent.js">` and `<link rel="stylesheet" href="cookie-consent.css">` — the improved banner from Iteration 40 applies to all pages automatically.
- Verification:
  - Reviewed each modified page for correct CSS/HTML structure.
  - Confirmed mobile-nav HTML is present before `</body>` on all 4 pages.
  - Confirmed `.active` class is set on the correct link per page.
  - Confirmed `#cookies` anchor exists in privacy.html.
  - Confirmed body padding is sufficient to clear the nav bar.

---

## Iteration 42 — Full desktop nav rolled out to contact, privacy, and thank-you pages

### Last update

`2026-09-14` · Pending commit — `Iteration 42 — full desktop nav on contact, privacy, thank-you`

### Expected change and Functioning

Upgrade the desktop (web) navigation on contact.html, privacy.html, and thank-you.html from their current minimal brand+back-link format to a full floating pill navbar matching the style of index.html and about.html. The nav should show: OSTAAD logo → Product | Experience | FAQ | About us → Contact Ostaad (secondary link) → Start a Project (CTA button). On mobile the links collapse behind a hamburger (☰) toggle.

### Edits made

- **contact.html**: Replaced `.nav` CSS with full `.nav-wrap` / `.site-nav` / `.nav-logo` / `.nav-links` / `.nav-cta` / `.nav-btn` / `.menu-toggle` styles. Replaced `<nav class="nav">` (brand + back link) with a fixed floating nav div containing logo, all 4 nav-links, "Contact Ostaad" secondary link, and "Start a Project" CTA button. Updated `.layout` top-margin to `132px` to clear the taller nav. Added mobile dropdown behaviour for hamburger toggle. On mobile ≤760px, nav-links and nav-secondary hide; menu-toggle appears.
- **privacy.html**: Added full `.nav-wrap` / `.site-nav` floating nav CSS (alongside existing mobile-nav CSS). Replaced `<nav class="nav">` (brand + back link) with full floating nav. `.wrap` top-margin updated to `108px`. Added mobile hamburger toggle JS. `--terracotta` CSS var added for hover colour.
- **thank-you.html**: Added full `.nav-wrap` / `.site-nav` floating nav CSS. Changed `body` from `display:grid;place-items:center` to `display:flex;align-items:center;justify-content:center;padding:120px 24px 24px` to preserve vertical centering of the card while clearing the fixed nav. Changed inner card from `<main class="card">` to `<div class="card">` (fixing invalid nested `<main>`). Added mobile hamburger toggle JS.
- Verification:
  - Confirmed full nav HTML present on contact.html, privacy.html, thank-you.html.
  - Confirmed mobile hamburger CSS (`display:none` → `display:block` at ≤768px) on all three pages.
  - Confirmed no nested `<main>` tags in thank-you.html.
  - Confirmed desktop nav-links hidden at mobile breakpoint (hamburger-only mode).

---

## Iteration 43 — Products Catalog, Material Deep-Dives, Auth Avatar Dropdown & Pre-Migration Polish

### Last update

`2026-09-17` · Commit: `feat: products catalog, 5 interactive specification deep-dives, auth navbar dropdown, and image parity`

### Expected change and Functioning

1. Design and launch a dedicated Products & Materials Catalog page (`products.html`) and five individual deep-dive specification pages for key construction materials (Cement Grade 53 & 43, Organic & Clay Tiles, Low-VOC Architectural Paint, Certified Plywood, and Waterproofing Compound) matching Ostaad's tactile architectural aesthetic.
2. Integrate real-time interactive calculators, simulators, and visualizers on each product page (Area Estimator, Compressive Strength Simulator, Tile Pattern Visualizer, Lighting Previewer, Shelf Deflection Simulator, 5-Layer Cutaway Envelope).
3. Connect user authentication state across all navigation bars: display user initials in a circular profile avatar when logged in, and show a sign-out dropdown on hover/click with seamless mouse interaction.
4. Improve product card usability: make the entire product card container clickable with `data-href` while isolating the `Quick Inspect` drawer toggle via `e.stopPropagation()`.
5. Clean up breadcrumb navigation to strictly reflect `Home › Products › [Product Name]`.
6. Ensure high-fidelity image parity across the product catalog and individual deep-dive specification pages.

### Edits made

- **products.html (New Page)**:
  - Created a comprehensive Materials Specification & Costing Catalog with live category filtering (`All Materials`, `Structural Core`, `Surfaces & Finishes`, `Protective Chemistry`).
  - Added an interactive **Area & Material Quantity Estimator** at the top with quick dimension presets (1,200 sq ft, 2,000 sq ft, 3,500 sq ft) and real-time live quantity/cost calculators for concrete, bricks, plaster, and tiles.
  - Implemented 7 verified specification cards covering Cement (Grade 53 & 43), Clay & Vitrified Tiles, Low-VOC Paint, Marine/Commercial Plywood, and 2K Waterproofing Slurry with IS standard badges, benchmark rates, and direct links to detailed product pages.
  - Added an interactive **Technical Spec Sheet Drawer** modal that slides in to display technical test criteria, testing standards, and site-level best practices.
  - Made entire product cards clickable with `data-href` and keyboard accessibility (`Enter`/`Space`), while isolating the `Quick Inspect` button.
- **product-cement.html (New Page)**:
  - Comprehensive engineering deep-dive on IS 12269 (Grade 53) and IS 8112 (Grade 43) cement.
  - Built an interactive **Compressive Strength Development Simulator** with dynamic animated bar graphs showing 3-day, 7-day, 14-day, and 28-day curing kinetics across OPC 53, OPC 43, and PPC.
  - Built a concrete mix design calculator (M20 nominal, M25 high-strength, mortar plaster) computing exact bag count, sand cft, and aggregate cft based on input dimensions.
  - Aligned hero and showcase imagery with the products catalog.
- **product-tiles.html (New Page)**:
  - Material guide comparing porous thermal-insulating Clay/Terracotta tiles with non-porous Organic Mineral Vitrified stone.
  - Built an interactive **Tile Pattern Visualizer Canvas** allowing real-time switching between Standard Grid (stack bond) and Staggered Brick patterns with live layout rendering.
  - Built a tile wastage & carton calculator with 10% cutting allowance and carton conversion.
- **product-paint.html (New Page)**:
  - Architectural coatings guide for low-VOC primer, interior acrylic emulsion, and exterior anti-fungal silicone finishes.
  - Built an interactive **Color & Room Lighting Visualizer** previewing wall tone interactions under warm white, natural daylight, and cool white LED conditions.
  - Built a wall area paint coverage estimator with 2-coat volume calculations and multi-layer application roadmap.
- **product-plywood.html (New Page)**:
  - Joinery guide detailing IS 710 Boiling Water Proof (BWP) Marine plywood and IS 303 Moisture Resistant (MR) Commercial plywood.
  - Built an interactive **Shelf Span & Load Deflection Simulator** showing millimeter sag under 10 kg, 25 kg, and 50 kg loadings with visual beam flexure.
  - Built an 8x4 sheet cutting optimizer and ply veneer cross-section anatomy viewer.
- **product-waterproofing.html (New Page)**:
  - Dual-defense waterproofing guide detailing integral liquid pore blockers and elastomeric 2K polymer slurries.
  - Built an interactive **5-Layer Protective Cutaway Envelope** (RCC slab, crystalline coat, 2K elastomeric membrane, protective screed, finish tiles) with interactive layer inspection.
  - Built a waterhead protection and slurry dosage calculator.
- **product.html (Fallback Redirect)**:
  - Created a canonical redirect page using `<meta http-equiv="refresh">`, canonical link tag, and JavaScript `window.location.replace("products.html")` to handle singular URL requests seamlessly.
- **navbar-auth.js & Global Header Navigation**:
  - Implemented persistent auth listener with Firebase JS SDK.
  - Dynamically renders user initials in a circular pill badge upon login.
  - Integrated an interactive user popover dropdown on hover with an extended mouse-bridge padding and timeout buffer, ensuring smooth navigation to the Sign Out button.
  - Updated desktop and mobile navigation links across all 11 HTML pages.

---

## Iteration 44 — Full Next.js 16 App Router Migration, Real-Time Firestore Sync & Production Root Restructuring

### Last update

`2026-09-20` · Commit: `feat: complete Next.js 16 migration, dynamic firestore catalog, and root repository promotion (Iteration 44)`

### Expected change and Functioning

1. Migrate the entire Ostaad construction platform from legacy static HTML/JS/CSS to modern Next.js 16 (Turbopack, App Router, React 19, TypeScript).
2. Maintain 100% design fidelity with Ostaad's tactile architectural aesthetic (`--canvas`, `--slate`, `--sage`, `--terracotta`, `--taupe`, glassmorphism, neumorphism, micro-animations).
3. Port and modernize all 18+ routes:
   - Homepage (`/`) with dynamic blueprint canvas, interactive sliders, estimation calculator, and bento grids.
   - About (`/about`) with sticky stacked engineering cards and milestone breakdown.
   - Contact (`/contact`), Privacy Policy (`/privacy`), and Thank You (`/thank-you`).
   - Authentication system (`/login`, `/signup`, `/admin-login`) with Firebase Auth and session handling.
   - Admin Dashboard (`/admin`) for live material catalog CRUD, image uploads, price adjustments, and specification management.
   - Dynamic Material Catalog (`/products`) and category deep-dives (`/products/[category]` and sub-routes for `/products/cement`, `/products/tiles`, `/products/paint`, `/products/plywood`, `/products/waterproofing`).
4. Implement a reactive product catalog state layer using `ProductProvider` and Firestore real-time listeners: updates made in the admin panel immediately reflect on both `/products` and individual product detail pages.
5. Fix image rendering and Next.js Image component optimization for both local public assets and remote Firebase storage URLs.
6. Hide the floating public navbar on the admin dashboard and ensure full accessibility of admin action modals.
7. Maintain category filter state when navigating back and forth between product catalog and detail pages.
8. Archive the legacy HTML codebase into a compressed ZIP file (`ostaad_html_backup.zip`), add it to `.gitignore`, delete the legacy folder, and promote the Next.js codebase to the root workspace directory for zero-config Vercel deployment.

### Edits made

- **Architecture & Foundation**:
  - Initialized Next.js 16 with TypeScript, Tailwind CSS, PostCSS, and App Router structure (`src/app`, `src/components`, `src/context`, `src/hooks`, `src/lib`, `src/types`).
  - Configured Next.js image domains and unoptimized fallbacks in `next.config.ts` for dynamic external media.
  - Extracted global styles, tokens, and keyframe animations into `src/app/globals.css` and `src/app/homepage.css`.
- **State Management & Data Layer**:
  - `src/lib/firebase/client.ts`: Configured Firebase Client SDK initialization with environment variable fallbacks.
  - `src/lib/constants/defaultCatalog.ts`: Created the comprehensive default product catalog with verified specifications, test standards, and high-res asset references.
  - `src/context/ProductContext.tsx` & `src/hooks/useProducts.ts`: Built a unified React Context and custom hook that syncs with Firestore in real-time with automatic fallback to the local catalog.
  - `src/context/AuthContext.tsx` & `src/hooks/useAuth.ts`: Implemented authentication state listener, login, signup, admin verification, and profile initial extraction.
- **Components & Layout**:
  - `src/components/layout/Navbar.tsx`: Built the floating glassmorphism navbar with mobile responsive drawer, user profile initial badge, hover dropdown menu, and route-aware visibility (hidden on `/admin`).
  - `src/components/layout/Footer.tsx`: Universal architectural footer with quick links and company metadata.
  - `src/components/common/CookieConsent.tsx`: Global cookie consent banner with localStorage persistence.
  - `src/components/admin/ProductFormModal.tsx` & `src/components/admin/DeleteConfirmModal.tsx`: Admin dialog modals with accessible button styling, contrast fix, and file upload handlers.
  - `src/components/products/ProductSpecDrawer.tsx`: Slide-over technical spec sheet inspection drawer.
- **Pages & Routes**:
  - `src/app/page.tsx`: Fully converted homepage with hero blueprint canvas, interactive sliders, estimation engine, and dynamic testimonials.
  - `src/app/about/page.tsx`: Sticky card stacking animation and company story.
  - `src/app/products/page.tsx`: Live filtered product catalog with real-time Firestore sync, category URL query param persistence, area estimator, and spec drawer.
  - `src/app/products/cement/page.tsx`, `tiles/page.tsx`, `paint/page.tsx`, `plywood/page.tsx`, `waterproofing/page.tsx`: Deep-dive material pages with real-time specs linked to the active product state and interactive simulators.
  - `src/app/admin/page.tsx`: Comprehensive management dashboard with live metrics, product table, search, category filter, and modal forms.
  - `src/app/(auth)/login/page.tsx`, `signup/page.tsx`, `admin-login/page.tsx`: Authentication flows.
  - `src/app/contact/page.tsx`, `privacy/page.tsx`, `thank-you/page.tsx`: Static informative pages.
- **Repository Reorganization**:
  - Generated `ostaad_html_backup.zip` containing the complete legacy HTML codebase.
  - Updated `.gitignore` to ignore `*.zip`, `.env*.local`, `.next`, `node_modules`.
  - Promoted Next.js codebase to workspace root (`/`).
  - Successfully validated production build with `npm run build`.

---

## Iteration 45 — Cloudflare Deployment Fixes & Authentication Schema Updates

### Last update

`2026-09-23` · Commit: `8ebff87` — `perf: optimize page loading times` (and preceding fixes)

### Expected change and Functioning

1. Fix the build crash on Cloudflare Pages during static generation caused by missing `AUTH_SECRET` environment variables.
2. Resolve Web3Forms silent fallback bug across all contact/product pages by removing hardcoded legacy fallback keys and strictly requiring `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.
3. Resolve D1 remote database schema drift where the `profileRole` column was missing in production, breaking user signups.
4. Improve page load times (FCP & TTI) through dynamic code splitting and React Suspense in the main `page.tsx`.

### Edits made

- `auth.ts`: Added lifecycle build check to conditionally bypass `AUTH_SECRET` validation on Cloudflare's static build step (`process.env.npm_lifecycle_event`).
- `src/app/contact/page.tsx` & `src/components/store/BoqModal.tsx`: Replaced hardcoded Web3Forms keys with strict environment variable validation.
- `src/app/products/cement/page.tsx` (and `paint`, `plywood`, `tiles`, `waterproofing` pages): Removed hardcoded fallback keys from API payload.
- `src/app/page.tsx` (uncommitted change merged in 8ebff87): Broke up the massive landing page using `next/dynamic` and `<Suspense>` with a custom skeleton loader for delayed section rendering.
- **Database (Remote D1)**: Executed raw `ALTER TABLE users ADD COLUMN profileRole TEXT NOT NULL DEFAULT 'Homeowner / Builder';` on the remote D1 instance to fix the production signup crash.

---


---

## Iteration 46 — Resolve Cloudflare Edge NextAuth Module-Scope Crashing and OAuth Account Linking

### Last update

`2026-09-23` · Commits: `b2720f3`, `8b27484`, `2594b1a`, `2e2bf1a`

### Expected change and Functioning

1. Prevent `MissingSecret` and `Configuration` fatal crashes during NextAuth request initialization on Cloudflare Pages (OpenNext).
2. Allow seamless Google OAuth sign-in for users who previously registered an account with the same email address via email/password credentials, avoiding `OAuthAccountNotLinked`.
3. Provide descriptive user-facing alerts on `/login` if NextAuth redirects with an error query parameter.

### Edits made

- `auth.ts`:
  - Wrapped `d1Proxy` around Cloudflare D1 binding to prevent module-scope undefined crashes.
  - Implemented dynamic getter `get secret()` to ensure `process.env.AUTH_SECRET` is evaluated at request time in OpenNext's `AsyncLocalStorage` context.
  - Configured `Google({ allowDangerousEmailAccountLinking: true })` to safely link verified Google accounts to existing user profiles.
- `src/app/(auth)/login/page.tsx`:
  - Added `useEffect` listening for `searchParams.get("error")` to render informative, actionable error notifications for `OAuthAccountNotLinked`, `OAuthSignin`, `AccessDenied`, and generic errors.

---


---

## Iteration 47 — Prevent Cloudflare Deployments from Wiping Dashboard Environment Variables

### Last update

`2026-09-23` · Commit: Pending — `fix(cloudflare): enable keep_vars in wrangler.jsonc to retain dashboard env variables across git deployments`

### Expected change and Functioning

1. Prevent Cloudflare Workers Builds from resetting and deleting runtime environment variables and secrets on each GitHub push.
2. Allow environment variables added in Cloudflare Dashboard (e.g., `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`) to persist permanently across continuous deployment cycles.

### Edits made

- `wrangler.jsonc`: Added `"keep_vars": true` at top level to instruct Wrangler to preserve existing environment variables in Cloudflare Dashboard during `wrangler deploy`.
- `worker-configuration.d.ts`: Generated ambient Cloudflare environment and runtime types for TypeScript compatibility.

---


---

## Iteration 48 — Resolve D1 Database Accounts Schema Drift for Auth.js

### Last update

`2026-09-23` · Commit: `954ab0f` (and D1 remote schema migration)

### Expected change and Functioning

1. Fix fatal `D1_ERROR: table accounts has no column named id` thrown during Google OAuth callback when `@auth/d1-adapter` links the user account.
2. Synchronize remote Cloudflare D1 database tables (`accounts`, `sessions`, `verification_tokens`) to match `@auth/d1-adapter` expectations.

### Edits made

- **Database (Remote D1)**:
  - Recreated `accounts` table with `id TEXT PRIMARY KEY`, `userId`, `type`, `provider`, `providerAccountId`, tokens, and expiry matching `@auth/d1-adapter` specifications.
  - Recreated `sessions` table with `id TEXT NOT NULL`, `sessionToken TEXT PRIMARY KEY`, `userId`, `expires`.
  - Created `verification_tokens` table with `(identifier, token, expires)`.

---


---

## Iteration 49 — Resolve Client-Side Web3Forms Missing Access Key on Cloudflare

### Last update

`2026-09-23` · Commit: Pending — `fix(forms): ensure Web3Forms key is bundled at build-time and provide safe fallback across all forms`

### Expected change and Functioning

1. Fix client-side error "Web3Forms access key is not configured" when submitting BOQ quotes or contact forms on Cloudflare.
2. Ensure the public Web3Forms access key is inlined into the client bundle at build time via `next.config.ts` and supported by fallback in all client components.

### Edits made

- `next.config.ts`: Added `env` config defining `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to guarantee build-time inlining into client bundles.
- `src/components/store/BoqModal.tsx`: Added fallback to `process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.
- `src/app/contact/page.tsx`: Added fallback to `process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.
- `src/app/products/cement/page.tsx`, `paint`, `plywood`, `tiles`, `waterproofing`: Added fallback to `process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.

---


---

## Iteration 50 — Synchronize Browser Tab Favicon and Branding with Admin Logo

### Last update

`2026-09-24` · Commit: Pending — `fix(branding): replace default favicon with cropped Ostaad logo across all tab icons`

### Expected change and Functioning

1. Replace default Next.js/Vercel black triangle favicon in the browser tab with the official Ostaad logo (as seen in the Admin sidebar).
2. Generate high-resolution icons (32x32, 512x512, apple-touch-icon) with excess white borders cleanly trimmed and centered.

### Edits made

- `src/app/favicon.ico` & `public/favicon.ico`: Replaced with trimmed, crisp 32x32 Ostaad logo.
- `src/app/icon.png` & `public/icon.png`: Generated 512x512 PNG favicon.
- `src/app/apple-icon.png` & `public/apple-icon.png`: Generated Apple touch icon.
- `src/app/layout.tsx`: Configured `metadata.icons` with `/favicon.ico`, `/icon.png`, and `/apple-icon.png`.

---

## Iteration 51 — Fix Invisible Homepage Sections and Restore IntersectionObserver

### Last update

`2026-09-24` · Commit: Pending — `fix(landing): restore full homepage section rendering and scroll reveal observer`

### Expected change and Functioning

1. Fix issue where landing page middle sections were completely blank/invisible on deployment.
2. Root cause: Commit `8ebff87` split page into dynamic chunks with `ssr: false` and removed the `IntersectionObserver` that attaches the `.in` class to `.reveal` and `.reveal-stagger`. Because `.reveal` in `homepage.css` has `opacity: 0`, sections remained invisible.
3. In addition, the Audience, Proof, and FAQ sections had been omitted when `page.tsx` was broken up.
4. Restore static rendering for all homepage components with zero artificial delay, reintroduce the `IntersectionObserver` hook with reliable fallback, and bring back `AudienceSection`, `ProofSection`, and `FaqSection`.

### Edits made

- `src/components/homepage/AudienceSection.tsx`: Created audience bento component for homeowners, contractors, and enterprise.
- `src/components/homepage/ProofSection.tsx`: Created proof quote and estimate metrics component.
- `src/components/homepage/FaqSection.tsx`: Created interactive FAQ accordion with expand/collapse state.
- `src/components/homepage/ProblemSection.tsx`: Cleaned up unused misplaced `FAQ_DATA`.
- `src/app/page.tsx`:
  - Removed dynamic chunking (`ssr: false`) and artificial timeouts (`heroLoaded`, `sectionsLoaded`).
  - Added clean direct imports for all 11 homepage sections.
  - Implemented `IntersectionObserver` observing `.reveal, .reveal-stagger` to add `.in` class upon intersecting.
  - Added fallback timer ensuring immediate/near-viewport elements are revealed even if observer support or timings differ.
- Verification: Ran `npx tsc --noEmit` (clean 0 errors) and `npm run build` (all 25 routes compiled and pre-rendered statically).

---

## Iteration 52 — Integrate Products Catalog onto Main Landing Page & Update Nav

### Last update

`2026-09-24` · Commit: Pending — `feat(landing): embed products catalog section on landing page and add home nav routing`

### Expected change and Functioning

1. Move the product catalog directly onto the main landing page (`src/app/page.tsx`) right after the hero section.
2. Remove the separate `/products` routing destination and redirect `/products` to `/#products`.
3. In the Navbar (`FloatingNav.tsx`), replace `Product` with `Home` routing (`/`) and anchor navigation for `Materials` (`/#products`).
4. Remove the cement comparison section ("Grade 53 vs Grade 43 Cement — Which one where?").
5. Keep full interactive catalog functionality (search, category tabs, Quick Inspect drawer, and BOQ quote modal).

### Edits made

- `src/components/homepage/ProductsSection.tsx`: Created standalone homepage component containing verified specification repository hero header, search/category toolbar, product grid, Quick Inspect slide-over drawer, and BOQ modal integration without the 53 vs 43 comparison table.
- `src/app/page.tsx`: Embedded `<ProductsSection />` right after `<BlueprintHero />`.
- `src/components/layout/FloatingNav.tsx`: Replaced `/products` with `Home` (`/`) and added `Materials` (`/#products`).
- `src/app/products/page.tsx`: Redirects to `/#products`.
- `next.config.ts`: Added redirect from `/products` to `/#products`.
- Verification: Ran `npx tsc --noEmit` (0 errors) and `npm run build` (all routes compiled and statically rendered with zero errors).

---

## Iteration 53 — Fix Headline Line-Wrapping & Replicate Hero Sections from HTML Codebase

### Last update

`2026-09-24` · Commit: Pending — `fix(landing): keep products headline on single line and align hero sections with html codebase`

### Expected change and Functioning

1. Ensure "Every material your bari needs." renders on a single unbroken line across desktop & laptop screens instead of wrapping "needs." to a second line.
2. Replicate the exact markup and CSS styling from the HTML codebase (`products.html` and `index.html` from `ostaad_html_backup.zip`) for both the Blueprint Hero section and the Products repository hero section.
3. Align animation intervals and timings in `BlueprintHero.tsx` to match `index.html` (1900ms cycle pause, 160ms ambient rays).

### Edits made

- `src/components/homepage/ProductsSection.tsx`:
  - Wrapped `Every material your bari needs.` in a `white-space: nowrap` inline container to prevent wrapping.
  - Adjusted grid columns to `minmax(0, 1.35fr) minmax(320px, 0.75fr)` and title clamp sizing to `clamp(34px, 4.4vw, 76px)` for optimal desktop breathing room.
  - Aligned markup with `products.html` (`products-hero`, `hero-canvas-bg`, `hero-grid`, `hero-title`, `hero-lede`, `hero-bangla`, `hero-meta-box`).
- `src/components/homepage/BlueprintHero.tsx`:
  - Aligned blueprint line cycle duration and ambient ray intervals with `index.html` (`1900ms` and `160ms`).
- Verification: Tested with headless browser subagent taking visual screenshots of both the top Blueprint Hero and the Products hero section on `http://localhost:3000`. Ran `npx tsc --noEmit` (clean 0 errors).

---

## Iteration 54 — Fix Build Section Headline Wrapping & Refine 4 Material Cards

### Last update

`2026-09-25` · Commit: Pending — `fix(build): keep headline on single line and refine material cards ui and padding`

### Expected change and Functioning

1. Ensure the text "Your contractor's quote. Now with context." stays on a single line on desktop screens.
2. Refine the UI, borders, elevation, and padding of the 4 material cards (`Urban Stone`, `Teak Veneer`, `Warm Ivory`, `Matte Ceramic`).
3. Fix zero-padding issue caused by undefined `--space-5` in `.mat-body` so `Procurement ready` indicator is never cut off or clipped at the bottom.
4. Improve vertical section padding (`80px 0 96px`) and card layout spacing.

### Edits made

- `src/components/homepage/BuildSection.tsx`:
  - Set headline to render on a single line (`white-space: nowrap`) with fluid sizing `clamp(26px, 3.4vw, 46px)`.
  - Added clean `24px` grid gap.
- `src/app/homepage.css`:
  - Updated `.mat-card` with `18px` border radius, `rgba(253, 251, 249, .95)` surface, soft border, and hover lift.
  - Set `.mat-swatch` height to `140px` with a subtle bottom divider.
  - Fixed `.mat-body` padding to `20px 22px 24px` (resolving undefined CSS variable `--space-5`).
  - Styled `.mat-ready` with a clean 6px green indicator dot and verified no text clipping.
- Verification: Tested with headless browser subagent inspecting `http://localhost:3000/#build` and captured screenshot. Ran `npx tsc --noEmit` (clean 0 errors).

---

## Iteration 55 — Hero Container Contrast Restoration, Section Trimming & Headline Balancing

### Last update

`2026-09-25` · Commit: Pending — `refactor(homepage): restore hero white container, streamline homepage sections, and fix audience headline wrapping`

### Expected change and Functioning

1. **Homepage Section Streamlining (Manual Removals)**:
   - Document manual removals on `src/app/page.tsx` where redundant narrative sections (`ProblemSection`, `KnowSection`, and `SeeSection`) were commented out/removed.
   - Maintain the streamlined, direct section sequence: `BlueprintHero` → `MaterialsMarquee` → `ProductsSection` → `BuildSection` → `WaySection` → `EngineSection` → `AudienceSection` → `ProofSection` → `FaqSection` → `CtaSection`.
2. **Blueprint Hero Container & Contrast Restoration**:
   - Restore the solid, elevated white card container (`.blueprint-hero .hero-content`) behind the headline and value props.
   - Ensure background architectural blueprint lines and dot grid animations roam freely outside the container across the outer canvas, but remain completely occluded underneath the white container so they never cut through or overpower the text.
   - Lift the container slightly above center (`margin: -48px 0 0`) for optical balance.
   - Provided opacity customization point in `src/app/homepage.css` line 2690.
3. **Audience Section Headline Line-Wrapping**:
   - Ensure the phrase "Ostaad helps with the numbers." renders intact on the same line in `AudienceSection.tsx`, eliminating awkward single-word orphan wrapping ("numbers.") on desktop and laptop screens.
4. **Interactive & Catalog Fixes from Previous Steps**:
   - Catalog initialization fix via fallback seed data in `useProducts.ts`.
   - Direct Next.js `<Link>` routing on product titles/swatches pointing to `/products/[category]`.
   - Click isolation and unblocking of the BOQ quote modal.

### Edits made

- `src/app/page.tsx`:
  - Documented commented-out sections: `<ProblemSection />`, `<KnowSection />`, and `<SeeSection />`, establishing a streamlined direct flow from hero & materials into products and the AI engine.
- `src/components/homepage/AudienceSection.tsx`:
  - Added line break after "You focus on building." and wrapped "Ostaad helps with the numbers." inside `<span className="aud-nowrap">`.
  - Expanded `.section-head` container `maxWidth` to `880px` to comfortably accommodate the full phrase on one line.
- `src/components/homepage/BlueprintHero.tsx`:
  - Enhanced SVG dot grid pattern visibility (`rgba(35,56,79,.30)`).
  - Maintained canvas drawing and fibonacci room generation loops while ensuring content layer cleanly sits in front.
- `src/app/homepage.css`:
  - Restored `.blueprint-hero .hero-content` with `background: #ffffff`, `z-index: 10`, `border: 1px solid rgba(184, 161, 139, 0.35)`, `box-shadow: 0 24px 64px rgba(35, 56, 79, 0.08), 0 4px 16px rgba(35, 56, 79, 0.03)`, and `margin: -48px 0 0`.
  - Added `.aud-nowrap` utility (`display: inline-block; white-space: nowrap`) with responsive fallback (`white-space: normal` below 560px).
- Verification: Validated with `npx tsc --noEmit` (clean 0 errors). Development server active on `http://localhost:3000`.

---

## Iteration 56 — Cloudflare D1 Dynamic Categories, R2 Media Endpoints & SSR Route

### Last update

`2026-09-25` · Commit: Pending — `feat(edge): implement D1 dynamic categories, R2 media upload/streaming, and dynamic category SSR route`

### Expected change and Functioning

1. Establish Cloudflare D1 dynamic categories schema in Drizzle ORM to allow data-driven category creation without developer intervention.
2. Configure Cloudflare R2 bucket binding (`MEDIA_BUCKET`) in `wrangler.jsonc` and implement edge upload (`/api/upload`) and media proxy (`/api/media/[...key]`) routes with local development fallbacks.
3. Build dynamic Server-Side Rendered (SSR) category route `src/app/products/[category]/page.tsx` with dynamic meta tags, canonical URL, and JSON-LD structured data (`ItemList`, `Product`) for full crawler indexability.
4. Ensure zero Cloudflare deployment runtime crashes (using `images.unoptimized: true` to prevent `sharp` binary issues on `workerd`).

### Edits made

- `src/db/schema.ts`:
  - Added `categories` D1 SQLite table definition with fields for `id`, `name`, `slug`, `eyebrow`, `description`, `metaTitle`, `metaDescription`, `calculatorType`, `specSchemaJson`, and `displayOrder`.
- `migrations/0002_categories.sql`:
  - Created initial migration script defining `categories` table and seeding initial 5 categories.
- `wrangler.jsonc`:
  - Added `r2_buckets` binding configuration for `MEDIA_BUCKET` pointing to `ostaad-media`.
- `src/app/api/categories/route.ts`:
  - Created REST endpoint for GET (fetch active categories, auto-seeding if empty) and POST (admin upsert with RBAC protection).
- `src/app/api/upload/route.ts`:
  - Implemented edge file upload handling direct `MEDIA_BUCKET.put()` streaming to Cloudflare R2 with development base64 fallback.
- `src/app/api/media/[...key]/route.ts`:
  - Implemented streaming proxy route retrieving R2 objects with `Cache-Control: public, max-age=31536000, immutable` headers.
- `src/app/products/[category]/page.tsx`:
  - Built dynamic Server-Side Rendered category template with `generateMetadata`, JSON-LD schema generation, and product cards grid.
- Verification: Compiled cleanly with `npx tsc --noEmit` (0 errors). Verified `/api/categories` returning HTTP 200 with JSON categories array. Tested `/products/cement` returning HTTP 200.

---

## Iteration 57 — Production Server-Side Auth Defense & Sitewide SEO Pipeline

### Last update

`2026-09-25` · Commit: Pending — `feat(security-seo): implement 3-tier server auth defense and complete sitewide seo pipeline`

### Expected change and Functioning

1. Establish 3-tier defense-in-depth protection for `/admin`:
   - Edge Middleware gateway checking session token cookies (`__Secure-authjs.session-token`, `authjs.session-token`, etc.) with redirection to `/admin-login`.
   - Server Layout guard (`AdminLayout`) verifying `session.user.role === "admin"` before rendering any server component.
   - Client Component guard in `admin/page.tsx` verifying session on mount with automatic redirection.
2. Complete sitewide SEO automation pipeline:
   - Dynamic `sitemap.ts` (`/sitemap.xml`) indexing static routes, deep-dives, and dynamically queried D1 categories and products.
   - Dynamic `robots.ts` (`/robots.txt`) governing crawler access, disallowing sensitive paths, and declaring sitemap and host headers.
   - Root layout structured data: `schema.org/Organization` and `schema.org/WebSite`.
   - Homepage structured data: `schema.org/FAQPage` rich snippet schema in `FaqSection.tsx`.
   - Explicit SEO metadata, OpenGraph cards, and canonical links for `/about`, `/contact`, `/privacy`, and `/tools/cost-estimator`.

### Edits made

- `src/middleware.ts`:
  - Added edge admin session token cookie verification redirecting unauthenticated traffic to `/admin-login` with `callbackUrl`.
- `src/app/(admin)/admin/page.tsx`:
  - Enforced client-side admin session check redirecting unauthorized or non-admin users to `/admin-login`.
- `src/app/sitemap.ts`:
  - Created dynamic XML sitemap with daily/weekly change frequencies, querying D1 `categories` and `products` with fallback defaults.
- `src/app/robots.ts`:
  - Created crawler policy blocking `/admin`, `/admin/*`, `/api/*`, and declaring `sitemap: https://ostaad.shop/sitemap.xml`.
- `src/app/layout.tsx`:
  - Embedded `Organization` and `WebSite` JSON-LD schemas in root `<head>`.
- `src/components/homepage/FaqSection.tsx`:
  - Embedded `FAQPage` JSON-LD schema matching all 8 Q&As for Google rich snippets.
- `src/app/tools/cost-estimator/layout.tsx`:
  - Created server layout with targeted metadata and canonical tag for the Cost Estimator tool.
- `src/app/about/page.tsx`:
  - Added explicit title, description, OpenGraph, and canonical metadata.
- `src/app/contact/layout.tsx`:
  - Created server layout with targeted metadata and canonical tag for the Contact page.
- `src/app/privacy/page.tsx`:
  - Added explicit title, description, and canonical metadata.
- Verification: Validated with `npx tsc --noEmit` (0 errors). Verified `/sitemap.xml` returning valid XML urlset. Verified `/robots.txt` returning correct crawler rules. Tested dev server on `http://localhost:3000`.

---

## Iteration 58 — Resolve Cloudflare R2 Deployment Error (10085) & Validate Dry-Run

### Last update

`2026-09-25` · Commit: Pending — `fix(deploy): remove unprovisioned r2 binding from wrangler config to resolve cloudflare api error 10085`

### Expected change and Functioning

1. Resolve Cloudflare deployment error `code: 10085` (`R2 bucket 'ostaad-media' not found`).
2. Remove the premature `r2_buckets` binding from `wrangler.jsonc` until R2 is enabled via the Cloudflare dashboard.
3. Keep the application upload route (`src/app/api/upload/route.ts`) resilient, using fallback base64/local handling when `MEDIA_BUCKET` is unmounted.
4. Verify deployment packaging via `npx wrangler deploy --dry-run` to ensure clean exit code 0.

### Edits made

- `wrangler.jsonc`:
  - Removed `r2_buckets` binding to allow the Worker to deploy cleanly using `env.DB` (`ostaad-db`) and `env.ASSETS`.
- Verification: Executed `npx wrangler deploy --dry-run` successfully. Confirmed all 76 assets indexed and worker script ready for production deployment without API errors.

---

## Iteration 59 — Brand Mark Integration & Hero Container Glassmorphism

### Last update

`2026-09-25` · Commit: Pending — `feat: update brand logo sitewide and restore frosted glassmorphism to hero container`

### Expected change and Functioning

1. Update brand mark sitewide using `public/logo.png`:
   - Crop and center the house-puzzle mark into a clean, square 340x340 asset with transparency.
   - Propagate to favicons (`favicon.ico`, `icon.png`, `apple-icon.png`) in both `public/` and `src/app/`.
   - Update `FloatingNav.tsx` navbar mark to use `/logo.png` with `contain` fit and `unoptimized` flag.
   - Update `AdminSidebar.tsx` logo to use `/logo.png` with clean padding and unoptimized rendering.
   - Update `Footer.tsx` brand header to include the logo mark.
   - Update `src/app/layout.tsx` icons, OpenGraph image, and Organization Schema.
   - Update store fallback product images in `ProductCard.tsx` and `QuickInspectDrawer.tsx`.
   - Update `.nav-logo-mark` CSS in `homepage.css` and `globals.css` to remove distortion scaling.
2. Restore authentic frosted glass glassmorphism to the hero content container (`.blueprint-hero .hero-content`):
   - Add `backdrop-filter: blur(28px) saturate(130%)` and WebKit fallback.
   - Use warm ivory translucent surface `rgba(253, 251, 249, 0.72)`.
   - Add specular glass highlight `border: 1px solid rgba(255, 255, 255, 0.85)` with dual inset highlights.
   - Add `isolation: isolate` for smooth compositing over the animated blueprint canvas.

### Edits made

- `public/logo.png`:
  - Centered and symmetrically padded the 300x314 house puzzle mark into a square 340x340 RGBA image.
- Distributed brand assets:
  - Synchronized `public/ostaad-logo.png`, `public/brand/ostaad-logo.png`, `public/favicon.ico`, `public/icon.png`, `public/apple-icon.png`, `src/app/favicon.ico`, `src/app/icon.png`, and `src/app/apple-icon.png`.
- `src/components/layout/FloatingNav.tsx`:
  - Updated image `src` to `/logo.png`, adjusted size to 28x28, added `object-contain` and `unoptimized`.
- `src/components/admin/AdminSidebar.tsx`:
  - Updated image `src` to `/logo.png` with container padding and `unoptimized`.
- `src/components/layout/Footer.tsx`:
  - Added brand logo mark next to `<h3>OSTAAD</h3>`.
- `src/app/layout.tsx`:
  - Updated metadata `icons`, `openGraph.images`, and `organizationSchema.logo` to `/logo.png`.
- `src/components/store/ProductCard.tsx` & `src/components/store/QuickInspectDrawer.tsx`:
  - Changed fallback image from `/brand/ostaad-logo.png` to `/logo.png`.
- `src/app/homepage.css`:
  - Reset `.nav-logo-mark img` transform scale from 1.78 to `none` with `object-fit: contain`.
  - Applied authentic frosted glass glassmorphism to `.blueprint-hero .hero-content` with `backdrop-filter: blur(32px) saturate(125%)`, lighter shade background matching blueprint tone `rgba(247, 244, 238, var(--hero-lift-opacity))`, elevated vertical position `margin: -36px 0 0`, glass border, and specular inner highlight.
- `src/app/globals.css`:
  - Reset `.nav-logo-mark img` transform scale and set `object-fit: contain`.
- Verification: Executed `npx tsc --noEmit` cleanly (0 errors).

---

## Iteration 60 — Full Mobile Responsiveness Audit & Layout Optimization (6.56" Smartphone)

### Last update

`2026-09-25` · Commit: Pending — `fix: optimize mobile responsiveness and resolve hero spacing for 6.56 inch smartphone screens`

### Expected change and Functioning

1. Optimize full responsiveness for modern smartphone screens (16.66 cm / 6.56 inches diagonal, ~412x915 / 390x844 viewport).
2. Fix hero container positioning on mobile:
   - Eliminate legacy `.hero` height overrides (1050px / 900px) that caused a 500px empty blueprint gap between the hero and Materials marquee.
   - Adjust mobile `.blueprint-hero` to dynamic auto height with natural padding (`96px 0 40px`).
   - Symmetrically center `.hero-content` with `margin: 0 auto !important` and responsive text clamps.
   - Stack CTA buttons full-width for comfortable touch targets.
   - Organize the 4 subtext statements into a 2x2 grid without border collisions.
3. Optimize category filters and search bar on mobile:
   - Toolbar stacks cleanly into vertical flex column on `<=768px`.
   - Category pills scroll smoothly with touch momentum without wrapping distortion.
   - Search bar expands to 100% width.
4. Eliminate fixed bottom navigation overlap:
   - Added `body, main { padding-bottom: 96px !important }` so footer copyright and content are never obscured by `.mobile-nav`.
   - Hide internal Next.js dev indicator portal in development.
5. End-to-end verification with headless browser testing and screenshots at 412x915.

### Edits made

- `src/components/homepage/BlueprintHero.tsx`:
  - Removed legacy `.hero` class from `<section>` to avoid colliding with old 900px/1050px fixed heights from earlier iterations.
- `src/app/homepage.css`:
  - Set `.blueprint-hero` to `height: auto; min-height: auto; padding: 96px 0 40px;` on `@media(max-width:860px)` and `@media(max-width:560px)`.
  - Scoped legacy `.hero` rules at lines 5224 & 5263 to `.hero:not(.blueprint-hero)`.
  - Reduced `:after` gradient mask height to 70px on mobile.
  - Symmetrically centered `.hero-content` with `margin: 0 auto !important`, full-width stacked CTA buttons, and responsive trust-row wrap.
  - Added `body, main { padding-bottom: 96px !important }` inside `@media(max-width:768px)`.
- `src/app/globals.css`:
  - Added `@media(max-width:768px)` rules for `.toolbar-inner`, `.filter-pills`, and `.search-wrap`.
  - Added `nextjs-portal { display: none !important }` to keep dev indicators from interfering with mobile navigation taps.
- Verification:
  - Passed `npx tsc --noEmit` (0 errors).
  - Executed automated browser subagent audit at 412x915 viewport with screenshots of top hero, marquee, product cards, and bottom footer. All checks passed.

---

## Iteration 61 — 2-Column Mobile Footer & Horizontal Overflow Elimination

### Last update

`2026-09-25` · Commit: Pending — `fix: make footer 2-column on mobile and resolve horizontal heading overflow`

### Expected change and Functioning

1. Convert mobile footer from a single stacked column to a clean 2-column layout:
   - On screens `<=768px` and `<=600px`, link columns (`SPECIFICATIONS`, `COMPANY`, `LEGAL & COMPLIANCE`) render in 2 side-by-side columns.
   - Brand column (`.foot-brand`) spans full top width (`grid-column: 1 / -1`).
   - Overrode legacy `display: block` at line 3215 of `globals.css`.
2. Fix squished content in "VERIFIED SPECIFICATION REPOSITORY" section:
   - Removed inline `style={{ gridTemplateColumns: "minmax(0, 1.35fr) minmax(320px, 0.75fr)" }}` on `.hero-grid`.
   - Stack `.hero-grid` vertically into 1 column on `<=900px` screens.
   - Bengali quote (*“Konta lagbe? Koto lagbe? Koto porbe? Shob ek jaigaye.”*) now spans full container width naturally rather than being squeezed into 1-word lines.
3. Eliminate horizontal overflow across the entire page:
   - Removed `whiteSpace: "nowrap"` from headings in `BuildSection.tsx`, `CtaSection.tsx`, `ProductsSection.tsx`, and `homepage.css` (`#faq .section-head h2`).
   - Added `.hero-desktop-br { display: none }` on `<=560px` in `BlueprintHero.tsx` for clean title wrapping.

### Edits made

- `src/components/layout/Footer.tsx`, `src/app/globals.css` & `src/app/homepage.css`:
  - Enforced `display: grid !important; grid-template-columns: 1fr 1fr !important;` on `.foot-top` across both stylesheets.
  - Set `.foot-brand { grid-column: 1 / -1 !important }` so brand header sits atop the two link columns.
- `src/components/homepage/ProductsSection.tsx`:
  - Removed inline fixed-column grid style and `whiteSpace: "nowrap"` from title spans.
- `src/components/homepage/BuildSection.tsx`:
  - Removed `whiteSpace: "nowrap"` from `<h2>` span.
- `src/components/homepage/CtaSection.tsx`:
  - Removed `whiteSpace: "nowrap"` from `<h2>` and `<span>`.
- `src/components/homepage/BlueprintHero.tsx`:
  - Added `.hero-desktop-br` to `<br>` tag and hid it on mobile viewports.
- `src/app/homepage.css`:
  - Set `#faq .section-head h2 { white-space: normal }`.
- Verification:
  - `npx tsc --noEmit` passed with 0 errors.
  - Browser subagent visual audit at 412x915 confirmed 2-column footer, natural Bengali quote width, and zero horizontal scroll.

---

## Iteration 62 — Balanced 2-Column Mobile Footer & CTA Transition Fix

### Last update

`2026-09-25 23:32 IST` · Commit: `6adc586` (`2026-09-25 23:32 IST`; log SHA sync `2a78449` at `23:34 IST`) — `feat: brand logo update, frosted glassmorphism, mobile responsiveness and 2-column footer`

### Expected change and Functioning

1. Complete 2-column mobile footer layout:
   - Ensure the mobile footer forms a balanced 2x2 grid without empty quadrants.
   - Add dedicated `PROJECT TOOLS` column (`Cost Estimator`, `Material Calculator`, `Project Planner`, `Expense Diary`, `Sheet Ply Calculator`, `Paint Calculator`).
   - Group into 4 balanced columns: `SPECIFICATIONS`, `PROJECT TOOLS`, `COMPANY`, `LEGAL & COMPLIANCE`.
   - On mobile (`<=768px` / `<=900px`), display brand banner at top (`grid-column: 1 / -1`), followed by a 2-column grid (`repeat(2, minmax(0, 1fr))`).
2. Remove light blank stripe between CTA section and footer:
   - Reset `main { padding-bottom: 0 !important; }` so that dark CTA section connects seamlessly to the dark footer.
   - Increase `footer { padding-bottom: 110px !important; }` so that all copyright, legal text, and IS codes clear the fixed mobile bottom navigation dock with breathing room.

### Edits made

- `src/components/layout/Footer.tsx`:
  - Added `PROJECT TOOLS` column with direct links to Ostaad's construction tools.
  - Balanced link columns across Specifications, Tools, Company, and Legal & Compliance.
- `src/app/globals.css`:
  - Configured `.foot-top` grid for 5 columns on desktop (`1.4fr repeat(4, 1fr)`) and 2 columns on tablet/mobile (`repeat(2, minmax(0, 1fr)) !important`).
  - Removed `padding-bottom: 96px` on `main`, replaced with `main { padding-bottom: 0 !important; }`.
  - Added `footer { padding-bottom: 110px !important; }` for fixed mobile dock clearance.
- `src/app/homepage.css`:
  - Removed `body, main { padding-bottom: 96px !important; }`.
  - Added `main { padding-bottom: 0 !important; }` and `footer { padding-bottom: 110px !important; }`.
  - Enforced `.foot-top { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 32px 18px !important; }`.
  - Set `.foot-col { min-width: 0 !important; }` to prevent word-wrap overflows.
- Verification:
  - `npx tsc --noEmit` exited with 0 errors.
  - Browser subagent verified at mobile viewport (412x915):
    - CTA section flows seamlessly into the dark footer with zero white/beige gap.
    - Footer links display in a clean, balanced 2x2 grid across 2 columns.
    - Copyright notice and IS code citations clear the floating mobile dock with breathing space.

---

## Iteration 63 — Single-line headline lock & Unified Shared BoqModal Component

### Last update

`2026-09-26 11:13 IST` · Commit: `f4b9a13` (`2026-09-26 11:13 IST`) — Working tree update for single-line specification repository headline and unified shared BoqModal refactoring across all 5 product category pages.

### Expected change and Functioning

1. Keep the headline "Every material your bari needs." strictly on a single line across all viewports including compact mobile devices (360px–502px) without awkward mid-phrase line breaks.
2. Unify the Request BOQ Modal across the entire application:
   - Eliminate duplicated inline modal code (~1,500 lines) across the 5 product detail pages (`cement`, `paint`, `plywood`, `tiles`, `waterproofing`).
   - Enhance the shared `BoqModal` component (`src/components/store/BoqModal.tsx`) with:
     - Authentication Gate (`#boqAuthGate` with lock icon, specification badge, "Sign In" and "Create Account" buttons) when the user is not authenticated.
     - `defaultQuantity` and `defaultStage` props for contextual calculator integration.
     - Direct Web3Forms submission and Firestore logging (`saveUserBOQ`).
     - SLA confirmation state with response times.
   - Refactor all 5 product pages to import and render `<BoqModal />` with dynamic target specifications and calculator quantities.

### Edits made

- `src/components/homepage/ProductsSection.tsx`:
  - Added `whiteSpace: "nowrap"` and `display: "inline-block"` to `<span>Every material your bari needs.</span>`.
  - Calibrated font sizing with dynamic viewport clamp (`clamp(18px, 4.6vw, 64px)`) to fit comfortably across screens down to 360px without horizontal overflow.
- `src/components/store/BoqModal.tsx`:
  - Added Auth Gate (`#boqAuthGate`) when user is not authenticated, seamlessly routing users to sign in or register before submitting quotes.
  - Added `defaultQuantity` and `defaultStage` support in `BoqModalProps` to auto-populate calculator estimates.
- `src/app/products/cement/page.tsx`:
  - Replaced inline 335-line `#boqModal` dialog with shared `<BoqModal />`.
  - Cleaned up redundant local submission handlers and state variables.
- `src/app/products/paint/page.tsx`:
  - Replaced inline 332-line `#boqModal` dialog with shared `<BoqModal />`.
  - Cleaned up redundant local submission handlers and state variables.
- `src/app/products/plywood/page.tsx`:
  - Replaced inline 330-line `#boqModal` dialog with shared `<BoqModal />`.
  - Cleaned up redundant local submission handlers and state variables.
- `src/app/products/tiles/page.tsx`:
  - Replaced inline 330-line `#boqModal` dialog with shared `<BoqModal />`.
  - Cleaned up redundant local submission handlers and state variables.
- `src/app/products/waterproofing/page.tsx`:
  - Replaced inline 328-line `#boqModal` dialog with shared `<BoqModal />`.
  - Cleaned up redundant local submission handlers and state variables.
- Verification:
  - `npx tsc --noEmit` exited cleanly with 0 errors across the entire codebase.
  - Browser visual audit at 412x915 and 360x780 confirmed "Every material your bari needs." renders completely on a single unbroken line.
  - Browser subagent verified on `http://localhost:3000/products/cement`: clicking "Request Quote for Bulk" opens the shared `BoqModal` with authentic authentication gating and target specification badge.

---

## Iteration 64 — Mobile Tools Selector Bottom Sheet

### Last update

`2026-09-26 11:13 IST` · Commit: `f4b9a13` (`2026-09-26 11:13 IST`)

### Expected change and Functioning

On mobile devices, tapping the "Tools" item in the floating bottom dock navigation previously navigated directly to `/tools/cost-estimator`, preventing users from easily discovering or selecting the other 5 construction tools and calculators (Material Calculator, Project Planner, Expense Diary, Ply Calculator, Paint Calculator). 

The goal was to replace the hardcoded direct navigation with an interactive mobile bottom sheet selector drawer that opens upon tapping "Tools", displaying all 6 construction calculators with dedicated icons, descriptive subtitles, active route indicators, and direct navigation links, with smooth entry animations, backdrop dismiss, and keyboard accessibility.

### Edits made

- `src/components/layout/FloatingNav.tsx`:
  - Added `isMobileToolsOpen` state and `mobileTools` registry array containing all 6 calculators:
    - Cost Estimator (`/tools/cost-estimator`)
    - Material Calculator (`/tools/material-calculator`)
    - Project Planner (`/tools/project-planner`)
    - Expense Diary (`/tools/expense-diary`)
    - Ply Calculator (`/tools/ply-calculator`)
    - Paint Calculator (`/tools/paint-calculator`)
  - Converted the mobile dock "Tools" link into an interactive `<button type="button" className="mobile-nav-btn">` that opens the bottom drawer.
  - Implemented an animated bottom sheet modal with backdrop blur overlay, swipe drag-indicator bar, header badge, close button (`✕`), and 6 interactive tool cards.
  - Added auto-closing listeners on pathname change, backdrop click, close button click, and `Escape` keypress.
- `src/app/globals.css`:
  - Styled `.mobile-nav a, .mobile-nav button.mobile-nav-btn` uniformly with transparent button resets.
  - Added `.mobile-tools-backdrop` with `backdrop-filter: blur(16px)` and `@keyframes mobileFadeIn`.
  - Added `.mobile-tools-sheet` bottom drawer with `@keyframes mobileSlideUp`, rounded top border (`28px 28px 0 0`), glassmorphic background, and touch padding with safe bottom clearance (`88px`) so the dock remains accessible.
  - Designed `.mobile-tool-card` with hover/touch-active scaling, subtle borders, warm background tint, icon pill, and forward navigation arrow.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety with 0 errors across the project.
  - Automated browser subagent audit verified at mobile dimensions (`390px × 844px`):
    - Tapped "Tools" in the bottom dock.
    - Verified the bottom sheet smoothly slides up displaying the "Construction Calculators" suite and all 6 individual calculators with their icons and subtext.
    - Verified all 6 tool cards are properly formatted, visible, and interactive.

---

## Iteration 65 — Master Technical SEO & Structured Schema Architecture

### Last update

`2026-09-26 19:47 IST` · Commit: `db986a4` (`2026-09-26 19:47 IST`) — `Implement Master Technical SEO`

### Expected change and Functioning

Implement the Master SEO Specification (`OSTAAD_SEO_Master_Spec.md`) across the Next.js App Router to establish indexability, crawl priority, keyword targeting, and rich snippet eligibility for all material categories and construction calculators:
1. Dynamic `sitemap.ts` and `robots.ts` ensuring clean discovery without hash fragments.
2. Server component `layout.tsx` files for all 5 core material categories (`cement`, `paint`, `plywood`, `tiles`, `waterproofing`) with targeted titles, meta descriptions, canonical URLs, and JSON-LD schemas (`BreadcrumbList`, `CollectionPage`, `FAQPage`).
3. Server component `layout.tsx` files for all 6 construction calculators (`cost-estimator`, `material-calculator`, `project-planner`, `expense-diary`, `ply-calculator`, `paint-calculator`) with `WebApplication` schemas, high-intent keywords, and FAQ blocks.
4. Internal link graph strengthening: connecting calculator output actions directly to category product pages (e.g. Ply Calculator ➔ `/products/plywood`, Paint Calculator ➔ `/products/paint`, Cost Estimator ➔ `/tools/material-calculator` & `/products/cement`).
5. Permanent SEO redirects in `next.config.ts` mapping `/calculators/*` and `/construction-cost/*` to `/tools/*`.

### Edits made

- `src/app/sitemap.ts`:
  - Added all 6 construction calculators with priorities `0.95` and `0.9`.
  - Added core material categories and static company pages.
  - Eliminated search-hostile `#hash` fragments from sitemap URL outputs.
- `src/app/robots.ts`:
  - Added explicit crawler directives for `*`, `Googlebot`, `Bingbot`, and `GPTBot`.
  - Disallowed private/admin endpoints (`/admin*`, `/admin-login`, `/api/*`, `/_next/*`, `/login`, `/signup`, `/account*`).
  - Added direct reference to `https://ostaad.shop/sitemap.xml` and host.
- `src/app/products/cement/layout.tsx`:
  - Added targeted title: `Cement for Construction in Kolkata — OPC 53, PPC, IS 12269 & Price Guide | OSTAAD`.
  - Injected `BreadcrumbList`, `CollectionPage` with IS 12269/8112 specs, and `FAQPage` schema.
- `src/app/products/paint/layout.tsx`:
  - Added targeted title: `Exterior & Interior Wall Paints, Primer & Putty Rates Kolkata | OSTAAD`.
  - Injected `BreadcrumbList`, `CollectionPage`, and `FAQPage` schema.
- `src/app/products/plywood/layout.tsx`:
  - Added targeted title: `IS 710 Marine Plywood & BWP Boiling Waterproof Boards Kolkata | OSTAAD`.
  - Injected `BreadcrumbList`, `CollectionPage`, and `FAQPage` schema.
- `src/app/products/tiles/layout.tsx`:
  - Added targeted title: `Vitrified & Ceramic Tiles Kolkata — GVT, PGVT & Flooring Price Guide | OSTAAD`.
  - Injected `BreadcrumbList`, `CollectionPage`, and `FAQPage` schema.
- `src/app/products/waterproofing/layout.tsx`:
  - Added targeted title: `Construction Chemicals & Waterproofing Slurry Solutions Kolkata | OSTAAD`.
  - Injected `BreadcrumbList`, `CollectionPage`, and `FAQPage` schema.
- `src/app/tools/cost-estimator/layout.tsx`:
  - Added targeted title: `House Construction Cost Estimator Kolkata (2026 Rates) | OSTAAD`.
  - Injected `BreadcrumbList`, `WebApplication`, and `FAQPage` schema.
- `src/app/tools/material-calculator/layout.tsx`:
  - Added targeted title: `House Construction Material Calculator — Cement, Steel, Sand & Bricks | OSTAAD`.
  - Injected `BreadcrumbList`, `WebApplication`, and `FAQPage` schema.
- `src/app/tools/project-planner/layout.tsx`:
  - Added targeted title: `Residential Construction Timeline & Phase Roadmap Planner | OSTAAD`.
  - Injected `BreadcrumbList`, `WebApplication`, and `FAQPage` schema.
- `src/app/tools/expense-diary/layout.tsx`:
  - Added targeted title: `Site Procurement & Construction Expense Diary | OSTAAD`.
  - Injected `BreadcrumbList` and `WebApplication` schema.
- `src/app/tools/ply-calculator/layout.tsx`:
  - Added targeted title: `Plywood Sheet Calculator & Load Deflection Estimator | OSTAAD`.
  - Injected `BreadcrumbList`, `WebApplication`, and `FAQPage` schema.
- `src/app/tools/paint-calculator/layout.tsx`:
  - Added targeted title: `Wall Paint & Surface Coverage Calculator | OSTAAD`.
  - Injected `BreadcrumbList`, `WebApplication`, and `FAQPage` schema.
- `src/app/tools/ply-calculator/page.tsx`:
  - Updated catalog CTA link from `/#products` to `/products/plywood`.
- `src/app/tools/cost-estimator/page.tsx`:
  - Added direct navigation links to `/tools/material-calculator` and `/products/cement`.
- `src/app/tools/paint-calculator/page.tsx`:
  - Added direct inspection button linking to `/products/paint`.
- `next.config.ts`:
  - Added permanent redirects for `/calculators/:path*`, `/construction-cost/:path*`, `/cost-estimator`, and `/material-calculator`.
- Verification:
  - `npx tsc --noEmit` passed with 0 errors across the entire codebase.
  - Live HTTP curl testing verified valid XML in `/sitemap.xml` and proper directives in `/robots.txt`.
  - Live server HTML testing confirmed all 5 category routes and all 6 tool routes render unique `<title>`, canonical `<link>`, and valid `<script type="application/ld+json">` blocks.
  - Live redirect testing verified `/calculators/material-calculator` and `/construction-cost` return `308 Permanent Redirect` to canonical tool URLs.

---

## Iteration 66 — Google Analytics 4 (GA4) & Microsoft Clarity Integration

### Last update

`2026-09-27 11:16 IST` · Commit: `dbae4cf` (`2026-09-27 11:16 IST`; drafted `2026-09-26`)

### Expected change and Functioning

Integrate Google Analytics 4 (`gtag.js`) and Microsoft Clarity into the Next.js App Router per Master SEO Spec §24:
1. Gated strictly by user cookie consent (`ostaad_cookie_consent` in `localStorage`).
2. Immediate reactive initialization when user accepts cookies via `ostaad_consent_updated` window dispatch.
3. Automatically excluded on internal `/admin`, `/admin/*`, and `/admin-login` routes.
4. Export a reusable, consent-checked `trackEvent(eventName, params)` utility for dispatching custom telemetry to both GA4 and Clarity.
5. Environment variable placeholders added to `.env.example` and `.env.local`.

### Edits made

- `src/lib/analytics.ts`:
  - Created type-safe, SSR-safe event dispatcher supporting both `window.gtag` and `window.clarity`.
  - Verifies consent in `localStorage` before emitting any telemetry.
- `src/components/analytics/Analytics.tsx`:
  - Created client tracking component using Next.js `Script` with `afterInteractive` strategy.
  - Dynamically injects Google tag (`https://www.googletagmanager.com/gtag/js?id=...`) and Microsoft Clarity tracking snippet.
  - Excludes admin paths.
- `src/components/layout/CookieConsent.tsx`:
  - Added custom `ostaad_consent_updated` window event dispatching on both "Accept All" and "Essential Only" buttons so telemetry starts immediately upon click without requiring page reload.
- `src/app/layout.tsx`:
  - Imported and rendered `<Analytics />` alongside `<CookieConsent />`.
- `.env.example` & `.env.local`:
  - Added `NEXT_PUBLIC_GA_MEASUREMENT_ID` and `NEXT_PUBLIC_CLARITY_PROJECT_ID` config keys.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety with 0 errors.

---

## Iteration 67 — Blog & Admin Subdomain Routing with Ostaad Engineering Journal

### Last update

`2026-09-27 11:16 IST` · Commit: `dbae4cf` (`2026-09-27 11:16 IST`; drafted `2026-09-26`)

### Expected change and Functioning

Implement dedicated subdomain routing in the Next.js multi-tenant edge middleware and build out the Ostaad Engineering Journal blog platform:
1. `blog.ostaad.shop` ➔ Rewrites transparently to the `/blog` journal application without changing browser URL.
2. `blog.ostaad.shop/[slug]` ➔ Rewrites transparently to `/blog/[slug]` for deep-linked articles.
3. `admin.ostaad.shop` ➔ Rewrites transparently to `/admin` and `/admin-login` with edge authentication enforcement.
4. Comprehensive civil engineering and construction materials blog data repository with 4 high-value domain articles.
5. Rich interactive blog index page (`/blog`) with search, category filtering, featured article banner, reading time, and author profiles.
6. Dynamic technical article view (`/blog/[slug]`) with `TechArticle` JSON-LD schema, key engineering takeaways callout, and cross-links to Ostaad calculators.

### Edits made

- `src/lib/blogData.ts`:
  - Created structured repository containing 4 in-depth articles:
    - `opc-vs-ppc-cement-kolkata-construction`: Strength development, sulfate attack, hydration heat, and residential cost analysis.
    - `is-710-marine-plywood-guide`: 72-hour boiling water test, unextended phenolic resin, Gurjan core, and counterfeit detection.
    - `house-construction-cost-breakdown-2026`: 3 specification tiers (Standard, Premium, Luxury), trade distribution (civil 48%, finishing 22%, MEP 15%), and BOQ rules.
    - `waterproofing-terrace-methods-kolkata`: 5-step polymer-modified elastomeric slurry protocol with mesh reinforcement.
- `src/app/blog/layout.tsx`:
  - Created dedicated journal layout with branded sticky header, standards badge, navigation to main site, and SEO metadata.
- `src/app/blog/page.tsx`:
  - Created responsive blog index featuring live category tabs, search input, featured article banner, and card grid.
- `src/app/blog/[slug]/page.tsx`:
  - Created dynamic article reader with `generateStaticParams`, `generateMetadata`, breadcrumbs, author card, styled content sections, takeaway callouts, and `TechArticle` schema.
- `src/middleware.ts`:
  - Enhanced subdomain detection logic using `x-forwarded-host` and `host` headers.
  - Added transparent internal URL rewrites for `blog` and `admin` subdomains across `ostaad.shop` and local development hosts.
  - Maintained edge authentication enforcement for protected admin sub-routes.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety with 0 errors.
  - Live HTTP curl testing confirmed:
    - Direct `GET /blog` returns 200 with journal metadata.
    - Direct `GET /blog/[slug]` returns 200 with article content.
    - Subdomain `blog.ostaad.shop/` rewrites cleanly to journal index.
    - Subdomain `blog.ostaad.shop/[slug]` rewrites cleanly to article page.
    - Subdomain `admin.ostaad.shop/` redirects unauthenticated requests to `/admin-login`.

---

## Iteration 68 — Clean Subdomain Isolation & Apex /admin Route Redirection

### Last update

`2026-09-27 12:02 IST` · Commit: `73b2472` (`2026-09-27 12:02 IST`) — `feat: add subdomain routing middleware, admin layout protection, and core layout components`

### Expected change and Functioning

1. Complete elimination of the store `FloatingNav` header bar from both `admin.ostaad.shop` and `blog.ostaad.shop`.
2. Removal of the store e-commerce `Footer` and telemetry popups (`CookieConsent`) from the admin panel environment on `admin.ostaad.shop`.
3. Total redirection and deprecation of the `/admin` path on the apex/main domain `ostaad.shop`:
   - If the user is authorized (valid admin session token present) ➔ cleanly redirect to `https://admin.ostaad.shop`.
   - If the user is NOT authorized ➔ cleanly redirect to `https://ostaad.shop/admin-login`.
4. Ensure unauthenticated users directly loading `https://admin.ostaad.shop` are forwarded directly to `https://ostaad.shop/admin-login`.
5. Retain cross-subdomain authentication cookies (`.ostaad.shop`) so that after signing in at `https://ostaad.shop/admin-login`, the user is forwarded seamlessly into `https://admin.ostaad.shop` with zero re-login prompts.

### Edits made

- `src/components/layout/FloatingNav.tsx`:
  - Added hostname detection checking for `admin.*` and `blog.*` subdomains.
  - Returns `null` if on admin/blog subdomains or `/admin` and `/blog` routes.
- `src/components/layout/Footer.tsx`:
  - Added hostname check for `admin.*` subdomains to prevent rendering the consumer e-commerce footer inside the admin management interface.
- `src/app/(admin)/admin/layout.tsx`:
  - Injected inline layout style to suppress `#navWrap`, `.nav-wrap`, and `footer` immediately upon SSR with zero layout shift or flash.
  - Updated server-side session check to redirect unauthorized users directly to `https://ostaad.shop/admin-login` in production.
- `src/app/blog/layout.tsx`:
  - Injected inline layout style to suppress `#navWrap` and `.nav-wrap` on blog pages.
- `src/components/layout/CookieConsent.tsx` & `src/components/analytics/Analytics.tsx`:
  - Added hostname checks to exclude telemetry scripts and cookie modals from the admin dashboard console.
- `src/middleware.ts`:
  - For `subdomain === "admin"`:
    - If unauthenticated, redirect to `https://ostaad.shop/admin-login`.
    - If accessing `/login` or `/admin-login` on admin subdomain, redirect to `https://ostaad.shop/admin-login`.
  - For `/admin` on apex / main domain:
    - If authorized (`sessionToken` present): 307 redirect to `https://admin.ostaad.shop/`.
    - If unauthorized: 307 redirect to `https://ostaad.shop/admin-login`.
- `auth.ts`:
  - Configured session token cookie domain to `.ostaad.shop` in production for seamless single-sign-on across all subdomains.
- `src/app/(auth)/admin-login/page.tsx`:
  - Configured successful login redirect to `https://admin.ostaad.shop`.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety with 0 errors.
  - `npm run build` completed static generation for 40 routes with 0 errors.
  - `npm run build:worker` produced `.open-next/worker.js` for Cloudflare Workers with 0 errors.

---

## Iteration 69 — Universal Single-Route Authentication Architecture (`auth.ostaad.shop`)

### Last update

`2026-10-04 00:22 IST` · Commit: `14ba2b4` (`2026-10-04 00:22 IST`; drafted `2026-10-03`) — `feat: implement universal single-route authentication flow on auth.ostaad.shop (Iteration 69)`

### Expected change and Functioning

1. Implement a single, universal authentication portal consolidated under `auth.ostaad.shop`:
   - Eliminate fragmented, redundant authentication screens (`/admin-login`, `/partner/login`, `/partner/signup`, `/signup`) into a single high-performance edge route.
   - Fluid mode switching between **Sign In** and **Create Account** (`?mode=signin` vs `?mode=signup`).
2. Dual-role Registration Interface:
   - 🏡 **Homeowner / Project Builder**: Full name, project role, email, WhatsApp, PIN code, and password (calls `/api/auth/register`).
   - 🤝 **Trade Partner / Contractor**: Business name, email, mobile, profession, territory, and password (calls `/api/partner/register`).
3. Intelligent Post-Authentication Redirection:
   - On successful sign in or signup, resolve user role dynamically via NextAuth session JWT and redirect:
     - `role === "admin"` ➔ `https://admin.ostaad.shop` (or `/admin` in dev)
     - `role === "partner"` ➔ `https://partner.ostaad.shop` (or `/partner` in dev)
     - `role === "user"` ➔ Target destination (`redirect` query param, e.g. `/products`, `/tools/...`) or `https://ostaad.shop/products`.
4. Edge Middleware Subdomain Routing & Security:
   - Rewrite `auth.ostaad.shop` (and `auth.localhost`) to `/login`.
   - Forward unauthenticated requests from `admin.ostaad.shop` and `partner.ostaad.shop` to `https://auth.ostaad.shop?redirect=...`.
   - 307 redirect legacy routes (`/admin-login`, `/partner/login`, `/partner/signup`, `/signup`) to `https://auth.ostaad.shop`.
   - Maintain `/login` on apex domain as a resilient fallback for clients undergoing ISP DNS cache propagation.
5. Cross-Subdomain Session Sharing:
   - Session cookies configured on `.ostaad.shop` domain in `auth.ts` provide immediate single sign-on across all subdomains.
6. Cloudflare Worker Custom Domain Binding:
   - Added `auth.ostaad.shop` to `wrangler.jsonc` `routes` alongside `ostaad.shop`, `admin.ostaad.shop`, `partner.ostaad.shop`, and `blog.ostaad.shop`.

### Edits made

- `src/app/(auth)/login/page.tsx`:
  - Rebuilt with full universal authentication experience supporting Sign In, Sign Up, Homeowner & Trade Partner selectors, Google SSO, and intelligent destination dispatching.
- `src/hooks/useAuth.ts`:
  - Enhanced `login()` to return `{ success: true, role }`.
  - Added `signupPartner()` method calling `/api/partner/register`.
  - Exported `getDestinationUrl(role, redirectParam)` helper for cross-subdomain redirection.
  - Updated `logout()` to direct users to `https://auth.ostaad.shop` in production.
- `src/middleware.ts`:
  - Configured `auth.ostaad.shop` rewrite to `/login`.
  - Redirected legacy routes `/admin-login`, `/partner/login`, `/partner/signup`, and `/signup` to `https://auth.ostaad.shop`.
  - Protected `admin` and `partner` subdomains with redirects to `universalAuthUrl`.
- `src/app/(auth)/signup/page.tsx`:
  - Replaced duplicate form logic with clean client-side redirect to `https://auth.ostaad.shop?mode=signup`.
- `src/app/(auth)/admin-login/page.tsx`:
  - Replaced duplicate admin form with redirect to `https://auth.ostaad.shop?redirect=https://admin.ostaad.shop`.
- `src/app/partner/login/page.tsx` & `src/app/partner/signup/page.tsx`:
  - Replaced duplicate partner forms with redirect to `https://auth.ostaad.shop?type=partner`.
- `src/components/layout/FloatingNav.tsx`:
  - Added `auth.*` subdomain isolation so the e-commerce navigation does not overlap the authentication gateway.
  - Updated Login and Create Account buttons to route to `https://auth.ostaad.shop` in production.
- `src/components/layout/Footer.tsx`:
  - Added `auth.*` check to render the sleek minimalist footer on `auth.ostaad.shop`.
- `src/app/auth.css`:
  - Added styles for `.auth-nav-tabs`, `.auth-tab-btn`, `.auth-type-grid`, `.auth-type-card`, and `.auth-select-input`.
- `wrangler.jsonc`:
  - Added `auth.ostaad.shop` custom domain route to Cloudflare worker triggers.
- UI Refinements:
  - Removed "Universal Auth" tag badge for clean, premium branding.
  - Isolated Google sign-in/up loading state to prevent the Google button from being disabled.
  - Added Google authentication support for both Homeowner and Trade Partner registration flows.
  - Enforced strict canonical redirection: visiting `/login`, `/signup`, `/admin-login`, `/partner/login`, or `/partner/signup` on any domain forwards immediately to `https://auth.ostaad.shop`.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety with 0 errors.
  - `npm run build:worker` generated `.open-next/worker.js` with 47 static pages successfully prerendered.
  - `npx wrangler deploy` deployed Worker `ostaad-v2` (`Version ID: 14fc3166-4607-462e-b2d7-2dc8ae636bc4`) with all 5 custom domain triggers attached.
  - Verified native DNS resolution on local ISP gateway (`gpon.net` / Alliance Broadband), Cloudflare `1.1.1.1`, and Google `8.8.8.8`.
  - HTTP curl verification confirmed `GET https://auth.ostaad.shop/` returns `200 OK` and `GET https://ostaad.shop/login` returns `307 Redirect` to `https://auth.ostaad.shop/`.

---

## Iteration 70 — Google SSO Role Onboarding, Multi-Layer Layout Isolation & 2-Column Registration Form

### Last update

`2026-10-04 08:16 IST` · Commits: `75c1915` (`00:41 IST`), `bd69273` (`01:08 IST`), `dffb9a8` (`08:16 IST`) — `feat: implement Google SSO onboarding, suppress auth nav/footer, and 2-column registration`

### Expected change and Functioning

1. **Google OAuth First-Time Onboarding & Role Resolution**:
   - Differentiate user roles when a new user signs in via Google OAuth (`Continue with Google`).
   - If a new Google user profile lacks an onboarding role or phone number, display an intermediate "Complete Your Profile" setup screen rather than dropping them directly into the catalog.
   - User selects between **🏡 Homeowner / Builder** and **🤝 Trade Partner**, fills remaining required profile fields (Role / Profession, Phone / WhatsApp, PIN Code / Territory), and submits before routing to their dedicated destination portal.
2. **Preserve Apex Domain Logout Flow**:
   - When a user logs out while browsing the apex store (`https://ostaad.shop` or `/`), retain them on the apex homepage rather than redirecting to `auth.ostaad.shop`.
   - Logging out from protected subdomains (`admin.ostaad.shop` or `partner.ostaad.shop`) continues to cleanly redirect to `https://auth.ostaad.shop`.
3. **Complete Elimination of Navbar & Footer from Auth Pages**:
   - Eliminate both the floating navigation bar (`FloatingNav`) and the dark footer (`Footer`) from `auth.ostaad.shop` and all auth routes (`/login`, `/signup`, `/admin-login`).
   - Fix SSR/hydration layout flash where the root layout initially rendered the nav and footer before client hydration checks executed.
   - Enforce multi-layer suppression: dedicated `(auth)/layout.tsx` injecting CSS styles, CSS display rules in `auth.css`, and null guards in component trees.
4. **2-Column "Register with Email" Form Layout**:
   - Reorganize the vertically stacked 5-row registration form into a clean, balanced 2-column grid.
   - Pair fields logically into 3 rows:
     - Row 1: **Full Name** & **Project Role** (Personal identity & role in the construction project).
     - Row 2: **Email Address** & **Password** (Core login credentials).
     - Row 3: **Phone / WhatsApp** & **PIN Code** (Regional logistics & contact details).
   - Apply the matching 2-column layout to Trade Partner registration (Full Name & Profession, Business Email & Password, Mobile & Territory).
5. **Strict 100vh Single-Screen Fit (Zero Scroll)**:
   - Compact brand header, typography, margins, and card padding in `src/app/auth.css` (`height: 100vh; overflow: hidden;`).
   - Remove redundant bottom footer toggle ("Don't have an account? Create an account / Sign in here") in favor of top navigation tabs (`Sign In` / `Create Account`).
   - Ensure the entire card fits comfortably on standard laptop and desktop screens with zero vertical scrollbars.

### Edits made

- `src/app/(auth)/login/page.tsx`:
  - Added "Complete Your Profile" onboarding screen for first-time Google sign-ins requiring role, phone, and territory/PIN.
  - Reorganized Homeowner email signup fields into 3 2-column rows (`.field-row`).
  - Reorganized Trade Partner signup fields into 3 2-column rows (`.field-row`).
  - Adjusted card container sizing (`maxWidth: 540px` for signup) and reduced header margins.
  - Removed duplicate bottom mode-switch footer.
- `src/app/api/auth/profile/route.ts`:
  - Added PATCH endpoint to persist onboarding profile details (`role`, `phone`, `pincode`, `companyName`, `territory`) to the database for authenticated users.
- `src/hooks/useAuth.ts`:
  - Added `updateProfile()` method for onboarding persistence.
  - Fixed `logout()` redirect logic: if current hostname is apex `ostaad.shop`, stay on `https://ostaad.shop` instead of redirecting to `auth.ostaad.shop`.
- `src/app/(auth)/layout.tsx` (New):
  - Created dedicated route group layout injecting CSS `<style>` to unconditionally hide `#navWrap, .nav-wrap, footer, .auth-site-foot, header.site-header` and prevent body scroll during SSR and client hydration.
- `src/components/layout/FloatingNav.tsx`:
  - Added explicit null guards for `isLoginPage`, `isSignupPage`, `pathname === "/admin-login"`, and `/login*` / `/signup*` routes.
- `src/components/layout/Footer.tsx`:
  - Added checks to return `null` on `isSubdomainAuth` or `/login`, `/signup`, `/admin-login`.
- `src/app/auth.css`:
  - Added `#navWrap, .nav-wrap, footer { display: none !important; }` and viewport-locked rules (`height: 100vh; overflow: hidden;`).
  - Styled `.signup-card` with `max-width: 530px` and compact paddings.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety with 0 errors.

---

## Iteration 71 — Master Price List Ingestion (Plywood, Blockboards & Doors) into Cloudflare D1

### Last update

`2026-10-13` · Working Tree

### Expected change and Functioning

1. Parse, normalize, and ingest the official manufacturer price list (`ostaad_plywood_blockboard_doors_price_list.json`, effective April 2026) directly into Ostaad's live Cloudflare D1 `products` table.
2. Comprehensive multi-tier SKU representation:
   - Ingest all 52 active thickness, blockboard, and solid core timber flush door variants across 8 core product families:
     - **Architect Ply** (IS 710 BWP, Lifetime Warranty): 4mm, 6mm, 9mm, 12mm, 16mm, 19mm, 25mm.
     - **Century Club Prime** (IS 710 BWP, 30-Yr Warranty): 4mm, 6mm, 9mm, 12mm, 16mm, 19mm, 25mm Plywood + 19mm BB & 25mm BB Blockboard.
     - **Classic Marine** (IS 303 BWP, 25-Yr Warranty): 4mm, 6mm, 9mm, 12mm, 16mm, 19mm Plywood + 19mm BB Blockboard.
     - **Bond Shield** (IS 5509 BWP, 21-Yr Warranty): 4mm, 6mm, 9mm, 12mm, 16mm, 19mm, 25mm Plywood + 19mm BB & 25mm BB Blockboard.
     - **Century Sainik 710** (IS 303, 10-Yr Warranty): 4mm, 6mm, 9mm, 12mm, 16mm, 19mm, 25mm Plywood + 19mm BB & 25mm BB Blockboard.
     - **Sainik MR** (IS 303 Commercial Moisture Resistant, 5-Yr Warranty): 4mm, 6mm, 9mm, 12mm, 15mm, 18mm, 25mm Plywood + 19mm BB & 25mm BB Blockboard.
     - **Club Prime Flush Door** (IS 2202, 30-Yr Warranty): 30mm Solid Core.
     - **Sainik Flush Door** (IS 2202 Part 1, 7-Yr Warranty): 30mm Solid Core.
3. Dual-Pricing Specification Integrity:
   - Primary `price` column calibrated to ₹ / sq.ft for standard residential construction estimation.
   - Secondary official billing rate (₹ / sq.m) and tax inclusiveness recorded in `unit` (`/ SQ FT (19MM) · ₹1,841/M² · TAX INCL`) and product descriptions.
4. Omnichannel Catalog & BOQ Searchability:
   - All items categorized under `Plywood` ensuring immediate visibility under the storefront `#products` filter tabs, instant search indexability in the search toolbar, and direct item selection in the BOQ specification workflow.

### Edits made

- `scripts/generate-plywood-sql.mjs`:
  - Created automated Node.js ETL script converting raw JSON price list into schema-compliant SQL statements with upsert collision handling (`ON CONFLICT(id) DO UPDATE SET`).
- `scripts/seed-plywood-pricelist.sql`:
  - Generated 52 sanitized product insertion records with detailed tolerances, IS certifications, warranty terms, and billing notes.
- Cloudflare D1 Remote Database (`ostaad-db`):
  - Executed migration on live remote D1 instance via `wrangler d1 execute ostaad-db --remote`.
  - Database updated with 104 rows written; verified 56 total active plywood, blockboard, and door products.
- `src/lib/constants/defaultCatalog.ts`:
  - Updated Century Club Prime 19mm benchmark to ₹171/sqft (from ₹138) to reflect the new manufacturer rates.
  - Added Architect Ply 19mm (₹295/sqft) and Century Sainik 710 19mm (₹122/sqft) for local/SSR catalog parity.
- Verification:
  - Remote SQL query confirmed 56 active products under the `Plywood` category.
  - `npx tsc --noEmit` verified 100% type safety with 0 errors.

---

---

## Iteration 72 — Hierarchical Plywood Architecture & Interactive Thickness Selector on Landing Page

### Last update

`2026-10-13` · Working Tree

### Expected change and Functioning

1. Condense and elevate the Landing Page catalog (`/#products`):
   - Replace 56 individual variant cards with 8 clean, premium product family parent cards:
     - **Architect Ply** (IS 710 Luxury BWP)
     - **Century Club Prime** (IS 710 Premium BWP & Blockboard)
     - **Classic Marine** (IS 303 High Moisture Resistant)
     - **Bond Shield** (IS 5509 Fire Retardant BWP)
     - **Century Sainik 710** (IS 303 Waterproof Marine)
     - **Sainik MR** (IS 303 Commercial Grade Moisture Resistant)
     - **Century Club Prime Flush Door** (IS 2202 Solid Core Timber)
     - **Century Sainik Flush Door** (IS 2202 Part 1 Solid Core Flush Door)
2. Interactive Real-Time Thickness Selector:
   - Introduce interactive thickness pills (`4mm`, `6mm`, `9mm`, `12mm`, `16mm`, `19mm`, `25mm`, `19mm BB`, `30mm`) directly inside each card.
   - Selecting any thickness pill dynamically updates the card's live price (₹ / sq.ft) and unit badge in real time with zero card jump or accidental navigation (`e.stopPropagation()` & `e.preventDefault()`).
3. Subcategory Grade Filter Toolbar:
   - When the user selects "Plywood" on the primary category toolbar, a secondary grade filter appears:
     - `All Plywood & Doors`
     - `BWP Marine Grade`
     - `MR Commercial`
     - `Blockboards`
     - `Flush Doors`
   - Real-time subcategory count badges assist builders and trade partners in navigating specific structural specifications.
4. Omnichannel BOQ & Quick Inspect Integration:
   - "Get Quote" dynamically injects the chosen variant thickness and benchmark rate into the BOQ estimation modal (`targetSpec`).
   - "Quick Inspect" drawer includes interactive variant selector pills and metric rate breakdown (₹ / sq.m).
5. Database Schema & Architecture:
   - Created normalized `product_variants` table in Cloudflare D1 with foreign key relation to `products(id)`.
   - Updated Next.js `/api/products` endpoint to join and return sorted variants with parent products.
   - Updated offline SSR fallback catalog (`defaultCatalog.ts`) to ensure parity.
6. Scope Boundary:
   - Individual product pages (`/products/plywood`) intentionally deferred to a subsequent iteration per user directive.

### Edits made

- `src/db/schema.ts`:
  - Added `productVariants` SQLite/D1 table schema with foreign key reference `references(() => products.id, { onDelete: "cascade" })` and index on `productId`.
- `src/types/index.ts`:
  - Added `IProductVariant` interface with `thickness`, `thicknessNum`, `priceSqft`, `priceSqm`, `variantType`, and `isDefault`.
  - Extended `IProduct` with optional `variants?: IProductVariant[]` and `selectedVariant?: IProductVariant`.
- `migrations/0004_product_variants.sql`:
  - Generated and executed migration on both local and production Cloudflare D1 (`ostaad-db`):
    - Created `product_variants` table and index.
    - Consolidated `products` table into 8 clean parent products.
    - Seeded all 52 variant records with accurate sqft and sqm pricing.
- `src/app/api/products/route.ts`:
  - Enhanced GET handler to query `schema.productVariants`, group them by `productId`, order by `thicknessNum` ascending, and attach to each product payload.
- `src/lib/constants/defaultCatalog.ts`:
  - Enriched offline catalog with the 8 parent products and their full `variants` arrays for SSR and edge parity.
- `src/app/globals.css`:
  - Added styling for `.card-thickness-selector`, `.thickness-selector-header`, `.thickness-label`, `.selected-thickness-tag`, `.thickness-pills-wrap`, `.thick-pill`, `.plywood-subfilters`, and `.subfilter-pill`.
- `src/components/homepage/ProductsSection.tsx`:
  - Implemented `selectedVariants` state map and `plywoodSubCategory` filter.
  - Added interactive thickness selector pills with click interception.
  - Linked "Get Quote" and drawer inspector to active variant pricing.
- Verification:
  - Executed `npx tsc --noEmit` — 0 errors.
  - Verified Cloudflare D1 remote queries return 13 parent products in Plywood and 52 active variants in `product_variants`.

---

---

## Iteration 73 — Building Materials Pillar Hub Page (Level 1 Architecture & 59 Trade Categories)

### Last update

`2026-10-16` · Working Tree

### Expected change and Functioning

1. Implement Level 1 of the new topical silo architecture (`/building-materials/`):
   - Targets high-volume head keywords: *"building materials kolkata"*, *"construction material suppliers kolkata"*, *"wholesale building materials west bengal"*.
   - Serves as the authoritative pillar hub linking to all Level 2 categories and Level 3 brand/product silos.
2. Structured Catalog of 59 Verified Construction Trade Categories:
   - Grouped into 5 intuitive trade divisions:
     - **Structural & Civil** (12 Categories: Cement, TMT Steel, Sand, Aggregates, Red Bricks, AAC Blocks, RMC, Fly Ash Bricks, MS Structural Steel, Binding Wire, Shuttering Ply, Stone Dust)
     - **Carpentry & Woodwork** (12 Categories: IS 710 Marine Plywood, Commercial MR Ply, Pine Blockboards, Flush Doors, Laminates, Veneers, MDF/HDF, WPC Boards, Hardware, Wood Glues, Edge Banding, Fire Retardant Ply)
     - **Plumbing, Sanitation & Water Systems** (11 Categories: CPVC Pipes, UPVC Pipes, SWR Drainage, Sanitaryware, CP Bath Mixers, Overhead Tanks, Submersible Pumps, Ball Valves, Underground Drainage, Inspection Chambers, Solvent Cements)
     - **Finishes & Protective Chemistry** (12 Categories: GVT Vitrified Tiles, Ceramic Wall Tiles, Interior Paint, Weathercoat Paint, 2K Slurry Waterproofing, Integral Admixtures, Tile Adhesives, Epoxy Grouts, Wall Putty, Granite/Marble Slabs, Paver Blocks, Enamels)
     - **Electricals, HVAC & Roofing** (12 Categories: FRLS Copper Wires, Modular Switches, PVC Conduits, Distribution Boards/MCBs, Chemical Earthing, Ceiling Channels, Gypsum Boards, PPGI Roofing Sheets, Polycarbonate Sheets, Thermal Insulation, Anchor Bolts, HVAC Copper Tubing)
3. Interactive Filtering & Real-time Search:
   - Client component with debounced instant search across material names, IS codes, trade divisions, and verified manufacturer brands.
   - Interactive division tab pills with dynamic counter badges.
   - Live Kolkata wholesale benchmark rates with tax inclusiveness tags.
4. Programmatic Structured Data & SEO Snippets:
   - `BreadcrumbList` schema linking `Home > Building Materials`.
   - `CollectionPage` / `ItemList` schema enumerating all 59 categories for Google rich indexing.
   - `FAQPage` schema answering critical regional procurement questions for SERP accordion display.
5. Regional Kolkata Logistics & SLA Showcase:
   - Dedicated service coverage cards for Central Kolkata/Howrah, Salt Lake/New Town, South Kolkata, and North Kolkata suburbs with 24–48 hr direct mill dispatch SLAs.
6. Omnichannel BOQ Estimation Integration:
   - Integrated `BoqModal` triggered directly from any material card with pre-filled category specifications and benchmark pricing.
7. Navigation & Sitemap Ingestion:
   - Updated `FloatingNav.tsx` "All Materials" link to point to `/building-materials`.
   - Updated `Footer.tsx` with prominent direct link to the pillar hub.
   - Updated `sitemap.ts` with top-priority (`1.0`) daily indexing rule.

### Edits made

- `src/lib/constants/buildingMaterialsCategories.ts`:
  - Created canonical dataset defining all 59 construction materials, IS standards, benchmark rates, top brands, and trade division taxonomy.
- `src/components/building-materials/BuildingMaterialsClient.tsx`:
  - Built interactive client component with live search, trade division filtering, category card grid, logistics SLA hub cards, technical FAQ accordion, and direct BOQ modal triggers.
- `src/app/building-materials/page.tsx`:
  - Implemented Server Component with full SEO metadata, OpenGraph tags, canonical link, and JSON-LD structured data (`BreadcrumbList`, `CollectionPage`, `FAQPage`).
- `src/app/sitemap.ts`:
  - Registered `/building-materials` route with priority 1.0 and daily change frequency.
- `src/components/layout/FloatingNav.tsx`:
  - Connected "All Materials" dropdown item directly to `/building-materials`.
- `src/components/layout/Footer.tsx`:
  - Added "All 59 Trade Materials →" link under the Specifications footer column.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety with 0 errors.
  - `npm run build` compiled all 48 routes successfully, prerendering `/building-materials` as an optimized static route.

---

## Iteration 74 — Visual Category Cards & Level 2 Brand Showcase (`/building-materials/[category]`)

### Last update

`2026-10-16` · Working Tree

### Expected change and Functioning

1. Visual Card Redesign matching the reference design layout:
   - Modernized the category cards on `/building-materials` with high-resolution isolated product photography (cement bags, steel rebars, bricks, aluminum profiles, bamboo, binding wires, RMC trucks, timber plywood, ceramic tiles, paints, tools, etc.).
   - Card structure:
     - Upper 65% clean image container with light background and hover zoom transition.
     - Lower section with bold category title (`text-lg font-bold text-[#23384F]`), brand availability indicator (e.g. `20 brands available`, `16 brands available`), and a circular gold action button (`→`).
     - Fully clickable card linked directly to `/building-materials/[category]`.
   - Category division filter pills updated with active amber highlighting (`#E5A93C`) matching the reference interface: *All Categories*, *Structure*, *Woodwork*, *Finishing*, *Plumbing*, *Electrical & Tools*.
2. Level 2 Category & Brand Showcase (`/building-materials/[category]/page.tsx`):
   - Dynamic routing for all 59 categories (e.g., `/building-materials/cement`, `/building-materials/plywood`, `/building-materials/tmt-steel`, `/building-materials/tiles`, etc.).
   - Shows all verified manufacturer brands in that category (e.g., for Cement: Ambuja, UltraTech, ACC, Dalmia, Nuvoco; for Plywood: CenturyPly, Greenply, Sainik, Austin Ply; for TMT: Tata Tiscon, Shyam Steel, SRMB, Jindal Panther; etc.).
   - Each brand card features:
     - Brand logo initial badge and authorized checkmark.
     - Brand tagline, Bengal mill/plant origin, and authentic warranty.
     - BIS certification code and popular products/grades.
     - Key engineering advantages and wholesale benchmark rates (₹ / unit).
     - Direct "Get Brand Quote" and "Add to BOQ" modal triggers.
   - Side-by-side technical brand comparison matrix table.
   - Rich JSON-LD schemas: `BreadcrumbList` (Home > Building Materials > Category) and `ItemList` indexing all brands for Google SERP rich snippets.
3. Sitemap & Route Coverage:
   - Added all 59 category URLs (`/building-materials/[category]`) to `sitemap.ts` with weekly refresh and 0.9 priority.

### Edits made

- `src/lib/constants/buildingMaterialsCategories.ts`:
  - Enriched all 59 categories with curated product photography, brand counts, and updated division classifications.
- `src/lib/constants/buildingMaterialsBrands.ts`:
  - Created brand directory mapping and dynamic fallback generator defining brand details, plant origins, warranties, and key formulations.
- `src/components/building-materials/BuildingMaterialsClient.tsx`:
  - Redesigned category cards with clean image showcase, brand count subtitles, circular arrow actions, and direct links to category brand pages.
- `src/components/building-materials/CategoryBrandsClient.tsx`:
  - Built interactive brand showcase component with brand cards, technical comparison matrix, and BOQ integration.
- `src/app/building-materials/[category]/page.tsx`:
  - Implemented Level 2 Server Component with `generateStaticParams()`, dynamic metadata, OpenGraph tags, and JSON-LD schemas (`BreadcrumbList`, `ItemList`).
- `src/app/sitemap.ts`:
  - Ingested all 59 `/building-materials/[category]` routes into the XML sitemap.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety with 0 errors.
  - Tested running dev server: `HTTP 200 OK` on `/building-materials` and `/building-materials/cement` with `x-nextjs-prerender: 1`.

---

## Iteration 75 — 4-Column Clean Brand Directory Layout for Category Pages (`/building-materials/[category]`)

### Last update

`2026-10-16` · Working Tree

### Expected change and Functioning

1. Clean 4-Column Responsive Layout matching reference screenshot:
   - Modernized the individual category brand listing page (e.g. `/building-materials/cement`):
     - Top container bar with building icon, category header (*Top Cement Brands & Dealers*), subtitle, and live instant search input (*Search brands or dealers...*).
     - Responsive 4-column card grid (`grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5`).
2. Streamlined Brand Card Anatomy:
   - Upper section: Clean product image container (`h-44 bg-[#FAF8F5]`) with high-resolution product photography (cement bags, steel rebars, tiles, pipes, etc.) and grade badge.
   - Middle section:
     - Bold uppercase brand name (e.g., `AMBUJA CEMENT`, `ULTRA TECH`, `ADANI ACC`, `NUVOCO`, `JSW`, `DALMIA`, `JK CEMENT`, `SHREE CEMENT`, `STAR CEMENT`, `RAMCO`, `BANGUR`, `MP BIRLA`).
     - Green authorized verification badge (`✔ VERIFIED`).
     - Kolkata mill supply location tag (`📍 Kolkata · Direct Mill Supply`).
     - Wholesale benchmark pricing block (e.g., `₹385 / 50KG BAG`).
   - Action section:
     - Exactly the 2 requested action buttons: **Get Quote** (primary) and **Add to BOQ** (secondary), with balanced height and width.
     - Direct modal integration with `BoqModal` prefilling the selected brand's specification and rate.
3. Expanded Brand Coverage:
   - Added all 12 major cement brands from reference screenshot to `CATEGORY_BRANDS_MAP["cement"]`.

### Edits made

- `src/lib/constants/buildingMaterialsBrands.ts`:
  - Enriched `CATEGORY_BRANDS_MAP["cement"]` with all 12 brands (Nuvoco, Adani ACC, JSW, UltraTech, JK Cement, Shree Cement, Star Cement, Ramco, Bangur, Dalmia, Ambuja, MP Birla).
  - Added dedicated image paths and location origins.
- `src/components/building-materials/CategoryBrandsClient.tsx`:
  - Rebuilt category brand directory into a clean 4-column layout matching the user's reference screenshot with real-time name filtering and twin action buttons (*Get Quote* and *Add to BOQ*).
- `src/app/building-materials/[category]/page.tsx`:
  - Passed category image into fallback generator so all categories inherit uniform product photography.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety with 0 errors.
  - Tested running dev server: `HTTP 200 OK` on `/building-materials/cement` with `x-nextjs-prerender: 1`.

---

## Iteration 76 — Full-Bleed Zero-Gap Card Image & Top-Right Verified Badge Refinement

### Last update

`2026-10-16` · Working Tree

### Expected change and Functioning

1. Remove all nested gaps and padding around product images across brand and category cards:
   - Full-bleed edge-to-edge image layout with zero gap between the card's top/left/right border and the image.
   - Clean `overflow-hidden rounded-2xl` card geometry with `object-cover` imagery.
2. Reposition the authorized green `✔ VERIFIED` badge:
   - Moved from beside the brand name to the top-right corner over the product image (with semi-transparent white backdrop and green border).
   - Mirrors the specification/grade badge on the top-left corner, giving balanced visual framing.
   - Leaves the brand title area clean and uncluttered for long brand names.
3. Preserve the clean 4-column grid with exactly the 2 requested action buttons: *Get Quote* and *Add to BOQ*.

### Edits made

- `src/components/building-materials/CategoryBrandsClient.tsx`:
  - Removed `p-4` outer padding and inner nested container gaps from brand cards.
  - Set image wrapper to `relative w-full h-48 sm:h-52 bg-[#FAF8F5] overflow-hidden border-b border-[#F0EBE6]`.
  - Added full-bleed image with `object-cover group-hover:scale-105 transition-transform duration-300`.
  - Repositioned `✔ VERIFIED` badge to `absolute top-3 right-3`.
  - Positioned grade/spec badge to `absolute top-3 left-3`.
- `src/components/building-materials/BuildingMaterialsClient.tsx`:
  - Removed `p-4` padding from category cards so category thumbnails are full-bleed edge-to-edge as well.
- Verification:
  - `npx tsc --noEmit` verified with 0 errors.
  - Tested running dev server: `HTTP 200 OK` on `/building-materials/cement`.

---

## Iteration 77 — High-Conversion Architectural Category Hero Section (`/building-materials/[category]`)

### Last update

`2026-10-17` · Working Tree

### Expected change and Functioning

1. Integrate a dedicated high-converting Category Hero Section on individual category pages (e.g. `/building-materials/cement`):
   - Styled dark blueprint theme (`#091E3A`) with technical grid overlay and ambient lighting.
   - Yellow chevron ribbon tag: `BUILD BETTER. BUILD SMARTER.`
   - Crisp white top-right location badge: `📍 Kolkata`.
   - Dynamic headline: `Buy <category> Online in Kolkata` with golden highlight.
   - Rich localized SEO description covering North, South, East, Central & West Kolkata localities (Salt Lake, Gariahat, Behala, Howrah, Dum Dum, Tollygunge, New Town, Ultadanga, Sealdah) and top brands.
   - 3 Key trust pills: `🚚 {brandCount} Brands Available`, `🛡️ Verified Dealers`, and `🏷️ Best Market Price`.
   - Right-side glowing halo container displaying high-fidelity product imagery (cement bags with dry cement powder cone for cement, category visual for others).
2. Clean layout flow:
   - Breadcrumb navigation (`Home › Building Materials › <Category>`).
   - Category Hero Section.
   - Followed directly by the 4-column brand directory with zero-gap cards and interactive BOQ integration.

### Edits made

- `public/images/products/cement-hero-banner.jpg`:
  - Added photorealistic kraft paper cement bags with loose powder cone for the cement category hero visual.
- `src/components/building-materials/CategoryBrandsClient.tsx`:
  - Replaced standard header with the rich Hero Banner component matching the reference design.
  - Formatted breadcrumbs with `›` separator.
  - Linked brand search and 4-column cards directory directly below the hero section.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety with 0 errors.
  - Dev server HTTP 200 OK on `/building-materials/cement` and `/building-materials/plywood`.

---

## Iteration 78 — Dynamic Brand Product Pages (`/building-materials/[category]/[product]`)

### Last update

`2026-10-17` · Working Tree

### Expected change and Functioning

1. Build individual product pages for every brand (e.g., Nuvoco Cement, Adani ACC Cement, UltraTech, JSW, Ambuja, Dalmia, etc.):
   - Clean canonical route structure: `/building-materials/[category]/[product]`.
   - Re-use the comprehensive, engineering-grade product template rendering with rich variable data:
     - Gallery column with main pack view, dynamic grade badges (`OPC 53`, `OPC 43`, `PPC`), and variant selector.
     - Center details column with dynamic brand title, origin tag, live verified benchmark rate, batch MTC guarantees, trust badges, and Bureau compliance specifications table.
     - Procurement card with bulk quotation trigger, volume calculation link, and direct mill network terms.
     - Interactive material & concrete mix calculator computing exact bags, river sand, and aggregate based on user dimensions.
     - Curing kinetics simulator graph with interactive multi-series curves and dynamic "You are buying this" tag.
     - BIS compliance audit matrix.
     - Regional alternatives grid enabling 1-click comparison between other brands in the same category.
     - Direct modal integration with `BoqModal`.
2. Fully Dynamic Architecture for New Brands / Products:
   - Implemented `getBrandBySlug(categorySlug, productSlug)` with brand alias handling (`acc`, `adani-acc`, `adani`, `nuvoco`, etc.) and dynamic fallback synthesis so any new product or brand added to the catalog or requested by slug renders seamlessly without code changes.
3. Sitemap & Navigation Integration:
   - Category brand cards in `CategoryBrandsClient.tsx` link directly to `/building-materials/[category]/[brand]`.
   - Added all brand product URLs to `src/app/sitemap.ts` (`priority: 0.85`).

### Edits made

- `src/lib/constants/buildingMaterialsBrands.ts`:
  - Added `getBrandBySlug` with alias resolution and resilient fallback synthesis.
- `src/components/building-materials/BrandProductDetailClient.tsx`:
  - Created client component implementing the complete engineering product template parameterized by brand metadata.
- `src/app/building-materials/[category]/[product]/page.tsx`:
  - Created dynamic route server component with metadata generation, JSON-LD Schema.org Product data, and static param generation.
- `src/components/building-materials/CategoryBrandsClient.tsx`:
  - Linked brand card images and titles to `/building-materials/[category]/[brand]`.
- `src/app/sitemap.ts`:
  - Added `brandProductRoutes` dynamically derived from `CATEGORY_BRANDS_MAP`.
- Verification:
  - `npx tsc --noEmit` verified with 0 errors.
  - Tested HTTP 200 on `/building-materials/cement/nuvoco`, `/building-materials/cement/acc`, `/building-materials/cement/adani-acc`, and `/building-materials/cement/birla-gold`.
  - Verified presence of URLs in `/sitemap.xml`.

---

## Iteration 79 — Floating Pill Stats & Trust Banner for Building Materials Page

### Last update

`2026-10-17` · Working Tree

### Expected change and Functioning

1. Redesign the core trust pillars in `BuildingMaterialsClient.tsx` to match the user's reference design:
   - Floating white pill card container (`bg-white rounded-3xl sm:rounded-full border border-[#E5E7EB] shadow-md px-6 py-5 sm:px-8 sm:py-5`).
   - Clean vertical divider lines (`lg:divide-x lg:divide-[#E5E7EB]`).
   - 4 High-Impact Metrics & Trust Columns:
     1. **`200+`** `Verified Dealers` (Yellow/amber shield outline).
     2. **`1,00,000+`** `Products Listed` (Yellow/amber document outline).
     3. **`32+`** `Categories` (Yellow/amber delivery truck outline).
     4. **`5+`** `Zones Across Kolkata` (Blue circular location pin outline).

### Edits made

- `src/components/building-materials/BuildingMaterialsClient.tsx`:
  - Imported `FileText` from `lucide-react`.
  - Replaced the previous grid strip with the rounded pill floating stats banner.
- Verification:
  - `npx tsc --noEmit` verified with 0 errors.
  - Tested running dev server: `HTTP 200 OK` on `/building-materials`.

---

## Iteration 80 — Materials Sub-Categories Taxonomy, Category Pruning & Base Variant Pricing

### Last update

`2026-10-17` · Working Tree

### Expected change and Functioning

1. Excluded Non-Core Materials:
   - Completely pruned excluded categories: `tmt-steel` (TMT rebars), `structural-steel-sections` (steel products), `binding-wire`, `sand` (River Sand & M-Sand), `stone-aggregates` (stone chips), `stone-dust`, `bamboo-scaffolding` (bamboo), `door-window-hardware` (hardware goods), `sanitaryware` (sanitary goods), and `bath-fittings-cp`.
2. Navigation Enhancement (`FloatingNav.tsx`):
   - Direct click on "Materials" now navigates immediately to `/building-materials`.
   - Materials dropdown rendered with rich sub-category tag pills under each item:
     - Cement → `OPC 53`, `OPC 43`, `PPC`, `PSC`, `White Cement`
     - Plywood → `4mm`, `6mm`, `9mm`, `12mm`, `16mm`, `19mm`, `25mm`
     - Tiles → `4x2 GVT`, `2x2 Vitrified`, `Wall Tiles`, `Anti-Skid`
     - Paint → `Interior Emulsion`, `Weathercoat`, `Wall Putty`, `Primer`
     - Waterproofing → `2K Slurry`, `Liquid Admixture`, `Elastomeric Roof Coating`
     - Laminates → `1.0mm Gloss`, `0.8mm Suede`, `Zero-Fingerprint Matte`
     - Blockboards & Doors → `19mm Pine Board`, `25mm Pine Board`, `30mm Flush Door`
     - CPVC & Plumbing → `SDR 11 Hot/Cold`, `UPVC Pressure`, `SWR Drainage`
   - Mobile navigation updated to route directly to `/building-materials`.
3. Category Page Sub-Categories Filter Strip (`CategoryBrandsClient.tsx`):
   - Horizontal pill filter bar allowing instant filtering by thickness/grade (e.g. `4 mm`, `6 mm`, `9 mm`, etc. for Plywood, and `OPC 53`, `OPC 43`, `PPC`, etc. for Cement).
   - Brand cards explicitly show **Base Variant Rate** (e.g. `From ₹115 / SQ FT` for Plywood, `From ₹345 / 50KG BAG` for Cement) with variant count tag and direct link to open the product page.
4. Individual Product Page Variant Breakdown (`BrandProductDetailClient.tsx`):
   - Base variant benchmark clearly highlighted at the top and in the procurement card.
   - Comprehensive interactive **Variants Breakdown Grid** showing all thicknesses/grades (e.g. 4mm, 6mm, 9mm, 12mm, 16mm, 19mm, 25mm for Plywood with exact real rates matching `ostaad_plywood_blockboard_doors_price_list.json`).
   - Clicking any variant dynamically switches the active price, specifications, concrete/material estimator, and quotation modal.

### Edits made

- `src/lib/constants/buildingMaterialsCategories.ts`:
  - Pruned 11 excluded categories; updated `TRADE_DIVISIONS` to 48 active categories.
  - Added `subCategories` and `basePrice` fields across all remaining categories.
- `src/lib/constants/buildingMaterialsBrands.ts`:
  - Pruned `tmt-steel` from `CATEGORY_BRANDS_MAP`.
- `src/app/building-materials/[category]/[product]/page.tsx`:
  - Updated `generateStaticParams` to replace removed steel entries with plywood and tile brands.
- `src/components/layout/FloatingNav.tsx`:
  - Linked "Materials" to `/building-materials`.
  - Added clickable sub-category pills to dropdown items.
  - Updated mobile bottom nav link to `/building-materials`.
- `src/components/building-materials/CategoryBrandsClient.tsx`:
  - Added sub-categories horizontal pill filter bar.
  - Updated brand card pricing box to show base variant rate with variant count badge.
- `src/components/building-materials/BrandProductDetailClient.tsx`:
  - Enriched variants for plywood (4mm–25mm from price list), cement (53, 43, PPC, PSC), tiles, and generic fallback.
  - Added interactive Variants Breakdown section and base rate indicator on the procurement card.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety with 0 errors.
  - Dev server HTTP 200 OK verified across `/building-materials`, `/building-materials/cement`, `/building-materials/plywood`, `/building-materials/plywood/century-ply`, and `/building-materials/cement/nuvoco`.

---

## Iteration 81 — Clean Navbar Materials Dropdown (Removed Sub-Category Tags)

### Last update

`2026-10-22 18:58 IST` · Commit: `e4a93e0` (`2026-10-22 18:58 IST`, consolidated push)

### Expected change and Functioning

1. Removed the cluttered sub-category pill tags from the Materials dropdown in `FloatingNav.tsx`:
   - Eliminated vertical overflow scrollbars and multi-line wrapping.
   - Restored sleek, compact single-line items with icons, titles, clean descriptions, and right-arrow indicators.
   - Retained direct click on "Materials" navigating to `/building-materials` and direct category links navigating to `/building-materials/[category]`.
   - Sub-categories and thicknesses remain accessible directly on the category and product pages where they belong.

### Edits made

- `src/components/layout/FloatingNav.tsx`:
  - Removed `subCategories` property from `MATERIALS_LIST`.
  - Reverted `.tools-dropdown` to natural compact width and removed inline `style={{ width: "380px" }}` and `overflow-y-auto`.
  - Rendered clean `.tools-dropdown-item` links.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety with 0 errors.
  - Tested running dev server: `HTTP 200 OK` on `http://localhost:3000`.

---

## Iteration 82 — Categories & Sub-Categories Database Push & Dynamic Admin Management

### Last update

`2026-10-22 18:58 IST` · Commit: `e4a93e0` (`2026-10-22 18:58 IST`, consolidated push)

### Expected change and Functioning

1. Database Schema Extension:
   - Added `division`, `divisionLabel`, `isCode`, `benchmarkRate`, `basePrice`, `unit`, `subCategoriesJson`, and `topBrandsJson` columns to the `categories` table in `src/db/schema.ts`.
   - Created database migration `migrations/0005_categories_and_subcategories.sql`.
   - Created generator and seed script `scripts/seed-categories-sql.mjs` producing `scripts/seed-categories.sql` with all 48 categories and their sub-categories.
2. Dynamic Taxonomy API (`/api/categories`):
   - Implemented `GET`: returns all categories with parsed `subCategories: string[]`, with auto-seeding if D1 table is uninitialized.
   - Implemented `POST`: allows adding new categories.
   - Implemented `PUT`: provides dedicated actions (`add_subcategory`, `remove_subcategory`, `update_pricing`) to manipulate sub-categories and rates in real-time.
3. React Client Hook (`useCategories.ts`):
   - Handles optimistic local state updates with localStorage sync and remote D1 persistence.
4. Admin Dashboard UI (`AdminCategoriesView.tsx` & `AdminSidebar.tsx`):
   - Added a new **"Categories & Sub"** tab to the Admin sidebar (`/admin`).
   - Grouped & filterable by Division (All, Structure, Woodwork, Finishing, Plumbing, Electrical).
   - Instant inline "+ Add Sub-Category" form under each category card: typing the sub-category name and clicking Add immediately saves it to the database without running terminal commands.
   - Interactive badge pills with individual `×` remove buttons for instant deletion.
   - Edit modal for benchmark rates and IS standards.

### Edits made

- `src/db/schema.ts`: Added extended taxonomy columns to `categories` table.
- `migrations/0005_categories_and_subcategories.sql`: Created D1 migration for the extended columns.
- `scripts/seed-categories-sql.mjs` & `scripts/seed-categories.sql`: Generated SQL seed script.
- `src/app/api/categories/route.ts`: Rewrote API to support sub-categories and price management.
- `src/hooks/useCategories.ts`: Created client hook for category taxonomy.
- `src/components/admin/AdminCategoriesView.tsx`: Created categories and sub-categories management interface.
- `src/components/admin/AdminSidebar.tsx`: Added Categories tab with badge count.
- `src/app/(admin)/admin/page.tsx`: Integrated Categories view into Admin tabs.
- Verification:
  - `npx tsc --noEmit` verified with 0 errors.
  - Tested running dev server: `HTTP 200 OK` on `/api/categories` and secure redirect on `/admin`.

---

## Iteration 83 — Edge-to-Edge Full-Bleed Product Cards & Top-Right Verified Badge

### Last update

`2026-10-22 18:58 IST` · Commit: `e4a93e0` (`2026-10-22 18:58 IST`, consolidated push; noted ref `b4ef91d`) — `fix(ui): full-bleed brand card images and top-right verified tag`

### Expected change and Functioning

1. Brand Card Visual Polish (`/building-materials/[category]`):
   - Eliminated nested container padding and white gaps around product images.
   - Implemented edge-to-edge full-bleed image container (`w-full h-48 sm:h-52 overflow-hidden border-b border-[#F0EBE6]`) with `object-cover`.
   - Repositioned the green `✔ VERIFIED` badge from beside the brand title to the **top-right corner above the image**, mirroring the grade specification badge on the top-left corner.
   - Maintained clean 4-column responsive grid with brand name, location origin, mill benchmark rate box, and exactly two action buttons (`Get Quote` and `Add to BOQ`).
2. Symmetrical Layout:
   - Synchronized full-bleed styling across category showcase cards and product listings.

### Edits made

- `src/components/building-materials/CategoryBrandsClient.tsx`:
  - Removed outer `p-4` padding from brand card container.
  - Positioned grade badge (`absolute top-3 left-3`) and verified badge (`absolute top-3 right-3`) over full-bleed image.
  - Balanced card content padding to `p-4 sm:p-5 flex flex-col justify-between flex-1`.
- `src/lib/constants/buildingMaterialsBrands.ts`:
  - Updated all 12 regional cement brand entries with high-resolution imagery and location metadata.
- Verification:
  - `npx tsc --noEmit` verified 100% type safety.
  - Tested running dev server at `http://localhost:3000/building-materials/cement`.

---

## Iteration 84 — Remote Cloudflare D1 Migration, Category Image Propagation & Dynamic Taxonomy Fixes

### Last update

`2026-10-22 20:34 IST` · Commits: `c6dea64` (`19:56 IST`), `d397d88` (`20:34 IST`) — `fix(api): direct update on existing categories and fix seed categories id`

### Expected change and Functioning

1. Resolve D1 Production Schema Mismatch (`Error: Failed query: insert into "categories"...`):
   - Production Cloudflare D1 database (`ostaad-db`) had an unmigrated `categories` table lacking columns: `division`, `divisionLabel`, `isCode`, `benchmarkRate`, `basePrice`, `unit`, `subCategoriesJson`, and `topBrandsJson`.
   - Any save from the Admin Panel resulted in an SQLite constraint failure.
2. Fix Category Image Propagation Across Entire Platform:
   - When updating a category image via the Admin Panel, the change was not appearing on `/building-materials`, `/building-materials/[category]`, or brand cards.
   - Pinned hero banner and brand fallback images to dynamically inherit the custom category image.
3. Optimize Database Writes:
   - Update existing categories using direct `UPDATE ... WHERE id = categoryId` rather than re-inserting all 23 columns.
   - Maintain resilient auto-upsert (`INSERT ... ON CONFLICT DO UPDATE`) for newly created categories.
4. Admin Toast Alert Polish:
   - Render error toasts with `AlertCircle` (<span style="color:#f87171">✕</span>) instead of `CheckCircle2` (<span style="color:#34d399">✔</span>).

### Edits made

- **Cloudflare D1 Remote Database**:
  - Executed raw `ALTER TABLE categories ADD COLUMN` statements on remote database `ostaad-db (8363bc75-2f49-4b66-95c3-8b5968c9936b)`.
  - Verified with `PRAGMA table_info(categories)` that all 23 columns are active and typed.
  - Executed remote ingestion of `scripts/seed-categories.sql` populating all 48 categories with full benchmark rates, IS codes, and sub-categories.
- `scripts/seed-categories.sql`:
  - Fixed cement category ID and calculatorType from `'all'` to `'cement'`.
- `src/app/api/categories/route.ts`:
  - Rewrote `PUT /api/categories` to execute fast `UPDATE` when row exists, with auto-upsert fallback.
  - Gracefully handles missing database records without throwing 404 errors.
- `src/hooks/useCategories.ts`:
  - Fixed return message parsing so backend error details are surfaced directly to the UI.
  - Added real-time cross-tab and cross-component sync via `ostaad_categories_updated` and `storage` events.
- `src/components/building-materials/BuildingMaterialsClient.tsx`:
  - Connected component to `useCategories()` and server-side `initialCategories` so custom category images reflect immediately on `/building-materials`.
- `src/app/building-materials/page.tsx` & `src/app/building-materials/[category]/page.tsx`:
  - Injected live D1 database records into initial server-side HTML render.
- `src/components/building-materials/CategoryBrandsClient.tsx` & `src/lib/constants/buildingMaterialsBrands.ts`:
  - Updated hero banner and brand cards to inherit custom category images over default placeholders.
- `src/app/(admin)/admin/page.tsx`:
  - Updated toast component to dynamically switch between `CheckCircle2` and `AlertCircle` based on message content.
- Verification:
  - `npx tsc --noEmit` verified with 0 errors.
  - `npx next build` verified (112/112 static & dynamic routes compiled successfully).
  - Pushed to `origin/main` (`d397d88`, `2026-10-22 20:34 IST`) triggering Cloudflare autodeployment.

---

## Iteration 85 — Architectural Splash Screen Loader (`OstaadSplashLoader`)

### Last update

`2026-11-09 16:22 IST` · Local working tree — Architectural entrance splash screen before landing page

### Expected change and Functioning

1. Display a full-viewport architectural splash loader for ~3–3.5 seconds total (~1.6s animated blueprint drawing + ~1.5s hold/progress completion) before revealing the landing page.
2. Feature animated architectural wireframe lines and terracotta geometric sun disc over warm paper-grain canvas (`#F7F3ED`), `OSTAAD` isometric emblem + logotype, tagline `PLAN · BUILD · SOURCE · MANAGE`, animated progress bar reaching 100%, and a Skip control.
3. Replay cleanly once per browser session via `sessionStorage` and respect `prefers-reduced-motion`.

### Edits made

- `src/components/homepage/OstaadSplashLoader.tsx` & `src/components/homepage/OstaadSplashLoader.module.css`:
  - Created client splash component using GPU-composited stroke-dashoffset animations for architectural perspective lines, warm radial sun reveal, brand lockup entrance, timed terracotta fill progress bar, and exit transition.
  - Added DOM-backed skip/completion handling (`useSyncExternalStore` / `requestAnimationFrame`) avoiding SSR hydration mismatch or React 19 `set-state-in-effect` warnings.
- `src/app/page.tsx`:
  - Mounted `OstaadSplashLoader` at the top of the home entry view.

---

## Iteration 86 — Architectural Editorial Hero UI & SSR Hydration Fix

### Last update

`2026-11-09 16:34 IST` · Local working tree — Architectural editorial hero redesign and catalog hydration mismatch fix

### Expected change and Functioning

1. Replace the home hero with an editorial split composition: `CONSTRUCTION, SIMPLIFIED` eyebrow, Newsreader serif headline (`What brings you to OSTAAD today?`), subcopy, and dual intent CTA cards (`Shop Construction Materials` -> `/building-materials` and `Explore OSTAAD` -> `/tools/cost-estimator`) blended over a modern warm pavilion backdrop.
2. Eliminate React hydration mismatch in `ProductsSection.tsx` where `localStorage` hydrated `useProducts()` synchronously during initial render and changed category counts before client hydration finished.
3. Document Cloudflare Worker auto-deployment pipeline (`wrangler.jsonc`, `package.json` `cloudflare:build`).

### Edits made

- `public/images/hero-architecture.jpg`:
  - Added bespoke warm modern travertine & timber pavilion visual for the hero right composition.
- `src/components/homepage/BlueprintHero.tsx` & `src/components/homepage/BlueprintHero.module.css`:
  - Built editorial layout with warm gradient edge mask blending background visual seamlessly, circular arch accent geometry, dual interactive CTA cards, and full mobile responsiveness.
- `src/app/layout.tsx`:
  - Configured `Newsreader` serif variable (`--font-serif`) alongside existing sans/mono fonts.
- `src/hooks/useProducts.ts` & `src/hooks/useCategories.ts`:
  - Fixed SSR/client hydration mismatch (`ProductsSection` count mismatch) by initializing state deterministically to `DEFAULT_CATALOG` / `BUILDING_MATERIALS_59` and running `localStorage` + remote API sync inside `window.requestAnimationFrame(...)`.

---

## Iteration 87 — Vendor Portal (`vendors.ostaad.shop`), Manual Admin Verification & Verified Product Badge

### Last update

`2026-11-09 17:49 IST` · Commit: `bbf97dc` (`2026-11-09 17:48 IST`, pushed `17:49 IST`) — `feat: add architectural splash loader, editorial hero, vendor portal (vendors.ostaad.shop) & admin verification` (implemented `17:00 IST`, verified `17:13 IST`, log IST standardized `17:43 IST`)

### Expected change and Functioning

1. **Dedicated Vendor Subdomain & Route**: Serve the Vendor Portal at `vendors.ostaad.shop` (and `/vendors` locally/direct path) without requiring pre-existing login so new suppliers can register themselves.
2. **Self-Registration & Product Listing**: Vendors can sign up with business name, contact person, email, phone, GSTIN, city, warehouse address, supplied categories, and firm bio, then add, edit, price, and remove material listings directly.
3. **Manual Ostaad Admin Verification**: Ostaad Admins view all registered vendors and their listed products inside the Admin Dashboard (`/admin` -> `Vendors` tab) and click **Verify Vendor** (or **Reject** / **Revoke Verification**).
4. **Conditional `Verified` Tag on Products**: Products from unverified vendors appear normally without a verified badge; once manually verified by Ostaad Admin, every product owned by that vendor renders a green **`Verified`** (`✓ VERIFIED` / `OSTAAD VERIFIED`) tag across the storefront.

### Edits made

- **Database Schema & Types**:
  - `src/types/index.ts`: Added `VendorVerificationStatus`, `IVendor`, and `vendorId`, `vendorName`, `isVendorVerified` on `IProduct`.
  - `src/db/schema.ts`: Added `vendors` table and vendor attribution/verification columns on `products`.
  - `migrations/0006_vendors.sql` & `src/db/vendorsSchema.ts`: Added SQL migration plus idempotent runtime D1 auto-migration (`ensureVendorSchema()`) so schema upgrades apply safely without blocking cold starts.
- **Subdomain Routing, Cloudflare & Auth**:
  - `wrangler.jsonc`: Added `vendors.ostaad.shop` custom domain route.
  - `src/middleware.ts`: Added `vendors.` / `vendor.` subdomain rewrites to `/vendors`, allowed unauthenticated access for self-onboarding, and applied rate limiting to `/api/vendors/register`.
  - `src/hooks/useAuth.ts`, `src/app/api/auth/logout/route.ts`, `src/app/(auth)/login/page.tsx`: Added `"vendor"` role destination mapping and logout cookie cleanup covering `vendors.ostaad.shop`.
  - `src/components/layout/FloatingNav.tsx` & `src/components/layout/Footer.tsx`: Hid consumer nav/footer chrome on `vendors.` / `/vendors*` routes and added a Footer link to the Vendor Portal.
- **Backend APIs**:
  - `src/app/api/vendors/register/route.ts`: Public vendor self-registration (`users` role `"vendor"` + `vendors` row, with atomic rollback and 409 duplicate guard).
  - `src/app/api/vendors/me/route.ts`: Authenticated vendor profile & product fetch, onboarding (`POST`), and profile update (`PATCH`, server-enforcing verification fields).
  - `src/app/api/vendors/products/route.ts`: Vendor-scoped product CRUD stamping `vendorId`, `vendorName`, and live `isVendorVerified`.
  - `src/app/api/vendors/admin/route.ts`: Admin-only vendor + products listing (`GET`) and manual verification actions (`PATCH`: `verify` | `unverify` | `reject`) propagating `isVendorVerified` across all vendor-owned products.
  - `src/app/api/products/route.ts`: Joined live `vendors` verification lookup onto `GET /api/products` and preserved vendor metadata during Admin edits.
- **Vendor Portal, Admin Console & Storefront UI**:
  - `src/app/vendors/layout.tsx` & `src/app/vendors/page.tsx`: Complete Vendor Portal with onboarding hero, Register/Sign-In tabs, verification status banner, KPI summary, business profile editor, and product CRUD modals.
  - `src/components/admin/AdminVendorsView.tsx`, `src/components/admin/AdminSidebar.tsx`, & `src/app/(admin)/admin/page.tsx`: Added `Vendors` management tab with filter pills, listed products breakdown, manual `Verify Vendor ✓` / `Reject` / `Revoke Verification` buttons, pending badge counter, and vendor verification indicators in the main Admin products table.
  - `src/components/homepage/ProductsSection.tsx`, `src/components/building-materials/CategoryBrandsClient.tsx`, & `src/app/products/[category]/page.tsx`: Added discoverable category filters (`All`, plus dynamic vendor categories), vendor attribution, and green `✓ VERIFIED` / `OSTAAD VERIFIED` tags shown strictly for admin-verified vendors (`cache: "no-store"` in `src/hooks/useProducts.ts`).
- **React 19 Hook & Lint Cleanup + Verification (`2026-11-09 17:13 IST`)**:
  - Deferred synchronous `setState` calls inside `useEffect` via `window.requestAnimationFrame(...)` and cleaned unused bindings across `src/app/vendors/page.tsx`, `src/app/(auth)/login/page.tsx`, `src/components/layout/FloatingNav.tsx`, `src/components/layout/Footer.tsx`, `src/hooks/useAuth.ts`, `src/hooks/useProducts.ts`, `src/hooks/useCategories.ts`, and `src/components/admin/AdminSidebar.tsx`.
  - `npx tsc --noEmit` passed with 0 errors.
  - `npx eslint` across all 26 modified/created files passed with 0 errors and 0 warnings.
  - `npm run build` passed (117/117 static & dynamic routes compiled cleanly, including `/vendors`, `/admin`, `/api/vendors/*`, `/api/products`, and `/`).
- **Iteration Log IST Timestamp Standardization (`2026-11-09 17:43 IST`)**:
  - Added `HH:MM IST` timestamps after dates across recent commits (`6adc586` through `d397d88`), working-tree session logs (Iterations 85–87), and the `Future update template`.
- **Cloudflare Auto-Deployment Push (`2026-11-09 17:49 IST`)**:
  - Re-verified `npx tsc --noEmit` (0 errors), committed `bbf97dc` (`2026-11-09 17:48 IST`), and pushed `d397d88..bbf97dc` to `origin/main` (`17:49 IST`), triggering Cloudflare Workers CI/CD (`npm run cloudflare:build` -> `wrangler deploy`).

---

## Iteration 88 — Suppress Store Navbar on `vendors.ostaad.shop`, Fix Subdomain Hydration & Vendor Session Sync

### Last update

`2026-11-09 18:10 IST` · Commit: `91ed4cb` (`2026-11-09 18:10 IST`, pushed `18:10 IST`) — `fix(vendors): suppress store navbar on vendors portal, fix subdomain hydration, and sync vendor session`

### Expected change and Functioning

1. Initially suppressed `FloatingNav` on `vendors.ostaad.shop` while investigating overlapping navbars.
2. Eliminated the React 19 SSR/client hydration mismatch caused when `FloatingNav` and `Footer` evaluated `window.location.hostname` inside `useState(...)` initializers on subdomain rewrites (which left unhydrated SSR `#navWrap` HTML showing `Login ->` pinned on top of `vendors.ostaad.shop`).
3. Ensure logged-in vendors browsing the main storefront (`ostaad.shop`) always see their authenticated account avatar, `Material Vendor` role label, and quick `Vendor Portal ->` link instead of stale `Login ->` state after signing in on `vendors.ostaad.shop`.

### Edits made

- `src/app/vendors/layout.tsx`:
  - Added immediate SSR CSS suppression rule `<style>{#navWrap, .nav-wrap, .mobile-nav, .mobile-tools-backdrop, footer, .auth-site-foot, header.site-header { display: none !important; }}</style>`.
- `src/components/layout/FloatingNav.tsx`:
  - Replaced `useState(() => window.location...)` + `useEffect` subdomain/host detection with deterministic `useSyncExternalStore` (`getServerSnapshot: () => false`, `getClientSnapshot: getIsIsolatedSubdomainSnapshot` / `getIsProdHostSnapshot`), eliminating hydration mismatches across `vendors.`, `admin.`, `partner.`, `auth.`, and `blog.` subdomains.
  - Formatted role labels (`Material Vendor`, `Administrator`, `Field Partner`) and added a direct `Vendor Portal →` item inside the signed-in user dropdown for vendor accounts on `ostaad.shop`.
- `src/components/layout/Footer.tsx`:
  - Replaced `useState(() => window.location...)` + `useEffect` subdomain detection with `useSyncExternalStore` so SSR and initial client hydration stay consistent before unmounting cleanly on isolated subdomains.
- `src/hooks/useAuth.ts`:
  - Added `focus` and `pageshow` session refresh listeners alongside initial mount hydration so cross-subdomain vendor sign-ins reflect immediately when navigating back to `ostaad.shop`.
- Verification (`2026-11-09 18:09 IST`):
  - `npx tsc --noEmit`: passed with 0 errors.
  - `npx eslint src/app/vendors/layout.tsx src/components/layout/FloatingNav.tsx src/components/layout/Footer.tsx src/hooks/useAuth.ts`: passed with 0 errors and 0 warnings.
  - `npm run build`: passed (`117/117` static & dynamic routes compiled cleanly).
  - Live `next start` probe (`17:58 IST`, `GET /vendors` and `GET /` with `Host: vendors.ostaad.shop`): both returned `HTTP 200`, `hasStyle=True`, `hasVendorPortal=True`, and `hasNavWrapId=False`.

---

## Iteration 89 — Keep Floating Navbar on Vendor Portal, Remove In-Page Header Navbar & Fix Immediate Vendor Auth Sync

### Last update

`2026-11-09 18:19 IST` · Branch `main` (`origin/main` deploy pending) — `fix(vendors): keep floating navbar on vendor portal, remove in-page header, and sync vendor session`

### Expected change and Functioning

1. **Preserve `FloatingNav`, Remove In-Page `<header>`**: Clarified user intent — remove the duplicate sticky in-page `<header>` inside `src/app/vendors/page.tsx` while keeping the original `FloatingNav` floating pill navbar and bottom mobile dock active on both `vendors.ostaad.shop` and `/vendors` (and continue suppressing the consumer storefront footer).
2. **Cross-Subdomain Navigation Safety**: Because `src/middleware.ts` rewrites all non-`/api` paths on `vendors.ostaad.shop` to `/vendors...`, route consumer storefront links inside `FloatingNav` (desktop + mobile) back to `https://ostaad.shop/...` when rendered on `vendors.ostaad.shop`, pass `?redirect=https://vendors.ostaad.shop` (or `/vendors` locally) on the `Login ->` CTA, and keep vendor portal sign-outs on the vendor portal.
3. **Immediate Client Session Sync After Vendor Login/Registration**: Eliminate stale `Login ->` display in `FloatingNav` when a vendor registers, onboards, signs in, or switches account inside `VendorsPortalPage` without requiring a full reload or tab switch.

### Edits made

- `src/app/vendors/layout.tsx`:
  - Updated inline SSR `<style>` rule to suppress only consumer footer chrome (`footer, .auth-site-foot { display: none !important; }`) while keeping `#navWrap`, `.nav-wrap`, and `.mobile-nav` visible.
- `src/app/vendors/page.tsx`:
  - Removed the sticky in-page `<header>` navbar (brand badge, `Marketplace` link, top-bar `List Product`, top-bar `Sign Out`) and unused imports/state (`LogOut`, `ExternalLink`, `marketplaceUrl`), retaining on-page `+ Add / List New Product`, empty-state CTA, onboarding `Switch Account`, and `<FloatingNav />` avatar dropdown `Sign Out`.
  - Adjusted onboarding and dashboard `<main>` spacing (`pt-24 sm:pt-28 pb-24 md:pb-14` / `pb-24 md:pb-12`) so content cleanly clears both top `FloatingNav` and mobile bottom dock.
  - Added `cache: "no-store"` session lookup and dispatched `"ostaad_auth_updated"` on registration `signIn`, onboarding (`POST /api/vendors/me`), `handleVendorSignIn`, and `handleSignOut`.
- `src/components/layout/FloatingNav.tsx`:
  - Re-enabled `FloatingNav` on `/vendors*` and `vendors.` / `vendor.` subdomains (while keeping `admin.`, `partner.`, `blog.`, `auth.`, and `/login`/`/signup` isolated).
  - Added deterministic `useSyncExternalStore` helpers (`getIsVendorSubdomainSnapshot`, `getMainStoreOriginSnapshot`) and `StoreNavLink` wrapper so desktop and mobile consumer links point cleanly to `https://ostaad.shop/...` when rendered on `vendors.ostaad.shop`.
  - Scoped `Home` mobile active highlight (`!isOnVendorPortal && pathname === "/"`), hid redundant `Vendor Portal →` dropdown item when already on the vendor portal, and passed `?redirect=...` back to the vendor portal from `Login ->`.
- `src/hooks/useAuth.ts`:
  - Updated `refreshSession()` to read `/api/auth/session` with `{ cache: "no-store", credentials: "include" }` (falling back to `getSession({ broadcast: false })`).
  - Added listeners for `"ostaad_auth_updated"`, `"visibilitychange"`, and `"storage"` (`ostaad_user_profile`), dispatched `"ostaad_auth_updated"` on `login()`, and kept `logout()` on `/vendors` when triggered from the local vendor route.
- Verification (`2026-11-09 18:18 IST`):
  - `npx tsc --noEmit`: passed with 0 errors.
  - `npx eslint src/app/vendors/layout.tsx src/app/vendors/page.tsx src/components/layout/FloatingNav.tsx src/hooks/useAuth.ts src/components/layout/Footer.tsx`: passed with 0 errors and 0 warnings.
  - `npm run build`: passed (`117/117` routes compiled cleanly).
  - Live `next start` SSR probe (`2026-11-09 18:18 +05:30`): verified `GET /vendors` (`HTTP 200`, `navWrap=True`, `mobileNav=True`, `styleNavHidden=False`, `footerHiddenStyle=True`), `GET /` with `Host: vendors.ostaad.shop` (`HTTP 200`, `navWrap=True`, `mobileNav=True`, `footerHiddenStyle=True`), `GET /` (`HTTP 200`, `navWrap=True`), and `GET /api/auth/session` with `Host: vendors.ostaad.shop` (`HTTP 200`).
  - Intentionally left unchanged: consumer storefront routes on `ostaad.shop` (`FloatingNav` behavior and `/vendors` page forms/API routes remain intact).

---

## Iteration 90 — Fix Modal Z-Index Overlap, Preserve All 48 Categories & Reflect Listed Products on Respective Category Pages

### Last update

`2026-11-09 18:50 IST` · Branch `main` — `fix(catalog,ui): fix modal z-index overlap, preserve all 48 categories & reflect listed products on category pages`

### Expected change and Functioning

1. **Fix UI Modal Overlapping (`vendors.ostaad.shop`, Admin & Storefront)**: Prevent the fixed `FloatingNav` bar (`.nav-wrap` `z-index: 100`, `.user-dropdown` `z-index: 1000`, `.tools-dropdown` `z-index: 1050`) from overlapping open modal dialogs such as "List New Material Product" and "Edit Vendor Profile", add safe vertical scroll/centering on tall screens, backdrop click-outside, Escape dismissal, and body scroll locking.
2. **Preserve All 48 Canonical Categories Across API, Vendor Portal & Admin**: Keep all 48 canonical trade categories across all 5 divisions (`Structure`, `Woodwork`, `Finishing`, `Plumbing`, `Electrical & Tools`) intact even when Cloudflare D1 contains partial rows or admin overrides, and expose all 48 division-grouped categories inside Vendor Registration, Profile Editor, Vendor Product Listing, and Admin `ProductFormModal`.
3. **Reflect Listed Products on Respective Category Pages Without Collisions**: Every product listed by vendors or admins must immediately appear on its corresponding storefront pages (`/building-materials/[slug]`, `/products/[core]`, `/products/[category]`, homepage `#products`) while avoiding substring false positives (e.g. `"Cement"` leaking into `solvent-cements` or `wall-putty`) and preserving flagship showcase specs on `/products/*`.

### Edits made

- `src/lib/constants/categoryMatcher.ts` (new):
  - Added canonical exact/legacy matcher (`doesProductMatchCategory`, `doesProductMatchCoreSlug`, `resolveCategoryEntry`, `resolveCategoryPageUrl`, `resolveCategoryDefaultImage`, `CORE_PRODUCT_SLUGS`, `DEFAULT_CATALOG_ID_SET`) so listed categories route accurately without substring collisions.
- **Modal Z-Index & Accessibility Fixes**:
  - `src/app/vendors/page.tsx`: Raised both Product Listing and Edit Vendor Profile modal backdrops from `z-50` to `z-[1200]`, updated modal containers with `items-start sm:items-center my-auto max-h-[90vh] overflow-y-auto`, added backdrop click, Escape close, body scroll lock, replaced 9-item `MATERIAL_CATEGORIES` with all 48 `useCategories()` / `BUILDING_MATERIALS_CATALOG` division-grouped options + legacy trades + division filter tabs for supplier category chips, replaced `useEffect` host origin sync with `useSyncExternalStore`, and added per-card `"View on <Category> Page"` external links.
  - `src/components/admin/ProductFormModal.tsx`: Raised backdrop to `z-[1200]`, added Escape + backdrop close + scroll lock, switched category selector to all 48 division-grouped `<optgroup>` categories + legacy trades, auto-filled category default image & `pageUrl`, changed image input from `type="url"` to `type="text"`, and replaced synchronous `useEffect` prop reset with render-key synchronization.
  - `src/app/globals.css`, `src/components/admin/DeleteConfirmModal.tsx`, `src/components/admin/AdminCategoriesView.tsx`, `src/app/partner/page.tsx`, `src/app/(admin)/admin/page.tsx`: Raised overlay/modal/toast stacking (`z-[1200]` / `z-[1300]`) cleanly above `FloatingNav`, and cleaned pre-existing lint warnings/effect scheduling (`requestAnimationFrame` in `partner/page.tsx`, unused Lucide imports).
- **Categories API & Vendor Listing Backend**:
  - `src/app/api/categories/route.ts`: Updated `GET /api/categories` to merge D1 database overrides onto all 48 canonical `BUILDING_MATERIALS_CATALOG` categories (plus any custom DB categories) while always preserving `keywords` and missing entries.
  - `src/app/api/vendors/products/route.ts`, `src/app/api/vendors/register/route.ts`, `src/app/api/vendors/me/route.ts`: Increased category sanitization caps (`80` chars / `48` items) and stamped canonical `resolveCategoryPageUrl(category)` & `resolveCategoryDefaultImage(category)`.
- **Category & Storefront Product Reflection**:
  - `src/components/building-materials/BuildingMaterialsClient.tsx`: Fixed `useMemo` dependency array and null-safe category search guards (`keywords`, `topBrands`, `isCode`, `divisionLabel`, `description`).
  - `src/components/building-materials/CategoryBrandsClient.tsx`: Switched vendor listing matching from substring `includes()` to `doesProductMatchCategory` + `DEFAULT_CATALOG_ID_SET`, added `#vendor-listings` anchor + hero count badge, and rendered `description` & `leadTime` while gating `OSTAAD VERIFIED` strictly behind `vp.isVendorVerified`.
  - `src/components/products/CategoryVendorProducts.tsx` (new) & `src/app/products/{cement,tiles,paint,plywood,waterproofing}/page.tsx`: Added live `<CategoryVendorProducts />` grid right below Section 1 showcase on all 5 core trade pages, guarded flagship showcase `.find()` lookups so vendor items never overwrite flagship product specs, and cleaned unused `useEffect` imports + `as any` casts.
  - `src/components/products/DynamicCategoryProductsClient.tsx` (new) & `src/app/products/[category]/page.tsx`: Enabled `export const dynamic = "force-dynamic"` dynamic SSR + live D1/vendor lookup + client `useProducts()` BOQ integration for all 48 category slugs under `/products/[category]`.
  - `src/components/homepage/ProductsSection.tsx`: Wired `getProductUrl`, `filteredProducts`, `categoryCounts`, `extraVendorCategories` (rendering `{cat.count}` on dynamic trade filter pills), `plywoodSubCounts`, card click targets (`targetUrl === "/#products"` fallback), and drawer `View Full Page` links using `categoryMatcher`.
- **Verification (`2026-11-09 18:45 IST`)**:
  - `npx tsc --noEmit`: passed with 0 errors.
  - `npx eslint` across all modified & newly created source files: passed with 0 errors and 0 warnings.
  - `npm run build`: passed (`117/117` static & dynamic routes compiled cleanly).
  - Live `next start` probe (`18:50 IST`): verified HTTP `200` across `/`, `/vendors`, `Host: vendors.ostaad.shop` rewrite (`hasNavWrap=True`, `footerHidden=True`), `/building-materials`, `/building-materials/cement`, `/building-materials/solvent-cements`, `/building-materials/clay-bricks`, `/products/{cement,tiles,paint,plywood,waterproofing,clay-bricks,solvent-cements}`, `/api/categories` (`count=48`, `withKeywords=48`), and `/api/products` (`count=20`).

---

## Iteration 91 — Vendor Identity Masking, Vendor-Only Area Locations & `/building-materials` 3-Column Workbench Redesign

### Last update

`2026-11-09 19:50 IST` · Branch `main` (`origin/main` deploy pending) — `feat(vendors,materials): mask public vendor names, add vendor-only area locations & redesign building materials workbench`

### Expected change and Functioning

1. **Mask Vendor Firm Names Across All Public Surfaces (`2–3 chars + ****`)**: Prevent full vendor company names (e.g., `"Bengal Chemical"`) from appearing anywhere on public storefront cards, category directories, quick-inspect drawers, BOQ target specs, public `/api/products`, or SSR payloads. Display only the first 2–3 characters followed by `****` (e.g., `"Ben****"`, `"JS****"`), while preserving unmasked business names strictly inside the Vendor Portal (`/vendors`) and Admin Console (`/admin`).
2. **Collect & Display Dispatch Area Location Only From Vendors**: Display each product's specific dispatch area/locality (`Kolkata`, `Hooghly`, `Howrah`, `Salt Lake`, etc.) beside the masked supplier code on public cards, while taking location as an input exclusively from vendors inside the Vendor Portal (`vendors.ostaad.shop` registration, profile editor, and product listing modal).
3. **Redesign `/building-materials` Below Navbar (`FloatingNav` Untouched)**: Transform the `/building-materials` landing body into a 3-column architectural procurement workbench while leaving `src/components/layout/FloatingNav.tsx` strictly untouched and preserving all 48 categories, regional hubs, and technical FAQs below:
   - Left Rail (`Shop by Category`): 10 clickable category links (`Cement & Binders` through `More`) filtering `#catalog` smoothly.
   - Center Stage: Warm travertine hero (`Right Materials for a Stronger Build` + `Shop Materials ->` CTA) + 4-card `Featured Materials` row (`Cement`, `TMT Steel`, `Bricks`, `Tiles`) with bespoke visuals.
   - Right Rail (`Material Calculator`): Interactive built-up area estimator (`Walls (Brickwork)`, `RCC Roof Slab`, `Wall Plastering`, `Floor & Wall Tiling`, `Painting`, `Full House Structural BOM`) computing live material quantities with integrated `BoqModal` quote request and `/tools/material-calculator` link.

### Edits made

- **Database Schema & Privacy Utilities**:
  - `migrations/0007_product_location.sql` (new), `src/db/schema.ts`, `src/db/vendorsSchema.ts`, `src/types/index.ts`: Added `location` column on `products` (auto-migrated safely via `ensureVendorSchema()` `PRAGMA table_info(products)`) and `location` / `vendorCity` on `IProduct`.
  - `src/lib/vendors/privacy.ts` (new): Implemented idempotent `maskVendorCompanyName()`, `resolveVendorLocation()`, and `sanitizePublicVendorProduct()`.
- **Backend API Masking & Vendor Location Persistence**:
  - `src/app/api/products/route.ts`: Gated unmasked `vendorName` / `shipper` behind verified admin sessions requesting `?scope=admin`; public responses return masked `vendorName` / `shipper` and join `vendors.city` into `location`.
  - `src/app/api/vendors/products/route.ts`, `src/app/api/vendors/me/route.ts`, `src/app/api/vendors/admin/route.ts`: Persisted vendor-supplied `location`, stored masked `shipper` on vendor products, synced vendor area updates, and exposed `location` to vendor & admin portals.
- **Vendor Portal, Admin Console & Storefront Cards**:
  - `src/hooks/useProducts.ts`: Separated public storefront (`ostaad_product_catalog`, sanitized via `sanitizePublicVendorProduct`) and admin (`ostaad_admin_product_catalog`, `?scope=admin`) data paths so admins previewing public routes never leak cached firm names.
  - `src/app/vendors/page.tsx`: Replaced raw shipper text input in the product listing modal with `Dispatch Area / Location *` + area presets (`Kolkata`, `Hooghly`, `Howrah`, `Salt Lake`, `New Town`, `South 24 Parganas`, `Durgapur`) + live masked public card preview (`Ben**** · Area: ...`).
  - `src/app/(admin)/admin/page.tsx`, `src/components/admin/AdminVendorsView.tsx`, `src/components/admin/ProductFormModal.tsx`: Preserved `location`, rendered `📍` area tags on admin vendor cards, and queried `?scope=admin`.
  - `src/components/building-materials/CategoryBrandsClient.tsx`, `src/components/products/CategoryVendorProducts.tsx`, `src/app/products/[category]/page.tsx`, `src/components/products/DynamicCategoryProductsClient.tsx`, `src/components/homepage/ProductsSection.tsx`: Applied `maskVendorCompanyName()` and `<MapPin />` location badges across storefront product cards, SSR payloads, quick-inspect drawers, and BOQ target specs.
- **`/building-materials` 3-Column Workbench & Generated Assets**:
  - `public/images/materials-hero-banner.jpg` & `public/images/products/{cement-featured,tmt-steel,clay-bricks,tiles-featured}.jpg` (new): Added bespoke travertine studio visuals for the workbench hero and Featured Materials strip.
  - `src/components/building-materials/BuildingMaterialsClient.tsx` & `src/app/building-materials/page.tsx`: Rebuilt `/building-materials` below the navbar with `Shop by Category` left sidebar, warm travertine hero + `Featured Materials` strip (`TMT Steel` wired cleanly to steel/rebar filtering with zero 404s), interactive `Material Calculator` + `BoqModal` quote integration, compact trust strip, `#catalog` search/division filters across all 48 categories, regional hubs, and FAQ accordion. Updated stale `59` copy references in `/building-materials` and `CategoryBrandsClient.tsx` to `48`.
- **Verification (`2026-11-09 19:49 IST`)**:
  - `npx tsc --noEmit`: passed with 0 errors.
  - `npx eslint` across all 20 modified and created `.ts`/`.tsx` files: passed with 0 errors and 0 warnings.
  - `npm run build`: passed (`117/117` routes compiled cleanly).
  - Live `next start -p 3098` probe (`19:48 IST`): verified `HTTP 200` on `/building-materials` (`Shop by Category`, `Right Materials`, `Featured Materials`, `Material Calculator`, `navWrap`, `/building-materials/anchor-fasteners-rebars`), `/api/products` (`20` items), `/api/categories` (`48` items), `/vendors`, `/products/cement`, `/building-materials/cement`, and all 5 newly added `.jpg` assets.
  - Intentionally left unchanged: `src/components/layout/FloatingNav.tsx` and navbar styling/layout per user instruction.

---

## Iteration 92 — Unified Side-by-Side Vendor & Catalog Product Grid Without Separate Vendor Header

### Last update

`2026-11-10 00:45 IST` · Branch `main` (unpushed locally — awaiting user confirmation before `git push`) — `fix(catalog,ui): display vendor and pre-listed products side-by-side in one unified grid`

### Expected change and Functioning

1. **Remove Separate Vendor Section Line & Hero Pill**: Eliminate the `"Registered Vendor Listings in <Category>"` header line, divider bar, `#vendor-listings` anchor split, and separate yellow `"1 Vendor Listing"` pill on `/building-materials/[category]` pages so there is no visual or structural distinction between vendor-listed items and pre-listed catalog brands.
2. **Unified Side-by-Side 4-Column Ordering (Vendor Items First)**: Render all vendor-listed products (`vendorProducts`, sorted newest-first) followed immediately side-by-side in the same 4-column grid by the pre-listed catalog items (`filteredBrands`)—for example, when 1 vendor item exists in Cement, it occupies slot 1 beside `NUVOCO CEMENT`, `ADANI ACC CEMENT`, and `JSW CEMENT` in row 1.
3. **1:1 Visual Card Parity While Preserving Privacy & Verification Rules**: Give vendor-listed cards and pre-listed brand cards identical container heights, `h-48 sm:h-52` full-bleed images, `uppercase truncate` headings, single-line `<MapPin />` origin rows, single-line `Unit Rate:` / `Base Rate:` pricing boxes, and `Get Quote` + `Add to BOQ` action rows—while keeping vendor company names masked (`2–3 chars + ****`), vendor dispatch area visible (`Kolkata`, `Hooghly`, etc.), and the `VERIFIED` badge gated strictly on admin `isVendorVerified`.
4. **Cross-Storefront Consistency**: Apply the same vendor-first side-by-side ordering across `/products/[category]` (SSR & client merge), homepage `#products` (`ProductsSection`), and neutral catalog copy in `CategoryVendorProducts`.

### Edits made

- `src/components/building-materials/CategoryBrandsClient.tsx`:
  - Removed the separate `#vendor-listings` section, `"Registered Vendor Listings in {category.name}"` subheader, divider line, `Store` icon import, and separate hero vendor pill; updated the hero counter pill to `{brands.length + totalVendorListingCount} Products Available` and search placeholder to `"Search products or brands..."`.
  - Merged `vendorProducts` (newest-first, sub-category filterable) directly before `filteredBrands` inside the single `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5` container.
  - Harmonized vendor cards with brand cards: matched `h-48 sm:h-52` image framing, `max-w-[140px] truncate` top-left grade badge, `uppercase truncate` title, single-line `<MapPin />` location + masked firm (`{area} · {maskVendorCompanyName(...)}`), unified 3-row pricing box (`Unit Rate:` / `Base Rate:` with `whitespace-nowrap shrink-0` labels, single-line unit truncation, 1-line dispatch CTA), and `Get Quote` + `Add to BOQ` buttons while keeping `VERIFIED` strictly behind `vp.isVendorVerified`.
- `src/components/products/CategoryVendorProducts.tsx`:
  - Updated eyebrow/heading copy to neutral `VERIFIED {CATEGORY} CATALOG` / `Available {categoryLabel} Listings` and switched link anchor from `#vendor-listings` to `/building-materials/${coreSlug}`.
- `src/app/products/[category]/page.tsx` & `src/components/products/DynamicCategoryProductsClient.tsx`:
  - Sorted SSR and merged client product lists so vendor-listed items (`Boolean(p.vendorId)`) always appear first side-by-side ahead of default catalog items, ordered newest-first.
- `src/components/homepage/ProductsSection.tsx`:
  - Sorted `filteredProducts` (for both category filter tabs and active search queries) so vendor-listed items always render first side-by-side ahead of default catalog items inside `#productsGrid`.
- **Verification (`2026-11-10 00:44 IST`)**:
  - `npx tsc --noEmit`: passed with 0 errors.
  - `npx eslint src/components/building-materials/CategoryBrandsClient.tsx src/components/products/CategoryVendorProducts.tsx src/components/products/DynamicCategoryProductsClient.tsx src/app/products/[category]/page.tsx src/components/homepage/ProductsSection.tsx`: passed with 0 errors and 0 warnings.
  - `npm run build`: passed (`117/117` static and dynamic routes compiled cleanly).
  - Live `next start -p 3099` SSR probe (`00:44 IST`): verified `/building-materials/cement` (`HTTP 200`, `HAS_NO_VENDOR_HEADER=True`, `HAS_NO_VENDOR_HASH=True`, `HAS_PRODUCTS_AVAILABLE=True`, `HAS_BASE_RATE=True`, `HAS_NUVOCO_CI=True`), `/products/cement` (`HTTP 200`, `PC_HAS_NO_HASH=True`), `/building-materials/tiles`, `/building-materials/plywood`, `/products/clay-bricks`, and `/` (`HTTP 200`).
  - Intentionally left unchanged: GitHub remote (`origin/main` — not pushed per user instruction) and `src/components/layout/FloatingNav.tsx`.

---

## Iteration 93 — Video Loading Screen (`public/loading screen video.mp4`) & Preserved Commented Architectural Loader

### Last update

`2026-11-10 01:19 IST` · Branch `main` (unpushed locally — awaiting user confirmation before `git push`) — `feat(splash): replace loading screen UI with intro video while preserving previous loader code commented out`

### Expected change and Functioning

1. **Render Intro Video on the Loading Screen**: Play `public/loading screen video.mp4` (`1280x720`, `10.03s`, `1.71 MB`) automatically across the full-screen loading overlay when landing on `/`.
2. **Preserve Existing Architectural Splash Code Commented Out**: Keep all previous architectural blueprint SVG, sun orb, cube emblem, OSTAAD wordmark, tagline, progress bar, and RAF animation code commented out in `OstaadSplashLoader.tsx` (and all CSS classes intact in `OstaadSplashLoader.module.css`) rather than deleting them.
3. **Smooth Navigation & Entry Into Home Page**: Automatically fade out and reveal/navigate cleanly to the top of the homepage `/` when playback finishes (`onEnded`), if an error/autoplay block occurs, when pressing `Escape`, or when clicking `"Skip Intro →"`.

### Edits made

- `src/components/homepage/OstaadSplashLoader.tsx`:
  - Replaced the active `OstaadSplashLoader` render with a full-viewport muted inline HTML5 `<video src="/loading%20screen%20video.mp4" autoPlay muted playsInline preload="auto">` player, setting `defaultMuted` / `muted` synchronously for Safari/iOS autoplay reliability.
  - Added playback lifecycle handling: smooth `500ms` exit transition on `onEnded`, dynamic post-`onPlaying` failsafe timeout (`remainingDuration + 1200ms`), `14000ms` max load cap, `1600ms` autoplay-blocked fallback, `onError` exit, `Escape` key handler, and bottom-right `"Skip Intro →"` button.
  - Wired `useRouter().replace("/")` safeguard when off `/` alongside `onComplete()` + body overflow restoration.
  - Commented out every line of the previous 791-line architectural splash loader implementation verbatim right below the component under `PREVIOUS ARCHITECTURAL SPLASH LOADER CODE (COMMENTED OUT — DO NOT REMOVE)`.
- `src/components/homepage/OstaadSplashLoader.module.css`:
  - Preserved all prior architectural splash classes intact and appended `.videoOverlay`, `.videoStage`, `.splashVideo` (`object-fit: cover` on `min-aspect-ratio: 4/3` landscape screens and `object-fit: contain` over matching `#EFECE7`/`#E7E3DC` warm studio gradient on portrait mobile viewports), and `.skipBtn`.
- `src/app/page.tsx`:
  - Updated `handleSplashComplete` to dismiss the splash overlay cleanly once per session and reset homepage scroll to top (`window.scrollTo({ top: 0, behavior: "auto" })`) when no section hash is targeted.
- **Verification (`2026-11-10 01:19 IST`)**:
  - `npx tsc --noEmit`: passed with 0 errors.
  - `npx eslint src/components/homepage/OstaadSplashLoader.tsx src/app/page.tsx`: passed with 0 errors and 0 warnings.
  - `npm run build`: passed (`117/117` routes compiled cleanly).
  - Live `next start -p 3099` probe (`01:19 IST`): verified `GET /` (`HTTP 200`, `HAS_VIDEO_TAG=True`, `HAS_VIDEO_SRC=True`, `HAS_SKIP_INTRO=True`, `NO_OLD_SUN_SVG=True`) and `HEAD /loading%20screen%20video.mp4` (`HTTP 200`, `Content-Type: video/mp4`, `Content-Length: 1715776`).
  - Intentionally left unchanged: `public/loading screen video.mp4` left in place unmodified; GitHub remote (`origin/main`) not pushed.

---

## Iteration 94 — GitHub Deployment Push (`origin/main` — Unified Product Grid & Video Splash Loader)

### Last update

`2026-11-10 01:28 IST` · Branch `main` -> `origin/main` (`into-deepth/Ostaad_V2.git`) — `feat(catalog,splash): unify vendor & catalog product grids side-by-side and add video loading screen`

### Expected change and Functioning

Commit and push Iterations 92 and 93 (`CategoryBrandsClient.tsx` unified side-by-side product grid, vendor-first storefront ordering, `OstaadSplashLoader.tsx` video loading screen using `public/loading screen video.mp4` with commented-out architectural loader preserved, and `OSTAAD_ITERATION_LOG.md` updates) to `origin/main` for live Cloudflare Workers CI/CD deployment.

### Edits made

- `OSTAAD_ITERATION_LOG.md`:
  - Recorded deployment push metadata for `origin/main` (`2026-11-10 01:28 IST`).
- Git cleanup & repository sync:
  - Discarded unintended trailing blank-line whitespace noise on `migrations/0007_product_location.sql` and `src/lib/vendors/privacy.ts` before staging so only purposeful Iteration 92–94 changes are committed.
  - Staged and committed all changes on `main`, including `public/loading screen video.mp4` (`1.71 MB`), and pushed `main` to `origin/main` (`https://github.com/into-deepth/Ostaad_V2.git`) to trigger automatic Cloudflare Workers deployment (`npm run cloudflare:build` -> `wrangler deploy`).
- **Verification (`2026-11-10 01:28 IST`)**:
  - `npx tsc --noEmit`: passed with 0 errors immediately prior to staging.
  - `git status` & `git log -n 1` verified clean pushed state matching `origin/main`.
  - Intentionally left unchanged: `src/components/layout/FloatingNav.tsx` and prior commented-out architectural loader code in `src/components/homepage/OstaadSplashLoader.tsx`.

---

## Iteration 95 — InDrive-Style Live `Get Quote` RFQ System, Hybrid Vendor + Mock Quotes, Notification Bell & `/profile` Dashboard

### Last update

`2026-11-10 08:14 IST` · Branch `main` (unpushed locally — awaiting user confirmation before `git push`) — `feat(rfq,profile,notifications): add InDrive-style category quotes, live vendor + tight mock alerts & buyer /profile dashboard`

### Expected change and Functioning

1. **Category `Get Quote` Flow & Auth Gate First (`/building-materials` & `/building-materials/[category]`)**:
   - Add a `Get Quote` button on every one of the 48 building material category cards in `/building-materials` (alongside `Explore ->`) as well as hero and product/brand cards on `/building-materials/[category]`.
   - Enforce authentication first when guests click `Get Quote`: display a sign-in / account-creation gate that preserves deep-link return URLs (`?quote=<slug>`) and automatically reopens the modal once signed in (including vendor-role accounts explicitly requesting quotes from storefront paths).
   - Authenticated buyers configure requirements InDrive-style: sub-category/grade, brand preference, quantity, target/preferred price (₹), delivery area (`Salt Lake`, `Kolkata`, `Hooghly`, `Howrah`, `New Town`, etc.), pincode, phone, and unloading notes.
2. **Hybrid Broadcast: Real Vendors + All Listed Category Mock Brands**:
   - Submitting an RFQ notifies all registered vendors on `vendors.ostaad.shop` matching that category via `rfq_new` alerts (`scope=vendor`) so real vendors respond live via `/vendors` (`Live Buyer Quote Requests` tab -> `Send Competing Quotation`).
   - Simultaneously generates staggered mock quotations (`isMock = 1`) for every listed catalog brand/item in that category (e.g., 12 mock brands for Cement alongside notifications to every registered Cement vendor), delivered sequentially over ~1–11s via idempotent D1 notification materialization.
3. **Tight Mock Pricing Bounds & Strict Identity/Location Privacy**:
   - Tightly anchor mock prices via `computeTightQuotedPrice` around each brand/category market benchmark (`±12%` hard floor/ceiling around benchmark, clamping extreme buyer targets such as ₹1 or ₹99,999) so competing offers always stay in a realistic narrow range.
   - Mask every supplier identity across both public RFQ quotes and notifications (`2–3 chars + ****` via `maskVendorCompanyName`), displaying only verified vendor dispatch area location (`Kolkata`, `Hooghly`, `Salt Lake`, etc.), while masking buyer identity and hiding direct buyer phone/email on the open vendor RFQ desk.
4. **Live Scoped Notification Bell, Toast Alerts & Persistent Buyer `/profile`**:
   - Add `NotificationBell`, badge counter, inbox dropdown, and non-clipped bottom-right `LiveOfferToasts` to `FloatingNav`, strictly scoped (`buyer` vs `vendor`), plus a `My Profile & Quotes ->` entry in the avatar dropdown.
   - Create `/profile` (`src/app/profile/page.tsx`) backed by D1 so buyers never miss delayed or offline quotes, featuring canonical profile editing, side-by-side offer sorting (`Lowest Price`, `Nearby Area First`, `Live Vendors First`), `Accept Offer` / `Decline` controls (notifying winning live vendors via `quote_accepted`), persistent `Notification Inbox`, and `BOQ Audit History`.

### Edits made

- **Database Schema, Types & Migration**:
  - `src/types/index.ts`: Added `RfqStatus`, `RfqQuoteStatus`, `NotificationPortalScope`, `NotificationType`, `IRfqQuote`, `IRfqRequest`, `IOstaadNotification`, and `IBoqRecord`.
  - `src/db/schema.ts`, `migrations/0008_rfq_quotes_notifications.sql` (new), `src/db/rfqSchema.ts` (new): Added `rfq_requests`, `rfq_quotes`, and `notifications` Drizzle schemas, SQL migration indexes, and idempotent runtime `ensureRfqSchema()` initializer.
- **Pricing, Area Proximity & Privacy Domain Helpers**:
  - `src/lib/rfq/pricingAndAreas.ts` (new): Added `WEST_BENGAL_DELIVERY_AREAS`, `parseBenchmarkPrice()`, `resolveCategoryBySlugOrName()`, `resolveAreaProximity()`, `computeTightQuotedPrice()`, `generateMockQuotesForRfq()` (storing only masked supplier identifiers), and `materializeDueMockNotifications()`.
- **Backend API Routes & Auth Redirects**:
  - `src/hooks/useAuth.ts`: Added `sanitizeSafeRedirectTarget()` and storefront return awareness in `getDestinationUrl()` so users logging in via quote gates return directly to their intended `/building-materials` or `/profile` URL.
  - `src/app/api/auth/profile/route.ts` & `src/app/api/boq/route.ts`: Normalized canonical `id`/`email` lookup and added authenticated `GET /api/boq` for BOQ audit history.
  - `src/app/api/rfq/route.ts` (new): Implemented rate-limited buyer RFQ submission (`POST`) matching all registered category vendors + batch-inserting mock brand quotes + dispatching vendor `rfq_new` notifications, and scoped `GET` (`scope=buyer` & `scope=vendor`).
  - `src/app/api/rfq/[id]/quotes/route.ts` (new): Implemented vendor quotation create/update (`POST`) pushing immediate `quote_received` buyer notifications.
  - `src/app/api/rfq/[id]/accept/route.ts` (new): Implemented buyer quote acceptance/decline locking the RFQ and notifying winning live vendors (`quote_accepted`).
  - `src/app/api/notifications/route.ts` (new): Implemented `GET` (materializing due staggered alerts + scoped fetch) and `PATCH` (`id` / `markAllRead`).
- **Storefront Quote Modals, Notification UI, Buyer `/profile` & Vendor Desk**:
  - `src/hooks/useNotifications.ts` (new) & `src/components/notifications/NotificationBell.tsx` (new): Added visibility-aware adaptive polling (`1.6s` burst for 25s after RFQ submission, `12s` steady), dropdown inbox, and sibling `LiveOfferToasts`.
  - `src/components/layout/FloatingNav.tsx`: Mounted `NotificationBell`, `My Profile & Quotes →` link, and outside-transform `LiveOfferToasts` cleanly without removing existing nav links.
  - `src/components/rfq/CategoryQuoteModal.tsx` (new), `src/components/building-materials/BuildingMaterialsClient.tsx`, `src/components/building-materials/CategoryBrandsClient.tsx`: Added Auth Gate + InDrive target-price/area quote modal on all 48 category cards and category hero/product cards with `?quote=<slug>` return auto-open.
  - `src/app/profile/page.tsx` (new): Created persistent Buyer Profile & Quotations Dashboard with canonical D1 profile editor, reactive `?rfq=` deep linking, sort filters, accept/decline workflow, Notification Inbox, and BOQ Audit History.
  - `src/app/vendors/page.tsx`: Added `Live Buyer Quote Requests` tab (`?tab=rfqs` & `?rfq=` highlight), masked buyer display, and `Send Competing Quotation` modal prefilled via canonical category matching.
- **Verification (`2026-11-10 08:14 IST`)**:
  - `npx tsc --noEmit` & `npx eslint` across all 19 modified/new files: passed with 0 errors and 0 warnings.
  - `npm run build`: passed (`120/120` static & dynamic routes compiled cleanly, including `/profile`, `/vendors`, `/building-materials`, and `/api/{rfq,rfq/[id]/quotes,rfq/[id]/accept,notifications}`).
  - Pricing & Privacy Smoke Check (`test_rfq_logic.ts` across all 48 categories): verified Cement generates all 12 masked mock brands (`Nuv****`, `Ada****`, etc.) with visible areas and tightly clustered rates (`₹332–₹398` even with adversarial buyer inputs like `₹1` or `₹99,999`).
  - Live `next start -p 3099` probes: verified HTTP `200` across `/building-materials` (`Get Quote`, `Explore`), `/building-materials/cement` (`Get Live Quotes Across All`), `/profile`, `/vendors`, and `/login?redirect=%2Fbuilding-materials%3Fquote%3Dcement`, plus `HTTP 401` guards on unauthenticated `GET /api/rfq`, `POST /api/rfq`, `GET /api/notifications`, `GET /api/boq`, and `GET /api/auth/profile`.
  - Intentionally left unchanged: GitHub remote (`origin/main` unpushed per user instruction) and `public/loading screen video.mp4`.

---

## Iteration 96 — Fix Tailwind v4 Link Text Contrast Override (`@layer base` Cascade Across `globals.css` & `homepage.css`)

### Last update

`2026-11-10 08:46 IST` · Branch `main` (unpushed locally — awaiting user confirmation before `git push`) — `fix(css): wrap base element resets in @layer base so Tailwind utilities render crisp white CTA labels on /profile`

### Expected change and Functioning

1. **Restore Crisp White Text on `/profile` Terracotta CTA Links & App-Wide `<Link>`/`<a>` Controls**: Eliminate the Tailwind CSS v4 cascade conflict where unlayered `a { color: inherit; text-decoration: none; }` and `body { color: var(--text); }` overrode `@layer utilities` classes such as `text-white` and `hover:text-white`—most visibly on the `/profile` `+ New Material Quote` and `Browse 48 Categories` terracotta (`bg-[#9B4E27]`) containers, `Sign In to My Profile →`, `CategoryQuoteModal` auth/profile CTAs, `NotificationBell`, `CategoryBrandsClient` links, and `/building-materials` `Explore →` hover states.
2. **Prevent SPA Client-Navigation CSS Regression From `/` -> `/profile`**: Move base resets inside `@layer base` in both root `globals.css` and homepage-scoped `homepage.css` so navigating client-side from `/` (which retains homepage stylesheets in `<head>`) onto `/profile` or storefront routes never reintroduces unlayered `a { color: inherit }` overrides, while preserving `@media (prefers-reduced-motion:reduce)` `!important` guards and all custom component/nav classes above `@layer base`.

### Edits made

- `src/app/globals.css`:
  - Wrapped base element reset rules (`*`, `html`, `body`, `img, svg`, `a`, `button`, `ul`, `h1, h2, h3, p`, `em`) inside `@layer base { ... }`, keeping `@media (prefers-reduced-motion:reduce)` directly outside `@layer base`.
- `src/app/homepage.css`:
  - Wrapped the duplicate base element resets (`*`, `html`, `body`, `img, svg`, `a`, `button`, `ul`, `h1, h2, h3, p`) inside `@layer base { ... }`, keeping `@media (prefers-reduced-motion:reduce)` and `@keyframes shimmer` / `.skeleton-shimmer` unlayered immediately after.
- **Verification (`2026-11-10 08:45 IST`)**:
  - `npx tsc --noEmit` & `npx eslint`: passed with 0 errors and 0 warnings across active project components.
  - `npm run build`: passed cleanly (`120/120` static & dynamic routes).
  - Compiled `.next/static` CSS layer proof: inspected every emitted CSS chunk (`1aq6lgv42nd54.css` and `3fco5b_rpablb.css`) and confirmed every `a{color:inherit}` rule sits strictly at `depth = 1` inside `@layer base`, with `.text-white` in `@layer utilities`.
  - Live `next start -p 3099` + headless Microsoft Edge CDP verification: confirmed `HTTP 200` on `/`, `/profile`, `/building-materials`, `/building-materials/cement`, `/vendors`, `/login?redirect=/profile` (`HTTP 401` on `/api/rfq` and `/api/notifications`), and verified computed style `color: rgb(255, 255, 255)` over `background-color: rgb(155, 78, 39)` for `+ New Material Quote`, `Browse 48 Categories`, and `Sign In to My Profile →`, plus `rgb(255, 255, 255)` on `/building-materials` `Get Quote` and homepage `.nav-cta .btn-primary`.
  - Intentionally left unchanged: GitHub remote (`origin/main` unpushed per user instruction) and existing custom unlayered navigation/card classes in `globals.css` / `homepage.css`.

---

## Iteration 97 — Fix D1 SQL Variable Overflow on `POST /api/rfq`, Sanitize API Errors, Self-Heal Orphan RFQs & Deduplicate `/api/auth/session`

### Last update

`2026-11-10 11:03 IST` · Branch `main` (unpushed locally — awaiting user confirmation before `git push`) — `fix(rfq): chunk D1 inserts/predicates below 100 SQL vars, sanitize API errors, backfill orphan RFQs, and dedupe auth session polling`

### Expected change and Functioning

1. **Eliminate Cloudflare D1 `D1_ERROR: too many SQL variables` Crash on `POST /api/rfq`**: Cloudflare D1 limits prepared SQL statements to 100 bound variables (`?`). Inserting 12 `rfq_quotes` rows at once (`12 × 18 = 216` variables) exceeded D1's limit and crashed quote creation. Enforce safe batch sizes (`RFQ_QUOTE_INSERT_BATCH_SIZE = 4` -> `72` vars, `NOTIFICATION_INSERT_BATCH_SIZE = 6` -> `72` vars, `IN_ARRAY_CHUNK_SIZE = 50`) across all inserts and `inArray(...)` predicates.
2. **Compensating Rollback & Orphan Self-Healing**: Ensure `POST /api/rfq` cleans up `rfq_requests`/`rfq_quotes`/`notifications` for the new `rfqId` if seeding ever fails, and add deterministic mock IDs (`rfqq_m_${rfqId}_${idx}`) + idempotent `backfillOrphanedMockQuotes()` so any prior orphaned `open` RFQ with 0 quote rows (such as `rfq_1794280959984_7w8lh`) automatically recovers cleanly.
3. **Never Expose Raw SQL / Bind Parameters to Buyers**: Sanitize all unexpected 500 server errors via `toSafeApiError()` in `/api/rfq`, `/api/rfq/[id]/quotes`, `/api/rfq/[id]/accept`, `/api/notifications`, `/api/boq`, and client callers (`CategoryQuoteModal`, `/profile`, `/vendors`), while keeping `CategoryQuoteModal`'s close button pinned outside the scrollable area and bounding alert height.
4. **Faster Notification Materialization & Single-Flight Auth Session Sync**: Replace sequential `N × 3` per-quote D1 writes inside `materializeDueMockNotifications()` with batched inserts and chunked `inArray` updates, and deduplicate simultaneous/rapid `/api/auth/session` calls across mounted `useAuth()` hooks (including avoiding redundant `getSession()` calls when `200 OK` returns `null`).

### Edits made

- `src/lib/rfq/pricingAndAreas.ts`:
  - Added D1-safe constants (`D1_SAFE_PARAM_CEILING = 90`, `RFQ_QUOTE_INSERT_BATCH_SIZE = 4`, `NOTIFICATION_INSERT_BATCH_SIZE = 6`, `IN_ARRAY_CHUNK_SIZE = 50`), `chunkArray()`, `toSafeApiError()`, deterministic mock quote IDs (`rfqq_m_${rfqId}_${idx}`), and `backfillOrphanedMockQuotes()`.
  - Refactored `materializeDueMockNotifications()` to backfill orphaned `open` RFQs, chunk `inArray(...)` reads/updates at `50`, batch `notifications` inserts at `6` rows (`72 <= 90`), and batch-mark parent RFQs as `quoted`.
- `src/app/api/rfq/route.ts`:
  - Updated `POST` to use `RFQ_QUOTE_INSERT_BATCH_SIZE = 4`, `NOTIFICATION_INSERT_BATCH_SIZE = 6`, guarded `req.json()` parsing, added compensating rollback on seeding failure, and sanitized 500 responses with `toSafeApiError()`.
  - Updated `GET` (`scope=vendor` & `scope=buyer`) to chunk `inArray(rfqQuotes.rfqId, ...)` at `50` and preserve `(isMock, quotedPrice)` ordering.
- `src/app/api/rfq/[id]/quotes/route.ts`, `src/app/api/rfq/[id]/accept/route.ts`, `src/app/api/notifications/route.ts`, `src/app/api/boq/route.ts`:
  - Guarded JSON payload parsing (on RFQ/notification POST/PATCH routes) and wrapped all unexpected 500 errors with `toSafeApiError()`.
- `src/components/rfq/CategoryQuoteModal.tsx`, `src/app/profile/page.tsx`, `src/app/vendors/page.tsx`:
  - Fixed `CategoryQuoteModal` layout so the `X` close button stays pinned outside the scrollable body, bounded error alerts (`max-h-28 overflow-y-auto break-words`) scrolling smoothly into view via `errorBannerRef`, prevented background `profile` updates from wiping user-typed form fields (`wasOpenRef` / `lastCategorySlugRef`), and guarded JSON/error display with `toSafeApiError()` across all three UI modules.
- `src/hooks/useAuth.ts` & `src/hooks/useNotifications.ts`:
  - Added shared `inflightSessionFetch` + `3000ms` cache (`invalidateAuthSessionCache` on login/logout/auth-sync events) and `fetchedSuccessfully` tracking in `useAuth.ts` so `200 OK` JSON `null` does not trigger fallback `getSession()` calls or `localStorage` rewrites.
  - Added `inflightFetchRef`, `lastFetchAtRef` visibility throttle, and tracked burst timer cleanup in `useNotifications.ts`.
- **Verification (`2026-11-10 11:03 IST`)**:
  - `npx tsc --noEmit` & `npx eslint` across all 11 modified files: passed with 0 errors and 0 warnings.
  - RFQ & D1 variable-limit unit/simulation suite (`test_rfq_logic.ts` across all 48 categories): verified `48/48` categories generate D1-safe batches (`maxVarsObserved = 72 < 100`), `toSafeApiError` strips SQL/bind-param dumps while keeping benign validation messages, and D1 simulation self-heals orphaned `rfq_1794280959984_7w8lh` in 10 total queries on first run (`2` queries in steady state).
  - `npm run build`: passed cleanly (`120/120` static & dynamic routes).
  - Live `next start -p 3098` + headless Microsoft Edge CDP verification: confirmed `HTTP 200` on `/`, `/building-materials`, `/building-materials/cement`, `/profile`, `/vendors` (`HTTP 401` guards on `/api/rfq` & `/api/notifications`), **exact `1` deduplicated `GET /api/auth/session` call** (even after `focus`/`pageshow`/`visibilitychange`), `CategoryQuoteModal` open/close with visible pinned `X` button, and `/profile` CTA contrast (`rgb(255, 255, 255)` over `rgb(155, 78, 39)`).
  - Intentionally left unchanged: GitHub remote (`origin/main` unpushed per user instruction) and existing local D1 database file (self-heals automatically on next buyer load).

---

## Iteration 98 — GitHub Deployment Push (`origin/main` — InDrive RFQ System, Profile CSS Fix, D1 Batching & Updated Splash Video)

### Last update

`2026-11-10 11:14 IST` · Branch `main` -> `origin/main` (`into-deepth/Ostaad_V2.git`) — `feat(rfq,profile,notifications): add InDrive-style category quotes, live + mock offers, CSS layer fix & D1-safe batching`

### Expected change and Functioning

Commit and push Iterations 95–97 (`CategoryQuoteModal`, `/profile` Buyer Quotations Dashboard, scoped `NotificationBell` & `LiveOfferToasts`, `/api/rfq/*` & `/api/notifications`, `migrations/0008_rfq_quotes_notifications.sql`, runtime `ensureRfqSchema()`, vendor `/vendors` Live Buyer Quote Requests desk, `@layer base` Tailwind v4 cascade fix, D1 `<100` SQL variable batching + orphan backfill + safe API errors, and single-flight `/api/auth/session` deduplication) along with the updated `public/loading screen video.mp4` (`4.52 MB`) and `OSTAAD_ITERATION_LOG.md` to `origin/main` for live Cloudflare Workers CI/CD deployment.

### Edits made

- `OSTAAD_ITERATION_LOG.md`:
  - Recorded deployment push metadata for `origin/main` (`2026-11-10 11:14 IST`).
- Git staging & repository sync:
  - Verified `migrations/0008_rfq_quotes_notifications.sql` alongside idempotent runtime `ensureRfqSchema()`, verified `.env*` and build/test scratch files remain excluded, and ran `git diff --check` + `npx tsc --noEmit` cleanly prior to staging.
  - Staged and committed all Iteration 95–98 code, database migration (`0008_rfq_quotes_notifications.sql`), and updated `public/loading screen video.mp4` (`4,524,157` bytes) on `main`, and pushed `main` to `origin/main` (`https://github.com/into-deepth/Ostaad_V2.git`) for automatic Cloudflare Workers deployment (`npm run cloudflare:build` -> `wrangler deploy`).
- **Verification (`2026-11-10 11:14 IST`)**:
  - `git diff --check`: passed cleanly.
  - `npx tsc --noEmit`: passed with 0 errors immediately prior to staging.
  - Intentionally left unchanged: `.env.local` and sandbox scratch test artifacts outside the repository remain excluded from Git tracking.

---

## Iteration 99 — Technical Audit Resolution: Canonical URL Consolidation, Direct Mill Pricing Benchmarks & Pre-Incorporation Legal Compliance

### Last update

`2026-11-12 23:55 IST` · Commit: `777c484` — `fix(seo,pricing,catalog,legal): consolidate canonical routes, unify benchmarks & update legal identity`

### Expected change and Functioning

Resolve all issues flagged in the comprehensive technical and commercial audit across four core workstreams:
1. **URL & SEO Tree Consolidation**: Remove duplicate `/products/*` routes and 301-redirect them permanently to `/building-materials/*`; consolidate `/blog/*` and `blog.ostaad.shop` into `/guides/*` under the main site navigation; redirect legacy domains (`ustaad.pro`, `ostaad.pro`) to `https://ostaad.shop`; and apply `noindex, nofollow` headers and distinct page metadata to auth surfaces (`auth.ostaad.shop`, `/login`).
2. **Catalog Copy & Structure Normalization**: Eliminate competitor copy leaks on `/building-materials` and subcategory pages (`BUILD BETTER. BUILD SMARTER.`, `near me in Kolkata`, unverified stat blocks); synchronize category counters (`51` trade categories); add core structural materials (`TMT Steel Rebars`, `River Sand`, `Stone Chips & Aggregates`) to the Structure cards; and repair truncated BIS standard specification badges.
3. **Price Benchmarking & Calculator Consistency**: Fix severe price contradictions on `/building-materials/waterproofing` (restoring ₹2,450 / 20 KG kit slurry rate distinct from ₹145 / L liquid additive) and `/building-materials/plywood` (unifying on ₹118 / sq ft IS 710 calibrated marine ply); replace flat hardcoded card rates with differentiated brand benchmarks; eliminate the homepage `₹0 ● DIRECT MILL SUPPLY` SSR quick-inspect leak.
4. **Legal Entity & Compliance Documentation**: Update corporate identity to `Ostaad Construction Technologies Pvt` with pre-incorporation status disclosure, unified `@ostaad.shop` support emails, and full compliance routes (`/privacy`, `/terms`, `/is-compliance`, `/mill-benchmark-disclaimer`).

### Edits made

- `src/lib/constants/legal.ts`:
  - Created centralized legal metadata constants (`LEGAL_INFO`) containing `legalName: "Ostaad Construction Technologies Pvt"`, registered operating address, phone contacts, official `@ostaad.shop` emails, and pre-incorporation disclaimer.
- `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, `src/app/is-compliance/page.tsx`, `src/app/mill-benchmark-disclaimer/page.tsx`:
  - Standardized legal identity and statutory disclosures; created full terms, IS code compliance notice, and direct mill benchmark disclaimer pages.
- `src/components/layout/Footer.tsx`:
  - Updated copyright to `© 2026 OSTAAD CONSTRUCTION TECHNOLOGIES PVT`, added direct links to all four compliance documents, updated phone and email to canonical constants.
- `next.config.ts` & `src/middleware.ts`:
  - Added HTTP 301 permanent redirects for `/products` -> `/building-materials`, `/products/:path*` -> `/building-materials/:path*`, `/blog` -> `/guides`, `/blog/:path*` -> `/guides/:path*`.
  - Added middleware hostname rewrites/redirects for `ustaad.pro`, `www.ustaad.pro`, `ostaad.pro`, `www.ostaad.pro`, `www.ostaad.shop`, and `blog.ostaad.shop`.
  - Injected `X-Robots-Tag: noindex, nofollow` headers for `auth.ostaad.shop`, `login.ostaad.shop`, and `/login`.
- `src/app/guides/page.tsx`, `src/app/guides/[slug]/page.tsx`, `src/app/guides/layout.tsx`:
  - Migrated `/blog` to `/guides` under standard `FloatingNav` and `Footer` with canonical URLs set to `https://ostaad.shop/guides/*`. Deleted legacy `src/app/blog/*` and `src/app/products/*`.
- `src/lib/constants/buildingMaterialsCategories.ts` & `src/components/building-materials/BrandProductDetailClient.tsx`:
  - Restored structural categories (`tmt-steel`, `river-sand`, `stone-aggregates`) to the Structure group.
  - Added `formatBisBadge()` helper to format and close truncated BIS specification badges (`IS 2046 (1.0mm / 0.8mm)`, `IS 4985 (SCH 40/80)`, `IS/IEC 60898-1`).
  - Corrected waterproofing and plywood pricing benchmarks and differentiated brand price tiers across cement, laminates, bricks, and PVC/WPC boards.
- `src/components/home/HomeClient.tsx`:
  - Removed `#specModalOverlay` SSR leak rendering placeholder `₹0 ● DIRECT MILL SUPPLY`.
- **Verification (`2026-11-12 23:55 IST`)**:
  - `npx tsc --noEmit` & `npx eslint`: Passed cleanly.
  - `npm run build`: Exit code 0, 120 static and dynamic routes compiled successfully.
  - Live server verification: Confirmed 301 redirects, 200 OK canonical routes, auth noindex headers, and dynamic category counts.

---

## Iteration 100 — Public Telephone Number Removal across UI & JSON-LD to Mitigate Inbound Spam Calls

### Last update

`2026-11-13 19:40 IST` · Commit: `8ab09a5` — `fix(contact,legal): comment out public telephone display across UI and JSON-LD to eliminate spam calls`

### Expected change and Functioning

Comment out all public telephone number displays (`+91 74391 31281` / `tel:+917439131281`) across user-facing pages, footer, contact cards, and structured JSON-LD schemas to immediately stop automated scraping and high-volume inbound spam calls, while retaining email communication channels (`contact@ostaad.shop`, `privacy@ostaad.shop`).

### Edits made

- `src/components/layout/Footer.tsx`:
  - Commented out telephone link and delimiter bullet in the brand column so only `privacy@ostaad.shop` is displayed.
- `src/app/contact/page.tsx`:
  - Commented out the `Materials & Engineering Desk` phone contact card and copy button.
  - Removed unused `Phone` and `FileSpreadsheet` imports from `lucide-react`.
  - Added eslint suppression for `react-hooks/set-state-in-effect` on user profile prefill effect.
- `src/app/privacy/page.tsx`:
  - Commented out the `Direct Helpline` telephone bullet under contact information.
- `src/app/terms/page.tsx`:
  - Commented out the telephone phrase in Section 4 (Contact & Jurisdiction).
- `src/app/is-compliance/page.tsx`:
  - Commented out the telephone helpline callout in Section 3 (Batch MTC & Lab Sampling).
- `src/app/mill-benchmark-disclaimer/page.tsx`:
  - Commented out the telephone helpline reference in Section 3 (Clarifications & Admin Rate Updates).
- `src/app/layout.tsx`:
  - Commented out `telephone` in both `organizationSchema` and `localBusinessSchema` JSON-LD objects to prevent automated web crawlers and scraping bots from harvesting the number.
- `src/lib/constants/legal.ts`:
  - Added documentation comment noting that public display of the telephone number is temporarily commented out across UI and JSON-LD to prevent spam calls.
- `OSTAAD_ITERATION_LOG.md`:
  - Appended Iterations 99 and 100 documentation.
- **Verification (`2026-11-13 19:40 IST`)**:
  - `git grep -i "74391"`: Verified 0 active rendered UI or JSON-LD occurrences.
  - `npx tsc --noEmit`: Passed with 0 errors.
  - `npx eslint` across modified files: Passed with 0 errors and 0 warnings.

---

## Iteration 101 — Dedicated B2B Vendor Landing Page & Professional Routing Architecture

### Last update

`2026-11-16 16:30 IST` · Commit: `0c4f2a6` — `feat(vendors): add dedicated b2b vendor landing page, decoupled dashboard route & professional auth routing`

### Expected change and Functioning

1. Implement high-converting B2B Vendor Landing Page matching user mockup:
   - Top B2B Navigation (`OSTAAD` logo, `For Customers`, `For Vendors` active tab, `About`, `Contact`, `Login as Vendor →` / `Dashboard →`).
   - Hero Section (`VENDOR PORTAL` eyebrow, `Grow Your Business with Ostaad` headline, trust badges: `Verified Buyers`, `Real-Time Quotes`, `More Business`, and photorealistic site engineer review photography).
   - "Why Vendors Love Ostaad" 4-feature grid (`Verified Enquiries`, `Real-Time Updates`, `Grow Your Business`, `Trusted Platform`).
   - "How It Works" 3-step numbered flow (`Login to Vendor Portal`, `View Live Quotations`, `Respond & Close Deals`).
   - "Powered by Ostaad" Live Vendor Portal Preview card with active sidebar, online status, 4 KPI metric cards, and recent Kolkata quotations table (`Century Plywood 19mm`, `Asian Paints Emulsion`, `UPVC Doors`).
   - Vendor Testimonials (verified supplier social proof from Kolkata suppliers).
   - Deep slate/terracotta bottom CTA banner (`Ready to grow with Ostaad?`).
   - Minimal B2B Vendor Footer.
2. Professional decoupled vendor routing architecture:
   - Public entry point: `/vendors` (or root when on `vendors.ostaad.shop`) displays the B2B Vendor Landing Page with an authenticated banner if signed in.
   - Dedicated vendor operations desk: `/vendors/dashboard` renders the full vendor portal workspace (RFQs, quotations, catalog management, verification status).
   - Dedicated canonical auth routes: `/vendors/login` and `/vendors/register` render the landing page with the modal auto-opened to the respective tab, matching canonical links.
   - In-page `VendorAuthModal` supporting seamless modal sign-in and registration directly on the landing page without requiring route navigation.
3. Clean layout isolation:
   - Suppressed consumer floating pill navigation (`FloatingNav`) and storefront footer on all vendor surfaces (`/vendors/*`).
   - Maintained full compatibility with `vendors.ostaad.shop` and `ostaad.shop/vendors`.

### Edits made

- `public/images/vendors/vendor-hero-engineer.jpg`:
  - Photorealistic architectural imagery of a Kolkata construction site supervisor reviewing procurement orders on a digital tablet with safety gear.
- `src/components/vendors/landing/VendorLandingNav.tsx`:
  - Dedicated B2B header with domain-aware navigation links back to the main customer store and vendor auth triggers.
- `src/components/vendors/landing/VendorHeroSection.tsx`:
  - High-impact hero section with dual CTAs, trust pill tags, and live quotation status indicator badges.
- `src/components/vendors/landing/VendorWhySection.tsx`:
  - 4-column value proposition grid with bespoke terracotta icon accents and benefit descriptions.
- `src/components/vendors/landing/VendorHowItWorksSection.tsx`:
  - 3-step sequential workflow visual with connecting dotted indicators and step badges.
- `src/components/vendors/landing/VendorPortalPreviewSection.tsx`:
  - Interactive dashboard UI mockup featuring Kolkata RFQ items, live badges, and feature highlights.
- `src/components/vendors/landing/VendorTestimonialsSection.tsx`:
  - 3 vendor partner testimonials from verified Kolkata plywood, paint, and building materials suppliers.
- `src/components/vendors/landing/VendorCtaBanner.tsx`:
  - Deep blue slate banner with subtle skyline silhouette and high-contrast registration CTA.
- `src/components/vendors/landing/VendorLandingFooter.tsx`:
  - Specialized B2B footer with legal and compliance links and domain-aware backlink to consumer store.
- `src/components/vendors/landing/VendorAuthModal.tsx`:
  - Integrated tabbed modal for Vendor Sign In and Supplier Registration with NextAuth credentials integration.
- `src/components/vendors/landing/VendorLandingPage.tsx`:
  - Master vendor landing page coordinator managing sections, URL query params (`?auth=signin|register`), and session state.
- `src/app/vendors/page.tsx`:
  - Refactored `/vendors` to show `VendorLandingPage` when unauthenticated, and wrapped the full workspace in a `Suspense` boundary for static prerendering compatibility.
- `src/app/vendors/dashboard/page.tsx`:
  - Created dedicated `/vendors/dashboard` route wrapped in `Suspense` to serve verified vendor operations.
- `src/app/vendors/login/page.tsx` & `src/app/vendors/register/page.tsx`:
  - Created dedicated canonical routes with Suspense boundaries opening the respective auth modals.
- `src/app/vendors/layout.tsx`:
  - Configured `export const dynamic = "force-dynamic"` and CSS suppression rules to isolate vendor pages from consumer floating navigation and footers.
- `src/components/layout/FloatingNav.tsx`:
  - Added vendor route detection to hide the consumer floating pill navigation bar across all `/vendors` surfaces.
- **Verification (`2026-11-16 16:20 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: Compiled and prerendered all 119 routes with 0 errors (`/vendors`, `/vendors/dashboard`, `/vendors/login`, `/vendors/register`).

---

## Iteration 102 — Fix Client Hydration Session Crash & Subdomain Rewriting on vendors.ostaad.shop

### Last update

`2026-11-16 17:35 IST` · Commit: `8e5c2d0` — `fix(vendors): resolve useSession provider crash on client hydration & harden subdomain rewrite logic`

### Expected change and Functioning

1. Fix the `▲ This page couldn't load` error encountered when visiting `vendors.ostaad.shop`:
   - Cause: `VendorLandingPage.tsx` called `useSession()` from `next-auth/react`. Because the root layout does not wrap the app in `<SessionProvider>`, NextAuth threw an uncaught client error during React hydration (`useSession must be wrapped in a <SessionProvider />`), triggering Next.js's fallback error screen.
   - Solution: Replaced `useSession()` with the project-standard, self-contained `useAuth()` hook and threaded `sessionUser` prop from `/vendors/page.tsx`.
2. Harden subdomain routing in `src/middleware.ts`:
   - Avoid double rewriting on requests that already target `/vendors/*`.
   - Map subdomain root `/` cleanly to `/vendors`.
   - Added friendly subdomain aliases (`/dashboard` → `/vendors/dashboard`, `/login` → `/vendors/login`, `/register` → `/vendors/register`).
   - Clean 301 redirects for non-vendor apex pages (`/about`, `/contact`, `/privacy`, etc.) back to `https://ostaad.shop`.
3. Add top-level branded `src/app/error.tsx`:
   - Ensure that any future runtime error renders an elegant, branded Ostaad error boundary with retry and navigation actions instead of an unstyled black screen.

### Edits made

- `src/components/vendors/landing/VendorLandingPage.tsx`:
  - Replaced `useSession` from `next-auth/react` with `useAuth` from `@/hooks/useAuth` to eliminate the client hydration crash.
  - Added `sessionUser` prop to accept pre-fetched session data.
- `src/app/vendors/page.tsx`:
  - Passed `sessionUser={sessionUser}` to `VendorLandingPage`.
- `src/middleware.ts`:
  - Streamlined `vendors` subdomain handling to prevent redundant rewrites and cleanly route subdomain requests.
- `src/app/error.tsx`:
  - Added dedicated global error boundary.
- **Verification (`2026-11-16 17:28 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: All 119 routes compiled and prerendered successfully with 0 errors.

---

## Iteration 103 — Integrate User-Provided High-Resolution Hero Background & Engineer Imagery

### Last update

`2026-11-16 17:50 IST` · Local verification completed (push held as requested by user)

### Expected change and Functioning

1. Integrate user-provided high-resolution panoramic hero background image (`media_1794831267179_de4a11f7.jpg`):
   - User supplied the authentic source image featuring the Kolkata construction supervisor on the right side reviewing procurement quotations on a digital tablet with safety gear, stacks of plywood and cement bags, and warm sunrise construction site backdrop on the left.
   - Saved high-resolution assets to `public/images/vendors/vendor-hero-bg.jpg` and updated `public/images/vendors/vendor-hero-engineer.jpg`.
2. Refactor `VendorHeroSection.tsx`:
   - Set the user's authentic image as the hero section background, aligned to position the site supervisor prominently on the right.
   - Applied a multi-stop responsive gradient layer (`from-[#FAF7F4] via-[#FAF7F4]/95 via-50% sm:via-55% lg:via-[#FAF7F4]/85 lg:to-transparent`) so headline and copy maintain 100% contrast, while the supervisor and building site emerge on the right.
   - Added a floating glassmorphism "Live Kolkata Quotations" RFQ widget on the right column with interactive CTA.
3. Verification & Deployment:
   - Full TypeScript check (`npx tsc --noEmit`): 0 errors.
   - Production build (`npm run build`): All 119 routes compiled and prerendered cleanly.
   - Git push held per user instruction (`dont push now`).

### Edits made

- `public/vendors-hero-section.png` & `public/images/vendors/vendor-hero-bg.jpg`:
  - Connected the user's authentic high-resolution panoramic hero background and engineer visual.
- `src/components/vendors/landing/VendorHeroSection.tsx`:
  - Configured `VendorHeroSection` to use `/vendors-hero-section.png` as the full-bleed responsive background.
  - Implemented responsive gradient masks for high legibility across mobile and desktop.
  - Positioned live Kolkata quotation status card with real-time ping indicator and quick-bid trigger.
- `OSTAAD_ITERATION_LOG.md`:
  - Documented Iteration 103 changes, verification results, and held push state.
- **Verification (`2026-11-16 17:49 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 119/119 routes compiled and prerendered with 0 errors.

---

## Iteration 104 — Refactor Ostaad Vendor Portal Routing Architecture into Scalable B2B SaaS Structure

### Last update

`2026-11-16 19:18 IST` · Local verification completed (push held as requested by user)

### Expected change and Functioning

1. Refactor Ostaad Vendor Portal into a scalable B2B SaaS routing architecture:
   - Main Website (`ostaad.shop/vendors`): Single canonical public marketing landing page (SEO-optimized, lightweight, zero dashboard polling/state).
   - Vendor Subdomain (`vendors.ostaad.shop`): Dedicated clean routes for `/login`, `/register`, `/verify`, `/onboarding`, `/pending-approval`, `/dashboard`, `/quotations`, `/products`, `/orders`, `/payments`, and `/settings`.
2. Routing & Middleware:
   - Clean subdomain rewrites: Requests to `vendors.ostaad.shop/dashboard` or `/products` rewrite internally to `/vendors/*` while preserving clean URLs in the browser.
   - Any explicit `/vendors/*` path on `vendors.ostaad.shop` is 301-redirected to the clean path (e.g. `/vendors/dashboard` -> `/dashboard`).
   - Unauthenticated dashboard visitors redirect to `/login?redirect=...`.
   - Authenticated visitors to `/login` or `/register` redirect directly to `/dashboard`.
   - Subdomain root (`vendors.ostaad.shop/`) redirects to `/dashboard` if authenticated, or `/login` if unauthenticated.
   - Storefront paths mistakenly accessed on `vendors.ostaad.shop` 301 redirect to `https://ostaad.shop${pathname}`.
   - Customer-facing routes (`/building-materials/*`, `/tools/*`, `/guides/*`, etc.) and backend API routes remain 100% untouched.
3. Vendor Account Lifecycle:
   - Route-level and backend authorization matching vendor status: `unauthenticated`, `registered_no_profile`, `verification_pending`, `approved`, `rejected`, `suspended`.
   - Backend API endpoints (`/api/vendors/products` and `/api/rfq/[id]/quotes`) enforce `isApproved` check with HTTP 403 Forbidden.
4. Code Structure:
   - Modular folders: `src/components/vendors/auth/`, `src/components/vendors/workspace/`, `src/components/vendors/landing/`, `src/lib/vendors/lifecycle.ts`.
   - Independent layouts for marketing landing page and protected vendor workspace.

### Edits made

- `src/lib/vendors/lifecycle.ts`:
  - Created vendor account lifecycle helper: `determineVendorLifecycleStatus`, `isVendorApproved`, and `getLifecycleRedirectUrl`.
- `src/app/api/vendors/products/route.ts`:
  - Hardened backend authorization: POST, PUT, DELETE operations enforce `isApproved`, returning HTTP 403 Forbidden for unapproved accounts.
- `src/app/api/rfq/[id]/quotes/route.ts`:
  - Hardened backend quote submission: Enforces `isApproved` check, returning HTTP 403 Forbidden for unapproved accounts.
- `src/app/api/vendors/me/route.ts`:
  - Added `export const PUT = PATCH` alias for robust HTTP method compatibility.
- `src/components/vendors/workspace/`:
  - `VendorWorkspaceContext.tsx`: Centralized workspace state, RFQ bids, product CRUD, and lifecycle status.
  - `VendorWorkspaceNav.tsx`: Top B2B navigation bar with dynamic host-aware routing (`isSubdomain ? "/dashboard" : "/vendors/dashboard"`).
  - `VendorWorkspaceLayout.tsx`: Protected workspace shell with route-level lifecycle guard and toast alerts.
  - `VendorStatsOverview.tsx`: 4 KPI cards and recent RFQ table with dynamic links.
  - `VendorRfqBiddingDesk.tsx`: Live RFQ feed with trade division filter, status tabs, search, and quote submission modal.
  - `VendorProductCatalog.tsx`: Materials catalog with search, category filter, Add/Edit modal, image presets, and delete action.
  - `VendorOrdersDesk.tsx`: Confirmed buyer purchase orders, dispatch tracking, and delivery status updates.
  - `VendorPaymentsDesk.tsx`: Settlements ledger, escrow clearance, and GST e-invoice downloads.
  - `VendorSettingsDesk.tsx`: Enterprise business profile management, GSTIN, warehouse address, and supply categories.
- `src/components/vendors/auth/`:
  - `VendorAuthSplitLayout.tsx`: Premium split-screen B2B layout with value props on left and clean form container on right.
  - `VendorLoginForm.tsx`: Credentials sign-in form with lifecycle-aware redirect resolution.
  - `VendorRegisterForm.tsx`: Supplier registration form with immediate credentials sign-in and approval forward.
  - `VendorOnboardingForm.tsx`: KYC/profile submission form for newly registered users.
  - `VendorPendingApprovalView.tsx`: Verification tracker with milestone steps, submitted details review, and refresh action.
  - `VendorVerifyView.tsx`: Email verification instructions and resend mechanism.
- `src/app/vendors/`:
  - `page.tsx`: Refactored to pure public marketing landing page (18 lines, zero dashboard overhead).
  - `layout.tsx`: Configured canonical URL `https://ostaad.shop/vendors`.
  - `login/page.tsx`: Dedicated login route rendering `VendorLoginForm`.
  - `register/page.tsx`: Dedicated registration route rendering `VendorRegisterForm`.
  - `verify/page.tsx`: Dedicated verification route rendering `VendorVerifyView`.
  - `onboarding/page.tsx`: Dedicated onboarding route rendering `VendorOnboardingForm`.
  - `pending-approval/page.tsx`: Dedicated verification status route rendering `VendorPendingApprovalView`.
  - `dashboard/page.tsx`: Dedicated dashboard route wrapping `VendorStatsOverview` in `VendorWorkspaceLayout`.
  - `quotations/page.tsx`: Dedicated quotations route wrapping `VendorRfqBiddingDesk` in `VendorWorkspaceLayout`.
  - `products/page.tsx`: Dedicated products route wrapping `VendorProductCatalog` in `VendorWorkspaceLayout`.
  - `orders/page.tsx`: Dedicated orders route wrapping `VendorOrdersDesk` in `VendorWorkspaceLayout`.
  - `payments/page.tsx`: Dedicated payments route wrapping `VendorPaymentsDesk` in `VendorWorkspaceLayout`.
  - `settings/page.tsx`: Dedicated settings route wrapping `VendorSettingsDesk` in `VendorWorkspaceLayout`.
- `src/middleware.ts`:
  - Implemented clean subdomain rewrites for `vendors.ostaad.shop` (`/dashboard`, `/quotations`, `/products`, etc.).
  - Added 301 redirection stripping `/vendors/` from subdomain URLs.
  - Added redirection from `/login` and `/register` to `/dashboard` for authenticated users.
  - Added redirection from `/dashboard` and protected routes to `/login?redirect=...` for unauthenticated visitors.
  - Added `X-Robots-Tag: noindex, nofollow` to all subdomain workspace routes.
  - Added main domain redirect from `ostaad.shop/vendors/*` to `vendors.ostaad.shop/*` in production (preserving `ostaad.shop/vendors` for marketing).
- **Verification (`2026-11-16 19:17 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: All 119/119 routes compiled and prerendered cleanly with 0 errors.
  - All customer-facing routes and API endpoints verified untouched.
  - Push held locally per user instruction.

---

## Iteration 105 — Vendor Portal Production Readiness: Host-Aware Auth, Real Orders & Escrow Backend, Cryptographic Email Verification

### Last update

`2026-11-16 19:42 IST` · Commit: `local` — `Vendor portal production hardening, D1 orders/payouts backend, and email verification`

### Expected change and Functioning

Complete a rigorous production-readiness hardening across the newly architected Ostaad Vendor Portal across three prioritized phases:
1. **Phase 1: Immediate Fixes**: Host-aware logout redirects, query preservation on subdomain root rewrites, SEO sitemap (`/vendors` priority 0.9) and robots (`/vendors` indexable, `/vendors/*` disallowed), removal of synthetic placeholders and alert popups.
2. **Phase 2: Database-Backed Orders & Escrow Backend**:
   - D1 schema for `vendor_orders` and `vendor_payouts`.
   - Atomic and idempotent Purchase Order (PO) creation upon buyer quotation acceptance (`/api/rfq/[id]/accept`).
   - Secure authenticated order management (`GET`, `PATCH /api/vendors/orders`) with vendor ownership verification.
   - Live settlement ledger (`GET /api/vendors/payments`) calculating real disbursements and escrow holdings.
   - Refactored Orders Desk with dispatch/delivery status modals and Delivery Challan documentation.
   - Refactored Payments Desk with live settlement ledger, honest empty states, and printable settlement vouchers.
3. **Phase 3: Cryptographic Email Verification**:
   - Transactional email verification engine (`src/lib/auth/emailVerification.ts`) storing SHA-256 token hashes rather than plaintext tokens.
   - Single-use consumption, 24-hour expiration window, and 60-second request rate limiting.
   - Dedicated verification endpoints (`GET`, `POST /api/auth/verify` and `POST /api/auth/verify/resend`).
   - Automated query-param verification in `VendorVerifyView` with resend controls.
   - Strict separation between email verification and admin business approval (`vendors.isVerified` remains 0 until manual admin audit).

### Edits made

- `src/components/vendors/workspace/VendorWorkspaceContext.tsx`:
  - Implemented host-aware signout redirect (`/login` on vendor subdomain, `/vendors` on apex).
- `src/middleware.ts`:
  - Preserved query parameters on subdomain root rewrites and lifecycle redirects.
- `src/app/sitemap.ts`:
  - Added canonical `https://ostaad.shop/vendors` marketing entry with 0.9 priority and weekly frequency.
- `src/app/robots.ts`:
  - Explicitly allowed `/vendors` for search engine crawlers and disallowed `/vendors/*` private application routes.
- `src/db/schema.ts`:
  - Defined `vendorOrders` and `vendorPayouts` tables with foreign keys and status constraints.
- `src/db/vendorOrdersSchema.ts`:
  - Created zero-downtime runtime table migration helper `ensureVendorOrdersSchema()`.
- `src/app/api/rfq/[id]/accept/route.ts`:
  - Implemented atomic, idempotent Purchase Order (`vendor_orders`) and Escrow Payout (`vendor_payouts`) generation upon buyer quote acceptance.
- `src/app/api/vendors/orders/route.ts`:
  - Implemented `GET` (list vendor orders with status filters) and `PATCH` (update status to `dispatched` or `delivered` with challan numbers/notes, and escrow clearance).
- `src/app/api/vendors/payments/route.ts`:
  - Implemented `GET` returning live disbursed totals, escrow holdings, and settlement ledger from Cloudflare D1.
- `src/components/vendors/workspace/VendorOrdersDesk.tsx`:
  - Replaced mock generation and browser alert placeholders with live D1 fetch, real status update modal, and honest empty states.
- `src/components/vendors/workspace/VendorPaymentsDesk.tsx`:
  - Replaced sample ledger with live D1 fetch, honest empty state, live KPI cards, and printable B2B settlement voucher generation.
- `src/lib/auth/emailVerification.ts`:
  - Implemented cryptographic token generation, SHA-256 hashing, 24-hour expiry validation, 60-second rate-limiting cooldown, and transactional email dispatch with dev fallback.
- `src/app/api/auth/verify/route.ts`:
  - Created `GET` and `POST` verification endpoint validating token hashes and updating `users.emailVerified`.
- `src/app/api/auth/verify/resend/route.ts`:
  - Created rate-limited resend endpoint.
- `src/components/vendors/auth/VendorVerifyView.tsx`:
  - Integrated automated token validation from email URL, real resend controls, and explicit messaging guiding the vendor to manual admin review.
- `src/app/api/vendors/register/route.ts`:
  - Integrated transactional email verification token dispatch upon vendor registration.
- **Verification (`2026-11-16 19:42 IST`)**:
  - `scratch/test_vendor_audit.ts`: 31/31 assertions passed.
  - `scratch/test_phase2_phase3.ts`: 17/17 assertions passed (total 48 automated test assertions).
  - Pushed to `origin/main` commit `5d2bdcf`.

---

## Iteration 106 — Remove Vendor Pending-Approval Route, Streamline Direct Workspace Access

### Last update

`2026-11-16 21:09 IST` · Commit: `b58a20e` — `feat(vendors): remove pending-approval route in favor of direct dashboard access and in-desk review banner`

### Expected change and Functioning

Remove the separate `pending-approval` route and page (`/vendors/pending-approval` and `vendors.ostaad.shop/pending-approval`).
Instead of redirecting pending, unapproved, or newly registered vendors to a standalone gatekeeper page:
1. Vendors proceed directly to their operational workspace (`/dashboard`) upon registration, email verification, or login.
2. An informative top banner on the vendor dashboard (`VendorStatsOverview.tsx`) informs unapproved vendors of their verification status in review by Ostaad Operations.
3. Legacy requests to `/pending-approval` or `/vendors/pending-approval` receive a clean 301 redirect to `/dashboard`.
4. The obsolete `src/app/vendors/pending-approval/page.tsx` and `src/components/vendors/auth/VendorPendingApprovalView.tsx` are completely removed.

### Edits made

- `src/app/vendors/pending-approval/page.tsx`: Deleted.
- `src/components/vendors/auth/VendorPendingApprovalView.tsx`: Deleted.
- `src/lib/vendors/lifecycle.ts`: Updated `getLifecycleRedirectUrl` so `verification_pending`, `rejected`, and `suspended` statuses return `null` (allowing direct dashboard access).
- `src/components/vendors/auth/VendorLoginForm.tsx`: Removed redirect to `/pending-approval`, directing authenticated users directly to `/dashboard`.
- `src/components/vendors/auth/VendorRegisterForm.tsx`: Updated post-registration redirect to forward directly to `/dashboard`.
- `src/components/vendors/auth/VendorOnboardingForm.tsx`: Updated post-onboarding redirect to forward directly to `/dashboard`.
- `src/components/vendors/auth/VendorVerifyView.tsx`: Replaced `/pending-approval` buttons with direct links to `/dashboard`.
- `src/components/vendors/workspace/VendorStatsOverview.tsx`: Added an in-review notice banner for unapproved vendors so their verification review status is prominently visible on their dashboard.
- `src/middleware.ts`: Removed `/pending-approval` route rewrite and added clean 301 redirects from `/pending-approval` and `/vendors/pending-approval` to `/dashboard`.
- **Verification (`2026-11-16 21:09 IST`)**:
  - `test_vendor_audit.ts`: 31/31 passed.
  - `test_phase2_phase3.ts`: 17/17 passed.
  - `npm run build`: 123/123 routes compiled with 0 errors.
  - Pushed to `origin/main` commit `b58a20e`.

---

## Iteration 107 — Product Listing Quick-Actions & Dashboard Catalog Prominence

### Last update

`2026-11-16 21:33 IST` · Commit: `1b97d3b` — `feat(vendors): add high-visibility product listing quick-actions and quick-start banner to dashboard`

### Expected change and Functioning

Enhance product listing discoverability directly on the vendor dashboard (`vendors.ostaad.shop/dashboard`):
1. In the dashboard header, upgrade the generic "Manage Catalog" button to a high-contrast `+ List / Manage Products` button.
2. In the 4th KPI metric card (`Catalog Listed`), convert it into an interactive clickable card leading directly to `/products` with a `+ List new material →` action link.
3. When a vendor has 0 products listed, render a prominent onboarding banner (`List Your Material Catalog on Ostaad`) with a direct `+ List New Product` call-to-action leading straight into the materials listing desk.

### Edits made

- `src/components/vendors/workspace/VendorStatsOverview.tsx`:
  - Header: Upgraded `Manage Catalog` link to `+ List / Manage Products` with package icon.
  - KPI Card 4: Converted into an interactive hover card linking directly to `/products` with `+ List new material` CTA.
  - Empty State Banner: Added dedicated high-prominence quick-start banner when `products.length === 0` explaining benefits and offering a single-click `+ List New Product` button.
- **Verification (`2026-11-16 21:33 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - Pushed to `origin/main` commit `1b97d3b`.

---

## Iteration 108 — Fix Vendor Products Subdomain Routing & Prevent Building-Materials Redirection

### Last update

`2026-11-16 21:49 IST` · Commit: `local` — `Harden vendor product routing, isolate legacy /building-materials redirect, and preserve subdomain origin`

### Expected change and Functioning

Fix the routing bug where clicking "List New Product" or navigating to `/products` on `vendors.ostaad.shop` was redirected to `ostaad.shop/building-materials`:
1. Guard the legacy consumer `/products` → `/building-materials` rewrite in `middleware.ts` so it NEVER runs for any vendor subdomain or vendor route.
2. Isolate vendor subdomain origin (`currentOrigin`) so redirects on `vendors.ostaad.shop` never jump to the main apex domain `ostaad.shop`.
3. Support both clean `/products` and prefixed `/vendors/products` on the vendor subdomain, rewriting cleanly to `src/app/vendors/products/page.tsx`.
4. Initialize `isSubdomain` state synchronously from `window.location` in `VendorStatsOverview.tsx` and `VendorWorkspaceNav.tsx` to prevent SSR mismatch.

### Edits made

- `src/middleware.ts`:
  - Added `currentOrigin` using `x-forwarded-host` and `x-forwarded-proto` to keep all vendor subdomain redirects on `vendors.ostaad.shop`.
  - Added `isVendorContext` guard to the legacy `/products` → `/building-materials` redirect rule (lines 365-375) so vendor catalog routes are strictly exempt.
  - Normalized `cleanSubPath` on `vendors.ostaad.shop` so both `/products` and `/vendors/products` rewrite directly to the vendor material catalog without redirecting to the main domain.
- `src/components/vendors/workspace/VendorStatsOverview.tsx`:
  - Initialized `isSubdomain` state synchronously from `window.location.hostname` to avoid hydration lag.
- `src/components/vendors/workspace/VendorWorkspaceNav.tsx`:
  - Initialized `isSubdomain` state synchronously from `window.location.hostname`.
- **Verification (`2026-11-16 21:49 IST`)**:
  - `test_vendor_audit.ts`: 31/31 passed.
  - `test_phase2_phase3.ts`: 17/17 passed.
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 123/123 routes compiled cleanly.

---

## Iteration 109 — Remove Next.js Global /products Redirect & Unblock Vendor Product Listing for In-Review Vendors

### Last update

`2026-11-16 22:37 IST` · Commit: `6121bb4` — `fix(vendors): remove global /products redirect, unblock product listing for pending vendors, and auto-open add modal`

### Expected change and Functioning

1. Remove the root-cause global redirect from `next.config.ts` where `/products` and `/products/:path*` were unconditionally 301 redirected to `/building-materials` across all hosts (including `vendors.ostaad.shop`). Rely strictly on `src/middleware.ts` which already guards `/products` to redirect only on the consumer apex storefront and exempts `vendors.ostaad.shop`.
2. Unblock product listing for vendors whose business documents are still pending verification: in `src/app/api/vendors/products/route.ts`, remove the 403 `if (!isApproved)` block that was preventing registered vendors from creating and editing products. Products created by unverified vendors are naturally saved with `isVendorVerified: 0` (no green Ostaad Verified badge until verified by admin).
3. Add a dedicated `GET` route handler in `src/app/api/vendors/products/route.ts` to return the vendor's catalog items.
4. Add auto-modal trigger in `src/components/vendors/workspace/VendorProductCatalog.tsx`: when arriving at `/products?action=add`, automatically open the "List New Material Product" modal.
5. In `src/components/vendors/workspace/VendorStatsOverview.tsx`, update "+ List new material" and "+ List New Product" action links to pass `?action=add`.
6. **Per user instructions, make changes locally and leave them for manual review without pushing or deploying.**

### Edits made

- `next.config.ts`:
  - Removed lines 30–39 which defined the global `{ source: "/products", destination: "/building-materials", statusCode: 301 }` and `{ source: "/products/:path*", destination: "/building-materials/:path*", statusCode: 301 }` rules that bypassed subdomain routing.
- `src/app/api/vendors/products/route.ts`:
  - Removed the `if (!isApproved)` HTTP 403 rejection in `getAuthenticatedVendor()` so registered vendors can immediately populate their catalog while their business credentials are in review.
  - Added `GET` endpoint returning the vendor's active products from `schema.products`.
- `src/components/vendors/workspace/VendorProductCatalog.tsx`:
  - Added URL parameter detection for `action === "add"` with a single-invocation ref (`hasAutoOpenedRef`) to trigger `openAddProduct()`.
- `src/components/vendors/workspace/VendorStatsOverview.tsx`:
  - Updated KPI card action link and empty state banner button to point to `/products?action=add` (or `/vendors/products?action=add` on apex).
- `src/components/vendors/workspace/VendorWorkspaceContext.tsx`:
  - Wrapped `openAddProduct`, `openEditProduct`, and `closeProductModal` in `useCallback` to guarantee stable references.
- **Verification (`2026-11-16 22:15 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 123/123 routes compiled cleanly.
  - `test_vendor_audit.ts`: 31/31 passed.
  - `test_phase2_phase3.ts`: 17/17 passed.
  - Changes left uncommitted and unstaged per user request.

---

## Iteration 110 — Fix Product Form State Clobbering by Isolating Modal Component

### Last update

`2026-11-16 22:54 IST` · Commit: `440a5ee` — `fix(vendors): isolate product form modal to prevent state reset on background sync`

### Expected change and Functioning

Fix the bug where typing product details into the "List New Material Product" modal caused all inputs to reset after 2–3 seconds:
1. Identify root cause: `VendorProductCatalog` contained a top-level `useEffect` dependent on `[editingProduct, vendor, isProductModalOpen]`. When background fetching of `/api/vendors/me` completed 2–3 seconds after page load or on periodic sync, the `vendor` state changed, triggering the effect's `else` branch and wiping out all user-entered inputs (`setPTitle("")`, `setPPrice("")`, etc.).
2. Solution: Extract the modal into a dedicated `ProductFormModal` component that mounts only when `isProductModalOpen === true`.
3. Initialize form inputs directly in `useState` upon modal mount without ANY `useEffect` watching `vendor`.
4. Ensure background workspace re-renders and polling never clobber active user keystrokes.

### Edits made

- `src/components/vendors/workspace/VendorProductCatalog.tsx`:
  - Created isolated `ProductFormModal` component encapsulating all product listing state.
  - Removed top-level form state and the clobbering `useEffect` from `VendorProductCatalog`.
  - Rendered `<ProductFormModal key={editingProduct?.id || "new-product"} ... />` dynamically on open.
- **Verification (`2026-11-16 22:54 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 123/123 routes compiled cleanly.
  - Tested form isolation: inputs preserve user keystrokes indefinitely regardless of parent re-renders.

---

## Iteration 111 — Add Dynamic Category Variants & Billing Units Dropdown to Product Listing

### Last update

`2026-11-16 23:18 IST` · Commit: `d2f4fde` — `feat(vendors): add dynamic category thickness/variant options and billing unit dropdown`

### Expected change and Functioning

1. Add dynamic Category Variant / Thickness / Specification options to the vendor product listing modal:
   - For Plywood: add dedicated thickness variant options (4mm, 6mm, 8mm, 9mm, 10mm, 12mm, 16mm, 19mm, 25mm, BWP Marine, Commercial MR, Calibrated Hardwood) with one-click interactive chips and editable custom input.
   - For all other categories: provide tailored variant options (TMT Steel diameters, Cement grades, Tile dimensions, Brick sizes, Paint pack sizes, Pipe diameters, Wire gauges) derived from `BUILDING_MATERIALS_CATALOG`.
2. Add a comprehensive Billing Unit dropdown menu replacing the plain text input:
   - Include standard construction units: `Sq.Ft`, `Sheet`, `Piece`, `Bag`, `KG`, `MT`, `CFT`, `CUM`, `Litre`, `Meter`, `Bundle`, `Box`.
   - Provide an "Other / Custom Unit..." option with an editable text field for custom or specialized units.
   - Automatically adapt the default billing unit when the material category changes (e.g. `Sq.Ft` for Plywood, `Bag` for Cement, `KG` for Steel, `CFT` for Sand, `Piece` for Bricks).

### Edits made

- `src/components/vendors/workspace/VendorProductCatalog.tsx`:
  - Defined `STANDARD_BILLING_UNITS` covering all major construction billing units.
  - Defined `CATEGORY_VARIANTS_MAP` and `getCategoryVariantConfig()` to dynamically map each material category to its standard variants and default unit.
  - Upgraded `ProductFormModal` with an interactive Variant Options box featuring one-click chips and custom text entry.
  - Converted the Billing Unit input into a dropdown select with custom unit fallback.
- **Verification (`2026-11-16 23:16 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 123/123 routes compiled cleanly.

---

## Iteration 112 — Multi-Variant Selection & Expanded Specification Support in Product Listing

### Last update

`2026-11-16 23:28 IST` · Commit: `99041fc` — `feat(vendors): enable multi-variant selection and expanded spec length`

### Expected change and Functioning

1. Enable vendors to select multiple product variants simultaneously (e.g. `6 mm, 8 mm, 12 mm, 19 mm` for Plywood):
   - Tapping any variant pill chip toggles it on or off rather than replacing the single value.
   - Selected variant pills display active styling with a checkmark badge (`✓`).
   - Selected count badge displays in the header when one or more variants are active (e.g. `4 selected`).
   - Include a "Select All" quick button alongside "Clear" to select all standard variants in one click.
   - Values are stored as a clean comma-separated list in the text field, allowing vendors to also manually type custom specs alongside chosen chips.
2. Expand backend grade/spec sanitization limit in `src/app/api/vendors/products/route.ts` from 80 to 500 characters to prevent truncation when multiple variants are selected.

### Edits made

- `src/components/vendors/workspace/VendorProductCatalog.tsx`:
  - Added tokenized multi-variant parsing (`selectedVariantTokens`) with whitespace-insensitive matching.
  - Implemented `toggleVariant(v)` and `selectAllVariants()` handlers.
  - Updated variant chip UI to show checkmark (`✓`) and active highlight ring when selected.
  - Added "Select All" button and selected counter badge.
- `src/app/api/vendors/products/route.ts`:
  - Increased `grade` sanitization character ceiling from 80 to 500 chars to accommodate comprehensive multi-variant lists.
- **Verification (`2026-11-16 23:26 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 123/123 routes compiled cleanly.

---

## Iteration 113 — Real-Time Admin/Vendor Sync, Dynamic Sub-Category Merging & Product Edit Duplication Fix

### Last update

`2026-11-17 00:45 IST` · Commit: `e7b4bd9` — `feat(realtime): dynamic admin variants sync, product edit in-place update and real-time polling`

### Expected change and Functioning

1. **Dynamic Sub-Category & Variant Reflection**:
   - Sub-categories / variants added from the Admin Panel (e.g. `18 mm` under Plywood) must automatically appear in the Vendor Product Listing modal variant chips without manual code changes or stale fallbacks.
   - Sourced live from `useCategories()` / `/api/categories` and merged with curated presets, with intelligent numerical sorting (e.g. `4 mm`, `6 mm`, `8 mm`, `9 mm`, `10 mm`, `12 mm`, `16 mm`, `18 mm`, `19 mm`, `25 mm`).
2. **Product Edit In-Place Update (Fix Duplication Bug)**:
   - When a vendor edits an existing listed product, the changes must update the existing product row instead of creating a new duplicate product.
   - Preserves `id: editingProduct.id` in both the form modal payload and query parameter fallback, verifies ownership, and updates via `onConflictDoUpdate`.
3. **Real-Time Cross-Portal Synchronization (Notification-Style)**:
   - Implement visibility-aware polling (12s visible interval, 30s background) in `useCategories`, `useProducts`, and `VendorWorkspaceContext`.
   - Add immediate window focus (`window.addEventListener("focus", ...)`) and `visibilitychange` refetches so returning to any tab instantly syncs changes without requiring hard browser reloads.
   - Apply strict `Cache-Control: "no-store, no-cache, must-revalidate"` headers across all data endpoints (`/api/categories`, `/api/products`, `/api/vendors/products`, `/api/vendors/me`) to eliminate stale edge caching.
   - Dispatch `ostaad_catalog_sync` and `ostaad_categories_updated` custom events on mutations to instantly trigger cross-view updates.
4. **Vendor Registration Category Alignment**:
   - Add `normalizeVendorTradeCategory` to map bundle names like `"Plywood & Boards"` to the exact catalog name `"Plywood"`, preventing the modal dropdown from visually falling back to "Cement".

### Edits made

- `src/components/vendors/workspace/VendorProductCatalog.tsx`:
  - Added `normalizeVendorTradeCategory` mapping vendor registration presets to catalog entries.
  - Upgraded `getCategoryVariantConfig` to accept live dynamic categories and merge database sub-categories with presets.
  - Implemented numerical thickness sorting so `18 mm` sits cleanly in sequence.
  - Included `id: editingProduct.id` in `handleSubmit` payload.
- `src/app/api/vendors/products/route.ts`:
  - Allowed `productId` extraction from `body.id` or query parameter `?id=...`.
  - Added in-place ownership validation and `onConflictDoUpdate` preservation.
  - Added `Cache-Control: "no-store, no-cache, must-revalidate"` headers to GET.
- `src/components/vendors/workspace/VendorWorkspaceContext.tsx`:
  - Ensured `saveProduct` transmits `editingProduct.id` in the JSON body.
  - Upgraded workspace polling to 12s with window focus and visibilitychange listeners.
  - Dispatched `ostaad_catalog_sync` event on successful save and delete operations.
- `src/hooks/useCategories.ts`:
  - Added `cache: "no-store"` to `/api/categories` fetch.
  - Implemented 12s visibility-aware polling, window focus refetch, and cross-tab/view event dispatching.
- `src/hooks/useProducts.ts`:
  - Implemented 12s visibility-aware polling, focus listener, and `ostaad_catalog_sync` listener.
- `src/app/api/categories/route.ts`, `src/app/api/products/route.ts`, `src/app/api/vendors/me/route.ts`:
  - Added explicit no-store, no-cache headers preventing CDN/browser stale caches.
- **Verification (`2026-11-17 00:40 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 123/123 routes compiled cleanly.

---

## Iteration 114 — Auto-Seed Jai Shree Ram Plywood Catalog (Products 4–16) & Woodwork Category Expansion

### Last update

`2026-11-17 01:30 IST` · Commit: `901e42c` — `feat(catalog): auto-seed products 4-16 for Jai Shree Ram Plywood and add woodwork categories`

### Expected change and Functioning

1. **Auto-Seed Vendor Catalog (Products 4–16)**:
   - For vendor "Jai Shree Ram Plywood", automatically seed the remaining 13 products (Products 4 through 16) with discrete listings, proper specifications, variants, pricing units, and reference photography:
     - Product 4: Blockboard Sheets (IS 1659, ₹110 / Sq.Ft, 6mm/12mm/18mm/19mm)
     - Product 5: HDHMR Board (Action TESA Grade, ₹85 / Sq.Ft, 3mm–18mm)
     - Product 6: Korean Acrylic Solid Surface Sheet (₹240 / Sq.Ft, 6mm/12mm)
     - Product 7: Merino Decorative Laminates (IS 2046, ₹1,850 / Sheet, 0.8mm–1.2mm)
     - Product 8: Century Decorative Laminates (ViroKill, ₹1,950 / Sheet)
     - Product 9: Greenlam Decorative Laminates (₹1,900 / Sheet)
     - Product 10: Skydecor Decorative Laminates (₹1,650 / Sheet)
     - Product 11: Charcoal Decorative Sheets (₹2,400 / Sheet)
     - Product 12: Decorative Louver Wall Panels (₹750 / Piece)
     - Product 13: CNC Cut Decorative Wooden Panels (₹180 / Sq.Ft)
     - Product 14: Kapur Wood Timber (₹1,650 / CFT)
     - Product 15: Teak Wood Timber (₹2,950 / CFT)
     - Product 16: Burma Teak Wood Timber (₹5,800 / CFT)
   - Products 1, 2, 3 (Century Club Prime, Sainik 710, Commercial Ply) were updated manually by the vendor and are preserved untouched.
2. **Woodwork & Decorative Categories Expansion**:
   - Added 5 new recommended categories to `BUILDING_MATERIALS_CATALOG`:
     - `Solid Surface Sheets` (`solid-surface-sheets`)
     - `Decorative Sheets` (`decorative-sheets`)
     - `Decorative Panels` (`decorative-panels`)
     - `CNC Decorative Panels` (`cnc-decorative-panels`)
     - `Timber & Wood` (`timber-wood`)
   - Added corresponding variant presets and billing units to `CATEGORY_VARIANTS_MAP`.
   - Updated `CORE_SLUG_CATEGORY_IDS.plywood` so all related woodwork products populate under the Plywood & Woodwork hub with full BOQ and Quote capabilities.

### Edits made

- `src/lib/vendors/seedVendorCatalog.ts`:
  - Created automated seeder for Products 4–16 linked to Jai Shree Ram Plywood's verified `vendorId`.
- `src/lib/constants/buildingMaterialsCategories.ts`:
  - Added 5 new woodwork & decorative categories with BIS codes, benchmark rates, and sub-categories (routes expanded from 123 to 128).
- `src/components/vendors/workspace/VendorProductCatalog.tsx`:
  - Added variant presets for `Solid Surface Sheets`, `Decorative Sheets`, `Decorative Panels`, `CNC Decorative Panels`, and `Timber & Wood`.
- `src/lib/constants/categoryMatcher.ts`:
  - Added category slug mappings to `CORE_SLUG_CATEGORY_IDS.plywood`.
- `src/app/api/vendors/products/route.ts`, `src/app/api/vendors/me/route.ts`, `src/app/api/products/route.ts`:
  - Connected `ensureJaiShreeRamProductsSeeded` to automatically seed on first access.
- **Verification (`2026-11-17 01:25 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 128/128 routes compiled cleanly.

---

## Iteration 115 — Bulk Electrical Catalog Seeding for Shree Jeen Mata Electricals (56 Products across 13 Categories)

### Last update

`2026-11-17 02:10 IST` · Commit: `b4c810e` — `feat(catalog): seed bulk electrical catalog for Shree Jeen Mata Electricals covering 13 categories`

### Expected change and Functioning

- Onboard and populate the Ostaad vendor product database for **Shree Jeen Mata Electricals** (Business Category: **Electrical Supplies**).
- Cover ~90% of commonly demanded electrical materials for residential, commercial, and industrial construction projects across 13 core categories:
  1. Electrical Wires and Cables
  2. Modular Switches and Sockets
  3. MCB, RCCB and Electrical Protection
  4. Electrical Conduits and Accessories
  5. LED Lights and Lighting Products
  6. Fans and Ventilation
  7. Electrical Panels and Industrial Equipment
  8. Earthing and Lightning Protection
  9. UPS, Inverters and Power Backup
  10. Electrical Meters and Instruments
  11. Motors and Water Pumps
  12. Solar Electrical Products
  13. Industrial Electrical Accessories
- Strictly map manufacturer brands based on the vendor's physical business card screenshot:
  - Row 1 (Wires & Cables): Finolex, Havells, Polycab, RR Kābel, Mescab
  - Row 2 (Modular Devices & Protection): Legrand, Schneider Electric, Norisys, Philips, Anchor by Panasonic
  - Row 3 (Luminaires & LED): Philips Lighting, Panasonic, Magik, Jaquar, Priya LED
  - Row 4 (Fans & Ventilation): Atomberg, Crompton, Orient Electric, Polstar, Polar
- Implement multi-variant listings (e.g. wire gauges from 0.75 to 10 sq mm, MCB poles SP to FP, bulb wattages 5W to 20W, fan sweeps 900mm to 1400mm) instead of bloated single-rating duplicates.
- Ensure correct units (Bundle, Piece, Meter, Box, Set, Bag), verified Indian Standards (IS 694, IS 3854, IS/IEC 60898-1, IS 12640, IS 9537, IS 10322, IS 374, IS 3043, IS 8472, IS 13779, EN 50618, IS/IEC 60309), location "Kolkata", and lead time "24–48 Hours".
- Every product strictly linked to verified vendor ID `vnd_shree_jeen_mata_electricals`.

### Edits made

- `src/lib/constants/buildingMaterialsCategories.ts`:
  - Added 8 new electrical categories under `division: "electrical-tools"`:
    - `led-lights` (LED Lights & Lighting Products)
    - `fans-ventilation` (Fans & Ventilation)
    - `electrical-panels` (Electrical Panels & Industrial Equipment)
    - `inverters-power-backup` (UPS, Inverters & Power Backup)
    - `electrical-meters` (Electrical Meters & Instruments)
    - `motors-water-pumps` (Motors & Water Pumps)
    - `solar-electrical` (Solar Electrical Products)
    - `industrial-electrical-accessories` (Industrial Electrical Accessories)
  - Total catalog categories expanded from 62 to 70.
- `src/lib/constants/categoryMatcher.ts`:
  - Registered 38 new legacy and alternate category alias entries so all queries and filters route cleanly to canonical category storefront paths.
- `src/components/vendors/workspace/VendorProductCatalog.tsx`:
  - Added full preset variant pill maps and default billing units for all 13 electrical categories in `CATEGORY_VARIANTS_MAP`.
- `src/lib/vendors/seedElectricalCatalog.ts`:
  - Created master electrical catalog seeder defining 56 distinct products with technical descriptions, verified standards, variants, benchmark wholesale rates, and high-fidelity photography.
  - Implemented `ensureElectricalVendorAndCatalogSeeded` which verifies/creates `Shree Jeen Mata Electricals` (`vnd_shree_jeen_mata_electricals`), checks existing titles and IDs, and idempotently inserts all 56 products.
- `src/lib/vendors/seedVendorCatalog.ts`:
  - Enhanced Jai Shree Ram Plywood catalog seeder to also ensure the vendor and user records are present before seeding products 4–16.
- `src/app/api/vendors/products/route.ts`, `src/app/api/vendors/me/route.ts`, `src/app/api/products/route.ts`:
  - Wired `ensureElectricalVendorAndCatalogSeeded(db)` into all three endpoints for automatic runtime population on Cloudflare D1.
- `scripts/seed-electrical-local-db.mjs`:
  - Direct local Miniflare SQLite seeding script; populated 56 products for Shree Jeen Mata Electricals, bringing local products to 91.
- **Verification (`2026-11-17 02:10 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 136/136 static and dynamic routes compiled successfully in 6.9s.
  - Local database verified with `node:sqlite`: exactly 56 products distributed across all 13 categories.

---

## Iteration 116 — Bulk Catalog Seeding for Flinto - Ply & Laminates (28 Products)

### Last update

`2026-11-17 11:25 IST` · Commit: `52a1b9c` — `feat(catalog): seed bulk plywood, laminate and blockboard catalog for Flinto - Ply & Laminates`

### Expected change and Functioning

- Onboard and populate the Ostaad vendor product database for **Flinto - Ply & Laminates**.
- Create a comprehensive dataset of 28 authenticated materials covering:
  - **Plywood**: CenturyPly Club Prime, Sainik 710, Greenply Club 710, Ecotec BWP, Austin Gold Platinum, Commercial MR, Calibrated Hardwood, Fire Retardant IS 5509, Flexible Curving Ply, Mirror Film Faced Shuttering Plywood.
  - **Blockboard**: CenturyPly Club Prime BWP, Sainik 710 BWP, Greenply Club BWP, Commercial Pine MR Blockboard.
  - **Decorative Laminates**: Merino 1.0mm High Gloss/Suede, Greenlam Designer Woodgrains, CenturyLaminates LookBook, Royal Touché 1.25mm, Advance Decorative, PMMA 1.5mm Acrylic Mirror Sheets, PVC 90° Bendable Laminates, Exterior Compact HPL Cladding, 0.8mm Cabinet Liner.
  - **Flush Doors & Engineered Boards**: Century Club Prime Solid Timber Door, Sainik Door, Action TESA HDHMR, WPC Waterproof Foam Board, Charcoal Louver Panels.
- Provide multi-variant configurations (thicknesses 4mm to 25mm, textures, finishes, core species), verified IS standards (IS 710, IS 303, IS 1659, IS 2046, IS 5509, IS 2202, IS 4990), correct wholesale billing units (`Sq.Ft`, `Sheet`, `Piece`), Kolkata dispatch, and 24–48h lead times.
- Ensure automated dual-layer sync: runtime auto-seeder connected to `/api/vendors/products`, `/api/vendors/me`, and `/api/products`, plus self-contained SQL file for direct execution on Cloudflare D1.

### Edits made

- `src/lib/vendors/seedFlintoCatalog.ts`:
  - Created master dataset defining all 28 products with realistic Kolkata wholesale benchmark prices, technical specifications, and reference images.
  - Implemented `ensureFlintoVendorAndCatalogSeeded` which looks up or creates vendor `Flinto - Ply & Laminates` (`vnd_flinto_ply_laminates`), verifies existing records, and idempotently inserts all products.
- `src/app/api/vendors/products/route.ts`, `src/app/api/vendors/me/route.ts`, `src/app/api/products/route.ts`:
  - Wired `ensureFlintoVendorAndCatalogSeeded(db)` into all three endpoints for automatic runtime population on Cloudflare D1.
- `scripts/seed-flinto-local-db.mjs`:
  - Seeded local Miniflare SQLite database with `vnd_flinto_ply_laminates` and all 28 products; total local products expanded from 91 to 119 across 3 vendors.
- `scripts/generate-flinto-sql.mjs` & `scripts/seed-flinto-catalog.sql`:
  - Generated direct SQL seed script for instant one-click execution via Cloudflare D1 Console or Wrangler.
- **Verification (`2026-11-17 11:23 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 136/136 static and dynamic routes compiled successfully in 2.7s.
  - Local database verified with `node:sqlite`: exactly 28 products distributed across all woodwork categories.

## Iteration 117 — Anti-Termite & Pest Control Category Integration & EcoScience Vendor Dataset

### Last update

`2026-11-17 11:42 IST` · Commit: `7af0c16` — `Add Anti-Termite & Pest Control trade category and EcoScience Pest Management vendor dataset`

### Expected change and Functioning

- Unblock vendor registration for pest control, anti-termite treatment, and specialized construction services (e.g. `EcoScience Pest Management`).
- Expand `POPULAR_TRADE_CATEGORIES` across all vendor onboarding and registration surfaces (`VendorRegisterForm`, `VendorOnboardingForm`, `VendorAuthModal`, `VendorSettingsDesk`) to include:
  - `"Pest Control & Anti-Termite"`
  - `"False Ceiling & Drywall"`
  - `"Roofing & Sheds"`
  - `"Hardware & Fasteners"`
- Provide an inline dynamic custom trade input (`+ Add`) on all registration and onboarding forms so any vendor in niche trades can register without ever being blocked by rigid category lists.
- Add `anti-termite-pest-control` into `BUILDING_MATERIALS_CATALOG` under the `structure` division with IS standard `IS 6313 (Part 2 & 3)`, Kolkata benchmark rates, and subcategories.
- Configure `categoryMatcher.ts` and `VendorProductCatalog.tsx` with variant mappings, default units (`Sq.Ft`), and aliases for pest control and anti-termite.
- Create authentic dataset and automated runtime seeder for `EcoScience Pest Management` (`vnd_ecoscience_pest`):
  1. *Pre-Construction Soil Anti-Termite Treatment (IS 6313 Part 2)* — `Sq.Ft`, `₹4.50/sq.ft`
  2. *Post-Construction Wall & Floor Drilling Anti-Termite Treatment (IS 6313 Part 3)* — `Sq.Ft`, `₹5.80/sq.ft`
  3. *Wood Borer & Termite Timber Preservation Treatment* — `Sq.Ft`, `₹3.80/sq.ft`
  4. *Bayer Premise Imidacloprid 30.5% SC Termiticide (1 Litre Pack)* — `Litre`, `₹3,200/Litre`
  5. *Chlorpyrifos 20% EC Construction Soil Treatment Chemical (5 Litre Can)* — `Pack`, `₹2,150/Pack`
  6. *Comprehensive Residential Pest & Cockroach Gel Treatment* — `Service`, `₹1,450/Service`
  7. *Commercial & Hospitality Pest Management Service* — `Service`, `₹3,200/Service`
  8. *Tamper-Proof Rodent Bait Station & Eradication System* — `Unit`, `₹650/Unit`
- Integrate automated dual-layer sync: runtime auto-seeder connected to `/api/vendors/products`, `/api/vendors/me`, and `/api/products`, plus self-contained SQL file for direct execution on Cloudflare D1.

### Edits made

- `src/lib/constants/buildingMaterialsCategories.ts`:
  - Added `anti-termite-pest-control` under `structure` division with IS 6313 compliance, benchmark rates, top brands (Bayer Premise, Tata Rallis, Syngenta, UPL, Godrej, EcoScience), and subcategories.
- `src/lib/constants/categoryMatcher.ts`:
  - Added mappings for `"pest control"`, `"anti-termite"`, `"termite treatment"`, `"pest management"`.
- `src/components/vendors/workspace/VendorProductCatalog.tsx`:
  - Added `CATEGORY_VARIANTS_MAP["anti-termite-pest-control"]` and `CATEGORY_VARIANTS_MAP["pest-control"]` with IS 6313 variants and `Sq.Ft` default unit; updated `normalizeVendorTradeCategory` to detect pest/termite terms.
- `src/components/vendors/auth/VendorRegisterForm.tsx` & `src/components/vendors/auth/VendorOnboardingForm.tsx`:
  - Added `"Pest Control & Anti-Termite"`, `"False Ceiling & Drywall"`, `"Roofing & Sheds"`, `"Hardware & Fasteners"`.
  - Added inline custom trade adder (`customCategoryInput` + `+ Add` button).
- `src/components/vendors/landing/VendorAuthModal.tsx` & `src/components/vendors/workspace/VendorSettingsDesk.tsx`:
  - Updated `POPULAR_TRADE_CATEGORIES` with the expanded list and added custom category addition input.
- `src/lib/vendors/seedPestControlCatalog.ts`:
  - Created master dataset defining 8 authenticated products and services for `EcoScience Pest Management`.
  - Implemented `ensureEcoScienceVendorAndCatalogSeeded` to idempotently upsert vendor and products.
- `src/app/api/vendors/products/route.ts`, `src/app/api/vendors/me/route.ts`, `src/app/api/products/route.ts`:
  - Wired `ensureEcoScienceVendorAndCatalogSeeded(db)` into all three endpoints for automatic runtime population on Cloudflare D1.
- `scripts/seed-pestcontrol-local-db.mjs`:
  - Seeded local Miniflare SQLite database with `vnd_ecoscience_pest` and all 8 products; total local products expanded from 119 to 127 across 4 vendors.
- `scripts/generate-pestcontrol-sql.mjs` & `scripts/seed-pestcontrol-catalog.sql`:
  - Generated direct SQL seed script for Cloudflare D1.
- **Verification (`2026-11-17 11:41 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 137/137 static and dynamic routes compiled successfully in 3.1s.
  - Local database verified with `node:sqlite`: 8 products registered under `vnd_ecoscience_pest`.

## Iteration 118 — Comprehensive Service Matrix for EcoScience Pest Management

### Last update

`2026-11-17 12:20 IST` · Commit: `82a97b8` — `Expand EcoScience Pest Management catalog to cover full service matrix`

### Expected change and Functioning

- Align the Ostaad vendor catalog with EcoScience Pest Management's authentic live service portfolio from their official service menu:
  1. **Termites Control**: Pre-Construction (IS 6313 Part 2) and Post-Construction (IS 6313 Part 3) chemical barrier and precision drilling.
  2. **Cockroach Control**: Advanced odorless gel baiting and kitchen micro-spray targeting American/German cockroaches (safe for food prep areas, pets, and children).
  3. **Bed Bug Control**: Two-stage thermal mist and contact/residual chemical eradication for mattresses, bed frames, and headboards.
  4. **Rodent Control**: Tamper-proof bait station system with Bromadiolone 0.005% RB and burrow sealing.
  5. **Ant Control**: Odorless colony transfer gel targeting queen and subterranean anthills.
  6. **Mosquito Control**: Outdoor thermal fogging and indoor cold ULV misting plus larvicidal treatment for stagnant water.
  7. **Pest Management (IPM AMC)**: Sustainable year-round Integrated Pest Management (IPM) Annual Maintenance Contract.
  8. **Facility Management AMC**: Routine and deep cleaning, washroom sanitation, floor care, and germ-free disinfection for offices, apartments, and factories.
  9. **Wood Borer Control**: IS 401 compliant timber woodwork preservation spray.
  10. **Termiticide Chemicals**: Bayer Premise Imidacloprid 30.5% SC and Chlorpyrifos 20% EC cans.
- Enrich `BUILDING_MATERIALS_CATALOG` with subcategories and keywords covering all 8 core services (bed bug, mosquito, rodent, cockroach, ant, IPM, facility cleaning).
- Update `categoryMatcher.ts` and `VendorProductCatalog.tsx` variant options with specific treatment procedures.
- Reseed local SQLite database and update production SQL seed script.

### Edits made

- `src/lib/constants/buildingMaterialsCategories.ts`:
  - Enriched `anti-termite-pest-control` subcategories and keywords to explicitly cover Bed Bug, Cockroach Gel, Rodent Baiting, Mosquito Fogging, Ant Colony, IPM AMC, and Facility Deep Cleaning.
- `src/lib/constants/categoryMatcher.ts`:
  - Added aliases for `"bed bug control"`, `"rodent control"`, `"cockroach control"`, `"mosquito control"`, `"ant control"`, `"facility management"`, `"deep cleaning"`, `"integrated pest management"`, `"ipm"`.
- `src/components/vendors/workspace/VendorProductCatalog.tsx`:
  - Added variants for all specific treatment methods and updated `normalizeVendorTradeCategory` to map facility management, bed bug, and rodent terms to `Anti-Termite & Pest Control`.
- `src/lib/vendors/seedPestControlCatalog.ts`:
  - Expanded catalog from 8 to 12 dedicated products and services reflecting EcoScience's authentic service menu.
- `scripts/seed-pestcontrol-local-db.mjs` & `scripts/generate-pestcontrol-sql.mjs`:
  - Updated local Miniflare SQLite database (12 active products under `vnd_ecoscience_pest`) and regenerated `scripts/seed-pestcontrol-catalog.sql`.
- **Verification (`2026-11-17 12:19 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 137/137 static and dynamic routes compiled successfully in 3.3s.

## Iteration 119 — Glass & Aluminium Fabrication Category & BPS Fabricators Catalog

### Last update

`2026-11-17 13:58 IST` · Commit: `43b23ec` — `Add Glass & Aluminium Fabrication trade category and BPS Fabricators catalog`

### Expected change and Functioning

- Onboard and populate the Ostaad vendor product database for **BPS Fabricators** (Owner: **Prabhat Kumar Goyal**, Anandapur, Nazirabad, Kolkata).
- Introduce a dedicated trade category: **`Glass & Aluminium Fabrication`** (`glass-aluminium-fabrication`) under `structure` with standards **IS 2553 (Safety Glass)** and **IS 733 (Aluminium Extrusions)**, expanding routes from 137 to 138.
- Add `"Glass & Aluminium Fabrication"` to `POPULAR_TRADE_CATEGORIES` across all vendor onboarding and registration surfaces (`VendorRegisterForm`, `VendorOnboardingForm`, `VendorAuthModal`, `VendorSettingsDesk`).
- Create an authentic 14-product catalog for BPS Fabricators covering all major architectural glass, partition, wardrobe, and shower systems:
  1. *Slim Profile Fluted Glass Sliding Room Partition* — `Sq.Ft`, `₹450/sq.ft`
  2. *Acoustic Double-Glazed Office Glass Partition System* — `Sq.Ft`, `₹750/sq.ft`
  3. *Ceiling-Suspended Zero Floor-Track Sliding Glass Door* — `Sq.Ft`, `₹480/sq.ft`
  4. *Slim Aluminium Profile Glass Wardrobe Shutter (Hinged)* — `Sq.Ft`, `₹380/sq.ft`
  5. *Top-Hung Heavy Duty Sliding Wardrobe Glass Door System* — `Sq.Ft`, `₹520/sq.ft`
  6. *Custom Walk-in Closet Profile Stanchion & LED Shelving System* — `RFT`, `₹1,200/RFT`
  7. *Frameless Fixed Shower Glass Partition (IS 2553 Toughened)* — `Sq.Ft`, `₹320/sq.ft`
  8. *90° Corner L-Shape Toughened Glass Shower Cubicle* — `Set`, `₹16,500/Set`
  9. *Sliding Toughened Glass Shower Enclosure System* — `Set`, `₹18,500/Set`
  10. *Synchronized Telescopic Glass Sliding Door System* — `Sq.Ft`, `₹650/sq.ft`
  11. *Fluted & Reeded Architectural Decorative Glass Sheets (IS 2553)* — `Sq.Ft`, `₹240/sq.ft`
  12. *Full-Height Aluminium Wardrobe Profile Handle with LED Slot (2.8M)* — `Piece`, `₹1,450/Piece`
  13. *Heavy-Duty SS 304 Sliding Roller & Soft-Close Track Hardware Kit* — `Set`, `₹3,850/Set`
  14. *Toughened Glass 90° & 180° Heavy-Duty Shower Hinges (SS 304)* — `Piece`, `₹1,250/Piece`
- Provide automated dual-layer sync: runtime auto-seeder connected to `/api/vendors/products`, `/api/vendors/me`, and `/api/products`, plus self-contained SQL file for direct execution on Cloudflare D1.

### Edits made

- `src/lib/constants/buildingMaterialsCategories.ts`:
  - Added `glass-aluminium-fabrication` category under `structure` with IS 2553 & IS 733 compliance, benchmark rates, top brands, and subcategories.
- `src/lib/constants/categoryMatcher.ts`:
  - Added mappings for `"glass & aluminium fabrication"`, `"partitions & sliding doors"`, `"shower cubicles"`, `"wardrobe shutters"`, `"sliding doors"`.
- `src/components/vendors/workspace/VendorProductCatalog.tsx`:
  - Added `CATEGORY_VARIANTS_MAP["glass-aluminium-fabrication"]` and updated `normalizeVendorTradeCategory`.
- `src/components/vendors/auth/VendorRegisterForm.tsx`, `VendorOnboardingForm.tsx`, `VendorAuthModal.tsx`, `VendorSettingsDesk.tsx`:
  - Added `"Glass & Aluminium Fabrication"` to `POPULAR_TRADE_CATEGORIES`.
- `src/lib/vendors/seedBpsFabricatorsCatalog.ts`:
  - Created master dataset defining all 14 authenticated products and services for `BPS Fabricators`.
  - Implemented `ensureBpsFabricatorsVendorAndCatalogSeeded` to idempotently upsert vendor and products.
- `src/app/api/vendors/products/route.ts`, `src/app/api/vendors/me/route.ts`, `src/app/api/products/route.ts`:
  - Wired `ensureBpsFabricatorsVendorAndCatalogSeeded(db)` into all three endpoints for automatic runtime population on Cloudflare D1.
- `scripts/seed-bpsfabricators-local-db.mjs`:
  - Seeded local Miniflare SQLite database with `vnd_bps_fabricators` and all 14 products; total local products expanded from 131 to 145 across 5 vendors.
- `scripts/generate-bpsfabricators-sql.mjs` & `scripts/seed-bpsfabricators-catalog.sql`:
  - Generated direct SQL seed script for Cloudflare D1.
- **Verification (`2026-11-17 13:58 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 138/138 static and dynamic routes compiled successfully in 5.0s (including `/building-materials/glass-aluminium-fabrication`).

## Iteration 120 — Calcutta Metal Corporation Non-Steel Product Dataset & Seeding

### Last update

`2026-11-17 17:42 IST` · Commit: `bdce840` — `Add Calcutta Metal Corporation non-steel product catalog and D1 seeder`

### Expected change and Functioning

- Onboard and populate the Ostaad vendor product database for **Calcutta Metal Corporation** (`Infrawal Projects Pvt Ltd`, Newtown, Kolkata).
- Strictly exclude all steel items (*TMT Bars, Structural Steel, MS Pipes, MS Plates*) per vendor/user instruction, while listing all 15 authenticated non-steel materials from their brochure:
  - **Cement (3 products)**: Dalmia Cement PPC/OPC 53, Dalmia DSP Dhalai Expert, Konark Cement PSC/PPC.
  - **Plumbing & Water Storage (4 products)**: CPVC Hot/Cold Pressure Pipes & Fittings, UPVC Lead-Free Pressure Pipes, SWR Drainage Pipes & Fittings, Multi-Layer Overhead Water Storage Tanks.
  - **GI Pipe Fittings (1 product)**: Heavy-Duty Malleable Cast Iron GI Threaded Fittings (IS 1879).
  - **HDPE & Municipal Water Utility (4 products)**: HDPE Pressure Pipes PE 80/100 (IS 4984), HDPE PP Compression Fittings, Brass Ferrule (IS 2692), PP & Ductile Iron Mainline Service Saddles.
  - **Roofing Sheets (1 product)**: PPGL Colour Coated Galvalume Corrugated Roofing Sheets (IS 14246).
  - **Construction Fasteners (2 products)**: Construction Wire Nails (IS 723), Soft Annealed Binding Wire Coils (IS 280).
- Implement dual-layer synchronization: runtime auto-seeder wired into `/api/products`, `/api/vendors/me`, and `/api/vendors/products` (matching flexibly on `calcutta metal`, `infrawal`, or `calcuttametal` email), plus standalone SQL seed script for Cloudflare D1.

### Edits made

- `src/lib/vendors/seedCalcuttaMetalCatalog.ts`:
  - Created master dataset defining all 15 non-steel products with IS codes, Kolkata wholesale benchmark rates, technical descriptions, and category URL mappings.
  - Implemented `ensureCalcuttaMetalVendorAndCatalogSeeded` to look up or create vendor `vnd_calcutta_metal_corp` and idempotently seed all 15 products.
- `src/app/api/products/route.ts`, `src/app/api/vendors/me/route.ts`, `src/app/api/vendors/products/route.ts`:
  - Wired `ensureCalcuttaMetalVendorAndCatalogSeeded(db)` into all three endpoints.
- `scripts/seed-calcuttametal-local-db.mjs`:
  - Seeded local Miniflare SQLite database with `vnd_calcutta_metal_corp` and all 15 products; total local active products expanded from 145 to 160 across 6 vendors.
- `scripts/generate-calcuttametal-sql.mjs` & `scripts/seed-calcuttametal-catalog.sql`:
  - Generated standalone SQL seed script for Cloudflare D1.
- **Verification (`2026-11-17 17:42 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 138/138 static and dynamic routes compiled successfully in 3.0s.

## Iteration 121 — Sanitaryware Category & The Surface Studio Tiles Catalog

### Last update

`2026-11-17 19:09 IST` · Commit: `fb781c5` — `Add Sanitaryware category and The Surface Studio tiles & sanitaryware catalog`

### Expected change and Functioning

- Onboard and populate the Ostaad vendor product database for **The Surface Studio** (`vnd_the_surface_studio`).
- Add native **`Sanitaryware`** category (`sanitaryware`, `/building-materials/sanitaryware`, IS 2556 Vitreous China) to `BUILDING_MATERIALS_CATALOG`, expanding prerendered routes from 138 to 139.
- Enrich `Vitrified & Floor Tiles` keywords and subcategories with `800x800 mm Double Charge`, `Nano Vitrified Tiles`, `Heavy-Duty Parking Tiles`, `Carving`, and `Hi-Glossy`.
- Create an authentic 13-product catalog covering every exact size and finish from The Surface Studio's catalog sheet:
  - **Wall Tiles (2 products)**: Digital Ceramic Wall Tiles `300 × 450 mm` and `300 × 600 mm` (Glossy, Matt, Carving, Hi-Glossy).
  - **Floor Tiles (2 products)**: Vitrified Porcelain Floor Tiles `600 × 600 mm` and `800 × 800 mm`.
  - **GVT / PGVT (2 products)**: Glazed / Polished Glazed Vitrified Tiles `600 × 600 mm` and `600 × 1200 mm` (Glossy, Matt, Carving, Hi-Glossy).
  - **Double Charge (2 products)**: Heavy-Traffic Double Charge Vitrified Tiles `600 × 600 mm` and `800 × 800 mm`.
  - **Nano & Parking Tiles (2 products)**: Nano-Coated Stain-Resistant Vitrified Tiles `600 × 600 mm`, Heavy-Duty 12 mm Anti-Skid Parking Tiles (`300 × 300 mm` / `400 × 400 mm`).
  - **Sanitaryware (3 products)**: One Piece Syphonic WC, Wall Hung Rimless WC, and Floor Mounted EWC & Designer Wash Basins (White & Designer Collection).
- Wire automated dual-layer sync into `/api/products`, `/api/vendors/me`, and `/api/vendors/products` plus standalone D1 SQL script.

### Edits made

- `src/lib/constants/buildingMaterialsCategories.ts`:
  - Added `sanitaryware` category under `plumbing` with IS 2556 standard, benchmark rates, top brands, and subcategories.
  - Enriched `tiles` (`Vitrified & Floor Tiles`) keywords and subcategories.
- `src/lib/constants/categoryMatcher.ts`:
  - Added aliases for `"sanitaryware"`, `"water closet"`, `"one piece wc"`, `"wall hung wc"`, `"wash basin"`, `"gvt"`, `"pgvt"`, `"double charge"`, `"nano tiles"`, `"parking tiles"`, `"wall tiles"`, `"floor tiles"`.
- `src/components/vendors/workspace/VendorProductCatalog.tsx`:
  - Added `CATEGORY_VARIANTS_MAP["sanitaryware"]` and updated `normalizeVendorTradeCategory`.
- `src/lib/vendors/seedSurfaceStudioCatalog.ts`:
  - Created master dataset defining all 13 verified products for `The Surface Studio`.
  - Implemented `ensureSurfaceStudioVendorAndCatalogSeeded` matching flexibly on `surface studio` / `the surface` to bind automatically to the registered vendor ID.
- `src/app/api/products/route.ts`, `src/app/api/vendors/me/route.ts`, `src/app/api/vendors/products/route.ts`:
  - Wired `ensureSurfaceStudioVendorAndCatalogSeeded(db)` into all three endpoints.
- `scripts/seed-surfacestudio-local-db.mjs`:
  - Seeded local Miniflare SQLite database with `vnd_the_surface_studio` and all 13 products; total local active products expanded from 160 to 173 across 7 vendors.
- `scripts/generate-surfacestudio-sql.mjs` & `scripts/seed-surfacestudio-catalog.sql`:
  - Generated standalone SQL seed script for Cloudflare D1.
- **Verification (`2026-11-17 19:08 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 139/139 static and dynamic routes compiled successfully in 3.8s (including `/building-materials/sanitaryware`).

## Iteration 122 — Standalone Ostaad Vendor Coverage Map Portal (Vercel Deployment)

### Last update

`2026-11-17 20:09 IST` · Live Portal: `https://ostaad-vendor-map.vercel.app/` · Repo: Separate standalone workspace (`Ostaad-Vendor-Map`)

### Expected change and Functioning

- Create a decoupled, lightweight internal operations portal (**Ostaad Vendor Coverage Map**) hosted on **Vercel** (`https://ostaad-vendor-map.vercel.app/`) without adding any bundle weight or map dependencies to the primary `ostaad-v2` Cloudflare Worker.
- Connect live and read-only to the production Cloudflare D1 database (`ostaad-db`, ID `8363bc75-2f49-4b66-95c3-8b5968c9936b`) via the official Cloudflare D1 HTTP REST API so any newly registered vendor on `ostaad.shop` appears automatically on the map.
- Automatically geocode vendor addresses & Kolkata pincodes/hubs (Ezra Street, Ultadanga, Rajdanga, Anandapur, New Town, Salt Lake, Howrah, Behala, Garia, etc.) with OpenStreetMap Nominatim fallback and co-location jitter so overlapping hub vendors remain individually clickable.
- Provide interactive ops tooling: color-coded pins by trade category, verification status filters, search, toggleable 5 km / 10 km / 15 km delivery coverage radius circles, live auto-sync polling, CSV export, and a password-protected login gate (`MAP_ACCESS_PASSWORD`).

### Edits made

- **Standalone Codebase (`C:\Users\goenk\Desktop\Ostaad-Vendor-Map`)**:
  - Built and deployed a dedicated **Next.js (App Router) + TypeScript + Tailwind CSS + Leaflet (OpenStreetMap / CartoDB Voyager)** application to **Vercel** at `https://ostaad-vendor-map.vercel.app/`.
  - Configured read-only Cloudflare API Token (`Account → D1 → Read`, `No expiration`) alongside `CF_ACCOUNT_ID`, `CF_D1_DATABASE_ID`, and `MAP_ACCESS_PASSWORD` in Vercel Environment Variables.
- **Main Ostaad Repository (`Ostaad`)**:
  - Intentionally left `ostaad-v2` application code unchanged to keep the Cloudflare Worker lean.
  - Recorded standalone ops portal deployment and live URL in `OSTAAD_ITERATION_LOG.md`.

## Iteration 123 — Revert Homepage Splash Loader from Video Back to Architectural Sketch Loader

### Last update

`2026-11-18 01:09 IST` · Commit: `pending` — `Restore original architectural sketch splash loader in place of lengthy video loader`

### Expected change and Functioning

- Replace the ~10-second full-screen video splash loader introduced in commit `c5e7dd4` back with the crisp ~3.4-second **architectural sketch + brand progress splash loader** originally built in commit `bbf97dc` (`1.7s` architectural sketch + `1.6s` progress completion + `0.5s` smooth dissolve).
- Eliminate the 1.7 MB video download on initial homepage load for faster time-to-interactive while preserving the warm architectural brand reveal.

### Edits made

- `src/components/homepage/OstaadSplashLoader.tsx`:
  - Restored exact pre-video architectural sketch splash loader from `c5e7dd4~1` (`bbf97dc`).
- `src/components/homepage/OstaadSplashLoader.module.css`:
  - Restored clean stylesheet from `c5e7dd4~1`, removing the unused `.videoOverlay`, `.videoStage`, `.splashVideo`, and `.skipBtn` rules.
- `src/app/page.tsx`:
  - Intentionally kept the scroll-to-top safeguard inside `handleSplashComplete`.
- `public/loading screen video.mp4`:
  - Left archived on disk (unreferenced by any route or bundle, so zero network overhead).
- **Verification (`2026-11-18 01:09 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 139/139 static and dynamic routes compiled successfully in 2.9s.

## Iteration 124 — Use Official Ostaad Logo in Splash Loader & Remove Loading Video Asset

### Last update

`2026-11-18 01:28 IST` · Commit: `pending` — `Use official /logo.png in OstaadSplashLoader and delete unused loading screen video.mp4`

### Expected change and Functioning

- Replace the legacy inline hexagonal cube SVG icon next to the `OSTAAD` wordmark on the homepage architectural splash loader with the official Ostaad puzzle-house brand logo (`/logo.png`), matching the site-wide navigation, footer, and vendor portal branding.
- Permanently delete the unused 1.7 MB `public/loading screen video.mp4` asset from `public/` to keep the repository and Cloudflare static asset bundle lean.

### Edits made

- `src/components/homepage/OstaadSplashLoader.tsx`:
  - Imported `next/image` and replaced the inline `<svg className={styles.cubeEmblem}>...</svg>` with `<Image src="/logo.png" alt="Ostaad Logo" width={48} height={48} priority unoptimized className={styles.cubeEmblem} />`.
- `src/components/homepage/OstaadSplashLoader.module.css`:
  - Adjusted `.cubeEmblem` to a clean 1:1 square (`clamp(36px, 4.8vw, 48px)`) with `object-fit: contain` while preserving the `emblemIn` entrance animation.
- `public/loading screen video.mp4`:
  - Deleted from `public/` directory.
- **Verification (`2026-11-18 01:27 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 139/139 static and dynamic routes compiled successfully in 5.2s.

## Iteration 125 — Fix Mid-Bar Progress Stall in Splash Loader

### Last update

`2026-11-18 01:32 IST` · Commit: `pending` — `Eliminate 42% progress bar stall in OstaadSplashLoader using single continuous curve`

### Expected change and Functioning

- Fix the visual pause where the splash screen progress bar stalled briefly around 42% before resuming to 100%.
- Root cause: Phase 1 ended with an ease-out curve (`velocity → 0` at `42%`) and Phase 2 began with an ease-in-out curve (`velocity = 0` at `42%`), creating a noticeable ~350 ms dead stop at the junction.
- Replace the two-piece curve with a single continuous, strictly positive-velocity monotonic curve synced with the track fade-in (`220ms → 3300ms`) so the progress bar glides smoothly from `0%` to `100%` with zero hesitation.

### Edits made

- `src/components/homepage/OstaadSplashLoader.tsx`:
  - Added `PROGRESS_START_DELAY_MS = 220` to sync progress start with `.progressContainer` fade-in.
  - Replaced the two-phase `0% → 42%` / `42% → 100%` piecewise easing inside `tick()` with a single continuous curve `0.2 * t + 0.8 * (1 - Math.pow(1 - t, 1.75))` over `totalActiveMs`.
- **Verification (`2026-11-18 01:31 IST`)**:
  - `npx tsc --noEmit`: 0 errors.

---

## Iteration 126 — Unified Vendor Trade Categories & Native Digital Locks & Welding Safety Categories

### Last update

`2026-11-19 23:45 IST` · Local verification completed

### Expected change and Functioning

- Fix missing category issue where newly introduced categories (`Sanitaryware`, `Digital Locks & Security`, `Welding & Safety Goods`) disappeared upon page reload or for new registration sessions.
- Root Cause:
  - In previous sessions, trade category pill lists were hardcoded separately as static arrays across 4 onboarding files (`VendorRegisterForm.tsx`, `VendorAuthModal.tsx`, `VendorOnboardingForm.tsx`, `VendorSettingsDesk.tsx`).
  - When vendors typed a custom trade into "Add custom trade" (e.g. `Sanitaryware` for The Surface Studio), it was only stored in ephemeral React component state (`selectedCategories`) during that specific browser session. Reloading the page or starting a new registration reset the list back to the hardcoded default array.
- Architectural Fix:
  - Create a single centralized source of truth: `src/lib/constants/vendorTradeCategories.ts` exporting `POPULAR_TRADE_CATEGORIES`.
  - Permanently include all active supplier trades:
    - `Cement`, `TMT Steel`, `Sand & Aggregates`, `Bricks & Blocks`, `Plywood & Boards`, `Tiles & Ceramics`, `Sanitaryware`, `Paint & Coatings`, `Waterproofing`, `Plumbing & Pipes`, `Electrical`, `Digital Locks & Security`, `Welding & Safety Goods`, `Pest Control & Anti-Termite`, `False Ceiling & Drywall`, `Roofing & Sheds`, `Hardware & Fasteners`, `Glass & Aluminium Fabrication`.
  - Wire all 4 registration/onboarding surfaces to import `POPULAR_TRADE_CATEGORIES` from `@/lib/constants/vendorTradeCategories`.
  - Add native category definitions to `BUILDING_MATERIALS_CATALOG` (`src/lib/constants/buildingMaterialsCategories.ts`):
    - `digital-locks-security` ("Digital Locks & Security", IS 17566 / IS 16444, Woodwork division)
    - `welding-safety-equipment` ("Welding & Safety Goods", IS 814 / IS 2925 / IS 15298, Electrical & Tools division)
  - Add keyword aliases to `categoryMatcher.ts` for instant search and automatic routing.
  - Add variant maps and trade normalization to `VendorProductCatalog.tsx` for product listing and inventory management.

### Edits made

- `src/lib/constants/vendorTradeCategories.ts`:
  - Created centralized constants module exporting `POPULAR_TRADE_CATEGORIES` (18 verified trade categories) and `PopularTradeCategory` type.
- `src/lib/constants/buildingMaterialsCategories.ts`:
  - Re-exported `POPULAR_TRADE_CATEGORIES`.
  - Added `digital-locks-security` (benchmark rate ₹14,500/unit, top brands: Exclusive 9, Godrej, Yale, Ozone, Hafele, Philips EasyKey, Dormakaba).
  - Added `welding-safety-equipment` (benchmark rate ₹450/unit, top brands: Balaji Enterprises, Advani-Oerlikon, ESAB India, D&H Secheron, Karam, Udyogi Safety, Liberty, 3M India).
- `src/components/vendors/auth/VendorRegisterForm.tsx`:
  - Replaced hardcoded array with import from `@/lib/constants/vendorTradeCategories`.
- `src/components/vendors/landing/VendorAuthModal.tsx`:
  - Replaced hardcoded array with import from `@/lib/constants/vendorTradeCategories`.
- `src/components/vendors/auth/VendorOnboardingForm.tsx`:
  - Replaced hardcoded array with import from `@/lib/constants/vendorTradeCategories`.
- `src/components/vendors/workspace/VendorSettingsDesk.tsx`:
  - Replaced hardcoded array with import from `@/lib/constants/vendorTradeCategories`.
- `src/lib/constants/categoryMatcher.ts`:
  - Added 28 comprehensive slug matching aliases for digital locks, smart locks, biometric locks, electronic safes, lockers, welding goods, electrodes, PPE, and safety goods.
- `src/components/vendors/workspace/VendorProductCatalog.tsx`:
  - Added `digital-locks-security` and `welding-safety-equipment` to `CATEGORY_VARIANTS_MAP`.
  - Added intelligent keyword detection in `normalizeVendorTradeCategory` for locks/safes and welding/PPE.
- **Verification (`2026-11-19 23:45 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 141/141 static and dynamic routes compiled and optimized successfully (expanded from 139 to 141 with `/building-materials/digital-locks-security` and `/building-materials/welding-safety-equipment`).

---

## Iteration 127 — Live Database-Synced Dynamic Trade Categories for Vendor Desks

### Last update

`2026-11-19 23:51 IST` · Local verification completed

### Expected change and Functioning

- Make vendor trade category selection dynamic and continuously synchronized with the live Cloudflare D1 database and admin panel, rather than relying solely on static compile-time arrays.
- Architecture:
  - Create custom React hook `useVendorTradeCategories()` (`src/hooks/useVendorTradeCategories.ts`).
  - Uses `POPULAR_TRADE_CATEGORIES` for synchronous initial state (0ms first paint, no layout shift or empty boxes).
  - Integrates with `useCategories()`, which polls `/api/categories` connected to Cloudflare D1 `schema.categories` and listens for `ostaad_categories_updated` and visibility focus events.
  - Dynamically merges and dedupes all categories stored in the database.
  - Future-Proof: Any new category added to the database via SQL migrations, D1 seeds, or the admin dashboard automatically appears as a clickable trade pill across all registration forms without requiring frontend code edits or app redeployments.

### Edits made

- `src/hooks/useVendorTradeCategories.ts`:
  - Implemented dynamic category hook combining `POPULAR_TRADE_CATEGORIES` baseline with live `useCategories()` catalog synchronization.
- `src/components/vendors/auth/VendorRegisterForm.tsx`:
  - Connected `useVendorTradeCategories()` hook; dynamically renders database-synced trade pills.
- `src/components/vendors/landing/VendorAuthModal.tsx`:
  - Connected `useVendorTradeCategories()` hook to public vendor registration modal.
- `src/components/vendors/auth/VendorOnboardingForm.tsx`:
  - Connected `useVendorTradeCategories()` hook to supplier onboarding flow.
- `src/components/vendors/workspace/VendorSettingsDesk.tsx`:
  - Connected `useVendorTradeCategories()` hook to supplier profile & trade supply settings.
- **Verification (`2026-11-19 23:51 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 141/141 static and dynamic routes compiled in 3.8s with 0 errors.

---

## Iteration 128 — Admin Panel Vendor Deletion Action & Collapsible Listed Products Accordion

### Last update

`2026-11-20 00:08 IST` · Commit: `a5cc6e2` — `feat(admin): vendor delete action, collapsible products accordion, and live DB-synced categories`

### Expected change and Functioning

1. Vendor Deletion Action:
   - In the admin panel (`/admin` -> Vendors desk), replace the text-heavy `Reject` button and rejection reason input with a clean, standalone **Delete Vendor button** (icon-only trash can: `<Trash2 className="w-4 h-4" />`).
   - Implement `DELETE /api/vendors/admin?vendorId=...` endpoint to permanently delete the vendor record and all their listed products from Cloudflare D1.
   - Include confirmation safeguard (`window.confirm`) to prevent accidental deletions.
2. Collapsible Vendor Listed Products Accordion:
   - In previous iterations, all products listed by a vendor (e.g. 13 for The Surface Studio) were rendered directly in an open 3-column grid, making the admin panel excessively long.
   - Convert the listed products section into a clean toggle accordion:
     - Header button displays package icon, `Listed Products (N)`, a status badge (`View Products ▼` / `Hide Products ▲`), and chevron indicators (`ChevronDown` / `ChevronUp`).
     - Collapsed by default: Each vendor card is compact and scannable.
     - Clicking the accordion header smoothly expands the 3-column product grid with product images, title, category, verified badge, specs, and benchmark pricing.
     - When no products are listed (`0`), displays compact `No products` notice.

### Edits made

- `src/app/api/vendors/admin/route.ts`:
  - Added `DELETE` route handler with admin session authorization.
  - Deletes all vendor-attributed products from `schema.products` and removes vendor record from `schema.vendors`.
- `src/components/admin/AdminVendorsView.tsx`:
  - Added `Trash2`, `ChevronDown`, and `ChevronUp` icons from `lucide-react`.
  - Replaced `Reject` button with icon-only red outline delete button with tooltip and confirmation.
  - Implemented `expandedVendorIds` state and `toggleVendorProducts` handler.
  - Replaced static product grid with interactive collapsible dropdown header and conditional grid.
  - Removed "Products do not carry Verified badge until approved" notice from unverified vendor cards for a clean header line.
- **Verification (`2026-11-20 00:03 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 141/141 static and dynamic routes compiled and optimized cleanly in 4.8s.

---

## Iteration 129 — Curated Trade Category Sync, Admin Sub-Routing & Custom Vendor Modals

### Last update

`2026-11-20 01:52 IST` · Commit: `a10e470` — `Add admin sub-routing, dedicated vendor action modals, and dynamic trade category sync`

### Expected change and Functioning

1. **Curated Categories + Dynamic Database Sync**: Display the curated list of 16 trade categories in `vendorTradeCategories.ts` while automatically detecting and appending any newly added custom categories created in the D1 database or Admin desk, strictly filtering out granular sub-materials (e.g. `Plastic Inspection Chambers`, `SWR Drainage Pipes`, `Stone Dust`) from flooding the vendor trade pill list.
2. **Admin Panel Routing**: Support clean URL browser routing on the admin desk (`admin.ostaad.shop/products`, `admin.ostaad.shop/categories`, `admin.ostaad.shop/vendors`, `admin.ostaad.shop/partners`) with deep-linking, browser history pushState, popstate (Back/Forward navigation), and direct server-side page reload (F5) rendering without resetting tab state.
3. **Dedicated Action Dialog UI**: Replace native browser `window.confirm` popups with custom, accessible, theme-styled modal dialogs for:
   - **Delete Vendor Account**: Red-themed card with firm name, affected product count warning, loading spinner, and confirmation.
   - **Revoke Ostaad Verification**: Amber-themed card explaining trust badge removal, loading spinner, and confirmation.

### Edits made

- **`src/hooks/useVendorTradeCategories.ts`**:
  - Maintained `POPULAR_TRADE_CATEGORIES` as the baseline curated trade list.
  - Added `CANONICAL_INTERNAL_KEYS` lookup containing all initial building materials catalog IDs, slugs, and granular sub-material names.
  - Linked `useCategories()` from `/api/categories` to dynamically detect and append any newly created custom categories from the database, preventing sub-materials from flooding the pill selector.
- **`src/app/(admin)/admin/[tab]/page.tsx`**:
  - Created dynamic route accepting `params: Promise<{ tab: string }>`.
  - Added metadata generation dynamically titling each tab (e.g. `Vendors | Ostaad Admin Desk`).
  - Passed `initialTab={tab}` to `AdminDashboardPage`.
- **`src/app/(admin)/admin/page.tsx`**:
  - Exported `normalizeAdminTab` and `AdminTab` type for robust tab parsing.
  - Initialized `activeTab` from `initialTab` prop and synchronized with `popstate` browser events.
  - Updated `handleTabChange` to push clean URLs (`/vendors`, `/products`, `/categories`, `/partners` on admin subdomain, or `/admin/:tab` on apex/dev).
- **`src/components/admin/AdminSidebar.tsx`**:
  - Converted sidebar tab buttons to Next.js `<Link>` elements with dynamic `getTabHref(tab)`.
  - Added `onClick` interceptor that preserves smooth SPA tab switching for regular clicks while allowing middle-click / right-click "Open in new tab".
- **`src/components/admin/AdminVendorsView.tsx`**:
  - Removed all native `window.confirm()` calls.
  - Added `vendorToDelete` and `vendorToRevoke` modal states.
  - Added custom dialog modals with backdrop blur, red/amber iconography, product count impact notices, Escape key dismissal, and loading spinner feedback.
- **`src/components/vendors/workspace/VendorStatsOverview.tsx`**:
  - Removed the "Business Verification In Review" warning banner from the vendor workspace overview to keep the vendor desk clean and uncluttered.
- **`src/lib/constants/vendorTradeCategories.ts`**:
  - Curated master trade supply list to 16 direct core categories per vendor feedback.
- **Verification (`2026-11-20 01:47 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 141/141 static and dynamic routes compiled cleanly, with `/admin/[tab]` generated as dynamic server-rendered route.

---

## Iteration 130 — Admin Product Table Streamlining & Verification Status Column

### Last update

`2026-11-20 11:10 IST` · Commit: `5bcefa3` — `Streamline admin products table: remove compliance & logistics, add verification status column`

### Expected change and Functioning

1. **Remove Inline "Unverified Vendor" Badge**: Remove the `Unverified Vendor` text/badge appearing next to product titles in the `Product & Specification` column to provide a clean and uncluttered specification title row.
2. **Remove Compliance Standard Column**: Remove the `Compliance Standard` column header and data cells to streamline table width.
3. **Remove Stock & Logistics Column**: Remove the `Stock & Logistics` column header and inventory badge data cells.
4. **Add Dedicated Status Column**: Introduce a new `Status` column:
   - If verified: Displays a green tick mark badge (`<Check />` icon) with `Verified` label.
   - If unverified: Displays a red cross mark badge (`<X />` icon) with `Unverified` label that directly links to the Vendors verification desk on click.
5. **Update Status Filter**: Update the table filter controls so admins can filter directly by `Verified (✓)` and `Unverified (✗)`.

### Edits made

- **`src/app/(admin)/admin/page.tsx`**:
  - Imported `Check` and `X` icons from `lucide-react`.
  - Removed the inline `(Clock) Unverified Vendor` badge from the `Product & Specification` cell.
  - Removed `Compliance Standard` and `Stock & Logistics` table columns and headers.
  - Added the `Status` column with checkmark/crossmark status badges (`isVerified = p.vendorId ? Boolean(p.isVendorVerified) : true`).
  - Updated empty state `colSpan` from `6` to `5`.
  - Updated `statusFilter` dropdown options and filtering logic to support `Verified (✓)` and `Unverified (✗)`.
  - Cleaned up unused `getStatusBadge` helper function.
- **Verification (`2026-11-20 11:10 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 141/141 static and dynamic routes compiled cleanly.

---

## Iteration 131 — Category Creation, Deletion & Custom Modal Confirmation Desk

### Last update

`2026-11-20 11:35 IST` · Commit: Pending — `Add category creation, deletion & custom modal confirmation in admin desk`

### Expected change and Functioning

1. **Category Deletion**:
   - Provide a dedicated Delete button on each category card in the admin categories management desk (`/categories`).
   - Replace any native browser alerts/confirmations with an Ostaad design token-compliant custom modal displaying category slug, division, sub-category count, and clear deactivation warnings.
   - Support instant reactive deletion with optimistic UI updates, localStorage synchronization (`ostaad_deleted_category_ids`), and database soft-deletion (`isActive: 0`) in D1.
2. **Category Creation**:
   - Add an "Add Category" action button next to "Sync Database" in the categories header controls.
   - Provide a dedicated "Add New Category" modal with inputs for Category Name, Trade Division (Structure, Woodwork, Finishing, Plumbing, Electrical & Tools), auto-generated/editable Slug, Benchmark Base Rate, Unit, IS Compliance Standard, Cover Image, Description, and initial Sub-Categories.
   - Optimistically updates catalog state, synchronizes with `localStorage`, and posts to `/api/categories` to persist into D1 database.
3. **Sub-Category Deletion Modal**:
   - Replace native browser `window.confirm` when clicking `×` on category variants with a custom confirmation modal.
4. **Audit of TMT Bars & Sand Categories**:
   - Compile a complete, precise list of all categories in the database and catalog that fall under TMT Steel and Sand / Aggregates for administrative catalog curation.

### Edits made

- **`src/app/api/categories/route.ts`**:
  - Updated `GET` to query all rows from `schema.categories`, build `inactiveKeys` where `isActive === 0`, and filter inactive categories out of both canonical catalog items and custom categories so deleted categories are never resurrected.
  - Added `DELETE` route handler accepting `categoryId` query parameter and updating `isActive = 0` in D1 database (or inserting tombstone if unseeded).
  - Added `action === "delete_category"` in `PUT` as fallback handler.
- **`src/hooks/useCategories.ts`**:
  - Added `getDeletedCategoryIds` helper reading from `ostaad_deleted_category_ids` in `localStorage`.
  - Filtered remote fetch and local storage events against deleted category IDs.
  - Added `addCategory` method with optimistic updates, slug generation, and `POST /api/categories` dispatch.
  - Added `deleteCategory` method with optimistic removal, persistent local deleted set storage, event dispatch, and `DELETE /api/categories` execution.
- **`src/components/admin/AdminCategoriesView.tsx`**:
  - Added **"+ Add Category"** button next to **"Sync Database"** in the search and filter header bar.
  - Added **"Delete"** button with `<Trash2 />` icon on every category card header.
  - Implemented custom **"Delete Category"** modal dialog with category details breakdown and loading spinner.
  - Implemented custom **"Remove Sub-Category"** modal dialog replacing native browser `window.confirm`.
  - Implemented custom **"Add New Category"** modal with validation, slug derivation, division selector, and rate inputs.
  - Added `Escape` keyboard shortcuts to dismiss open modals cleanly.
- **`src/lib/constants/buildingMaterialsCategories.ts`**:
  - Added optional `displayOrder?: number;` to `IMaterialCategory` interface.
- **Verification (`2026-11-20 11:35 IST`)**:
  - `npx tsc --noEmit`: 0 errors.
  - `npm run build`: 141/141 static and dynamic routes compiled cleanly.

---

## Future update template

Copy this block and append it below the latest iteration. Do not rewrite previous entries. Include the IST time (`HH:MM IST`) immediately after the date.

## Iteration N — Short technical title

### Last update

`YYYY-MM-DD HH:MM IST` · Commit: `<commit-sha>` — `<commit-message>`

### Expected change and Functioning

Describe the requested behavior, layout goal, interaction model, and acceptance criteria.

### Edits made

- List each file changed.
- Describe structural, visual, interaction, responsive, accessibility, and data changes.
- Include verification performed.
- Record anything intentionally left unchanged.














