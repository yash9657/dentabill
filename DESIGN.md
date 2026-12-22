---
'name': 'DentaBill'
'description': 'A calm, clear workspace for dental insurance follow-up.'
'colors':
  'ink-inverse': '#eaf2ff'
  'danger-soft': '#fdecee'
  'danger': '#b3261e'
  'warning-soft': '#fdf0dd'
  'warning': '#8f4a00'
  'success-soft': '#e4f6ec'
  'success': '#0f7045'
  'cream': '#ffffff'
  'canvas': '#f5f8fe'
  'sky': '#1f5eff'
  'brand-soft': '#e4edff'
  'brand-hover': '#123fb0'
  'brand': '#1a4fd6'
  'white': '#ffffff'
  'gray-light': '#f0f4fb'
  'gray-light-alt': '#f8faff'
  'warm-stone': '#eaf2ff'
  'black': '#0c1a33'
  'gray-dark': '#42526f'
  'gray-warm': '#56668a'
  'border-light': '#d3dcec'
  'border-subtle': '#e4eaf5'
  'status-active': '#1a4fd6'
  'ring-blue': '#1a4fd6'
  'grid-cyan': '#eaf2ff'
'typography':
  'hero':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': 'clamp(2.75rem, 5.4vw, 4.75rem)'
    'fontWeight': 600
    'lineHeight': '1.08'
    'letterSpacing': '-0.96px'
  'section-heading':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': 'clamp(2rem, 3.6vw, 3.25rem)'
    'fontWeight': 600
    'lineHeight': '1.17'
    'letterSpacing': '0'
  'card-heading':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '26px'
    'fontWeight': 500
    'lineHeight': '1.13'
    'letterSpacing': '0'
  'body-large':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '20px'
    'fontWeight': 400
    'lineHeight': '1.35'
    'letterSpacing': '0'
  'body':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '18px'
    'fontWeight': 400
    'lineHeight': '1.65'
    'letterSpacing': '0'
  'body-standard':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '16px'
    'fontWeight': 400
    'lineHeight': '1.5'
    'letterSpacing': '0'
  'nav-ui':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '15px'
    'fontWeight': 500
    'lineHeight': '1.4'
    'letterSpacing': '0.15px'
  'button':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '15px'
    'fontWeight': 500
    'lineHeight': '1.47'
    'letterSpacing': '0'
  'button-uppercase':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '14px'
    'fontWeight': 700
    'lineHeight': '1.1'
    'letterSpacing': '0.7px'
  'caption':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '14px'
    'fontWeight': 400
    'lineHeight': '1.5'
    'letterSpacing': '0.14px'
  'small':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '13px'
    'fontWeight': 400
    'lineHeight': '1.38'
    'letterSpacing': '0'
  'code':
    'fontFamily': 'var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
    'fontSize': '13px'
    'fontWeight': 400
    'lineHeight': '1.85'
    'letterSpacing': '0'
  'micro':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '12px'
    'fontWeight': 400
    'lineHeight': '1.33'
    'letterSpacing': '0'
  'tiny':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '10px'
    'fontWeight': 400
    'lineHeight': '1.6'
    'letterSpacing': '0'
  'landing-display':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': 'clamp(60px, 15.4vw, 224px)'
    'fontWeight': 700
    'lineHeight': '0.92'
    'letterSpacing': '-0.05em'
  'workspace-heading':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '28px'
    'fontWeight': 600
    'lineHeight': '1.14'
    'letterSpacing': '-0.01em'
  'card-title':
    'fontFamily': 'var(--font-geist), Helvetica Neue, Arial, sans-serif'
    'fontSize': '20px'
    'fontWeight': 500
    'lineHeight': '1.25'
'rounded':
  'minimal': '2px'
  'subtle': '4px'
  'standard': '10px'
  'comfortable': '10px'
  'md': '8px'
  'card': '14px'
  'card-large': '20px'
  'section': '24px'
  'warm-button': '10px'
  'pill': '9999px'
'spacing':
  'px': '1px'
  '0.5': '2px'
  '1': '4px'
  '1.5': '6px'
  '2': '8px'
  '2.5': '10px'
  '3': '12px'
  '3.5': '14px'
  '4': '16px'
  '5': '20px'
  '6': '24px'
  '7': '28px'
  '8': '32px'
  '9': '36px'
  '10': '40px'
  '12': '48px'
  '16': '64px'
  '20': '80px'
  '24': '96px'
'components':
  'button-primary':
    'backgroundColor': '{colors.brand}'
    'textColor': '{colors.white}'
    'typography': '{typography.button}'
    'rounded': '{rounded.standard}'
    'padding': '0 16px'
    'height': '44px'
  'button-primary-hover':
    'backgroundColor': '{colors.brand-hover}'
  'button-secondary':
    'backgroundColor': '{colors.white}'
    'textColor': '{colors.black}'
    'typography': '{typography.button}'
    'rounded': '{rounded.standard}'
    'padding': '0 16px'
    'height': '44px'
  'button-secondary-hover':
    'backgroundColor': '{colors.gray-light}'
  'button-soft':
    'backgroundColor': '{colors.brand-soft}'
    'textColor': '{colors.brand}'
    'typography': '{typography.button}'
    'rounded': '{rounded.standard}'
    'padding': '0 16px'
    'height': '44px'
  'button-ghost':
    'backgroundColor': 'transparent'
    'textColor': '{colors.black}'
    'typography': '{typography.button}'
    'rounded': '{rounded.standard}'
    'padding': '0 16px'
    'height': '44px'
  'input':
    'backgroundColor': '{colors.white}'
    'textColor': '{colors.black}'
    'typography': '{typography.body-standard}'
    'rounded': '{rounded.standard}'
    'padding': '0 12px'
    'height': '44px'
  'badge-success':
    'backgroundColor': '{colors.success-soft}'
    'textColor': '{colors.success}'
    'rounded': '{rounded.pill}'
    'padding': '4px 10px'
  'card':
    'backgroundColor': '{colors.white}'
    'rounded': '{rounded.card}'
  'nav-active':
    'backgroundColor': '{colors.brand-soft}'
    'textColor': '{colors.brand}'
    'rounded': '{rounded.md}'
    'padding': '8px 12px'
  'brand-mark':
    'textColor': '{colors.brand}'
    'size': '32px'
  'claim-demo':
    'backgroundColor': '{colors.white}'
    'rounded': '{rounded.card}'
---

# Design System: DentaBill

## Overview

**Creative North Star: "The Calm Front Desk"**

DentaBill looks like a clear morning: a sky running from blue to peach, white working surfaces, navy text and Geist throughout. The product is the picture, so the home page plays a demo call in a window over that sky (ADR-089). The public site is open and conversational; the working application is compact, structured, and easy to scan. Both use the same colors, shapes, controls, and abstract open-D identity.

This document records the implemented redesign. The normative implementation is packages/ui/src/theme.css and its TypeScript mirror, packages/ui/src/tokens.ts; app-specific compositions live in apps/web/src/app/globals.css. The frontmatter records their values, while the sidecar extends them with stateful previews, shadows, motion, and responsive metadata. The descriptive north star names the built system; it is not a record of an approved image-generation concept.

**Key Characteristics:**

- White marketing canvas opened and closed by sky, and a pale blue working canvas.
- Blue actions, navy actions on sky, pale blue selection, and distinct semantic status colors.
- Geist for display and operations; Geist Mono for identifiers and code.
- Compact controls, softly rounded panels, fine dividers, and restrained elevation.
- A hand-authored open-D ribbon mark and a native video walkthrough labeled as a synthetic demo.

## Colors

White and navy establish the page; blue provides identity and interaction, with restrained semantic colors for state.

### Primary

- **Sky** (`sky`) is the top of the sky, the app icon and the call waveform. White text on it meets AA.
- **Blue** (`brand`) anchors primary buttons, active navigation, links, the brand mark, finished claims and the closing band on inner pages. `brand-hover` darkens it.
- **Pale Blue** (`brand-soft`) marks selected navigation, supportive actions and selection highlights.
- **Navy** (`black`) is primary text, the footer, and the primary button wherever it sits on sky.
- **Peach** (`#ffd9c2`) appears only at the horizon of a sky gradient and as the film's accent.

### Neutral

- **White** (`cream`, a compatibility name) is the marketing and authentication canvas. **Working Canvas** (`canvas`) sits behind the dashboard.
- **White** (`white`) is the input and panel surface. **Pale Neutrals** (`gray-light`, `gray-light-alt`) support hover, sidebar, loading, and quiet regions; **Haze** (`warm-stone`, a compatibility name) is the pale blue section surface.
- `gray-dark` is secondary copy and `gray-warm` is tertiary copy, placeholders, and metadata.
- `border-light` separates controls and major panels; `border-subtle` separates rows and quieter sections.

### Semantic states and compatibility names

Success, warning, and danger each have a strong foreground and matching `*-soft` fill. Active calls use `status-active` for the dot and the brand/brand-soft pair for their badge. These are intentionally chromatic; the former single-accent rule is obsolete.

`ring-blue` is a historical name for the focus token, which is blue, as is `status-active`. `grid-cyan` holds pale blue. `black` is navy rather than pure black. Keep these identifiers stable for existing callers; document their role from the implemented value.

**The Status With Meaning Rule.** Pair status color with a readable label; reserve the pulsing dot for an active call.

## Typography

**Display and body font:** Geist, with Helvetica Neue and Arial fallbacks. Headings use 500 with tight tracking, body copy 400, controls and emphasis 500, and workspace page headings and KPI values 600.

**Label/Mono Font:** Geist Mono, for identifiers, codes, and code samples rather than general navigation.

Both are OFL variable files vendored in `apps/web/src/fonts` and served by `next/font/local`, so builds do not depend on Google Fonts.

### Hierarchy

The frontmatter includes the shared type scale as named in the implementation, plus the distinct landing display, workspace heading, and Card title roles. These are not a mathematical ratio.

- **Hero and section display:** Shared `hero` and `section-heading` tokens support reusable public headings. HeroDisplay and SectionDisplay use weight 500. The home headline and inner page titles use `clamp(42px, 5.8vw, 82px)`; section headings use `clamp(34px, 4.4vw, 62px)`; the closing line on the home page uses `clamp(44px, 7.4vw, 108px)`.
- **Workspace headings:** The shared heading starts at 28px and changes to 32px at `sm`. The dashboard stylesheet also provides a `clamp(26px, 3vw, 32px)` fallback; explicit component utilities take precedence. Do not substitute the large hero scale on operational pages.
- **Card titles:** The reusable Card title is 20px, weight 500, line-height 1.25. The older 26px `card-heading` scale entry remains available; it is not the Card title default.
- **Body:** Shared body roles span 16px, 18px, and 20px. Marketing supporting text is 17px to 19px. Dashboard copy commonly uses explicit 13px or 14px sizes; the dashboard body rule supplies 14px/1.65 where utilities do not override it.
- **Labels:** Buttons use the 15px button role at weight 500, with a 13px small size. Captions are 14px; metadata uses 12px and 13px. Tiny text is reserved for auxiliary labels. The `button-uppercase` scale is retained compatibility vocabulary, not the default CTA style; current buttons use sentence case.

**The One Voice Rule.** Geist carries everything. Size and tracking separate display from working text; a second typeface does not.

## Layout

The shared spacing base is 0.25rem (4px); the named TypeScript steps, including the 1px and half-step values, are captured in frontmatter. Tailwind numeric spacing follows that base. The implementation also uses local values for composed layouts, so the scale is not a claim that every measurement is a multiple of four.

The landing page container is `min(100% - 5rem, 1200px)`, changing to `calc(100% - 40px)` below 768px. The marketing header, footer and page sections share this container. Two-column sections stack in reading order below 768px. The call window changes to its portrait layout at 800px.

The dashboard content has a 1500px maximum width and 16px, 24px, then 32px horizontal padding across base, `sm`, and `lg`. The header is 76px tall. At `lg`, the sidebar is 240px wide, or 72px when collapsed; below `lg` it is an off-canvas drawer. The drawer traps focus, makes background content inert, closes on Escape, and restores focus to its opener. Forms are generally capped at 760px. Tables and grids can scroll horizontally within the working area.

### Responsive behavior

- **Base/mobile:** The application has a 320px minimum width. Shared buttons are normally 44px tall; small variants are 36px. Narrow dashboard rules maintain at least 36px on ordinary buttons. Inputs with explicit utility sizes retain those sizes; the dashboard's small-screen 16px field rule is a fallback, not a universal override.
- **`sm` (640px):** Shared working headings become 32px; the recovered-value trend SVG appears. Below this width, its data table remains while the plot is hidden. Denial reasons and per-payer recovery use responsive HTML bars with wrapping label/value rows at every width; payer call, resolved, and duration details remain visible.
- **`md` (768px):** Standard Tailwind tablet breakpoint; custom `max-width: 767px` rules stack landing/auth layouts and hide the authentication story column.
- **`lg` / `desktop` (1024px):** Desktop marketing navigation and dashboard sidebar appear; header actions and heading actions can lay out horizontally.
- **`xl` (1280px):** Reports and overview activity panels use two columns where specified.
- **Local composition thresholds:** 1100px reduces large marketing gaps and authentication padding; 390px tightens the hero and video panel padding. These are page composition rules, not new global scale steps.

## Elevation & Depth

Depth is a mix of pale surfaces, fine borders, and soft shadows. Ordinary workspace panels often use a 1px border; shared Card and neutral ShadowCard use the existing layered shadow. These are separate patterns, not a global no-border or no-shadow rule.

### Shadow Vocabulary

The sidecar records exact CSS values for all shared shadow tokens: `inset-border`, `inset-dark`, `outline-ring`, `soft-elevation`, `card`, `warm`, `edge`, `inset-ring`, and `card-layered`. The common Card stack combines an outline with two low-opacity lifts. Warm ShadowCard uses the navy-tinted `warm` shadow and a translucent haze fill.

Modal backdrops use a dark transparent scrim; the native-dialog base uses `rgb(12 26 51 / 0.35)`. Loading placeholders use a subdued gradient shimmer, and the empty-state preview uses a fade mask. These functional treatments do not establish decorative background gradients as a brand device.

**The Quiet Depth Rule.** Use borders and tonal surfaces for everyday structure; use the existing soft shadows for panels that need elevation.

## Shapes

Controls use the standard radius (10px); navigation uses `md` (8px); panels use `card` (14px); large panels use `card-large` (20px) or `section` (24px). Marketing bands are square. Small radii remain for minor detail. Pill geometry belongs to badges and status dots, not to the default button. `warm-button` matches `standard`.

The mark is hand-authored vector geometry: an abstract open D with an inset ribbon return, drawn as one solid shape for small sizes. Shared `BrandMark` and `apps/web/public/brand/dentabill-mark.svg` use the same 40×40 path with `currentColor`, adapting to blue or white contexts. The app icon puts the white mark inside a sky-blue rounded square. `apps/web/public/apple-icon.png` is a 180×180 Sharp rasterization of `apps/web/src/app/icon.svg`; it is not generated imagery. Its provenance sidecar records the source.

## Components

### Buttons and action links

Compact and clear, with sentence-case labels. Primary is blue with white text; secondary is white with a 1px border; soft is pale blue with blue text; ghost is transparent. Standard and warm sizes are 44px tall with 16px horizontal padding, small is 36px with 12px padding, and large is 48px with 20px padding. The icon size is 44px tall and 40px wide.

Primary hover and active use the darker blue. Secondary and ghost hover use the pale neutral; soft hover uses its pale blue fill at 70% opacity. Button and Pill focus outlines are 2px blue with a 2px offset; disabled controls use 50% opacity and suppress pointer interaction. Shared transitions use the standard 200ms duration and calm easing.

`Pill` is a compatibility API for action links: `black` maps to primary blue, `whiteShadow` to bordered secondary, and `warmStone` to pale blue. Its shape is the same 10px control radius, despite the old name. On sky, pass `bg-black hover:bg-black/85` for the navy primary.

### Inputs / Fields

White, bordered fields share the 10px radius and 44px height, with 12px horizontal padding. Input uses the 16px body-standard role, a muted placeholder, and a blue focus border. Native Select uses a 14px utility size. Invalid input adds the danger border and a 30%-opacity danger-soft fill; disabled fields use a not-allowed cursor and 50% opacity. Labels and descriptions remain visible beside validation errors.

The shared keyboard focus fallback is a 2px `ring-blue` outline with a 2px offset; that token is blue. Input transitions use the fast 150ms duration and calm easing. Native select preserves platform keyboard and touch behavior.

### Chips / Status

Badge has a full pill radius, 4px vertical and 10px horizontal padding, a 6px gap, 13px text, and weight 500. Variants include neutral, success, warning, danger, outline, muted, and active. A badge communicates a state; it is not automatically a button.

StatusDot sizes are 6px, 8px, and 10px. Idle is pale, pending is a hollow muted ring, active is blue and pulses, and success/warning/error use the semantic strong colors. Keep a nearby readable state label.

### Cards / Containers

Shared Card has a white surface, 14px radius, and layered shadow. Header padding is 24px; content and footer use 24px with no top padding. Its title is Geist at 20px and weight 500. ShadowCard uses the section radius with compact/default/roomy padding of 12px/16px/24px.

Dashboard overview panels are bordered white containers: 18px/24px header padding and 28px/24px body padding. Empty-state panels use 36px padding, reduced to 24px on phones. Avoid translating every grouping into a raised card when a row and divider already communicate the structure.

### Navigation

Marketing navigation uses 15px Geist; current-page links become blue. On the home page the header is clear with white text over the sky, then turns white after 70% of a screen of scrolling. Its mobile navigation replaces the desktop group below 1024px. Dashboard navigation uses 14px captions at weight 500, 18px icons, 12px gaps, and a minimum 44px row height. Active links use blue on pale blue and expose `aria-current="page"`; inactive hover uses haze at 60% opacity and navy. The sidebar's small Workspace label groups navigation rather than introducing a page heading.

### Video walkthrough and brand mark

`ClaimDemo` presents the product walkthrough in a native 16:9 video player on a haze band, headed “Watch DentaBill make a call” with a visible “synthetic demo” label. It uses native controls, inline playback, a poster and `preload="none"`; it does not autoplay. English captions, a text transcript and the simulated-call disclosure sit beneath it and must stay with it.

### Home page devices

`LiveCall` is a 480vh section with a pinned scene. A fragment shader draws the sky, and a call window tilts up, then leans toward the menu, the hold and the answer. The transcript, clock and waveform come from the timings and loudness of `call.mp3`, cut from the demo film. Scrolling chooses the moment of the call until the visitor presses play; then the audio does. `ClaimsBoard` shows eight made-up claims finishing one by one.

- The scene draws only while on screen. The sky renders at 60% resolution and drops to 35% on slow devices. Without WebGL, a CSS gradient shows.
- Reduced motion holds one still frame of the sky, the call and the finished board.
- The window is hidden from assistive technology; a full transcript sits beside it. While audio plays, a stop button stays on screen.
- Example claims and calls carry visible labels saying they are synthetic or made up.

### Focus and motion

All keyboard-interactive elements receive visible focus. Buttons/Pill use blue; the global fallback uses the blue focus token; controls on sky and on the footer use white. Motion tokens are fast (150ms), standard (200ms), slow (300ms), and `cubic-bezier(0.4, 0, 0.2, 1)`. The call dot pulses over 2s and skeleton shimmer runs over 1.5s. The sidebar transition is 200ms ease-out. Reduced-motion rules reduce animation/transition duration to 0.01ms, run one animation iteration, and disable smooth scrolling. Do not infer that every component uses every motion token.

## Do's and Don'ts

### Do:

- Do reuse the shared controls and token values before adding local styles.
- Do use blue for primary actions (navy on sky), pale blue for selection, and the semantic success, warning, and danger pairings for status.
- Do keep workspace headings and operational data in Geist, with tabular numerals for comparable values.
- Do preserve keyboard focus, meaningful labels, reduced-motion behavior, and narrow-screen reading order.
- Do label synthetic demonstrations explicitly, preserve captions and transcript alternatives for recorded walkthroughs, and use the authored open-D vector for the brand.
- Do keep the recovered-value data table available when its trend plot is hidden on small screens, and preserve wrapping labels beside report bars.

### Don't:

- Don't carry the former ElevenLabs, achromatic-only, thin display type, yellow-and-Besley, or pill-button rules into new work.
- Don't use compatibility names such as ring-blue, grid-cyan, black, or warmStone to infer their current color or shape.
- Don't introduce decorative heading eyebrows, stock imagery, gradients other than the sky, invented testimonials, or fictional business metrics.
- Don't use color as the sole explanation of a claim or call state.
- Don't suppress the focus outline without a visible replacement or add bounce and elastic motion.
- Don't treat synthetic tonal ramps in the documentation panel as shipped application tokens.
