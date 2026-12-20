'use strict';
// 復習TA（isReview の単元）の検査。
//   - 単元ごとに配った時（同学年の単元が無い）は出題しない
//   - 出題範囲は token に入る値だけで決まり、同じ seed なら同じ問題列（採点が出題とずれない）
//   - 既習にした単元×モードだけが出る
//   - むせいげんの記録は、サーバーの控えで正誤を決め、控えの無い問題・2度目は記録しない
const assert = require('node:assert/strict');
const vm = require('vm');
const { read, unitDir, unitNames } = require('./lib/kit.cjs');

// 単体：Core + review3 だけ
const solo = {}; vm.createContext(solo);
vm.runInContext(read('common/Core.gs') + '\n' + read(`${unitDir('review3')}/Unit.gs`), solo);
assert.equal(solo.reviewUnits_(3).length, 0, '単体では同学年の単元が無い');
solo.learnedFor_ = () => ({});
assert.equal(solo.reviewGenFromCtx_(Math.random, 1, { grade: 3, pairs: [], weak: [], upcoming: [] }), null, '既習が無ければ出題しない');
console.log('ok 単体では出題しない');

// まとめた版：全単元
const all = {}; vm.createContext(all);
vm.runInContext(read('common/Core.gs') + '\n' + unitNames().map(n => read(`${unitDir(n)}/Unit.gs`)).join('\n'), all);
all.UNIT = all.UNIT_DEFS.review3;
const g3 = all.reviewUnits_(3);
assert.ok(g3.includes('kuku') && !g3.includes('review3'), '同学年の単元を拾い、自分は含まない');

const ctx = { grade: 3, pairs: [['kuku', 1], ['length', 1]], weak: [], upcoming: [] };
const q1 = JSON.stringify(all.reviewQueueFromCtx_(42, 1, 50, ctx));
const q2 = JSON.stringify(all.reviewQueueFromCtx_(42, 1, 50, JSON.parse(JSON.stringify(ctx))));
assert.equal(q1, q2, '同じ seed と出題範囲なら同じ問題列（token から作り直せる）');
const srcs = new Set(all.reviewQueueFromCtx_(7, 1, 200, ctx).map(x => x.meta.srcUnit));
assert.deepEqual([...srcs].sort(), ['kuku', 'length'], '既習の単元だけが出る');
console.log('ok 出題範囲は token の値だけで決まる');

// にがて：苦手の型に寄る
const wk = { grade: 3, pairs: [['kuku', 1], ['length', 1]], weak: ['math/length/' + all.UNIT_DEFS.length.gen(all.rng_(1), 1).t], upcoming: [] };
const lenShare = all.reviewQueueFromCtx_(9, 2, 200, wk).filter(x => x.meta.srcUnit === 'length').length;
assert.ok(lenShare > 150, 'にがてランダムは苦手の単元が中心: ' + lenShare);
console.log('ok にがてランダム');

// むせいげんの記録：控えで照合する
const store = {};
const cache = {
  get: k => (k in store ? store[k] : null), put: (k, v) => { store[k] = v; },
  getAll: ks => { const o = {}; ks.forEach(k => { if (k in store) o[k] = store[k]; }); return o; },
  remove: k => { delete store[k]; }
};
let uuid = 0, written = null;
all.cache_ = () => cache;
all.Utilities = { getUuid: () => 'u' + String(++uuid).padStart(15, '0') };
all.email_ = () => 'kid@x';
all.child_ = () => ({ grade: 3, cls: '3-1' });
all.lbWriteSession_ = (s, mail, p, items) => { written = items; return true; };
let appended = [];
all.appendReviewPractice_ = (mail, items) => { appended.push(items.length); };

const it = all.reviewGenFromCtx_(all.rng_(3), 1, ctx);
const sent = all.reviewPracticeItem_(it, 'kid@x');
assert.ok(sent.pid, '控えの番号を渡す');
const right = sent.ans, wrong = sent.ans.map(v => Number(v) + 1);

let r = all.submitReviewPractice(1, [{ pid: sent.pid, h: [wrong, right], tk: 500 }, { pid: 'nai', h: [right] }]);
assert.equal(r.saved, 1, '控えの無い問題は記録しない');
assert.equal(written[0].hit, true); assert.equal(written[0].ok, false, 'やり直して当たったものは正答に数えない');
assert.equal(written[0].skill, 'math/' + it.meta.srcUnit + '/' + it.meta.origT, '元単元のスキルで記録');
assert.equal(written[0].first, undefined);

r = all.submitReviewPractice(1, [{ pid: sent.pid, h: [right] }]);
assert.equal(r.saved, 0, '同じ問題を2度記録しない');

const s2 = all.reviewPracticeItem_(all.reviewGenFromCtx_(all.rng_(4), 1, ctx), 'kid@x');
all.submitReviewPractice(1, [{ pid: s2.pid, h: [s2.ans.map(v => Number(v) + 1)], hit: true, firstTry: true }]);
assert.equal(written[0].hit, false, '画面の申告（hit）は使わない');
console.log('ok むせいげんの記録はサーバーで照合');

// 格子に出す単元名は4文字まで。復習に入る単元は shortTitle を宣言する
for (const n of unitNames()) {
  const u = all.UNIT_DEFS[n];
  if (u.isReview || u.category === 'special') continue;
  assert.ok(u.shortTitle && [...u.shortTitle].length <= 4, `${n}：shortTitle（4文字まで）がない: ${u.shortTitle}`);
  assert.equal(all.reviewShort_(u), u.shortTitle);
}
console.log('ok 単元名は4文字まで');

// 直近の成績：新しい週から全期間の25%（最低20問）まで。昔の苦手は残らない
{
  const wk = (w, n, ok) => ({ w, n, ok });
  // 全200問。昔の3週は正答率40%、直近2週は95%
  const rows = [wk('2026-09-07', 50, 20), wk('2026-09-14', 50, 20), wk('2026-09-21', 50, 20), wk('2026-11-02', 30, 29), wk('2026-11-09', 20, 19)];
  let r = all.reviewRecent_(rows);
  assert.equal(r.all, 200);
  assert.equal(r.n, 50, '直近の50問（200の25%）');
  assert.ok(r.ok / r.n >= 0.9, '昔の苦手は判定に入らない');
  // 少ない時は最低20問まで遡る
  r = all.reviewRecent_([wk('2026-10-05', 15, 3), wk('2026-10-12', 8, 8)]);
  assert.equal(r.n, 23, '最低20問に届くまで週を足す');
  // 週の並びが逆でも新しい順に足す
  r = all.reviewRecent_([wk('2026-11-09', 20, 19), wk('2026-09-07', 100, 10)]);
  assert.equal(r.n, 120);
  r = all.reviewRecent_([wk('2026-11-09', 30, 29), wk('2026-09-07', 90, 10)]);
  assert.equal(r.n, 30, '25%=30問で止まる');
}
console.log('ok 直近の成績');

// むせいげんの記録はこのTAの review_practice に週ごとに足し、成績に入る
{
  const rows = [['week', 'mail', 'skill', 'n', 'ok'],
    ['2026-12-14', 'kid@x', 'math/kuku/x2', 5, 4], ['2026-12-14', 'kid@x', 'math/kuku/x2', 3, 3],
    ['2026-12-14', 'other@x', 'math/kuku/x2', 9, 0], ['2026-12-07', 'kid@x', 'math/length/B', 2, 1]];
  const sheet = { getLastRow: () => rows.length, getRange: (r, c, n, m) => ({ getValues: () => rows.slice(r - 1, r - 1 + n).map(x => x.slice(c - 1, c - 1 + m)) }) };
  all.ss_ = () => ({ getSheetByName: () => sheet });
  const got = all.reviewPracticeRows_('kid@x').map(r => [r.w, r.sk, r.n, r.ok]).sort();
  assert.equal(JSON.stringify(got), JSON.stringify([['2026-12-07', 'math/length/B', 2, 1], ['2026-12-14', 'math/kuku/x2', 8, 7]]), '自分の行だけを週・技能でまとめる');
  assert.equal(all.rvWeekOf_(Date.UTC(2026, 11, 20, 3)), '2026-12-14', '日曜は前の月曜の週');
  assert.equal(all.rvWeekOf_(Date.UTC(2026, 11, 20, 16)), '2026-12-21', '日本時間の月曜0時から次の週');
  const st = all.reviewFactsFor_({ grade: 3, cls: '3-1' }, 'kid@x', { 'kuku:1': true });
  assert.equal(st.totalAnswers, 10, 'むせいげんの分も問題数に入る');
  const kuku = st.units.find(u => u.id === 'kuku');
  assert.equal(kuku.n, 8);
}
console.log('ok むせいげんの記録が成績に入る');
