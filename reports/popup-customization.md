# Popup — card controls and safe customization

Status: PASS WITH NOTES (local verification; hosted CI and Pages follow the push)
Date: 4 December 2026. Baseline: 4c6ba78. Implementation: ddcd37c–2c94494.

## Summary

Replace binary switches with whole-card native toggle buttons, improve header
hierarchy and shortcut alignment, and add a typed, framework-neutral `ui`
configuration shared by init and React props. Existing feature values, storage,
callbacks, SSR behaviour and lifecycle contracts remain intact.

## What changed (files and why)

- UI toggle/presentation/body/card styles: one button per binary card, visible
  label and description, stable accessible name, aria-pressed and a selected
  check mark. No nested interactive controls or duplicate On/Off labels.
- Header styles: shared monogram/wordmark identity, clear title, separate close
  action, description and centred wrapping shortcuts. Bound long header copy;
  short viewports use compact full-width cards and focus-safe gutters.
- core/ui-options.ts and icon-paths.ts: allowlisted, copied presentation data;
  reject invalid fields, malformed paths, sparse arrays and prototype keys.
  Read nested values before validation so accessors cannot swap checked data.
- UI identity/customization helpers, launcher/panel/controller/quick-actions:
  share owner branding and feature icons; preserve shortcut order and exclusion;
  allow section order, labels and responsive 1–3-column layouts. Keep larger
  controls full width where three columns would shrink their targets.
- Reuse messages for titles, descriptions and button labels. Option labels change
  presentation and announcements together, without changing stored values.
- React accepts the same options as props; public types are exported from the
  core entry. Registry apply/cleanup implementations are never overridden.
- Reuse unchanged feature metadata instead of cloning it during every default
  preparation. Copy only actual overrides, once per rendered catalogue.
- Public customization guide, README link, options-page example and freshly
  captured real-popup preview. Extract and test the exact public snippet.
  See [the guide](../docs/guides/customization.md).

## Verification (commands run, real results)

- main; git pull --ff-only was up to date. Pre-existing untracked duplicate
  concepts directory was left untouched. Node 24.13.0 locally; CI retains 20/22.
- npm run verify: passed; 245 unit tests in 68 files. Core lines 98.82%, branches
  97.84%. ESM/CJS/IIFE/types, plain Node SSR, performance-helper tests, size,
  publint and attw passed. No quality threshold or CI baseline changed.
- Full runtime Playwright matrix, serial, isolated output directory: 1,281 passed,
  nine existing capability skips, zero failures, 18.2 minutes. Chromium, Firefox,
  WebKit, iPhone and Pixel. Skips require Chromium CDP for precise heap/task or
  pinch-zoom measurements; functional lifecycle checks still run in all projects.
- Enlarged-text/spacing/panel layout regression suite: 25 passed, two existing
  non-Chromium pinch-zoom skips. All text sizes, clipping and focus margins retained.
- Full production-site matrix: 612 passed, three existing unsupported gamut
  emulation skips, zero failures, 10.3 minutes. 280 page/profile combinations
  reported zero axe violations with the widget both closed and open.
- npm run test:examples: packed HTML, React/Vite, Next App Router, plain Node SSR,
  JS ESM/CJS and TypeScript Node16/Bundler consumers passed. Consumer code checks
  custom props plus negative types for unsupported columns and raw HTML.
- npm run test:site-snippets: 12 extracted snippets; 21 browser scenarios passed
  across three engines; Node16 and Bundler compilation passed. The legacy CDN
  example retains its real published bytes/SRI; customization uses the fresh tarball.
- npm audit and npm audit --omit=dev: zero vulnerabilities. actionlint passed.
- Official Nu 26.11.28: 13 built HTML/CSS/SVG files, zero errors/warnings. Actual
  default/custom popup HTML and inline SVG: zero errors/warnings. Separate authored
  popup CSS audit retains ten unsupported container-query diagnostics; see limits.
- Lighthouse 13.6: home page, three mobile runs and one desktop run: 100 in
  performance, accessibility, best practices and SEO in every run. Mobile LCP
  1,052.7–1,108.2 ms, TBT 0–23.5 ms, CLS 0; desktop LCP 304.7 ms, TBT/CLS 0.
  Reported total byte weight 193,935 bytes. These are local measurements.

Two early local browser runs collided because a parallel Playwright invocation
cleaned the same trace directory (ENOENT). Those runs are not counted as passing.
The final full run was serial with isolated output, with no test retries added.

## Review findings and fixes

Reviewed touched UI against sections 2, 7 and 9 and the installed Vercel
web-design-guidelines skill, using its [current guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md).

| Severity | Finding                                                                         | Fix                                                                                         | Status                                              |
| -------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Medium   | R-1: long custom header copy could consume the body                             | src/ui/styles.ts:9; bounded header scroller, f226928                                        | Fixed; long-copy keyboard test                      |
| Medium   | R-2: system Highlight can be translucent                                        | src/ui/body-styles.ts:24; Canvas/CanvasText plus selected check, a54ea17                    | Fixed; forced-colour contrast/axe                   |
| Medium   | R-3: validation reread nested values and accepted sparse arrays                 | src/core/ui-options.ts:32; validate copied values, 2f3de80                                  | Fixed; adversarial accessor and sparse-array tests  |
| Medium   | R-4: keyboard walker still expected h4 inside binary controls                   | e2e/qa-keyboard.spec.ts; use semantic label class, ff76a65                                  | Fixed; all 18 features in 25 keyboard/profile cases |
| Medium   | R-5: duplicate default feature metadata copies were unnecessary                 | src/ui/customization.ts:8 and panel.ts:111; reuse originals, de89182                        | Fixed; unchanged heap gate stays flat               |
| Medium   | R-6: enlarged-text audit omitted new spans; large cards exceeded short viewport | src/ui/styles.ts and e2e/panel-layout.spec.ts; strengthen audit and compact layout, d654229 | Fixed; three-engine target/focus/reflow tests       |
| Medium   | R-7: documented-options assertion omitted the new ui field                      | e2e/site/metadata.spec.ts; exhaustive typed contract, 2c94494                               | Fixed; all five projects                            |

No Blocker or High source finding remains. No retries, axe exclusions, size,
coverage, memory thresholds or committed CI performance baselines were relaxed.

## Audits

- Accessibility: new custom card targets minimum 44 px at 320/440 widths;
  native radio inputs minimum 24 px. Runtime minimum text contrast 5.2317:1;
  measured control indicator/boundary contrast minimum 3.3987:1. Site minimum
  text contrast 4.8409:1. Selected light cards use white on teal, 6.1263:1.
  Real browser keyboard input opens with Alt+A, walks header/body controls,
  operates cards with Space/Enter, changes all 18 features, resets and exits;
  Escape returns launcher focus. Semantic names/pressed states and actual trees
  are saved. No claim of a screen-reader session or physical-device testing.
- Security/privacy: no dependency added, runtime dependency count zero, no new
  network calls/cookies/storage keys. SVG accepts path geometry only; text is
  never parsed as HTML. Grid attributes use bounded numbers, not owner CSS.
  Customization is not persisted. Existing CSP adopted sheets/nonce behaviour,
  forced colours, feature permissions and teardown remain enforced.
- Performance/size: IIFE gzip 27,828 bytes, +1,607 versus baseline, below 30,000
  warning / 35,000 limit. Reference Mac15,6, Apple M3 Pro, 18 GiB, macOS 27.2.1,
  Node 24.13.0, AC power. Five warmups discarded and 30 measured samples per
  engine: Chromium median 0.5 ms / p95 0.8 ms; WebKit median 2 ms / p95 3 ms.
  Both medians pass the unchanged 50 ms gate. Other apps remained open at the
  maintainer's explicit request, recorded in the raw report.
- Memory: final Chromium heap 1,863,200 bytes and Pixel 1,887,088 bytes at every
  0/40/80/120/160/200 checkpoint. Both slopes/lower95 are zero; all retained
  instance/host counts zero; nodes 38 and listeners 13 throughout. The intentional
  200-object retention control still produces positive detectable growth.
  Diagnostic snapshots before the allocation fix showed code metadata differences;
  snapshots themselves alter conditions and are not used as the acceptance verdict.

Evidence: [verification](assets/popup-customization/verification.json),
[reference samples](perf-macos.json), [keyboard](assets/popup-customization/keyboard.json),
[semantic trees](assets/popup-customization/semantics.json),
[screenshots](assets/popup-customization/desktop.png),
[mobile](assets/popup-customization/mobile.png),
[selected](assets/popup-customization/selected-light.png),
[dark selected](assets/popup-customization/selected-dark.png),
[heap diagnosis](assets/popup-customization/heap-profile.json),
[mobile Lighthouse](assets/popup-customization/lighthouse-mobile/summary.json),
[desktop Lighthouse](assets/popup-customization/lighthouse-desktop/summary.json),
[Nu site](assets/popup-customization/standards-site.json),
[Nu popup HTML](assets/popup-customization/standards-popup.json),
[unfiltered popup CSS diagnostics](assets/popup-customization/standards-popup-css.json).

## Known limitations (honest)

- Nu's CSS checker does not recognize container-type/@container. Retain its ten
  diagnostics rather than claiming that CSS audit is clean or removing responsive
  behaviour. Syntax follows the W3C [CSS Conditional Rules Level 5 Working Draft](https://www.w3.org/TR/css-conditional-5/),
  not a completed Recommendation; three-engine reflow tests pass. Browser CSSOM
  serialization also expands all:initial into experimental browser longhands, so
  the separate audit uses authored declarations, without filtering their diagnostics.
- Site owners must choose accurate labels and readable artwork and test their
  own integrations. Raw HTML/CSS, remote logo URLs, arbitrary render callbacks,
  multicolour SVG documents and unbounded grids are deliberately unsupported.
- Three columns apply to binary cards; controls needing larger targets stay full
  width. Omitted sections are appended; use features/exclude to select controls.
- Changed React options recreate the singleton; memoize props. Customization is
  copied at init, not edited through later mutations to the original object.
- Screen readers, physical devices and every possible owner configuration still
  require human checks. Lighthouse scores depend on environment and hosting.

## Deviations from the prompt (and why)

The public contract gains optional ui and exported customization types; AGENTS.md
section 5 now documents the additive option. Existing init/instance methods and
legacy aliases remain compatible. The reference benchmark's apps-open exception
was explicitly requested by the maintainer. No numbered phase or completion tag
is invented for this maintenance task. Capitalised typed commit subjects follow
the maintainer's latest preference. No publication or token operations performed.

## Handoff notes

After push, verify CI/Pages for the exact commit and check the live widget and
documentation. The new API is in this source/prepared package; publishing a new
npm release remains the maintainer's separate action. Legacy pinned CDN/SRI
examples are unchanged. Run the manual screen-reader script on target platforms.

## Commit list

```text
ddcd37c Feat: Replace popup switches with accessible toggle cards
bedce9a Style: Clarify popup identity and center shortcut actions
6dddcb3 Feat: Add safe typed popup customization options and React props
f226928 Fix: Keep popup controls reachable with long custom headings
a54ea17 Fix: Preserve opaque system colours on selected popup cards
5fdb082 Docs: Refresh the site preview from the real popup
f80c07f Docs: Add a tested popup customization example to the site
2f3de80 Fix: Validate customization snapshots before rendering
ff76a65 Test: Identify keyboard cards by their semantic label
de89182 Perf: Reuse registry metadata when popup overrides are absent
d654229 Fix: Keep enlarged card labels usable in short viewports
2c94494 Test: Keep the documented options contract exhaustive
```

The report/evidence commit follows these implementation commits. Hosted outcomes
are checked after pushing and reported in the closing message.
