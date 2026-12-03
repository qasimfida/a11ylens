# Design system — Reference-aligned product presentation

This is the visual and interaction contract for the a11ylens website and
shadow-root toolkit. Product truth and AGENTS.md accessibility/privacy gates take
precedence. The supplied reference informs space, rhythm and composition, never
copy, assets, certifications or compliance claims.

## Measured reference baseline

Inspect https://accessibe.com/accesswidget in a browser at 1440 × 1000 before
making visual changes. The 2026-11-21 inspection found a 50 px / 60 px regular
hero heading, 36 px section headings, 12 px action corners and warm-white hero
surfaces. Use cocoa ink #352017, orange #ff7f00 and our local DM Sans as an
original geometric alternative. Use only original or locally owned assets.

The marketing site intentionally keeps this light brand presentation even when
the OS requests dark appearance. The hosted demo pins its popup to the light brand with
`--accessiblit-color-scheme: light` on its host. Other package integrations
continue to follow the OS by default; the page Dark mode feature remains
available for visitor choice. Forced colours still override both. Browser metadata must match actual
page backgrounds in both OS appearances.

## Art direction

Use warm paper, cocoa ink and a orange accent. Pair spacious, balanced
headlines with small editorial labels and generous reading measures.
Prefer asymmetric product compositions, fine rules and soft, tactile surfaces to
repeated generic cards. Use the existing locally hosted DM Sans on the website;
the drop-in toolkit keeps its system font and makes no network requests.

- Light surfaces: paper #fff5e9, white and pale apricot #fae5d0.
- Text: cocoa #352017 and muted umber #684b3a.
- Dark widget: cocoa #332118, cream text #fff6ee and peach controls #ffb274.
- Primary action: Display P3 orange `color(display-p3 0.937 0.5254 0.196)` on
  wide-gamut displays, with sRGB #ff7f00 and cocoa foreground #352017. Use
  copper #783611 for links and outlines.
- Shapes: framed browser surfaces and restrained outlined orbits. Use static, low-opacity dot textures and outlined abstract orbits at hero edges,
  keeping the reading area quiet and text on a measured opaque surface. Decorative layers
  are non-interactive and never the source of meaning.
- Radius: 24 px feature surfaces, 16 px document surfaces, 12 px action corners.
- Spacing: 8 px rhythm; 64–112 px desktop section padding, 40–64 px mobile.
- Layout: maximum 81.25 rem; 70 px desktop gutters at 1440 px; safe-area mobile
  gutters and 320 px reflow.
- Marketing surfaces remain light under either OS scheme to match the reference;
  ordinary toolkit integrations continue to honour the OS dark preference. Forced colours
  retain system palettes. Never place
  essential text on an unmeasured translucent surface.

## Motion language

Motion describes hierarchy: a wide product stack converges into a centred demonstration, related cards
settle into a grid and actions acknowledge hover. No looping ornaments, autoplay
carousels, cursor followers, scroll hijacking or animation-dependent content.

- Entry: content settles once over 650 ms and 20 px. Decorative hero layers
  converge over 1000 ms with up to 80 px travel on desktop; mobile travel is
  limited to 12 px to preserve caption clearance. The final state is static.
- Hover: fine pointers only; up to 3 px lift or 1.015 scale, 180–220 ms. Transform
  action surfaces rather than changing their dimensions. Selected journey cards
  use a single grid-layout update and a 450 ms FLIP transform; native selection
  buttons stay outside that moving grid. Keyboard selection settles immediately.
  Keep focus rings intact.
- All animation is transform/opacity only. Never transition all properties.
- Reduced motion, forced colours, print and the toolkit's Stop animations setting
  suppress motion. Preference changes cancel active effects immediately.
- Focus cancels motion; never move a control containing keyboard focus. Visible
  content, links and controls must work before JavaScript and without it.
- Apply motion progressively across authored pages, including documentation.
  Never delay the real toolkit's initialization to animate marketing content.

## Page and content system

Use a shared navigation and footer for Home, Toolkit, Documentation, About,
Contact and FAQ. Documentation retains deep links to installation,
options and framework sections. Contact offers real maintainer channels, never a
nonfunctional form. The home support section states that the toolkit is free under MIT without invented tiers.

Every framework guide must explain loading, initialization and lifecycle cleanup;
SSR frameworks initialize only in the browser. WordPress and Shopify instructions
must describe manual integration honestly rather than claiming a native plugin.
Keep existing published-package availability warnings accurate.

## Toolkit

Use the home page's cocoa ink #352017, orange #ff7f00, warm paper #fff5e9 and
white cards. Use 12 px action corners, 20 px cards, a 24 px panel frame and regular-weight
heading typography. Keep the header flat rather than using a decorative gradient. Group labels,
visible descriptions and native controls remain central. Express selection with
words and states, not colour alone. Keep 44 px action targets, 24 px minimum radio
targets, open dialog semantics, no focus trap, and Escape focus return. Small
hover feedback may enhance controls, but the toolkit never depends on animation.
Do not transform the entire launcher or panel: positioning and focus protection
belong to the core lifecycle.

## Review gate

Audit every authored route with axe, keyboard, links, no third-party requests,
320 px reflow, dark mode, forced colours and reduced motion. Test motion
cancellation and final resting states. Report real bundle size, screenshot
results and remaining human screen-reader checks. Keep the core API unchanged.

## Inner-page editorial composition

The About reference (https://accessibe.com/about, inspected 21 November 2026)
provides composition cues, not reusable content or assets: centred 50/60 px
regular-weight desktop heroes, generous white space, a staggered mosaic,
broad orange story sections and a structured dark cocoa footer. Use original product
facts and locally owned toolkit images. Never invent customers, awards or team
photographs. Keep the existing home composition intact.

Inner pages omit breadcrumbs and share a centred hero, 24 px tactile surfaces and the
same footer. Documentation pairs a desktop contents rail with a readable article;
the rail becomes normal flow on smaller screens. FAQ answers use native details
and summary, with privacy and limitations expanded for direct links. Contact
provides real email and issue links. The former Pricing route is removed; optional support lives on the home page.
Its static Donate button is focusable, aria-disabled and described by a visible
“Donations coming soon” note; a native title provides the same hover message.
It must not navigate or imply that payment collection is available.

The hosted toolkit explicitly inherits the light brand through
`--accessiblit-color-scheme: light` on its host. Ordinary package embeds remain
system-aware; forced colours always retain operating-system priority. No new
JavaScript option or persisted appearance preference is introduced.

## Compact toolkit controls and hints

Binary features use two compact neutral cards per row with inset switches and a quiet header rule, with one visible name and
description. Switches have no repeated On/Off text: a moved knob, a changed track
colour and aria-pressed expose state. Selection must not repaint the whole card.
Keep action targets at least 44 px while reducing padding and icon sizes.
Cap the desktop popup at 400 × 680 px; smaller viewports still control its actual size.

Option lists remain native radio groups. Text alignment uses distinct icon-only
choices with accessible names and hover/focus hints. Cursor options preserve their
pointer artwork when selected; colour, a heavier stroke and a stronger boundary
supplement the checked state. Other option lists may use selected checkmarks.

The header uses 12 px padding and a centred, wrapping row of at most six frequent actions, selected
through registry metadata: Dark mode, High contrast, Reading guide, Reading mask, Stop animations and Focus
highlight. These are shortcuts to the same store, respect feature exclusions and
are prepared on first open. Names distinguish shortcuts from the full controls.

Close has no outline, border or hover frame. Its solid 3 px icon becomes orange on
hover/focus; contrast is measured for the painted icon rather than an absent ring.
Keep its 44 px hit area and preserve Escape focus return. Forced colours always
use the operating system palette.

Icon actions have persistent hover/focus hints, black with white text in light
mode and white with black text in dark mode. Forced colours use the system palette.
Hints occupy an owned sibling layer, stay inside the visible viewport and hide on
Escape, scroll or viewport changes. They add no runtime requests. Construct hint
DOM and CSS only after the first action receives pointer or keyboard attention.

The shared logo is editable through `src/ui/brand.ts`; see [branding](branding.md)
for synchronising website assets and real panel previews. Avoid independent logo
copies or mock panel illustrations that drift from the working widget.

## Public name and integration marks

The visible product name is **a11ylens**. Keep `Accessiblit`, package paths,
TypeScript symbols and the storage key stable for existing integrations. Use the
Paytone One outline wordmark and lens-framed lowercase l monogram in site
headers/footers, the popup, launcher, favicon and social artwork. Integration marks are locally authored inline SVGs;
retain readable platform names and hide decorative paths from assistive technology.

The home support section offers a static Donate button with “Donations coming soon”
on hover and a visible explanation. It must not collect payments or navigate until
the maintainer supplies a destination. Do not advertise a separate Pricing page.

## Shared editorial components

All eight routes use one build-time footer partial: brand, toolkit, integration
links and project information. Framework links point to real install-guide
anchors, including React, Next.js, JavaScript, TypeScript, WordPress, Shopify,
Angular and Vue. No runtime request is needed to render shared content.

Toolkit, Documentation, Contact and FAQ heroes use the homepage's warm paper,
centred eyebrow, balanced regular-weight headline, generous reading measure and
orange action treatment. Documentation uses a clearly grouped contents rail,
numbered integration steps and distinct code surfaces without hiding content
behind JavaScript. FAQ and home share the same native disclosure component,
chevron, separator and answer spacing.

Use original outlined platform symbols in integration tiles, with visible names.
The brand uses Paytone One outlines: the complete lowercase a11ylens wordmark
frames its l with lens corners; the monogram reuses that lowercase l. The editable
source remains `src/ui/brand.ts`. Keep it distinct from platform trademarks.

Popup cards use compact 16 px surfaces, clear labels and descriptions, and an
inset switch dock. Only the switch track and knob change with binary state;
never recolour the entire card. Centre six registry-driven shortcuts in one
wrapping row. Keep every shortcut 44 px, so narrow widths wrap rather than
shrink targets or overflow. Native pressed states, focus visibility, tooltip
behaviour and forced-colour support remain mandatory.

## Navigation and scrolling

Remove breadcrumb rows beneath the header. Mobile navigation opens downward
from a native details/summary disclosure; the desktop navigation stays visible.
Only one navigation is exposed at each breakpoint. Escape closes the drawer and
returns focus to its summary; outside clicks and leaving the drawer close it
without stealing focus. Keep a scrollable drawer on short screens and no focus
trap. Native links and no-JavaScript navigation remain available.

Use native smooth document scrolling for fragment links when reduced motion,
forced colours and Stop animations do not prohibit it. Preserve URLs, history,
modified clicks and ordinary cross-document navigation; the latter has no scroll
journey to animate until the destination loads. Keep anchor clearance below the
sticky header. Entry motion extends to article sections, FAQ disclosures and
footer columns, without opacity-hidden content or nested moving surfaces.

Footer order is brand, Toolkit, Project, Integrations, Good to know. About,
Contact and Options reference appear only in Project, never as a trailing row.
On small screens the brand spans a compact two-column link grid; preserve at
least 24 px targets and readable labels. Hero eyebrows, headlines and ledes share
the same centre axis at every viewport size. Decorative textures/orbits are
static, non-interactive, clipped to their own section, and hidden in forced
colours and print.

## Full-bleed heroes and dimensional motion

Every authored hero spans the viewport; a nested `.wrap` limits its readable
content. Use the same warm paper, dot texture and orbital placement across
routes, including About, Options and the error page. Never use viewport-width
breakout tricks that introduce horizontal scrolling.

Original CSS sculptures express depth through three translucent orange planes and
fine elliptical orbits at the hero edge. On entry their layers assemble once,
with staggered perspective transforms, then settle. Scrolling may gently rotate
the decorative sculpture; it never moves text, steals scroll, hides content or
requires dragging. Do not load 3D engines, videos or remote assets. Reduced
motion, forced colours, print, hidden documents and Stop animations cancel the
sculpture effects; keyboard focus also cancels current effects. The static
composition remains the complete fallback.

## Popup body: icon-led tiles

Keep the existing popup header, branding, close action and shortcut row unchanged.
The body uses a pale neutral canvas, two columns of centred white cards, circular
icon wells, round orange stepper buttons and clear group headings. Descriptions
remain visible and native labels, button names and radio semantics remain intact.
Range and ordinal-stepper features occupy one tile; option groups span both
columns. Binary tiles retain inset switches and never repaint the complete card.
At very narrow widths use one column rather than shrink the 44 px stepper targets
or clip translated text. System dark/forced colours and text-spacing reflow take
priority over the light reference. This section supersedes the earlier compact
body alignment rules only; it does not change the header or the public API.

## a11ylens identity and type pairing

Paytone One is reserved for the outlined wordmark and its matching lowercase l
monogram. Use original lens corners, the current orange/cocoa palette and optical
spacing suitable for small controls. Brand assets use currentColor and respect
forced colours. Do not load a Paytone font at runtime.

Pair the logo with locally hosted DM Sans for website headlines, reading text,
navigation and controls. Use weight 500 for large headlines, 600 for section
headings/labels and 400 for reading text, with familiar system monospace for code.
The hosted widget may use that already-loaded DM Sans through a CSS font-family
hook; standalone embeds retain a system fallback and never fetch fonts.

Update visible product names, metadata, logo assets, favicon, social artwork and
current user documentation. Preserve Accessiblit globals/types, React helper
exports, package paths, URLs, selectors and the storage key for compatibility.
Generic accessibility terminology and historical reports are not product names.
This rebrand supersedes prior instructions to retain the old header branding;
its structure, controls, semantics and accessible focus behaviour remain intact.

## Primary-orange identity and filled actions

The wordmark l and lens corners match `--brand-orange` in every light-brand
header/footer and the hosted popup. Use the same primary orange in standalone
logo assets and orange-on-cocoa favicon artwork. Page colour palettes, forced
colours and print keep priority. Interactive launcher/emblem marks retain
contrasting foreground ink so their action remains identifiable.

Orange-filled actions use transparent borders to preserve layout without a dark
frame. This applies to site actions and popup steppers, selected radio options,
active shortcuts, switch tracks, reset and launcher. Retain neutral boundaries
for unselected controls and system boundaries in forced colours. Hover can
lighten the fill; keyboard focus must retain its separate visible indicator.
Assess the actual painted control identifier: a boundary where one exists, or
the visible label/icon for a borderless action. Keep at least 3:1 identifier
contrast and the independent 4.5:1 text gate; never measure an unpainted border
as if it were visible.

## Current identity revision — 3 December 2026

This revision supersedes earlier orange/cocoa, DM Sans and legacy-package rules.
The product is a11ylens; the package is @widgets/a11ylens and the browser global
is A11yLens. Canonical types and React helpers use the A11yLens prefix. Retain
legacy exported aliases and the single accessiblit:v1 storage key so saved
preferences survive. Repository URLs, private selectors and historical evidence
are integration identifiers, not visible product names.

Use locally hosted Paytone One at weight 400 for display headings and Plus
Jakarta Sans at weights 400–800 for reading text, navigation and controls.
Standalone widgets retain a system fallback and never fetch fonts. Logos remain
Paytone outlines from src/ui/brand.ts; every placement shares this geometry.

Use ivory #f8faf7, sage #eaf2eb, deep ink #17342d and teal #236d60. Primary
buttons pair teal with white; dark surfaces use pale mint with deep ink. Keep
neutral control boundaries and independent keyboard focus indicators. Selection
states remain perceivable without colour, and forced colours retain priority.
The l and lens corners use the primary teal on light surfaces and its contrasting
mint variant on dark surfaces. Do not introduce unrelated accent palettes.
