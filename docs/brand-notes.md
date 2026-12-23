# Brand Notes for the Website

What the marketing and docs site takes from the Twiligent brand kit. Activepieces sets the structure; this file sets the surface. Sources: `frontend/public/brand-guidelines.md`, `frontend/public/tokens.json`, `frontend/public/Logos/README.md`, `frontend/public/App icons/README.md` and the font files in `frontend/public/fonts/`.

The kit has no guideline page images, banners or photography. The guidelines mention "Logo usage" and "Applications" pages, but those pages are not in the repository, so the rules below come from the written guidelines only.

## Palette

Since ADR-058 (2026-12-23) the public site takes the palette of the reference landing page the owner picked (peec.ai): a `#F7F7F7` ground, white cards, `#171717` ink, a flat `#171717` band for the closing call to action and the footer, one blue for links and focus, and colour only for status, tags and charts. The app keeps the ADR-056 palette. Only the logo files keep the brand red; they are never recoloured.

| Brand name | Hex | Role |
|---|---|---|
| `dusk` | `#171717` | Ink, the main button, the dark band |
| `paper` | `#FDFDFD` | Kept for the logo rules; the site ground is now `#F7F7F7` |
| `afterglow` | `#C9760F` | Warm highlights; as text always `afterglow-text` |

Semantic tokens in `site/src/index.css` (light / dark):

| Token | Light | Dark | Note |
|---|---|---|---|
| `surface` | `#F7F7F7` | `#111111` | Page ground |
| `surface-raised` | `#FFFFFF` | `#171717` | Cards, windows, menus, inputs |
| `surface-sunken` / `surface-hover` | `#F2F2F2` / `#EBEBEB` | `#1C1C1C` / `#262626` | Wells, chosen tabs, step pills |
| `line` / `line-strong` | `#EBEBEB` / `#8D8D8D` | `#262626` / `#737373` | Guide lines and hairlines; `line-strong` holds 3:1 |
| `ink` / `ink-muted` / `ink-faint` | `#171717` / `#666666` / `#8D8D8D` | `#F5F5F5` / `#A3A3A3` / `#8D8D8D` | Muted holds 4.5:1 on every ground; faint only inside pictures |
| `accent` / `accent-hover` | `#171717` / `#404040` | `#F5F5F5` / `#D1D1D1` | Button fill; `on-accent` flips with it |
| `accent-text` | `#155DFC` | `#7FABF5` | Links and focus |
| `success`, `info`, `danger` (+ soft) | `#08773E`, `#155DFC`, `#C8372D` | `#4CC38A`, `#7FABF5`, `#F08379` | Always with a word or icon |
| `violet` (+ soft, line) | `#5A50D8` / `#F0F2FF` / `#E8E8FA` | `#B2ACFF` / `#1F1D36` / `#2C2950` | Tag chips in pictures |
| `chart-1` to `chart-6` | `#266DF0`, `#C859FF`, `#FF7A59`, `#479FDB`, `#33753E`, `#F8D749` | lifted for the dark ground | The reference's chart series, in order |
| `shadow-window` | four steps, 4 to 1 percent black | stronger in dark | The reference's layered window shadow |

- **The reference greys quiet text at 50 percent ink**, about 3.4:1 on its ground. The site uses `#666666` instead so every paragraph holds 4.5:1; the look stays close.
- **No gradient** on the site any more: `bg-fold` is flat `#171717`. On it the white pill is the main action and the `dusk` pill (white outline) the second.
- **`.scheme-dark`** sets the dark tokens on one element, so a dark dashboard picture can sit inside the light page.
- Every text pair holds 4.5:1 and every mark 3:1 in both themes (checked 2026-12-23).

## Typography

Since ADR-058 the site sets text in Inter and headings in Geist, as the reference does. The app keeps Geist for everything (ADR-057).

| Role | Family and weight | Scale (size / leading / tracking) |
|---|---|---|
| Hero heading | Geist 520 | 64 / 57.6, -1.92px (40 / 40 on phones). One per page |
| Section heading | Geist 520 | 48 / 50.4, -0.03em (36 / 38 on phones) |
| Statement | Geist 520 | 24 / 28.8, -0.02em |
| Lead line | Inter 500 | 16 / 22.4, ink |
| Body | Inter 400 | 16 / 24 muted, 16 / 22.4 in the hero; -0.0125em across the site |
| Small | Inter 400 | 14 / 20 |
| Pictures | Inter 400 and 500 | 11 to 16 px, as the app draws them |
| Code | JetBrains Mono 400 | 14 / 22 |

- **Case:** sentence case everywhere, headings and buttons included. No uppercase.
- **Weights:** Geist at 520, between medium and semibold, for every heading; Inter at 400 for text, 450 for buttons and 500 for leads. No 700.
- **Files:** `inter-latin-variable.woff2`, `geist-latin-variable.woff2`, JetBrains Mono 400 and 500, all latin woff2 under the SIL Open Font License 1.1, credited in `THIRD_PARTY_NOTICES.md`.

## Logo

- **Primary:** `twiligent-lockup-horizontal.svg` on paper or white; `twiligent-lockup-horizontal-reversed.svg` (white word) on dusk. The site swaps them with the theme.
- **Single colour:** the white files on red, the fold gradient or photography; the dusk file for one-ink print.
- **Mark alone:** `twiligent-mark-color.svg`; single-colour `-red`, `-dusk`, `-white` below 24px and on any coloured ground. The mark is only red, dusk or white.
- **Clear space:** one ribbon thickness, about 18% of the mark height, on every side.
- **Minimum size:** lockup 24px tall on screen, mark 16px. Below 24px use a single-colour mark.
- **Never:** stretch, rotate, recolour, glow, shadow, outline, put the colour mark on red, or retype the wordmark.
- **Copy:** call it "the ribbon", never "the triangle". Write "Twiligent" with a capital T only.
- **Favicon:** `twiligent-favicon.svg` (red mark on dusk) with the 32px PNG and the 180px Apple touch icon (`twiligent-app-icon-dusk-180.png`).

## Corners, Shapes and Graphics

- **Radius:** capsules (`999px`) for buttons, badges and tags, echoing the ribbon's rounded ends; cards 16px; hero media and large feature blocks 24px; menus and tiles 10px; inputs and code blocks 6px. Nothing interactive has square corners.
- **Spacing:** 4px base; 48px between sections, 64 to 96px on marketing pages.
- **Shadows:** borders first; `shadow-md` only for hover and floating menus, `shadow-lg` for dialogs.
- **The one diagonal:** the ribbon's 60 degree angle, for cropped graphic bands, image masks and dividers. No other angles.
- **Graphic elements:** large crops of the ribbon in a single colour at 10 to 15% white on red or dusk, and 60 degree capsule bands from the cover. The ribbon stays whole and unstretched; crops bleed off an edge rather than cutting the mark into an unreadable sliver. No AI-brain or circuit imagery, no blue-purple gradients, no 3D renders of the mark.
- **Photography:** none in the kit; the site uses brand graphics and product mockups instead.

## Icons and Motion

- **Icons:** the guidelines name Lucide at 1.75 stroke. Since ADR-057 (2026-12-22) the site and the app both use the Hugeicons free set at a 1.7 stroke, as the reference interface does, credited in `THIRD_PARTY_NOTICES.md`. Icons take the colour of the text beside them. No emoji.
- **Type:** the kit names Sora and Manrope. Since ADR-057 the app is Geist, and since ADR-058 the site is Inter for text and Geist for headings; the kit's font files stay in `frontend/public/fonts` but are not loaded.
- **The fold:** elements enter by sliding 8 to 16px along the 60 degree diagonal while fading in, 220ms, `cubic-bezier(0.2, 0.8, 0.2, 1)`.
- **Hover and press:** colour changes only, 150ms. No bounces, no spinning the mark.
- **Reduced motion:** movement becomes a plain fade.
- Larger scroll effects borrowed from Activepieces keep these rules: no rotation of the mark, the diagonal for slides, blur and fade for text.
- **Landing page motion (ADR-058):** measured from the reference. The hero settles in over 900 ms on `cubic-bezier(0.22, 1, 0.36, 1)` (12 px for text, 24 px for the tabs and picture); a block scrolled into view rises 14 px out of a 2 px blur over 900 ms; a swapped picture sharpens from a 2 px blur and 0.97 scale over 350 ms on `cubic-bezier(0.33, 1, 0.68, 1)`; a hero tab's bar fills over its 7 or 8 seconds and opens the next tab; Claude's steps arrive 8 px up, one every 550 ms; buttons change colour over 420 ms on a spring curve with a 1.5 percent overshoot. The pause control freezes every loop and the tabs, and reduced motion turns movement into a short fade.
- **Product previews:** measured from the Activepieces previews and reused as they are. A cursor glides 0.72s on `cubic-bezier(.5,.02,.2,1)`, fades 0.26s, presses to 0.82 scale with a ring growing from 0.35 to 1.9 over 0.48s. Menus open in 0.36s on `cubic-bezier(.16,1,.3,1)` from 10px and 0.95 scale, and close in 0.2s. Content swaps fade over 0.26s from 4px. Charts draw their line in 1.6s with the fill rising after it; numbers count up and are never shown blurred. Each preview loops in 8 to 17 seconds and only while on screen.

## Voice

- Short declarative sentences; the outcome first, then the detail.
- "We" for Twiligent, "you" for the reader; never "users".
- Sentence case; no exclamation marks, emoji or hype words ("revolutionary", "magic", "10x").
- At most one light metaphor per screen (dusk, glow, fold, edge).
- Errors say what happened and what to do.
- **Tagline:** "Intelligence, folded into everything." for covers and social; never in product UI. Since 2026-11-04 the site's pages do not use it: the owner chose headlines and buttons that say plainly what the product does and what a button leads to ("YouTube and Instagram analytics in one dashboard", "Create an account").
- **Promise:** clarity from many sources, folded into one picture.
- **Personality:** sharp, not cold; calm, not quiet; warm, not cute.
- The project rules also ban em dashes, en dashes and diagonal arrows.

## Theme

The brand defines both a dusk and a paper theme. The site follows the system setting and has a toggle, like the app: dusk is the default when the system gives no preference, matching the brand's decks, social and app icon.
