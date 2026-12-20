const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const ctx = vm.createContext({});
vm.runInContext(read('common/Core.gs') + '\n' + read(require('./lib/kit.cjs').unitDir('sankaku') + '/Unit.gs'), ctx);
const unit = ctx.UNIT;
const seen = new Set();

// モードごとに出てよい型と、選択肢の数
const ALLOWED = { 1: 'ABC', 2: 'DEFG', 3: 'H', 4: 'IJ', 5: 'KL', 6: 'ABCDEFGHIJKL' };
const NPICK = { A: 3, B: 3, C: 3, D: 3, E: 3, F: 3, G: 3, H: 4, I: 3, J: 3, K: 3, L: 3 };
const FIGANS = new Set('DEFGIJ');

function rects(svg) {
  return [...svg.matchAll(/<rect class="pkb" x="(-?\d+)" y="(-?\d+)" width="(\d+)" height="(\d+)"/g)]
    .map(m => m.slice(1).map(Number));
}
function viewBox(svg) { return svg.match(/viewBox="0 0 (\d+) (\d+)"/).slice(1).map(Number); }

function checkPicks(item) {
  const n = NPICK[item.t];
  const picks = [...item.fig.matchAll(/data-pick="(\d+)"/g)].map(m => Number(m[1]));
  assert.deepEqual(picks, Array.from({ length: n }, (_, i) => i + 1), item.tag + ' picks');
  for (let k = 1; k <= n; k++) {
    const g = item.fig.match(new RegExp('<g data-pick="' + k + '">([\\s\\S]*?)</g>'));
    assert.ok(g, item.tag + ' group ' + k);
    assert.equal(g[1].split('①②③④'[k - 1]).length - 1, 1, item.tag + ' mark ' + k);
    assert.equal((g[1].match(/class="pkb"/g) || []).length, 1, item.tag + ' pkb ' + k);
  }
  // タップの範囲が重ならず、図の中に収まる
  const [W, H] = viewBox(item.fig), rs = rects(item.fig);
  assert.equal(rs.length, n);
  // 52vh（1366×768 で約340px）に縮んでも 56px 以上残る大きさ（図の高さ 450 で 76 → 57px）
  rs.forEach(([, , w, h]) => assert.ok(Math.min(w, h) >= 76, item.tag + ' box too small ' + w + 'x' + h));
  rs.forEach(([x, y, w, h]) => assert.ok(x >= 0 && y >= 0 && x + w <= W && y + h <= H, item.tag + ' box out ' + [x, y, w, h]));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const a = rs[i], b = rs[j];
    const ov = a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
    assert.ok(!ov, item.tag + ' boxes overlap ' + a + ' / ' + b);
  }
  assert.ok(Number.isInteger(item.ans['']) && item.ans[''] >= 1 && item.ans[''] <= n, item.tag + ' answer');
}

// 図の線・点が枠の中に収まる（はみ出すと端末で切れる）
function checkInside(svg, tag) {
  const [W, H] = viewBox(svg);
  const nums = [...svg.matchAll(/\b(?:x1|x2|cx|x)="(-?\d+)"|\b(?:y1|y2|cy|y)="(-?\d+)"/g)];
  for (const m of nums) {
    if (m[1] !== undefined) assert.ok(+m[1] >= -2 && +m[1] <= W + 2, tag + ' x ' + m[1]);
    else assert.ok(+m[2] >= -2 && +m[2] <= H + 2, tag + ' y ' + m[2]);
  }
  for (const m of svg.matchAll(/points="([^"]+)"/g))
    for (const p of m[1].split(' ')) { const [x, y] = p.split(',').map(Number); assert.ok(x >= 0 && x <= W && y >= 0 && y <= H, tag + ' pt ' + p); }
}

function check(item, mode) {
  assert.ok(unit.types[item.t], 'unknown type ' + item.t); seen.add(item.t);
  assert.ok(ALLOWED[mode].includes(item.t), mode + ' ' + item.t);
  assert.ok(item.tag && item.q.length && item.f.length === 1 && item.f[0] === '');
  assert.equal(unit.digitCap[item.t][''], 1);
  assert.ok(!/,/.test(item.tag), 'tag に , : ' + item.tag);
  assert.ok(typeof item.fig === 'string' && item.fig.startsWith('<svg') && item.fig.endsWith('</svg>'));
  assert.ok(!/NaN|undefined|Infinity/.test(item.fig), item.tag + ' ' + item.fig);
  assert.ok(item.fig.length < 4000, 'fig too large: ' + item.fig.length);
  checkPicks(item);
  checkInside(item.fig, item.tag);
  if (FIGANS.has(item.t)) {
    assert.ok(item.figAns.startsWith('<svg') && item.figAns.endsWith('</svg>'), item.tag + ' figAns');
    assert.ok(!/NaN|undefined|Infinity|data-pick/.test(item.figAns), item.tag + ' figAns body');
    assert.ok(item.figAns.length < 4000);
    checkInside(item.figAns, item.tag + ' figAns');
  } else assert.ok(!item.figAns, item.tag + ' unexpected figAns');

  const a = item.ans[''], tag = item.tag, t = item.t;
  if ('ABC'.includes(t)) {
    const s = tag.split(':')[1].split('-').map(Number);
    const kind = new Set(s).size === 1 ? 'B' : new Set(s).size === 2 ? 'A' : 'C';
    assert.equal(kind, t, tag);
    const [p, q, r] = [...s].sort((x, y) => x - y); assert.ok(p + q > r, tag + ' not a triangle');
    assert.equal(a, { A: 1, B: 2, C: 3 }[t]);
  } else if ('DEFG'.includes(t)) {
    const [x, y] = tag.split(':')[1].split('-');
    const dx = parseInt(x, 10), dy = parseInt(y, 10);
    assert.equal(a, dx === dy ? 3 : dx > dy ? 1 : 2, tag);
    if (t === 'F') assert.equal(dx, dy); else assert.ok(Math.abs(dx - dy) >= 14, tag);
    const big = dx > dy ? x : y;
    if (t === 'D') assert.ok(/L$/.test(big), tag);
    if (t === 'E') assert.ok(/S$/.test(big), tag);
    if (t === 'G') assert.ok(/a$/.test(big), tag);  // 大きい角に小さい弧
    assert.ok(Math.max(dx, dy) < 180);
  } else if (t === 'H') {
    const d = tag.split(':')[1].split('-').map(Number);
    assert.equal(d.filter(v => v === 90).length, 1); assert.equal(d[a - 1], 90);
    d.filter(v => v !== 90).forEach(v => assert.ok(Math.abs(v - 90) >= 14, tag));
  } else if (t === 'I' || t === 'J') {
    const [, kind, list] = tag.split(':');
    const L = list.split('-').map(s => ({ d: parseInt(s, 10), c: s.slice(-1) }));
    const ds = L.map(o => o.d), want = t === 'I' ? Math.max(...ds) : Math.min(...ds);
    assert.equal(ds[a - 1], want, tag);
    const sorted = [...L].sort((p, q) => p.d - q.d).map(o => o.c).join('');
    assert.equal(sorted, kind === 'inv' ? 'LMS' : 'SML', tag);
  } else if (t === 'K' || t === 'L') {
    const r = tag.split(':')[1].split('-');
    if (t === 'K') { assert.deepEqual([...r].sort(), ['apex', 'base']); assert.equal(r[a - 1], 'base'); }
    else { assert.deepEqual(r, ['base', 'base']); assert.equal(a, 3); }
  }
  assert.equal(ctx.match_([a], item, false), true);
  assert.equal(ctx.match_([a % NPICK[t] + 1], item, false), false);
}

let count = 0;
for (let mode = 1; mode <= 6; mode++) {
  const rand = ctx.rng_(20261220 + mode);
  for (let i = 0; i < 5000; i++) { check(unit.gen(rand, mode), mode); count++; }
  for (const edge of [0, 0.999999999]) check(unit.gen(() => edge, mode), mode);
  assert.equal(JSON.stringify(ctx.genQueue_(12345, mode, 100)), JSON.stringify(ctx.genQueue_(12345, mode, 100)));
}
assert.equal(seen.size, Object.keys(unit.types).length);
assert.throws(() => unit.gen(() => 0, 7));

// 型の割合（② は E4・F2・G2・D2、④ は inv 6割）
const freq = {}, r3 = ctx.rng_(3);
for (let i = 0; i < 10000; i++) { const t = unit.gen(r3, 2).t; freq[t] = (freq[t] || 0) + 1; }
assert.ok(freq.E > 3700 && freq.E < 4300 && freq.D > 1700 && freq.D < 2300, JSON.stringify(freq));
let inv = 0; const r4 = ctx.rng_(4);
for (let i = 0; i < 10000; i++) if (unit.gen(r4, 4).tag.includes(':inv:')) inv++;
assert.ok(inv > 5700 && inv < 6300, inv);

// 正答の位置が偏らない（③④ は位置が手がかりにならないこと）
for (const [mode, n] of [[3, 4], [4, 3]]) {
  const pos = Array(n).fill(0), r = ctx.rng_(7 + mode);
  for (let i = 0; i < 6000; i++) pos[unit.gen(r, mode).ans[''] - 1]++;
  for (const p of pos) assert.ok(Math.abs(p - 6000 / n) < 6000 / n * 0.12, mode + ' ' + JSON.stringify(pos));
}

// 誤答の読み取り（教師画面の抜け一覧に出る誤概念の名前）
assert.equal(unit.wrongLabel('E', 'E:42S-30L', 1, 2), ctx.SK_WRONG_.len);
assert.equal(unit.wrongLabel('E', 'E:30L-42S', 2, 1), ctx.SK_WRONG_.len);
assert.equal(unit.wrongLabel('F', 'F:50S-50L', 3, 2), ctx.SK_WRONG_.len);
assert.equal(unit.wrongLabel('F', 'F:50S-50L', 3, 1), '');
assert.equal(unit.wrongLabel('G', 'G:40Ma-60MA', 2, 1), '');
assert.equal(unit.wrongLabel('G', 'G:60MA-40Ma', 1, 1), ctx.SK_WRONG_.arc);
assert.equal(unit.wrongLabel('D', 'D:60L-40S', 1, 3), '');
assert.equal(unit.wrongLabel('I', 'I:inv:30L-48M-64S', 3, 1), ctx.SK_WRONG_.len);
assert.equal(unit.wrongLabel('J', 'J:inv:30L-48M-64S', 1, 3), ctx.SK_WRONG_.lenSmall);
assert.equal(unit.wrongLabel('K', 'K:apex-base', 2, 1), ctx.SK_WRONG_.apex);
assert.equal(unit.wrongLabel('L', 'L:base-base', 3, 2), ctx.SK_WRONG_.base);
assert.equal(unit.wrongLabel('B', 'B:5-5-5', 2, 1), ctx.SK_WRONG_.equi);

// 答えの図が packQueue_ を通って届く
const it = unit.gen(ctx.rng_(1), 2);
const packed = ctx.packQueue_([it]);
assert.equal(packed[0][ctx.QI_.FIGANS], it.figAns);
assert.equal(ctx.packQueue_([unit.gen(ctx.rng_(1), 3)])[0][ctx.QI_.FIGANS], null);

console.log(`${count} generated questions: types, answers, tap boxes, figures and answer figures passed.`);
