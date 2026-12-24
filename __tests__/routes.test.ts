import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { readFile } from './helpers.ts';
import { parseNumber } from './maths.ts';

const ECONOMICS = 'he3/design/10-economics.md';
const ROUTES = 'he3/design/11-alternative-routes.md';
const LIMITS = 'he3/design/12-intensity-limits.md';
const CLEAN = 'he3/design/13-neutron-free-routes.md';
const MISSION = 'he3/design/14-surviving-mission.md';
const KILOGRAM = 'he3/design/15-kilogram-scale-closure.md';
const HAFNIUM = 'he3/design/16-hafnium-isomer-propulsion.md';
const TIMELINE = 'landscape/timeline.md';

const AVOGADRO = 6.022e23;
const HELIUM3_MOLAR_MASS = 3.016;

function rows(document: string, start: string): string[][] {
    return document.split('\n')
        .filter((line) => line.startsWith(start))
        .map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim()));
}

function row(document: string, start: string): string[] {
    const found = rows(document, start);
    assert.equal(found.length, 1, `expected one row starting ${start}`);
    return found[0];
}

function value(text: string | undefined, label: string): number {
    const parsed = parseNumber(text ?? '');
    assert.ok(parsed, `no number for ${label}`);
    return parsed.value;
}

function absent(file: string, patterns: RegExp[]): void {
    const document = readFile(file);
    for (const pattern of patterns) assert.doesNotMatch(document, pattern, file);
}

describe('lithium-6 scenario status', () => {
    it('makes no unassessed operating or licensing claim', () => {
        absent(ROUTES, [/affordable but not free/, /add no new outage/, /for its whole time on site/, /essentially unaffected/, /Outage cadence: unaffected/]);
        absent(ECONOMICS, [/is the licensing driver/, /section 11 already says it is not/, /established physics, engineering problem/, /belongs to a different technology/]);
    });

    it('leaves the companion fuel-cycle arrangements open', () => {
        absent(ROUTES, [/model the fuel cycle already uses/, /intrinsic resistance/, /no special-access supply chains/, /annual removal to a central facility/, /already a replaceable item/]);
        const routes = readFile(ROUTES);
        assert.match(routes, /annual removal and central processing, which the \[fuel cycle chapter\]\([^)]*\) leaves open/);
        assert.match(routes, /leaves the proliferation assessment[^.]*annual-removal arrangements open/);
        const references = readFile('he3/references.md');
        assert.doesNotMatch(references, /tritium entries in/);
        assert.match(references, /06-materials\.md[^\n]*tritium source term[^\n]*to be quantified/);
    });

    it('states the annual lithium-6 burnout that its own sizing gives', () => {
        const routes = readFile(ROUTES);
        const held = value(/atoms = ([\d.]+) mol/.exec(routes)?.[1], 'lithium-6 held');
        const consumed = value(/([\d.]+) mol consumed in a year/.exec(routes)?.[1], 'lithium-6 consumed');
        const stated = value(/mol held, about (\d+)%/.exec(routes)?.[1], 'burnout fraction');
        assert.ok(Math.abs(consumed / held * 100 - stated) < 1);
    });
});

describe('neutron and activation qualifications', () => {
    it('keeps rates reaction-specific and claims no inventory trend or owned hardware', () => {
        absent(CLEAN, [/best neutron-free rate/, /grows monotonically/, /already owns/, /verdict moves either way/]);
    });
});

describe('fuel performance and composition status', () => {
    it('leaves the Gen 2 temperature and spent fuel composition open', () => {
        absent('vhtr/design/02-fuel.md', [/Peak fuel temperature in Gen 2 is lower/, /provides optimised heat transfer/]);
        absent('vhtr/design/10-fuel-cycle.md', [/Manageable Waste Form/, /The following draft composition estimates/, /Waste classification and any separation during refuelling/]);
        assert.match(readFile('vhtr/design/02-fuel.md'), /hypothesis behind Gen 2/);
    });
});

describe('lithium and neutron scope', () => {
    it('ties the lithium assumptions to an illustrative, unbuilt case', () => {
        absent(ROUTES, [/survives VHTR core temperatures/, /exactly the combination wanted/, /every hundred degrees/, /for their whole life/]);
        absent('he3/design/02-nuclear-physics.md', [/already paid for/]);
    });

    it('keeps the primary channel apart from competing channels and names both power cases', () => {
        absent(CLEAN, [/rather than a hazard/, /makes no gammas/, /2 MeV proton reaction threshold/]);
        absent('he3/design/01-overview.md', [/removes all five at once/]);
        assert.match(readFile(CLEAN), /of the 5 kW case[\s\S]{0,80}2\.47 × 10⁻⁴ g\/yr of the 50 kW case/);
    });
});

describe('extraction, sensing and power scope', () => {
    it('validates nothing by agreement and keeps the routes open', () => {
        absent(KILOGRAM, [/check that the method is sound/, /only surviving route/]);
        absent('he3/design/01-overview.md', [/no natural terrestrial source worth mining/, /correct and sufficient sensor/]);
    });

    it('does not call an assumed efficiency chain thermodynamic', () => {
        absent(ECONOMICS, [/thermodynamic statement/, /gap is thermodynamic/]);
        absent('he3/README.md', [/thermodynamic under the stated assumptions/]);
    });
});

describe('release instructions', () => {
    it('sends a push to the operator-only publication hold', () => {
        assert.match(readFile('AGENTS.md'), /Before any push,[\s\S]{0,160}operator-only publication hold/);
    });
});

describe('route exclusivity', () => {
    it('limits direct-route and candidate statements to the cases compared', () => {
        absent(CLEAN, [/only route in this repository/, /The best of them/, /The better answer/]);
        absent(KILOGRAM, [/best route in this repository/, /repository's best route/, /strongest helium-3 option/, /most attractive on paper anywhere/]);
        absent('he3/design/00-summary.md', [/compares the best of them/]);
    });
});

describe('kilogram mission', () => {
    it('computes both mission endpoints against one annual output', () => {
        const kilogram = readFile(KILOGRAM);
        const annual = value(/\*\*(6\.78 × 10⁻⁸) g\/yr/.exec(readFile(ECONOMICS))?.[1], 'annual output');
        const band = /mission band is (\d+) to (\d+) kg\/yr/.exec(kilogram);
        assert.ok(band);
        const ends = [...kilogram.matchAll(/([\d,]+) g\/yr \/ 6\.78 × 10⁻⁸ g\/yr = ([\d.]+ × 10[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g)];
        assert.equal(ends.length, 2, 'both endpoints are written out');
        ends.forEach((end, index) => {
            const grams = Number(band[index + 1]) * 1000;
            assert.equal(value(end[1], 'endpoint'), grams);
            const shortfall = value(end[2], 'shortfall');
            assert.ok(Math.abs(grams / annual / shortfall - 1) < 0.02, `${grams} g gives ${grams / annual}`);
            assert.ok(row(kilogram, '| B, ⁴He(γ,n)')[1].includes(end[2]), `verdict table omits ${end[2]}`);
        });
        absent(KILOGRAM, [/band is larger than the originating target/, /short by more than 10¹¹/, /no path to kilogram-scale/, /is the one route that produces helium-3/]);
    });

    it('sorts the route table of section 11 by the four origins of section 15', () => {
        const origins = new Set(rows(readFile(KILOGRAM), '| ').map((cells) => cells[0]).filter((cell) => /^[A-D]$/.test(cell)));
        assert.deepEqual([...origins], ['A', 'B', 'C', 'D']);
        const routes = readFile(ROUTES).split('## 1. The routes')[1].split('\n## ')[0];
        const table = rows(routes, '| ').filter((cells) => !/^(Route|-)/.test(cells[0]));
        assert.ok(table.length > 0);
        for (const cells of table) {
            for (const origin of cells[1].split(', ')) assert.ok(origins.has(origin), `${cells[0]} has no origin`);
        }
        const fusion = table.find((cells) => cells[0].startsWith('D-D fusion'));
        assert.equal(fusion?.[1], 'A, C', 'the D-D yield counts both branches');
        assert.doesNotMatch(routes, /no fourth category/);
    });
});

describe('source, history and demand qualifications', () => {
    it('splits the gamma source by channel group and leaves the driver unverified', () => {
        assert.match(readFile(MISSION), /channel group[^.]*not by beamsplitter/);
        absent(MISSION, [/splits the coherently combined laser beam/]);
        absent(HAFNIUM, [/The array can make photons/, /gamma source it drives/]);
    });

    it('dates the intensity benchmark and asserts no demand or novelty', () => {
        absent(LIMITS, [/world intensity record/, /record-setting/, /record-holding/, /CoReLS PW, 2021 record/]);
        absent(MISSION, [/have real demand/, /is a user facility anywhere/]);
        absent(HAFNIUM, [/Orion did not work because/]);
    });

    it('compares charge to mass and counts the shortfall in orders of magnitude', () => {
        const limits = readFile(LIMITS);
        const massRatio = value(/about (7,300) times its mass/.exec(limits)?.[1], 'mass ratio');
        const chargeToMass = value(/ratio is about (3,650) times smaller/.exec(limits)?.[1], 'charge to mass ratio');
        assert.equal(massRatio / 2, chargeToMass);
        const needed = 50 / HELIUM3_MOLAR_MASS * AVOGADRO / 86_400;
        assert.equal(Math.floor(Math.log10(needed / 1e7)), 13);
        assert.match(limits, /thirteen orders of magnitude below/);
    });
});

describe('forecast triggers', () => {
    it('states the product each scenario tests', () => {
        const product = row(readFile(TIMELINE), '| Competitive |')[1];
        assert.match(product, /carbon-free[^;|]*firm low-carbon/);
        assert.match(product, /no carbon condition[^;|]*unabated gas/);
    });

    it('moves the benchmark only without a cheaper matching offer', () => {
        const [trigger, , otherwise] = row(readFile(TIMELINE), '| A disclosed price above');
        assert.match(trigger, /no cheaper offer/);
        assert.match(otherwise, /cheaper[^;|]*does not move/);
    });

    it('treats loan eligibility as one unresolved part of the commercial test', () => {
        const [, effect] = row(readFile(TIMELINE), '| Whether the federal loans behind the restarts');
        assert.match(effect, /one unresolved part of the commercial test/);
        assert.match(effect, /financing share[^|]*delivered price/);
        assert.doesNotMatch(effect, /decides whether restarts are commercial/);
    });

    it('states the Darlington success conditions and the moved rows the same way in prose and table', () => {
        const timeline = readFile(TIMELINE);
        const [trigger, confirms, otherwise] = row(timeline, '| Darlington reassessment');
        const paragraph = timeline.split('\n').find((line) => line.startsWith('**Light-water small modular reactors.**'));
        assert.ok(paragraph);
        for (const text of [trigger, paragraph]) {
            assert.match(text, /unit 1 is no more than a year past October 2030 and CAD 2bn over CAD 7\.7bn/);
            assert.match(text, /units 2 to 4 are at least 20% cheaper than unit 1/);
        }
        assert.match(confirms, /confirms the small modular rows/);
        for (const text of [otherwise, paragraph]) assert.match(text, /[Ff]ailing either part moves small modular close to 2038/);
        assert.doesNotMatch(paragraph, /slipping by more than|less than 20% cheaper/);
    });

    it('replaces the tritium equilibrium only with a disclosure on the same basis', () => {
        const [, confirms] = row(readFile(TIMELINE), '| Helion runs D-³He');
        assert.match(confirms, /only if power, duty, operating history and fuel balance match/);
        assert.doesNotMatch(confirms, /with the reported fuel balance/);
    });

    it('moves both 2032 salt first-output rows by three years on a miss', () => {
        const timeline = readFile(TIMELINE);
        for (const label of ['| Thorium molten salt reactor delivering electricity', '| Fuel-in-salt molten salt, not breeding']) {
            assert.equal(row(timeline, label)[3], '2032', label);
        }
        const [, holds, otherwise] = row(timeline, '| A primary Chinese source confirms');
        assert.match(holds, /2032 salt rows hold/);
        assert.match(otherwise, /^revert both thorium salt reactor electricity and fuel-in-salt first output to 2035$/);
    });
});
