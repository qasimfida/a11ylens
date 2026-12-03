import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { delimiter, join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

const workflow = readFileSync('.github/workflows/pages.yml', 'utf8');
const block = workflow
  .split('      - name: Wait for the matching CI run\n')[1]!
  .split('        run: |\n')[1]!
  .split('\n  build:')[0]!;
const script = block
  .split('\n')
  .map((line) => line.replace(/^ {10}/, ''))
  .join('\n');
const folders: string[] = [];
afterEach(() => {
  for (const folder of folders.splice(0)) rmSync(folder, { recursive: true });
});

describe('Pages requires successful CI for its exact commit', () => {
  it('validates the gate script and keeps both deployment dependencies', () => {
    expect(() =>
      execFileSync('/bin/bash', ['-n'], { input: script }),
    ).not.toThrow();
    const deploy = workflow.split('\n  deploy:\n')[1]!;
    expect(deploy).toMatch(/needs: \[build, ci\]/);
    expect(deploy).not.toMatch(/^ {4}if:/m);
  });

  for (const scenario of [
    'success',
    'queued-success',
    'failure',
    'cancelled',
    'skipped',
    'timed-out',
    'wrong-sha',
    'wrong-event',
    'wrong-run-branch',
    'missing',
    'other-branch',
    'api-error',
  ])
    it(`handles ${scenario} without allowing an unverified deployment`, () => {
      const folder = mkdtempSync(join(tmpdir(), 'a11ylens-ci-gate-'));
      folders.push(folder);
      const log = join(folder, 'calls.txt');
      const sha = 'a'.repeat(40);
      const candidate = {
        id: 42,
        head_sha: scenario === 'wrong-sha' ? 'b'.repeat(40) : sha,
        event: scenario === 'wrong-event' ? 'pull_request' : 'push',
        head_branch: scenario === 'wrong-run-branch' ? 'other' : 'main',
        status: scenario === 'queued-success' ? 'queued' : 'completed',
      };
      const response = join(folder, 'response.json');
      writeFileSync(
        response,
        JSON.stringify({
          workflow_runs:
            scenario === 'missing'
              ? []
              : [{ ...candidate, id: 99, head_sha: 'c'.repeat(40) }, candidate],
        }),
      );
      writeFileSync(
        join(folder, 'gh'),
        `#!/bin/sh
printf '%s\\n' "$*" >> "$GATE_LOG"
case "$1" in
  api)
    [ "$GATE_CASE" != 'api-error' ] || exit 1
    cat "$GATE_RESPONSE"
    ;;
  run)
    case "$GATE_CASE" in
      failure|cancelled|skipped|timed-out) exit 1 ;;
      *) exit 0 ;;
    esac
    ;;
  *) exit 9 ;;
esac
`,
        { mode: 0o755 },
      );
      writeFileSync(join(folder, 'sleep'), '#!/bin/sh\nexit 0\n', {
        mode: 0o755,
      });
      const result = spawnSync('/bin/bash', ['-e', '-o', 'pipefail'], {
        input: script,
        encoding: 'utf8',
        env: {
          PATH: folder + delimiter + process.env.PATH,
          GITHUB_REPOSITORY: 'owner/project',
          GITHUB_SHA: sha,
          GITHUB_REF:
            scenario === 'other-branch'
              ? 'refs/heads/other'
              : 'refs/heads/main',
          GATE_CASE: scenario,
          GATE_LOG: log,
          GATE_RESPONSE: response,
        },
      });
      expect(result.error).toBeUndefined();
      const success = ['success', 'queued-success'].includes(scenario);
      expect(result.status).toBe(success ? 0 : 1);
      const calls =
        scenario === 'other-branch' ? '' : readFileSync(log, 'utf8');
      expect(calls).not.toContain('head_sha=');
      if (success) {
        expect(calls).toContain('run watch 42');
        expect(calls).toContain('--exit-status');
      }
      if (
        [
          'wrong-sha',
          'wrong-event',
          'wrong-run-branch',
          'missing',
          'other-branch',
          'api-error',
        ].includes(scenario)
      )
        expect(calls).not.toContain('run watch');
    });
});
