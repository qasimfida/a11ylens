# Website — smaller, consistent typography

Status: PASS WITH NOTES (local verification; hosted deployment follows CI).
Date: 4 December 2026. Baseline: 7a20ba3. Implementation: 33b8c67–60d715f.

## Summary

Reduce the website's oversized titles, section headings, card headings and lead
copy by about 10–12% in the usual desktop layouts. Apply shared responsive type
roles across all eight routes, including documentation, options and the 404 page.
Keep the 100% root reading size (normally 16 px), font families, palette, logo
artwork and interactive target dimensions. The standalone popup is outside this
website-only adjustment.

## What changed (files and why)

- site/src/layout.css: shared hero, section and lead size tokens; slightly smaller
  default h3/h4 sizes without reducing the root font or ordinary paragraphs.
- Hero rules in editorial.css, page-heroes.css, inner-pages.css,
  document-surfaces.css and reference-layout.css consume the same tokens so
  later cascade layers cannot restore an older, larger title.
- Card, documentation, quotation and larger intro-copy rules in editorial.css,
  inner-pages.css, inner-docs.css, inner-mosaic.css, inner-contact.css,
  landing-end.css and reference-sections.css follow the reduced scale.
- docs/design-system.md records the responsive size contract.

At 1440 px, every route's title changed from 50 px to 43.92 px and its lead copy
from 20 px to 18 px. At 375/320 px, titles changed from 32 px to 28 px; lead copy
is consistently 16 px. Typical inner section headings changed from 43.2 px to
38.4 px; documentation headings from 30 px to 27.2 px; large card headings from
24 px to 21.6 px. Measurements retain the exact computed values.

## Verification

- main; git pull --ff-only was up to date. Tracked working tree initially clean;
  the pre-existing untracked duplicate concepts directory was left untouched.
- npm run lint and npm run typecheck passed before each implementation/documentation
  commit. No new unit tests mirror these reversible CSS declarations.
- npm run verify passed: 245 unit tests in 68 files, coverage gates, SSR checks,
  ESM/CJS/IIFE/types, size, publint and attw. No gate or baseline changed.
- npm run build:site passed. Before/after computed measurements cover all eight
  routes at 1440, 375 and 320 px; no horizontal overflow in any of the 24 cases.
- Full production-site Playwright matrix: 612 passed, three existing unsupported
  colour-gamut emulation skips, zero failures, 10.4 minutes. Chromium, Firefox,
  WebKit, iPhone and Pixel emulations; no retries added.
- 280 page/profile pairs: zero axe violations with the popup closed and open.
  Cases include light/dark appearance, forced colours, reduced motion, RTL,
  small viewports and text-spacing overrides. Independent computed measurements
  cover contrast checks that axe marks incomplete.
- Keyboard-only browser walks passed in all five projects: skip link to main,
  tab to the demo, Space to open, Enter to increase font size, reset, Escape to
  restore launcher focus, then navigate the content pages using keyboard links
  and the mobile disclosure. Saved preference first-frame tests also passed.
- Local mobile Lighthouse 13.6, one fresh-profile sample: performance 100,
  accessibility 100, best practices 100, SEO 100; FCP 1054.3 ms, LCP 1731.4 ms,
  TBT 0 ms, CLS 0, total byte weight 194015 bytes.
- npm audit and npm audit --omit=dev both report zero vulnerabilities.

## Review findings and fixes

| Severity | Finding                                                       | Resolution                                                                                          | Status   |
| -------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------- |
| None     | No Blocker, High or Medium defect found in the final CSS diff | Reviewed computed cascade, mobile heading hierarchy, root reading size and keyboard/target evidence | Complete |

The requested scale change is 33b8c67; the design contract is 60d715f. The audit
and evidence commit follows. No HTML, runtime TypeScript, package dependencies,
CI policies or accessibility assertions were changed.

## Audits

- Accessibility: minimum measured site text contrast 4.8409:1; site control
  target minimum 36 px. Popup text minimum 5.2317:1 and native radio target
  minimum 24 px. Visual inspection of desktop home/documentation and the 375 px
  mobile home found balanced line wrapping. The five-engine keyboard paths and
  responsive/text-spacing cases pass. Screen readers and physical devices were
  not run.
- Security/privacy: no new JavaScript, markup, URLs, dependencies, storage or
  network behaviour. Existing same-origin network and internal-link checks pass
  within the full site suite. The local font files and licenses are unchanged.
- Performance/size: IIFE gzip remains 27872 bytes, no delta from baseline,
  below the unchanged 35000-byte budget. Lighthouse scores above are local, not
  a promise about hosting or every device. Core init timing was not repeated:
  this change only affects website CSS and leaves library runtime code intact.

Evidence: [before/after measurements](assets/site-typography/measurements.json),
[browser/axe/keyboard evidence](assets/site-typography/verification.json),
[home before](assets/site-typography/before-home.png),
[home after](assets/site-typography/after-home.png),
[mobile after](assets/site-typography/after-mobile.png),
[documentation](assets/site-typography/after-install.png),
[about](assets/site-typography/after-about.png),
[Lighthouse summary](assets/site-typography/lighthouse/summary.json).

## Known limitations

Sizes in pixels assume the browser's default 16 px base. The rem-based sizes
continue to respect user text preferences; existing captions and decorative
artwork are not scaled down globally. Automated emulations are not physical
mobile-device or screen-reader verification. Lighthouse scores vary with the
machine, network and hosting.

## Deviations from the prompt

Interpret “a little bit on all the pages” as reducing the prominent typography
across all routes, while retaining ordinary reading text and usable controls.
This is an unnumbered maintenance task; no phase number or completion tag is
invented. The final chat reports push/deployment status separately from the
local results committed here.

## Handoff notes

Push main after the closing verify. GitHub Pages deploys the build after matching
CI succeeds. No npm publication or package-version change is needed for this
website-only adjustment.
