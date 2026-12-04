# UI refinements — scroll, controls and customization

Status: PASS WITH NOTES
Date: 5 December 2026 (Asia/Karachi; measurements recorded on 4 December UTC).
Base: `9dce2af`; source/UI changes through `38f2696`, followed by the audit documentation and this evidence commit.

## Summary

Implemented all eight requested changes, with a separate commit for each numbered point. Additional review fixes have their own commits. Main was pulled with `git pull --ff-only` before work, and origin was fetched again before closing; no upstream commits were missing. Node 24.13.0, npm 11.6.2. The pre-existing untracked `reports/assets/a11ylens-concepts 2/` directory was left untouched.

The popup retains accessible focus without CSS outlines. Host-page outlines intentionally enabled by Highlight links, Highlight headings or Focus highlight remain functional. The npm registry still returns E404 for `@widgets/a11ylens`; production-facing copy now points to the working packed-tarball and self-hosted routes, rather than presenting an unavailable registry install as verified.

## What changed (files and why)

| Point | Commit                                                          | Change                                                                                                                                                                                                                                                                                                |
| ----- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | `9aec1ae` Layout: Keep hero cards visible in the compact stack  | Cached gallery geometry retains exposed side-card edges and a readable preference chip around the main image. Gallery tests cover five browser/device profiles.                                                                                                                                       |
| 2     | `0513c12` Feat: Reverse section reveals with scroll progress    | Native paused effects follow viewport progress in both directions. Resting/offscreen elements release effects; no opacity hiding. Stable parent observers avoid intersection feedback from animated children.                                                                                         |
| 3     | `2bfbcf7` Design: Refine control states with inset focus        | Neutral selected cards/options retain accent text and a check or stronger icon. Hover fills controls; primary actions deepen; pressing gives a small shading effect. Focus uses inset indicators, with system-colour borders under forced colours.                                                    |
| 4     | `709293e` Fix: Centre button icons independently of fonts       | SVG plus/minus glyphs use symmetric geometry rather than font baselines; icons remain hidden from assistive technology. Centring is measured in all five profiles.                                                                                                                                    |
| 5     | `aaf592c` Design: Replace outer frames with inset focus cues    | Site links/regions and popup choices retain visible focus without CSS outline frames. Decorative examples and forced-colour states use shadows/borders instead. Visitor-requested host highlighting is preserved.                                                                                     |
| 6     | `ebd9bc9` Design: Soften accordion hover without underlines     | Shared native disclosures use a subtle current-colour tint, preserve keyboard operation and remove title underlines on hover.                                                                                                                                                                         |
| 7     | `692deeb` Feat: Explain popup props with small shared recipes   | Seventeen small examples cover every presentation option and feature availability. One ordinary settings object works across JS/TS, React/Next.js, Vue, Angular and browser/theme integrations. Advanced configuration is collapsed. No additional API aliases or runtime dependency were introduced. |
| 8     | `8b32abe` Fix: Use production labels and working install routes | Removed unfinished-release banners, retained accurate legacy CDN/global/SRI labels, corrected tarball names and documented actual installation sources.                                                                                                                                               |

The primary files are `site/src/hero-gallery.ts`, `site/src/motion.ts`, site styles, `src/ui/interaction-styles.ts`, `src/ui/stepper.ts`, `site/install/index.html`, `docs/guides/customization.md` and the consumer/regression tests.

## Verification (commands run, real results)

- `npm run verify`: passed. 245 unit tests across 68 files; seven performance-helper tests; build and plain Node SSR checks; size-limit; publint; Are the Types Wrong. Core coverage: **98.82% lines / 97.84% branches**; all-source coverage: **96.16% lines / 90.17% branches**.
- `npm run test:site`: **662 passed, three skipped, 10.2 minutes**. All eight routes, seven media/layout profiles and five browser/device projects. Three skips are colour-gamut emulation on non-Chromium engines. Retries remain zero.
- `npm run test:e2e -- 'e2e/panel.*spec.ts' 'e2e/qa-.*spec.ts' 'e2e/focus-indicator.spec.ts' 'e2e/launcher.*spec.ts' 'e2e/core.spec.ts' --workers=1`: **702 passed, five skipped, 13.8 minutes**. This is the relevant UI/core/QA partition, not all 1,316 repository browser cases. Two viewport pinch-zoom skips and three heap skips require unsupported CDP capabilities.
- `npm run test:site-snippets`: passed after the documentation changes. **16 extracted snippets, 17 property recipes, Node16 and Bundler resolution, 30 browser consumers**. Packed installation is a real `.tgz`, not a workspace link. React development StrictMode mounts and cleans up twice. Vue 3.5.47 and Angular 21.2.27 lifecycle examples are type-checked against real packages in the temporary consumer; the Angular LTS version supports the CI Node versions. These packages were not added to the library or root dependencies. The final Git recipe pin was separately checked with `bash -n` and `git cat-file`.
- Nu checker **26.11.28**, all 13 built HTML/CSS/SVG files: **zero errors, zero warnings, 196 informational void-element trailing-slash notices**. The raw notices are retained.
- `npm audit --omit=dev` and `npm audit`: **zero vulnerabilities**.
- `npm pack --dry-run --json`: 17 intended files: LICENSE, README, package.json; IIFE and map; ESM/CJS and maps; core `.d.ts`/`.d.cts`; React ESM/CJS, maps and declarations. No tests, credentials or reports in the tarball.
- Targeted checks were also run before each corresponding commit: lint, typecheck, touched UI unit tests and the relevant browser tests. Fast checks and the full verify are repeated for closing.

Raw evidence: [site matrix](assets/toolkit-scroll-controls/site-checks.json), [runtime matrix](assets/toolkit-scroll-controls/runtime-checks.json), [packed consumers](assets/toolkit-scroll-controls/consumers.json), [standards](assets/toolkit-scroll-controls/standards.json).

## Review findings and fixes

| Severity | Finding                                                                                                                                       | Fix                                                                                                                                                                  | Status |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Medium   | R-1: authored neutral-button colours could override WebKit dark forced colours.                                                               | `4b16698` Fix: Respect system colours on neutral controls. Restrict the authored palette to ordinary colour modes; unchanged contrast assertions pass.               | Fixed  |
| Medium   | R-2: WebKit does not always set `:focus-visible` after custom radio arrow handling; measuring the hidden input also misses the painted label. | `ab69b8c` Fix: Keep radio focus visible in WebKit. Paint on actual radio focus and measure its visible label; retain the 3:1/width gates.                            | Fixed  |
| Low      | R-3: older compact-card tests expected the former filled selected state.                                                                      | `3ec8ab5` Fix: Align compact card checks with neutral selection. Separately verify neutral selection, visible check, native pressed state and hover.                 | Fixed  |
| Low      | R-4: the source checkout recipe pinned a commit before the final focus fix and production labels.                                             | `38f2696` Fix: Pin the source guide to the reviewed UI build. Pin `3ec8ab5`; verify the commit exists and the shell syntax.                                          | Fixed  |
| Medium   | R-5: current accessibility documentation could be read as applying historical contrast/reference timing to the new UI.                        | `f8c74be` Fix: Distinguish current UI and historical audit evidence. Separate current measurements and the battery observation from the recorded Phase 7 checkpoint. | Fixed  |

No unresolved Blocker or High findings. No quality thresholds, axe rules, retries or baseline samples were weakened.

## Audits

### Accessibility

The site matrix contains **280 closed/open axe pairs with zero violations**. Axe sometimes reports colour-contrast as incomplete for layered backgrounds; independent computed-colour checks remain enabled. Minimum measured site text contrast is **4.84091:1**, widget text **5.23169:1**, widget control boundary/identifier **3.39875:1**. Minimum widget target is **24×24 CSS pixels**; most buttons and option labels retain 44 px targets.

A separate real Chromium keyboard walkthrough used Alt+A, Tab, Space and Escape: opened the named non-modal dialog, traversed **31 control stops**, toggled a header shortcut on and off, reset settings, closed and returned focus to the launcher. Every sampled focus indicator was **3 px** with minimum contrast **5.36753:1**. The automated full keyboard partition also changes every feature, resets and exits in light, dark, forced colours, reduced motion and RTL. Radio arrows remain native-pattern controls; no tab trap was introduced. Documentation recipe disclosures and FAQ summaries retain Enter/Space operation.

[Keyboard evidence](assets/toolkit-scroll-controls/keyboard-review.json), [compact hero](assets/toolkit-scroll-controls/gallery-compact.png), [spread hero](assets/toolkit-scroll-controls/gallery-spread.png), [popup focus](assets/toolkit-scroll-controls/toolkit-focus.png), [property recipe](assets/toolkit-scroll-controls/prop-recipe.png).

Reduced motion, forced colours, print, hidden documents, Stop animations and focused controls suppress decorative movement. The hero retains visible card edges when compact; section progress reverses on upward scrolling and releases its effects at the resting pose. No decorative animation hides content.

### Security and privacy

No new runtime requests, cookies, storage keys, runtime dependencies or unsafe DOM APIs. UI artwork is local SVG geometry; existing bounded validation and plain-text rendering remain in place. Custom settings are not persisted. All site routes passed their no-third-party-request and internal-link checks; the independent keyboard review recorded zero third-party requests and zero page errors. The legacy CDN consumer intentionally fetches its explicitly documented script; that is separate from the local site's network policy.

The registry availability check is read-only and recorded [here](assets/toolkit-scroll-controls/registry-availability.json). No publication, login or token action was run. Root dependencies and lockfile are unchanged. Vue and Angular are temporary documentation-consumer dependencies only. [Production audit](assets/toolkit-scroll-controls/audit-production.json), [development audit](assets/toolkit-scroll-controls/audit-development.json).

Lifecycle tests retain zero residue and balance additions/removals after 200 cycles. Native Chromium and Pixel heap observations retain zero widget objects at every sampled batch; both measured slopes and lower bounds are zero. Their deliberate-leak positive controls still detect a growth trend. Unsupported native heap engines remain explicit skips.

### Performance and size

- IIFE: **89,808 bytes raw; 28,302 bytes gzip**, below the unchanged 35,000-byte budget and 30,000-byte warning. Gzip delta from the previous UI checkpoint's 27,872 bytes is **+430 bytes**.
- Init observation: Mac15,6, **Apple M3 Pro, 18 GiB RAM, macOS 27.2.1, Node 24.13.0**. Chromium **1.4 ms median / 3 ms p95**; WebKit **2 ms median / 4 ms p95**. Same five discarded warmups, 30 measured samples, 5,000-paragraph fixture and init-only timer. [All raw samples and conditions](assets/toolkit-scroll-controls/perf-battery.json).
- The maintainer explicitly requested proceeding on battery with other apps open. This is **not a qualifying AC-powered reference run**. No reference samples or CI baseline were overwritten; the AC guard and **50 ms** threshold remain unchanged.
- A 120-frame full-page scroll observation recorded **16.7 ms median / 16.8 ms p95**, **zero long tasks**, and **zero newly scheduled animation frames during the final idle interval**. Geometry is measured outside scroll callbacks. [Raw frame intervals](assets/toolkit-scroll-controls/scroll-frames.json).
- Fresh mobile Lighthouse 13.6, extensions disabled: home **99 performance / 100 accessibility / 100 best practices / 100 SEO**, FCP **1,094.95 ms**, LCP **1,912.42 ms**, TBT **55 ms**, CLS **0**, transfer **193,881 bytes**. Documentation **100/100/100/100**, FCP/LCP **1,055.59 ms**, TBT **0**, CLS **0**, transfer **112,004 bytes**. One run per page; no samples were discarded to claim 100. These are local lab readings, not a guarantee for every network/device. [Home](assets/toolkit-scroll-controls/lighthouse-home/summary.json), [documentation](assets/toolkit-scroll-controls/lighthouse-install/summary.json).

## Known limitations

- Public npm resolution for `@widgets/a11ylens` remains E404. Use the documented local tarball/self-hosted build. The legacy published CDN keeps its original name, global, bytes and SRI; it does not contain this popup design. Publication remains a maintainer action.
- AC-powered reference timing was not certified in this session. The battery result is labelled accordingly.
- Real screen readers and physical phones were not tested. Run `docs/manual-screen-reader-test.md`; phone projects are emulation, not spoken-output evidence.
- Vue/Angular examples have current real-package type checks; full applications/hydration across every supported framework version, CMS/theme and CSP still require integration checks.
- Widget page-highlight features intentionally retain their functional outlines. Forced-colour focus may use an operating-system border because shadows are suppressed.
- User-supplied labels and artwork still need an owner accessibility review. Arbitrary host iframes, shadow trees and restrictive host layout remain the previously documented limits.

## Deviations from the prompt

Visible focus was preserved using inset indicators rather than removing keyboard feedback. Unsupported publication claims were replaced with working distribution instructions, not invented registry availability. Props were simplified through small optional recipes and one shared object, keeping the existing safe public API rather than introducing duplicate aliases.

This is unnumbered UI maintenance, not a new numbered phase; no existing phase tag is overwritten or invented. Commit subjects use the short capitalised prefixes requested by the maintainer. Browser audits use fresh Playwright browsers, not personal browser profiles, and no other apps were closed.

## Handoff notes

Review the hero at both scroll extremes, section reversal, neutral selected cards and the [property recipes](../site/install/index.html). The commit table maps each requested point separately for a focused revert. Review fixes are separate forward commits. Push follows the final verify gate; GitHub CI and Pages must finish for this new commit before the live URL is claimed updated. The previous `9dce2af` CI and Pages runs were confirmed successful through the public GitHub API in this session.
