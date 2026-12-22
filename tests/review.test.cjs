'use strict';
// 復習TA（isReview の単元）の検査。
//   - 単元ごとに配った時（同学年の単元が無い）は出題しない
//   - 出題範囲は token に入る値だけで決まり、同じ seed なら同じ問題列（採点が出題とずれない）
//   - 既習にした単元×モードだけが出る
//   - むせいげん（記録しない練習）は成績に入れない（送る口を持たない）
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

// おためし（先生が自分のアカウントで開いた時）：1つの単元に固定せず、同学年の全単元から1問ごとに選ぶ
const gq = all.reviewQueueFromCtx_(11, 1, 600, { grade: 3, pairs: [], weak: [], upcoming: [], guest: true });
assert.deepEqual([...new Set(gq.map(x => x.meta.srcUnit))].sort(), [...g3].sort(), 'おためしでも全単元が出る');
assert.ok(gq.filter((x, i) => i && x.meta.srcUnit === gq[i - 1].meta.srcUnit).length < 150, '1問ごとに選び直す');
console.log('ok おためしは全単元から');

// にがて：苦手の型に寄る
const wk = { grade: 3, pairs: [['kuku', 1], ['length', 1]], weak: ['math/length/' + all.UNIT_DEFS.length.gen(all.rng_(1), 1).t], upcoming: [] };
const lenShare = all.reviewQueueFromCtx_(9, 2, 200, wk).filter(x => x.meta.srcUnit === 'length').length;
assert.ok(lenShare > 150, 'にがてランダムは苦手の単元が中心: ' + lenShare);
console.log('ok にがてランダム');

// 先生の画面に、直しようのない「注意」を出さない
all.useUnit_('review3');
assert.deepEqual(Array.from(all.validateUnit_()), [], '3年生TAの Unit.gs の確認に指摘が無い');
console.log('ok 先生の画面の注意は0件');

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



assert.equal(typeof all.submitReviewPractice, 'undefined', 'むせいげんは記録しない');
console.log('ok むせいげんは記録しない');
