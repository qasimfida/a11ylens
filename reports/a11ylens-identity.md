# a11ylens — package identity, typography and colour system

Status: PASS WITH NOTES (local gates passed; publication is a maintainer action)
Date: 3 December 2026. Maintenance range: a564395..HEAD on main.

## Summary

Rename the prepared package to @widgets/a11ylens, use A11yLens for the browser
entry and canonical public symbols, pair Paytone-derived display lettering with Plus Jakarta Sans,
and unify website/toolkit artwork and surfaces in ivory, sage and teal.
This is an unnumbered maintenance request, not a new numbered phase.

## What changed (files and why)

- Package manifest/lock, tsup, aliases, consumer projects, tests, build helpers,
  docs and snippets now use @widgets/a11ylens. The IIFE is a11ylens.min.js,
  browser global A11yLens, types A11yLensOptions/A11yLensInstance, React helpers
  A11yLensWidget/useA11yLens. Legacy exported type/React names remain aliases.
- Keep the single accessiblit:v1 preference key, private CSS/event identifiers
  and actual repository/Pages URLs stable. Historical reports remain historical.
- Website display headings use the local Paytone-derived A11yLens Display; reading text, navigation and
  controls use local Plus Jakarta Sans. Remove DM Sans. Retain both SIL OFL
  notices and source/output hashes in docs/branding.md. Fonts are website-only;
  standalone widgets keep a native fallback and request no fonts.
- Update palette rules throughout authored pages, decorative compositions and
  shadow-root UI. Primary #236d60 pairs with white, quiet surfaces use ivory and
  sage, reading ink is #17342d. Preserve system-colour and motion overrides.
- Synchronise wordmark/monogram geometry from src/ui/brand.ts into every header,
  footer, favicon, downloadable logo, social image and the working popup.
  Recapture the real popup preview instead of maintaining a mockup.
- Replace superseded design instructions with the current coherent contract.

## Verification (commands run, real results)

Initial main was pulled with git pull --ff-only and was up to date. Tracked
files were clean; the pre-existing untracked duplicate concepts directory was
not staged. Node 24.13.0, npm 11.6.2, git 2.54.0.

- npm run verify: passed (lint, types, 218 unit tests across 65 files, seven performance-helper
  tests, ESM/CJS/IIFE/declarations, SSR imports, size, publint and attw).
- npm run test:examples: 15 packed browser consumer cases across Chromium,
  Firefox and WebKit; React 17/18 compatibility, real Next production build,
  Node16/Bundler types, ESM/CJS, tree shaking and duplicate-code checks passed.
- npm run test:site-snippets: all 18 browser cases passed. New imports use an
  installed tarball; the immutable old published CDN URL/SRI is tested without
  interception. Shell examples are syntax checked, not published or installed
  from a private registry.
- Site Playwright suite, Chromium and WebKit: 241 passed in 4.0 minutes; one
  expected WebKit skip for Chromium-only CDP gamut emulation. All eight pages
  covered under light/dark, forced colours, reduced motion, RTL, 320 px and text
  spacing; 112 page/profile audit records, zero axe violations closed/open.
- Popup/browser final run: 200 passed in 4.2 minutes, four expected skips
  (CDP heap tools and pinch-zoom emulation on unsupported engines). The initial
  run found three copies of one obsolete dark-background assertion; the exact
  new-colour assertion passes. Final owner-font checks: 27 passed in 9.0 seconds.
  Final branding/OG checks: 15 passed in 10.4 seconds across all three engines.
  After the font metadata correction, 24 asset/branding cases passed in 12.0
  seconds; both real local font faces load under their final names.
- Nu checker: 13 built HTML/CSS/SVG files, zero errors and zero warnings.
  Raw output retains informational HTML trailing-slash notices.
- npm audit and npm audit --omit=dev: zero vulnerabilities. Runtime dependencies
  remain absent. No dependencies were added. actionlint passed.
- npm pack --dry-run: only dist, README, LICENSE and package.json; evidence
  records the complete 17-file manifest. No site fonts, tests or credentials.

## Review findings and fixes

| Severity | Finding                                                                    | Fix                                                                                        | Status |
| -------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------ |
| Medium   | R-1: two decorative key fills measured 4.31:1 after the palette conversion | Use the primary teal, measuring 6.13:1; 2a37647                                            | Fixed  |
| Medium   | R-2: superseded design rules contradicted the selected font/palette        | Rewrite the design contract; 44a6630                                                       | Fixed  |
| Low      | R-3: a dark-scheme test still asserted the previous brown                  | Assert the new exact teal while preserving forced-colour checks; af855b1                   | Fixed  |
| Medium   | R-4: renamed owner-font family could ignore an existing preloaded face     | Compatibility fallback and readiness test; f32a368                                         | Fixed  |
| Medium   | R-5: the primary teal lost visibility on the dark social-image background  | Match the site ivory surface; measured accent regression in all browsers; e06b7ce          | Fixed  |
| High     | R-6: the modified display subset retained reserved font names              | Rename internal family/PostScript/CSS names; preserve glyphs, attribution and OFL; 5f32056 | Fixed  |

No Blocker or High finding remains. No quality thresholds, failed-test retries or CI performance baselines were
relaxed. One local consumer attempt collided with a concurrent dist clean;
serialising the builds resolved the harness collision. The successful consumer
run is recorded separately. The screenshot helper was corrected to create an
explicit browser context for axe; its final evidence uses the real browser.

## Audits

### Accessibility

Web Interface Guidelines skill used with its current upstream rules. Inspecting
the reference in a real browser measured a 50 px / 60 px PolySans hero; only its
composition informs this original implementation, with locally licensed fonts.

Recorded native-keyboard walkthrough: Alt+A opens, Tab traverses close and all
six shortcuts into the generated controls, tabbing leaves the non-modal panel,
reopening and Escape returns focus to the launcher. Browser suites additionally
change all 18 features, reset and leave without a trap. Font readiness and
320 px overflow are recorded in browser-evidence.json; both fonts loaded,
zero horizontal popup overflow, zero third-party requests and zero axe
violations. Human screen-reader testing is not claimed.

Measured site text minimum: 4.8409:1; hosted popup text minimum: 5.2317:1.
Primary white/teal: 6.1263:1. Ink/ivory: 12.7808:1. Muted/white: 5.9713:1.
Neutral control boundary/white: 3.8792:1. Minimum widget target: 24 px;
minimum normal desktop-site target: 44 px, mobile footer targets at least 36 px.
The l and lens corners match the primary action colour in header, footer and
popup. Page dark/high-contrast and print overrides are also tested.

Evidence and screenshots: [assets/a11ylens-identity](assets/a11ylens-identity/).

### Security and privacy

No runtime network call, cookie, new storage key or unsafe DOM API added.
The site's fonts/images are same-origin; the embedded widget never loads fonts.
No publication, login, token operation or history rewrite was performed.
The registry returned E404 for @widgets/a11ylens; the new package must not be
represented as publicly installed yet. Preserve the real legacy CDN example
with a release-availability warning until the maintainer publishes the new name.

### Performance and size

Fresh Lighthouse 13.6.0 default audits on the local production base path:
desktop and mobile each scored 100 performance, accessibility, best practices
and SEO. Desktop FCP/LCP 310.8454 ms; mobile FCP/LCP 1055.7697 ms; desktop TBT 0 ms / mobile TBT 8 ms,
CLS 0; total transferred bytes 192,931. These are measured lab results, not a
promise of identical scores on every machine or network.

Reference Mac: Mac15,6, Apple M3 Pro, 18 GiB RAM, macOS 27.2.1, Node 24.13.0,
AC power. Five warmups and 30 samples per engine, init only, headless, no tracing.
Other apps remained open under the maintainer's explicit exception.
Chromium median 2.20 ms / p95 2.80 ms; WebKit median 3.00 ms / p95 4.00 ms.
Both pass the unchanged 50 ms median gate; raw samples and conditions are saved.

IIFE gzip: 26,221 bytes, below the 30,000 warning and 35,000 limit.
Website font subsets: Plus Jakarta Sans 27,224 bytes, A11yLens Display 24,436 bytes;
neither enters the npm package or core bundle. Lifecycle leak evidence retains
all zero WeakRefs, stable nodes/listeners, and a zero heap slope; its positive
retention control remains detectable.

The display subset is named A11yLens Display to honour the original reserved
font names, as described by the [official OFL guidance](https://openfontlicense.org/how-to-modify-ofl-fonts/).
Its glyph, metric and character-map hashes are unchanged; the original license
and a FONTLOG accompany it. This does not change the selected lettering.

## Known limitations (honest)

- New package publication is a maintainer action; registry/CDN availability is
  not claimed. The previous CDN release has its original name/global/artwork.
- Browser global and IIFE filename intentionally change for the newly named
  package. Existing embeddings must update their script/init references.
- Real assistive technologies and physical mobile devices were not tested.
  Automated axe and contrast evidence do not establish complete conformance.
- Non-Latin scripts use native font fallbacks. Page adjustments retain their
  documented host-page limitations; this widget does not repair site markup.
- Historical reports, actual repository URLs and private persistence/selector
  identifiers deliberately retain earlier names for compatibility and evidence.

## Deviations from the prompt (and why)

Visible naming and canonical imports are updated; immutable published examples
and historical evidence cannot truthfully be renamed. The new explicit user
request supersedes the previous stable-public-name rule; compatibility aliases
and persisted preferences are retained. Capitalised typed commit subjects follow
the user's latest commit-message preference. No numbered phase tag is invented
for this maintenance task. All other quality and deployment gates remain intact.

## Handoff notes

Wait for CI and Pages before declaring deployment complete. Check the deployed
site's title, typography, favicon, shared footer and popup. The maintainer must
publish @widgets/a11ylens before its registry installation/CDN snippets can
replace the explicitly labelled previous release. Run the documented human
screen-reader script on supported physical platforms.

## Commit list

```text
3d04038 Docs: Define a11ylens naming and visual direction
66431e3 Feat: Rename package and public integrations to a11ylens
b52718e Style: Pair Paytone One with Plus Jakarta Sans
2a37647 Style: Unify website and toolkit in teal and sage
6b9dfca Style: Synchronize a11ylens logos and real toolkit previews
2b11846 Docs: Clarify a11ylens branding and release migration
44a6630 Docs: Remove superseded typography and palette rules
af855b1 Test: Match dark theme assertions to the teal palette
f32a368 Fix: Preserve preloaded fonts across the package rename
e06b7ce Fix: Keep social artwork consistent and readable
076855f Docs: Record a11ylens migration and visual verification
5f32056 Fix: Respect reserved names in the display font subset
```

The report/evidence commit follows these implementation commits. At its commit
time all local gates passed. CI and Pages run after the push; both must finish
green before the final handoff. Their current runs are visible in
[GitHub Actions](https://github.com/qasimfida/accessibility/actions).
