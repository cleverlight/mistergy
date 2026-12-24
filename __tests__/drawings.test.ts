import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { readFile, svgFiles } from './helpers.ts';

/** Cycle point number by temperature, as numbered in vhtr/design/05-thermal-hydraulics.md. */
const CYCLE_POINTS: Record<string, string> = { 950: '1', 600: '2', 215: '3', 35: '4', 195: '5', 580: '6' };

/** Drawings that number all six cycle points. A cutaway pairs them along the rows of its key, the others within reach of each marker. */
const NUMBERED = [
    { name: 'brayton-cycle', rows: false, reach: 45 },
    { name: 'master-cutaway-section', rows: true, reach: 0 },
    { name: 'master-cutaway-section-portrait', rows: true, reach: 0 },
    { name: 'master-scale-cascade', rows: false, reach: 45 },
    { name: 'master-scale-cascade-portrait', rows: false, reach: 45 },
    { name: 'master-systems-board', rows: false, reach: 90 },
    { name: 'master-systems-board-portrait', rows: false, reach: 90 },
];

const HEIGHT_LABELLED = [
    'master-cutaway-section', 'master-cutaway-section-portrait',
    'master-isometric-explode', 'master-isometric-explode-portrait',
    'master-systems-board', 'master-systems-board-portrait',
];

interface Label { x: number; y: number; width: number; height: number; id: string; text: string; }

/** Text, rect and line elements with their positions after the translate and scale transforms around them. */
function labels(svg: string): Label[] {
    const found: Label[] = [];
    const frames = [{ sx: 1, sy: 1, tx: 0, ty: 0 }];
    const tokens = /<!--[\s\S]*?-->|<(\/?)(g|text|rect|line)\b([^>]*?)(\/?)>|<[^>]+>|([^<]+)/g;
    let open: Label | undefined;
    for (const [, close, tag, attributes, self, characters] of svg.matchAll(tokens)) {
        if (characters !== undefined) {
            if (open) {
                open.text += characters;
            }
            continue;
        }
        if (!tag) {
            continue;
        }
        if (close) {
            if (tag === 'g') {
                frames.pop();
            } else if (tag === 'text' && open) {
                found.push({ ...open, text: open.text.replace(/&#176;|&deg;/g, '°').trim() });
                open = undefined;
            }
            continue;
        }
        const frame = { ...frames[frames.length - 1] };
        const transform = /\stransform="([^"]*)"/.exec(attributes)?.[1] ?? '';
        for (const [, operation, values] of transform.matchAll(/(translate|scale)\(([^)]*)\)/g)) {
            const [first, second] = values.split(/[ ,]+/).map(Number);
            if (operation === 'translate') {
                frame.tx += frame.sx * first;
                frame.ty += frame.sy * (second ?? 0);
            } else {
                frame.sx *= first;
                frame.sy *= second ?? first;
            }
        }
        if (tag === 'g') {
            if (!self) {
                frames.push(frame);
            }
            continue;
        }
        const attribute = (name: string): string => new RegExp(`\\s${name}="([^"]*)"`).exec(attributes)?.[1] ?? '';
        const element = {
            x: frame.tx + frame.sx * Number(attribute(tag === 'line' ? 'x1' : 'x')),
            y: frame.ty + frame.sy * Number(attribute(tag === 'line' ? 'y1' : 'y')),
            width: frame.sx * Number(attribute('width')),
            height: frame.sy * Number(attribute('height')),
            id: attribute('id'),
            text: '',
        };
        if (tag !== 'text') {
            found.push(element);
        } else {
            open = element;
        }
    }
    return found;
}

function drawing(name: string): string {
    const file = svgFiles().find((candidate) => path.basename(candidate) === `${name}.svg`);
    assert.ok(file, `missing drawing ${name}`);
    return readFile(file);
}

/** The provisional turbomachine outline of the drawn case in vhtr/design/00-summary.md, a drawing convention, in metres. */
const TURBOMACHINE = { width: 2.5, height: 6, top: 3.3 };

const REACTOR_WIDTH = 5.5;

/** Active core height of the drawn case in vhtr/design/00-summary.md, in metres. */
const ACTIVE_HEIGHT = 3;

/** Above-grade building size in vhtr/design/11-siting.md and the nominal envelope edge, in metres. */
const BUILDING = { width: 20, height: 8 };
const ENVELOPE = 20;

/** Elevations and sections drawn to scale, each scaled from the reactor vessel width it draws. */
const SCALED = [
    { name: 'envelope-elevation', prefix: '' },
    { name: 'master-cutaway-section', prefix: '' },
    { name: 'master-cutaway-section-portrait', prefix: '' },
    { name: 'master-scale-cascade', prefix: '' },
    { name: 'master-scale-cascade-portrait', prefix: '' },
    { name: 'master-systems-board', prefix: '' },
    { name: 'master-systems-board-portrait', prefix: '' },
    { name: 'master-isometric-explode', prefix: 'inset-' },
    { name: 'master-isometric-explode-portrait', prefix: 'inset-' },
];

/** Drawings holding a view of the turbomachine or its circuit that is not to scale. */
const SCHEMATIC = [
    'brayton-cycle', 'defence-in-depth', 'master-scale-cascade',
    'master-systems-board', 'master-systems-board-portrait',
];

/** Helium temperature colours on light ground, from section 1 of vhtr/diagrams/HOUSE-STYLE.md. */
const ANCHORS: Record<string, number> = {
    '#12417f': 35, '#1d76b8': 195, '#2e8fb4': 215, '#e8a31e': 580,
    '#ef8b1f': 600, '#d9481a': 950, '#a81d0e': 1240, '#5e0b07': 1600,
};

/** The same anchors in the dark-ground column. */
const DARK_ANCHORS: Record<string, number> = {
    '#3d8fd4': 35, '#4fa8dc': 195, '#5cb6d8': 215, '#f2b23a': 580,
    '#ff9a33': 600, '#f2582a': 950, '#d13a22': 1240, '#9c2418': 1600,
};

/** Temperature at offset 0 and offset 1 of each temperature ramp, by gradient id. */
const RAMPS: Record<string, [number, number]> = {
    ramp: [0, 1600], rampVert: [0, 1600], rampFuel: [0, 1600], ramp1000: [0, 1000], gRamp: [0, 1000], tempBar: [0, 1000],
    rampFull: [35, 950], rampCore: [580, 950], rampCoreV: [580, 950], coreGrad: [580, 950], gFuel: [580, 950],
    fuelAx: [580, 950], fuelAxD: [580, 950], rampHot: [950, 1600], rampCool: [35, 215],
    gTurb: [950, 600], hotBand: [600, 215], coldBand: [195, 580], precoolGrad: [215, 35],
};

/** Gradients that use an anchor colour as shading or decoration and so carry no temperature scale. */
const NOT_RAMPS = ['gHotDuct', 'gColdDuct', 'gWarmDuct', 'titleRule'];

/** The anchor colours interpolated at one temperature, held flat beyond the first and last anchor. */
function rampColour(anchors: Record<string, number>, temperature: number): number[] {
    const points = Object.entries(anchors).map(([colour, at]) => ({ at, channels: channels(colour) }));
    const upper = points.findIndex((point) => point.at >= temperature);
    if (upper <= 0) {
        return points[upper === 0 ? 0 : points.length - 1].channels;
    }
    const [from, to] = [points[upper - 1], points[upper]];
    const share = (temperature - from.at) / (to.at - from.at);
    return from.channels.map((channel, index) => channel + share * (to.channels[index] - channel));
}

function channels(colour: string): number[] {
    return [1, 3, 5].map((start) => parseInt(colour.slice(start, start + 2), 16));
}

function near(actual: number, expected: number, message: string): void {
    assert.ok(Math.abs(actual - expected) <= 0.1, `${message}: ${actual.toFixed(2)} m, expected ${expected} m`);
}

/** The markup of one layer group, which holds no nested groups. */
function layer(svg: string, id: string): string {
    const found = new RegExp(`<g id="${id}"[^>]*>([\\s\\S]*?)</g>`).exec(svg);
    assert.ok(found, `no group ${id}`);
    return found[1];
}

/**
 * The outermost cylinder wall in a layer: the largest radius of any arc in its paths, and the longest
 * straight edge joined to an arc of that radius. Inner surfaces have smaller radii, so they cannot stand in for the rim.
 */
function outerRim(markup: string): { rx: number; height: number } {
    const walls = [...markup.matchAll(/A ([\d.]+) [\d.]+ 0 [01] [01] (-?[\d.]+) (-?[\d.]+) L \2 (-?[\d.]+)/g)]
        .map(([, rx, , from, to]) => ({ rx: Number(rx), height: Math.abs(Number(to) - Number(from)) }));
    const rx = Math.max(...[...markup.matchAll(/ A ([\d.]+) /g)].map((arc) => Number(arc[1])));
    const height = Math.max(...walls.filter((wall) => wall.rx === rx).map((wall) => wall.height));
    assert.ok(Number.isFinite(height), `no straight wall of radius ${rx}`);
    return { rx, height };
}

/** The scale of an elevation, from the reactor vessel width it draws. */
function pixelsPerMetre(svg: string, find: (id: string) => Label): number {
    const dimension = /id="reactor-od-dimension" d="M([\d.]+),[\d.]+ H([\d.]+)"/.exec(svg);
    return (dimension ? Number(dimension[2]) - Number(dimension[1]) : find('reactor-vessel').width) / REACTOR_WIDTH;
}

function designDocuments(): { file: string; text: string }[] {
    const directory = path.join(path.dirname(svgFiles().find((file) => file.endsWith('brayton-cycle.svg'))!), '..', 'design');
    return readdirSync(directory).filter((file) => file.endsWith('.md'))
        .map((file) => ({ file, text: readFile(path.join(directory, file)) }));
}

describe('VHTR drawings show one reactor', () => {
    it('draws one turbomachine vessel outline and grade datum on every scaled view', () => {
        for (const { name, prefix } of SCALED) {
            const svg = drawing(name);
            const all = labels(svg);
            const find = (id: string): Label => {
                const element = all.find((candidate) => candidate.id === `${prefix}${id}`);
                assert.ok(element, `${name}: no ${prefix}${id}`);
                return element;
            };
            const pixels = pixelsPerMetre(svg, find);
            const vessel = find('turbomachine-vessel');
            near(vessel.width / pixels, TURBOMACHINE.width, `${name}: turbomachine width`);
            near(vessel.height / pixels, TURBOMACHINE.height, `${name}: turbomachine height`);
            near((find('grade-line').y - vessel.y) / pixels, TURBOMACHINE.top, `${name}: turbomachine top above grade`);
        }
    });

    it('draws both exploded views to the outer rim of each vessel, at one scale with the active core', () => {
        for (const name of ['master-isometric-explode', 'master-isometric-explode-portrait']) {
            const svg = drawing(name);
            const reactor = outerRim(layer(svg, 'L3-vessel'));
            const vessel = outerRim(layer(svg, 'L4-pcu'));
            // an isometric ellipse is the true radius times the square root of 3/2, and vertical lengths share that unit
            const units = reactor.rx / Math.sqrt(1.5) / (REACTOR_WIDTH / 2);
            const bracket = /<line id="active-height" x1="\S+" y1="(\S+)" x2="\S+" y2="(\S+)"/.exec(svg);
            assert.ok(bracket, `${name}: no active height bracket`);
            near((Number(bracket[2]) - Number(bracket[1])) / units, ACTIVE_HEIGHT, `${name}: active core height at the reactor scale`);
            near((2 * vessel.rx) / Math.sqrt(1.5) / units, TURBOMACHINE.width, `${name}: turbomachine width`);
            near(vessel.height / units, TURBOMACHINE.height, `${name}: turbomachine height`);

            const detail = outerRim(layer(svg, 'detail-turbo'));
            const stated = /DETAIL A · TURBOMACHINE ×([\d.]+)</.exec(svg);
            assert.ok(stated, `${name}: no stated detail magnification`);
            for (const [axis, ratio] of [['width', detail.rx / vessel.rx], ['height', detail.height / vessel.height]] as const) {
                assert.ok(Math.abs(ratio - Number(stated[1])) <= 0.05, `${name}: detail ${axis} is ×${ratio.toFixed(2)}, labelled ×${stated[1]}`);
            }
        }
    });

    it('draws the building to its siting width and height on every scaled view', () => {
        for (const { name, prefix } of SCALED) {
            const svg = drawing(name);
            const all = labels(svg);
            const find = (id: string): Label => {
                const element = all.find((candidate) => candidate.id === `${prefix}${id}`);
                assert.ok(element, `${name}: no ${prefix}${id}`);
                return element;
            };
            const pixels = pixelsPerMetre(svg, find);
            const building = find('building');
            const grade = find('grade-line').y;
            const roof = all.find((element) => element.id === `${prefix}building-roof`);
            near(building.width / pixels, BUILDING.width, `${name}: building width`);
            near((grade - (roof ?? building).y) / pixels, BUILDING.height, `${name}: roof above grade`);
            near((building.y + building.height - grade) / pixels, 0, `${name}: building base at grade`);
            if (roof) {
                near(roof.width / pixels, BUILDING.width, `${name}: roof width`);
            }
            const span = /id="span-dimension" d="M[\d.]+,([\d.]+) V([\d.]+)"/.exec(svg);
            if (span) {
                near((Number(span[2]) - Number(span[1])) / pixels, ENVELOPE, `${name}: span dimension`);
            }
        }
    });

    it('states no 15 m by 12 m building in a drawing or a design document', () => {
        const superseded = /15 ?m? ?(?:×|x|&#215;) ?~?12\b|15 ?m wide/i;
        for (const { file, text } of designDocuments()) {
            assert.doesNotMatch(text, superseded, file);
        }
        for (const file of svgFiles().filter((candidate) => candidate.includes('vhtr'))) {
            assert.doesNotMatch(readFile(file), superseded, path.basename(file));
        }
    });

    it('sets the cooling-air inlet in a building wall', () => {
        for (const name of [...SCALED.filter(({ prefix }) => !prefix).map((view) => view.name), 'defence-in-depth']) {
            const all = labels(drawing(name));
            const inlet = all.find((element) => element.id === 'air-inlet');
            const building = all.find((element) => element.id === 'building');
            assert.ok(inlet && building, `${name}: no air inlet or building`);
            const centre = inlet.x + inlet.width / 2;
            const off_wall = Math.min(Math.abs(centre - building.x), Math.abs(centre - building.x - building.width));
            assert.ok(off_wall <= inlet.width, `${name}: air inlet ${off_wall} px from the nearest wall`);
        }
    });

    it('sets the exploded-view louvres at the foot of the building walls, not round the cavity opening', () => {
        for (const name of ['master-isometric-explode', 'master-isometric-explode-portrait']) {
            const svg = drawing(name);
            const shell = layer(svg, 'L1-building');
            const floor = /d="M 0 -([\d.]+) L ([\d.]+) 0 /.exec(shell);
            assert.ok(floor, `${name}: no floor outline`);
            const [ry, rx] = [Number(floor[1]), Number(floor[2])];
            const louvres = [...shell.matchAll(/id="(?:air-inlet|precooler-louvre)-\d" d="M (-?[\d.]+) (-?[\d.]+) L (-?[\d.]+) (-?[\d.]+)/g)];
            assert.ok(louvres.filter(([found]) => found.includes('air-inlet')).length >= 4, `${name}: air inlets in the walls`);
            assert.ok(louvres.some(([found]) => found.includes('precooler-louvre')), `${name}: precooler louvres in the walls`);
            for (const [, x1, y1, x2, y2] of louvres) {
                for (const [x, y] of [[Number(x1), Number(y1)], [Number(x2), Number(y2)]]) {
                    // each sill stands 3 units above the wall's base line
                    const off_base = Math.abs(Math.abs(y + 3) - ry * (1 - Math.abs(x) / rx));
                    assert.ok(off_base < 1, `${name}: louvre sill ${off_base} units off a wall base`);
                }
            }
            assert.doesNotMatch(layer(svg, 'L5-cavity'), /y1="(-?[\d.]+)" x2="-?[\d.]+" y2="\1" stroke="#(?:6EE1C3|3FD8B0)"/i, `${name}: louvres on the slab`);
        }
    });

    it('says which outline is the envelope where it appears with the building', () => {
        for (const name of ['master-isometric-explode', 'master-isometric-explode-portrait']) {
            const svg = drawing(name);
            const all = labels(svg);
            const envelope = all.find((element) => element.id === 'inset-envelope');
            const reactor = all.find((element) => element.id === 'inset-reactor-vessel');
            assert.ok(envelope && reactor, `${name}: no envelope outline`);
            const pixels = reactor.width / REACTOR_WIDTH;
            near(envelope.width / pixels, ENVELOPE, `${name}: envelope width`);
            near(envelope.height / pixels, ENVELOPE, `${name}: envelope height`);
            assert.match(svg, /dashed: envelope · solid: building, both 20 m wide/, name);
        }
        for (const name of ['master-systems-board', 'master-systems-board-portrait']) {
            assert.match(drawing(name), /Dashed: (nominal )?envelope/, name);
        }
    });

    it('records the turbomachine outline as a convention and names the schematic views', () => {
        const summary = designDocuments().find(({ file }) => file === '00-summary.md')!.text;
        assert.match(summary, /Drawn turbomachine vessel outline \| ~2\.5 m OD × ~6 m tall \| Drawing convention/);
        assert.match(summary, /Top ~3\.3 m above grade, base ~2\.7 m below \| Drawing convention/);
        for (const name of SCHEMATIC) {
            assert.match(drawing(name), /schematic, not to scale/i, name);
        }
    });

    it('builds every temperature ramp from the anchors at their linear positions', () => {
        const seen = new Set<string>();
        for (const file of svgFiles().filter((candidate) => candidate.includes('vhtr'))) {
            const name = path.basename(file, '.svg');
            for (const [, id, body] of readFile(file).matchAll(/<linearGradient id="(\w+)"[^>]*>([\s\S]*?)<\/linearGradient>/g)) {
                const stops = [...body.matchAll(/offset="([\d.]+)" stop-color="(#\w+)"/g)]
                    .map(([, offset, colour]) => ({ offset: Number(offset), colour: colour.toLowerCase() }));
                if (NOT_RAMPS.includes(id) || !(id in RAMPS || stops.some(({ colour }) => colour in ANCHORS || colour in DARK_ANCHORS))) {
                    continue;
                }
                assert.ok(id in RAMPS, `${name} ${id}: uses anchor colours but has no temperature domain`);
                const anchors = stops.some(({ colour }) => colour in DARK_ANCHORS) ? DARK_ANCHORS : ANCHORS;
                const [first, last] = RAMPS[id];
                for (const { offset, colour } of stops) {
                    const expected = rampColour(anchors, first + offset * (last - first));
                    assert.ok(channels(colour).every((channel, index) => Math.abs(channel - expected[index]) <= 2), `${name} ${id}: ${colour} at ${offset}`);
                }
                for (const temperature of Object.values(anchors)) {
                    const position = (temperature - first) / (last - first);
                    if (position > 0.001 && position < 0.999) {
                        assert.ok(stops.some(({ offset }) => Math.abs(offset - position) < 0.001), `${name} ${id}: no stop for ${temperature} °C`);
                    }
                }
                seen.add(name);
            }
        }
        for (const sheet of ['cutaway-section', 'isometric-explode', 'scale-cascade', 'systems-board']) {
            assert.ok(seen.has(`master-${sheet}`) && seen.has(`master-${sheet}-portrait`), `${sheet}: no ramp read`);
        }
    });

    it('names the case behind the hydrogen bound on both cutaway strips', () => {
        for (const name of ['master-cutaway-section', 'master-cutaway-section-portrait']) {
            assert.match(drawing(name), />H₂ upper bound ~38,000 kg\/day, 60 MW\(e\)</, name);
        }
    });

    it('draws the 580 °C inlet arrows in the dark-ground inlet colour', () => {
        for (const name of ['master-isometric-explode', 'master-isometric-explode-portrait']) {
            const svg = drawing(name);
            assert.doesNotMatch(svg, /#8ed8ff/i, name);
            assert.equal([...svg.matchAll(/<path d="M -?28\.8 [^>]*stroke="#F2B23A"|<path d="M -?25\.2 [^>]*stroke="#F2B23A"/g)].length, 2, `${name}: core inlet arrows`);
        }
    });

    it('claims no shutdown outcome before the transient is calculated', () => {
        const texts = [...designDocuments(), ...svgFiles().filter((file) => file.includes('vhtr')).map((file) => ({ file, text: readFile(file) }))];
        for (const { file, text } of texts) {
            assert.doesNotMatch(text, /self[- ]shuts?[- ]down|neutron physics is independent|over every other coolant/i, file);
        }
        const neutronics = texts.find(({ file }) => file === '04-neutronics.md')!.text;
        assert.match(neutronics, /Void-only estimate/);
        assert.match(neutronics, /open until[^.]*calculated/);
    });

    it('uses one building name and leaves the control arrangement open', () => {
        for (const { file, text } of designDocuments()) {
            assert.doesNotMatch(text, /main building|containment building/i, file);
        }
        for (const name of ['envelope-elevation', 'master-isometric-explode', 'master-isometric-explode-portrait']) {
            assert.match(drawing(name), /control room or cabinet/i, name);
        }
        for (const name of ['master-cutaway-section', 'master-cutaway-section-portrait']) {
            assert.doesNotMatch(drawing(name), />CONTROL CABINET</, name);
        }
    });

    it('marks wall, stored energy, pressure drop and rod count as unsettled', () => {
        for (const name of ['master-cutaway-section', 'master-cutaway-section-portrait']) {
            assert.doesNotMatch(drawing(name), /thinner wall, less stored/, name);
            assert.match(drawing(name), /not analysed/, name);
        }
        for (const name of ['master-isometric-explode', 'master-isometric-explode-portrait']) {
            const text = labels(drawing(name)).map((label) => label.text).join(' ');
            assert.match(text, /drop target under 0\.15 MPa/i, name);
            assert.match(text, /Drawn rod count open/, name);
        }
    });

    it('keeps the cutaways and captions clean', () => {
        for (const file of svgFiles().filter((candidate) => candidate.includes('vhtr'))) {
            assert.doesNotMatch(readFile(file), /Additively manufacture proposed/, file);
            assert.doesNotMatch(readFile(file), /[ \t]$/m, file);
        }
    });

    it('numbers each cycle point the same way, with 1 at the core outlet', () => {
        for (const { name, rows, reach } of NUMBERED) {
            const all = labels(drawing(name));
            const temperatures = all.flatMap((label) => {
                const value = /^(950|600|215|35|195|580) °C/.exec(label.text)?.[1];
                return value ? [{ ...label, value }] : [];
            });
            const paired = new Set<string>();
            for (const marker of all.filter((label) => /^[1-6]$/.test(label.text))) {
                const near = temperatures
                    .map((tag) => ({ value: tag.value, dx: tag.x - marker.x, dy: tag.y - marker.y }))
                    .filter(({ dx, dy }) => (rows ? Math.abs(dy) <= 8 && dx > 150 && dx < 420 : Math.hypot(dx, dy) <= reach))
                    .sort((a, b) => Math.hypot(a.dx, a.dy) - Math.hypot(b.dx, b.dy))[0];
                if (near) {
                    assert.equal(marker.text, CYCLE_POINTS[near.value], `${name}: point ${marker.text} is beside ${near.value} °C`);
                    paired.add(marker.text);
                }
            }
            assert.equal(paired.size, 6, `${name}: only points ${[...paired].sort().join(', ')} could be read`);
        }
    });

    it('states no fuel column count', () => {
        for (const file of svgFiles().filter((candidate) => candidate.includes('vhtr'))) {
            assert.doesNotMatch(readFile(file), /\b102[ -]col/i, file);
        }
    });

    it('labels the 100 MW(th) reactor vessel about 11 m tall', () => {
        for (const name of HEIGHT_LABELLED) {
            const svg = drawing(name);
            assert.match(svg, /~11 m/, `${name}: no ~11 m vessel height`);
            assert.doesNotMatch(svg, /~13 m/, `${name}: still labels a ~13 m vessel`);
        }
    });

    it('stands the recuperator beside the turbomachine vessel on the cutaways', () => {
        for (const name of ['master-cutaway-section', 'master-cutaway-section-portrait']) {
            const all = labels(drawing(name));
            const vessel = all.find((element) => element.id === 'turbomachine-vessel');
            const recuperator = all.find((element) => element.id === 'recuperator-core');
            assert.ok(vessel && recuperator, `${name}: vessel or recuperator not found`);
            assert.ok(recuperator.x >= vessel.x + vessel.width, `${name}: recuperator is not clear of the vessel to its right`);
            assert.ok(recuperator.y < vessel.y + vessel.height && recuperator.y + recuperator.height > vessel.y,
                `${name}: recuperator is not level with the vessel`);
        }
    });
});

interface Shape { kind: 'rect' | 'path'; id: string; points: number[][]; width: number; height: number; fill: string; stroke: string; strokeWidth: number; }

/** Untransformed rects and straight-segment paths in paint order, with the fill and stroke they inherit from their groups. */
function shapes(svg: string): Shape[] {
    const found: Shape[] = [];
    const groups: Record<string, string>[] = [{}];
    for (const [, close, tag, attributes, self] of svg.replace(/<!--[\s\S]*?-->|<(defs)\b[\s\S]*?<\/defs>/g, '').matchAll(/<(\/?)(g|rect|path)\b([^>]*?)(\/?)>/g)) {
        if (close) {
            if (tag === 'g') {
                groups.pop();
            }
            continue;
        }
        const own = Object.fromEntries([...attributes.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value]));
        const merged: Record<string, string> = { ...groups[groups.length - 1], ...own };
        if (tag === 'g') {
            if (!self) {
                groups.push(merged);
            }
            continue;
        }
        if (merged.transform) {
            continue;
        }
        const shape = {
            id: own.id ?? '', fill: merged.fill ?? '#000000', stroke: merged.stroke ?? 'none', strokeWidth: Number(merged['stroke-width'] ?? 1),
        };
        if (tag === 'rect') {
            found.push({ ...shape, kind: 'rect', points: [[Number(own.x), Number(own.y)]], width: Number(own.width), height: Number(own.height) });
        } else if (/^[ML\d., HV-]+$/.test(own.d ?? '')) {
            const points: number[][] = [];
            for (const [, command, values] of own.d.matchAll(/([MLHV])([^MLHV]*)/g)) {
                const [first, second] = values.trim().split(/[ ,]+/).map(Number);
                const [x, y] = points[points.length - 1] ?? [0, 0];
                points.push(command === 'H' ? [first, y] : command === 'V' ? [x, first] : [first, second]);
            }
            found.push({ ...shape, kind: 'path', points, width: 0, height: 0 });
        }
    }
    return found;
}

/** The colour painted last over one point. */
function topColour(all: Shape[], x: number, y: number): string {
    let colour = 'none';
    for (const shape of all) {
        if (shape.kind === 'rect') {
            const [left, top] = shape.points[0];
            const outside = Math.max(left - x, x - left - shape.width, top - y, y - top - shape.height);
            if (shape.stroke !== 'none' && Math.abs(outside) <= shape.strokeWidth / 2) {
                colour = shape.stroke;
            } else if (outside <= 0 && shape.fill !== 'none') {
                colour = shape.fill;
            }
        } else if (shape.stroke !== 'none') {
            const covered = shape.points.slice(1).some(([toX, toY], index) => {
                const [fromX, fromY] = shape.points[index];
                const length = Math.hypot(toX - fromX, toY - fromY);
                const along = ((x - fromX) * (toX - fromX) + (y - fromY) * (toY - fromY)) / length;
                const across = Math.abs((x - fromX) * (toY - fromY) - (y - fromY) * (toX - fromX)) / length;
                return along >= 0 && along <= length && across <= shape.strokeWidth / 2;
            });
            if (covered) {
                colour = shape.stroke;
            }
        }
    }
    return colour.toUpperCase();
}

/** Fails at the first point of a straight run where something else is painted over the stated colour. */
function unbroken(all: Shape[], from: number[], to: number[], colour: string, message: string): void {
    const steps = Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) * 4);
    for (let step = 0; step <= steps; step += 1) {
        const [x, y] = [0, 1].map((axis) => from[axis] + (to[axis] - from[axis]) * step / steps);
        assert.equal(topColour(all, x, y), colour, `${message} at ${x.toFixed(1)},${y.toFixed(1)}`);
    }
}

describe('VHTR drawing details', () => {
    it('keeps the core temperature rise off single blocks and close-ups', () => {
        for (const name of ['master-scale-cascade', 'master-scale-cascade-portrait']) {
            const svg = drawing(name);
            const block = svg.slice(svg.indexOf('<g id="P4"'), svg.indexOf('<g id="P5"'));
            assert.doesNotMatch(block, /url\(#rampCoreV?\)|fill="(#E8A31E|#D9481A)"/i, `${name}: core rise on the fuel block`);
            for (const [element] of svg.matchAll(/<rect[^>]*url\(#rampCoreV?\)[^>]*>/g)) {
                assert.match(element, /id="whole-core-\d"/, `${name}: core ramp on something other than the whole core`);
            }
            const swatches = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="[\d.]+" fill="(#\w+)"/g)];
            const stated = labels(svg).flatMap((label) => {
                const value = /(?:bulk helium|graphite surface|TRISO surface|kernel centre) ≈ ([\d,]+) °C/.exec(label.text)?.[1];
                return value ? [{ ...label, temperature: Number(value.replace(',', '')) }] : [];
            });
            assert.equal(stated.length, 4, `${name}: stated temperatures`);
            for (const { x, y, temperature } of stated) {
                const swatch = swatches.find(([, cx, cy]) => x - Number(cx) > 0 && x - Number(cx) < 20 && Math.abs(Number(cy) - y) <= 6);
                assert.ok(swatch, `${name}: no swatch for ${temperature} °C`);
                const expected = rampColour(ANCHORS, temperature);
                assert.ok(channels(swatch[3]).every((channel, index) => Math.abs(channel - expected[index]) <= 2), `${name}: ${swatch[3]} for ${temperature} °C`);
            }
        }
    });

    it('labels a fuel block solid as TRISO only where the label says Gen 2', () => {
        for (const file of svgFiles().filter((candidate) => candidate.includes('vhtr'))) {
            const solids = labels(readFile(file)).filter((label) => /^SOLID:/i.test(label.text));
            if (path.basename(file).startsWith('master-scale-cascade')) {
                assert.ok(solids.length, `${path.basename(file)}: no solid label on the block close-up`);
            }
            for (const { text } of solids) {
                assert.ok(!/TRISO/i.test(text) || /Gen ?2/i.test(text), `${path.basename(file)}: ${text}`);
            }
        }
    });

    it('fits both exploded-view core colour scales to the inlet and outlet edges', () => {
        for (const name of ['master-isometric-explode', 'master-isometric-explode-portrait']) {
            const svg = drawing(name);
            for (const id of ['fuelAx', 'fuelAxD']) {
                const gradient = new RegExp(`<linearGradient id="${id}"[^>]*x1="(\\S+)" y1="(\\S+)" x2="(\\S+)" y2="(\\S+)">`).exec(svg);
                const face = new RegExp(`<path d="M ([^"]*) Z" fill="url\\(#${id}\\)"`).exec(svg);
                assert.ok(gradient && face, `${name}: no ${id} scale or face`);
                const [x1, y1, x2, y2] = gradient.slice(1).map(Number);
                const corners = face[1].split(' L ').map((pair) => pair.split(' ').map(Number));
                // corners run along the inlet edge and then back along the outlet edge
                for (const [index, [x, y]] of corners.entries()) {
                    const offset = ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / ((x2 - x1) ** 2 + (y2 - y1) ** 2);
                    assert.ok(Math.abs(offset - (index < 2 ? 0 : 1)) <= 0.01, `${name} ${id}: corner ${index} at offset ${offset.toFixed(2)}`);
                }
            }
        }
    });

    it('paints each coaxial passage unbroken into its own riser', () => {
        for (const name of ['master-systems-board', 'master-systems-board-portrait', 'envelope-elevation']) {
            const all = shapes(drawing(name));
            const find = (id: string): Shape => {
                const shape = all.find((candidate) => candidate.id === id);
                assert.ok(shape, `${name}: no ${id}`);
                return shape;
            };
            const [jacket, duct, hot, cold] = ['cross-vessel', 'hot-duct', 'hot-riser', 'cold-riser'].map(find);
            const [left, top] = jacket.points[0];
            const ductTop = duct.points[0][1];
            const middle = ductTop + duct.height / 2;
            // the hot riser leaves from inside the inner duct and stays on top all the way up
            const [start, corner] = hot.points;
            assert.ok(start[0] > left && start[0] < left + jacket.width && start[1] >= ductTop && start[1] <= ductTop + duct.height, `${name}: hot riser starts off the inner duct`);
            unbroken(all, [start[0], middle], corner, '#D9481A', `${name}: hot riser`);
            // the return ends inside the outer passage, clear of the inner duct
            const [before, end] = cold.points.slice(-2);
            assert.ok(end[0] > left && end[0] < left + jacket.width && end[1] > top && end[1] < ductTop, `${name}: return ends outside the outer passage`);
            unbroken(all, before, [end[0] - 1, end[1]], '#E8A31E', `${name}: return into the outer passage`);
            if (name === 'envelope-elevation') {
                const [outlet, turn] = find('core-return').points;
                unbroken(all, [outlet[0], outlet[1]], turn, '#E8A31E', `${name}: outer passage to the vessel return`);
            } else {
                unbroken(all, [left - 6, top + 4], [left + 6, top + 4], '#E8A31E', `${name}: outer passage to the vessel return`);
            }
        }
    });

    it('marks the count as open wherever control rods are drawn', () => {
        for (const name of ['core-cross-section', 'defence-in-depth', 'envelope-elevation', ...['cutaway-section', 'isometric-explode', 'scale-cascade', 'systems-board'].flatMap((sheet) => [`master-${sheet}`, `master-${sheet}-portrait`])]) {
            assert.match(drawing(name), /count(,)? open/i, name);
        }
        const all = labels(drawing('defence-in-depth'));
        const drive = shapes(drawing('defence-in-depth')).find((shape) => shape.kind === 'rect' && shape.fill === '#1565c0');
        const caption = all.find((element) => element.text === 'count open');
        assert.ok(drive && caption, 'defence-in-depth: no rod drive caption');
        assert.ok(Math.hypot(caption.x - drive.points[0][0], caption.y - drive.points[0][1]) <= 45, 'defence-in-depth: caption away from the drives');
    });

    it('ends the 195 °C leader inside the compressor discharge passage', () => {
        for (const name of ['master-cutaway-section', 'master-cutaway-section-portrait']) {
            const svg = drawing(name);
            const bore = /<path d="M([\d.]+),[\d.]+ V([\d.]+) H([\d.]+)" stroke="#1D76B8" stroke-width="([\d.]+)"\/>/.exec(svg);
            const leader = />195 °C<\/text>\s*<path d="M([\d.]+),[\d.]+ V([\d.]+)"/.exec(svg);
            assert.ok(bore && leader, `${name}: no discharge passage or leader`);
            const [from, axis, to, width] = bore.slice(1).map(Number);
            const [x, y] = leader.slice(1).map(Number);
            assert.ok(x > from && x < to && Math.abs(y - axis) < width / 2, `${name}: leader ends at ${x},${y}`);
        }
    });

    it('marks burnup and cycle length as targets', () => {
        for (const sheet of ['cutaway-section', 'isometric-explode', 'scale-cascade', 'systems-board']) {
            for (const name of [`master-${sheet}`, `master-${sheet}-portrait`]) {
                for (const { text } of labels(drawing(name)).filter((label) => /^GWd\/tHM.*burnup|^months (per|between)/i.test(label.text))) {
                    assert.match(text, /target/i, `${name}: ${text}`);
                }
            }
        }
        for (const name of ['master-cutaway-section', 'master-cutaway-section-portrait']) {
            assert.match(drawing(name), />GWd\/tHM DISCHARGE BURNUP · TARGET</, name);
            assert.match(drawing(name), />12-month cycle · reload unreconciled</, name);
        }
    });
});

describe('VHTR flow paths and board captions', () => {
    it('keeps helium streams of different temperatures apart on both cascades', () => {
        for (const name of ['master-scale-cascade', 'master-scale-cascade-portrait']) {
            const svg = drawing(name);
            const verticals: { x: number; top: number; bottom: number; half: number; colour: string }[] = [];
            for (const [element, d] of svg.matchAll(/<path d="(M[\d.,ML ]+)"[^>]*>/g)) {
                const colour = /stroke="(#\w+)"/.exec(element)?.[1].toLowerCase() ?? '';
                if (!(colour in ANCHORS)) {
                    continue;
                }
                const half = Number(/stroke-width="([\d.]+)"/.exec(element)?.[1]) / 2;
                const points = [...d.matchAll(/([\d.]+),([\d.]+)/g)].map(([, x, y]) => [Number(x), Number(y)]);
                points.slice(1).forEach(([x, y], index) => {
                    const [from_x, from_y] = points[index];
                    if (x === from_x) {
                        verticals.push({ x, top: Math.min(y, from_y), bottom: Math.max(y, from_y), half, colour });
                    }
                });
            }
            assert.ok(verticals.length >= 4, `${name}: no helium streams read`);
            const clash = (colour: string, left: number, right: number, top: number, bottom: number): void => {
                for (const other of verticals) {
                    const crosses = other.colour !== colour && right > other.x - other.half && left < other.x + other.half
                        && bottom > other.top && top < other.bottom;
                    assert.ok(!crosses, `${name}: ${colour} at x ${left}-${right} covers the ${other.colour} stream at x ${other.x}`);
                }
            };
            for (const { x, top, bottom, half, colour } of verticals) {
                clash(colour, x - half, x + half, top, bottom);
            }
            for (const [, list, fill] of svg.matchAll(/<polygon points="([\d., ]+)" fill="(#\w+)"/g)) {
                const colour = fill.toLowerCase();
                if (colour in ANCHORS) {
                    const points = list.trim().split(' ').map((pair) => pair.split(',').map(Number));
                    const xs = points.map(([x]) => x);
                    const ys = points.map(([, y]) => y);
                    clash(colour, Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys));
                }
            }
        }
    });

    it('states the board temperature changes as inputs, 47% as a target and no sulfur-iodine temperature', () => {
        for (const name of ['master-systems-board', 'master-systems-board-portrait']) {
            const text = labels(drawing(name)).map((label) => label.text).join(' ').replace(/<[^>]+>/g, '');
            assert.doesNotMatch(text, /makes 47% possible|this is what makes/, name);
            assert.match(text, /Scenario (temperatures|inputs):/, name);
            assert.match(text, /47%( efficiency)?\s+is a target/, name);
            assert.match(text, /S-I takes high-temperature process heat through an intermediate heat exchanger/, name);
            assert.doesNotMatch(text, /S-I[^.]*\d{3} °C/, name);
        }
    });
});

/** Depth of the cooling header's centre below grade, a drawing convention in vhtr/diagrams/HOUSE-STYLE.md, in metres. */
const HEADER_DEPTH = 1;

/** Drawings that show the cooling air, per vhtr/diagrams/HOUSE-STYLE.md section 8. */
const AIR_DRAWINGS = [...SCALED.map((view) => view.name), 'defence-in-depth'];

/** Drawings that draw the vented confinement; the others only label it. */
const VENTED = ['master-cutaway-section', 'master-cutaway-section-portrait', 'defence-in-depth'];

describe('VHTR sealed cooling ducts and vented confinement', () => {
    it('says the cooling air is in sealed ducts on every drawing that shows it', () => {
        for (const name of AIR_DRAWINGS) {
            const text = labels(drawing(name)).map((label) => label.text).join(' ');
            assert.match(text, /sealed ducts/i, name);
        }
    });

    it('runs the cooling header at one depth below grade on the scaled sections', () => {
        for (const { name } of SCALED.filter((view) => !view.name.includes('board') && !view.name.includes('isometric'))) {
            const all = labels(drawing(name));
            const [header, grade] = ['rccs-header', 'grade-line'].map((id) => all.find((element) => element.id === id));
            assert.ok(header && grade, `${name}: header or grade line not found`);
            near((header.y + header.height / 2 - grade.y) / pixelsPerMetre(drawing(name), (id) => all.find((element) => element.id === id)!), HEADER_DEPTH, `${name}: cooling header below grade`);
        }
    });

    it('keeps the open air path out of drawings and design text', () => {
        const open_path = /annular gap|air gap|air annulus|vessel-to-liner|air[^.|]{0,60}between (the )?(reactor )?vessel and (the )?(cavity )?liner|RCCS riser/i;
        const drawings = svgFiles().filter((file) => file.includes('vhtr')).map((file) => ({ file, text: readFile(file) }));
        for (const { file, text } of [...designDocuments(), ...drawings]) {
            assert.doesNotMatch(text, open_path, file);
        }
    });

    it('draws the relief opening, building vent, filter and cooling exhaust as separate items', () => {
        for (const name of VENTED) {
            const svg = drawing(name);
            const all = labels(svg);
            const [, vent, , exhaust] = ['relief-opening', 'building-vent', 'vent-filter', 'cooling-exhaust'].map((id) => {
                assert.equal(svg.split(`id="${id}"`).length, 2, `${name}: one ${id}`);
                return all.find((element) => element.id === id);
            });
            assert.ok(vent && exhaust, `${name}: vent or cooling exhaust not found`);
            assert.ok(vent.x + vent.width <= exhaust.x || exhaust.x + exhaust.width <= vent.x, `${name}: vent and cooling exhaust share an opening`);
            const text = all.map((label) => label.text).join(' ');
            for (const caption of [/relief opening/i, /RCCS exhaust/i]) {
                assert.match(text, caption, name);
            }
            for (const caption of [/^building vent\b/i, /^filter\b/i]) {
                assert.ok(all.some((label) => caption.test(label.text)), `${name}: no label ${caption}`);
            }
        }
    });
});
