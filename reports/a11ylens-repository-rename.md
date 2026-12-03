# a11ylens — repository and Pages rename

Status: PASS WITH NOTES (local verification; hosted runs follow the push)
Date: 4 December 2026. Baseline: 4c8d570. Implementation: 013d9af.

## Summary

Follow the maintainer's repository rename to qasimfida/a11ylens. Align the
package metadata, website, documentation, SEO and production preview with
https://qasimfida.github.io/a11ylens/. The package remains @widgets/a11ylens.

## What changed (files and why)

- Update origin to https://github.com/qasimfida/a11ylens.git. Work remains on main.
- Update AGENTS.md constants, package repository/bugs/homepage, README, current
  docs, source/contact links, canonical/Open Graph URLs, robots and sitemap.
- Move Vite's base, preview/audit/capture helpers and Playwright origins to
  /a11ylens/. The preview redirects /a11ylens to its slash-terminated base;
  a regression test checks that the retired preview base is rejected.
- Keep historical reports and immutable published-release URLs intact. Keep
  the preference key and all runtime/public API behaviour stable.

## Verification (commands run, real results)

- git pull --ff-only: up to date on main. Tracked tree initially clean; the
  pre-existing untracked duplicate concepts directory is excluded from commits.
  GitHub confirms the actual repository is qasimfida/a11ylens.
- Node 24.13.0, npm 11.6.2, git 2.54.0.
- npm run verify: passed. 218 unit tests in 65 files; core lines 98.63%, branches
  97.96%; seven performance-helper tests; ESM/CJS/IIFE/types, plain Node SSR,
  size, publint and attw passed.
- npm run build:site: passed with the new project base.
- Routing/link/metadata/keyboard/streamed-persistence browser checks: 18 passed
  in 28.4 seconds across Chromium, Firefox and WebKit. Each engine found zero
  broken internal links; persisted scaled frames remained approximately 19.2 px.
- Light-profile axe checks on all eight pages plus the full first-party network
  test: nine passed in 26.9 seconds. Zero axe violations closed/open; zero
  third-party requests, zero cookies and only the existing storage key.
- npm audit and npm audit --omit=dev: zero vulnerabilities. actionlint passed.
- Browser IIFE gzip: 26,221 bytes, below the unchanged 35,000-byte limit.
  SHA-384 matches the previously committed bundle evidence exactly; runtime
  source, dependencies and the browser bundle are unchanged.

## Review findings and fixes

| Severity | Finding                                                                                | Fix                                                                 | Status |
| -------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------ |
| Medium   | R-1: production/preview paths and current links still used the retired repository name | Align metadata, base paths, helpers and routing assertions; 013d9af | Fixed  |

No Blocker or High code findings remain. No thresholds, retries, permissions or
CI baselines were weakened. Previous CI still contains a cancelled Node 20
native iPhone job; the Pages rerun correctly refused deployment without green
CI. This legitimate repository migration creates a fresh CI/Pages run.

## Audits

- Accessibility: eight page/popup states have zero axe violations. Site text
  contrast minimum 4.8409:1; widget 5.2317:1. Targets at least 44 px on these
  desktop site states and 24 px in the widget. Real-browser native keyboard
  walkthroughs visit every route, operate the demo, reset, Escape and return
  launcher focus. Raw evidence: [browser.json](assets/repository-rename/browser.json).
- Security/privacy: no runtime network, new storage, unsafe DOM or dependency
  added. Malformed/escaping preview paths remain rejected. Historical CDN bytes
  and their integrity values remain immutable. No publication/token operations.
- Performance/size: identical 26,221-byte gzip browser bundle. No new init-time
  or Lighthouse claim: only URLs/preview routing changed. Existing timing gates
  remain active in CI, including native macOS checks and the regression guard.

## Known limitations

GitHub runner capacity previously cancelled a queued job before tests started.
The connected integration returned 403 when asked to rerun it. Fresh hosted
checks and Pages deployment must complete before claiming the new live URL is
verified. Screen readers and physical devices were not tested in this maintenance
change. Repository renaming does not itself publish an npm package.

## Deviations from the prompt

No numbered phase or completion tag is invented for this maintenance request.
Historical reports retain the URLs recorded when their evidence was collected.
Capitalised typed commit subjects follow the latest user preference.

## Handoff notes

Current target: https://qasimfida.github.io/a11ylens/. Confirm CI and Pages for
this push, then check live asset loading, canonical URLs, internal links, the
real widget and first-party requests. Any old-path redirects provided by GitHub
are outside the local preview's routing contract.

## Commit list

```text
013d9af Fix: Align repository links and Pages with a11ylens
```

The report/evidence commit follows the implementation. Hosted status is checked
after pushing; this report records the local results available at commit time.
