import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import * as fs from 'fs';
import * as path from 'path';
import { markdownFiles, readLines, REPO_ROOT } from './helpers.ts';

/*
 * CODING_STANDARDS.md > Structure names this file as what validates the section cross-references,
 * and says to run the suite after a rename rather than grepping. It is the check most likely to
 * catch a real mistake, because a renamed section breaks silently and a reader only finds out by
 * clicking.
 */
const LINK_PATTERN = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;

interface Link {
    file: string;
    line: number;
    target: string;
}

function collectLinks(files: string[]): Link[] {
    const links: Link[] = [];
    for (const file of files) {
        for (const line of readLines(file)) {
            for (const match of line.text.matchAll(LINK_PATTERN)) {
                links.push({ file, line: line.number, target: match[1] });
            }
        }
    }
    return links;
}

/** GitHub's heading slug: lowercased, punctuation dropped, spaces hyphenated. */
function slug(heading: string): string {
    return heading
        .trim()
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/ /g, '-');
}

function headingSlugs(absolutePath: string): Set<string> {
    const source = fs.readFileSync(absolutePath, 'utf8');
    const slugs = new Set<string>();
    for (const match of source.matchAll(/^#{1,6}\s+(.+?)\s*$/gm)) {
        slugs.add(slug(match[1]));
    }
    return slugs;
}

const reports = path.join(REPO_ROOT, 'docstech', 'reports');

function resolveMarkdownTarget(source: string, target: string): string | null {
    const fileTarget = target.split(/[?#]/)[0];
    const resolved = path.resolve(
        REPO_ROOT,
        path.dirname(source),
        fileTarget || path.basename(source),
    );
    const relative = path.relative(REPO_ROOT, resolved);
    return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative))
        ? resolved
        : null;
}

function location(link: Link): string {
    return `${link.file}:${link.line} -> ${link.target}`;
}

function brokenHeadingLinks(links: Link[]): string[] {
    return links.filter((link) => {
        const hash = link.target.indexOf('#');
        if (hash === -1 || hash === link.target.length - 1) return false;
        const resolved = resolveMarkdownTarget(link.file, link.target);
        if (resolved === null || !fs.existsSync(resolved)) return true;
        if (!resolved.endsWith('.md')) return false;
        let fragment: string;
        try {
            fragment = decodeURIComponent(link.target.slice(hash + 1));
        } catch (error) {
            if (error instanceof URIError) return true;
            throw error;
        }
        return !headingSlugs(resolved).has(fragment.toLowerCase());
    }).map(location);
}

function checkLinks(files: string[], minimum: number): void {
    const links = collectLinks(files).filter((link) => !/^(https?:|mailto:)/i.test(link.target));

    it('discovers the expected document set', () => {
        assert.ok(links.length > minimum, `only ${links.length} local links found`);
    });

    it('uses relative paths', () => {
        assert.deepEqual(links.filter((link) => path.isAbsolute(link.target)).map(location), []);
    });

    it('resolves files inside this checkout', () => {
        const broken = links.filter((link) => {
            const resolved = resolveMarkdownTarget(link.file, link.target);
            return resolved === null || !fs.existsSync(resolved);
        });
        assert.deepEqual(broken.map(location), []);
    });

    it('resolves cross-document and in-page heading anchors', () => {
        assert.deepEqual(brokenHeadingLinks(links), []);
    });
}

describe('relative links', () => checkLinks(markdownFiles(), 30));
describe('report links', () => checkLinks(markdownFiles(reports), 100));

describe('link resolution', () => {
    const source = 'docstech/reports/citation-audit/README.md';

    it('preserves repeated hyphens in GitHub heading slugs', () => {
        assert.equal(slug('4. Stage 2 - the 20-beam prototype'), '4-stage-2---the-20-beam-prototype');
    });

    it('distinguishes the repository policy from a sibling file', () => {
        assert.equal(resolveMarkdownTarget(source, '../../../AGENTS.md'), path.join(REPO_ROOT, 'AGENTS.md'));
        assert.equal(resolveMarkdownTarget(source, '../../../../AGENTS.md'), null);
    });

    it('uses the current file for fragment-only links', () => {
        const sourcePath = path.join(REPO_ROOT, source);
        assert.equal(resolveMarkdownTarget(source, '#missing-heading'), sourcePath);
        assert.equal(headingSlugs(sourcePath).has('missing-heading'), false);
    });

    it('accepts encoded heading anchors in the current file and across documents', () => {
        assert.deepEqual(brokenHeadingLinks([
            { file: source, line: 2, target: '#how%2Dthe-evidence-was-checked' },
            { file: source, line: 3, target: '../../../AGENTS.md#%56erification' },
        ]), []);
    });

    it('reports each malformed heading escape with its location and continues checking', () => {
        assert.deepEqual(brokenHeadingLinks([
            { file: source, line: 4, target: '#bad%zz' },
            { file: source, line: 5, target: '../../../AGENTS.md#%E2%82' },
            { file: source, line: 6, target: '#missing-heading' },
        ]), [
            `${source}:4 -> #bad%zz`,
            `${source}:5 -> ../../../AGENTS.md#%E2%82`,
            `${source}:6 -> #missing-heading`,
        ]);
    });
});
