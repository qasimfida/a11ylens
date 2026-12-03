# CI reliability — native runners and repository paths

Status: PASS WITH NOTES (local checks pass; hosted checks follow the push)
Date: 4 December 2026. Baseline: bac4078. Implementation: 1fd2436–048c271.

## Summary

Two independent failures blocked deployment: an escaped footer-test path retained
/accessibility/ after the repository rename, and GitHub cancelled native macOS
jobs before allocating runners. Fix the assertion and reduce scarce native
runner acquisitions while preserving every required check and regression gate.

## What changed (files and why)

- Resolve footer installation destinations against the configured site base.
- Reuse one macos-26 runner for both Node versions' native WebKit and strict
  init regression checks; then reuse one macos-latest runner for both iPhone
  checks. Two serial Mac acquisitions replace six concurrent acquisitions.
  Both original OS images, Node versions, test commands and baselines remain.
- Continue independent checks after a preceding check fails, while retaining
  failed outcomes. Only the existing historical toggle timing is report-only.
- Cancel superseded CI/Pages runs and trigger fresh Pages validation on CI fixes.
  Pages still requires successful CI. Its wait deadline accommodates the serial
  workload; test thresholds and individual execution budgets are unchanged.
- Add yaml 2.9.1 solely to parse actual workflows in seven regression tests.
  It is a current stable, ISC-licensed dev dependency compatible with Node 20/22.
- Preserve the original optional cross-platform dependency graph in the lockfile.

## Verification

- npm ci: clean installation succeeded; 304 packages added, zero vulnerabilities.
- npm run verify: passed; 225 unit tests in 66 files, core lines 98.63%, branches
  97.96%. Build, Node SSR, seven performance-helper tests, size, publint and
  attw passed. IIFE gzip: 26,221 bytes (unchanged; limit 35,000).
- Full Playwright site matrix: 612 passed, three existing unsupported CDP gamut
  emulation skips, zero failures, 13.9 minutes. Chromium, Firefox, WebKit,
  iPhone and Pixel; no retries added. Focused footer checks: five passed.
- Workflow and Pages-gate units: 20 passed. actionlint: passed.
- npm run test:site-snippets: passed.
- npm audit and npm audit --omit=dev: zero vulnerabilities.

## Review findings and fixes

| Severity | Finding                                                           | Fix                                           | Status                                   |
| -------- | ----------------------------------------------------------------- | --------------------------------------------- | ---------------------------------------- |
| High     | R-1: footer test retained retired repository path                 | 1fd2436: resolve configured base              | Fixed                                    |
| High     | R-2: six simultaneous Mac acquisitions aggravated scarce capacity | 4982d05: reuse two runners serially           | Fixed locally; hosted validation follows |
| Medium   | R-3: superseded runs consumed runner capacity                     | cf57b56: cancel obsolete revisions            | Fixed                                    |
| Medium   | R-4: CI-only repair did not trigger fresh Pages validation        | 8dcc6b3: include CI definition in Pages paths | Fixed                                    |
| Medium   | R-5: npm normalization pruned referenced optional packages        | 048c271: preserve cross-platform lock entries | Fixed; clean npm ci passed               |

## Audits

- Accessibility: full site matrix includes axe, native keyboard operation,
  reduced motion, forced colours, dark mode, RTL and narrow layouts. No UI or
  runtime source changed. Existing widget target/contrast assertions passed.
- Security/privacy: no credentials, runtime dependencies, storage or runtime
  network calls added. Checkout retains persist-credentials: false; workflow
  permissions and deployment verification remain restricted. No npm publication.
- Performance/size: browser bundle unchanged at 26,221 bytes gzip. No new local
  reference benchmark or Lighthouse claim. Both mandatory native CI regression
  guards retain their exact committed baselines and 50% threshold.

## Known limitations

GitHub explicitly reported macOS arm64 capacity constraints and failure to
acquire hosted runners. Source changes cannot guarantee provider availability.
Reducing allocation pressure addresses what this repository controls; future
provider outages can still interrupt jobs. Screen readers and physical devices
were not tested for this workflow-only repair. Hosted results must be observed
after the push before declaring deployment successful.

## Deviations from the prompt

No numbered phase tag is invented for this maintenance request. User applications
were left open. No quality gate, browser/Node coverage or baseline was relaxed.

## Handoff notes

Monitor CI and Pages for the new commit at qasimfida/a11ylens, then verify the
live /a11ylens/ routes, widget, links and requests. Previous failed commits remain
historical evidence; deployment must use a newly verified revision.
