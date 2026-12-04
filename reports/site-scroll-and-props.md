# Website — scroll interaction and popup props documentation

Status: PASS WITH NOTES (local verification; deployment follows hosted CI).
Date: 4 December 2026. Baseline: cf04e7c. Implementation: 34408c9–12f78e9.

## Summary

Implement the six requested points as six separate commits, followed by two
independent review fixes. Original artwork and feature claims remain specific to
a11ylens. The widget package/runtime and public API are unchanged.

## What changed and rollback map

| Point               | Commit  | Change                                                                                                                                                 |
| ------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1                   | 34408c9 | Design: Match privacy artwork to the brand palette — teal/sage SVG shield, with system colours in forced-colours mode                                  |
| 2                   | 9744932 | Feat: Add decorative scroll parallax — privacy illustration and editorial image depth                                                                  |
| 3                   | 3bc37bc | Feat: Make content cards react to scrolling — bounded desktop card/group depth, with stationary focused targets                                        |
| 4                   | 60e47c9 | Fix: Replay scroll entry animations on every return — keep observers subscribed, cancel on leave and replay on re-entry                                |
| 5                   | 2c5a3b7 | Feat: Converge five hero cards with scrolling — four illustrative layers shrink behind the stationary toolkit image; reverse scroll spreads them again |
| 6                   | ed67e1e | Feat: Expose popup customization props in documentation — prominent sidebar/callout, full props table, exact typed React example and init cross-links  |
| Review R2 (point 5) | 12f78e9 | Layout: Show all five mobile hero cards — expose both satellites and centre the toolkit; include this fix in a point-5 rollback                        |
| Review R1           | 621523a | Fix: Resume decorative depth after pointer scrolling — keyboard focus interrupts motion, deliberate wheel/touch can resume it                          |

Each point has its own implementation/tests commit. No commits were squashed or
pushed history rewritten. The first audit commit is c7566ec; the mobile review
fix and this follow-up evidence are forward commits, because the initial work
was already pushed. Point 5 therefore has a focused companion fix (12f78e9). The parallax, content and gallery modules own separate
properties and lifecycles so their visual behaviours can be reverted separately.
Ask to revert a point number when reviewing; retain unrelated fixes and checks.

## Verification

- Read AGENTS.md and docs/design-system.md completely; main, git pull --ff-only
  up to date; initially clean tracked files. The pre-existing untracked duplicate
  concepts folder remains untouched.
- Before every implementation commit: npm run lint and npm run typecheck passed;
  the relevant production-browser tests passed. No unit tests were added merely
  to mirror CSS; scroll behaviours are checked in actual browser engines.
- npm run verify passed: 245 Vitest tests in 68 files, coverage gates, plain Node
  SSR checks, builds/types, size, publint and attw. No gate/baseline changed.
- Full npm run test:site before the mobile-only R2 follow-up: 647 passed, three existing unsupported gamut emulation
  skips, zero failures, 14.7 minutes. Chromium, Firefox, WebKit, iPhone and Pixel.
  No retries were added. All existing tests were retained; once-only assertions
  were replaced with assertions for the requested repeat behaviour, and gallery
  tests now assert actual four-layer containment/z-order and reverse scrolling.
- After the mobile-only R2 layout correction: 55 gallery/inner-page/width/drawer
  checks passed (43.5 seconds), plus 35 home accessibility profiles (1.7 minutes),
  zero failures. The new regression checks actual painted hit targets for both
  satellites, rather than only DOM visibility, plus centring and overflow.
- 280 page/profile pairs: zero axe violations closed and open. Profiles include
  small width, RTL, text spacing, dark appearance, forced colours and reduced
  motion. Independent computed contrast checks cover axe's incomplete results.
- The five keyboard journeys passed: skip link, main, open real demo, change
  font size, reset, Escape focus return and content-page navigation. Additional
  tests prove card targets become stationary on focus, and Stop animations and
  preference changes cancel movement. Saved-preference first-frame tests pass.
- npm run test:site-snippets: 13 exact extracted snippets; TypeScript Node16 and
  Bundler compilation passed; 24 real browser consumers passed. The new React
  customization example runs from a packed tarball and verifies branding,
  changed labels, toggles, reset, unmount and StrictMode (two created/two removed).
  The legacy CDN check still uses the real pinned published bytes and SRI.
- npm audit and npm audit --omit=dev: zero vulnerabilities. No dependencies added.

Targeted results before the full suite: point 1 five passes; point 2 five;
point 3 five; point 4 95; point 5 85; point 6 five plus snippet consumers;
review fix 20. One first point-3 test used unsupported mobile WebKit mouse.wheel;
it was corrected to use the touch-resumption event path there, retaining all
focus/scroll assertions and all five projects. The first point-5 run caught
nonzero initial progress on Pixel; the initial exposure origin is now clamped
to the stage position so page top is fully spread even in tall viewports.

## Review findings and fixes

| Severity | Finding                                                                              | Fix                                                                                                     | Status                                                                   |
| -------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Medium   | R1: the existing decorative planes stopped permanently after focus                   | 621523a; explicit pointer resumption, with reduced/forced/print/Stop guards retained                    | Fixed; 20 browser tests                                                  |
| Medium   | Point-5 implementation initially started slightly converged on a tall Pixel viewport | Clamp the exposure origin before committing 2c5a3b7                                                     | Fixed; initial spread and reverse-scroll assertions in all five projects |
| Note     | One home Lighthouse sample was 99 rather than 100                                    | Inspect render timing and retain three further samples; report the full range, not just the best sample | Measured variability; no artificial score or gate change                 |

No Blocker, High or unresolved Medium source finding remains. Native frame
callbacks only run after relevant events; no interval or permanent rAF loop is
introduced. Geometry is cached outside ordinary scroll frames. Focus, hidden
documents, print and OS preferences cancel or suspend decorative movement.
Owned listeners use abort signals, observers disconnect and owned root variables
are restored on teardown; dynamic cancellation is exercised in browser tests.

## Audits

### Accessibility

- Site text contrast minimum 4.8409:1; measured site targets minimum 36 px.
  Popup text minimum 5.2317:1; native radio target minimum 24 px.
- Entry movement uses transforms, never opacity-based hiding. No scroll trapping,
  dragging requirement, colour-only essential state or new flashing effect.
- Card depth is disabled in narrow reading layouts and on focused groups.
  Decorative mobile imagery uses smaller travel. The five hero layers have a
  static presentation when reduced motion, forced colours or Stop animations
  apply. The main toolkit image itself does not move within the figure.
- Actual screenshots reviewed: branded shield, desktop spread/stacked gallery,
  mobile gallery and the documentation table. Tall screenshot viewports keep the
  entire figure visible without screenshot tooling scrolling it automatically:
  1440×1700 and 375×1300. Browser behaviour tests also run normal device profiles.
- Physical devices and manual screen-reader sessions were not run.

### Security and privacy

No library source, runtime dependencies, package metadata, lockfile or workflows
changed. No new requests, cookies, analytics, storage keys, remote media, raw
HTML handling or dynamic code execution. Existing same-origin network and
internal-link browser tests pass. New configuration documentation only describes
the already implemented bounded text/SVG-path API; safety and forced-colour
behaviour cannot be overridden by props.

The composition reference required by the design contract was inspected in a
fresh 1440×1000 browser at https://accessibe.com/accesswidget (its headline
measured 50 px/60 px). No reference code, claims, imagery or icons were copied.

### Performance and size

- IIFE gzip remains 27872 bytes, zero delta; unchanged 35000-byte limit.
- Finite scroll profile: fresh headless Chromium, 1440×1000, fonts loaded, full
  down/up page scroll over 240 rAF samples / 239 frame intervals. Median 16.7 ms,
  p95 16.8 ms; zero long tasks. After settling, zero extra rAF callbacks over a
  250 ms idle sample. Raw intervals and geometry are retained.
- Home mobile Lighthouse 13.6 before the mobile-only layout correction: four retained samples score 99, 98, 100, 100 for
  performance; accessibility, best practices and SEO are 100 in every sample.
  LCP 1831.7–2009.1 ms; TBT 0/124/26/30 ms; CLS zero throughout. Total byte
  weight 192940 bytes. The first sample's image render delay was inspected;
  scores vary, so this report does not claim a guaranteed 100.
- Following R2, a further home mobile sample scored 99 performance and 100
  in the other three categories: LCP 1933.5 ms, TBT 74 ms, CLS 0, byte weight 192965. Earlier samples are preserved. Scroll profiling repeated after R2
  still measures median 16.7 ms / p95 16.8 ms, zero long tasks and zero idle
  callbacks. Earlier geometry/performance evidence is retained separately.
- Documentation mobile Lighthouse: 100 in all four categories; LCP 1055.8 ms,
  TBT 0, CLS 0; total byte weight 108252 bytes.
- Core init benchmarking was not repeated: the library runtime is unchanged;
  these measurements cover the website changes rather than claiming new core
  timing evidence. User applications were left open as instructed.

Evidence: [browser, keyboard and snippet results](assets/site-scroll-and-props/verification.json),
[raw scroll intervals and gallery geometry](assets/site-scroll-and-props/scroll-performance.json),
[shield](assets/site-scroll-and-props/privacy-brand.png),
[desktop spread](assets/site-scroll-and-props/gallery-1440-spread.png),
[desktop stacked](assets/site-scroll-and-props/gallery-1440-stacked.png),
[mobile spread](assets/site-scroll-and-props/gallery-375-spread.png),
[mobile stacked](assets/site-scroll-and-props/gallery-375-stacked.png),
[props guide](assets/site-scroll-and-props/popup-props.png),
[initial home Lighthouse](assets/site-scroll-and-props/lighthouse-home/summary.json),
[all repeat home samples](assets/site-scroll-and-props/lighthouse-home-repeat/summary.json),
[documentation Lighthouse](assets/site-scroll-and-props/lighthouse-install/summary.json),
[mobile follow-up Lighthouse](assets/site-scroll-and-props/lighthouse-mobile-layout/summary.json),
[earlier mobile spread](assets/site-scroll-and-props/before-mobile-layout/spread.png).

## Known limitations

Scroll entries replay when an element leaves and re-enters the viewport rather
than looping while someone reads. Interactive card drift is desktop-only;
narrow layouts still have bounded decorative and gallery effects. Mobile touch
resumption is simulated in the WebKit test because that emulation does not
support mouse-wheel input; this is not physical-device verification. Lighthouse
scores depend on machine/network/hosting and range from 98–100 here.

## Deviations from the prompt

Reduced motion, forced colours, print, hidden documents and Stop animations take
precedence over requests for repeated/richer movement, following AGENTS.md §§7/9.
The requested short capitalized commit prefixes take precedence over the general
conventional-commit examples. This is an unnumbered maintenance task, so no phase
number or phase-complete tag is invented. The final message reports hosted
CI/deployment status separately from these measured local results.

## Handoff notes

The next commit records this audit/evidence. Run the closing verify, then push
main. GitHub Pages deploys after matching CI succeeds. Review the six numbered
points after deployment and identify a point number if its visual result should
be reverted. Documentation now exposes install/#popup-customization, with a
field table, complete React props example and the TypeScript init cross-link.
