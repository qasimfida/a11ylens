# React nodes, compact header and centred gallery

Status: PASS WITH NOTES
Date: 6 December 2026 (Asia/Karachi).
Base: `e06bf5b`; main, pulled with `git pull --ff-only` before editing. The pre-existing untracked `reports/assets/a11ylens-concepts 2/` directory remains untouched.

## Summary

Implemented real React-node presentation props, a single-row popup header without a separate brand name, a visible shortcuts subtitle, and a hero stack that begins converging at the viewport centre. All four back cards retain 5–10% painted exposure. No publication or token action was performed.

## What changed (files and why)

| Commit    | Change                                                                                                                                                                                                                                                   |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `c054731` | `style(panel): simplify the header and label shortcuts` — icon, title/description block and Close share one row. The shortcuts subtitle uses `messages.quickControls`. Brand text/wordmark is removed from the popup, including narrow layouts.          |
| `f08ac1b` | `feat(react): render node props through isolated portals` — the component accepts `title`, `description`, `icon`, `closeIcon` and feature `icons`. Real portals preserve context and events; native buttons, labels and feature state remain core-owned. |
| `52ff65c` | `fix(hero): centre the animation and retain eight-percent peeks` — progress stays zero until the main image reaches the viewport centre. Reverse scrolling unwinds the stack.                                                                            |
| `c3303c3` | Release portal observers after direct core destruction while the React owner remains mounted.                                                                                                                                                            |
| `e53bf25` | Wait for the lazily prepared header identity before replacing it, preventing a duplicate native/custom logo.                                                                                                                                             |
| `e42ec9a` | Refresh the real 400×680 popup capture used by the website.                                                                                                                                                                                              |
| `385a3ae` | Keep unrelated host text out of the rounded capture corners.                                                                                                                                                                                             |
| `f3c8735` | Separate the back-card strips vertically to avoid sticky navigation on short desktop viewports.                                                                                                                                                          |
| `23c177f` | Verify invalid JavaScript node values stay inside their own fallback boundary.                                                                                                                                                                           |
| `7ede121` | Use `currentColor` in React SVG examples and test both schemes and forced colours.                                                                                                                                                                       |
| `9aff041` | Patch the existing development-only minimatch override to 11.0.10 and preserve the cross-platform lock entries.                                                                                                                                          |

The React implementation is isolated in small `src/react/` modules. Core UI adds only presentation markers, accessible Close naming and shared slot styling; no React implementation enters the IIFE. React-node props never enter storage or core option validation.

The installation guide includes a complete contextual React example. `A11yLensWidgetProps` and `A11yLensNodes` are exported from `/react`. Plain JS, Vue, Angular and the hook continue to use serializable core options and bounded SVG paths.

## Verification (commands run, real results)

- `npm run verify` passed with **252 unit tests**. Core coverage remains **98.82% lines / 97.84% branches**; all-source coverage is **96.29% lines / 90.29% branches**. The seven benchmark-helper tests, ESM/CJS/IIFE build, adversarial plain-Node imports, size gate, publint and Are the Types Wrong passed. Closing repeats the gate after the report.
- `npm ci` passed after the security patch. The minimal final lockfile also passed `npm ci --dry-run --ignore-scripts`; no unrelated optional/native entries were dropped.
- Header-focused checks: **73 runtime/media/accessibility tests passed**, plus **25 branding tests**. The later geometry-only header run passed 25 cases.
- Focused final site matrix: **225 passed in 4.0 minutes**, no skips. This includes 105 closed/open media/axe pairs for home/install/toolkit and all-route motion, branding, gallery and prop-documentation checks.
- Focused final runtime partition: **108 passed, two skipped in 4.6 minutes**. It covers panel layout, keyboard, customization and compact controls across Chromium, Firefox, WebKit and emulated iPhone/Pixel. The two skips are unsupported CDP visual-viewport pinch zoom in Firefox/WebKit.
- Final refined gallery: **15 passed in 16.5 seconds**, including a 720 px sticky-header viewport. Fifty-by-fifty hit-test samples per back card measured **5.76%–8.00%** painted exposure across the tested profiles, with no mutual occlusion. These measurements cover the tested compositions, not every possible viewport or owner-adjusted font setting.
- `npm run test:site-snippets` passed: **17 extracted snippets**, 17 small property recipes, Node16/Bundler type checks, **33 real packed browser consumers**. The React-node variant passed closed/open axe in light/dark and forced-colour combinations on all three engines: **24 scans, zero violations**. StrictMode creates/removes two hosts; context, native feature actions, accurate dialog names and fallback cleanup are checked. No workspace symlinks are used.
- A fresh tarball with **React 17.0.2 / ReactDOM 17.0.2** passed real package import and node-prop SSR with empty markup. Interactive consumer checks use React 19.3.1; React 17 interactive browsers were not exercised.
- Nu checker 26.11.28: all **13 built HTML/CSS/SVG files**, **zero errors, zero warnings**, 196 informational void-element trailing-slash notices retained.
- Production dependency audit: **zero vulnerabilities**. The full audit initially found nine low-severity development-chain findings from one advisory; after the patch it reports **zero vulnerabilities**.

Evidence: [browser matrix and card exposure](assets/react-nodes-header/browser-checks.json), [packed consumers](assets/react-nodes-header/consumers.json), [React 17 SSR](assets/react-nodes-header/react17-ssr.json), [standards](assets/react-nodes-header/standards.json), [before audit](assets/react-nodes-header/audit-before.json), [after audit](assets/react-nodes-header/audit-after.json).

## Review findings and fixes

| Severity | Finding                                                                                                                            | Fix                                                                                                                            | Status |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------ |
| Medium   | R-1: portal observers survived direct core destruction until React unmounted.                                                      | `c3303c3`; observer-count regression proves all are disconnected while the owner remains mounted.                              | Fixed  |
| Medium   | R-2: the deferred default header identity could appear beside a custom React logo.                                                 | `e53bf25`; capture the real prepared fallback, then hide it. Unit and packed-browser checks prove one visible header identity. | Fixed  |
| Low      | R-3: host text could appear through the preview's rounded corners.                                                                 | `385a3ae`; hide unrelated capture-page content without changing layout. Inspect the refreshed real capture.                    | Fixed  |
| Medium   | R-4: a top-edge card strip could be covered by sticky navigation at 720 px height.                                                 | `f3c8735`; use separated left/right/bottom strips and measure painted exposure below the actual header.                        | Fixed  |
| Medium   | R-5: default black SVG fill in the copyable React example would be unsuitable for dark surfaces.                                   | `7ede121`; inherit currentColor and check both schemes and forced-colour states in all engines.                                | Fixed  |
| Low      | R-6: development tooling's minimatch pin was affected by [GHSA-3924-r96c-gp9w](https://github.com/advisories/GHSA-3924-r96c-gp9w). | `9aff041`; verified patched stable 11.0.10 through npm and updated only the override and corresponding lock record.            | Fixed  |

No unresolved Blocker, High or Medium findings. No lint, coverage, contrast, axe, timing, size or retry gate was relaxed.

## Audits

### Accessibility

Native semantics remain: non-modal named dialog, labelled buttons, pressed/checked states, semantic groups and descriptions, no tab trap, Escape and focus return. React title text updates the dialog name; messages supply its fallback. Decorative React icons are hidden from assistive technology inside the existing labelled controls. Removing props restores the exact original content. Broken/invalid node values restore the fallback without disabling the panel or unmounting the host application.

A fresh real Chromium keyboard walk used Alt+A, Tab, Space and Escape through **31 control stops**, toggled a shortcut on/off, reset and returned focus to the launcher. All sampled focus indicators were **3 px** with minimum contrast **5.36753:1**. This walkthrough also recorded **zero page errors and zero third-party requests**. Its two axe scans found no violations. Broader automated keyboard cases change all 18 features in light/dark/forced/reduced/RTL profiles.

The visible subtitle and row structure preserve 44 px action targets; the computed minimum remains 24 px for native radio inputs. Reduced motion, forced colours, print, focus and Stop animations retain priority. Static artwork and its back-card text are decorative; a fully compact preference chip is a small exposed edge rather than fully readable text.

[Keyboard evidence](assets/react-nodes-header/keyboard-review.json), [compact stack](assets/react-nodes-header/gallery-compact.png), [spread stack](assets/react-nodes-header/gallery-spread.png), [header and focus](assets/react-nodes-header/toolkit-focus.png).

### Security and privacy

No new cookies, storage keys, runtime dependencies, generated network requests, dynamic HTML parsing, eval or unsafe DOM string APIs. Icons and message fallbacks remain bounded/plain in core. React/ReactDOM are optional peers, external to the browser bundle; the React entry now requires matching installed React and ReactDOM >=17. Static peer imports avoid runtime lazy-loading requests.

React nodes are trusted application code, not sanitized input. Documentation explicitly requires synchronous, non-interactive text/local SVG and warns against remote resources, fetching components or untrusted HTML. Arbitrary caller components can have their own side effects; the widget cannot make them safe. The plain core API does not accept React nodes.

The existing `ui.branding.name` value remains accepted for compatibility but is no longer a separate visual header name; use `messages.panelTitle` or the React `title` prop. Logo-path customization continues to work. Component, hook and core singleton lifecycles remain idempotent; node-only updates preserve an open panel and its state.

### Performance and size

- Core IIFE: **86,670 bytes raw / 26,618 bytes gzip**, versus 28,302 gzip at the base: **1,684 bytes smaller**. Removing the unused popup wordmark permits tree-shaking its outline data. The unchanged limit is 35,000 bytes, warning at 30,000.
- Separate React ESM: **4,657 bytes raw / 1,876 bytes gzip**; ReactDOM and the core remain external imports. Core contains no ReactDOM import. [Bundle evidence](assets/react-nodes-header/bundles.json).
- Maintainer Mac battery observation, five warmups discarded and 30 measured init-only samples per engine, 5,000-paragraph fixture: Chromium **0.85 ms median / 2.8 ms p95**, WebKit **3 ms median / 4 ms p95**. Raw samples include machine details, source hash and actual power/app conditions. Later documentation/development-only patches do not change the measured core runtime. [Timing](assets/react-nodes-header/perf-battery.json).
- The maintainer's preference to proceed on battery and leave other apps open persists. This is **not a qualifying AC-powered reference run**; `reports/perf-macos.json`, the reference protocol, 50 ms threshold and CI baselines remain untouched.
- One fresh mobile Lighthouse 13.6 run, extensions disabled: **99 performance / 100 accessibility / 100 best practices / 100 SEO**, FCP 1,102.34 ms, LCP 1,832.50 ms, TBT **0**, CLS **0**, transfer **191,975 bytes**. This is local lab evidence, not a guarantee of identical live-network scores. [Raw result](assets/react-nodes-header/lighthouse-home/home-1.json).

## Known limitations

Real screen readers and physical devices were not run. Use the manual screen-reader script for NVDA, VoiceOver and TalkBack. Consumers must review their own custom nodes for semantics, contrast and side effects; remote/interactive presentation nodes are outside the documented contract. Hook/plain-JS integrations retain serializable options rather than React rendering. The benchmark is explicitly battery-only evidence. Large owner text, short viewports and host scrolling can naturally crop decorative artwork; the recorded 5–10% exposure measurements are for the tested full/720 px compositions.

This is a source update, not an npm publication. The maintainer must release it for registry consumers to obtain the new props. Existing historical package/CDN names and hashes were not relabelled as a new release.

## Deviations from the prompt

React nodes are implemented as React-entry-only props rather than expanding `init()` with React dependencies. Native text labels remain independent from decorative nodes. A configured legacy brand name is accepted but not rendered as a second header row. The gallery's exposed-area interpretation is explicit and tested with painted hit samples, including sticky navigation. This is unnumbered UI maintenance; no existing phase tag is overwritten and no phase number is invented.

## Handoff notes

Review the header, the 720 px compact stack and `/install/#popup-customization`. Use `A11yLensWidget` for node props and matching React/ReactDOM peers. Commit subjects follow AGENTS.md's conventional format; each requested logical change and each review fix has its own commit. Full verify precedes the final push. CI and Pages for the new head must finish before the live deployment is claimed updated. The base `e06bf5b` CI and Pages runs were confirmed successful in this session.
