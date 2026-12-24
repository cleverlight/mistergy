import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import * as fs from 'fs';
import * as path from 'path';
import { designSections, markdownFiles, PROGRAMMES, readFile, readLines, REPO_ROOT } from './helpers.ts';

/*
 * The layout CODING_STANDARDS.md > Structure describes:
 *
 *   <programme>/
 *     README.md        programme index, design document table, key decisions
 *     design/          00-summary.md is canonical; sections numbered from 01
 *     diagrams/        hand-authored SVG, no build step
 *     references.md    reading map, not a formal bibliography
 */
for (const programme of PROGRAMMES) {
    describe(`the ${programme} programme`, () => {
        it('has the four documents the structure requires', () => {
            const required = ['README.md', 'design/00-summary.md', 'references.md'];
            const missing = required.filter((f) => !fs.existsSync(path.join(REPO_ROOT, programme, f)));
            assert.deepEqual(missing, []);
        });

        it('has a diagrams directory', () => {
            assert.ok(fs.existsSync(path.join(REPO_ROOT, programme, 'diagrams')));
        });

        it('numbers its design sections contiguously from 01', () => {
            const numbers = designSections(programme)
                .map((f) => parseInt(path.basename(f).slice(0, 2), 10))
                .sort((a, b) => a - b);
            const expected = numbers.map((_, i) => i + 1);
            assert.deepEqual(numbers, expected);
        });

        it('indexes every design section in its README', () => {
            const readme = readFile(`${programme}/README.md`);
            const unindexed = designSections(programme)
                .map((f) => f.replace(`${programme}/`, ''))
                .filter((relative) => !readme.includes(`(${relative})`));
            assert.deepEqual(unindexed, []);
        });

        it('records the decisions that have been taken', () => {
            assert.match(readFile(`${programme}/README.md`), /^##\s+key decisions/im);
        });

        it('names its summary as the canonical source of numbers', () => {
            const summary = readFile(`${programme}/design/00-summary.md`);
            assert.match(summary.split('\n')[0], /^#\s/);
            assert.ok(summary.length > 1000, `summary is only ${summary.length} characters`);
        });
    });
}

describe('the repository', () => {
    it('documents both programmes in the root README', () => {
        const readme = readFile('README.md');
        for (const programme of PROGRAMMES) {
            assert.ok(readme.includes(`${programme}/`), `root README does not mention ${programme}/`);
        }
    });

    it('keeps the merge script the only executable it ships', () => {
        const executables: string[] = [];
        const walk = (dir: string): void => {
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                const full = path.join(dir, entry.name);
                if (entry.isDirectory()) {
                    if (!['node_modules', '.git'].includes(entry.name)) walk(full);
                } else if ((fs.statSync(full).mode & 0o111) !== 0) {
                    executables.push(path.relative(REPO_ROOT, full));
                }
            }
        };
        walk(REPO_ROOT);
        assert.deepEqual(executables.sort(), ['sh/dash-baseline.sh', 'sh/lint.sh', 'sh/git/merge-main.sh'].sort());
    });
});

/*
 * The He-3 key decisions are recorded in three places and 01-overview.md says so itself, stating that
 * a divergence from 00-summary.md section 11 is a defect to report rather than a local variation.
 * Nothing mechanical enforced that, so when section 07 section 9 replaced the full-scale sensing
 * architecture the summary moved and the other two tables did not, with a green suite throughout.
 * Asserting the shared term rather than the shared sentence keeps 01's extra reasoning column legal.
 */
describe('the he3 alignment decision', () => {
    const TABLES = ['he3/README.md', 'he3/design/00-summary.md', 'he3/design/01-overview.md'];

    it('names the full-scale sensing architecture in every key-decision table', () => {
        const stale = TABLES.filter((file) => {
            const row = readLines(file).find((line) => /^\|\s*Alignment control\s*\|/i.test(line.text));
            return row === undefined || !row.text.toLowerCase().includes('pairwise');
        });
        assert.deepEqual(stale, []);
    });
});

// a per-litre figure that may differ from the allocation price, each with the reason it is allowed
const PRICE_EXCEPTIONS: ReadonlyArray<{ file: string; price: string; reason: string }> = [];

const AMOUNT = String.raw`\d[\d,]*(?:\.\d+)?(?:\s?(?:k|thousand|million|M)\b)?`;
const PER_LITRE = String.raw`\s*(?:\/\s*(?:[Ll]|litre)\b|(?:per|a|each)\s+(?:(?:STP|standard|gas)\s+)?litre\b)`;
const PER_LITRE_PRICE = new RegExp(String.raw`\$\s?(${AMOUNT})(?:\s*(?:-|to|and)\s*\$?\s?(${AMOUNT}))?${PER_LITRE}`, 'g');

/** Every dollar figure quoted per litre, with both ends of a range as separate amounts. */
function perLitrePrices(source: string): Array<{ text: string; amounts: number[] }> {
    return [...source.replace(/[*_]/g, '').matchAll(PER_LITRE_PRICE)].map((match) => ({
        text: match[0].replace(/\s+/g, ' '),
        amounts: [match[1], match[2]].filter(Boolean).map((figure) => {
            const scale = /million|M$/.test(figure) ? 1e6 : /k$|thousand/.test(figure) ? 1e3 : 1;
            return parseFloat(figure.replace(/,/g, '')) * scale;
        }),
    }));
}

/* Require current price references to retain their date, unit, geography and source. */
describe('the he3 price', () => {
    const CURRENT_PRICE_REFERENCES = [
        'he3/design/00-summary.md',
        'he3/design/10-economics.md',
        'he3/design/11-alternative-routes.md',
    ];

    it('identifies the dated US price and GAO source in each current summary chapter', () => {
        const offenders: string[] = [];
        for (const file of CURRENT_PRICE_REFERENCES) {
            const source = readFile(file);
            const requirements = [
                ['date', /2011/],
                ['US basis', /\bUS\b/],
                ['allocation basis', /allocation/i],
                ['GAO source', /https:\/\/www\.gao\.gov\/assets\/gao-11-472\.pdf/],
            ] as const;
            if (!/\$1,000\s*(?:\/\s*L|per litre)/i.test(source)) {
                offenders.push(`${file}: missing the $1,000/L historical allocation amount`);
            }
            for (const [name, pattern] of requirements) {
                if (!pattern.test(source)) offenders.push(`${file}: missing ${name}`);
            }
        }
        assert.deepEqual(offenders, []);
    });

    it('quotes no per-litre price in current he3 documents other than the $1,000 allocation figure', () => {
        const offenders: string[] = [];
        const current = markdownFiles().filter((file) => file.startsWith('he3/') && file !== 'he3/origin-note.md');
        for (const file of current) {
            for (const price of perLitrePrices(readFile(file))) {
                const excepted = PRICE_EXCEPTIONS.some((e) => e.file === file && e.price === price.text);
                if (!excepted && price.amounts.some((amount) => amount !== 1000)) offenders.push(`${file}: ${price.text}`);
            }
        }
        assert.deepEqual(offenders, []);
    });

    it('reads the spellings a per-litre price can take, and leaves other prices alone', () => {
        const samples: ReadonlyArray<readonly [string, number[]]> = [
            ['$3,000/L', [3000]],
            ['$3,000 / l', [3000]],
            ['**$2,500** per litre', [2500]],
            ['$2,000 a litre', [2000]],
            ['$2,000 per STP litre', [2000]],
            ['$3k/L', [3000]],
            ['$1.5 thousand per litre', [1500]],
            ['$1,000-2,000/L', [1000, 2000]],
            ['$1,000 to $2,000 per litre', [1000, 2000]],
            ['between $1,000 and $2,000 per\nlitre', [1000, 2000]],
            ['$7,400/g, $0.135 per gram, $50/MWh and $3,000 in total', []],
        ];
        for (const [text, amounts] of samples) {
            assert.deepEqual(perLitrePrices(text).flatMap((price) => price.amounts), amounts, text);
        }
    });
});
