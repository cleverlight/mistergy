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

/** How adding a recoil term affects a separation energy at its printed precision; a bound covers every value from zero up to it. */
function recoilRounding(separation: string, term: number, bounded: boolean): 'changed' | 'unchanged' | 'unresolved' {
    const places = separation.split('.')[1].length;
    if ((Number(separation) + term).toFixed(places) === separation) return 'unchanged';
    return bounded ? 'unresolved' : 'changed';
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

const flat = (path: string): string => readFile(path).replace(/\s+/g, ' ');

/** The recommended sensing graph, with the reference and all routed edges placed as favourably as possible. */
function sensingGraph(): Map<string, string[]> {
    const steps = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, -1], [-1, 1]];
    const links = new Map<string, string[]>();
    const sizes = [...Array(14).fill(19), ...Array(13).fill(18)] as number[];
    sizes.forEach((size, cluster) => {
        const sites: [number, number][] = [];
        for (let q = -2; q <= 2; q++) {
            for (let r = -2; r <= 2; r++) {
                if (Math.abs(q + r) <= 2 && !(size === 18 && q === 2 && r === 0)) sites.push([q, r]);
            }
        }
        const names = new Set(sites.map(([q, r]) => `${cluster},${q},${r}`));
        for (const [q, r] of sites) {
            const next = steps.map(([a, b]) => `${cluster},${q + a},${r + b}`);
            links.set(`${cluster},${q},${r}`, next.filter((name) => names.has(name)));
        }
    });
    for (let cluster = 1; cluster < sizes.length; cluster++) {
        links.get('0,0,0')!.push(`${cluster},0,0`);
        links.get(`${cluster},0,0`)!.push('0,0,0');
    }
    return links;
}

/** Whether two sites stay joined once their direct edge is removed, which is so exactly when that edge lies on a loop. */
function onLoop(links: Map<string, string[]>, from: string, to: string): boolean {
    const seen = new Set([from]);
    const queue = [from];
    for (const site of queue) {
        for (const next of links.get(site)!) {
            if ((site === from && next === to) || seen.has(next)) continue;
            seen.add(next);
            queue.push(next);
        }
    }
    return seen.has(to);
}

/** Hop counts from the reference in the recommended sensing graph. */
function sensingHops(): number[] {
    const links = sensingGraph();
    const depth = new Map([['0,0,0', 0]]);
    const queue = ['0,0,0'];
    for (const site of queue) {
        for (const next of links.get(site)!) {
            if (!depth.has(next)) {
                depth.set(next, depth.get(site)! + 1);
                queue.push(next);
            }
        }
    }
    const counts: number[] = [];
    for (const hops of depth.values()) counts[hops] = (counts[hops] ?? 0) + 1;
    return counts;
}

describe('He-3 optics and measurement claims', () => {
    it('limits closure diagnostics to the sensing edges that lie on loops', () => {
        const links = sensingGraph();
        let looped = 0;
        let bridges = 0;
        for (const [from, neighbours] of links) {
            for (const to of neighbours) {
                if (from > to) continue;
                const same = from.split(',')[0] === to.split(',')[0];
                assert.equal(onLoop(links, from, to), same, `${from} to ${to}`);
                if (same) looped++;
                else bridges++;
            }
        }
        const control = flat('he3/design/07-ai-control.md');
        assert.ok(control.includes(`Every one of the ${looped.toLocaleString('en-GB')} intra-cluster edges lies on at least one loop`));
        assert.ok(control.includes(`None of the ${bridges} routed edges does`));
        assert.match(control, new RegExp(`The ${bridges} routed top-tier edges\\.\\*\\* They lie on no loop`));
        assert.match(control, /added 2π leaves the residual unchanged/);
        assert.doesNotMatch(control, /a bad edge, a 2π wrap|fringe-order disambiguator|informed by the closure residuals|detects its own faults|self-diagnosing/);
        assert.match(control, /Temporal overlap and spectral readout are different limits/);
        assert.doesNotMatch(control, /where the envelopes do not overlap there are still no fringes/);
        assert.match(flat('he3/diagrams/two-arm-synchronisation.svg'), /only on edges that lie on a loop/);
    });

    it('keeps detector limits and window fractions conditional and names the comparators', () => {
        const target = readFile('he3/design/06-target-and-capture.md');
        const counters = target.split('### 8.2')[1].split('Under those assumptions')[0];
        assert.match(counters, /Assumed detected counts\/s/);
        const rows = counters.split('\n').filter((line) => /^\| .*\/s \|/.test(line)).map(cells);
        assert.equal(rows.length, 4);
        for (const row of rows) {
            assert.match(row[2], /likely/, row[0]);
            assert.doesNotMatch(row[2], /saturated|already above|still above/, row[0]);
        }
        assert.doesNotMatch(target, /contamination of the signal|11% of the signal|signal contamination|theoretical maximum output/);
        assert.match(target, /ratio of reaction rates[^.]*not a measured share of detected counts/);
        const tube = 0.178;
        assert.match(target, new RegExp(`${(tube / 0.048).toFixed(1)} years of output at the 1 kW theoretical ceiling`));
        assert.match(target, new RegExp(`5 kW ceiling of 0\\.240 g/yr[^.]*${(tube / 0.24).toFixed(2)} years`));
    });

    it('states the fixed-power bound apart from the power the verdict would need', () => {
        const feasibility = flat('he3/design/03-feasibility.md');
        const table = readFile('he3/design/03-feasibility.md').split('| Lever |')[1].split('\n\n')[0];
        const power = cells(table.split('\n').find((line) => line.startsWith('| Laser average power'))!);
        assert.match(power[1], /7\.6 × 10⁴ over 5 kW/);
        assert.match(power[3], /381 MW or 1\.35 PW/);
        close(5e3 * 7.6e4 / 1e8, 3.8, 1);
        close(5e3 * 2.7e11 / 1e15, 1.35, 2);
        assert.match(feasibility, /three bounded levers from reaching the target/);
        assert.doesNotMatch(feasibility, /combination of the four|10⁶ \| not bounded/);
        assert.doesNotMatch(flat('he3/design/00-summary.md'), /margin that is thermodynamic/);
    });

    it('names the operating point and energy convention behind each gamma-source claim', () => {
        const source = flat('he3/design/05-gamma-source.md');
        assert.match(source, /enough to reach the recoil-corrected photon threshold/);
        assert.doesNotMatch(source, /configuration is already sufficient|comes close to the requirement/);
        assert.match(source, /separation energy 19\.814 MeV and photon threshold about 19\.867 MeV/);
        const mission = flat('he3/design/14-surviving-mission.md');
        assert.match(mission, /among the options compared/);
        assert.doesNotMatch(mission, /only mechanism|nothing else will do/);
    });

    it('matches the laser catalogue text to its table and keeps the cost rankings conditional', () => {
        const limits = readFile('he3/design/12-intensity-limits.md');
        const survey = limits.split('### 3.1')[1].split('### 3.2')[0];
        const rows = survey.split('\n').filter((line) => /^\| (Amplitude|Light|TRUMPF|\*\*TRUMPF)/.test(line)).map(cells);
        const fibre = rows.filter((row) => /Satsuma|Tangor/.test(row[0])).map((row) => {
            const [value, unit] = row[1].split(' ');
            return Number(value) * (unit === 'mJ' ? 1000 : 1);
        });
        assert.equal(fibre.length, 3);
        assert.match(survey, new RegExp(`reach at most ${Math.max(...fibre) / 1000} mJ`));
        assert.doesNotMatch(survey, /top out below|industrial ultrafast market|actually sells/);
        const array = flat('he3/design/04-laser-array.md');
        assert.match(array, /Capital cost \(unpriced\)/);
        assert.doesNotMatch(array, /dominated by channel count|dominated by amplifier heads|correct engineering decision|most expensive and most damage|dominant cost line/);
        assert.doesNotMatch(flat('he3/design/09-roadmap.md'), /is dominated by channel count|becomes the dominant line/);
        assert.doesNotMatch(flat('he3/design/00-summary.md'), /Channel count dominates capital cost/);
        assert.doesNotMatch(flat('he3/design/05-gamma-source.md'), /\| dominated by the laser system \|/);
        assert.doesNotMatch(flat('he3/design/07-ai-control.md'), /proof of concept is correct at 10 channels/);
    });

    it('keeps the two-edge sensing budget distinct from the depth of the built graph', () => {
        const hops = sensingHops();
        assert.equal(hops.length, 4);
        const control = readFile('he3/design/07-ai-control.md');
        hops.forEach((count, distance) => assert.ok(control.includes(`| ${distance} | ${count} |`), `${distance} hops: ${count}`));
        close(0.314 / Math.sqrt(hops.length - 1), 0.181, 3);
        const summary = readFile('he3/design/00-summary.md');
        assert.match(tableRow(summary, 'Per-edge sensing requirement')[0], /two-edge idealisation/);
        assert.match(summary, new RegExp(`\\b${hops[3]}\\b[^.]*three hops`));
        assert.doesNotMatch(summary, /graph depth 2/);
        assert.match(control, /\| Two-edge idealisation[^|]*\| 2 \| 0\.222 rad \|/);
        assert.match(readFile('he3/diagrams/two-arm-synchronisation.svg'), /two-edge idealisation \(0\.222 rad per edge\)/);
    });

    it('separates the helium-4 separation energy from the photon threshold in the target section', () => {
        const target = readFile('he3/design/06-target-and-capture.md');
        close(20.578 + 20.578 ** 2 / (2 * 3727.4), 20.635, 3);
        assert.match(target, /\| Material \| \(γ,n\) separation energy \|/);
        assert.match(tableRow(target, 'He-4 (the target)')[1], /20\.578 MeV.*photon threshold about 20\.635 MeV/);
        assert.match(target, /20\.635 MeV, not the 20\.578 MeV separation energy/);
    });

    it('names every window threshold that its recoil correction changes or cannot settle at the printed precision', () => {
        const target = readFile('he3/design/06-target-and-capture.md').split('## 5. Windows')[1];
        const text = target.split('adds the recoil energy')[1].split('At the precision')[0];
        const outcomes: Record<'changed' | 'unchanged' | 'unresolved', string[]> = { changed: [], unchanged: [], unresolved: [] };
        for (const [name, label] of [['helium-4', 'He-4'], ['carbon', 'Carbon'], ['aluminium', 'Aluminium'], ['iron', 'Iron'], ['beryllium', 'Beryllium']]) {
            const term = new RegExp(`(below )?([\\d.]+) MeV for ${name}`).exec(text);
            const separation = /(\d+\.\d+) MeV/.exec(tableRow(target, label)[1]);
            assert.ok(term && separation && Number(term[2]) > 0, name);
            outcomes[recoilRounding(separation[1], Number(term[2]), Boolean(term[1]))].push(name);
        }
        assert.deepEqual(outcomes, { changed: ['helium-4', 'carbon'], unchanged: ['aluminium', 'iron'], unresolved: ['beryllium'] });
        assert.match(target, /helium and carbon thresholds differ from their separation energies, at 20\.635 MeV and 18\.74 MeV/);
        assert.match(target, /aluminium and iron figures unchanged/);
        assert.match(target, /bound of 0\.001 MeV cannot settle the third decimal of 1\.665 MeV[^.]*unresolved/);
        assert.doesNotMatch(target, /only the helium row|beryllium figures are unchanged/);
    });

    it('treats a recoil bound that crosses a rounding boundary as unresolved', () => {
        assert.equal(recoilRounding('1.665', 0.001, true), 'unresolved');
        assert.equal(recoilRounding('1.665', 0.0008, false), 'changed');
        assert.equal(recoilRounding('1.665', 0.0004, true), 'unchanged');
    });

    it('keeps the sensing limits beside the overview and array descriptions', () => {
        for (const path of ['he3/design/01-overview.md', 'he3/design/04-laser-array.md']) {
            const text = flat(path);
            assert.match(text, /at least three edges deep/, path);
            assert.match(text, /two-edge idealisation/, path);
            assert.match(text, /no phase estimator has been chosen/i, path);
            assert.match(text, /tested on a bench|bench tested/, path);
            assert.doesNotMatch(text, /names the sensing graph's depth/, path);
        }
        assert.match(flat('he3/design/01-overview.md'), /camera observing the combined beam[^.]*proof-of-concept scale only/);
    });

    it('ranks no unverified accelerator cost or footprint', () => {
        for (const path of ['he3/design/00-summary.md', 'he3/design/01-overview.md', 'he3/design/02-nuclear-physics.md',
            'he3/design/05-gamma-source.md', 'he3/design/09-roadmap.md', 'he3/design/10-economics.md', 'he3/diagrams/HOUSE-STYLE.md',
            'he3/diagrams/README.md', 'he3/diagrams/system-architecture.svg']) {
            assert.doesNotMatch(flat(path), /dominates (the )?(cost|system cost)|larger than everything else|most of the (system(?:'s)? )?cost|accelerator and (the )?facility (terms )?dominate|dominated by the same accelerator|(cost|term) that dominates|single largest cost lever/, path);
        }
    });

    it('assigns channels to the arms before combining on the architecture drawings', () => {
        const sheet = readFile('he3/diagrams/system-architecture.svg');
        const panel = (title: string): number => {
            const found = new RegExp(`x="(\\d+)" y="356">${title}<`).exec(sheet);
            assert.ok(found, title);
            return Number(found[1]);
        };
        assert.ok(panel('2  ARMS') < panel('3  COMBINING'));
        assert.match(readFile('he3/design/01-overview.md'), /2\. CHANNEL GROUPS, THEN COHERENT COMBINING/);
        assert.match(readFile('he3/design/04-laser-array.md'), /assigned to the two arms first/);
    });

    it('describes the array as proposed and the introductory comparisons within their evidence', () => {
        const array = flat('he3/design/04-laser-array.md');
        assert.match(array, /The array is the proposed driver[^#]*No such array has been built or demonstrated here/);
        assert.doesNotMatch(array, /part of this programme that is real/);
        const feasibility = flat('he3/design/03-feasibility.md');
        assert.match(feasibility, /does not show that the liquid cell is the preferred buildable target/);
        assert.doesNotMatch(feasibility, /only target configuration worth/);
        const overview = flat('he3/design/01-overview.md');
        assert.match(overview, /energy alone does not establish less material damage or activation/);
        assert.doesNotMatch(overview, /far less damage/);
    });

    it('states the basis of the phase and flux multipliers', () => {
        const control = readFile('he3/design/07-ai-control.md');
        const ratio = Math.round(0.314 / 0.01406);
        assert.ok(control.includes(`about ${ratio} times finer than the combining budget`));
        assert.doesNotMatch(control, /thirty times better/);
        const source = readFile('he3/design/05-gamma-source.md');
        assert.match(source, /1 nC bunch would give ten times the flux of the 100 pC assumed/);
        assert.match(source, /tenfold that a 1 nC bunch would give over the assumed 100 pC/);
        assert.doesNotMatch(source, /only one of the three flux improvements/);
    });

    it('keeps the VHTR connection, pressure loss and temperature statements open', () => {
        assert.match(flat('vhtr/design/01-overview.md'), /assumed unchanged with an electrical connection alone/);
        assert.doesNotMatch(flat('vhtr/design/01-overview.md'), /reactor unchanged/);
        assert.match(flat('vhtr/design/05-thermal-hydraulics.md'), /Whether a loss of that size is acceptable has not been established/);
        assert.doesNotMatch(flat('vhtr/design/05-thermal-hydraulics.md'), /an acceptable loss/);
        assert.doesNotMatch(flat('vhtr/design/02-fuel.md'), /calculated normal-operation temperatures/);
    });

    it('labels each pumping example with its own pulse period over lifetime', () => {
        const array = readFile('he3/design/04-laser-array.md');
        for (const [label, hertz] of [['Thin-disk example', 1000], ['Fibre reference case and route (a)', 100]] as const) {
            const row = tableRow(array, label);
            close(Number(row[3].replaceAll('*', '')), 1000 / hertz / 0.95, hertz === 100 ? 1 : 2);
        }
        const summary = readFile('he3/design/00-summary.md');
        assert.match(summary, /Ratio for the thin-disk example at 1 kHz \| 1\.05/);
        assert.match(summary, /Ratio for the fibre cases at 100 Hz \| 10\.5/);
        for (const path of ['he3/design/00-summary.md', 'he3/design/01-overview.md']) {
            assert.doesNotMatch(readFile(path), /physical bound rather than/, path);
        }
    });

    it('keeps one seed and two actuator stages through the reference roadmap', () => {
        const roadmap = readFile(ROADMAP_PATH);
        assert.match(roadmap, /one seed[^.]*split ten ways/);
        assert.doesNotMatch(roadmap, /10 sources collimated|ten cheap lasers|loop through the motors/);
        const stage1 = roadmap.split('## 3. Stage 1')[1].split('## 4. Stage 2')[0];
        assert.match(stage1, /piezo stack per channel/);
        const variant = `$${(16_700 - 5_000 + 3_000 + 1_200 + 1_000).toLocaleString('en-GB')}`;
        assert.ok(roadmap.includes(variant), variant);
        assert.ok(readFile('he3/design/08-proof-of-concept.md').includes(variant), variant);
    });

    it('names the source budget behind every bench figure, margin and cash amount', () => {
        const proof = readFile('he3/design/08-proof-of-concept.md');
        const roadmap = readFile(ROADMAP_PATH);
        const budget = proof.split('## 5. Hardware budget')[1].split('## 6.')[0];
        const dollars = (value: number): string => `$${value.toLocaleString('en-GB')}`;
        const amounts = budget.split('\n').filter((line) => /^\| (?!Component|\||\*\*TOTAL)/.test(line) && line.includes('$'))
            .map((line) => Number(cells(line)[3].replace(/[$,*]/g, '')));
        const allowance = amounts.reduce((sum, amount) => sum + amount, 0);
        const split = allowance - 5_000 + 3_000 + 1_200 + 1_000;
        assert.match(tableRow(budget, '**TOTAL')[2], /ten-source allowance/);
        assert.equal(tableRow(budget, '**TOTAL')[3], `**${dollars(allowance)}**`);
        const source = roadmap.split('\n').find((line) => line.startsWith('Total **'));
        assert.ok(source?.includes(`Total **${dollars(allowance)}** on the original ten-source allowance, about ${dollars(split)} with the split-seed design`), source);
        for (const value of [allowance + 3_000, split + 3_000, 20_000 - allowance, 20_000 - split]) {
            assert.ok(source.includes(dollars(value)), dollars(value));
        }
        for (const path of markdownFiles().filter((file) => file.startsWith('he3/') && !file.endsWith('origin-note.md'))) {
            const unlabelled = readFile(path).split('\n').filter((line) => /\$16,700|\$16\.7k/.test(line) && !line.includes('ten-source'));
            assert.deepEqual(unlabelled, [], path);
        }
    });

    it('states the sulfur-iodine comparison as process interfaces without a temperature or maturity ranking', () => {
        const hydrogen = readFile('vhtr/design/09-hydrogen.md');
        assert.match(hydrogen, /S-I needs high-temperature process heat[^.]*intermediate heat exchanger/);
        assert.match(hydrogen, /alternatives have their own interfaces/);
        assert.doesNotMatch(hydrogen, /850 °C|lower technology readiness|maturing rapidly/);
    });

    it('recomputes the manual alignment limit and the controller latency totals', () => {
        const control = readFile('he3/design/07-ai-control.md');
        assert.ok(control.includes(`N_max ≈ ${Math.round(51.5 / 6.9 * 60 / 30)}.`));
        const budget = control.split('### 7.2 Latency budget')[1];
        const stages = budget.split('**Total**')[0].split('\n').filter((line) => / ms \| /.test(line)).map(cells);
        for (const column of [1, 2]) {
            const total = stages.reduce((sum, row) => sum + Number.parseFloat(row[column]), 0);
            assert.ok(budget.includes(`**${total} ms**`), `${total} ms`);
        }
        assert.doesNotMatch(control, /camera- and actuator-limited/);
    });

    it('describes the two arms as channel groups and keeps the split energies consistent', () => {
        const source = readFile('he3/design/05-gamma-source.md');
        const sheet = readFile('he3/diagrams/two-arm-synchronisation.svg');
        assert.doesNotMatch(sheet, />splitter</);
        for (const share of ['~80%', '~20%']) {
            assert.ok(sheet.includes(share), share);
            assert.ok(readFile('he3/design/04-laser-array.md').includes(share), share);
        }
        const gamma = 1.12e3 / 0.511;
        const recoiled = 4 * gamma ** 2 * 1.204e-6 / (1 + 4 * gamma * 1.204 / 511_000);
        close(recoiled, 22.7, 1);
        assert.ok(source.includes(`${recoiled.toFixed(1)} MeV`));
        assert.doesNotMatch(source, /Point A hits the requirement/);
        for (const path of ['he3/README.md', 'he3/design/00-summary.md', 'he3/design/03-feasibility.md']) {
            assert.doesNotMatch(readFile(path), /correct driver/, path);
        }
    });

    it('names the heat-load scenario and leaves the detector choice open', () => {
        assert.match(readFile('he3/design/06-target-and-capture.md'), /1 kW[^.\n]*canonical[^.\n]*10⁻⁴/);
        close(1000 * 1e-4, 0.1, 3);
        assert.doesNotMatch(flat('he3/design/06-target-and-capture.md'), /probably to run|must not be the product|illustrative inverse-Compton/);
        assert.match(flat('he3/design/02-nuclear-physics.md'), /1 kW case of §4 there, at the canonical conditional conversion of 10⁻⁴, deposits about 20 mW/);
        for (const path of ['he3/design/02-nuclear-physics.md', 'he3/design/06-target-and-capture.md']) {
            assert.doesNotMatch(flat(path), /1 kW canonical conditional case/, path);
        }
        assert.doesNotMatch(flat('he3/design/02-nuclear-physics.md'), /illustrative inverse-Compton case/);
        assert.doesNotMatch(readFile('he3/design/01-overview.md'), /overwhelming signal/);
    });

    it('checks the dipole-sum minimum and the distillation ratio', () => {
        const nuclear = readFile('he3/design/02-nuclear-physics.md');
        assert.doesNotMatch(nuclear, /smallest value any nucleus/);
        assert.ok(nuclear.includes(`1 × 1 / 2 = ${(1 * 1) / 2}`));
        const feed = 4.4e-5;
        const ratio = (0.99 / 0.01) / (feed / (1 - feed));
        close(ratio / 1e6, 2.25, 2);
        const stages = (Math.log(ratio) / Math.log(8)).toFixed(1);
        assert.ok(readFile('he3/design/06-target-and-capture.md').includes(`≈ ${stages} theoretical stages`));
    });

    it('keeps the lithium scenario conditional where the summary, roadmap and reading map cite it', () => {
        assert.doesNotMatch(readFile('he3/design/00-summary.md'), /route that (actually )?works|route that would work/);
        assert.doesNotMatch(readFile(ROADMAP_PATH), /actually reaches useful quantities/);
        const references = readFile('he3/references.md');
        assert.doesNotMatch(references, /retrieved through the NNDC/);
        assert.match(references, /model input/);
    });

    it('dates record claims and leaves the kilogram routes unproven rather than ruled out', () => {
        for (const path of ['he3/README.md', 'he3/design/00-summary.md']) {
            assert.doesNotMatch(readFile(path), /why none of them reaches it/, path);
        }
        assert.doesNotMatch(readFile('he3/design/00-summary.md'), /World intensity record/);
        assert.match(readFile('he3/references.md'), /record for coherent combining[^.]*2020/);
    });
});

const SAFETY_PATH = 'vhtr/design/07-safety.md';

/** Ideal-gas pressure in Pa after circuit helium mixes with building air, adiabatic, with helium cv 1.5R and air cv 2.5R. */
function releasePressure(circuit: number, building: number): number {
    const gas_constant = 8.3145;
    const helium = 4e6 * circuit / (gas_constant * ((580 + 950) / 2 + 273.15));
    const air = 101325 * building / (gas_constant * 293.15);
    const energy = 1.5 * 4e6 * circuit + 2.5 * 101325 * building;
    const temperature = energy / (gas_constant * (1.5 * helium + 2.5 * air));
    return (helium + air) * gas_constant * temperature / (circuit + building);
}

describe('VHTR helium release figures', () => {
    const safety = readFile(SAFETY_PATH);
    const summary = readFile(SUMMARY_PATH);

    it('recomputes the unvented pressure table and its summary rows', () => {
        const section = safety.split('### Pressure Without a Vent')[1]?.split('### Vent Area')[0];
        assert.ok(section, 'missing pressure section');
        const gauge: Record<number, number[]> = { 3200: [], 2600: [] };
        for (const circuit of [50, 100, 150]) {
            const row = tableRow(section, `| ${circuit} m³ |`);
            for (const [column, building] of [3200, 2600].entries()) {
                const expected = Math.round((releasePressure(circuit, building) - 101325) / 1000);
                assert.equal(row[column + 1], `~${expected} kPa`, `${circuit} m³ in ${building} m³`);
                gauge[building].push(expected);
            }
        }
        for (const [label, building] of [['| Unvented helium release', 3200], ['| The same, 2,600', 2600]] as const) {
            assert.equal(tableRow(summary, label)[1], `${gauge[building].map((value) => `~${value}`).join(' / ')} kPa gauge`);
        }
    });

    it('recomputes the choked break flow and the vent areas', () => {
        const [gamma, gas_constant, temperature, upstream] = [5 / 3, 2077, 1223.15, 4e6];
        const flux = upstream * Math.sqrt(gamma / (gas_constant * temperature)) * (2 / (gamma + 1)) ** ((gamma + 1) / (2 * (gamma - 1)));
        const [hall, atmosphere] = [151325, 101325];
        const ratio = atmosphere / hall;
        const vent_flux = 0.6 * hall * Math.sqrt(2 * gamma / ((gamma - 1) * gas_constant * temperature)
            * (ratio ** (2 / gamma) - ratio ** ((gamma + 1) / gamma)));
        const rounded = Math.round(flux / 10) * 10;
        assert.equal(tableRow(summary, '| Choked break flow')[1], `~${rounded.toLocaleString('en-GB')} kg/s per m² of break`);
        assert.equal(tableRow(summary, '| Vent area')[1], `~${(flux * 0.01 / vent_flux).toFixed(1)} / ~${Math.round(flux * 0.5 / vent_flux)} m²`);
        assert.ok(safety.includes(`G_vent ≈ ${vent_flux.toFixed(1)} kg/s per m²`), 'vent flux in the safety section');
        assert.ok(safety.includes(`≈ ${(40 * vent_flux / flux).toFixed(2)} m². A break needing more stays open`), 'largest break a 40 m² vent covers');
    });
});
