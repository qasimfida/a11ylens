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
    expect(deploy).not.toMatch(/if:.*(?:always|failure|cancelled)\(/);
  });

  for (const scenario of [
    'success',
    'failure',
    'cancelled',
    'skipped',
    'timed-out',
    'wrong-sha',
    'missing',
    'other-branch',
    'api-error',
  ])
    it(`handles ${scenario} without allowing an unverified deployment`, () => {
      const folder = mkdtempSync(join(tmpdir(), 'a11ylens-ci-gate-'));
      folders.push(folder);
      const log = join(folder, 'calls.txt');
      writeFileSync(
        join(folder, 'gh'),
        `#!/usr/bin/env node
const fs = require('node:fs');
const args = process.argv.slice(2), scenario = process.env.GATE_CASE;
fs.appendFileSync(process.env.GATE_LOG, args.join(' ') + '\\n');
if (args[0] === 'api') {
  if (!args.includes('head_sha=' + process.env.GITHUB_SHA) ||
      !args.includes('event=push') || !args.includes('GET')) process.exit(9);
  if (scenario === 'api-error') process.exit(1);
  if (scenario !== 'missing')
    console.log('42\\t' + (scenario === 'wrong-sha' ? 'wrong' : process.env.GITHUB_SHA));
} else if (args[0] === 'run' && args[1] === 'watch') {
  if (!args.includes('--exit-status') || !args.includes('--repo')) process.exit(9);
  process.exit(['failure', 'cancelled', 'skipped', 'timed-out'].includes(scenario) ? 1 : 0);
} else process.exit(9);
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
          GITHUB_SHA: 'a'.repeat(40),
          GITHUB_REF:
            scenario === 'other-branch'
              ? 'refs/heads/other'
              : 'refs/heads/main',
          GATE_CASE: scenario,
          GATE_LOG: log,
        },
      });
      expect(result.error).toBeUndefined();
      expect(result.status).toBe(scenario === 'success' ? 0 : 1);
      const calls =
        scenario === 'other-branch' ? '' : readFileSync(log, 'utf8');
      if (
        ['wrong-sha', 'missing', 'other-branch', 'api-error'].includes(scenario)
      )
        expect(calls).not.toContain('run watch');
    });
});
