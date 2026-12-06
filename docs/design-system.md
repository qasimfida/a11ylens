# Design system — a11ylens

This is the visual and interaction contract for the website and shadow-root
widget. Product truth, accessibility, visitor preferences and privacy take
precedence over decoration. Use original copy, code and locally owned assets.

## Reference and direction

Inspect https://accessibe.com/accesswidget in a browser at 1440 × 1000 when
revising composition. The 3 December 2026 inspection measured its regular hero
heading at 50 px / 60 px. Use its generous spacing and clear hierarchy as
composition references; never copy assets, claims, text or icons. Inner-page
composition also draws on the previously inspected About reference.

Our own direction is quiet ivory, sage and deep teal, with expressive display
type and restrained reading text. Avoid competing accent palettes, repetitive
card grids, invented customers, certifications or compliance claims.

## Typography

- Paytone-derived A11yLens Display, weight 400: website display headings.
  Preserve the original Paytone One outline identity. The subset name honours
  the font license; see branding.md.
- Plus Jakarta Sans, weights 400–800: reading text, navigation and controls.
- Native UI monospace: code and commands.
- Self-host both website fonts, preload them and use font-display: swap.
- Standalone widgets use system fonts and never fetch fonts. The hosted demo
  reuses its already-loaded reading font through --accessiblit-font-family.
- Balance headings, keep readable measures and preserve text-spacing overrides.
- Use the shared website type tokens in layout.css: hero titles 28–44 px,
  regular section headings 25.6–32 px, larger inner-page sections up to 38.4 px,
  and lead copy 18 px desktop / 16 px mobile at the default browser text size.
  Keep the root reading size at 100% (normally 16 px); do not shrink navigation,
  captions, code, logo artwork or widget targets to reduce display text.

## Palette and surfaces

- Ivory #f8faf7 and white: page and card surfaces.
- Sage #eaf2eb: quiet sections, icon wells and the popup canvas.
- Ink #17342d and muted #536860: reading text.
- Teal #236d60 with white: primary actions; #19584d for hover.
- Neutral #71867e: control boundaries; retain independent focus indicators.
- Dark widget: #142925 with #eff6f1 text and #a6d7c4 accents.
- Logo l and lens corners match the primary teal on light surfaces and the
  contrasting mint variant in dark integrations. Geometry stays identical.
- Filled actions have transparent borders, rather than dark frames. Hover may
  deepen the fill; keyboard focus keeps a separate visible indicator.
- Measure actual painted labels/icons or boundaries, never transparent borders.
  Text needs 4.5:1 and control identifiers need 3:1.
- The marketing site intentionally stays light under either OS appearance; its
  hosted demo pins --accessiblit-color-scheme: light. Ordinary embeds follow
  the OS. Forced colours always use system palettes; print removes decoration.
- Theme metadata must match the actual page background.

Use tactile surfaces, fine rules, 24 px feature surfaces and 12 px action
corners. Follow an 8 px rhythm, with 64–112 px desktop section padding and
40–64 px mobile padding. Maximum content width is 81.25 rem, with safe-area
mobile gutters and 320 px reflow. Decorative textures and abstract shapes stay
non-interactive, low-opacity and clipped to their own sections.

## Layout and shared components

All eight authored routes use one shared navigation and build-time footer.
Footer order is brand, Toolkit, Project, Integrations and Good to know. Project
contains About, Contact and Options reference. Integration links resolve to real
guide anchors, including React, Next.js, JavaScript, TypeScript, WordPress,
Shopify, Angular and Vue. Mobile uses a compact two-column footer link grid.

Every hero is full width with a nested .wrap for reading content. Eyebrows,
headlines and ledes share one centre axis; omit breadcrumb rows. Documentation
uses a contents rail and readable article, normal flow on small screens. FAQs
use the homepage's native details/summary pattern. Contact exposes real
maintainer channels, never a nonfunctional form. Support stays on the home page;
there is no Pricing route. Donate remains focusable, aria-disabled, with visible
and hover text saying “Donations coming soon”; it never collects payments.

Mobile navigation is a native details disclosure opening downward. Escape closes
it and returns focus to its summary; outside clicks and leaving close it without
stealing focus. Keep a scrollable short-screen drawer, no focus trap and working
links without JavaScript. Native smooth fragment scrolling preserves history,
modified clicks and anchor clearance. Never hijack cross-document navigation.

## Motion

Progressive, interruptible motion describes hierarchy without delaying content.
Section reveals follow viewport progress across 20 px: scrolling down settles
them and scrolling upward reverses the same motion. Resting or offscreen
elements release their effects. Content stays visible throughout. The five hero layers scrub with scroll position: four illustrative cards shrink
and converge only after the main image reaches the viewport centre. Each back
card retains an approximately 8% exposed strip: two vertically separated on the
left, one on the right and one below, avoiding sticky navigation. They spread
again on reverse scroll. The decorative preference chip becomes an edge in the
compact stack rather than remaining fully readable. Geometry is cached outside scroll frames; the mobile composition is
compact and motion preferences retain a static five-layer view. Fine-pointer hover
uses at most 3 px lift or 1.015 scale over 180–220 ms. Journey selection uses one
layout update and a 450 ms FLIP transform; its controls stay outside the moving
grid and keyboard selection settles immediately.

Animate transform/opacity only, never all properties. Do not move focused
controls, hide content until animation, loop ornaments or hijack scrolling.
Original CSS sculptures may assemble and gently rotate with scrolling; never
load a 3D engine or remote asset. Reduced motion, forced colours, print, hidden
documents, keyboard focus and Stop animations cancel effects immediately.

## Widget

Keep a non-modal named dialog, semantic groups, visible labels/descriptions,
logical focus order, no trap and Escape focus return. Cap the desktop panel at
400 × 680 px while respecting smaller visual viewports and 400% zoom. Aim for
44 px actions; no target may fall below 24 px. Never transform the entire panel
or launcher: the core owns placement and focus protection.

The header has one row: monogram, a title/description block and the close action.
Do not add a separate brand name or wordmark. A visible subtitle labels the
centred, wrapping row of six registry-driven
shortcuts: Dark mode, High contrast, Reading guide, Reading mask, Stop animations
and Focus highlight. Respect feature exclusions and prepare controls on first
open. Close has no frame; its 3 px painted icon changes to the focus colour while
keeping its 44 px target. Other controls use a 3 px inset focus indicator;
forced colours use a system-colour border because box shadows are suppressed.
Primary actions deepen on hover and show an inset press effect without moving.
Neutral choices fill on hover and return to accent text on a neutral surface
when selected. Forced colours retain operating-system priority.

The body uses two columns of centred cards, circular icon wells, round steppers
and clear headings. Option groups span both columns. At narrow widths use one
column rather than clip text or shrink targets. Short screens use two-row
compact binary cards with 6 px padding and the viewport's available height;
preserve font sizes and user text spacing. While this expanded short panel is
open, hide its launcher to avoid overlap. The close button and Escape restore
the launcher and return focus; tabbing to the host page still closes the panel.
Binary cards are single native pressed-state buttons. The icon, visible label
and description form one click target; a check mark supplements the selected
accent text so state never depends on colour alone. Text alignment has named icon-only native
radios; cursor artwork remains visible when selected.

Hints use black/white in light mode and white/black in dark mode, persistent
hover/focus behaviour and owned viewport-safe layers. Escape, scrolling and
viewport changes dismiss them. Construct hints lazily and make no requests.

## Naming and editable identity

The visible name is a11ylens. Package: @widgets/a11ylens. Browser global:
A11yLens. Canonical types and React helpers use A11yLens. Legacy exported type
and React names remain aliases. Keep private selectors/events and the single
accessiblit:v1 storage key stable so existing preferences survive. Actual
repository/Pages URLs follow qasimfida/a11ylens and /a11ylens/. Historical
evidence retains the identifiers recorded when it was collected.
Never describe the prepared package as already published.

The authoritative Paytone outline wordmark and lowercase l monogram live in
src/ui/brand.ts. Regenerate headers, footer, favicon, static logo and social
artwork with scripts/sync-brand.mjs. Capture the real popup with
scripts/capture-toolkit.mjs; never maintain a drifting mockup. See branding.md
for editable paths, font provenance, licenses and migration details.

## Review gate

Check every authored route with axe, keyboard, links, no third-party requests,
320 px reflow, text spacing, OS appearance, forced colours and reduced motion.
Measure text/control contrast, targets, motion cancellation and final states.
Test real packed integrations and saved preferences. Report real bundle sizes,
performance samples, screenshots and remaining human screen-reader checks.

## Safe embed customization

`ui` is a typed presentation contract shared by init and React props. Use plain
message strings and bounded local SVG paths, never raw HTML/CSS or remote assets.
Custom branding is shared by launcher and panel; feature artwork is shared by
cards and shortcuts. Sections retain registry semantics and responsive target
sizes. Owner choices cannot override forced colours, focus visibility or cleanup.
See guides/customization.md for the API and validation limits.
