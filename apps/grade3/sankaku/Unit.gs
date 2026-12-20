/**
 * Unit.gs — 三角形（3年）
 *
 * 教科書（わくわく算数 3年下「17 三角形」）の順に、辺で見分ける → 角の大きさ → 三角形の角 と並べる。
 * どのモードも図をタップして答える（docs/ADD_UNIT.md 2章「選択肢から選ぶ問い」）。
 *
 *   ① なかまわけ      辺の長さから、二等辺三角形／正三角形／どちらでもない を選ぶ
 *   ② 角くらべ        2つの角の どちらが大きいか（おなじ も選べる）
 *   ③ 直角さがし      4つの角から 直角を選ぶ
 *   ④ いちばん        3つの角から、いちばん大きい角／いちばん小さい角を選ぶ
 *   ⑤ おなじ角        二等辺三角形で、色の付いた角と同じ大きさの角を選ぶ（ない も選べる）
 *   ⑥ ぜんぶ          ①〜⑤をまぜて出す
 *
 * ねらい（教材研究：誤概念分析・橋渡し設計。sansu リポジトリ kaku-chip の3Dプリント教具と組で使う）
 *   M1 辺が長いほど角が大きいとみる（Clements & Battista 1989 ほか、複数の研究で再現）
 *      → ② では「辺の長い角のほうが小さい」問題（型E）と「同じ角で辺だけちがう」問題（型F）を多めに出す。
 *        ④ も6割は辺の長さと角の大きさを逆にする。逆にするだけだと「辺の短いほうを選べば当たる」に
 *        すり替わるので、辺の長さと角の大きさが同じ向きの問題（型D、④の 'same'）も必ず混ぜる。
 *   M2 底辺が横の形だけを本物とみる（Burger & Shaughnessy 1986 ほか）
 *      → 三角形も角も、毎問向きを回す。細長い・平たい二等辺三角形も出す。
 *   M4 弧のしるしの大きさを角の大きさとみる → ② の型G（小さい角に大きな弧）
 *   M6 二等辺三角形で、等しい辺にはさまれた角（頂角）を底角と等しいとみる（推定） → ⑤
 *
 * 誤答したとき（2回目のまちがい）、② と ④ は figAns で「角を重ねた図」に差し替えて見せる
 * （頂点と1本の辺をそろえ、短い辺を点線でのばす。辺の長さで角の大きさが変わらないことが見える）。
 *
 * タップの問いの誤答の選択肢は誤概念ごとに意味を持たせ、tag に並びを入れる。
 * mistakes シートの「もんだい」（tag）と「こたえた値」（番号）から、どの誤りを選んだかを読める（wrongLabel）。
 *   ② tag 'E:42S-30L'   ①が42°で辺が短い、②が30°で辺が長い（S短 L長 M中。aは小さい弧、Aは大きい弧）
 *   ④ tag 'I:inv:30L-48M-64S'   inv＝辺の長さと角の大きさが逆 / same＝同じ向き
 *   ⑤ tag 'K:apex-base'  ①が頂角、②が底角（③は「ない」）
 *   ① tag 'A:6-6-4'      辺の長さ
 */

var SK_MARK = ['①', '②', '③', '④'];
var SK_INK = '#FFFFFF';     // 選ぶ対象の線
var SK_BOX = '#8C93AC';     // 選択肢の枠・三角形の輪郭以外の線
var SK_LABEL = '#C9D1E8';   // 長さの字・選択肢の字
var SK_B = '#F1B1E4';       // 重ねた図の2つめの角・色の付いた角（3年で使える もう1色：さくら）
var SK_C = '#8A6CE5';       // 重ねた図の3つめの角・2つの角の差（3年で使える もう1色：すみれ）

var SK_WRONG_ = {
  len: '辺の長い角を大きいとみる',
  lenSmall: '辺の短い角を小さいとみる',
  arc: '弧のしるしの大きい角を大きいとみる',
  apex: '頂角（等しい辺にはさまれた角）を底角と同じとみる',
  base: '頂角と底角を同じとみる',
  equi: '正三角形を二等辺三角形とだけみる',
  iso: '二等辺三角形を見落とす',
  none: '辺の長さを読まずに形で決める'
};

var UNIT_DEFS = UNIT_DEFS || {};
UNIT_DEFS['sankaku'] = {
  id: 'sankaku',
  grade: 3,
  title: '三角形 タイムアタック！',
  teacherTitle: '三角形 設定・分析',

  units: {},

  modes: [
    { id: 1, name: 'なかまわけ', desc: '辺の長さから 二等辺三角形／正三角形／どちらでもない（タップ）' },
    { id: 2, name: '角くらべ', desc: '2つの角の どちらが大きい？（タップ。辺の長い角のほうが小さい問題を多めに出す）' },
    { id: 3, name: '直角さがし', desc: '4つの角から 直角を選ぶ（タップ）' },
    { id: 4, name: 'いちばん', desc: '3つの角から いちばん大きい／小さい角（タップ）' },
    { id: 5, name: 'おなじ角', desc: '二等辺三角形で 色の角と同じ大きさの角（タップ）' },
    { id: 6, name: 'ぜんぶ', desc: '①〜⑤をまぜて出す' }
  ],

  types: {
    A: '二等辺三角形', B: '正三角形', C: 'どちらでもない',
    D: '角くらべ 辺も大', E: '角くらべ 辺は小', F: '角くらべ おなじ', G: '角くらべ 弧',
    H: '直角さがし',
    I: 'いちばん大きい', J: 'いちばん小さい',
    K: 'おなじ角 底角', L: 'おなじ角 頂角'
  },

  digitCap: {
    A: { '': 1 }, B: { '': 1 }, C: { '': 1 }, D: { '': 1 }, E: { '': 1 }, F: { '': 1 }, G: { '': 1 },
    H: { '': 1 }, I: { '': 1 }, J: { '': 1 }, K: { '': 1 }, L: { '': 1 }
  },

  tips: '角くらべ（D〜G）は、辺の長い角のほうが小さい問題（E）と、同じ角で辺だけちがう問題（F）の正答率・時間が' +
        '辺も大きい問題（D）より大きく落ちる児童が「辺が長いほど角が大きい」と見ている可能性が高い。' +
        'mistakes シートの「もんだい」は選択肢の並び（例 E:42S-30L ＝①42°短い辺、②30°長い辺）で、' +
        '「こたえた値」が2なら長い辺の②を選んだ、と読む。教師画面の抜け一覧には誤概念の名前で出る。' +
        '4年の分度器の読みちがい（内側と外側の目盛り）は、角の大きさの見当がつかないと気づけない。直角さがし（H）が遅い児童は先に手当てする。',

  wrongLabel: function (t, tag, want, got) {
    var g = Number(got);
    var parts = String(tag).split(':');
    if (/^[DEFG]$/.test(t)) {
      var tk = (parts[1] || '').split('-'), mine = g === 1 || g === 2 ? tk[g - 1] || '' : '';
      if (t === 'F') return /L/.test(mine) ? SK_WRONG_.len : '';
      if (t === 'G') return /A/.test(mine) ? SK_WRONG_.arc : '';
      if (t === 'E') return /L/.test(mine) ? SK_WRONG_.len : '';
      return '';
    }
    if (t === 'I' || t === 'J') {
      var list = (parts[2] || '').split('-'), pick = list[g - 1] || '';
      if (t === 'I' && /L/.test(pick)) return SK_WRONG_.len;
      if (t === 'J' && /S/.test(pick)) return SK_WRONG_.lenSmall;
      return '';
    }
    if (t === 'K') {
      var kk = (parts[1] || '').split('-');
      return kk[g - 1] === 'apex' ? SK_WRONG_.apex : '';
    }
    if (t === 'L') return g === 1 || g === 2 ? SK_WRONG_.base : '';
    if (t === 'B' && g === 1) return SK_WRONG_.equi;
    if (t === 'A' && g === 3) return SK_WRONG_.iso;
    if (t === 'C' && g === 1) return SK_WRONG_.none;
    return '';
  },

  gen: function (rand, mode) {
    switch (mode) {
      case 1: return skSort_(rand);
      case 2: return skCompare_(rand);
      case 3: return skRight_(rand);
      case 4: return skExtreme_(rand);
      case 5: return skSame_(rand);
      case 6: return UNIT_DEFS['sankaku'].gen(rand, ri_(rand, 1, 5));
    }
    throw new Error('mode ' + mode);
  }
};

/* ============================================================
 *  図の部品（SVG 文字列）
 * ============================================================ */

function skR_(x) { return Math.round(x); }

/** rand で並べ替える（Math.random を使うとサーバーの再採点と食い違う） */
function skShuffle_(rand, arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(rand() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function skSvg_(w, h, body) {
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" ' +
         'font-family="sans-serif" font-weight="800">' + body + '</svg>';
}
function skText_(x, y, s, size, fill, cls) {
  return '<text x="' + skR_(x) + '" y="' + skR_(y) + '" font-size="' + (size || 30) + '" fill="' + (fill || SK_LABEL) +
         '" text-anchor="middle" dominant-baseline="middle"' + (cls ? ' class="' + cls + '"' : '') + '>' + s + '</text>';
}
function skLine_(p, q, color, w, dash) {
  return '<line x1="' + skR_(p[0]) + '" y1="' + skR_(p[1]) + '" x2="' + skR_(q[0]) + '" y2="' + skR_(q[1]) +
         '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' +
         (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
}
/** 選択肢の枠。透明の塗りでタップの範囲を取る（docs/ADD_UNIT.md 2章） */
function skBox_(x, y, w, h) {
  return '<rect class="pkb" x="' + skR_(x) + '" y="' + skR_(y) + '" width="' + skR_(w) + '" height="' + skR_(h) +
         '" rx="6" fill="#000" fill-opacity="0" stroke="' + SK_BOX + '" stroke-width="3"/>';
}

/** 向き d 度（右が0、反時計回りが正）の単位ベクトル。画面は y が下向き */
function skDir_(d) { var r = d * Math.PI / 180; return [Math.cos(r), -Math.sin(r)]; }
function skAdd_(v, d, L) { var u = skDir_(d); return [v[0] + u[0] * L, v[1] + u[1] * L]; }

/**
 * 角 an = { deg: 開き, rot: 1本目の辺の向き, len: 辺の長さ, arc: 弧の半径（任意） }。
 * 頂点からの相対で、2本の辺の先と（あれば）弧の中ほどを含む枠を返す。
 */
function skExtent_(an) {
  var b = skAdd_([0, 0], an.rot, an.len), u = skAdd_([0, 0], an.rot + an.deg, an.len);
  var xs = [0, b[0], u[0]], ys = [0, b[1], u[1]];
  if (an.arc) { var m = skAdd_([0, 0], an.rot + an.deg / 2, an.arc); xs.push(m[0]); ys.push(m[1]); }
  return { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys) };
}
/**
 * 角を枠 (bx,by,bw,bh) の中央に置く頂点の位置。入らなければ辺を縮める（短い・長いの比は保つ）。
 * grow を付けると、枠いっぱいまで大きくもする（重ねた図）
 */
function skFit_(an, bx, by, bw, bh, grow) {
  var e = skExtent_(an), k = Math.min(bw / (e.x1 - e.x0 || 1), bh / (e.y1 - e.y0 || 1));
  if (!grow) k = Math.min(1, k);
  if (k !== 1) { an.len *= k; if (an.arc) an.arc *= k; e = skExtent_(an); }
  return [bx + bw / 2 - (e.x0 + e.x1) / 2, by + bh / 2 - (e.y0 + e.y1) / 2];
}
function skArc_(v, r, from, to, color, w) {
  var s = skAdd_(v, from, r), e = skAdd_(v, to, r);
  return '<path d="M ' + skR_(s[0]) + ' ' + skR_(s[1]) + ' A ' + skR_(r) + ' ' + skR_(r) + ' 0 ' + (to - from > 180 ? 1 : 0) +
         ' 0 ' + skR_(e[0]) + ' ' + skR_(e[1]) + '" fill="none" stroke="' + color + '" stroke-width="' + w + '"/>';
}
/** 角を描く。ext を渡すと、辺を ext の長さまで点線でのばす（重ねた図） */
function skAngle_(an, v, color, ext) {
  var s = '', ends = [an.rot, an.rot + an.deg];
  ends.forEach(function (d) {
    var p = skAdd_(v, d, an.len);
    if (ext && ext > an.len + 4) s += skLine_(p, skAdd_(v, d, ext), color, 4, '10 10');
    s += skLine_(v, p, color, 7);
  });
  if (an.arc) s += skArc_(v, an.arc, an.rot, an.rot + an.deg, color, 4);
  return s + '<circle cx="' + skR_(v[0]) + '" cy="' + skR_(v[1]) + '" r="6" fill="' + color + '"/>';
}

/* ============================================================
 *  ② 角くらべ
 * ============================================================ */

var SK_LEN = { L: 230, M: 170, S: 92 };

/**
 * 10問あたり E4・F2・G2・D2。辺の長さがちがう問題（E・F）を6割にする。
 * D（辺も大きい）を必ず混ぜるのは、「辺の短いほうを選べば当たる」という逆の近道を塞ぐため。
 */
function skCompare_(rand) {
  var r = rand(), t = r < 0.4 ? 'E' : r < 0.6 ? 'F' : r < 0.8 ? 'G' : 'D';
  var small = ri_(rand, 25, 115), big = small + ri_(rand, 14, 24);
  if (t === 'F') big = small = ri_(rand, 30, 130);
  var x, y;   // x＝大きい（F では1つめ）、y＝小さい
  if (t === 'D') { x = { deg: big, len: SK_LEN.L, c: 'L' }; y = { deg: small, len: SK_LEN.S, c: 'S' }; }
  else if (t === 'E' || t === 'F') { x = { deg: big, len: SK_LEN.S, c: 'S' }; y = { deg: small, len: SK_LEN.L, c: 'L' }; }
  else { x = { deg: big, len: SK_LEN.M, c: 'Ma', arc: 34 }; y = { deg: small, len: SK_LEN.M, c: 'MA', arc: 100 }; }
  var bigFirst = rand() < 0.5;
  var A = bigFirst ? x : y, B = bigFirst ? y : x;
  // 向き：半分の問題で片方を回す（底辺が横でない角も角）
  A.rot = 0; B.rot = 0;
  if (rand() < 0.5) (rand() < 0.5 ? A : B).rot = ri_(rand, -35, 55);
  var ans = t === 'F' ? 3 : (bigFirst ? 1 : 2);

  var W = 1000, H = 450, PW = 460, PH = 330, body = '';
  [A, B].forEach(function (an, i) {
    var bx = i === 0 ? 10 : W - 10 - PW, v = skFit_(an, bx + 30, 60, PW - 60, PH - 80);
    body += '<g data-pick="' + (i + 1) + '">' + skBox_(bx, 10, PW, PH) +
            skText_(bx + 30, 40, SK_MARK[i], 32) + skAngle_(an, v, SK_INK) + '</g>';
  });
  body += '<g data-pick="3">' + skBox_(W / 2 - 120, 360, 240, 80) +
          skText_(W / 2 - 80, 400, SK_MARK[2], 32) + skText_(W / 2 + 20, 400, 'おなじ', 34, SK_LABEL, 'pkv') + '</g>';

  return {
    t: t, q: ['大きいのは', 'どっち？'], f: [''], ans: { '': ans },
    tag: t + ':' + A.deg + A.c + '-' + B.deg + B.c,
    fig: skSvg_(W, H, body),
    figAns: skOverlay_([A, B], [SK_INK, SK_B], t === 'F' ? 'かさねると おなじ 大きさ' : 'かさねると ' + SK_MARK[ans - 1] + ' が 大きい', W, H)
  };
}

/**
 * 重ねた図（誤答で正答を見せる間だけ出す）。頂点と1本目の辺の向きをそろえ、
 * 辺を一番長い辺と同じ長さまで点線でのばす。2つの角なら差を塗る。
 */
function skOverlay_(list, colors, caption, W, H) {
  var rot = list[0].rot, L = 0;
  var al = list.map(function (an) { L = Math.max(L, an.len); return { deg: an.deg, rot: rot, len: an.len }; });
  var big = { deg: Math.max.apply(null, al.map(function (a) { return a.deg; })), rot: rot, len: L + 40 };
  var v = skFit_(big, W / 2 - 300, 90, 600, H - 120, true), k = big.len / (L + 40);
  var body = skText_(W / 2, 36, caption, 34, SK_LABEL);
  if (list.length === 2 && al[0].deg !== al[1].deg) {
    var lo = Math.min(al[0].deg, al[1].deg), hi = Math.max(al[0].deg, al[1].deg), R = L * k;
    var s = skAdd_(v, rot + lo, R), e = skAdd_(v, rot + hi, R);
    body += '<path d="M ' + skR_(v[0]) + ' ' + skR_(v[1]) + ' L ' + skR_(s[0]) + ' ' + skR_(s[1]) + ' A ' + skR_(R) + ' ' + skR_(R) +
            ' 0 0 0 ' + skR_(e[0]) + ' ' + skR_(e[1]) + ' Z" fill="' + SK_C + '" fill-opacity=".45"/>';
  }
  // 大きい角から描き、小さい角が上に乗る（1本目の辺が重なるので、上の色が見える）。
  // 同じ大きさなら辺の長い角を先に描き、短い角の線と点線ののびが上に見えるようにする
  var order = al.map(function (a, i) { return i; }).sort(function (a, b) { return al[b].deg - al[a].deg || al[b].len - al[a].len; });
  var used = {};
  order.forEach(function (i) {
    var an = { deg: al[i].deg, rot: rot, len: al[i].len * k };
    body += skAngle_(an, v, colors[i], L * k);
    // 番号は辺の先。同じ大きさの角は番号が重なるので、横にずらして並べる
    var tip = skAdd_(v, rot + an.deg, L * k + 32), n = used[an.deg] || 0;
    used[an.deg] = n + 1;
    body += skText_(tip[0] + n * 40, tip[1], SK_MARK[i], 32, colors[i]);
  });
  return skSvg_(W, H, body);
}

/* ============================================================
 *  ③ 直角さがし
 * ============================================================ */

function skRight_(rand) {
  var others = skShuffle_(rand, [60, 68, 76, 104, 112, 120]).slice(0, 3);
  var degs = skShuffle_(rand, [90].concat(others));
  var W = 1000, H = 280, PW = 232, body = '';
  degs.forEach(function (d, i) {
    var an = { deg: d, rot: ri_(rand, 0, 23) * 15 + ri_(rand, -6, 6), len: ri_(rand, 70, 120) };
    var bx = 14 + i * (PW + 14), v = skFit_(an, bx + 25, 55, PW - 50, H - 80);
    body += '<g data-pick="' + (i + 1) + '">' + skBox_(bx, 10, PW, H - 20) +
            skText_(bx + 26, 38, SK_MARK[i], 30) + skAngle_(an, v, SK_INK) + '</g>';
  });
  return {
    t: 'H', q: ['直角は', 'どれ？'], f: [''], ans: { '': degs.indexOf(90) + 1 },
    tag: 'H:' + degs.join('-'),
    fig: skSvg_(W, H, body)
  };
}

/* ============================================================
 *  ④ いちばん大きい／小さい
 * ============================================================ */

function skExtreme_(rand) {
  var t = rand() < 0.5 ? 'I' : 'J';
  var a = ri_(rand, 25, 95), b = a + ri_(rand, 14, 22), c = b + ri_(rand, 14, 22);
  var inv = rand() < 0.6;
  // inv：大きい角ほど辺が短い（辺の長さで判断すると外れる）。same：大きい角ほど辺が長い
  var lens = inv ? [['L', 220], ['M', 150], ['S', 88]] : [['S', 88], ['M', 150], ['L', 220]];
  var base = [a, b, c].map(function (d, i) { return { deg: d, c: lens[i][0], len: lens[i][1] }; });
  var list = skShuffle_(rand, base);
  list.forEach(function (an) { an.rot = rand() < 0.4 ? ri_(rand, -30, 40) : 0; });
  var target = t === 'I' ? c : a;
  var ans = list.map(function (an) { return an.deg; }).indexOf(target) + 1;

  var W = 1000, H = 330, PW = 320, body = '';
  list.forEach(function (an, i) {
    var bx = 10 + i * (PW + 10), v = skFit_(an, bx + 25, 55, PW - 50, H - 80);
    body += '<g data-pick="' + (i + 1) + '">' + skBox_(bx, 10, PW, H - 20) +
            skText_(bx + 26, 40, SK_MARK[i], 32) + skAngle_(an, v, SK_INK) + '</g>';
  });
  var cap = 'かさねると ' + SK_MARK[ans - 1] + ' が いちばん' + (t === 'I' ? '大きい' : '小さい');
  return {
    t: t, q: ['いちばん ' + (t === 'I' ? '大きい' : '小さい') + ' 角は', 'どれ？'], f: [''], ans: { '': ans },
    tag: t + ':' + (inv ? 'inv' : 'same') + ':' + list.map(function (an) { return an.deg + an.c; }).join('-'),
    fig: skSvg_(W, H, body),
    figAns: skOverlay_(list, [SK_INK, SK_B, SK_C], cap, W, 420)
  };
}

/* ============================================================
 *  三角形の部品（① ⑤）
 * ============================================================ */

/**
 * 3辺 a（底辺）, b, c の三角形の頂点（底辺の左端を原点、上向き）を、回して枠に入れる。
 * 返す pts は画面の座標（y が下向き）。px は 1cm あたりの画素。
 */
function skTri_(a, b, c, rotDeg, bx, by, bw, bh) {
  var x = (a * a + b * b - c * c) / (2 * a), h = Math.sqrt(Math.max(0, b * b - x * x));
  var raw = [[0, 0], [a, 0], [x, h]];   // 左下・右下・上（上は辺 b の先）
  var th = rotDeg * Math.PI / 180, cs = Math.cos(th), sn = Math.sin(th);
  var rp = raw.map(function (p) { return [p[0] * cs - p[1] * sn, -(p[0] * sn + p[1] * cs)]; });
  var xs = rp.map(function (p) { return p[0]; }), ys = rp.map(function (p) { return p[1]; });
  var w = Math.max.apply(null, xs) - Math.min.apply(null, xs), hh = Math.max.apply(null, ys) - Math.min.apply(null, ys);
  var px = Math.min(bw / w, bh / hh);
  var ox = bx + bw / 2 - px * (Math.max.apply(null, xs) + Math.min.apply(null, xs)) / 2;
  var oy = by + bh / 2 - px * (Math.max.apply(null, ys) + Math.min.apply(null, ys)) / 2;
  return rp.map(function (p) { return [ox + p[0] * px, oy + p[1] * px]; });
}
function skPoly_(pts) {
  return '<polygon points="' + pts.map(function (p) { return skR_(p[0]) + ',' + skR_(p[1]); }).join(' ') +
         '" fill="none" stroke="' + SK_INK + '" stroke-width="6" stroke-linejoin="round"/>';
}
/** 辺 p→q の外側に長さを書く（三角形の重心から離れる向き） */
function skSideLabel_(p, q, g, s) {
  var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = mx - g[0], dy = my - g[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
  return skText_(mx + dx / L * 40, my + dy / L * 34, s, 30);
}
function skCentroid_(pts) { return [(pts[0][0] + pts[1][0] + pts[2][0]) / 3, (pts[0][1] + pts[1][1] + pts[2][1]) / 3]; }
/** 頂点 i の内角の向き（2本の辺の向き）を返す */
function skCorner_(pts, i) {
  var v = pts[i], p = pts[(i + 1) % 3], q = pts[(i + 2) % 3];
  var a1 = Math.atan2(-(p[1] - v[1]), p[0] - v[0]) * 180 / Math.PI, a2 = Math.atan2(-(q[1] - v[1]), q[0] - v[0]) * 180 / Math.PI;
  var d = ((a2 - a1) % 360 + 360) % 360;
  return d <= 180 ? { from: a1, deg: d } : { from: a2, deg: 360 - d };
}

/* ============================================================
 *  ① なかまわけ
 * ============================================================ */

/**
 * 型A 二等辺三角形（細長い・平たいも出す）／型B 正三角形／型C どちらでもない（2辺の差が1cmの近い形も出す）。
 * 辺の長さは図に書く（3年は辺の長さを調べて見分ける）。図は長さに比例させて描き、毎問回す。
 */
function skSort_(rand) {
  var r = rand(), t = r < 0.45 ? 'A' : r < 0.7 ? 'B' : 'C', s;
  if (t === 'A') {
    var leg = ri_(rand, 4, 9), base = ri_(rand, 2, Math.min(12, leg * 2 - 1) - 1);
    if (base >= leg) base++;   // leg と同じ長さを飛ばす（正三角形にしない）
    s = [base, leg, leg];
  } else if (t === 'B') {
    var e = ri_(rand, 3, 9); s = [e, e, e];
  } else {
    // くり返しで引き直さずに作る（rand が同じ値を返し続けても止まらないように）。
    // 一番短い辺 p、差 d1・d2 を足して 3辺を決める。p＋(p＋d1) > p＋d1＋d2 となるよう d2 < p にする
    var p0 = ri_(rand, 3, 7), d1 = ri_(rand, 1, 3), d2 = ri_(rand, 1, Math.min(3, p0 - 1));
    s = skShuffle_(rand, [p0, p0 + d1, p0 + d1 + d2]);
  }
  // 等しい2辺の位置を毎問変える（底辺が横・頂点が上の典型図に固定しない）
  var k = ri_(rand, 0, 2), sides = [s[k], s[(k + 1) % 3], s[(k + 2) % 3]];
  var pts = skTri_(sides[0], sides[1], sides[2], ri_(rand, 0, 359), 230, 55, 540, 230);
  var g = skCentroid_(pts);
  // pts[0]→pts[1] が辺 a、pts[0]→pts[2] が辺 b、pts[1]→pts[2] が辺 c
  var body = skPoly_(pts) +
    skSideLabel_(pts[0], pts[1], g, sides[0] + 'cm') +
    skSideLabel_(pts[0], pts[2], g, sides[1] + 'cm') +
    skSideLabel_(pts[1], pts[2], g, sides[2] + 'cm');
  var W = 1000, y = 350, bw = 300, bh = 90, gap = 25, x = (W - 3 * bw - 2 * gap) / 2;
  var labels = [['二等辺三角形', true], ['正三角形', false], ['どちらでもない', false]];
  labels.forEach(function (lb, i) {
    var cx = x + bw / 2 + 18;
    body += '<g data-pick="' + (i + 1) + '">' + skBox_(x, y, bw, bh) + skText_(x + 26, y + bh / 2, SK_MARK[i], 30) +
            skText_(cx, y + bh / 2 + 6, lb[0], i === 2 ? 30 : 32, SK_LABEL, 'pkv') +
            // 「辺」は4年の漢字なので ふりがなを付ける（6字の3字めの上）
            (lb[1] ? skText_(cx - 16, y + bh / 2 - 26, 'へん', 14, SK_LABEL) : '') + '</g>';
    x += bw + gap;
  });
  return {
    t: t, q: ['この 三角形は', 'どれ？'], f: [''], ans: { '': { A: 1, B: 2, C: 3 }[t] },
    tag: t + ':' + sides.join('-'),
    fig: skSvg_(W, y + bh + 10, body)
  };
}

/* ============================================================
 *  ⑤ おなじ角
 * ============================================================ */

/**
 * 二等辺三角形の1つの角に色を付け、同じ大きさの角を選ぶ。①② は残りの2つの角、③ は「ない」。
 * 型K：色の角が底角 → もう1つの底角。型L：色の角が頂角 → ない。
 * 等しい2辺の長さを書く（どの角が等しいかは、辺から読む）。
 */
function skSame_(rand) {
  var t = rand() < 0.65 ? 'K' : 'L';
  // 底辺は等しい辺の6割以上（底角どうしが近すぎると、タップの四角が小さくなる）
  var leg = ri_(rand, 4, 9), base = ri_(rand, Math.ceil(leg * 0.6), Math.min(12, leg * 2 - 2) - 1);
  if (base >= leg) base++;
  // 頂点の並び：0 底辺の左、1 底辺の右、2 頂点（頂角）
  var pts = skTri_(base, leg, leg, ri_(rand, 0, 359), 90, 60, 500, 240);
  var g = skCentroid_(pts);
  var marked = t === 'K' ? ri_(rand, 0, 1) : 2;
  var rest = skShuffle_(rand, [0, 1, 2].filter(function (i) { return i !== marked; }));
  var right = t === 'K' ? 1 - marked : -1;
  var ans = right < 0 ? 3 : rest.indexOf(right) + 1;

  var body = skPoly_(pts) +
    skSideLabel_(pts[0], pts[1], g, base + 'cm') +
    skSideLabel_(pts[0], pts[2], g, leg + 'cm') +
    skSideLabel_(pts[1], pts[2], g, leg + 'cm');
  var mk = skCorner_(pts, marked);
  var R = 46, s0 = skAdd_(pts[marked], mk.from, R), e0 = skAdd_(pts[marked], mk.from + mk.deg, R);
  body += '<path d="M ' + skR_(pts[marked][0]) + ' ' + skR_(pts[marked][1]) + ' L ' + skR_(s0[0]) + ' ' + skR_(s0[1]) +
          ' A ' + R + ' ' + R + ' 0 0 0 ' + skR_(e0[0]) + ' ' + skR_(e0[1]) + ' Z" fill="' + SK_B + '" fill-opacity=".85"/>';
  // 角のまわりの四角（タップの範囲）。細長い形で2つの四角が重ならないよう、頂点の間の距離で大きさを決める
  var cs = rest.map(function (vi) {
    var v = pts[vi], dx = v[0] - g[0], dy = v[1] - g[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
    return { v: v, ux: dx / L, uy: dy / L, cx: v[0] - dx / L * 18, cy: v[1] - dy / L * 18 };
  });
  var half = Math.min(55, Math.max(Math.abs(cs[0].cx - cs[1].cx), Math.abs(cs[0].cy - cs[1].cy)) / 2 - 4);
  cs.forEach(function (c, i) {
    var dx = c.ux, dy = c.uy;
    body += '<g data-pick="' + (i + 1) + '">' + skBox_(c.cx - half, c.cy - half, half * 2, half * 2) +
            // 番号は四角の中の、三角形から遠い側の角に置く（辺は頂点から内側へのびるので、外側の角はあいている）
            skText_(c.cx + (dx < 0 ? -1 : 1) * (half - 19), c.cy + (dy < 0 ? -1 : 1) * (half - 19), SK_MARK[i], 26) + '</g>';
  });
  var W = 1000;
  body += '<g data-pick="3">' + skBox_(W - 240, 140, 200, 80) + skText_(W - 206, 180, SK_MARK[2], 30) +
          skText_(W - 126, 180, 'ない', 34, SK_LABEL, 'pkv') + '</g>';
  return {
    t: t, q: ['いろの 角と おなじ', '大きさの 角は？'], f: [''], ans: { '': ans },
    tag: t + ':' + rest.map(function (vi) { return vi === 2 ? 'apex' : 'base'; }).join('-'),
    fig: skSvg_(W, 360, body)
  };
}

var UNIT = UNIT || UNIT_DEFS['sankaku'];   // 単元が1つだけのプロジェクトでは、この単元が UNIT になる
