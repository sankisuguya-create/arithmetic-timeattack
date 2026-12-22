/**
 * Unit.gs — 3年生タイムアタック（既習単元の完全ランダム / にがてランダム）
 *
 * 同学年の非review単元を Core.gs が UNIT_DEFS から自動検出して束ねるため、
 * 新しい3年単元を追加してもこのファイルを変える必要はない。
 * どの単元・モードを「既習」とするかは教師画面（review_learned）でクラスごとに設定する（既定はすべて OFF）。
 */

var UNIT_DEFS = UNIT_DEFS || {};
UNIT_DEFS['review3'] = {
  id: 'review3',
  grade: 3,
  title: '3年生 タイムアタック！',
  titleRuby: ['3', ['年生', 'ねんせい']],
  teacherTitle: '3年生TA 設定・分析',
  isReview: true,

  defaults: {
    limit_sec: 180,
    floor_on: 0,   // 背景の床は使わない（段ボールの廊下の背景を描く）
    floor_per_answer: 0.75
  },

  units: {},
  digitCap: { review_fallback: { '': 2 } },   // 契約検査の1問ぶん（児童に出る問題は、元の単元の宣言を使う）
  scale: {},
  glyph: {},
  slotColor: {},

  modes: [
    { id: 1, name: 'ぜんぶランダム', desc: 'ならった もんだいを ごちゃまぜに 3ぷん！' },
    { id: 2, name: 'にがてランダム', desc: 'にがてな もんだいを ちゅうしんに 3ぷん！' }
  ],

  /** 動的に同学年の既習単元の型を使う。単体ロード時・契約検査用の最小定義 */
  types: {
    review_fallback: '3年生TA'
  },

  tips:
    '<b>3年生TA</b>：同じ学年の既習単元から完全ランダム（モード1）または苦手中心（モード2）で出題します。<br>' +
    '・新しい単元が追加されると、「既習の単元・モード」の表に自動で並びます（既定はOFF）。<br>' +
    '・1問ごとに元の単元のスキル（<code>math/&lt;単元&gt;/&lt;型&gt;</code>）として学習BASEに記録されます。<br>' +
    '・むせいげんは記録しません（本だなの成績にも入りません）。',

  /**
   * 出題の正本は Core.gs の reviewGenFromCtx_（isReview の単元はそちらを通る）。
   * これは契約検査と単体読込用の決まった1問で、児童には出ない。
   * 単元ごとに配ったプロジェクトでは同学年の単元が無いので、3年生TAは出題しない（まとめた版 dist/multi でだけ動く）。
   */
  gen: function (rand, mode) {
    var a = 2 + Math.floor(rand() * 8);
    var b = 2 + Math.floor(rand() * 8);
    return {
      q: [a, '×', b, '=', { f: '' }],
      f: [''],
      ans: { '': a * b },
      t: 'review_fallback',
      tag: 'fb:' + a + 'x' + b
    };
  }
};

// 単元が1つだけのプロジェクト用
var UNIT = UNIT_DEFS['review3'];
