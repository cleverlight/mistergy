import assert from 'node:assert/strict';
import { execSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { it } from 'node:test';
import { REPO_ROOT } from './helpers.ts';

const MERGE_SCRIPT = join(REPO_ROOT, 'sh/git/merge-main.sh');
const BASH = resolve(execSync('command -v bash', { encoding: 'utf8' }).trimEnd());
const DIRNAME = resolve(execSync('command -v dirname', { encoding: 'utf8' }).trimEnd());

function runMerge(args: string[], expectedGitCalls: string[][] = []) {
    const dir = mkdtempSync(join(tmpdir(), 'mistergy-merge-'));
    const calls = join(dir, 'git-calls');
    try {
        writeFileSync(calls, '');
        symlinkSync(DIRNAME, join(dir, 'dirname'));
        writeFileSync(join(dir, 'git'), [
            '#!/bin/sh',
            'printf "%s\\0" "$@" "" >> "$MERGE_TEST_GIT_CALLS"',
            '',
        ].join('\n'), { mode: 0o755 });
        const result = spawnSync(BASH, [MERGE_SCRIPT, ...args], {
            cwd: dir,
            encoding: 'utf8',
            env: { PATH: dir, MERGE_TEST_GIT_CALLS: calls },
        });
        assert.ifError(result.error);
        assert.equal(
            readFileSync(calls, 'utf8'),
            expectedGitCalls.map((args) => `${args.join('\0')}\0\0`).join(''),
            'merge script ran unexpected git commands',
        );
        return result;
    } finally {
        rmSync(dir, { recursive: true, force: true });
    }
}

it('prints usage for both help flags before calling git', () => {
    for (const flag of ['--help', '-h']) {
        const result = runMerge([flag]);
        assert.equal(result.status, 0);
        assert.match(result.stdout, /usage: merge-main\.sh/);
        assert.match(result.stdout, /--dry-run/);
        assert.equal(result.stderr, '');
    }
});

it('refuses unknown arguments even after a recognised option, before calling git', () => {
    for (const args of [['--typo'], ['--help', '--typo'], ['--dry-run', '--typo']]) {
        const result = runMerge(args);
        assert.equal(result.status, 1);
        assert.match(result.stderr, /^merge-main: unknown argument: --typo$/m);
        assert.equal(result.stdout, '');
    }
});

it('prints the fast-forward and push in a dry run without calling git', () => {
    const result = runMerge(['--dry-run']);
    assert.equal(result.status, 0);
    assert.match(result.stdout, /fast-forward local main to local staging/);
    assert.match(result.stdout, /push main to origin/);
    assert.equal(result.stderr, '');
});

it('fetches remotes, fast-forwards main and pushes main in order on a bare invocation', () => {
    const repoDir = `${REPO_ROOT}/sh/git/../..`;
    const result = runMerge([], [
        ['-C', repoDir, 'fetch', '--all'],
        ['-C', repoDir, 'fetch', '.', 'staging:main'],
        ['-C', repoDir, 'push', 'origin', 'main'],
    ]);
    assert.equal(result.status, 0, result.stderr);
});
