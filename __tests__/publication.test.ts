import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { markdownFiles, readFile } from './helpers.ts';
import { parseNumber } from './maths.ts';

const ECONOMICS_PATH = 'vhtr/design/12-economics.md';
const SUMMARY_PATH = 'vhtr/design/00-summary.md';
const ROADMAP_PATH = 'he3/design/09-roadmap.md';
const HE3_ECONOMICS_PATH = 'he3/design/10-economics.md';

function cells(line: string): string[] {
    return line.split('|').slice(1, -1).map((cell) => cell.trim());
}

function tableRow(document: string, label: string): string[] {
    const row = document.split('\n').find((line) => line.startsWith('|') && line.includes(label));
    assert.ok(row, `missing table row ${label}`);
    return cells(row);
}

function numericCells(row: string[]): number[] {
    return row.slice(1).map((value) => Number(/[\d.]+/.exec(value)?.[0]));
}

function close(actual: number, expected: number, precision = 2): void {
    assert.ok(Math.abs(actual - expected) < 10 ** -precision / 2,
        `${actual} does not round to ${expected} at ${precision} decimal places`);
}

function range(value: string): [number, number] {
    const match = /\$(\d+)-(\d+)M/.exec(value);
    assert.ok(match, `could not read cost range from ${value}`);
    return [Number(match[1]), Number(match[2])];
}

function addRanges(...ranges: [number, number][]): [number, number] {
    return ranges.reduce(([low, high], [nextLow, nextHigh]) => [low + nextLow, high + nextHigh], [0, 0]);
}

describe('publication arithmetic', () => {
    it('recomputes all VHTR LCOE scenarios from the economic summary inputs', () => {
        const summary = readFile(SUMMARY_PATH);
        const economics = readFile(ECONOMICS_PATH);
        const economicSummary = economics.split('## Economic Summary')[1];
        assert.ok(economicSummary, 'missing economic summary table');
        const capital = numericCells(tableRow(economicSummary, '| Capital cost'));
        const output = numericCells(tableRow(economicSummary, '| Net output'));
        const fuel = numericCells(tableRow(economicSummary, '| Annual fuel cost'));
        const operations = numericCells(tableRow(economicSummary, '| Annual O&M'));
        const rates = numericCells(tableRow(economics, '| Discount rate (WACC)'));
        const life = numericCells(tableRow(economics, '| Plant life'))[0];
        const capacityFactor = numericCells(tableRow(economics, '| Capacity factor'))[0] / 100;
        const decommission = numericCells(tableRow(economics, '| Decommissioning provision'))[0];
        const generation = output.map((mw) => mw * 8760 * capacityFactor);
        const discountRate = rates[0] / 100;
        const capitalFactor = discountRate / (1 - (1 + discountRate) ** -life);
        const breakdownTable = economics.split('### LCOE Breakdown')[1].split('Calculation:')[0];
        const breakdown = breakdownTable.split('\n').filter((line) => /^\| (Capital recovery|Fuel \||O&M \||Decommissioning provision|\*\*Scenario total LCOE)/.test(line));
        const components = breakdown.slice(0, 4).map(cells).map((row) => numericCells(row));
        const totals = numericCells(cells(breakdown[4]));
        const economicSummaryTotals = numericCells(tableRow(economicSummary, '| LCOE scenario'));
        const publicSummaryTotals = numericCells(tableRow(summary, '| LCOE scenario'));

        assert.equal(capital.length, 4);
        assert.equal(capital.length, output.length);
        capital.forEach((capitalMillions, index) => {
            const expected = [
                capitalMillions * 1_000_000 * capitalFactor / generation[index],
                fuel[index] * 1_000_000 / generation[index],
                operations[index] * 1_000_000 / generation[index],
                decommission,
            ];
            expected.forEach((amount, component) => close(components[component][index], amount));
            const total = expected.reduce((sum, amount) => sum + amount, 0);
            close(totals[index], total);
            close(economicSummaryTotals[index], total);
            close(publicSummaryTotals[index], total);
        });
    });

    it('reconciles hosted and standalone stage 3 component sums to both tables', () => {
        const economics = readFile(HE3_ECONOMICS_PATH);
        const roadmap = readFile(ROADMAP_PATH);
        const componentTable = roadmap.split('### Corrected cost estimate')[1].split('\n## ')[0];
        const componentLines = componentTable.split('\n').filter((line) => line.startsWith('|'));
        const componentRange = (label: string): [number, number] => {
            const line = componentLines.find((candidate) => cells(candidate)[0].startsWith(label));
            assert.ok(line, `missing cost component ${label}`);
            return range(cells(line)[2]);
        };
        const common = addRanges(
            componentRange('Laser array,'),
            componentRange('Laser-wakefield stage:'),
            componentRange('Licensing and radiation protection programme'),
            componentRange('Cryogenic liquid helium-4 target and handling'),
            componentRange('Photon and neutron diagnostics, data acquisition'),
            componentRange('Personnel'),
        );
        const summary = tableRow(readFile('he3/design/00-summary.md'), '| Stage 3 facility')[1];
        for (const [site, component] of [
            ['hosted', 'Shielded facility - fit-out within an existing host'],
            ['standalone', 'Shielded facility, interlocks, monitoring - new build'],
        ]) {
            const total = addRanges(common, componentRange(component));
            assert.deepEqual(range(tableRow(economics, `100 beams + wakefield stage, ${site}`)[4]), total);
            assert.deepEqual(range(tableRow(roadmap, `| **Total, ${site}`)[2]), total);
            assert.ok(summary.includes(`$${total[0]}-${total[1]}M ${site}`), summary);
        }
    });

    it('keeps the optics comparison distinct for a beamlet, incoherent array and equal aperture', () => {
        const comparison = readFile('he3/design/04-laser-array.md');
        const table = comparison.split('\n').filter((line) => line.startsWith('|') && /\| \*\*N²\*\* \||\| \*\*N\*\* \||\| \*\*1\*\* \|/.test(line));
        assert.ok(table.some((line) => /one beamlet/.test(line) && /\| \*\*N²\*\* \|/.test(line)));
        assert.ok(table.some((line) => /incoherently/.test(line) && /\| \*\*N\*\* \|/.test(line)));
        assert.ok(table.some((line) => /same full aperture at equal total power/.test(line) && /\| \*\*1\*\* \|/.test(line)));
    });

    it('derives the canonical conditional shortfall from the target and annual rate', () => {
        const feasibility = readFile('he3/design/03-feasibility.md');
        const summary = readFile('he3/design/00-summary.md');
        const lowerTarget = Number(/^\| (\d+) g\/day \|/m.exec(summary)?.[1]);
        const annualRate = Number(/\*\*5 kW\*\* \| \*\*10⁻⁴\*\* \| \*\*4\.29 × 10⁸\*\* \| \*\*([\d.]+) × 10⁻⁸ g\/yr/.exec(summary)?.[1]);
        const expectedShortfall = lowerTarget * 365 / (annualRate * 1e-8);
        const canonicalRow = tableRow(feasibility.split('### Step 6: the chain, end to end')[1], '| **Canonical conditional case**');
        const statedShortfall = Number(/([\d.]+) × 10¹¹/.exec(canonicalRow[6])?.[1]) * 1e11;
        const headlineShortfall = Number(/short by \*\*([\d.]+) × 10¹¹\*\* in the canonical conditional case/.exec(feasibility)?.[1]) * 1e11;
        assert.ok(Number.isFinite(annualRate) && annualRate > 0);
        assert.ok(Math.abs(expectedShortfall - statedShortfall) / statedShortfall < 0.02,
            `${expectedShortfall} does not reproduce ${statedShortfall}`);
        close(headlineShortfall / 1e11, statedShortfall / 1e11, 1);
    });

    it('checks both isotropic bremsstrahlung shortfalls against the annual target', () => {
        const summary = readFile('he3/design/00-summary.md');
        const limits = readFile('he3/design/12-intensity-limits.md');
        const annualTarget = Number(/^\| (\d+) g\/day \|/m.exec(summary)?.[1]) * 365;
        for (const power of ['5 kW', '50 kW']) {
            const label = 'isotropic point-source reference | ' + power + ' |';
            const row = tableRow(limits, label);
            const yieldGrams = parseNumber(row[3]);
            const shortfall = parseNumber(row[4]);
            assert.ok(yieldGrams && shortfall, label);
            const expected = annualTarget / yieldGrams.value;
            const scale = 10 ** Math.floor(Math.log10(expected));
            close(expected / scale, shortfall.value / scale);
            assert.deepEqual(tableRow(summary, label), row);
        }
    });

    it('pairs each He-3 production shortfall with its scenario in the verdict and mission summaries', () => {
        const feasibility = readFile('he3/design/03-feasibility.md');
        const limits = readFile('he3/design/12-intensity-limits.md');
        const mission = readFile('he3/design/14-surviving-mission.md');
        const passages = [
            ['03 closing table', tableRow(feasibility, 'Helium-3 production by this route')[2]],
            ['12 comparison table', tableRow(limits, 'Production shortfall for inverse Compton scattering')[1]],
            ['14 introduction', mission.split(/^## /m)[0]],
            ['14 mission table', tableRow(mission, 'He-3 by ⁴He photodisintegration')[1]],
        ];
        for (const [location, text] of passages) {
            assert.match(text, /\bcanonical conditional\b[^.\n]*\b2\.7 × 10¹¹(?!\p{N})/iu, `${location}: expected canonical conditional 2.7 × 10¹¹`);
            assert.match(text, /\boptimistic\b[^.\n]*\b2\.7 × 10⁹(?!\p{N})/iu, `${location}: expected optimistic 2.7 × 10⁹`);
        }
    });

    it('keeps the obsolete production shortfall range out of He-3 Markdown', () => {
        const offenders = markdownFiles()
            .filter((file) => file.startsWith('he3/'))
            .filter((file) => /10⁹\s*(?:to|-)\s*10¹¹(?!\p{N})/iu.test(readFile(file)));
        assert.deepEqual(offenders, []);
    });

    it('places every power bar endpoint and tick on the stated logarithmic SVG scale', () => {
        const svg = readFile('he3/diagrams/energy-flow.svg');
        const scale = (powerWatts: number): number => 300 + Math.log10(powerWatts / 0.001) * 250 / 3;
        const ticks = [...svg.matchAll(/<text class="tick" x="([\d.]+)"[^>]*>(\d[^<]*)<\/text>/g)];
        const tickPower = new Map([['1 mW', 0.001], ['1 W', 1], ['1 kW', 1000], ['1 MW', 1e6], ['10 MW', 1e7]]);
        assert.deepEqual(ticks.map((match) => match[2]).sort(), [...tickPower.keys()].sort());
        for (const match of ticks) close(Number(match[1]), scale(tickPower.get(match[2])!), 1);
        const bars = [...svg.matchAll(/<rect x="([\d.]+)" y="(256|316|376|436)" width="([\d.]+)" height="([\d.]+)"[^>]*\/>/g)]
            .map(([, x, y, width, height]) => ({
                start: Number(x), end: Number(x) + Number(width),
                top: Number(y), bottom: Number(y) + Number(height),
            }));
        const values = [...svg.matchAll(/<text class="dvalue" x="[\d.]+" y="([\d.]+)">([\d.]+) (kW|W|mW)<\/text>/g)];
        const multiplier = new Map([['kW', 1000], ['W', 1], ['mW', 0.001]]);
        assert.deepEqual(values.map((match) => match[1]).sort(), ['277', '337', '397', '457']);
        assert.equal(bars.length, values.length);
        for (const [, baseline, value, unit] of values) {
            const y = Number(baseline);
            const row = bars.filter((bar) => bar.top <= y && y < bar.bottom);
            assert.equal(row.length, 1, `expected one bar for ${value} ${unit} at y=${baseline}`);
            close(row[0].start, 300, 0);
            close(row[0].end, scale(Number(value) * multiplier.get(unit)!), 0);
        }
    });
});
