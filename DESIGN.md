# Design System Inspired by Netflix

## 1. Visual Theme & Atmosphere

Netflix's experience reads like a cinema lobby at night — deep, hushed, and built entirely around the glow of the screen. The canvas is a near-absolute black (`#141414`), not pure `#000000`, because true black would crush against OLED displays and lose the subtle vignette that the brand depends on. On top of that darkness, the only thing that exists is **content**: poster art, video thumbnails, hero billboards. Everything else — navigation, controls, metadata — is intentionally suppressed so the eye goes straight to the artwork.

The dominant visual gesture is the **edge-to-edge horizontal rail**. Rows of posters scroll sideways, bleeding off both edges of the viewport, implying an infinite library just out of frame. Hover a card and it **scales up** (1.0 → 1.5x), pushing its neighbors aside with a spring-loaded ease, revealing a metadata preview, autoplaying trailer audio, and three quick-action buttons. This single interaction — the hover-scale rail — is the most recognizable thing about Netflix's UI, and it's what every streaming competitor has spent a decade copying.

The second gesture is the **billboard hero**. Above the fold sits a full-bleed featured title: a still image or muted autoplay video, with the title's logo treatment (not text — the actual stylized logo art) layered over the bottom-left third, supporting copy beneath it, and two CTAs (Play / More Info). A long vertical gradient fades the artwork into the page background, so the hero doesn't end with a hard edge — it dissolves into the first row of content below.

Typography is rendered in **Netflix Sans**, a proprietary geometric sans designed in-house specifically to look correct in light text over busy photography. It's used everywhere — title cards, metadata, navigation, buttons — at a small number of weights (regular, medium, bold). The whole system — pitch-black canvas, edge-bleeding rails, hover-scale cards, billboard heroes with gradient dissolves, red-on-black CTAs — feels simultaneously like a TV interface and a magazine, which is the tension Netflix has been refining since its 2014 redesign.

**Key Characteristics:**
- Near-black canvas (`#141414`) replaces both pure black and dark gray — every surface sits on this exact tone
- Horizontal scrolling rails of poster art, bleeding off both edges of the viewport with no visible scrollbar
- Hover-scale interaction: cards expand from 1.0 to ~1.5x with a 150ms ease, neighbors push aside, metadata fades in
- Full-bleed billboard hero with title-logo artwork (not typeset titles), long vertical gradient dissolving into the page
- Netflix Red (`#E50914`) used only for the wordmark and the primary "Play" CTA — never for navigation or accents
- Transparent navigation header that turns solid black on scroll, with the logo at hard-left and profile avatar at hard-right
- Metadata rendered as small grey text (year, rating, duration) separated by thin bullet dividers (` • `)
- "N" ribbon badge in red on Netflix Originals — the only branded mark that appears on content artwork

## 2. Color Palette & Roles

### Primary
- **Netflix Red** (`#E50914`): The signature wordmark red. Used only on the logo, the primary "Play" button, and as a 4px left-border accent on the active sidebar item in account/settings pages. Never as background, never as a hover state, never as a link color.
- **Deep Red** (`#B81D24`): Pressed/active state of the red Play button — a slightly darker desaturated version of Netflix Red. Used only as the `:active` pseudostate.
- **Pure White** (`#FFFFFF`): Primary text color for titles, body copy, button labels. Used on near-black canvas; never on red surfaces (red CTAs use white text but consider this a fixed pairing, not a general rule).

### Secondary & Accent
- **Soft White** (`#E5E5E5`): Slightly muted white used for secondary body text and inactive nav links — drops the contrast by ~10% so the eye prioritizes primary white.
- **Mid Gray** (`#808080`): Tertiary metadata text — release year, runtime, rating chip text, "Show more" labels.
- **Dim Gray** (`#564D4D`): The warm brown-gray used as the secondary CTA background (e.g., "More Info" next to the red "Play" button). Has a faint warmth so it doesn't feel cold against red.

### Surface & Background
- **Canvas Black** (`#141414`): The page canvas. Near-absolute black with a faint warmth. Every body background, every modal backdrop, every rail track sits on this exact tone.
- **Elevated Black** (`#181818`): One step lighter than canvas — used for the expanded hover-card body, modal interiors, and the "Episodes" / "More Like This" tabs in detail views. The difference from canvas is so subtle it reads as "lifted" only when adjacent.
- **Header Black** (`#000000`): Pure black, used only for the navigation header when scrolled, and for the footer background. The slight darkening from canvas signals "chrome, not content."
- **Card Black** (`#2F2F2F`): Mid-dark gray used for empty card placeholders, skeleton states, and the background of pill chips (e.g., genre tags inside detail modals).

### Neutrals & Text
- **Pure White** (`#FFFFFF`): Primary headlines, hero titles, button labels.
- **Soft White** (`#E5E5E5`): Body paragraphs, secondary nav links.
- **Mid Gray** (`#808080`): Metadata, captions, "Cast:", "Genres:" prefix labels.
- **Dim Gray** (`#737373`): Disabled text, very low-priority footer links.
- **Charcoal** (`#333333`): Border lines on input fields and divider rules inside modals.

### Semantic & Accent
- **Match Green** (`#46D369`): The "% Match" indicator that appears in hover-card metadata. The only green in the system. Use sparingly — exclusively for "match score" or "new episode" status text.
- **Caution Yellow**: Not used. Netflix's UI deliberately avoids yellow because it competes with the warm vignette and reads as "advisory" — the brand wants the canvas to feel cinematic, not informational.
- **Maturity Rating Box**: White text on a transparent 1px white border, ~2px radius. Always shown next to the metadata row (e.g., "TV-MA", "PG-13").

### Gradient System
Netflix uses real gradients — they're load-bearing, not decorative:
- **Billboard fade**: a vertical linear gradient on the hero, `linear-gradient(180deg, transparent 0%, rgba(20,20,20,0) 50%, #141414 100%)`. Sits on top of the hero image, dissolving the bottom third into canvas. This is what lets the hero "end" without a hard edge.
- **Card hover scrim**: a bottom-anchored gradient on hover-cards, `linear-gradient(0deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 60%)`. Darkens the bottom of the artwork so overlaid metadata stays legible.
- **Top-of-page scrim**: a thin downward gradient `linear-gradient(180deg, rgba(0,0,0,0.7) 0%, transparent 100%)` over the first 80px of the page when the user is at scroll position 0. Gives the transparent nav something to sit on.

## 3. Typography Rules

### Font Family
- **Primary**: `Netflix Sans` — Netflix's proprietary geometric sans, designed in-house in 2018 for legibility over photography. Every title, metadata line, button label, and body paragraph on the site.
- **Fallback stack**: `'Netflix Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif` — Helvetica Neue is the historical Netflix fallback; Arial is the final web-safe fallback.

### Hierarchy

| Role | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|--------|-------------|----------------|-------|
| Billboard Title | (logo art) | — | — | — | Hero titles are almost always rendered as title-logo PNG artwork, not typeset. When typeset (no logo available), use 64–96px / weight 700 |
| H1 (page title) | 32px | 700 | 38px | normal | Used on detail pages and account/settings screens |
| H2 (row title) | 20px | 500 | 24px | normal | "Trending Now", "Continue Watching", "Top 10 in Thailand Today" |
| H3 (card title) | 18px | 700 | 22px | normal | Title shown inside the expanded hover-card |
| H4 (modal heading) | 16px | 500 | 20px | normal | "Episodes", "More Like This", "Trailers & More" tabs |
| Body paragraph | 14px | 400 | 20px (1.43) | normal | Synopsis text, modal descriptions |
| Metadata line | 14px | 400 | 20px | normal | Year • Rating • Duration. Pieces separated by ` • ` (mid gray) |
| Match score | 14px | 700 | 20px | normal | "97% Match" in Match Green |
| Button label | 16px | 500 | 20px | normal | Play / More Info buttons |
| Nav link | 14px | 400 | 20px | normal | Top nav primary links — Home, TV Shows, Movies, etc. |
| Tiny label / chip | 12px | 400 | 16px | normal | Maturity rating boxes, "HD", "AD" chips |

### Principles
- **Weight 400 dominates**. Despite the cinematic feel, most text on Netflix is regular weight 400, not light or medium. Light weights would dissolve into the black background; bold weights are reserved for titles and emphasis only.
- **No letter-spacing**. Netflix Sans is designed to look correct at its default tracking. Don't add positive or negative letter-spacing to anything — it breaks the typeface's visual rhythm.
- **No uppercase**. The "NETFLIX" wordmark is the only uppercase string in the entire UI. Section titles, button labels, nav links — all sentence case or title case.
- **No serif, no script, no display accent**. Netflix Sans does everything. The contrast comes from scale (12 → 96px) and weight (400/500/700), nothing else.
- **The bullet separator (` • `) is sacred**. Metadata pieces are joined by ` • ` with a regular space on each side. Never use `|`, `/`, or em-dash. The bullet is part of the brand voice.

### Note on Font Substitutes
Netflix Sans is proprietary and not licensed for general web use. When rebuilding a matching aesthetic without access to the original:
- **Inter** (Google Fonts) is the closest open-source match — similar geometric construction, designed for screens.
- **Helvetica Neue** is already in Netflix's declared fallback stack and works on most systems.
- **Manrope** or **DM Sans** can approximate the warmth of Netflix Sans's curves.
- Whichever substitute is used, preserve the **400 body weight** and **no letter-spacing** rule. Increasing letter-spacing on substitutes is the single most common mistake when copying Netflix's type — Netflix Sans is already optically tracked.

## 4. Component Stylings

### Buttons

**Primary — Red Play**
- Background: Pure White (`#FFFFFF`) for the modern variant, OR Netflix Red (`#E50914`) for the legacy red Play variant
- Text: Canvas Black (`#141414`) on white variant; White (`#FFFFFF`) on red variant
- Icon: solid right-pointing triangle (▶) at ~20px, left of label
- Border: none
- Radius: 4px
- Padding: 8px 24px (compact) or 12px 32px (hero billboard)
- Font: Netflix Sans 16px / weight 500
- Default: white background, black text, triangle icon, label "Play"
- Hover: background drops to ~75% opacity (`rgba(255,255,255,0.75)`)
- Active / pressed: subtle compression, no color shift
- Use for: the single primary action on any surface — Play on the billboard, Play on detail modals, Resume Watching on the player

**Secondary — Dim Info**
- Background: Dim Gray (`#564D4D`) at ~60% opacity, OR `rgba(109, 109, 110, 0.7)` for full transparency-aware variant
- Text: White (`#FFFFFF`)
- Icon: outlined circle with "i" (ⓘ) at ~20px, left of label
- Border: none
- Radius: 4px
- Padding: 8px 24px (matches primary)
- Font: Netflix Sans 16px / weight 500
- Default: dim warm-gray pill with white text, sits to the right of the Play button
- Hover: background lightens to `rgba(109, 109, 110, 0.4)`
- Use for: "More Info" next to Play, or any secondary action paired with a primary

**Hover-Card Quick Actions (Circular Icon Buttons)**
- Background: transparent with 2px solid `rgba(255,255,255,0.5)` border
- Icon: White (`#FFFFFF`) at ~16px — Play (▶), Add to List (+), Like (👍), Expand (⌄)
- Border: 2px solid `rgba(255,255,255,0.5)` default; 2px solid `#FFFFFF` on hover
- Radius: 50% (perfect circle)
- Size: 32–36px diameter
- Default: as above; appears in the hover-card's bottom-left corner in a horizontal row of 3 (Play, +, Expand)
- Hover: border brightens to solid white; tooltip appears above the button
- Use for: the secondary quick-actions on expanded hover cards. The Play circle here is **white-filled with black icon** (it's the primary in this micro-context), while + and ⌄ remain outlined

**Sign Up CTA (Public/Marketing)**
- Background: Netflix Red (`#E50914`)
- Text: White (`#FFFFFF`)
- Icon: optional right chevron (›) after label
- Border: none
- Radius: 4px
- Padding: 8px 24px
- Font: Netflix Sans 16px / weight 500 (or 18px on the marketing homepage hero)
- Default: red pill with white text
- Hover: background darkens to Deep Red (`#B81D24`)
- Use for: "Get Started", "Sign Up", "Restart Your Membership" — public-facing marketing CTAs only. **Never** use red inside the authenticated app.

### Cards & Containers

**Poster Card (Rail Item)**
- Background: poster artwork, full bleed
- Shape: rectangular, aspect ratio 16:9 (landscape) — Netflix's primary card shape since 2020
- Radius: 4px on the card; the poster image fills it edge-to-edge
- Width: ~230px desktop, ~160px mobile (responsive — fits ~6 per row on desktop)
- Height: derived from 16:9 ratio
- Shadow: none in default state
- Default: just the artwork, no overlaid metadata
- Hover (this is the signature interaction):
  - Scales from `1.0` to `1.5x` over 150ms ease-out (300ms delay before triggering)
  - z-index raises above neighbors
  - Card pushes adjacent cards aside (the rail content shifts horizontally to make room)
  - Metadata panel slides up from inside the card: title (logo art if available, else typeset), match score, maturity rating, runtime, genres
  - Three quick-action buttons appear (Play filled, + outlined, ⌄ outlined)
  - Trailer begins muted autoplay after 800ms inside the expanded card
  - A subtle white 2px border may appear around the expanded card
- Use for: every item in a horizontal rail — Trending Now, Continue Watching, etc.

**Billboard Hero**
- Background: full-bleed still image or muted autoplay video
- Width: 100% of viewport
- Height: ~56vw on desktop (roughly the 16:9 ratio of a TV) capped at ~80vh
- Layered content (bottom-left third):
  - Title logo artwork (PNG/SVG) at ~30% of viewport width
  - Synopsis paragraph: max-width ~36rem, white text at weight 400, ~16px
  - Button row: Play (white) + More Info (dim gray)
  - Maturity rating chip in the top-right of the layered content area
- Gradient overlay: `linear-gradient(180deg, transparent 0%, rgba(20,20,20,0) 50%, #141414 100%)` — dissolves the bottom into canvas
- Audio toggle: small circular mute/unmute button in the bottom-right
- Use for: the single featured title at the top of Home, Movies, TV Shows, and category pages

**Hover Card Expanded Panel**
- Background: Elevated Black (`#181818`)
- Width: 1.5x the original card width
- Radius: 4px
- Shadow: `rgba(0, 0, 0, 0.75) 0px 3px 10px` — a real, hard drop shadow (one of the only places shadows are used)
- Top: the artwork or autoplaying video at 16:9
- Body: padding 16px, contains metadata row + synopsis + quick actions
- Bottom edge: expand arrow (⌄) that opens the full detail modal
- Animation: fades + scales in 150ms after hover delay

**Detail Modal**
- Background: Elevated Black (`#181818`)
- Width: ~850px max, centered with auto margins
- Height: viewport height auto, scrollable
- Radius: 8px on all corners
- Backdrop: page dims to 70% black with a subtle blur
- Top: full-width hero with trailer autoplay, title logo overlaid bottom-left, Play + Add + Like buttons
- Body sections: synopsis, cast, genres, "More Like This" grid (rows of poster cards at 1.0 scale)
- Close button: ⊗ in top-right corner, 36px circle, `rgba(20,20,20,0.6)` background

**Top 10 Ribbon Card**
- A special poster-card variant for the "Top 10" row
- Massive number (`1`–`10`) rendered in white outline at ~80% of card height, sitting to the left of the poster
- The poster sits half-overlapping the number, creating a layered "rank + art" composition
- This is the only place Netflix uses display numerals at extreme size

### Inputs & Forms

**Text Input (Account, Search)**
- Background: `rgba(22, 22, 22, 0.7)` — slightly darker than canvas with a faint translucency
- Text: White
- Placeholder: Mid Gray (`#808080`)
- Border: 1px solid `rgba(128, 128, 128, 0.7)` default; 1px solid White on focus
- Radius: 4px
- Padding: 16px 20px
- Font: Netflix Sans 16px / weight 400
- Default: dark recessed field, gray placeholder
- Focus: border brightens to white, no glow, no color shift
- Floating label: the placeholder shrinks to 12px and lifts to the top edge of the field on focus (animated)

**Search Bar (Top Nav)**
- Initial state: a 24px magnifier icon in the top nav, white
- Expanded state: clicking the icon expands a 240px wide text input to its left, slide-in animation 200ms
- Background: `rgba(0, 0, 0, 0.75)`
- Border: 1px solid White
- Radius: 0 (square, the one exception to the 4px radius rule)
- Padding: 8px 12px

**Maturity Rating Selector / Profile Picker**
- A grid of 96px avatar tiles with thin white border on hover
- Each avatar is square with 4px radius
- Add a "+" button to add a profile, with a dashed border instead of solid

### Navigation

**Top Nav (Authenticated)**
- Container: full-width horizontal bar, fixed to top of viewport
- Height: 68px
- Background at scroll-top (y=0): transparent with the page's top scrim gradient bleeding through
- Background after scrolling (y>10px): solid Header Black (`#000000`), transition 200ms ease
- Left: Netflix red wordmark (`#E50914`) at ~24px height
- Center: primary links — Home, TV Shows, Movies, New & Popular, My List, Browse by Languages
  - Font: Netflix Sans 14px / weight 400
  - Color: Soft White (`#E5E5E5`) default, White (`#FFFFFF`) on hover or active
  - Gap: ~20px between links
  - Active link is white; inactive links are soft white
- Right: search icon, Kids profile shortcut (sometimes), notifications bell, profile avatar (28px square with 2px radius) with a dropdown chevron

**Top Nav (Public/Marketing)**
- Same height (68px) but always solid Header Black
- Left: red wordmark only
- Right: Language dropdown (white text, white outlined chevron) + red "Sign In" button

**Mobile Nav**
- Hamburger replaces center links
- Wordmark slightly smaller (~20px height)
- Search icon collapsed into the hamburger menu
- Profile avatar stays at top-right

### Image Treatment

- **Aspect ratios used**:
  - 16:9 (landscape poster — the primary card shape since 2020)
  - 2:3 (portrait poster — used only for "Coming Soon" rails and some legacy categories)
  - 16:9 / 21:9 (billboard hero — image or video)
  - Square 1:1 (profile avatars only)
- **Full-bleed vs padded**: All artwork is full-bleed inside its card. There is never internal padding inside a poster card. The 4px radius clips the image at its edges.
- **Masking**: No circular masks anywhere. The only rounded corners are the 4px card radius and the 50% profile avatars (square with 2px radius in newer designs).
- **Lazy loading**: Standard `loading="lazy"` with a Card Black (`#2F2F2F`) placeholder. Image fades in over ~200ms.
- **Title logo artwork**: Featured titles ship with a "title treatment" — a stylized PNG/SVG of the title logo with transparent background, used in the billboard hero and detail modal. Typeset titles are a fallback, never the default.

### Decorative Elements

- **N Ribbon Badge**: A small red "N" badge in the top-left of original-content posters. Renders as the Netflix wordmark "N" letterform, ~18px tall, with a thin vertical red bar attached underneath like a ribbon. Used only on Netflix Originals.
- **"NEW EPISODE" / "RECENTLY ADDED" Pills**: A small red horizontal pill in the bottom-left of a card, ~10px tall, white text at 11px weight 700. Indicates new content. The only place Netflix Red appears on regular content cards.
- **Top 10 Numerals**: Massive white outlined numbers (1–10) rendered next to poster cards in the Top 10 rail. Outline-only (transparent fill, 8px stroke).
- **"% Match" Score**: Match Green (`#46D369`) at 14px weight 700, displayed in the metadata row of hover cards and detail modals. The only green pixel on the entire site.

### Footer

- Background: Canvas Black (`#141414`) — same as page, not a darker shade
- Text: Mid Gray (`#808080`)
- Padding: 70px horizontal, 30px top, 50px bottom
- Max-width: ~1000px centered
- Structure:
  - Top: a "Questions? Call 1-844-505-2993" line, Mid Gray, slightly larger
  - 4-column link grid below
  - Bottom: a language selector pill (matches the top nav's), a service-code small line, copyright
- Column headers: none — Netflix's footer is unusual in that it has no headers, just four columns of equal-weight links
- Link style: Mid Gray (`#808080`), 13px weight 400, hover underlines
- Language selector: 1px solid Mid Gray border, transparent background, downward chevron, 4px radius (one of the few non-pill selectors), padding 8px 24px

## 5. Layout Principles

### Spacing System
- **Base unit**: 4px (Netflix uses a tighter base than the 8px standard, allowing fine control over rail gaps and card spacing)
- **Scale**: 4 / 8 / 12 / 16 / 20 / 24 / 32 / 48 / 64
- **Section vertical padding**: 48px between rails on desktop, 24px on mobile
- **Card gap within rail**: 4px between adjacent cards
- **Page edge gutter**: 60px desktop, 16px mobile — the rail content starts here and bleeds beyond on the right

### Grid & Container
- **Max content width**: none for rails (they bleed off both edges), ~1000px for footer, ~850px for detail modals
- **Rail layout**: a horizontal flexbox with `overflow-x: hidden` and a transform-translated track. Pagination arrows (left/right) appear on hover at the edges.
- **Detail page grid**: a single-column layout with episode list on top, "More Like This" rail below, "About" section at the bottom
- **Footer grid**: 4 equal columns on desktop, collapses to 2 columns on tablet, 1 column on mobile

### Whitespace Philosophy
Netflix's whitespace philosophy is "density with breathing room." The rails themselves are tightly packed (4px gaps between cards, ~48px between rails), but the **hover-expand interaction creates whitespace dynamically** — when you hover a card, its neighbors push aside and a halo of space appears around the expanded card. Static space is minimal; interactive space is generous. The eye never sees an "empty" page because the next rail always peeks above the fold.

### Border Radius Scale

| Radius | Use |
|--------|-----|
| 0 | Search input (the one exception) |
| 2px | Maturity rating chips, "N" ribbon body |
| 4px | Buttons, cards, posters, modals (the default for almost everything) |
| 8px | Detail modal corners |
| 50% | Profile avatars (older designs), quick-action icon buttons |

The radius scale is extremely tight: **4px does 90% of the work**. Where Mastercard reaches for full-pill 999px shapes, Netflix commits to a single small radius applied uniformly. This is what gives the UI its "TV interface" feel — TV UIs traditionally used minimal rounding because of resolution constraints, and Netflix carries that visual heritage forward.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| 0 | No shadow | The default — 95% of surfaces sit directly on canvas |
| 1 | `rgba(0, 0, 0, 0.75) 0px 3px 10px` | Hover-expanded card — a real, hard drop shadow that lifts the card above the rail |
| 2 | `rgba(0, 0, 0, 0.5) 0px 12px 24px` | Detail modal, dropdown menus |
| 3 | full-page backdrop dim (`rgba(0, 0, 0, 0.7)`) + 4px blur | Behind the detail modal, behind any full-screen overlay |

### Shadow Philosophy
Netflix uses shadows as **functional separation**, not atmosphere. The Level 1 hover-card shadow has only 10px blur and 75% opacity — it's a hard, defined shadow, not a soft halo. This is the opposite of Mastercard's airy 48px-spread shadows. Netflix wants you to feel the card "pop out" of the rail with a tactile snap, which requires a tight shadow that says "this thing is now above the page."

The dim canvas itself does most of the work — every other surface is the same near-black, so the eye reads depth through hue contrast (slightly lighter = more elevated) and shadow only on the active hover state.

### Decorative Depth
- **Billboard gradient fade**: the vertical gradient on the hero is a primary depth cue, telling the eye where the "page" starts
- **Rail edge fade**: a subtle 60px gradient on the right edge of each rail, fading to canvas, indicates "more content scrolls this way"
- **Hover-card scrim**: the bottom-gradient on hover cards is depth-as-legibility, not depth-as-style

## 7. Do's and Don'ts

### Do
- Use Canvas Black (`#141414`) as the default body background — never pure `#000000` (reserve that for the scrolled-state header and footer)
- Build content as edge-to-edge horizontal rails with poster cards bleeding off both viewport edges
- Implement the hover-scale interaction: 300ms delay → scale 1.0 → 1.5x → metadata fade-in → trailer autoplay at 800ms
- Use 16:9 landscape posters as the primary card shape (portrait 2:3 only for "Coming Soon" or legacy categories)
- Set headlines and body in Netflix Sans (or Inter as fallback) with **no letter-spacing**
- Use the ` • ` bullet separator between metadata pieces (year • rating • runtime)
- Keep button radius at 4px universally
- Reserve Netflix Red (`#E50914`) for the wordmark, the "Play" CTA, and original-content "N" badges only
- Use Match Green (`#46D369`) exclusively for the "% Match" score
- Add the vertical gradient fade on the billboard hero so it dissolves into canvas
- Use title-logo PNG artwork for billboard heroes whenever available — typeset titles are the fallback

### Don't
- Don't use pure black `#000000` as the page background — it crushes on OLED and loses the warm vignette
- Don't add letter-spacing to Netflix Sans (or any substitute) — the typeface is optically tracked
- Don't use uppercase for section titles or button labels — only the NETFLIX wordmark is uppercase
- Don't round cards or buttons at 8–12px — Netflix commits to 4px almost everywhere
- Don't use Netflix Red for hover states, links, or accents in the authenticated app — it should feel rare
- Don't add red color to any chrome (nav, footer, sidebar) — red is for play/originals only
- Don't use soft 48px+ shadows — Netflix shadows are tight and defined (10–24px blur)
- Don't add yellow, blue, or any "informational" color — the palette is intentionally restricted
- Don't use circular masks on content artwork — only on profile avatars
- Don't show all metadata at rest — most metadata only appears in the hover-expanded state
- Don't omit the ` • ` bullet separator in metadata rows — `|` or `/` breaks the brand voice
- Don't put visible scrollbars on rails — they should scroll horizontally with arrow buttons on hover only

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile | ≤ 599px | Nav collapses to hamburger; rails show ~2.5 cards visible (the half-card on the right is the "more content" affordance); hover-scale is replaced by tap-to-open-detail (no hover state); billboard hero drops to ~85vh; footer collapses to single column |
| Tablet | 600–999px | Nav shows wordmark + collapsed primary links; rails show ~3.5 cards; hover-scale enabled but smaller (1.0 → 1.3x); billboard hero ~70vh |
| Desktop | 1000–1399px | Full nav with all primary links; rails show ~5.5 cards; hover-scale at full 1.5x; billboard hero ~56vw |
| Wide | ≥ 1400px | Same as desktop but with ~6.5 cards per row visible; max content width on detail modal expands to ~1000px |

### Touch Targets
All interactive elements meet a 44×44px minimum on touch devices. Hover-card quick-action circle buttons (32–36px at desktop scale) grow to 44px on tablet/mobile. Nav links get extra vertical padding on touch to expand the tap area.

### Collapsing Strategy
- **Nav**: full links → hamburger. The wordmark stays visible at every breakpoint.
- **Rails**: visible card count drops proportionally. Cards never resize below ~120px wide.
- **Hover interaction**: disabled on touch devices. Tapping a card opens the full detail modal instead of expanding inline.
- **Billboard hero**: video autoplay disabled on mobile (data conservation); still image only. Bottom-left content stack stays the same proportionally.
- **Detail modal**: full-screen on mobile (no auto margins); slide-up sheet animation instead of fade-in.
- **Footer**: 4 → 2 → 1 column.

### Image Behavior
Poster artwork is delivered as multiple sized variants from Netflix's image CDN (typically 250px, 500px, 1000px wide). The browser picks the right size via `srcset`. Landscape 16:9 is the primary aspect ratio; portrait variants are pre-rendered server-side and not generated from landscape sources. Lazy loading is standard with a Card Black (`#2F2F2F`) placeholder.

## 9. Agent Prompt Guide

### Quick Color Reference
- Page background: "Canvas Black (`#141414`) — near-black with faint warmth, never pure `#000000`"
- Elevated surface: "Elevated Black (`#181818`) — used for hover cards and modals, one step lighter than canvas"
- Header/footer background: "Header Black (`#000000`) — pure black, signals chrome rather than content"
- Primary CTA: "White (`#FFFFFF`) background with Canvas Black text — the modern Play button"
- Brand red (use sparingly): "Netflix Red (`#E50914`) — wordmark, original-content badges, marketing CTAs only"
- Secondary CTA: "Dim Gray (`#564D4D`) at 60% opacity — for 'More Info' next to Play"
- Body text: "White (`#FFFFFF`)" / "Soft White (`#E5E5E5`)" for secondary
- Metadata text: "Mid Gray (`#808080`)"
- Match score: "Match Green (`#46D369`) — used exclusively for '% Match' indicators"

### Example Component Prompts
- "Create a horizontal rail of 16:9 poster cards: cards are 230px wide, 4px gap between them, 4px border-radius. The rail bleeds off both edges of the viewport. On hover (after 300ms delay), the hovered card scales from 1.0 to 1.5x over 150ms with ease-out, neighbors push aside, and a metadata panel slides in showing the title, '97% Match' in green (`#46D369`), maturity rating, and three circular quick-action buttons (Play filled, + outlined, ⌄ outlined)."
- "Design the billboard hero: full-bleed 16:9 still image or muted autoplay video at ~56vw tall. Layer the title-logo PNG artwork in the bottom-left third at ~30% viewport width, with a synopsis paragraph in white (`#FFFFFF`) below it (max-width 36rem, weight 400, 16px). Add two buttons: a Play button (white background, black text, ▶ icon) and a 'More Info' button (Dim Gray `#564D4D` at 60% opacity, white text, ⓘ icon). Apply a vertical gradient `linear-gradient(180deg, transparent 0%, transparent 50%, #141414 100%)` over the image to dissolve the bottom into canvas."
- "Build a top navigation bar: fixed to top of viewport, 68px tall. At scroll position 0, background is transparent with only a subtle top-scrim gradient visible. After scrolling 10px or more, background transitions to solid Header Black (`#000000`) over 200ms. Left side: Netflix Red (`#E50914`) wordmark at 24px height. Center: 6 primary links (Home, TV Shows, Movies, New & Popular, My List, Browse by Languages) in Netflix Sans 14px weight 400, Soft White (`#E5E5E5`) default, 20px gap. Right side: search icon, notification bell, 28px square profile avatar."
- "Create a detail modal: Elevated Black (`#181818`) background, 8px border-radius, ~850px max-width, centered with auto margins, scrollable. Backdrop dims the page to `rgba(0,0,0,0.7)` with a 4px blur. Top section: full-width 16:9 trailer autoplay with the title logo overlaid bottom-left, Play + Add (+) + Like (👍) buttons below. Then a metadata row (year • rating • duration in Mid Gray `#808080` separated by ` • `), then synopsis in white, then 'More Like This' grid of poster cards at 1.0 scale."

### Iteration Guide
When refining existing screens generated with this design system:
1. Audit the **radius** first — almost everything should be 4px. If you see 8px, 12px, or 16px, it's wrong (with the 8px modal exception).
2. Audit the **red** — Netflix Red should appear ≤ 3 times on any given page (wordmark + Play CTA + one optional N badge). If red is everywhere, reduce it.
3. Audit the **background** — if any surface is pure `#000000` (other than scrolled nav and footer), bump it to Canvas Black (`#141414`).
4. Audit the **typography** — Netflix Sans (or Inter fallback) with no letter-spacing, no uppercase outside the wordmark. If a section title is uppercased, lowercase it.
5. Audit the **metadata separator** — pieces must be joined by ` • ` with single spaces. Replace `|`, `/`, or em-dash.
6. Audit the **hover interaction** — if poster cards don't scale on hover, the page reads as "Netflix-themed" but not "Netflix." The scale interaction is the brand.

### Known Gaps
- Netflix Sans is proprietary and unavailable for general use. Inter from Google Fonts is the closest open-source substitute and works well at the same weights.
- The exact timing curves on hover-scale (`cubic-bezier(0.5, 0, 0.1, 1)` is a reasonable approximation) and the 300ms hover delay may vary slightly across Netflix's regional surfaces.
- Title-logo PNG artwork is licensed per-title and not available outside Netflix's CDN. For a Netflix-style clone, generate stylized title artwork manually or fall back to typeset titles in Netflix Sans bold.
- The "Top 10" outlined-numeral rail uses a custom rendering that may need an SVG approach to match the exact stroke weight and proportions.
- Netflix Red (`#E50914`) is a registered brand color. For non-affiliated projects, use a similar but distinct red (e.g., `#D32F2F`) to avoid trademark confusion.
- Mobile hover behavior differs significantly: the entire rail behavior changes from "hover-to-expand" to "tap-to-open-modal." A faithful clone must implement both interaction modes.
