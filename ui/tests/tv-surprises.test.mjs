import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';

// These modules are pure TS; exercise the real code without a browser or a
// second test framework. Type-only imports disappear during transpilation.
async function load(name) {
  const source = await readFile(new URL(`../app/components/portfolio/${name}.ts`, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
}
const { TvSurprises } = await load('tv-surprises');
const { nextTvCode, TV_CODE, tvPointer } = await load('tv-input');
const { drawTvSurprises } = await load('tv-surprises-draw');
const world = (override = {}) => ({
  area: { width: 640, height: 400 }, logo: { width: 188, height: 99 },
  drifter: { x: 200, y: 140, vx: 58, vy: 58 },
  pointer: { x: NaN, y: NaN }, hitX: false, hitY: false, corner: false, dt: 1 / 60, ...override,
});
const seeded = seed => () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);

test('randomized schedule has quiet gaps, gates, variety, and reproducible seeds', () => {
  function run(seed) {
    const engine = new TvSurprises(0, seeded(seed));
    const starts = [];
    let previous = null;
    for (let now = 0; now <= 600000; now += 1000) {
      engine.step(now, world({ hitX: now % 5000 === 0 }));
      const event = engine.event;
      if (event && event !== previous) {
        starts.push({ kind: event.kind, at: event.at });
        if (event.kind === 'afk') assert(now >= 60000);
        if (event.kind === 'attract') assert(now >= 90000);
        if (event.kind === 'pong') assert(engine.bounces >= 6);
        if (previous) assert(event.at >= previous.until + 16000);
        previous = event;
      }
    }
    assert.deepEqual(new Set(starts.map(e => e.kind)), new Set(['loot', 'portal', 'pong', 'afk', 'attract']));
    assert.equal(starts.filter(e => e.kind === 'afk').length, 1);
    for (let i = 1; i < starts.length; i++) assert.notEqual(starts[i].kind, starts[i - 1].kind);
    return starts;
  }
  assert.deepEqual(run(37), run(37));
  assert.notDeepEqual(run(37), run(81));
});

test('loot waits for a bounce and does not collect from an absent or distant pointer', () => {
  const engine = new TvSurprises(0, () => 0);
  engine.step(16000, world());
  assert.equal(engine.event, null);
  engine.step(17000, world({ hitY: true }));
  assert.equal(engine.event.kind, 'loot');
  assert.equal(engine.event.collectedAt, null);
  assert.equal(engine.collect(17100, { x: NaN, y: NaN }), false);
  assert.equal(engine.collect(17100, { x: -100, y: -100 }), false);
  const { x, y } = engine.event;
  const result = engine.step(17200, world({ pointer: { x, y } }));
  assert.equal(engine.event.collectedAt, 17200);
  assert.deepEqual(result.discoveries, ['tvLoot']);
  assert.equal(engine.collect(17300), false);
});

test('keyboard loot collection, expiration, and bounds', () => {
  const engine = new TvSurprises(0);
  engine.start('loot', 0, world({ drifter: { x: -1000, y: -1000, vx: 58, vy: 58 } }));
  assert(engine.event.x >= 32 && engine.event.y >= 52);
  assert.equal(engine.collect(100), true);
  assert.equal(engine.collect(110), false);
  assert.deepEqual(engine.step(120, world()).discoveries, ['tvLoot']);
  engine.start('loot', 0, world());
  assert.equal(engine.collect(7001), false);
});

test('Pong paddle returns the logo into the screen and counts real collisions', () => {
  const engine = new TvSurprises(0, () => 0);
  engine.start('pong', 0, world());
  const result = engine.step(100, world({ drifter: { x: 30, y: 140, vx: -58, vy: 58 } }));
  assert.equal(result.drifter.x, 36);
  assert.equal(result.drifter.vx, 58);
  assert.equal(engine.event.returns, 1);
  assert(result.discoveries.includes('tvPong'));
  engine.step(116, world({ drifter: result.drifter }));
  assert.equal(engine.event.returns, 1);
});

test('portal transports once, stays within bounds, and exits away from its edge', () => {
  for (const vx of [-58, 58]) {
    const engine = new TvSurprises(0, () => .5);
    engine.start('portal', 0, world({ drifter: { x: 200, y: 140, vx, vy: 58 } }));
    const result = engine.step(2000, world({ hitX: true, drifter: { x: vx > 0 ? 450 : 0, y: 140, vx: -vx, vy: 58 } }));
    assert.equal(engine.event.teleportedAt, 2000);
    assert(result.drifter.x >= 0 && result.drifter.x <= 452);
    assert(result.drifter.y >= 0 && result.drifter.y <= 301);
    assert.equal(Math.sign(result.drifter.vx), Math.sign(vx));
    assert.deepEqual(result.discoveries, ['tvPortal']);
    assert.deepEqual(engine.step(2016, world({ hitX: true })).discoveries, []);
  }
});

test('exact corners award critical hits with randomized damage and a cooldown', () => {
  const engine = new TvSurprises(0, () => .25);
  const result = engine.step(1000, world({ corner: true, hitX: true, hitY: true }));
  assert.equal(engine.critical.damage, 3400);
  assert.deepEqual(result.discoveries, ['tvCritical']);
  assert.deepEqual(engine.step(1016, world({ corner: true })).discoveries, []);
});

test('Konami sequence accepts case, recovers from a wrong key, and maps CRT pointer coordinates', () => {
  let progress = 0;
  for (const key of TV_CODE) progress = nextTvCode(progress, key.toUpperCase() === 'A' ? 'A' : key);
  assert.equal(progress, TV_CODE.length);
  assert.equal(nextTvCode(4, 'x'), 0);
  assert.equal(nextTvCode(4, 'ArrowUp'), 1);
  assert.deepEqual(tvPointer(320, 200, 640, 400), { x: .5, y: .5 });
});

test('every event and critical overlay renders in both wide and tall TV pictures', () => {
  const labels = [];
  const context = new Proxy({}, { get: (_, key) => key === 'fillText' ? value => labels.push(value) : () => {}, set: () => true });
  const expected = { loot: 'RARE DROP', afk: 'ACHIEVEMENT UNLOCKED', pong: 'PONG CHALLENGER', portal: 'A PORTAL OPENS', attract: 'ATTRACT MODE', 'player-two': 'PLAYER TWO' };
  for (const height of [260, 1200]) for (const [kind, label] of Object.entries(expected)) {
    const engine = new TvSurprises(0);
    engine.start(kind, 0, world());
    labels.length = 0;
    drawTvSurprises(context, engine, 500, { width: 640, height }, world().drifter, world().logo);
    assert(labels.some(text => text.includes(label)), kind);
  }
  const engine = new TvSurprises(0);
  engine.step(0, world({ corner: true }));
  drawTvSurprises(context, engine, 500, world().area, world().drifter, world().logo);
  assert(labels.includes('CRITICAL HIT!'));
});

const { TV_SCREENS, nextTvScreen, parseTvRotation } = await load('tv-screens');
const { TV_VIDEO_LOOPS, isVideoScreen } = await load('tv-videos');

test('opening channels shuffle without repeats, including across bag boundaries', () => {
  for (const seed of [0, 7, 42, 999]) {
    const random = seeded(seed);
    let rotation = { last: null, remaining: [] }, previous = null;
    for (let cycle = 0; cycle < 25; cycle++) {
      const channels = [];
      for (let i = 0; i < TV_SCREENS.length; i++) {
        const next = nextTvScreen(rotation, random);
        assert.notEqual(next.screen, previous);
        channels.push(next.screen); previous = next.screen; rotation = next;
      }
      assert.deepEqual(new Set(channels), new Set(TV_SCREENS));
    }
  }
});

test('stored rotations survive navigation and reject corrupt or unknown channels', () => {
  assert.deepEqual(parseTvRotation('{bad'), { last: null, remaining: [] });
  assert.deepEqual(parseTvRotation('null'), { last: null, remaining: [] });
  assert.deepEqual(parseTvRotation(JSON.stringify({ last: 'chair', remaining: ['runescape', 'bad', 'cruise', 'cruise'] })), { last: 'chair', remaining: ['runescape', 'cruise'] });
  const state = parseTvRotation(JSON.stringify({ last: 'dvd', remaining: ['chair', 'runescape', 'cruise'] }));
  const next = nextTvScreen(state);
  assert.equal(next.screen, 'chair');
  assert.equal(nextTvScreen(parseTvRotation(JSON.stringify(next))).screen, 'runescape');
});

test('video channels use local assets and the requested clip durations', () => {
  assert.equal(TV_VIDEO_LOOPS.cruise.duration, 60);
  assert.equal(TV_VIDEO_LOOPS.cruise.sourceStart, 0);
  assert.equal(TV_VIDEO_LOOPS.wow.duration, 30);
  assert.equal(TV_VIDEO_LOOPS.wow.sourceStart, 3);
  for (const [screen, clip] of Object.entries(TV_VIDEO_LOOPS)) {
    assert(isVideoScreen(screen));
    assert(TV_SCREENS.includes(screen));
    assert(clip.src.startsWith('/portfolio/tv/') && clip.src.endsWith('.mp4'));
    assert(!clip.src.includes('youtube'));
  }
  assert.equal(isVideoScreen('dvd'), false);
});

test('shipped MP4 loops have the requested actual duration and streaming metadata', async () => {
  function movieDuration(bytes, start = 0, end = bytes.length) {
    for (let at = start; at + 8 <= end;) {
      const size = bytes.readUInt32BE(at), type = bytes.toString('ascii', at + 4, at + 8);
      if (size < 8 || at + size > end) break;
      if (type === 'moov') return movieDuration(bytes, at + 8, at + size);
      if (type === 'mvhd') {
        const payload = at + 8, version = bytes[payload];
        const scale = bytes.readUInt32BE(payload + (version === 1 ? 20 : 12));
        const duration = version === 1 ? Number(bytes.readBigUInt64BE(payload + 24)) : bytes.readUInt32BE(payload + 16);
        return duration / scale;
      }
      at += size;
    }
    throw new Error('MP4 movie header missing');
  }
  for (const clip of Object.values(TV_VIDEO_LOOPS)) {
    const bytes = await readFile(new URL(`../public${clip.src}`, import.meta.url));
    assert(Math.abs(movieDuration(bytes) - clip.duration) < .04);
    assert(bytes.indexOf('moov') < bytes.indexOf('mdat'), 'fast-start metadata comes before frames');
    assert(bytes.includes(Buffer.from('avc1')), 'browser-compatible H.264 video');
    assert(bytes.length < 15 * 1024 * 1024, 'short, compressed asset');
  }
});
