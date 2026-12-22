// 生成物：common/index.html から tools/bundle/build.cjs が作る（直接直さない）。学習BASE の中の児童の画面
'use strict';
(function () { var st = document.createElement("style"); st.textContent = "\n/* 待ちの表示：点を0〜3個で回す（正本は - の skills/ui-layout/SKILL.md「待ちの表示」） */\n.ldots{display:inline-block;width:1.6em;text-align:left}\n.ldots::after{content:'';animation:ldots 1.2s steps(1,end) infinite}\n@keyframes ldots{0%{content:''}25%{content:'.'}50%{content:'..'}75%{content:'...'}}\n@media (prefers-reduced-motion:reduce){.ldots::after{animation:none;content:'...'}}\n\n:root{\n  --paper:#F7F7F4; --ink:#101728; --chalk:#FFFFFF;\n  /* --acc は学年の進みの色、--q は「？」の印の色。boot で Core.gs から上書きする（既定は3年） */\n  --acc:#35D0A5; --alert:#FF1A30; --q:#F1B1E4;\n  --mute:#9AA0B0; --line:#DFDFD8;\n}\n*{margin:0;padding:0;box-sizing:border-box}\nhtml,body{height:100%;overflow:hidden}\nbody{\n  background:var(--paper); color:var(--ink);\n  font-family:system-ui,-apple-system,\"Noto Sans JP\",\"Hiragino Sans\",sans-serif;\n  font-variant-numeric:tabular-nums; -webkit-font-smoothing:antialiased;\n  user-select:none;\n}\n.screen{position:absolute;inset:0;display:none;flex-direction:column}\n.screen.on{display:flex}\n\n/* ---------- 開始 ---------- */\n/* isolation で重なりの基準を #start に閉じ、背景の床（z-index:-1）を中身の後ろに置く */\n#start{align-items:center;justify-content:center;gap:1.4rem;padding:1.3rem;isolation:isolate}\n/* 背景の床（成長する図形）。描くのは状態が変わった時だけ。操作は受け取らない */\n.floorcv{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}\n.floorcv[hidden]{display:none}\n/* 床の広がりを見返すボタン。左下の隅に1つだけ。床が少しでも育っている時だけ出る */\n#floorReplay{position:absolute;left:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));width:44px;height:44px;\n  border-radius:50%;border:1.5px solid var(--line);background:rgba(255,255,255,.85);color:var(--ink);padding:0;\n  display:flex;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation}\n#floorReplay[hidden]{display:none}\n#floorReplay:focus-visible{outline:2px solid var(--ink);outline-offset:2px}\n#floorReplay svg{width:18px;height:18px;margin-left:2px}\n.apptitle{font-size:clamp(1.3rem,4.5vw,1.9rem);font-weight:800;letter-spacing:.02em}\n.apptitle rt{font-size:.45em;font-weight:700;letter-spacing:0}\n.timelede{font-size:clamp(1.5rem,5.5vw,2.3rem);font-weight:800;color:var(--acc);margin-top:-.6rem}\n.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.85rem;width:min(760px,96vw)}\n/* モード名は必ず1段に収める。折り返すと、どのモードを選んでいるかが読み取りにくい。\n   そのために上段＝番号＋モード名、下段＝記号とベストの2段組にしてある。 */\n.card{background:#fff;border:1.5px solid var(--line);border-radius:14px;\n  padding:.85rem 1.1rem;display:block;transition:border-color .12s;cursor:pointer}\n.card:hover{border-color:var(--ink)}\n.card .top{display:flex;align-items:center;gap:.75rem}\n.card .k{font-size:1.05rem;font-weight:800;color:#fff;background:var(--ink);\n  width:1.9rem;height:1.9rem;border-radius:7px;display:flex;align-items:center;\n  justify-content:center;flex:0 0 auto}\n.card .t{font-size:1.18rem;font-weight:800;line-height:1.2;white-space:nowrap;\n  overflow:hidden;text-overflow:ellipsis}\n.card .bot{display:flex;align-items:flex-end;gap:.5rem;margin-top:.35rem;\n  padding-left:2.65rem;min-height:1.6rem}\n/* 学級内＝絵文字のメダル、個人内＝ミントの★n。記号の種類で区別する */\n.card .medal{font-size:1.25rem;line-height:1.2}\n.card .star{font-size:.9rem;font-weight:800;color:var(--acc);line-height:1.4;\n  letter-spacing:.02em;white-space:nowrap}\n.pbest{font-size:.62rem;color:var(--mute);font-weight:700;margin-top:.2rem}\n.card .hsbox{margin-left:auto;display:flex;align-items:baseline;gap:.35rem}\n.card .hs{font-size:1.7rem;font-weight:800;line-height:1}\n.card .hs.none{color:var(--line)}\n.card .hslbl{font-size:.58rem;color:var(--mute);letter-spacing:.08em;font-weight:700}\n/* 順次開放でまだ届いていないモード。消さずに薄く出す\n   （順序が見えないと「順番にやる」こと自体が伝わらない）。\n   教師が非公開にしたモードはそもそも一覧に出さない。 */\n.card.locked{opacity:.5;background:#F7F8FA;cursor:default}\n.card.locked .k{background:var(--line)}\n.card .lock{font-size:.72rem;color:var(--mute);font-weight:700;line-height:1.3}\n.hint{font-size:.88rem;color:var(--mute);font-weight:600}\n/* 教師だけに出る導線。児童の画面の主役ではないので、小さく端に置く */\n.tline{font-size:.78rem}\n.tline a{color:var(--mute);font-weight:700;text-decoration:none;\n  border-bottom:1.5px dotted var(--line);padding-bottom:.1rem}\n.tline a:hover{color:var(--ink)}\n/* 公開されたモードが0件のとき。読み込み中と見分けがつく大きさで出す */\n.empty{grid-column:1/-1;background:#fff;border:1.5px dashed var(--line);border-radius:14px;\n  padding:1.6rem 1.2rem;text-align:center;font-size:1.05rem;font-weight:700;line-height:1.9}\n.tap{cursor:pointer;padding:.35rem .6rem;border-radius:8px;display:inline-block}\n.tap:hover{background:#EDEDE8;color:var(--ink)}\n.prow{width:min(620px,94vw);border-top:1.5px dashed var(--line);padding-top:1.1rem;\n  display:flex;justify-content:center;gap:1.2rem;flex-wrap:wrap}\n.pbtn{display:flex;align-items:center;gap:.7rem;background:none;border:none;\n  cursor:pointer;font:inherit;color:var(--ink);padding:.3rem .6rem;border-radius:10px}\n.pbtn:hover{background:#EDEDE8}\n.pbtn .k{font-size:.92rem;font-weight:800;color:var(--mute);background:#E7E7E1;\n  width:1.7rem;height:1.7rem;border-radius:6px;display:flex;align-items:center;justify-content:center}\n.pbtn .t{font-size:1rem;font-weight:800}\n.pbtn .s{font-size:.72rem;color:var(--mute);font-weight:600}\n\n/* ---------- 選択画面 ---------- */\n.pick{align-items:center;justify-content:center;gap:1.3rem;padding:1.3rem}\n.picktitle{font-size:1.15rem;font-weight:800}\n.opgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:.85rem;width:min(460px,92vw)}\n.timegrid{display:grid;grid-template-columns:repeat(2,1fr);gap:.85rem;width:min(420px,90vw)}\n.timecard{background:#fff;border:1.5px solid var(--line);border-radius:14px;\n  padding:1.2rem 1rem;text-align:center;cursor:pointer;transition:border-color .12s}\n.timecard:hover{border-color:var(--ink)}\n.timecard .k{display:inline-flex;align-items:center;justify-content:center;\n  width:1.7rem;height:1.7rem;border-radius:6px;background:var(--ink);color:#fff;\n  font-size:.95rem;font-weight:800;margin-bottom:.55rem}\n.timecard .t{font-size:1.12rem;font-weight:800}\n.timecard .s{font-size:.75rem;color:var(--mute);font-weight:600;margin-top:.15rem}\n.szbtn{background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:.7rem;\n  text-align:center;font-size:1.05rem;font-weight:800;cursor:pointer;transition:border-color .12s}\n.szbtn:hover{border-color:var(--ink)}\n.szbtn .k2{display:inline-flex;align-items:center;justify-content:center;width:1.4rem;height:1.4rem;\n  border-radius:5px;background:#E7E7E1;color:var(--mute);font-size:.78rem;margin-right:.45rem}\n\n/* ---------- プレイ ---------- */\n#play{background:var(--ink);color:var(--chalk)}\n#bar{height:28px;background:var(--acc);width:100%;transform-origin:left center;will-change:transform}\n/* のこり時間が少ないとき：帯を赤の斜線にする。色（赤）と模様（斜線）の両方で変わるので、\n   色覚に関係なく変化が見える */\n#bar.low{background:repeating-linear-gradient(135deg,var(--alert) 0 14px,var(--ink) 14px 24px)}\n#bar.hidden{visibility:hidden}\n.hud{display:flex;justify-content:space-between;align-items:center;padding:.6rem 1.5rem .1rem}\n.hud .medal{font-size:1.7rem;line-height:1}\n.hud .label{font-size:1.05rem;font-weight:700;color:#6E7690}\n\n/* 協力モード中の「自分の色」の印。左上に置き、メダルの場所は右へずらす。\n   画面の外（fixed）に置くので、メニュー・結果・プレイのどの画面を開いていても\n   教師が始めたときに同じ印が出る（出す画面は data-scr で絞る） */\n#coop{display:none;position:fixed;top:36px;left:10px;z-index:4;align-items:center;gap:.55rem;color:var(--chalk)}\n#coop .emblem{width:52px;height:52px;border-radius:50%;overflow:hidden;flex:none;\n  box-shadow:0 0 0 2px rgba(255,255,255,.28),0 2px 10px rgba(0,0,0,.5)}\n#coop .emblem canvas{width:100%;height:100%;display:block;animation:coopspin 46s linear infinite}\n@keyframes coopspin{to{transform:rotate(360deg)}}\n#coop .a{display:block;font-size:1rem;font-weight:800;line-height:1.15}\n#coop .b{display:flex;align-items:center;gap:.32em;font-size:.7rem;color:#9AA0B0;font-weight:700;margin-top:.15em}\n#coop .b .dot{width:.9em;height:.9em;border-radius:50%;border:1.5px solid rgba(255,255,255,.7)}\nbody.coopOn[data-scr=\"play\"] #coop{display:flex}\n/* 明るい画面のときは白い札にする（プレイ画面は文字がそのまま読める暗い床） */\nbody.coopOn[data-scr=\"start\"] #coop,\nbody.coopOn[data-scr=\"result\"] #coop{display:flex;color:var(--ink);background:rgba(255,255,255,.93);\n  border:1.5px solid var(--line);border-radius:16px;padding:.45rem .8rem}\nbody.coopOn[data-scr=\"start\"] #coop .b .dot,\nbody.coopOn[data-scr=\"result\"] #coop .b .dot{border-color:rgba(16,23,40,.35)}\n#coop.off .emblem{opacity:.35;filter:grayscale(1)}\n/* 協力が終わった後は、同じ場所に灰色の「前回の協力プレイ」の札を出す（メニュー・結果の画面だけ）。押すと見返しを開く。\n   色づかいを灰色にして、いま数えている札（自分の色）と取り違えないようにする */\nbody.coopPast[data-scr=\"start\"] #coop,\nbody.coopPast[data-scr=\"result\"] #coop{display:flex;color:#5A6068;background:#EEF0F2;\n  border:1.5px solid #C4C9CF;border-radius:16px;padding:.45rem .8rem;cursor:pointer;-webkit-tap-highlight-color:transparent}\nbody.coopPast #coop:active{background:#E1E4E8}\n#coop.past .emblem{box-shadow:0 0 0 2px rgba(16,23,40,.12)}\n#coop.past .emblem canvas{animation:none}\n#coop.past .b{color:#5A6068}\n#coop.past .b .dot{display:none}\n#coopRv{position:fixed;inset:0;z-index:30;background:#F2F1EC}\n#coopRv[hidden]{display:none}\n#coopRvCv{position:absolute;inset:0;width:100%;height:100%}\n#coopRv .bar{position:absolute;top:12px;left:12px;right:12px;display:flex;gap:10px;align-items:center;z-index:2;pointer-events:none}\n#coopRv .bar > *{pointer-events:auto}\n#coopRv button{font:inherit;font-weight:800;font-size:1.05rem;min-height:56px;padding:.6rem 1.2rem;border-radius:14px;\n  border:2px solid var(--ink);background:rgba(255,255,255,.95);color:var(--ink);cursor:pointer}\n#coopRv button.on{background:var(--ink);color:#fff}\n#coopRv .tot{margin-left:auto;background:rgba(255,255,255,.95);border:2px solid var(--line,#DFDFD8);border-radius:14px;padding:.5rem 1rem;font-weight:800}\n#coopRv .tot small{font-size:.8rem;color:#6B7280;margin-right:.3rem}\n#coopRv .tot .sep{display:inline-block;width:1px;height:1.1em;background:var(--line,#DFDFD8);margin:0 .8rem;vertical-align:-.2em}\n#coopRv .msg{position:absolute;left:50%;top:45%;transform:translate(-50%,-50%);font-weight:800;font-size:1.2rem;z-index:2;text-align:center}\n#coopRv .me{display:inline-block;width:1em;height:1em;border-radius:50%;vertical-align:-.12em;margin-right:.35em;border:1.5px solid rgba(16,23,40,.35)}\n#coop.off .b .dot{display:none}\n#play.coopOn .hud,#play.coopOn.dial-mode .hud{padding-left:160px}\n.stage{position:relative;flex:1;display:flex;align-items:center;justify-content:center;padding-bottom:2vh;\n  min-height:0}   /* 中身に合わせて伸びない。伸びると下の数字キーが押しつぶされる（まきじゃく系と同じ理由） */\n\n/* 正答数は式の左上、Enterと同じミント */\n.cntbox{position:absolute;left:12.7%;top:calc(50% - clamp(3rem,8vw,4.2rem));\n  transform:translate(-50%,-50%);text-align:center;color:var(--acc);font-weight:800;\n  line-height:.85;pointer-events:none}\n.cntbox .n{display:block;font-size:clamp(3rem,7vw,5.6rem)}\n.cntbox .l{font-size:.8rem;color:#6E7690;font-weight:700;letter-spacing:.14em;margin-top:.35rem}\n.cntbox .n.bump{animation:bump .18s ease-out}\n@keyframes bump{0%{transform:translateY(0)}40%{transform:translateY(-6px)}100%{transform:translateY(0)}}\n\n/* 打ち終えた答えの残像。自動確定は最後の打鍵と同時に次の問題を描くので、\n   児童は自分が書いた答えを1フレームも見られない。次の問題は遅らせずに描き、\n   答えだけを別の層に写して上へ抜けさせる（止める時間はゼロ）。\n   色は学年の色（--acc）。同じ瞬間に跳ねる「せいかい」の数と同じ色で、新しい色は足さない。\n   色だけに意味を持たせない：上へ動くことと薄れることが同時に起きている */\n.ghost{position:absolute;pointer-events:none;z-index:2;color:var(--acc);\n  font-weight:800;line-height:1.15;white-space:nowrap;\n  display:flex;align-items:baseline;\n  transform:translate(-50%,0);animation:ghostup .42s ease-out forwards}\n/* 単位ラベルの無い問題（rows）は、欄の値が地続きになって読めない\n   （④なら「五253」が 5・25・3 か 5・2・53 か分からない）。欄のあいだを空ける */\n.ghost.sp{gap:.3em}\n@keyframes ghostup{\n  0%{opacity:.9;transform:translate(-50%,0)}\n  100%{opacity:0;transform:translate(-50%,-.55em)}\n}\n.ghost .u{font-size:.62em;color:var(--acc);opacity:.7;margin-right:.22em;margin-left:.02em}\n\n/* 色は学年色（せいかい数・残像と同じ）。意味は○の形と動きにも持たせる */\n.pick-ok{position:absolute;pointer-events:none;z-index:2;box-sizing:border-box;border-style:solid;\n  border-color:var(--acc);border-radius:50%;transform:translate(-50%,-50%);\n  animation:pickup .55s ease-out forwards}\n@keyframes pickup{\n  0%{opacity:0;transform:translate(-50%,-50%) scale(.8)}\n  25%{opacity:.95;transform:translate(-50%,-50%) scale(1)}\n  100%{opacity:0;transform:translate(-50%,-60%) scale(1)}\n}\n\n/* 式：数字は大きく、単位はやや小さく落ち着かせる */\n.eq{font-size:clamp(2.2rem,7.5vw,4.6rem);font-weight:800;line-height:1.15;\n  display:flex;flex-direction:column;align-items:center;gap:.12em}\n.eq .line{display:flex;align-items:baseline;gap:.06em;white-space:nowrap}\n.eq .line.ans{gap:.06em}\n/* 長い数や文章は、二段表示でトークンの境目を折り返す。 */\n.eq:not(.oneline){max-width:100%}\n.eq:not(.oneline) .line{max-width:100%;flex-wrap:wrap;justify-content:center;white-space:normal}\n.eq.oneline{flex-direction:row;align-items:baseline}\n.eq.oneline .line{display:contents}\n.eq .u{font-size:.62em;color:#8C93AC;margin-right:.22em;margin-left:.02em}\n\n/* 単元が描く図（q.fig）。上に問いと欄、残りの高さを図に回す。\n   stage の min-height:0 はまきじゃくと同じ理由（図に合わせて stage が膨らみ、\n   数字キーが押しつぶされるのを止める）。 */\n#play.fig-mode .stage{min-height:0;padding-top:40px}\n#play.fig-mode .eq{width:100%;height:100%;justify-content:flex-start;gap:.3rem}\n#play.fig-mode .line.ans{flex:0 0 auto;font-size:clamp(1.5rem,3.6vw,2.4rem);gap:.25em}\n#play.fig-mode .cntbox{left:8px;right:auto;top:6px;transform:none;position:absolute;margin-left:0}\n#play.fig-mode.hand-left .cntbox{left:auto;right:8px}\n#play.fig-mode .cntbox .n{font-size:clamp(1.8rem,3.6vw,2.6rem)}\n#play.fig-mode .cntbox .l{font-size:.6rem;margin-top:.15rem}\n.figbox{flex:1 1 auto;min-height:0;width:100%;display:flex;align-items:center;justify-content:center}\n.figbox svg{display:block;max-width:100%;max-height:100%;width:100%;height:100%}\n#play.pick-mode #pad,#play.pick-mode.layout-tr #pad,#play.pick-mode.layout-tl #pad{display:none}\n#play.pick-mode.layout-tr .stage,#play.pick-mode.layout-tl .stage{left:0;right:0;width:auto}\n#play.pick-mode.layout-tr .cntbox{left:13.32%}\n#play.pick-mode.layout-tl .cntbox{left:46.72%}\n#play.pick-mode.layout-tr .footnote,#play.pick-mode.layout-tl .footnote{left:0;right:0;width:auto}\n#play.pick-mode .figbox{padding:0 4%;box-sizing:border-box}\n#play.pick-mode .figbox svg{max-width:1180px;max-height:52vh}\n#play.pick-mode .slot{display:none}\n.figbox [data-pick]{cursor:pointer}\n.figbox [data-pick]:active .pkb{stroke:#fff}\n.figbox .pick-ans .pkb{stroke:var(--alert);stroke-width:8}\n.figbox.revealing [data-pick]:not(.pick-ans){opacity:.3}\n\n/* まきじゃく */\n.ruler{width:min(98%,1300px);margin:0 auto}\n.ruler svg{display:block;width:100%;height:auto}\n.rulerwrap{display:flex;flex-direction:column;align-items:center;gap:.6rem;width:100%}\n/* まきじゃく・文字盤は .eq を画面幅いっぱいに広げる。\n   .eq は既定では内容の幅までしか広がらず、SVG は幅を持たないので、\n   指定が無いと置換要素の既定（300px）まで縮む＝目盛りが読めない。 */\n#play.ruler-mode .eq{width:100%}\n/* 巻き尺は画面いっぱいに広げるので、正答数は上の隅に小さく逃がす。\n   利き手側（キーを打つ手）と反対の隅に置く：手や腕で隠れないため。 */\n#play.ruler-mode .cntbox{left:8px;right:auto;top:6px;transform:none;\n  position:absolute;margin-left:0}\n#play.ruler-mode.hand-left:not(.dial-mode) .cntbox{left:auto;right:8px}\n#play.ruler-mode .cntbox .n{font-size:clamp(1.8rem,3.6vw,2.6rem)}\n#play.ruler-mode .cntbox .l{font-size:.6rem;margin-top:.15rem}\n/* まきじゃくは高さで詰まる。児童機の画面は768pxでも、タブ・アドレス欄・\n   ブックマーク・タスクバーを引くと表示領域は600px前後しかなく、横幅いっぱいに\n   広げた図は縦がはみ出す（body は overflow:hidden なので、はみ出す＝矢印や\n   m の表示が切れる）。入る範囲でいちばん大きく描くために、高さの上限を与える。 */\n#play.ruler-mode:not(.dial-mode) .eq{height:100%}\n#play.ruler-mode:not(.dial-mode) .rulerwrap{height:100%;justify-content:center;gap:0}\n#play.ruler-mode:not(.dial-mode) .ruler{height:100%;display:flex;align-items:center;justify-content:center}\n#play.ruler-mode:not(.dial-mode) .ruler svg{max-height:100%}\n/* min-height:0 ＝ 図の大きさに合わせて stage が膨らむのを止める。既定の min-height:auto\n   では stage が中身の高さまで伸び、あふれたぶん数字キーが押しつぶされる（stage は\n   flex-basis:0 で縮まず、キー側の flex-shrink が効くため）。先に表示領域から stage の\n   高さを決め、その中で図を縮める。\n   キーの高さはめもりモードだけ3段ぶんから2段ぶんへ。数字は上端に描かれ、残りは\n   当たり判定でしかないので、見え方は変わらない。空いた高さはまきじゃくに回る。 */\n#play.ruler-mode:not(.dial-mode) .stage{padding-top:48px;min-height:0}\n#play.ruler-mode:not(.dial-mode) #pad{height:calc(clamp(3rem,8vw,4.2rem) * 2)}\n/* 答えは上の帯（中央）へ。正答数と同じ高さに置き、まきじゃくとは重ねない。\n   図の下に置くと、その行のぶんだけ図に使える高さが減る＝まきじゃくが小さくなる。\n   小さくても数字を残すのは、「めもり ぜんぶ」が Enter 確定で、打ち間違いに\n   気づく手がかりが無いと誤りに気づけないまま送信することになるため。 */\n#play.ruler-mode:not(.dial-mode) .line.ans{position:absolute;top:8px;left:50%;\n  transform:translateX(-50%);font-size:1.7rem;gap:.1em;white-space:nowrap}\n#play.ruler-mode:not(.dial-mode) .line.ans .slot{border-bottom:none;color:var(--acc);min-width:1.4ch}\n/* ---- はかりの文字盤。上から「正答数＋式」「拡大と文字盤」「数字キー」の3段 ----\n   一周200目盛りの文字盤は、児童機（表示領域600px前後）では目盛り間が3.7pxしかなく、\n   文字盤を設定上限まで大きくしても5.9pxにしかならない。読める密度にするには画面の\n   96%相当が要り、入らない。だから文字盤とは別に、針先付近を切り取った拡大窓を並べる。\n   拡大窓を左・文字盤を右に固定するのは、拡大窓が「先に見るほう」だから。\n   利き手では入れ替えない（打つ手は下の数字キーにあり、図には掛からない）。 */\n#play.dial-mode .hud{padding:2px 12px 0}\n#play.dial-mode .hud .medal{font-size:1.2rem}\n#play.dial-mode .hud .label{font-size:.9rem}\n#play.dial-mode .stage{display:block;padding:0;min-height:0}\n#play.dial-mode .eq{width:100%;height:100%;justify-content:flex-start;gap:0;\n  font-size:clamp(1.4rem,3.4vw,2rem)}\n/* 式は上の帯へ。図の下に置くと、その行のぶんだけ図が縮む。\n   下線は残す（まきじゃくと違って Enter 確定の欄が2つあり、どちらを打っているかが要る） */\n#play.dial-mode .line.ans{flex:0 0 auto;align-items:center;min-height:46px;\n  gap:.1em;white-space:nowrap}\n#play.dial-mode .cntbox{left:8px;top:2px;right:auto;transform:none;position:absolute;margin-left:0}\n#play.dial-mode .cntbox .n{font-size:clamp(1.5rem,3vw,2.1rem)}\n#play.dial-mode .cntbox .l{font-size:.58rem;margin-top:.1rem}\n/* 図の段。高さは残りぜんぶ。拡大窓も文字盤も正方形／円なので、幅ではなく高さで決まる。\n   dial_size は上限としてのみ効く（既定では段の高さのほうが先に効く）。 */\n#play.dial-mode .dialrow{flex:1 1 auto;min-height:0;display:flex;\n  align-items:center;justify-content:center;gap:clamp(10px,2.4vw,40px)}\n#play.dial-mode .dialzoom,#play.dial-mode .dialfull{height:100%;display:flex;align-items:center}\n#play.dial-mode .dialzoom svg,#play.dial-mode .dialfull svg{height:100%;width:auto;display:block}\n/* 拡大窓。文字盤に描く枠と同じ色・同じ太さにして、どこを切り取っているかを対応させる */\n/* 窓の外（＝はかりのふちの向こう）は文字盤のクリームではなく画面の地色。\n   ここをクリームにすると、ふちの外まで文字盤が続いているように見える。 */\n#play.dial-mode .dialzoom{border:3px solid #3A4260;border-radius:6px;background:var(--ink);\n  overflow:hidden}\n#play.dial-mode #pad{height:calc(clamp(3rem,8vw,4.2rem) * 2)}\n.eq .op{color:#5C6480;margin:0 .22em}\n/* 筆算（col）：どの段も同じ幅の升目に並べ、位を縦にそろえる。答えの段の上に線 */\n.eq.col{gap:0}\n.eq.col .line,.eq.col:not(.oneline) .line{display:grid;grid-template-columns:repeat(var(--nc),1.25ch);\n  gap:0;justify-items:center;flex-wrap:nowrap}\n.eq.col .op{margin:0}\n.eq.col .slot{min-width:0;width:1.05ch;margin-top:.12em}\n.eq.col .line.rule{border-bottom:.07em solid var(--chalk);padding-bottom:.06em}\n.eq .frac,.ghost .frac{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;\n  font-size:.82em;line-height:1.05;margin:0 .12em;align-self:center}\n.eq .frac>span:first-child,.ghost .frac>span:first-child{border-bottom:.07em solid currentColor;padding:0 .12em}\n/* 分数の欄は下線が横線と重なるので、四方の枠で示す（いまの欄は枠の色、正答表示は赤） */\n.eq .frac .slot{min-width:1.3ch;min-height:1.05em;line-height:1.05;border:.06em solid #3A4260;border-radius:.12em;margin:.1em 0}\n.eq .frac>span:first-child:has(.slot){border-bottom-width:.07em;padding-bottom:.08em}\n/* 分数のある段は、字を基線ではなく中央でそろえる。基線でそろえると分数の基線（分子）に字が並び、分数が下にずれる。\n   中央でそろえると、分子と分母の高さが同じなので横線が字の中ほどに来る（分母側に横線の太さぶん下駄をはかせて上下を等しくする） */\n.eq .line:has(.frac),.eq.oneline:has(.frac){align-items:center}   /* oneline は .line を外して .eq が並べる */\n.eq .frac>span:last-child{border-top:.07em solid transparent}\n/* 片方だけが欄（1 = □/6）の時は、字の側に欄の枠と余白のぶん（上下 .24em。実測で合わせた）を足して上下の高さをそろえる */\n.eq .frac:has(.slot)>span:not(:has(.slot)){padding-top:.24em;padding-bottom:.24em}\n.eq .slot{color:var(--chalk);border-bottom:.08em solid #3A4260;min-width:2.2ch;\n  display:inline-block;text-align:center;cursor:pointer}\n/* 目立たせる欄。色（--slotc）と下線の太さの2つで示す。\n   .cur と .reveal はこのあとに来るので、いま打っている欄と正答表示が上書きできる。\n   class 名に key を使わないこと。.key は画面キーボードのもので、\n   見た目を拾うだけでなく、クリックの closest('.key') にも引っかかる */\n.eq .slot.accent{color:var(--slotc);border-bottom-color:var(--slotc);border-bottom-width:.16em;\n  background:transparent;background:color-mix(in srgb, var(--slotc) 20%, transparent);\n  border-radius:.1em .1em 0 0;padding:0 .06em}\n.eq .slot.cur{border-bottom-color:var(--acc)}\n.eq .frac .slot.cur{border-color:var(--acc);border-width:.08em}\n/* 正しい答えの表示（2回目のまちがいから）は赤。下の「こたえは ○」の文字と一緒に出す */\n.eq.reveal .slot{color:var(--alert);border-bottom-color:var(--alert)}\n.eq.reveal .frac .slot{border-color:var(--alert)}\n/* 覆い。前の段が通るまで、次の段を読ませない。\n   中身は消さずに visibility で隠す。表示を消すと外れた瞬間に式の幅が変わり、\n   児童は同じ式をもう一度読み直すことになる */\n.eq .line.veiled{position:relative}\n.eq .line.veiled > *{visibility:hidden}\n.eq .line.veiled::after{content:'';position:absolute;inset:-.06em -.18em;border-radius:.12em;\n  background:#1E2740;border:.06em dashed #3A4260}\n.footnote{text-align:center;padding-bottom:.8rem;font-size:.82rem;color:#4A5270;\n  font-weight:600;height:1.2rem}\n#missline{position:absolute;left:20%;right:20%;bottom:calc(clamp(3rem,8vw,4.2rem) * 3 + 1.6rem);\n  height:3px;background:var(--alert);border-radius:2px;opacity:0;pointer-events:none}\n/* まちがいは赤い「×」を線の上に出す（赤は必ず形と一緒に使う） */\n#missline::after{content:'×';position:absolute;left:50%;bottom:6px;transform:translateX(-50%);\n  color:var(--alert);font-size:2.4rem;font-weight:800;line-height:1}\n#missline.on{opacity:.9;transition:opacity .18s ease-out}\n#countdown{position:absolute;inset:0;display:none;align-items:center;justify-content:center;\n  background:var(--ink);color:var(--chalk);font-size:clamp(6rem,22vw,12rem);font-weight:800;z-index:5}\n#countdown.on{display:flex}\n\n/* 画面キー：横一列の縦長柱。数字は上端、当たり判定は画面下端まで */\n#pad{display:flex;gap:.5rem;justify-content:center;align-items:stretch;\n  padding:0 1rem;flex-wrap:wrap;height:calc(clamp(3rem,8vw,4.2rem) * 3)}\n/* 幅が足りなければ1列のまま両端を切るより、2段に折り返す。キーの大きさは保てる。\n   収まる幅では今までどおり1列なので、通常の画面で見た目は変わらない。 */\n.key{flex:0 0 auto;width:clamp(3rem,8vw,4.2rem);\n  display:flex;align-items:flex-start;justify-content:center;padding-top:.55rem;\n  background:#232B44;color:var(--chalk);border-radius:12px 12px 0 0;\n  font-size:clamp(1.3rem,3.6vw,1.9rem);font-weight:800;\n  cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent}\n.key.del{background:#39415C;font-size:clamp(1rem,2.6vw,1.4rem)}\n.key.down{background:#05070E}\n/* こたえあわせのキー。モードが enterKey を宣言したときだけ出す（欄が全部埋まらなくても答えが成り立つ形のため） */\n.key.ent{background:#39415C;font-size:clamp(.8rem,2vw,1.05rem);line-height:1.15;text-align:center}\n#play:not(.has-enter) .key.ent{display:none}\n\n/* テンキー配置（右利き=tr / 左利き=tl） */\n#play.layout-tr .stage,#play.layout-tl .stage{position:absolute;top:28px;bottom:0;width:66.6%}\n#play.layout-tr .stage{left:0}\n#play.layout-tl .stage{right:0}\n#play.layout-tr .cntbox,#play.layout-tl .cntbox{left:20%;top:18%}\n#play.layout-tr #pad,#play.layout-tl #pad{position:absolute;top:28px;bottom:0;width:33.4%;\n  height:auto;display:block;padding:0}\n#play.layout-tr #pad{right:0}\n#play.layout-tl #pad{left:0}\n#play.layout-tr .key,#play.layout-tl .key{position:absolute;\n  align-items:center;padding-top:0;border-radius:14px;font-size:clamp(1.5rem,3.2vw,2.4rem)}\n#play.layout-tr .footnote,#play.layout-tl .footnote{position:absolute;bottom:.6rem;width:66.6%}\n#play.layout-tr .footnote{left:0}\n#play.layout-tl .footnote{right:0}\n#play.layout-tr #missline,#play.layout-tl #missline{left:auto;right:auto;width:40%;bottom:14%}\n#play.layout-tr #missline{left:13%}\n#play.layout-tl #missline{right:13%}\n\n/* ---------- 結果 ---------- */\n#result{align-items:center;justify-content:center;padding:2rem}\n.rank{font-size:3.2rem;line-height:1;height:3.6rem}\n.score{font-size:clamp(4.5rem,17vw,8rem);font-weight:800;line-height:.95}\n.score-label{font-size:1rem;font-weight:700;color:var(--mute);letter-spacing:.16em;margin-bottom:2rem}\n.stats{display:flex;gap:2.8rem;margin-bottom:2.2rem}\n.stat{text-align:center}\n.stat b{display:block;font-size:1.7rem;font-weight:800}\n.stat span{font-size:.75rem;color:var(--mute);font-weight:700;letter-spacing:.08em}\n.best{color:var(--acc)}\n.saving{font-size:.72rem;color:var(--mute);margin-top:.9rem;height:1rem}\nbody.practice-result .stats,body.practice-result .rank{display:none}\n\n#msg{position:absolute;inset:0;display:none;align-items:center;justify-content:center;\n  background:var(--paper);padding:2rem;text-align:center;font-weight:700;line-height:1.9;z-index:9}\n#msg.on{display:flex}\n@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}\n/* 動きを減らす設定でも、答えの残像と選択肢の○は薄れて消える。\n   動かさずに置くと次の問題に重なったまま残り、読めなくなるため。\n   `*` の !important より .ghost / .pick-ok のほうが詳細度が高いので、順番によらずこちらが効く */\n@media (prefers-reduced-motion:reduce){\n  .ghost{animation:ghostfade .42s linear forwards!important}\n  .pick-ok{animation:ghostfade .55s linear forwards!important}\n}\n@keyframes ghostfade{0%{opacity:.8}100%{opacity:0}}\n/* 学年なしの特殊枠。黒いプレイ面と紙面で読める独立の青。 */\nbody.special-unit #start,body.special-unit #keyset,body.special-unit #popt,body.special-unit #ptime,body.special-unit #ptype,body.special-unit #result{--acc:#245BC2}\n#primeKeys{display:none}\n#play.prime-mode #pad,#play.prime-mode .footnote{display:none}\n#play.prime-mode .stage{position:absolute;top:62px;left:0;right:auto;bottom:12px;padding:55px 24px 12px;width:66.6%;display:flex;align-items:center;justify-content:center}\n#play.prime-mode #eq{width:min(1120px,100%);max-width:100%}\n#play.prime-mode .cntbox{position:absolute;top:12px;right:24px;left:auto;transform:none}\n#play.prime-mode.layout-tl .stage{left:auto;right:0}\n#play.prime-mode #primeKeys{display:grid;position:absolute;top:62px;bottom:12px;right:0;left:auto;width:33.4%;box-sizing:border-box;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:max(60px,calc((100dvh - 90px) * .20 * var(--prime-scale,1)));align-content:start;gap:12px;padding:12px;overflow-y:auto;overflow-x:hidden;overscroll-behavior-y:contain;touch-action:pan-y;scrollbar-width:thin;scrollbar-color:var(--acc) #232B44}\n#play.prime-mode.layout-tl #primeKeys{left:0;right:auto}\n#primeKeys button{min-width:0;width:100%;height:100%;border:0;border-radius:14px;background:#232B44;color:var(--chalk);font:800 clamp(20px,3.2vw,38px) system-ui;cursor:pointer;touch-action:pan-y;-webkit-tap-highlight-color:transparent}\n#primeKeys button:active{background:#05070E}\n#primeKeys button:focus-visible{outline:3px solid var(--acc);outline-offset:2px}\n.prime-main{width:100%;display:grid;grid-template-columns:1.2fr 1fr;align-items:center;gap:24px;min-height:220px}\n.prime-main.no-diagram{grid-template-columns:1fr}\n.prime-diagram{width:100%;height:min(54vh,500px);fill:var(--acc)}   /* 余白に合わせて大きく（以前は 42vh・330px まで） */\n.prime-number{text-align:center}.prime-origin{font-size:20px;color:#aeb9c9}\n.prime-value{font-size:clamp(80px,14vw,170px);line-height:1.2;font-weight:600;color:white}\n.prime-value.solved{font-size:clamp(36px,7vw,84px)}\n.prime-current{text-align:center;font-size:clamp(22px,3.6vw,38px);padding:12px 0;overflow-wrap:anywhere;min-height:54px}\n.prime-previous{text-align:center;font-size:clamp(18px,2.8vw,28px);min-height:34px;color:var(--acc);opacity:.76;overflow-wrap:anywhere}\n.prime-equation .solved{color:var(--acc)}\n/* 正答回数の図：メニューの左の列。狭い画面ではモードの後ろに薄く敷く */\n#start.figmode{padding-left:calc(min(44vw,600px) + 1.3rem)}\n#menuFig{position:absolute;left:0;top:0;bottom:0;width:min(44vw,600px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4rem;padding:1rem}\n#menuFig[hidden],#menuFigN[hidden]{display:none}\n#menuFigCv{width:100%;aspect-ratio:1;max-height:78vh}\n#menuFigN{z-index:2}\n/* 正答回数の数字は図の列の下端に小さく沈める（主役は図）。図形の中心の真下に置く */\n#menuFigNum{position:absolute;bottom:1rem;left:50%;transform:translateX(-50%);white-space:nowrap;line-height:44px;font-size:1.15rem;font-weight:700;color:var(--mute);font-variant-numeric:tabular-nums}\n#menuFigN{position:absolute;left:1rem;bottom:1rem;width:9.5em;padding:.45rem .6rem;font:inherit;font-size:1rem;text-align:center;border-radius:10px;\n  border:1.5px solid rgba(255,255,255,.25);background:rgba(255,255,255,.06);color:inherit}\n#menuFigN::placeholder{color:inherit;opacity:.45}\n#menuFigN.over{border-color:var(--alert,#C0330A)}\n/* 図あり／図なしの切り替え（pair のモードを持つ単元だけ）。左下の数の欄の右に並べる */\n/* 図の列とモードの境界に右端を揃える */\n#figTog{position:absolute;left:calc(min(44vw,600px) - 1rem);transform:translateX(-100%);bottom:1rem;display:flex;gap:.4rem;z-index:2}\n#figTog[hidden]{display:none}\n#fxDiag{position:absolute;left:1rem;bottom:calc(1rem + 52px);font-size:.75rem;color:var(--mute);z-index:2}\n#fxDiag[hidden]{display:none}\n#pDiag{position:absolute;right:12px;bottom:4px;font-size:.7rem;color:#7F93A8;z-index:6;pointer-events:none}\n#pDiag[hidden]{display:none}\n#figTog button{width:44px;height:44px;padding:0;border-radius:10px;border:1.5px solid var(--line);background:rgba(255,255,255,.85);cursor:pointer;\n  display:flex;align-items:center;justify-content:center;touch-action:manipulation;-webkit-tap-highlight-color:transparent;opacity:.5}\n#figTog button[aria-pressed=\"true\"]{opacity:1;border-color:var(--acc);box-shadow:0 0 0 2px var(--acc)}\n#figTog button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}\n#figTog svg{width:36px;height:36px}\n/* 切り替えの演出（figSet_）。既定のクロスフェードを止め、新しい画面を古い画面の上に重ねて円で切り抜く */\n::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}\n::view-transition-new(root){z-index:2}\n/* 図なし（暗室）：黒地に光る数字。素数キーは輪郭だけで、押すと光る */\nbody.figoff{--paper:#05060A;--ink:#E9F6FF;--line:#1D2A3A;--mute:#7F93A8}\nbody.figoff #start,body.figoff #keyset,body.figoff #popt,body.figoff #ptime,body.figoff #ptype,body.figoff #result{--acc:#5FE3FF;background:#05060A;color:#E9F6FF}\nbody.figoff .card{background:#0C0F18;border-color:#1D2A3A;box-shadow:inset 0 0 0 1px rgba(95,227,255,.08)}\nbody.figoff .card:hover{border-color:#5FE3FF}\nbody.figoff .card .k{background:transparent;border:1.5px solid #5FE3FF;color:#5FE3FF}\nbody.figoff .card.locked{background:#0A0C12}\nbody.figoff .pbtn .k{background:transparent;border:1.5px solid #5FE3FF;color:#5FE3FF}\nbody.figoff .pbtn:hover,body.figoff .tap:hover{background:#0C0F18}\nbody.figoff .timelede{text-shadow:0 0 .6em rgba(95,227,255,.55)}\nbody.figoff #figTog button,body.figoff #floorReplay{background:#0C0F18}\nbody.figoff #play{background:#05060A}\n/* 図なしは --ink を明るい文字色にしているので、--ink を地に使う所は暗い地に戻す */\nbody.figoff #countdown{background:#05060A;color:#E9F6FF;text-shadow:0 0 .25em rgba(95,227,255,.55)}\nbody.figoff .timecard .k{background:transparent;border:1.5px solid #5FE3FF;color:#5FE3FF}\nbody.figoff .timecard{background:#0C0F18;border-color:#1D2A3A}\nbody.figoff #bar{background:linear-gradient(90deg,#5FE3FF,#B48CFF)}\nbody.figoff .prime-value{text-shadow:0 0 .35em rgba(95,227,255,.6)}\nbody.figoff .prime-previous{color:#B48CFF}\nbody.figoff #play{--acc:#5FE3FF}\nbody.figoff #primeKeys button{background:#080B12;border:1.5px solid #24384C;color:#CFEFFF}\nbody.figoff #primeKeys button:active{background:#0B1A22;border-color:#5FE3FF;box-shadow:0 0 .8em rgba(95,227,255,.6);color:#fff}\n@media(max-width:760px){#figTog{left:calc(1rem + 9.5em + .6rem);transform:none}#start.figmode{padding-left:1.3rem}#menuFig{width:100%;opacity:.22;pointer-events:none;z-index:-1}#menuFigNum{display:none}}\n@media(max-height:570px){.prime-diagram{height:32vh}.prime-main{min-height:120px}.prime-value{font-size:72px}#play.prime-mode .stage{padding-top:42px;bottom:12px}.prime-current{padding:5px 0;min-height:36px}}\n@media(max-width:480px){#play.prime-mode .stage{padding-left:12px;padding-right:12px}.prime-main{gap:8px}.prime-origin{font-size:13px}#play.prime-mode .stage{width:58%;padding-left:6px;padding-right:6px}#play.prime-mode #primeKeys{width:42%;gap:5px;padding:6px}.prime-main{grid-template-columns:1fr;min-height:0}.prime-diagram{height:25vh}#primeKeys button{font-size:20px}.prime-current{font-size:17px}.prime-previous{font-size:15px}.prime-value{font-size:72px}}\n/* ---- 3年生TA：自分の学習結果・結果画面の単元別内訳 ---- */\n.rv-note{font-size:.82rem;color:var(--mute,#64748b);padding:.3rem 0}\n#rvShelf ruby,.rv-breakdown ruby{position:relative;display:inline-block;ruby-position:over;line-height:1.2}\n/* ふりがなが漢字より長くても、漢字の字間を広げない（ふりがなは漢字の中央に重ねて出す） */\n#rvShelf rt,.rv-breakdown rt{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);font-size:max(.55em,8.5px);font-weight:500;letter-spacing:0;white-space:nowrap;line-height:1.1}\n.rv-breakdown{line-height:1.9}\n/* 本だな：左の全高。2段。背表紙＝単元。押すと開いた本で型ごとの結果を出す\n   - 厚さは解いた問題数（平方根で縮める）。いちばん厚くても2段で RV_SHELF_CAP 冊が入る幅から決める\n   - 記号と単元名は、本の高さによらず同じ高さから始める（中身の高さを段の高さから px で決める） */\n#start.shelfmode{padding-left:calc(min(46vw,620px) + 1rem);padding-right:1.2rem}\n#start.sh-anim{transition:padding-left .25s ease-out}\n#start.sh-anim #rvShelf{transition:transform .25s ease-out}\n#start.shelfmode .grid{grid-template-columns:1fr !important;max-width:420px}\n#start.shelfmode.shelf-off{padding-left:calc(22px + 1.3rem)}\n#rvShelf{position:absolute;left:0;top:0;bottom:0;width:min(46vw,620px);padding:.6rem .9rem;z-index:1;display:flex}\n#rvShelf[hidden]{display:none}\n#start.shelf-off #rvShelf{transform:translateX(calc(-100% + 22px))}\n#start.shelf-off .sh-case,#start.shelf-off #shOpen{visibility:hidden}\n.sh-tog{position:absolute;right:0;top:50%;transform:translateY(-50%);width:22px;height:84px;border:0;border-radius:0 8px 8px 0;background:#8B6238;color:#FFF8E6;font:inherit;font-weight:800;font-size:.68rem;line-height:1.15;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:0;box-shadow:2px 2px 6px rgba(0,0,0,.2);z-index:4}\n.sh-tog::before{content:'';position:absolute;left:-11px;right:-11px;top:-4px;bottom:-4px}\n.sh-case{position:relative;flex:1;margin-right:22px;display:flex;flex-direction:column;background:#A77B4F;border-radius:10px;padding:8px 10px 6px;box-shadow:inset 0 0 0 3px #8B6238,0 6px 18px rgba(60,40,20,.25);min-width:0}\n.sh-plate{position:relative;display:flex;align-items:center;gap:.5rem;background:#FFF8E6;border-radius:6px;padding:2px 4px 2px 10px;margin-bottom:6px;font-weight:800;font-size:.9rem;color:#3b2a18;line-height:1.9;white-space:nowrap}\n.sh-plate .sh-pt{flex:1}\n.sh-sortbtn{min-height:36px;padding:0 .7rem;border:1px solid #C9AE86;border-radius:6px;background:#fff;font:inherit;font-size:.8rem;font-weight:700;color:#3b2a18;cursor:pointer}\n.sh-menu{position:absolute;right:4px;top:calc(100% + 4px);z-index:5;display:flex;flex-direction:column;min-width:11rem;padding:4px;background:#fff;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,.25)}\n.sh-menu[hidden]{display:none}\n.sh-menu button{min-height:44px;padding:.5rem .7rem 0;border:0;border-radius:6px;background:none;font:inherit;font-size:.86rem;font-weight:700;color:#3b2a18;text-align:left;cursor:pointer}\n.sh-menu button[aria-checked=\"true\"]{background:#FFF1D2}\n.sh-menu button[aria-checked=\"true\"]::after{content:' ✓'}\n.sh-rows{flex:1;display:flex;flex-direction:column;min-height:0}\n.sh-row{flex:1;display:flex;align-items:flex-end;gap:3px;padding:0 6px;background:#6E4C2C;border-radius:4px 4px 0 0;box-shadow:inset 0 10px 14px rgba(0,0,0,.25);min-height:0;overflow:hidden}\n.sh-board{height:10px;flex:none;background:#C49565;border-radius:0 0 3px 3px;margin-bottom:6px}\n.sh-book{position:relative;flex:0 0 auto;border:0;border-radius:3px 3px 1px 1px;padding:0;cursor:pointer;font:inherit;line-height:1.12;box-shadow:inset -4px 0 0 rgba(0,0,0,.12),inset 3px 0 0 rgba(255,255,255,.25)}\n.sh-in{position:absolute;left:0;right:0;bottom:42px;display:flex;flex-direction:column;align-items:center;gap:6px}\n.sh-book .sy{width:min(24px,calc(100% - 4px));aspect-ratio:1;flex:none;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.9rem}\n.sh-book .nm{display:flex;flex-direction:column;align-items:center;font-weight:800;font-size:.88rem;color:#1f1a14;background:rgba(255,255,255,.8);padding:4px 2px;border-radius:3px;overflow:hidden}\n.sh-book .nm>span{display:block}\n.sh-book .bands{position:absolute;bottom:8px;left:15%;width:70%;height:3px;background:rgba(0,0,0,.18)}\n/* ◎の本：地の色はそのまま、上と下だけ革装の金の箔押し（参考：古い革装の背表紙）\n   太い線・細い線の帯で上下を区切り、間に左右対称の花の飾り。線は幅いっぱい、飾りは真ん中に固定の大きさなので、厚さが変わっても形が崩れない */\n.sh-book.gold::before,.sh-book.gold::after{content:'';position:absolute;left:3px;right:3px;height:30px;pointer-events:none;\n  background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 16'%3E%3Cg fill='%23E2B445' stroke='%236B4A0E' stroke-width='.6' stroke-linejoin='round'%3E%3Cpath d='M10 1C11.6 3.6 11.6 5.6 10 8 8.4 5.6 8.4 3.6 10 1Z'/%3E%3Cpath d='M10 8C8 6 5 5.6 3 7.2 4.6 7.4 5.6 8.6 6 10.2 7.4 9 8.8 8.8 10 9.6 11.2 8.8 12.6 9 14 10.2 14.4 8.6 15.4 7.4 17 7.2 15 5.6 12 6 10 8Z'/%3E%3Cpath d='M10 9.6 8.6 12.4 10 15 11.4 12.4Z'/%3E%3Ccircle cx='2' cy='10.6' r='1'/%3E%3Ccircle cx='18' cy='10.6' r='1'/%3E%3C/g%3E%3C/svg%3E\") center 7px/20px 16px no-repeat,\n    linear-gradient(#E2B445,#E2B445) 0 0/100% 2px no-repeat,linear-gradient(#8C6417,#8C6417) 0 2px/100% 1px no-repeat,\n    linear-gradient(#E2B445,#E2B445) 0 4px/100% 1px no-repeat,\n    linear-gradient(#E2B445,#E2B445) 0 25px/100% 1px no-repeat,\n    linear-gradient(#E2B445,#E2B445) 0 27px/100% 2px no-repeat,linear-gradient(#8C6417,#8C6417) 0 29px/100% 1px no-repeat}\n.sh-book.gold::before{top:5px}\n.sh-book.gold::after{bottom:5px;transform:scaleY(-1)}\n.sh-book.gold .nm{box-shadow:0 0 0 1.5px #C9982F}\n.sh-leg{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;font-size:.72rem;color:#FFF8E6;line-height:2}\n.sh-leg .rv-sym{font-size:.8rem;background:#fff;border-radius:50%;margin-right:2px}\n.sh-total{text-align:right;font-size:.72rem;color:#FFF8E6;font-weight:700;line-height:1.9}\n.sh-note{flex:1;display:flex;align-items:center;justify-content:center;text-align:center;padding:1rem;background:#6E4C2C;border-radius:4px;color:#FFF8E6;font-weight:700;line-height:2}\n#shOpen{position:absolute;top:.3rem;bottom:.3rem;left:.9rem;right:calc(.9rem + 22px);z-index:3;display:flex;align-items:center;justify-content:center;background:rgba(60,40,20,.35);border-radius:10px}\n#shOpen[hidden]{display:none}\n.ob{position:relative;width:97%;height:94%;display:grid;grid-template-columns:1fr 1fr;border-radius:6px;box-shadow:0 12px 30px rgba(0,0,0,.35)}\n.ob::before{content:'';position:absolute;inset:-7px;border-radius:9px;z-index:-1;background:var(--cv)}\n.ob .pg{background:#FFFDF6;padding:14px 16px;overflow:auto;font-size:.86rem;color:#2a2118}\n.ob .pl{border-radius:4px 0 0 4px;box-shadow:inset -14px 0 18px -12px rgba(0,0,0,.25)}\n.ob .pr{border-radius:0 4px 4px 0;box-shadow:inset 14px 0 18px -12px rgba(0,0,0,.25)}\n.ob h3{margin:.2rem 0 .4rem;font-size:1.15rem;line-height:1.9;overflow-wrap:anywhere}\n.ob h4{margin:0 0 .3rem;font-size:1rem;line-height:1.9}\n.ob-st{display:flex;align-items:center;gap:.6rem}\n.ob-lbl{font-size:1.05rem;font-weight:800;line-height:2}\n.ob-kv{display:grid;grid-template-columns:auto 1fr;gap:.1rem .8rem;align-items:baseline;margin:.6rem 0;line-height:2}\n.ob-kv dt{color:#6b5a44;font-size:.82rem;white-space:nowrap}.ob-kv dd{margin:0;white-space:nowrap;font-size:1.05rem;font-weight:800;text-align:right}\n.ob .r1{padding:.35rem 0 .45rem;border-bottom:1px dashed #e7dcc4}\n.r1-h{display:flex;align-items:center;gap:.6rem;line-height:2}\n.r1-n{font-size:1.05rem;font-weight:800;line-height:2;overflow-wrap:anywhere}\n.r1-s{flex:none;min-width:4.6em;justify-content:flex-end;display:inline-flex;align-items:center;gap:.3rem;font-size:1.1rem;font-weight:800;white-space:nowrap}\n.r1-s .rv-sym{font-size:1.3rem}\n.r1-bar{flex:1;min-width:0;height:8px;border-radius:4px;background:#EFE6D2;overflow:hidden}\n.r1-bar i{display:block;height:100%;opacity:.6}.r1-bar i.good{background:#166534}.r1-bar i.learning{background:#92400e}.r1-bar i.weak{background:#b91c1c}.r1-bar i.upcoming{background:#64748b}\n.r1-c{white-space:nowrap;font-size:.8rem;color:#6b5a44;line-height:2.1}\n.ob .big{font-size:2.6rem;line-height:1.1}\n.ob .sub{color:#6b5a44;font-size:.8rem;line-height:2.2}\n.ob .pct{font-size:1.4rem;font-weight:800;line-height:1.3}\n.ob-close{position:absolute;right:-6px;top:-18px;width:44px;height:44px;border-radius:50%;border:0;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.25);font-size:1.2rem;cursor:pointer}\n@media(prefers-reduced-motion:reduce){#start.sh-anim,#start.sh-anim #rvShelf{transition:none}}\n/* 単元は横6の格子。押すと型ごとの結果を格子の下に出す */\n.rv-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:.4rem}\n.rv-cell{min-height:5.2rem;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:.25rem;padding:.4rem .25rem;border:1px solid var(--line,#e2e8f0);border-radius:10px;background:#fff;cursor:pointer;font:inherit;text-align:center;line-height:1.5}\n.rv-cell[aria-expanded=\"true\"]{border-color:#334155;box-shadow:inset 0 0 0 1px #334155}\n.rv-uname{font-weight:700;font-size:.8rem;color:#1e293b;word-break:break-all;line-height:1.4}\n.rv-acc{font-size:.72rem;color:var(--mute,#64748b)}\n.rv-sym{display:inline-block;min-width:1.2em;text-align:center;font-size:1.25rem;font-weight:800;line-height:1}\n.rv-sym.good{color:#166534}\n.rv-sym.learning{color:#92400e}\n.rv-sym.weak{color:#b91c1c}\n.rv-sym.upcoming{color:#64748b}\n.rv-breakdown{width:min(680px,94vw);margin:.8rem auto 0;background:rgba(255,255,255,.9);border:1.5px solid var(--line,#e2e8f0);border-radius:14px;padding:.65rem .85rem;text-align:left}\n.rv-breakdown .rv-bt{font-weight:800;font-size:.84rem;color:#334155;margin-bottom:.4rem}\n.rv-bcell{cursor:default;min-height:4.2rem}\n.rv-bnum{font-size:.84rem;color:#1e293b}\n"; document.head.appendChild(st);
  document.body.insertAdjacentHTML("afterbegin", "\n\n<section id=\"start\" class=\"screen\">\n  <!-- 正答回数の図（UNIT.menuFigure の単元だけ出す）。モードの左に置き、左下の欄で見る数を変える -->\n  <div id=\"menuFig\" hidden>\n    <canvas id=\"menuFigCv\" aria-hidden=\"true\"></canvas>\n    <div id=\"menuFigNum\" aria-live=\"polite\"></div>\n  </div>\n  <input id=\"menuFigN\" type=\"text\" inputmode=\"numeric\" autocomplete=\"off\" aria-label=\"図にする数（せいかいの回数まで）\" hidden>\n  <div id=\"fxDiag\" hidden></div>\n  <div id=\"figTog\" role=\"group\" aria-label=\"ずの あり・なし\" hidden>\n    <button type=\"button\" data-off=\"0\" aria-label=\"ず あり\" aria-pressed=\"true\"></button>\n    <button type=\"button\" data-off=\"1\" aria-label=\"ず なし\" aria-pressed=\"false\"></button>\n  </div>\n  <canvas id=\"rvBg\" class=\"floorcv\" aria-hidden=\"true\" hidden></canvas>\n  <div id=\"rvShelf\" hidden></div>\n  <canvas id=\"floorBase\" class=\"floorcv\" aria-hidden=\"true\" hidden></canvas>\n  <canvas id=\"floorGrow\" class=\"floorcv\" aria-hidden=\"true\" hidden></canvas>\n  <div class=\"apptitle\">よみこみ中<span class=\"ldots\" aria-hidden=\"true\"></span></div>\n  <div class=\"timelede\" id=\"timelede\">1回 60びょう</div>\n  <div class=\"grid\" id=\"modeGrid\"></div>\n  <div class=\"hint\" id=\"startHint\">よみこみ中<span class=\"ldots\" aria-hidden=\"true\"></span></div>\n  <div class=\"prow\">\n    <button class=\"pbtn\" id=\"toPractice\">\n      <span class=\"k\">0</span>\n      <span><span class=\"t\">れんしゅう</span> <span class=\"s\">きろくしません</span></span>\n    </button>\n    <button class=\"pbtn\" id=\"toKeyset\">\n      <span class=\"k\">9</span>\n      <span><span class=\"t\">すうじキーせってい</span> <span class=\"s\" id=\"keysetNow\"></span></span>\n    </button>\n  </div>\n  <!-- 教師のアカウントで開いた時だけ出る。児童のアカウントには描かれない -->\n  <div class=\"tline\" id=\"teacherLink\" style=\"display:none\"></div>\n  <!-- 床の広がりを見返す。押すと無地に戻り、押すたびに今の育ちの 1/6 ずつ広がる（記録には触れない） -->\n  <button type=\"button\" id=\"floorReplay\" aria-label=\"もようの ひろがりを 見る\" title=\"もようの ひろがりを 見る\" hidden>\n    <svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M6 3.5 16.5 10 6 16.5z\" fill=\"currentColor\"/></svg>\n  </button>\n</section>\n\n<section id=\"keyset\" class=\"screen pick\">\n  <div class=\"picktitle\">すうじキーせってい</div>\n  <div class=\"opgrid\" id=\"keysetGrid\" style=\"grid-template-columns:1fr;width:min(420px,90vw)\"></div>\n  <div id=\"keysetSize\" style=\"width:min(420px,90vw)\">\n    <div style=\"font-size:.76rem;color:var(--mute);font-weight:700;letter-spacing:.14em;margin-bottom:.5rem;text-align:center\">おおきさ</div>\n    <div id=\"keysetSizeGrid\" style=\"display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem\"></div>\n  </div>\n  <div id=\"keysetDir\" style=\"width:min(420px,90vw)\" hidden>\n    <div style=\"font-size:.76rem;color:var(--mute);font-weight:700;letter-spacing:.14em;margin-bottom:.5rem;text-align:center\">こたえの うちかた</div>\n    <div id=\"keysetDirGrid\" style=\"display:grid;grid-template-columns:repeat(2,1fr);gap:.6rem\"></div>\n  </div>\n  <div class=\"hint tap\" data-back=\"1\">Esc でもどる</div>\n</section>\n\n<section id=\"popt\" class=\"screen pick\">\n  <div class=\"picktitle\">れんしゅう ― どれ？</div>\n  <div class=\"opgrid\" id=\"poptGrid\" style=\"grid-template-columns:1fr;width:min(460px,92vw)\"></div>\n  <div class=\"hint tap\" data-back=\"1\">Esc でもどる</div>\n</section>\n\n<section id=\"ptime\" class=\"screen pick\">\n  <div class=\"picktitle\">じかんは？</div>\n  <div class=\"timegrid\">\n    <div class=\"timecard\" data-time=\"limit\">\n      <div class=\"k\">1</div><div class=\"t\">じかん あり</div>\n      <div class=\"s\" id=\"ptimeLimitLabel\">1ぷん</div>\n    </div>\n    <div class=\"timecard\" data-time=\"free\">\n      <div class=\"k\">2</div><div class=\"t\">むせいげん</div>\n      <div class=\"s\">じぶんの ペースで</div>\n    </div>\n  </div>\n  <div class=\"hint tap\" data-back=\"1\">Esc でもどる</div>\n</section>\n\n<!-- 型を絞った練習。むせいげん（記録しない）のときだけ通る。\n     記録する経路に入れると、同じ型ばかりのブロック練習が log を偏らせ、\n     weak_child の平均がその型だけ短く出て、診断そのものが壊れる。 -->\n<section id=\"ptype\" class=\"screen pick\">\n  <div class=\"picktitle\">どれを れんしゅう する？</div>\n  <div class=\"opgrid\" id=\"ptypeGrid\" style=\"grid-template-columns:1fr;width:min(460px,92vw)\"></div>\n  <div class=\"hint tap\" data-back=\"1\">Esc でもどる</div>\n</section>\n\n<section id=\"play\" class=\"screen\">\n  <div id=\"pDiag\" hidden></div>\n  <div id=\"bar\"></div>\n  <div class=\"hud\">\n    <div class=\"medal\" id=\"playMedal\"></div>\n    <div class=\"label\" id=\"playLabel\"></div>\n  </div>\n  <div class=\"stage\">\n    <div class=\"cntbox\"><span class=\"n\" id=\"count\">0</span><span class=\"l\">せいかい</span></div>\n    <div class=\"eq\" id=\"eq\"></div>\n  </div>\n  <div class=\"footnote\" id=\"footnote\"></div>\n  <div id=\"pad\">\n    <div class=\"key\" data-key=\"1\">1</div>\n    <div class=\"key\" data-key=\"2\">2</div>\n    <div class=\"key\" data-key=\"3\">3</div>\n    <div class=\"key\" data-key=\"4\">4</div>\n    <div class=\"key\" data-key=\"5\">5</div>\n    <div class=\"key\" data-key=\"6\">6</div>\n    <div class=\"key\" data-key=\"7\">7</div>\n    <div class=\"key\" data-key=\"8\">8</div>\n    <div class=\"key\" data-key=\"9\">9</div>\n    <div class=\"key\" data-key=\"0\">0</div>\n    <div class=\"key del\" data-key=\"Backspace\">⌫</div>\n    <div class=\"key ent\" data-key=\"Enter\">こたえ<br>あわせ</div>\n  </div>\n  <div id=\"primeKeys\" aria-label=\"素数キー\"></div>\n  <div id=\"missline\"></div>\n  <div id=\"countdown\"></div>\n</section>\n\n<!-- 終わった協力プレイの見返し。できるのは自分（自分のグループ）の色を目立たせることだけ（他の人の色は選べない） -->\n<div id=\"coopRv\" hidden>\n  <canvas id=\"coopRvCv\" aria-label=\"きょうりょくの もよう\"></canvas>\n  <div class=\"bar\">\n    <button type=\"button\" id=\"coopRvClose\">とじる</button>\n    <button type=\"button\" id=\"coopRvMine\"><span class=\"me\" id=\"coopRvDot\"></span><span id=\"coopRvMineT\">じぶんの いろを 目立たせる</span></button>\n    <span class=\"tot\" id=\"coopRvTot\"></span>\n  </div>\n  <div class=\"msg\" id=\"coopRvMsg\"></div>\n</div>\n<!-- 協力モード中だけ出る自分の色の印（Core.gs の coop が active のとき）。\n     画面のどこに居ても出せるよう、どの section にも入れず fixed で重ねる -->\n<div id=\"coop\">\n  <span class=\"emblem\"><canvas id=\"coopEmblem\"></canvas></span>\n  <span><span class=\"a\" id=\"coopA\">協力プレイ中</span>\n  <span class=\"b\"><span class=\"dot\" id=\"coopDot\"></span><span id=\"coopB\">あなたの色</span></span></span>\n</div>\n\n<section id=\"result\" class=\"screen\">\n  <div class=\"rank\" id=\"rank\"></div>\n  <div class=\"score\" id=\"finalScore\">0</div>\n  <div class=\"score-label\">せいかい</div>\n  <div class=\"stats\">\n    <div class=\"stat\"><b id=\"acc\">0%</b><span>せいとうりつ</span></div>\n    <div class=\"stat\"><b id=\"best\" class=\"best\">0</b><span id=\"bestLbl\">ハイスコア</span></div>\n  </div>\n  <div id=\"rvBreakdown\" class=\"rv-breakdown\" hidden></div>\n  <div class=\"hint\"><span class=\"tap\" data-act=\"again\">Enter でもう1回</span>\n    &nbsp;·&nbsp; <span class=\"tap\" data-back=\"1\">Esc でもどる</span></div>\n  <div class=\"saving\" id=\"saving\"></div>\n</section>\n\n<div id=\"msg\"></div>\n\n");
  var bm = document.getElementById("lbBootMsg"); if (bm) bm.remove(); })();

var SRV = (typeof google !== 'undefined' && google.script && google.script.run);
/*
 * この画面がどの単元か。サーバーがページを返すときに埋め込む（doGet はテンプレートとして評価する）。
 * localStorage の控え（起動の控え・未送信の記録）を単元ごとに分けるのに使う。
 * GAS のウェブアプリは、どの単元も同じ置き場（iframe の location.pathname は /userCodeAppPanel）で動くため、
 * パスで分けると単元どうしで控えが混ざる。あまりのあるわり算を開いたのに九九の控えが先に描かれ、
 * サーバーの応答が失敗すると九九のまま残っていた。
 */
var APP_ID = String(window.LB_APP_ID || "");

/* モードはサーバー（Unit.gs）から受け取る。この画面は単元を知らない */
var MODES = {}, MODES_ALL = [], LOCKED = {};
/* 正答回数による段階解放（クラスで入っている時だけ { モード: 必要な正答回数 }）。
 * 閉じているかの正本はサーバー（boot の locked・startSession）。本番を終えて正答回数が届いたら、
 * 次の boot を待たずにここで開けて見せる（同じ式なので、サーバーも同じ判定で通す） */
var NUNLOCK = null;
function nUnlockRelock_(){
  if(!NUNLOCK) return;
  var n = menuFigCount_();
  Object.keys(LOCKED).forEach(function(id){
    var m = MODES[id], need = m && Number(NUNLOCK[m.pair || m.id]);
    if(need && n >= need && /せいかいの かいすう/.test(LOCKED[id])) delete LOCKED[id];
  });
}
/* boot() の結果を1度でも反映したか。
   公開モードが0件のとき、起動待ちなのか「教師がまだ開いていない」のかを
   区別するために要る。両方を『よみこみ中…』と出すと、
   通信が止まったように見えて教師・児童とも打つ手が分からなくなる。 */
var BOOTED = false;
/* この画面が前提にする Core.gs の版。貼り替えを片方だけ忘れたときに検知する。
   あえて手書きにする：スクリプレットで ENGINE_VER を埋めると稼働中の Core.gs の
   値が入り、応答の版と必ず一致して検知できなくなる。版を上げるときは
   Core.gs の ENGINE_VER と index.html・teacher.html の WANT_VER の3か所を一緒に上げる */
var WANT_VER = 10;
/* 単位名 → 色。Unit.gs が決める（この画面は単位の名前を知らない） */
var UNITS = {};
/* 自動確定の桁数の「宣言」。boot() が Unit.gs から運んでくる。
   ここに UNIT という名前を使わないのは、単元オブジェクトそのものが
   クライアントに在るかのように見えると、出題ロジックを呼びたくなるため。
   この画面が持ってよいのは宣言された桁数だけ。 */
var DIGITCAP = {};
/* 欄キー → 合計で判定するときの換算率。Unit.gs が決める（例 {km:1000, m:100, cm:1}） */
var SCALE = {};
/* 欄キー → 数字の字形。Unit.gs が決める（例 {'しょう':['','一','二',…,'九']}）。
   宣言された欄だけ、打った数字をこの表の字で描く。九九の「八九72」のように、
   数字より漢数字のほうが唱え方に近い場面があるため。画面は意味を知らない */
var GLYPH = {};
/* 問題が自分の並べ方（rows）を持つとき、欄の位置を表すトークン */
var SLOT = '_';
/* 打ち終えた答えの残像。1枚だけ持つ（速く続けて正解しても積み上げない） */
var ghostEl = null, ghostTimer = 0;
/* 欄キー → その欄を目立たせる色。Unit.gs が決める。
   色だけに意味を持たせないため、色を宣言した欄は下線も太くし、薄く塗る（共通画面が束ねる）。
   色覚型によっては色相が潰れるので、太さと塗りのほうが最後まで残る手がかりになる。
   塗りが要るのは、いま打っている欄では下線が学年の色に変わって色が消えるため。
   空欄のあいだも「ここは答えになる欄だ」が出ていないと、意味が伝わらない */
var SLOTCOLOR = {};
/* 演算子トークン → 表示記号。四則は全単元共通なのでここに置く */
var OPS = {'+':'+', '-':'−', '×':'×', '÷':'÷', '=':'='};

/* キュー項目（サーバーが packQueue_ で組み立てる1問の配列）の位置づけ。
   写し元は common/Core.gs の QI_ — contract.test.cjs が一致を検査する。
   添字はここから引く（x[QI.F] のように）。配列の並び自体は変えない */
var QI = { Q:0, F:1, ANS:2, RULER:3, T:4, DIAL:5, ROWS:6, VEIL:7, FIG:8, COL:9, META:10 };
var IS_REVIEW = false, RV_READY = true, RV_STATS = null, RV_LEARNED_N = 0, rvSessMap = {};
/* 児童画面の語は漢字にふりがなを付ける。[漢字, よみ] の並びは長い語から当てる。
   単元名・型の名前は Unit.gs にふりがなが無いので、ここの辞書で付ける（辞書に無い漢字はそのまま出る） */
var RV_RUBY = [
  ['正解率','せいかいりつ'],['正解数','せいかいすう'],['正解','せいかい'],['単元順','たんげんじゅん'],['少','すく'],['高','たか'],['多','おお'],['決','き'],['以','い'],['最近','さいきん'],['本','ほん'],['厚','あつ'],['順','じゅん'],['低','ひく'],['型','かた'],
  ['単位分数','たんいぶんすう'],['練習中','れんしゅうちゅう'],['数直線','すうちょくせん'],['関係図','かんけいず'],['同分母','どうぶんぼ'],['九九表','くくひょう'],
  ['何倍','なんばい'],['何十','なんじゅう'],['何百','なんびゃく'],['一兆','いっちょう'],['一万','いちまん'],['一億','いちおく'],
  ['十分','じゅうぶん'],['百分','ひゃくぶん'],['分数','ぶんすう'],['小数','しょうすう'],['大小','だいしょう'],['中心','ちゅうしん'],
  ['半径','はんけい'],['直径','ちょっけい'],['筆算','ひっさん'],['空位','くうい'],['以内','いない'],['等分','とうぶん'],['包含','ほうがん'],
  ['九九','くく'],['自分','じぶん'],['学習','がくしゅう'],['結果','けっか'],['全部','ぜんぶ'],['得意','とくい'],['練習','れんしゅう'],
  ['先生','せんせい'],['単元','たんげん'],['記録','きろく'],['問題','もんだい'],['復習','ふくしゅう'],['今回','こんかい'],['出','だ'],
  ['倍','ばい'],['第','だい'],['量','りょう'],['数','かず'],['万','まん'],['残','のこ'],['億','おく'],['兆','ちょう'],['位','くらい'],
  ['千','せん'],['百','ひゃく'],['十','じゅう'],['一','いち'],['分','ぶん'],['何','なん'],['算','ざん'],['円','えん'],['球','きゅう'],
  ['切','き'],['口','くち'],['後','ご'],['正','ただ'],['式','しき'],['回','かい'],['段','だん'],['長','なが'],['超','ちょう'],
  ['大','おお'],['中','ちゅう'],['別','べつ'],['習','なら'],['決','き'],['少','すく'],['伝','つた'],['問','もん'],['年','ねん']
];
/** 文字列をエスケープし、辞書の漢字にふりがなを付けた HTML にする */
function rvRuby_(t){
  var s = String(t == null ? '' : t), out = '', i = 0;
  outer: while(i < s.length){
    for(var k = 0; k < RV_RUBY.length; k++){
      var w = RV_RUBY[k][0];
      if(s.substr(i, w.length) === w){ out += '<ruby>' + esc(w) + '<rt>' + esc(RV_RUBY[k][1]) + '</rt></ruby>'; i += w.length; continue outer; }
    }
    out += esc(s.charAt(i)); i++;
  }
  return out;
}
var RV_STATUS_LBL = { good: '得意', weak: 'もっと練習', learning: '練習中', upcoming: 'これから' };
/* 状態は記号で出す。形が違うので色に頼らず見分けられる。意味は見出しの凡例に1回だけ書く */
var RV_STATUS_SYM = { good: '◎', learning: '○', weak: '△', upcoming: '－' };
var RV_STATUS_ORDER = ['good', 'learning', 'weak', 'upcoming'];
/** 同じ学年の単元しか並ばないので、頭の「3ねん」などは落とす */
function rvTitle_(t){ return String(t || '').replace(/^\s*\d+\s*(ねん|年)\s*/, ''); }

function applyQuestionMeta_(q){
  if(!IS_REVIEW || !q || !q.meta) return;
  var m = q.meta;
  UNITS = m.units || {};
  DIGITCAP = m.digitCap || {};
  SCALE = m.scale || {};
  GLYPH = m.glyph || {};
  SLOTCOLOR = m.slotColor || {};
  COLDIR_OK = !!m.colDir;
  INTERACTION = m.interaction || null;
}
function rvRecordBreakdown_(q, hit){
  if(!IS_REVIEW || !q || !q.meta) return;
  var uid = q.meta.srcUnit || 'other';
  var row = rvSessMap[uid] || (rvSessMap[uid] = { title: q.meta.srcTitle || uid, ok: 0, n: 0 });
  row.n++;
  if(hit) row.ok++;
}
function renderRvBreakdown_(){
  var el = $('rvBreakdown');
  if(!el) return;
  var keys = Object.keys(rvSessMap);
  if(!IS_REVIEW || !keys.length){ el.hidden = true; el.innerHTML = ''; return; }
  el.hidden = false;
  el.innerHTML = '<div class="rv-bt">' + rvRuby_('今回の 単元別') + '</div><div class="rv-grid">' + keys.map(function(k){
    var r = rvSessMap[k];
    return '<div class="rv-cell rv-bcell"><span class="rv-uname">' + esc(rvTitle_(r.title)) + '</span>' +
      '<span class="rv-bnum"><b>' + r.ok + '</b> / ' + r.n + ' もん</span></div>';   // 2行の単元名にふりがなが重なるので、ここはひらがな
  }).join('') + '</div>';
}
/* 3年生TAで出せる問題が無い時（単元ごとに配った・既習が未設定）は始めない。理由は開始画面の枠に出ている */
function rvCanPlay_(){ return !IS_REVIEW || (RV_READY && RV_LEARNED_N > 0) || !!CFG.guest; }
/* 3年生TAの背景：黄色い廊下の左右の壁に本棚（名札なし）。動かない絵。
   メニューを出した時・画面の大きさが変わった時・本だなを畳んだ時だけ描く（課題の外・軽さ：learning-motivation M4・M5・M8） */
var RV_BG_COLORS = ['#D9826B','#6E9BD1','#86B66A','#B98BD6','#E0B54F','#5FB8A8','#D97FA4','#9C8B6E','#7FA7C4'];
function rvBgDraw_(){
  var cv = $('rvBg');
  if(!cv) return;
  if(!IS_REVIEW){ cv.hidden = true; return; }
  var host = $('start'), W = host.clientWidth, H = host.clientHeight;
  if(!W || !H) return;
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.hidden = false;
  var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  var off = host.classList.contains('shelf-off') || !host.classList.contains('shelfmode');
  var vx = W * (off ? .5 : .62), vy = H * .4, bw = W * .16, bh = H * .18, L = vx - bw / 2, R = vx + bw / 2, T = vy - bh / 2, B = vy + bh / 2;
  function poly(p, fill, stroke){ c.beginPath(); c.moveTo(p[0][0], p[0][1]); for(var i = 1; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); c.closePath();
    if(fill){ c.fillStyle = fill; c.fill(); } if(stroke){ c.strokeStyle = stroke; c.lineWidth = 1; c.stroke(); } }
  poly([[0,0],[W,0],[R,T],[L,T]], '#F3EFD2');
  poly([[0,H],[W,H],[R,B],[L,B]], '#E3D7A6');
  poly([[0,0],[L,T],[L,B],[0,H]], '#EFE4AE');
  poly([[W,0],[R,T],[R,B],[W,H]], '#ECE0A7');
  poly([[L,T],[R,T],[R,B],[L,B]], '#F6F0CF');
  for(var k = 0; k < 5; k++){ var s = Math.pow(.55, k), lw = W * .18 * s, yy = T - (T - H * .05) * s;
    c.fillStyle = 'rgba(255,255,245,.95)'; c.fillRect(vx - lw / 2, yy - 12 * s, lw, 20 * s); }
  // 壁の点：side 0=左 1=右、d 0=手前 1=奥、hf 0=床 1=天井
  function wp(side, d, hf){ var x = side ? W + (R - W) * d : L * d, yb = H + (B - H) * d, yt = T * d; return [x, yb + (yt - yb) * hf]; }
  c.globalAlpha = .7;   // 前面の本だな・カードより目立たせない
  [[0,.05,.45],[0,.5,.9],[1,.05,.45],[1,.5,.9]].forEach(function(cs, bi){
    var side = cs[0], d0 = cs[1], d1 = cs[2], top = .66;
    poly([wp(side,d0,0), wp(side,d1,0), wp(side,d1,top), wp(side,d0,top)], '#B98E5E');
    for(var sh = 0; sh < 5; sh++){
      var h0 = .03 + sh * (top - .05) / 5, h1 = h0 + (top - .05) / 5 - .02;
      poly([wp(side,d0+.01,h0), wp(side,d1-.01,h0), wp(side,d1-.01,h1), wp(side,d0+.01,h1)], '#8A6540');
      var n = 9 + ((sh + bi) % 4);
      for(var j = 0; j < n; j++){
        var a = d0 + .015 + (d1 - d0 - .03) * j / n, b = d0 + .015 + (d1 - d0 - .03) * (j + .85) / n, ht = h0 + (h1 - h0) * (.6 + ((j * 7 + sh * 3 + bi) % 5) * .08);
        poly([wp(side,a,h0), wp(side,b,h0), wp(side,b,ht), wp(side,a,ht)], RV_BG_COLORS[(j + sh * 3 + bi) % 9], 'rgba(40,30,20,.3)');
      }
    }
  });
  c.globalAlpha = 1;
}
/* 自分の本だな。1冊＝1単元。
   - 2段で RV_SHELF_CAP 冊。わくわく算数3年の単元のうち TA にするもの（2時間以下の小単元は TA にしないので数えない）が、
     全部いちばん厚くなっても入る数。令和6年度版 わくわく算数3上・3下 年間指導計画で3時間以上の単元17に、
     2時間でも TA にする 7 たし算とひき算（暗算）を足して18（除いた単元：13 計算のじゅんじょ 1・15 式と計算 2・そろばん 2）
   - 厚さは解いた問題数（全期間）。いちばん多い本を最大の厚さにし、平方根で差を縮める
   - 並び（単元の順・厚い順・正答率の低い順）と畳み具合は端末に覚える */
var RV_SHELF_CAP = 18;
var RV_SPINE_COLORS = ['#E7A08C','#9DBCE3','#B5D49A','#D2B4E6','#F0D27C','#93D2C6','#EAA9C3','#CDBE9E','#A9C7DD'];
var RV_SORTS = [
  { k: 'unit', label: '単元順' },
  { k: 'acc', label: '正解率の 高い 順' },
  { k: 'ok', label: '正解数の 多い 順' }
];
function rvSortOrder_(units, k){
  var ord = units.map(function(_, i){ return i; });
  if(k === 'ok') ord.sort(function(a, b){ return (units[b].allOk || 0) - (units[a].allOk || 0) || a - b; });   // 全期間の正解数
  if(k === 'acc') ord.sort(function(a, b){   // 最近の正解率。まだ記録の無い本は右の端
    var x = units[a].acc, y = units[b].acc;
    if(x == null && y == null) return a - b;
    if(x == null) return 1;
    if(y == null) return -1;
    return y - x || a - b;
  });
  return ord;
}
function rvLsGet_(k, d){ try { var v = localStorage.getItem(k + APP_ID); return v == null ? d : v; } catch (e) { return d; } }
function rvLsSet_(k, v){ try { localStorage.setItem(k + APP_ID, v); } catch (e) {} }
function renderReviewStats_(){
  var el = $('rvShelf'), start = $('start');
  if(!el) return;
  rvShelfKeys_ = null;
  if(!IS_REVIEW){ el.hidden = true; el.innerHTML = ''; start.classList.remove('shelfmode', 'shelf-off'); return; }
  el.hidden = false;
  start.classList.add('shelfmode');
  var st = RV_STATS, units = (st && st.units) || [], total = (st && st.totalAnswers) || 0;
  var note = !RV_READY ? 'この ページでは 問題が 出せません。先生に 伝えてね。'
    : CFG.guest ? '先生のためし用です。児童の本だなは、学習BASEで児童の代わりに開くと見られます。'
    : !RV_LEARNED_N && !units.length ? '先生が まだ 習った 単元を 決めて いません。'
    : !units.length ? 'まだ 記録が 少ないよ。問題に ちょうせん しよう！' : '';
  var sortK = rvLsGet_('rvSort:', 'unit');
  if(!RV_SORTS.some(function(s){ return s.k === sortK; })) sortK = 'unit';
  var html = '<div class="sh-case"><div class="sh-plate"><span class="sh-pt">' + rvRuby_('自分の 本だな') + '</span>' +
    (note ? '' : '<button type="button" class="sh-sortbtn" aria-haspopup="true" aria-expanded="false" aria-controls="shMenu">ならび ▾</button>' +
      '<div class="sh-menu" id="shMenu" role="menu" hidden>' + RV_SORTS.map(function(s){
        return '<button type="button" role="menuitemradio" data-k="' + s.k + '" aria-checked="' + (s.k === sortK) + '">' + rvRuby_(s.label) + '</button>';
      }).join('') + '</div>') + '</div>';
  html += note ? '<div class="sh-note"><div>' + (CFG.guest && RV_READY ? esc(note) : rvRuby_(note)) + '</div></div>' : '<div class="sh-rows"></div>';
  html += '<div class="sh-leg">' + RV_STATUS_ORDER.map(function(k){
    return '<span><span class="rv-sym ' + k + '" aria-hidden="true">' + RV_STATUS_SYM[k] + '</span>' + rvRuby_(RV_STATUS_LBL[k]) + '</span>';
  }).join('') + '</div><div class="sh-total">' + (!note && !RV_LEARNED_N ? rvRuby_('先生が まだ 習った 単元を 決めて いません。') + ' ' : '') + rvRuby_('これまで ') + total + ' ' + rvRuby_('問') + '</div></div>';
  html += '<div id="shOpen" role="dialog" aria-modal="true" aria-label="単元の けっか" hidden></div>';
  var isOff = rvLsGet_('rvShelf:', '1') === '0';
  html += '<button type="button" class="sh-tog" aria-expanded="' + !isOff + '" aria-label="本だな"><span class="ar" aria-hidden="true">' + (isOff ? '▶' : '◀') + '</span><span>ほ</span><span>ん</span><span>だ</span><span>な</span></button>';   // 細いつまみには ふりがなが入らないので ひらがなを1字ずつ
  el.innerHTML = html;
  start.classList.toggle('shelf-off', isOff);

  var tog = el.querySelector('.sh-tog');
  tog.addEventListener('click', function(){
    isOff = !isOff;
    start.classList.add('sh-anim');   // 動かすのは押した時だけ（開いた時は動かさない）
    clearTimeout(rvShelfAnimT_); rvShelfAnimT_ = setTimeout(function(){ start.classList.remove('sh-anim'); if(rvShelfFit_) rvShelfFit_(); }, 300);
    start.classList.toggle('shelf-off', isOff);
    tog.setAttribute('aria-expanded', String(!isOff));
    tog.querySelector('.ar').textContent = isOff ? '▶' : '◀';
    rvLsSet_('rvShelf:', isOff ? '0' : '1');
    rvBgDraw_();
  });
  if(note) return;

  var maxAll = Math.max.apply(null, units.map(function(u){ return u.all || 0; }).concat([1]));
  var perRow = Math.ceil(Math.max(RV_SHELF_CAP, units.length) / 2);
  var rowsEl = el.querySelector('.sh-rows');
  function books(ord){
    var out = '';
    var half = Math.ceil(ord.length / 2);   // 2段に半分ずつ（幅は perRow 冊ぶんで決めるので、増えてもはみ出さない）
    [ord.slice(0, half), ord.slice(half)].forEach(function(r){
      out += '<div class="sh-row">' + r.map(function(i){
        var u = units[i], stt = RV_STATUS_SYM[u.status] ? u.status : 'upcoming', name = rvTitle_(u.title);
        var f = Math.sqrt((u.all || 0) / maxAll);
        return '<button type="button" class="sh-book' + (stt === 'good' ? ' gold' : '') + '" data-i="' + i + '" data-f="' + f.toFixed(3) + '"' +
          ' aria-haspopup="dialog" aria-label="' + esc(name + ' ' + RV_STATUS_LBL[stt]) + '"' +
          ' style="height:' + (84 + ((i * 17) % 4) * 4) + '%;background:' + RV_SPINE_COLORS[i % RV_SPINE_COLORS.length] + '">' +
          '<span class="sh-in"><span class="sy rv-sym ' + stt + '">' + RV_STATUS_SYM[stt] + '</span>' +
          '<span class="nm">' + name.split('').map(function(ch){ return '<span>' + esc(ch) + '</span>'; }).join('') + '</span></span>' +   // 1字ずつ積む（字体の縦書き対応に頼らない）
          (stt === 'good' ? '' : '<span class="bands"></span>') + '</button>';
      }).join('') + '</div><div class="sh-board"></div>';
    });
    return out;
  }
  // 厚さと中身の位置を、段の実際の大きさから px で決める
  function fit(){
    rowsEl.querySelectorAll('.sh-row').forEach(function(row){
      var w = row.clientWidth - 12, gap = 3;
      var tmax = Math.max(24, Math.floor((w - (perRow - 1) * gap) / perRow));
      var top = Math.round(row.clientHeight * .16) + 40;   // いちばん低い本（84%）の上端の金の装丁より下から始める
      row.querySelectorAll('.sh-book').forEach(function(b){
        b.style.width = Math.round(tmax * (.6 + .4 * Number(b.getAttribute('data-f')))) + 'px';
        b.querySelector('.sh-in').style.top = (top - (row.clientHeight - b.offsetHeight)) + 'px';
        var inH = b.offsetHeight - (top - (row.clientHeight - b.offsetHeight)) - 42;   // 中身に使える高さ（下の装丁より上）
        var fs = Math.max(9, Math.min(14, Math.floor((inH - 24 - 6 - 10) / (4 * 1.12))));   // 記号・すき間・余白を引き、4字が入る大きさ
        b.querySelector('.nm').style.fontSize = fs + 'px';
      });
    });
  }
  var menu = el.querySelector('.sh-menu'), sbtn = el.querySelector('.sh-sortbtn');
  function sortBy(k){
    sortK = k;
    rowsEl.innerHTML = books(rvSortOrder_(units, k));
    menu.querySelectorAll('button').forEach(function(b){ b.setAttribute('aria-checked', String(b.getAttribute('data-k') === k)); });
    rowsEl.querySelectorAll('.sh-book').forEach(function(b){ b.addEventListener('click', function(){ openBook(Number(b.getAttribute('data-i')), b); }); });
    fit();
  }
  function showMenu(on){ menu.hidden = !on; sbtn.setAttribute('aria-expanded', String(on)); }
  sbtn.addEventListener('click', function(e){ e.stopPropagation(); showMenu(menu.hidden); });
  menu.querySelectorAll('button').forEach(function(b){
    b.addEventListener('click', function(e){ e.stopPropagation(); var k = b.getAttribute('data-k'); rvLsSet_('rvSort:', k); sortBy(k); showMenu(false); sbtn.focus(); });
  });
  el.onclick = function(){ if(!menu.hidden) showMenu(false); };   // 描き直しても重ねて付かない

  var ov = $('shOpen'), back = null;
  function closeBook(){ ov.hidden = true; ov.innerHTML = ''; if(back) back.focus(); }
  function openBook(i, from){
    var u = units[i], stt = RV_STATUS_SYM[u.status] ? u.status : 'upcoming';
    back = from;
    var full = rvTitle_(u.fullTitle || u.title);
    ov.innerHTML = '<div class="ob" style="--cv:' + RV_SPINE_COLORS[i % RV_SPINE_COLORS.length] + '"><button type="button" class="ob-close" aria-label="とじる">✕</button>' +
      '<div class="pg pl"><h3>' + rvRuby_(full) + '</h3>' +
      '<div class="ob-st"><span class="big rv-sym ' + stt + '">' + RV_STATUS_SYM[stt] + '</span><span class="ob-lbl">' + rvRuby_(RV_STATUS_LBL[stt]) + '</span></div>' +
      '<dl class="ob-kv"><dt>' + rvRuby_('最近の 正解率') + '</dt><dd class="pct">' + (u.acc == null ? '－' : u.acc + '%') + '</dd>' +
      '<dt>' + rvRuby_('といた 問題') + '</dt><dd>' + (u.all || 0) + ' ' + rvRuby_('問') + '</dd>' +
      '<dt>' + rvRuby_('そのうち 正解') + '</dt><dd>' + (u.allOk || 0) + ' ' + rvRuby_('問') + '</dd></dl>' +
      '<p class="sub">' + rvRuby_('◎○△は 最近 といた 問題（これまでの 4分の1、少なくとも 20問）で 決まるよ。') + '</p></div>' +
      '<div class="pg pr"><h4>' + rvRuby_('モードごとの 結果') + '</h4>' + ((u.types || []).map(function(t){
        var ts = RV_STATUS_SYM[t.status] ? t.status : 'upcoming';
        return '<div class="r1"><div class="r1-n">' + rvRuby_(t.label) + '</div>' +
          '<div class="r1-h"><div class="r1-bar" aria-hidden="true"><i class="' + ts + '" style="width:' + (t.acc || 0) + '%"></i></div>' +
          '<span class="r1-s"><span class="rv-sym ' + ts + '" role="img" aria-label="' + RV_STATUS_LBL[ts] + '">' + RV_STATUS_SYM[ts] + '</span>' + (t.acc == null ? '' : t.acc + '%') + '</span></div>' +
          '<div class="r1-c">' + (t.all ? t.all + rvRuby_('問中 ') + (t.allOk || 0) + rvRuby_('問 正解') : rvRuby_('まだ といて いないよ')) + '</div></div>';
      }).join('') || rvRuby_('まだ 記録が ないよ')) + '</div></div>';
    ov.hidden = false;
    var cb = ov.querySelector('.ob-close');
    cb.addEventListener('click', closeBook);
    cb.focus();
  }
  ov.addEventListener('click', function(e){ if(e.target === ov) closeBook(); });
  rvShelfKeys_ = function(e){   // 開いた本・ならびが出ている間は、数字キーで裏のモードが始まらないようにする
    if(!ov.hidden){ if(e.key === 'Escape') closeBook(); else if(e.key === 'Tab' || e.key === 'Enter' || e.key === ' ') return true; return false; }
    if(!menu.hidden){ if(e.key === 'Escape'){ showMenu(false); sbtn.focus(); } else if(e.key === 'Tab' || e.key === 'Enter' || e.key === ' ') return true; return false; }
    return true;
  };
  sortBy(sortK);
  if(!rvShelfFitBound_){ rvShelfFitBound_ = true; window.addEventListener('resize', function(){ if(rvShelfFit_) rvShelfFit_(); }); }
  rvShelfFit_ = fit;
}
var rvShelfFitBound_ = false, rvShelfFit_ = null, rvShelfAnimT_ = 0, rvShelfKeys_ = null;
window.addEventListener('keydown', function(e){
  if(scr !== 'start' || !rvShelfKeys_ || rvShelfKeys_(e)) return;
  e.stopPropagation(); e.preventDefault();
}, true);

var CFG = {limitSec:60, missLimit:3, guest:false, open:{}};
var BEST = {}, MEDAL = {}, STARS = {}, PBEST = {};

var scr='none', mode=1, queue=[], qi=0;
var typed = {}, fi = 0;                    // 2欄入力の状態
var correct=0, attempts=0, miss=0, startT=0, raf=0, locked=false, ready=false;
var startAborted=false;                    // 開始が失敗した。カウントダウンを畳む合図
var items=[], curAns=[], shownAt=0, firstKeyAt=0, token='';
var practice=false, pMode=1, pTimed=false, pRecorded=false;
/* 絞って練習する問題型。'' なら絞らない（＝いろいろ混ぜる） */
var pType='';
/* 問題型のラベルと、モードごとに出る型。Unit.gs が決め、boot() が運んでくる */
var TYPES={}, TYPES_BY_MODE={}, RECO=[];   // RECO：先生が「★ おすすめを見せる」を選んだ型（学習BASE の指示）

var $ = function(id){ return document.getElementById(id); };
/* 待ちの表示：文の終わりの「…」を、回る点（.ldots）に置き換えて出す。正本は - の skills/ui-layout/SKILL.md「待ちの表示」 */
function setMsg(el, t){
  if(!el) return;
  t = String(t); var w = /…$/.test(t);
  el.textContent = w ? t.slice(0, -1) : t;
  if(w) el.insertAdjacentHTML('beforeend', '<span class="ldots" aria-hidden="true"></span>');
}

var eqEl=$('eq'), barEl=$('bar'), countEl=$('count');

/* サーバーから届く文字（モード名・型名・閉じている理由・URL 等）を innerHTML に流す時は esc に通す。
   教師画面・ハブと同じ実装（どこか1箇所で直しても、ほかの画面の esc は置き換えないこと）。
   例外：図（q.fig と rulerSVG/dialSVG の SVG）、unitSpan・slotSpan_・ghostHtml_ のように自分で要素を
   組み立てる断片は生のHTMLを必要とするので素のまま。数値（回数・ベスト・星の数）はそのまま連結する。 */
function esc(s){
  return String(s==null?'':s).replace(/[&<>"]/g, function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];
  });
}

/* ============================================================
 *  未送信データの退避
 * ============================================================ */
// 未送信の記録も単元ごとに分ける。以前の共通の置き場（km_pending）に残っているものは、読むだけ読んで送り直す
var PEND_KEY = 'km_pending_' + APP_ID;
// 置き場は token ごとの配列。1件だけだと、混んでいて送れなかった回が次の回の退避で上書きされて消える
function pendLoad(){
  var a = null;
  try{ a = JSON.parse(localStorage.getItem(PEND_KEY) || localStorage.getItem('km_pending') || 'null'); }catch(e){}
  if(!a) return [];
  return Array.isArray(a) ? a : [a];      // 以前の1件の形も読む
}
function pendWrite(a){
  try{
    if(a.length) localStorage.setItem(PEND_KEY, JSON.stringify(a));
    else localStorage.removeItem(PEND_KEY);
    localStorage.removeItem('km_pending');
  }catch(e){}
}
function pendSave(p){
  var a = pendLoad().filter(function(x){ return x && x.token !== p.token; });
  a.push(p); pendWrite(a);
}
function pendClear(tk){ pendWrite(pendLoad().filter(function(x){ return x && x.token !== tk; })); }
function pendFlush(){
  if(!SRV) return;
  pendLoad().forEach(function(p, k){
    if(!p || !p.token) return;
    // ロックの取り合いを避けるため、1件ずつ間を空ける
    setTimeout(function(){
      google.script.run.withSuccessHandler(function(r){
        if(r.ok){
          if(r.practice){ PBEST[r.mode]=r.best; }
          else { BEST[r.mode]=r.best; MEDAL[r.mode]=r.medal; if(r.star) STARS[r.mode]=r.star; floorAdd(r.mode, r.score); }
          renderMenu(); pendClear(p.token); PEND_TRY = 0;
          if(p.token === PEND_SHOWN && scr === 'result') $('saving').textContent = 'きろく できました';
        }
        else if(r.code==='gone' || r.code==='bad'){ pendClear(p.token); }
        else pendRetry_();                // 混んでいて弾かれた：間を置いてもう一度
      }).withFailureHandler(function(){ pendRetry_(); }).submitSession(p.token, p.items);
    }, k * 3000);
  });
}
/* 弾かれた記録を、間を置いて自分から送り直す。
   クラス全員が同じ1分の終わりに送ると、サーバーの順番待ち（10秒）を越えた児童の記録が弾かれる。
   以前は次に記録が通った時か次の起動まで待っていたが、次の回もまた一斉に終わるので同じ児童が弾かれ続け、
   協力プレイの締め切り（終了から10分）に間に合わず「参加していない」ことになっていた。
   一斉の送信が引いた後に通るよう、間は 4〜16秒でばらけさせ、回を重ねるごとに伸ばす。予約は1つだけ持つ */
var PEND_TRY = 0, PEND_T = 0, PEND_SHOWN = '', PEND_MAX = 8;
function pendRetry_(){
  if(PEND_T || PEND_TRY >= PEND_MAX || !pendLoad().length) return;
  var wait = (4000 + Math.random() * 12000) * Math.min(4, 1 + PEND_TRY * 0.5);
  PEND_TRY++;
  PEND_T = setTimeout(function(){ PEND_T = 0; pendFlush(); }, wait);
}

/** 学年の色を画面に入れる。値は Core.gs（GRADE_ACCENT_ 等）が正本で、ここは受け取るだけ */
function setPalette_(accent, alert, q){
  var ok = function(c){ return /^#[0-9A-Fa-f]{6}$/.test(c || ''); };
  if(ok(accent)) document.documentElement.style.setProperty('--acc', accent);
  if(ok(alert))  document.documentElement.style.setProperty('--alert', alert);
  if(ok(q))      document.documentElement.style.setProperty('--q', q);
}

/* ============================================================
 *  プレビュー用のダミー（GAS の外で画面を確認するときだけ使う）
 *  ここに単元の出題ロジックを書いてはいけない。サーバーと二重管理になる。
 * ============================================================ */
function previewItem(){
  return {q:['1','+','1'], f:[''], ans:{'':2}, ruler:null, t:null};
}

/* ============================================================
 *  背景の床（成長する図形）
 *  最初のメニューの背景に敷く非周期の床（既定はペンローズ。単元が UNIT.floorPattern で図形を選ぶ）。
 *  「標準の分数」（本番の累計正答を、そのサイトのモードごとの1分あたり平均正答で割って合算したもの。
 *  Core.gs の floorPace_ / bests_ が出す）× 教師が決める「1分あたりの育ち」の枚数だけ育ち、
 *    無地 → ① 輪郭線 → ② 太い菱形を学年の色で塗る → ③ 細い菱形を第二の色で塗る
 *  と、どの層も「育ち始める点」から外へ広がり、画面全体を覆い終えたら次の層へ進む。
 *
 *  単元が settings で floor_on / floor_per_answer を宣言したときだけ動く（宣言が無ければ 0 ＝出さない）。
 *  表示だけの仕組みで、出題にも採点にも関わらない。
 *
 *  児童端末（4GB の Chromebook）を前提にした軽さの規則：
 *  - 描くのは状態が変わった時だけ。常時動くループは持たない
 *  - 同じ色・同じ濃さの菱形は1本のパスに集めて1回で塗る（1枚ずつ色を切り替えると、それが重さの大半になる）
 *  - 床の計算はメニューを出した後に回す（押せるようになるまでの時間を床が遅らせない）
 *  - 育つ演出は本番を終えてメニューに戻った時の1回だけ。増えた菱形だけを描き足す
 *  - 菱形は必ず1枚まるごと描く（半分だけ塗られた菱形は作らない）
 * ============================================================ */
var FLOOR = { min: 0, pace: {}, tcm: {}, gw: {}, c2: '', pat: '', shown: null, tiles: [], thick: [], thin: [],
              W: 0, H: 0, dpr: 1, edge: 24, ox: 0, oy: 0, maskSig: '', anim: 0, pending: false, grew: false,
              replay: -1 };   // 見返しの段（-1＝見返していない、0＝無地 … 6＝今の育ち）

function floorOn_(){ return !MENUFIG && uset_('floor_on', 0) === 1; }   // メニューに正答回数の図を出す単元は、背景の床を描かない
/** 標準の1分あたりに増える枚数 ＝ 1正答あたりの育ち（教師の設定）× 基準の速さ（1分20問。Core.gs の FLOOR_REF_PER_MIN_ と同じ）。
    1正答の枚数は「設定値 × 20 ÷ そのモードの1分あたりの平均正答」になる */
var FLOOR_REF = 20;
function floorRate_(){ var r = uset_('floor_per_answer', 0.75); return (r > 0 ? r : 0.75) * FLOOR_REF; }

/**
 * 本番の正答を足す。正答の数ではなく「標準の分数」に直して足す：
 * そのモードの1分あたり平均正答で割る（解きにくいモードほど1問の重みが大きい）。
 * 次回の起動で古い控えから描いたときに縮んで見えないよう、控えも書き換える
 */
function floorAdd(mode, n){
  n = Number(n) || 0; if(n <= 0) return;
  var pace = Number(FLOOR.pace[mode]) || 20;
  FLOOR.min += n / pace; FLOOR.grew = true;   // 次にメニューが見えた時、増えた分を演出つきで見せる
  FLOOR.tcm[mode] = (Number(FLOOR.tcm[mode]) || 0) + n;
  nUnlockRelock_();
  try{ var c = bootCacheLoad(); if(c && c.floor){ c.floor.min = FLOOR.min; c.floor.tcm = FLOOR.tcm; bootCacheSave(c); } }catch(e){}
}

/* ---- 協力モード：自分の色の印 ----
   boot() / startSession() が運んでくる coop で描く。
   色の割り当ては教師画面（teacher.html）と同じ決まった手順：
   シードから色の候補を最遠点選択で選び、シードでシャッフルする。
   サーバーから届くのは自分の index だけ（他の児童の色は届かない）。
   協力プレイの共有の部品（色・起点・割当・枚数の見込み・描画の定数）は common/coop_shared.html に
   1つだけ置き、両画面に同じものを挿入する： */
var COOP = { active: false };
/* ============================================================
 *  協力プレイの共有層
 *
 *  児童画面（index.html）と教師画面（teacher.html）の <script> の中に
 *  <?!= include('coop_shared') ?> で同じものを挿入する。
 *  ここにある関数・定数は各画面に写しを置かない（片方だけ直すと色・割当・枚数が食い違う）。
 *  貼るファイルは1つ増えるが、協力プレイの振る舞いの正本はこのファイルだけになる。
 *  GAS プロジェクトでは HTML ファイルとして貼る（名前: coop_shared）。
 * ============================================================ */

/* ---- 見返し・モニターの縮尺と自動枚数の見込み ---- */
var CRV = { CVW: 3.6, CSMIN: 0.32, CZOOM_STEP: 0.72, CCOVER: 0.9, CAIM: 0.85, CPART: 0.9, CGAP: 25 };
var CGHOST = '16,23,40';   // 輪郭・にじみの色（床の FLOOR_LINE と同じ値）

/* ---- 色 ----
 * 色の候補：OKLab（見た目の差がほぼ距離に比例する色空間）で、色相10°ごと×明るさ4段×鮮やかさ2段のうち
 * 画面で出せるものを並べ、すでに選んだ色から最も遠い候補を順に取る（最遠点選択）。
 * 金色の角度で色相だけを回す旧手順は、明るさ・鮮やかさが揃いやすく似た色が多かった。
 * 明るさの差は色覚の型を問わず残るので、L に重み1.6をかけて明るさの違いを優先させる（重みは実測で調整、根拠は計算のみ）。
 * 29色すべてを見分けられる配色は存在しない。見分けは「自分の色を目立たせる」（色以外の手がかり）で行う */
function coopRng_(seed){ var s = seed >>> 0; return function(){ s = (s * 1103515245 + 12345) >>> 0; return (s >>> 8) / 16777216; }; }
function coopOkToRgb_(L, C, h){
  var a = C * Math.cos(h * Math.PI / 180), b = C * Math.sin(h * Math.PI / 180);
  var l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3), m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3),
      s = Math.pow(L - 0.0894841775 * a - 1.2914855480 * b, 3);
  var lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
             -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s];
  for(var i = 0; i < 3; i++){ if(lin[i] < -1e-4 || lin[i] > 1.0001) return null; }
  return lin.map(function(c){ c = Math.min(1, Math.max(0, c)); return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055)); });
}
function coopPalette_(n, seed){
  var rand = coopRng_(seed * 7919), h0 = rand() * 360, cand = [], i, j, h, L, C;
  var LS = [0.50, 0.61, 0.72, 0.83], CS = [0.10, 0.16];
  for(h = 0; h < 360; h += 10) for(i = 0; i < LS.length; i++) for(j = 0; j < CS.length; j++){
    L = LS[i]; C = CS[j];
    var rgb = coopOkToRgb_(L, C, h0 + h);
    if(rgb) cand.push({ L: L * 1.6, a: C * Math.cos((h0 + h) * Math.PI / 180), b: C * Math.sin((h0 + h) * Math.PI / 180), rgb: rgb.join(',') });
  }
  var cols = [], md = cand.map(function(){ return 1e9; }), k = Math.floor(rand() * cand.length);
  for(i = 0; i < n; i++){
    if(i > 0){ k = 0; for(j = 1; j < cand.length; j++) if(md[j] > md[k]) k = j; }
    var c = cand[k]; cols.push(c.rgb);
    for(j = 0; j < cand.length; j++){
      var d = (cand[j].L - c.L) * (cand[j].L - c.L) + (cand[j].a - c.a) * (cand[j].a - c.a) + (cand[j].b - c.b) * (cand[j].b - c.b);
      if(d < md[j]) md[j] = d;
    }
  }
  for(i = n - 1; i > 0; i--){ j = Math.floor(rand() * (i + 1)); var t = cols[i]; cols[i] = cols[j]; cols[j] = t; }
  return cols;
}
/* 協力の色は "r,g,b" 文字列。floorFam_（16進）と同じ5段の明暗にする */
function coopFam_(rgb){
  var c = rgb.split(',').map(Number);
  return [0, -0.1, 0.14, -0.18, 0.24].map(function(k){
    return c.map(function(v){ return Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k)); }).join(',');
  });
}

/* ---- 「1正答の枚数」の自動計算 ----
 * 見込みの正答 ＝ 人数 × 参加の割合 × 遊べる回数（時間 ÷（1回の秒＋間の秒））× 1回の正答（1分の正答 × 1回の分）。
 * 終わりに完成（最小の縮尺で9割）の CAIM まで育つ枚数にする。
 * CPART（参加して遊ぶ割合）と CGAP（1回ごとの結果画面・次の開始までの秒）は根拠のない仮定。
 * 保存した回の再生でだいたい合うことを確かめたもの */
function coopAutoRate_(p){
  var plays = p.minutes * 60 / (p.lim + CRV.CGAP);
  // wm：育ちの倍率の平均（どのモードがどれだけ遊ばれるかは分からないので、モードの倍率を平均して見込む）
  var expect = Math.max(1, p.n) * CRV.CPART * plays * p.pace * p.lim / 60 * (p.wm || 1);
  // used：続きからの回で、前の回までに使った枚数。残りの余白で決め直す（前の回の枚数は前の回のまま）
  return Math.max(0.5, Math.round((CRV.CAIM * p.tfin - (p.used || 0)) / expect * 10) / 10);
}

/* ---- 起点（児童画面と教師画面に同じものが挿入される。tests/coop.test.cjs が使う） ----
 * 起点ごとに担当が決まり、児童 i（グループなら組 g）の正答は起点 (i mod 起点の数) から近い順に、空いているタイルへ貼る。
 * 位置は最初の画面（縮尺1）の左上を (0, 0)、右下を (1, 1) とした割合 [u, v] で持つ（画面の大きさが違っても同じ所に来る）。
 * 既定の位置（coopOriginsN）：起点1つなら育ち始める点（vx, vy）だけで今までと同じ形、2つ以上なら最初の画面の中に格子状。
 * 教師が見本の上で動かした位置（pos）があればそれを使う。どの起点を誰が担当するかはシードで混ぜる（番号の若い児童がいつも同じ所、にならないように） */
function coopOriginsN(k, ox, oy, w, h){
  if(k <= 1) return [[ox / w, oy / h]];
  var cols = Math.max(1, Math.min(k, Math.round(Math.sqrt(k * 0.8 * w / (0.76 * h))))), rows = Math.ceil(k / cols), pts = [], r, c;
  for(r = 0; r < rows; r++){
    var inRow = Math.min(cols, k - r * cols);
    for(c = 0; c < inRow; c++) pts.push([0.1 + 0.8 * (c + 0.5 + (cols - inRow) / 2) / cols, 0.12 + 0.76 * (r + 0.5) / rows]);
  }
  return pts;
}
function coopOrigins(k, vx, vy, ox, oy, w, h, seed, pos){
  var custom = pos && pos.length === k, i, j, t;
  if(k <= 1 && !custom){ var a = [vx, vy]; a.anchor = true; return [a]; }   // 育ち始める点そのもの（並びを作り直さない）
  var pts = (custom ? pos : coopOriginsN(k, ox, oy, w, h)).map(function(q){ return [vx - ox + q[0] * w, vy - oy + q[1] * h]; });
  var sd = (seed * 131 + 7) >>> 0;
  for(i = pts.length - 1; i > 0; i--){ sd = (sd * 1103515245 + 12345) >>> 0; j = (sd >>> 8) % (i + 1); t = pts[i]; pts[i] = pts[j]; pts[j] = t; }
  return pts;
}
/* 起点ごとのタイルの並び。tiles はすでに育ち始める点から近い順なので、起点が育ち始める点1つならそのまま使う。
 * 起点が複数なら、まず自分の領域（いちばん近い起点が自分のタイル）を近い順に、埋まったら外のタイルを近い順に使う。
 * 近い順だけにすると、正答の多い隣の島が先に起点のまわりを埋め、正答の少ない子の島が他の島の縁に細く押し出された */
function coopOrders(tiles, pts){
  var n = tiles.length, i, k;
  if(pts.length === 1 && pts[0].anchor){ var id = new Int32Array(n); for(i = 0; i < n; i++) id[i] = i; return [id]; }
  var own = new Int32Array(n);
  for(i = 0; i < n; i++){
    var best = 0, bd = Infinity;
    for(k = 0; k < pts.length; k++){ var dd = Math.hypot(tiles[i].cx - pts[k][0], tiles[i].cy - pts[k][1]); if(dd < bd){ bd = dd; best = k; } }
    own[i] = best;
  }
  // 領域の外か・距離（1/8 px）・番号を1つの数にまとめ、型付き配列の速い並べ替えを使う（OUT と M は 2 の累乗なので % M で番号に戻る）
  var M = 2097152, OUT = 1099511627776, key = new Float64Array(n);
  return pts.map(function(p, pk){
    for(i = 0; i < n; i++) key[i] = (own[i] === pk ? 0 : OUT) + Math.floor(Math.hypot(tiles[i].cx - p[0], tiles[i].cy - p[1]) * 8) * M + i;
    key.sort();
    var o = new Int32Array(n); for(i = 0; i < n; i++) o[i] = key[i] % M;
    return o;
  });
}
function coopAlloc(ord){ return { ord: ord, ptr: new Int32Array(ord.length), used: new Uint8Array(ord.length ? ord[0].length : 0) }; }
/* 起点 o の担当の正答を1枚貼る先：その起点から近い順で、まだ空いている最初のタイル。空きが無ければ -1 */
function coopTake(A, o){
  var k = o % A.ord.length, ord = A.ord[k], p = A.ptr[k];
  while(p < ord.length && A.used[ord[p]]) p++;
  A.ptr[k] = p;
  if(p >= ord.length) return -1;
  A.used[ord[p]] = 1; return ord[p];
}
/* 完成に要る枚数：起点を順に1枚ずつ貼り、最小の縮尺の画面に入るタイルの9割が塗れるまでの枚数（担当の偏りは見込まない）。
 * 起点1つなら「近い順に並べて、画面に入るタイルの9割目まで」と同じ */
function coopFinOf(tiles, ord, inFin, cover){
  var tot = 0, i;
  for(i = 0; i < tiles.length; i++) if(inFin(tiles[i])) tot++;
  var need = Math.ceil(tot * cover), have = 0, placed = 0, A = coopAlloc(ord), o = 0;
  while(have < need){
    var j = coopTake(A, o); o = (o + 1) % ord.length;
    if(j < 0) break;
    placed++; if(inFin(tiles[j])) have++;
  }
  return need ? placed : 0;
}

/* 自分の色：児童ごとなら自分の index、グループなら自分の組の色（教師画面と同じ式） */
function coopMyColor_(){
  return COOP.mode === 'group'
    ? coopPalette_(COOP.gn || 1, COOP.seed * 31 + 11)[COOP.g || 0]
    : coopPalette_(COOP.n || 1, COOP.seed)[COOP.i || 0];
}
/* 協力モードの見張り：開いたままの画面にも、教師が始めたらすぐ印を出す。
   ただし恒常的な重さにしない：児童が画面を触っている間だけこの間隔で聞き、
   無操作が続く端末・閉じた端末は聞かない。触れた瞬間に1回聞いて見張りを再開する。
   coopPeek は軽い問い合わせ（自分の色に必要な分だけ。キャッシュ読み2つ程度） */
var COOP_WATCH_EVERY = 10000;      // 触っている間の間隔(ms)。ばらつきを足して散らす
var COOP_WATCH_IDLE_MS = 300000;   // この時間操作がなければ見張りを止める（5分）
var COOP_WATCH_PING_MS = 9000;     // 操作ごとの即時確認はこの間隔以内に絞る（連打で重ねない）
var coopWatchTimer = 0, coopIdleUntil = 0, coopLastPeek = -99999;
function coopWatchNext(ms){
  if(coopWatchTimer) clearTimeout(coopWatchTimer);
  coopWatchTimer = setTimeout(coopWatchRun, ms + Math.floor(Math.random() * 5000));
}
/* 児童の操作・画面への復帰を合図にする。止まっていれば今すぐ見に行き、触っている間だけ続く */
function coopPing(){
  var now = Date.now();
  coopIdleUntil = now + COOP_WATCH_IDLE_MS;
  if(now - coopLastPeek < COOP_WATCH_PING_MS || coopWatchTimer) return;
  coopWatchRun();
}
function coopWatchRun(){
  coopWatchTimer = 0;
  // 置いてあるだけ・閉じた端末は聞かない（次の操作や画面への復帰で再開する）
  if(!SRV || document.hidden || Date.now() > coopIdleUntil) return;
  coopLastPeek = Date.now();
  google.script.run.withSuccessHandler(function(r){
    if(r) coopPeekApply_(r);
    coopWatchNext(COOP_WATCH_EVERY);
  }).withFailureHandler(function(){ coopWatchNext(COOP_WATCH_EVERY); })
    .coopPeek(CFG.limitSec || 60);
}
document.addEventListener('pointerdown', coopPing, true);
document.addEventListener('keydown', coopPing, true);
/* 印に関係する分が変わった時だけ描き直す（変わらない再描画でチラつかない） */
function coopPeekApply_(r){
  var c = r || {};
  if(c.active === COOP.active && c.seed === COOP.seed && c.mode === COOP.mode &&
     c.i === COOP.i && c.g === COOP.g && c.gn === COOP.gn &&
     c.pat === COOP.pat && c.counts === COOP.counts && c.review === COOP.review && c.rid === COOP.rid) return;
  COOP = c;
  coopBadge_(practice);               // れんしゅう中は出さない（れんしゅうは数えない）
}

/* ===== 終わった協力プレイの見返し =====
 * 教師画面（teacher.html）の協力の図形と同じ規則で、最後の形を1枚だけ描く（動きや再生はしない）。
 * 数値（CRV）と枚数の見込み（coopAutoRate_）は共有層（coop_shared.html）のものを使う。
 * できる操作は「自分（自分の組）の色を目立たせる」だけ。色はモニターと同じ（回ごとのシードで決まり、新しく始めるたびに変わる）。
 * 名前・番号・組の一覧は届かない。 */
var RV = { d: null, hi: false, tiles: null, W: 0, H: 0 };
function coopRvOpen(){
  $('coopRv').hidden = false; RV.hi = false; RV.d = null; $('coopRvMine').classList.remove('on');
  setMsg($('coopRvMsg'), 'よみこみ中…'); $('coopRvTot').textContent = '';
  $('coopRvMine').style.visibility = 'hidden';
  var ctx = $('coopRvCv').getContext('2d'); ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0, 0, $('coopRvCv').width, $('coopRvCv').height);
  google.script.run.withSuccessHandler(function(d){
    if($('coopRv').hidden) return;
    if(!d || !d.ok){ $('coopRvMsg').textContent = (d && d.msg) || 'よみこめませんでした'; return; }
    RV.d = d; RV.tiles = null;
    $('coopRvMsg').textContent = '';
    var mine = d.mode === 'group' ? coopPalette_(d.gn || 1, d.seed * 31 + 11)[d.g || 0] : coopPalette_(d.n || 1, d.seed)[d.me || 0];
    $('coopRvDot').style.background = 'rgb(' + mine + ')';
    coopRvMineLabel();
    $('coopRvMine').style.visibility = '';
    /* 「じぶん」は教師の設定（mine）で出さないこともできる。古い Core は mine を返さないので、そのときは出す */
    $('coopRvTot').innerHTML = (d.mine === false ? '' : '<small>じぶん</small>' + coopRvMyTotal(d) + ' もん<i class="sep"></i>') + '<small>みんなで</small>' + esc(d.total) + ' もん';
    coopRvDraw();
  }).withFailureHandler(function(){ $('coopRvMsg').textContent = 'よみこめませんでした'; }).coopReview();
}
/* 自分の正答数：届いた正答の列から自分の index の分を足すだけ（サーバーへの問い合わせは増やさない）。続きからの回は前の回の分も含む */
function coopRvMyTotal(d){
  var n = 0; (d.ev || []).forEach(function(e){ if(e[1] === d.me) n += Number(e[2]) || 0; }); return n;
}
function coopRvClose(){ $('coopRv').hidden = true; RV.d = null; RV.tiles = null; }
function coopRvDraw(){
  var d = RV.d, cv = $('coopRvCv'), GF = window.GrowingFigures;
  if(!d || !GF || !GF.GENERATORS) return;
  var W = cv.clientWidth, H = cv.clientHeight; if(!W || !H) return;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var EDGE = Math.max(15, Math.min(28, Math.sqrt(W * H) / 40)), OX = W * 0.14, OY = H * 0.78;
  var VX = 1.1 * OX / CRV.CSMIN, VY = 1.1 * OY / CRV.CSMIN;
  if(!RV.tiles || RV.W !== W || RV.H !== H){
    var gen = GF.GENERATORS[d.pat] || GF.GENERATORS.penrose;
    RV.tiles = gen.make({ W: W * CRV.CVW, H: H * CRV.CVW, ox: VX, oy: VY, edge: EDGE, margin: EDGE * 2 }).map(function(t){
      var cx = 0, cy = 0; t.p.forEach(function(q){ cx += q[0]; cy += q[1]; }); cx /= t.p.length; cy /= t.p.length;
      return { p: t.p, h: t.h, dir: t.dir, d: Math.hypot(cx - VX, cy - VY), cx: cx, cy: cy };
    }).sort(function(a, b){ return a.d - b.d; });
    RV.ord = coopOrders(RV.tiles, coopOrigins(d.org || 1, VX, VY, OX, OY, W, H, d.seed || 1, d.orgPts));
    RV.W = W; RV.H = H;
  }
  var tiles = RV.tiles, ord = RV.ord, grp = d.mode === 'group', i;
  function view(sc){ return { x0: VX - OX / sc, x1: VX + (W - OX) / sc, y0: VY - OY / sc, y1: VY + (H - OY) / sc }; }
  function inV(t, vr){ return t.cx >= vr.x0 && t.cx <= vr.x1 && t.cy >= vr.y0 && t.cy <= vr.y1; }
  // 完成に要る枚数（最小の縮尺の画面に入るタイルの9割まで）→ 回ごとの「1正答の枚数」（続きからの回は残りの余白で）
  var vmin = view(CRV.CSMIN);
  var tfin = coopFinOf(tiles, ord, function(t){ return inV(t, vmin); }, CRV.CCOVER), used = 0, segr = [];
  (d.segs || []).forEach(function(g){
    var r = coopAutoRate_({ tfin: tfin, n: g.n, minutes: g.minutes, lim: g.lim, pace: g.pace, used: used, wm: d.wm || 1 });
    segr.push({ end: g.end, rate: r }); used += (Number(g.total) || 0) * r;
  });
  var rate = coopAutoRate_({ tfin: tfin, n: (d.n || 1) - (d.skip || 0), minutes: d.minutes || 10, lim: d.lim || 60, pace: d.pace || 20, used: used, wm: d.wm || 1 });
  function rateAt(t){ if(d.pri && t < d.pri){ for(var k = 0; k < segr.length; k++) if(t <= segr[k].end) return segr[k].rate; } return rate; }
  // 正答を順に、担当の起点（児童ごとなら index、グループなら組）から近い空きへ貼り、画面の9割が塗れたら1段ずつ引く（教師画面と同じ）
  var S = 1, vt = 0, pv = 0, vr = view(S), A = coopAlloc(ord);
  for(i = 0; i < tiles.length; i++){ tiles[i].k = -1; if(inV(tiles[i], vr)) vt++; }
  d.ev.forEach(function(e){
    var m = Math.round(e[2] * (e[4] || 1) * rateAt(e[0])), o = grp ? (e[3] || 0) : e[1];   // e[4]：その正答のモードの育ちの倍率
    while(m-- > 0){
      var j = coopTake(A, o); if(j < 0) break;
      tiles[j].k = e[1]; tiles[j].g = e[3];
      if(inV(tiles[j], vr)) pv++;
    }
    if(vt && pv / vt >= CRV.CCOVER && S > CRV.CSMIN){
      S = Math.max(CRV.CSMIN, S * CRV.CZOOM_STEP); vr = view(S); vt = 0; pv = 0;
      for(var q = 0; q < tiles.length; q++) if(inV(tiles[q], vr)){ vt++; if(tiles[q].k >= 0) pv++; }
    }
  });
  // 描く
  cv.width = W * DPR; cv.height = H * DPR;
  var ctx = cv.getContext('2d'), group = d.mode === 'group';
  var pal = group ? coopPalette_(d.gn || 1, d.seed * 31 + 11) : coopPalette_(d.n || 1, d.seed);
  var fams = pal.map(coopFam_);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H);
  ctx.setTransform(DPR * S, 0, 0, DPR * S, DPR * (OX - VX * S), DPR * (OY - VY * S)); ctx.lineJoin = 'round';
  // 菱形のパスは床の floorPoly_（FLOOR_UI 区画）と同じものを使う（closePath で閉じない）
  var base = new Path2D(), bk = {};
  for(i = 0; i < tiles.length; i++){
    var t = tiles[i]; if(!inV(t, vr)) continue;
    if(t.k < 0){ floorPoly_(base, t); continue; }
    var key = group ? (t.g || 0) : t.k;
    var mine = group ? (t.g === d.g) : (t.k === d.me);
    var a = (!RV.hi || mine) ? 1 : 0.10;
    var col = (fams[key] || fams[0])[t.dir] + '|' + a;
    (bk[col] = bk[col] || new Path2D()); floorPoly_(bk[col], t);
  }
  ctx.strokeStyle = 'rgba(' + CGHOST + ',0.12)'; ctx.lineWidth = .8 / S; ctx.stroke(base);
  for(var k2 in bk){ var p2 = k2.split('|');
    ctx.fillStyle = 'rgba(' + p2[0] + ',' + p2[1] + ')'; ctx.fill(bk[k2]);
    ctx.strokeStyle = 'rgba(' + CGHOST + ',' + (0.16 * Number(p2[1])) + ')'; ctx.lineWidth = .8 / S; ctx.stroke(bk[k2]);
  }
}
// 左上の灰色の札（「前回の協力プレイ」）が見返しの入口。協力中の札は押しても何も起きない
$('coop').addEventListener('click', function(){ if($('coop').classList.contains('past')) coopRvOpen(); });
$('coopRvClose').addEventListener('click', coopRvClose);
function coopRvMineLabel(){
  var d = RV.d || {};
  $('coopRvMineT').textContent = RV.hi ? 'もとに もどす'
    : (d.mode === 'group' ? 'じぶんの グループを 目立たせる' : 'じぶんの いろを 目立たせる');
  $('coopRvMine').classList.toggle('on', RV.hi);
}
$('coopRvMine').addEventListener('click', function(){
  RV.hi = !RV.hi; coopRvMineLabel(); coopRvDraw();
});
window.addEventListener('resize', function(){ if(!$('coopRv').hidden) coopRvDraw(); });
// 見返している間は、数字キーでモードが始まらないようにする（Esc で閉じる）
window.addEventListener('keydown', function(e){
  if($('coopRv').hidden) return;
  if(e.key === 'Escape') coopRvClose();
  e.stopPropagation(); e.preventDefault();
}, true);

/* 自分の色のフラクタル球（っぽい平面図）：協力画面と同じ生成器を小さい円に描く */
function coopBadge_(practice){
  var cv = $('coopEmblem'), el = $('coop');
  // れんしゅうは協力の正答に数えないので、印を出さない（出すと数えられていると思わせる）
  var on = !practice && !!(COOP.active && cv && window.GrowingFigures);
  // 協力をしていない間：自分のクラスの終わった回があれば「前回の協力プレイ」（灰色）にして、押すと見返せる
  var past = !COOP.active && !!COOP.review && !!cv;
  $('play').classList.toggle('coopOn', on);
  document.body.classList.toggle('coopOn', on);
  document.body.classList.toggle('coopPast', past);
  el.classList.toggle('past', past);
  if(past){ el.setAttribute('role', 'button'); el.setAttribute('aria-label', '前回の協力プレイを見る'); }
  else { el.removeAttribute('role'); el.removeAttribute('aria-label'); }
  if(past){
    el.classList.remove('off');
    $('coopA').textContent = '前回の協力プレイ';
    $('coopB').textContent = 'おして 見る';
    coopEmblem_('150,155,162', COOP.pat);
    return;
  }
  if(!on) return;
  // 協力の残りが1回分より短いと、この回は時間内に終わらないので数えない。色の印のままだと
  // 数えられていると思わせるので、印を薄くして「数えません」と出す（サーバーが counts=false を返す）
  var off = COOP.counts === false;
  el.classList.toggle('off', off);
  $('coopA').textContent = off ? '数えません' : '協力プレイ中';   // 右の表示（padding-left 160px）に重ならない長さ
  $('coopB').textContent = off ? '協力の 時間ぎれ'
                         : COOP.mode === 'group' ? 'あなたのグループの色' : 'あなたの色';
  var col = coopMyColor_();
  $('coopDot').style.background = 'rgb(' + col + ')';
  coopEmblem_(col, COOP.pat);
}
function coopEmblem_(col, pat){
  var cv = $('coopEmblem');
  if(!cv || !window.GrowingFigures) return;
  try{
    var d = 104, ctx = cv.getContext('2d');
    cv.width = d; cv.height = d;
    ctx.clearRect(0, 0, d, d);
    ctx.save();
    ctx.beginPath(); ctx.arc(d / 2, d / 2, d / 2 - 1, 0, 6.2832); ctx.clip();
    ctx.fillStyle = '#0A0F1E'; ctx.fillRect(0, 0, d, d);
    var G = window.GrowingFigures.GENERATORS, gen = G[pat] || G.penrose;
    var raw = gen.make({ W: d, H: d, ox: d / 2, oy: d / 2, edge: 7, margin: 3 });
    var fm = coopFam_(col), bk = {}, i, j, t, P, p, h;
    for(i = 0; i < raw.length; i++){
      t = raw[i]; P = new Path2D(); p = t.p;
      P.moveTo(p[0][0], p[0][1]); for(j = 1; j < p.length; j++) P.lineTo(p[j][0], p[j][1]); P.closePath();
      if(t.h){ h = t.h; P.moveTo(h[0][0], h[0][1]); for(j = 1; j < h.length; j++) P.lineTo(h[j][0], h[j][1]); P.closePath(); }
      (bk[t.dir] = bk[t.dir] || []).push(P);
    }
    for(var dir in bk){ ctx.fillStyle = 'rgb(' + fm[dir] + ')'; for(i = 0; i < bk[dir].length; i++) ctx.fill(bk[dir][i]); }
    ctx.restore();
    ctx.strokeStyle = 'rgb(' + col + ')'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(d / 2, d / 2, d / 2 - 3, 0, 6.2832); ctx.stroke();
  }catch(e){ /* 印が描けなくても遊びは止めない */ }
}


/* ---- 図形の生成器 ----
   design リポジトリ growing-figures/generators.js の写し。図形を直すときは向こうを正本として直し、
   check.cjs を通してからここへ写す。ここでは window.GrowingFigures に入る。
   写し元: sankisuguya-create/design growing-figures/generators.js @ 36315ca
   （写し直すときはこのピンと tests/fixtures/generators.<コミット>.js の原本を一緒に進める。手順は docs/ARCHITECTURE.md）
   FLOOR_GEN_BEGIN と FLOOR_GEN_END の印（引用符で囲んだ何もしない文）の間は、教師画面の床のプレビューがサーバー側で切り出して使う（Core.gs の floorGenSource_）。
   写し直すときも印は残す。印と同じ字面（引用符とセミコロンまで）をコメントに書かない（生のファイルを読むとコメントの中で切れる）。 */
'FLOOR_GEN_BEGIN';   // 印はコメントにしない（GAS の include がコメントを消すため）
/**
 * 成長する図形 — 生成器
 *
 * 生成器は「画面の大きさと育ち始める点」を受け取り、タイルの配列を返すだけの純粋な関数。
 * 並べ替え・文字の際の薄め・3層の育ち・描画は、使う側の共通エンジンが受け持つ（SPEC.md）。
 *
 *   make(g) → [{ p: [[x,y], ...], cls: 1|0, dir: 0..4 }, ...]
 *     g   = { W, H, ox, oy, edge, margin }
 *           W,H     画面の大きさ（CSS px）
 *           ox,oy   育ち始める点
 *           edge    タイル1枚の目安の大きさ（px）
 *           margin  分割の途中で捨てる判定に使う余白（px。edge×2 が目安）
 *     p   閉じた多角形の頂点（最後の点から最初の点へ閉じる）。1枚まるごと描く単位
 *     cls 1＝色1（学年の色）の層で塗る、0＝色2（サイトの色）の層で塗る
 *     dir 同じ色の中の明暗の段（0..4）。宝石の切子面のように少しずつ変える
 *
 * ブラウザでは window.GrowingFigures、Node では module.exports に入る。
 * 依存は無い。DOM にも触れない（Node で検査できる：check.cjs）。
 */
(function (root) {
  'use strict';
  var PHI = (1 + Math.sqrt(5)) / 2;

  function lerp(p, q, t) { return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; }
  function farthest(g) {
    var f = 0;
    [[0, 0], [g.W, 0], [0, g.H], [g.W, g.H]].forEach(function (p) {
      var dx = p[0] - g.ox, dy = p[1] - g.oy; f = Math.max(f, Math.sqrt(dx * dx + dy * dy));
    });
    return f;
  }
  function onScreen(g, pts, m) {
    var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0];
      if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1];
    }
    return x1 > -m && x0 < g.W + m && y1 > -m && y0 < g.H + m;
  }
  function dirOf(a, b) {
    var ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    return ((Math.round(ang / (Math.PI / 5)) % 5) + 5) % 5;
  }

  /* ペンローズ（P3）。ロビンソン三角形の置き換えを繰り返し、辺BCを共有する2枚を組にして菱形にする。
     色1＝太い菱形（72°）、色2＝細い菱形（36°） */
  function penrose(g) {
    var R = g.edge, k = 0, far = farthest(g), T = [], i, j;
    while (R < far + g.edge * 2) { R *= PHI; k++; }
    for (i = 0; i < 10; i++) {
      var b = [g.ox + R * Math.cos((2 * i - 1) * Math.PI / 10), g.oy + R * Math.sin((2 * i - 1) * Math.PI / 10)],
          c = [g.ox + R * Math.cos((2 * i + 1) * Math.PI / 10), g.oy + R * Math.sin((2 * i + 1) * Math.PI / 10)];
      if (i % 2 === 0) { var t = b; b = c; c = t; }
      T.push([0, [g.ox, g.oy], b, c]);
    }
    for (var s = 0; s < k; s++) {
      var N = [];
      for (j = 0; j < T.length; j++) {
        var c0 = T[j][0], A = T[j][1], B = T[j][2], C = T[j][3];
        if (c0 === 0) { var P = lerp(A, B, 1 / PHI); N.push([0, C, P, B], [1, P, C, A]); }
        else { var Q = lerp(B, A, 1 / PHI), S = lerp(B, C, 1 / PHI); N.push([1, S, C, A], [1, Q, S, B], [0, S, Q, A]); }
      }
      // 画面（＋余白）に掛からない三角形は、それ以上分割せずに捨てる。
      // 余白を菱形2枚分とるのは、画面の縁で菱形の片割れだけが残らないようにするため
      T = N.filter(function (t) { return onScreen(g, [t[1], t[2], t[3]], g.margin); });
    }
    function key(p) { return Math.round(p[0] * 8) + ',' + Math.round(p[1] * 8); }
    var pair = {}, out = [];
    for (j = 0; j < T.length; j++) {
      var tr = T[j], kb = key(tr[2]), kc = key(tr[3]),
          kk = tr[0] + '|' + (kb < kc ? kb + '|' + kc : kc + '|' + kb), o = pair[kk];
      if (!o) { pair[kk] = tr; continue; }
      delete pair[kk];
      out.push({ p: [tr[1], tr[2], o[1], tr[3]], cls: tr[0], dir: dirOf(tr[1], o[1]) });
    }
    return out;
  }

  /* de Bruijn の多重格子。N 方向の平行線の束を重ね、2本の線の交点ごとに菱形を1枚作る。
     N が奇数なら N 回対称、偶数なら 2N 回対称（N=4 で8回、N=6 で12回）。
     色1＝角が広い菱形（最小角が55°より大きい）、色2＝細い菱形。
     格子のずれ GAM を全部同じにすると3本以上の線が1点で交わり、重なりや隙間が出る。
     わずかにずらしてある（0.2 + 0.0137×j） */
  function multigrid(N, gam) {
    return function (g) {
      var E = [], GAM = [], j, step = (N % 2) ? 2 * Math.PI / N : Math.PI / N;
      for (j = 0; j < N; j++) { E.push([Math.cos(j * step), Math.sin(j * step)]); GAM.push(gam === undefined ? 0.2 + 0.0137 * j : gam); }
      var s = g.edge, R = farthest(g) + g.edge * 2, K = Math.ceil(2 * R / (N * s) * 1.15) + 2, out = [];
      for (var r = 0; r < N; r++) for (var q = r + 1; q < N; q++) {
        var er = E[r], eq = E[q], det = er[0] * eq[1] - er[1] * eq[0];
        var d = ((q - r) * step) % (2 * Math.PI), mn = Math.min(d, 2 * Math.PI - d);
        var cls = Math.min(mn, Math.PI - mn) > 55 * Math.PI / 180 ? 1 : 0;
        for (var kr = -K; kr <= K; kr++) for (var kq = -K; kq <= K; kq++) {
          var a = kr + GAM[r], b = kq + GAM[q];
          var x = (a * eq[1] - b * er[1]) / det, y = (b * er[0] - a * eq[0]) / det;   // 2本の線の交点
          var bx = 0, by = 0;
          for (j = 0; j < N; j++) {
            if (j === r || j === q) continue;
            var Kj = Math.ceil(x * E[j][0] + y * E[j][1] - GAM[j]); bx += Kj * E[j][0]; by += Kj * E[j][1];
          }
          var pts = [[kr, kq], [kr + 1, kq], [kr + 1, kq + 1], [kr, kq + 1]].map(function (v) {
            return [g.ox + s * (bx + v[0] * er[0] + v[1] * eq[0]), g.oy + s * (by + v[0] * er[1] + v[1] * eq[1])];
          });
          if (!onScreen(g, pts, g.edge)) continue;
          out.push({ p: pts, cls: cls, dir: (r + q) % 5 });
        }
      }
      return out;
    };
  }

  /* ひまわり（葉序）。n 番目の点を 半径 c√n・角度 n×137.5° に置き、各点の縄張り（ボロノイ細胞）をタイルにする。
     隣の細胞は番号が n±フィボナッチ数 のものに限られるので、候補はそれだけ見ればよい（1枚あたり約30回の切り取り）。
     色は「対数螺旋の腕」で分ける：角度から log(半径) に比例したねじれを引き、8本の腕に切って交互に塗る。
     輪郭の段階では細胞の並びのフィボナッチ数本の螺旋が、色の段階では別の向きにねじれた8本の腕が見える。
     番号の偶奇で塗る案は、色がまだらになり螺旋に見えなかったので採らない */
  function sunflower(g) {
    var GA = Math.PI * (3 - Math.sqrt(5)), c = g.edge * 0.62, far = farthest(g) + g.edge * 3;
    var Nmax = Math.ceil((far / c) * (far / c)), F = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, 1597, 2584];
    var P = [[g.ox, g.oy]], n;   // 0 番は育ち始める点そのもの（中心に穴を空けない）
    for (n = 1; n <= Nmax + 3000; n++) {
      var r = c * Math.sqrt(n), t = n * GA; P.push([g.ox + r * Math.cos(t), g.oy + r * Math.sin(t)]);
    }
    function clip(poly, p, q) {   // p の側の半平面（p と q の垂直二等分線）で切る
      var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, nx = q[0] - p[0], ny = q[1] - p[1], out = [];
      for (var i = 0; i < poly.length; i++) {
        var A = poly[i], B = poly[(i + 1) % poly.length];
        var da = (A[0] - mx) * nx + (A[1] - my) * ny, db = (B[0] - mx) * nx + (B[1] - my) * ny;
        if (da <= 0) out.push(A);
        if ((da < 0 && db > 0) || (da > 0 && db < 0)) { var u = da / (da - db); out.push([A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]); }
      }
      return out;
    }
    var out = [];
    for (n = 0; n <= Nmax; n++) {
      var p = P[n];
      if (p[0] < -g.edge * 2 || p[0] > g.W + g.edge * 2 || p[1] < -g.edge * 2 || p[1] > g.H + g.edge * 2) continue;
      var h = c * 4, poly = [[p[0] - h, p[1] - h], [p[0] + h, p[1] - h], [p[0] + h, p[1] + h], [p[0] - h, p[1] + h]];
      for (var i = 0; i < F.length; i++) {
        if (n - F[i] >= 0) poly = clip(poly, p, P[n - F[i]]);
        if (n + F[i] < P.length) poly = clip(poly, p, P[n + F[i]]);
      }
      if (poly.length < 3) continue;
      var th = (n * GA) % (2 * Math.PI), tw = th - 1.6 * Math.log(Math.sqrt(n) || 1);
      var arm = Math.floor((((tw / (2 * Math.PI)) % 1) + 1) % 1 * 8);
      out.push({ p: poly, cls: arm % 2, dir: n % 5 });
    }
    return out;
  }

  /* ================================================================
   *  丸みのある図形（円弧だけで囲まれたタイル）
   *  3つとも利用者の評価で採用。丸み・回転対称・同心の育ち方が揃う
   * ================================================================ */
  var TAU = 2 * Math.PI;
  /* 中心 c・半径 r の円の上を、点 p から点 q まで短い向きに進む円弧の点列（p は含み q は含まない） */
  function arc(c,p,q,step,longWay){
    var a0=Math.atan2(p[1]-c[1],p[0]-c[0]), a1=Math.atan2(q[1]-c[1],q[0]-c[0]), d=a1-a0;
    while(d>Math.PI)d-=TAU; while(d<-Math.PI)d+=TAU;
    if(longWay) d=d>0?d-TAU:d+TAU;                     // 長い向きに回る
    var r=Math.hypot(p[0]-c[0],p[1]-c[1]), n=Math.max(2,Math.ceil(Math.abs(d)/(step||0.12))), out=[];
    for(var k=0;k<n;k++){var t=a0+d*k/n;out.push([c[0]+r*Math.cos(t),c[1]+r*Math.sin(t)])}
    return out;
  }
  /* 多角形から円板（中心 c・半径 R）を取り除いた残り。円の内側に入った区間は、円周に沿った弧に置き換える。
     弧は「元の多角形の内側を通る向き」に回る。ふつうは短い向きだが、取り除く円の中心が多角形の内側にあると
     長い向きになる（大きな円から、中心が中に入った小さな円を取り除くとき。内向きの丸い渦格子の仕切りで起きた）。
     短い向きの弧の中点が多角形の内側かどうかで決める。全部が内側なら null */
  function inPoly(pt,poly){var c=false;for(var i=0,j=poly.length-1;i<poly.length;j=i++){var a=poly[i],b=poly[j];if((a[1]>pt[1])!==(b[1]>pt[1])&&pt[0]<(b[0]-a[0])*(pt[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
  function minusDisk(pts,c,R,shortOnly){   // shortOnly：削り跡をいつも短い向きの弧にする（円がタイルよりずっと大きいとき。凹んだタイルで向きの判定が外れるのを防ぐ）
    var n=pts.length,R2=R*R,ins=pts.map(function(p){var dx=p[0]-c[0],dy=p[1]-c[1];return dx*dx+dy*dy<R2});   // Math.hypot は遅いので2乗で比べる
    var s0=ins.indexOf(false); if(s0<0) return null; if(ins.indexOf(true)<0) return pts;
    function hit(A,B){var dx=B[0]-A[0],dy=B[1]-A[1],fx=A[0]-c[0],fy=A[1]-c[1],a=dx*dx+dy*dy,b=2*(fx*dx+fy*dy),cc=fx*fx+fy*fy-R*R,D=Math.sqrt(Math.max(0,b*b-4*a*cc));
      var t1=(-b-D)/(2*a),t2=(-b+D)/(2*a),t=(t1>=0&&t1<=1)?t1:t2;return[A[0]+dx*t,A[1]+dy*t]}
    var out=[],exitP=null;
    for(var k=0;k<n;k++){
      var i=(s0+k)%n,j=(i+1)%n,A=pts[i],B=pts[j];
      if(!ins[i]) out.push(A);
      if(!ins[i]&&ins[j]){exitP=hit(A,B);out.push(exitP)}                 // 円の内側へ入る点
      if(ins[i]&&!ins[j]){
        var Y=hit(A,B), a0=Math.atan2(exitP[1]-c[1],exitP[0]-c[0]), a1=Math.atan2(Y[1]-c[1],Y[0]-c[0]), dd=a1-a0;
        while(dd>Math.PI)dd-=TAU; while(dd<-Math.PI)dd+=TAU;
        var am=a0+dd/2, longWay=!shortOnly&&!inPoly([c[0]+R*Math.cos(am),c[1]+R*Math.sin(am)],pts);
        out=out.concat(arc(c,exitP,Y,0.07,longWay).slice(1));out.push(Y);exitP=null;    // 円周をたどって出る点へ
      }
    }
    return out;
  }
  function add(p,q){return[p[0]+q[0],p[1]+q[1]]}
  function sub(p,q){return[p[0]-q[0],p[1]-q[1]]}
  function mid(p,q){return[(p[0]+q[0])/2,(p[1]+q[1])/2]}
  function range(g,a){var R=Math.max(g.W,g.H)*1.2/a+3;return Math.ceil(R)}

  /* 同心円の中心：半径 R0 の円板を、円板1枚と輪（6・12・18…に等分）で埋める。
     輪ごとに半区画ずらし、放射の線が一直線に通らないようにする（的のような機械的な見え方を避ける） */
  function concentric(g, R0, rings) {
    var O0 = [g.ox, g.oy], out = [];
    for (var rk = 0; rk < rings; rk++) {
      var r1 = R0 * (rk + 1) / rings, r0 = R0 * rk / rings, m = rk ? 6 * rk : 1;
      for (var sg = 0; sg < m; sg++) {
        var sh = (rk & 1) ? Math.PI / m : 0, t0 = TAU * sg / m - Math.PI / 2 + sh, t1 = TAU * (sg + 1) / m - Math.PI / 2 + sh;
        var pts = [], st = Math.max(4, Math.ceil((t1 - t0) / 0.05)), q;
        for (q = 0; q <= st; q++) { var a1 = t0 + (t1 - t0) * q / st; pts.push([O0[0] + r1 * Math.cos(a1), O0[1] + r1 * Math.sin(a1)]); }
        if (rk) for (q = st; q >= 0; q--) { var a0 = t0 + (t1 - t0) * q / st; pts.push([O0[0] + r0 * Math.cos(a0), O0[1] + r0 * Math.sin(a0)]); }
        out.push({ p: pts, cls: rk ? (sg + rk) & 1 : 1, dir: rk % 5 });
      }
    }
    return out;
  }

  /* 5重の同心円（区切りの無い輪）。輪はドーナツ形なので、外の円 p と穴 h（内の円）を持つタイルにする。
     タイルの形式の拡張：h があれば穴（描く側は p と h を1本のパスにして塗る。穴の向きは逆回り） */
  function rings(g, R0, count) {
    var out = [], NQ = 120;
    function circle(r, rev) { var pts = []; for (var q = 0; q < NQ; q++) { var a0 = TAU * (rev ? NQ - q : q) / NQ; pts.push([g.ox + r * Math.cos(a0), g.oy + r * Math.sin(a0)]); } return pts; }
    for (var k = 0; k < count; k++) {
      var t = { p: circle(R0 * (k + 1) / count, false), cls: 1 - (k & 1), dir: k % 5 };
      if (k) t.h = circle(R0 * k / count, true);
      out.push(t);
    }
    return out;
  }

  /* 生命の花（6回対称）：三角格子の各点を中心に、隣の点を通る円を描く。
     円どうしが切り分ける「花びら」（格子の辺ごとに1枚）と「反った三角」（格子の三角ごとに1枚）がタイル。
     中心から育つと、6枚の花びらの花が同心の六角に広がる。色1＝花びら、色2＝反った三角 */
  function flower(g){
    var a=g.edge*1.95, e0=[a,0], e1=[a/2,a*Math.sqrt(3)/2], e2=[-a/2,a*Math.sqrt(3)/2], N=range(g,a), out=[];
    function P(i,j){return[g.ox+i*e0[0]+j*e1[0],g.oy+i*e0[1]+j*e1[1]]}
    function rot(v,s){var c=0.5,sn=s*Math.sqrt(3)/2;return[v[0]*c-v[1]*sn,v[0]*sn+v[1]*c]}
    for(var i=-N;i<=N;i++)for(var j=-N;j<=N;j++){
      var O=P(i,j);
      if(O[0]<-2*a||O[0]>g.W+2*a||O[1]<-2*a||O[1]>g.H+2*a) continue;
      [e0,e1,e2].forEach(function(e,k){                      // 花びら：辺 O→V。両脇の格子点 W1・W2 を中心とする2本の弧で囲む
        var V=add(O,e), W1=add(O,rot(e,1)), W2=add(O,rot(e,-1));
        var pts=arc(W1,O,V).concat(arc(W2,V,O));
        if(onScreen(g,pts,g.edge)) out.push({p:pts,cls:1,dir:k});
      });
      [[O,add(O,e0),add(O,e1),3],[add(O,e0),add(add(O,e0),e1),add(O,e1),4]].forEach(function(T){   // 反った三角：上向きと下向き
        var A=T[0],B=T[1],C=T[2];
        function D(X,Y,Z){return sub(add(X,Y),Z)}          // 辺 XY の向こう側の格子点（そこを中心とする弧が辺をふくらませる）
        var pts=arc(D(A,B,C),A,B).concat(arc(D(B,C,A),B,C),arc(D(C,A,B),C,A));
        if(onScreen(g,pts,g.edge)) out.push({p:pts,cls:0,dir:T[3]});
      });
    }
    return out;
  }

  /* 円弧の曼荼羅（4回対称）：正方形のマスに四分円の弧を2本ずつ置く（スミスのトルシェ）。
     弧の向きを「中心からの距離の輪」と「象限」で決め、90°回すと向きが入れ替わる規則にしてあるので、
     全体が4回対称の、丸い迷路のような同心の文様になる。
     マスの中の3片（角の四分円2つと、間の帯）がタイル。色は片が含む格子点の偶奇（弧の両側で必ず色が変わる） */
  function mandala(g){
    var a=g.edge*1.42, h=a/2, N=range(g,a), out=[];
    for(var i=-N;i<N;i++)for(var j=-N;j<N;j++){
      var x0=g.ox+i*a, y0=g.oy+j*a;
      if(x0<-2*a||x0>g.W+a||y0<-2*a||y0>g.H+a) continue;
      var cx=i+0.5, cy=j+0.5, ring=Math.floor(Math.sqrt(cx*cx+cy*cy)/1.6);
      var o=(ring+(cx*cy>0?1:0))%2;                          // 90°回すと cx*cy の符号が変わる → 向きが入れ替わる
      var A=[x0,y0],B=[x0+a,y0],C=[x0+a,y0+a],D=[x0,y0+a], mAB=mid(A,B),mBC=mid(B,C),mCD=mid(C,D),mDA=mid(D,A);
      var par=function(di,dj){return (i+di+j+dj)&1};
      var disc, band;
      if(o===0){      // 四分円は A と C の角。帯は B と D を含む
        out.push({p:[A].concat(arc(A,mAB,mDA),[mDA]),cls:par(0,0),dir:0});
        out.push({p:[C].concat(arc(C,mCD,mBC),[mBC]),cls:par(1,1),dir:1});
        band=[mAB,B,mBC].concat(arc(C,mBC,mCD),[mCD,D,mDA]).concat(arc(A,mDA,mAB));
        out.push({p:band,cls:par(1,0),dir:4});
      }else{          // 四分円は B と D の角。帯は A と C を含む
        out.push({p:[B].concat(arc(B,mBC,mAB),[mAB]),cls:par(1,0),dir:2});
        out.push({p:[D].concat(arc(D,mDA,mCD),[mCD]),cls:par(0,1),dir:3});
        band=[mDA,A,mAB].concat(arc(B,mAB,mBC),[mBC,C,mCD]).concat(arc(D,mCD,mDA));
        out.push({p:band,cls:par(0,0),dir:4});
      }
    }
    return out.filter(function(t){return onScreen(g,t.p,g.edge)});
  }


  /* 丸い渦格子で使う：対数極座標 (s = log r, θ) の道具。この座標では対数螺旋も円も直線になる。
     花びらの仕切り（半径が2倍の円）ごとに腕の本数を2倍にして、どこでもマスの大きさを揃える */
  function bands6(g,width,r0mul){
    var r0=g.edge*(r0mul||1.6), far=farthest(g)+g.edge*2, out=[], r=r0;
    var n=6*Math.pow(2,Math.max(0,Math.ceil(Math.log(TAU*r0/width/6)/Math.LN2)));
    while(r<far){out.push({s0:Math.log(r),s1:Math.log(2*r),n:n});r*=2;n*=2}
    return {r0:r0,list:out};
  }
  function xy(g,s,th){var r=Math.exp(s);return[g.ox+r*Math.cos(th),g.oy+r*Math.sin(th)]}
  function clipS(poly,s0,s1){
    function cut(P,v,up){var out=[];for(var i=0;i<P.length;i++){var A=P[i],B=P[(i+1)%P.length],da=up?A[0]-v:v-A[0],db=up?B[0]-v:v-B[0];if(da>=0)out.push(A);if((da>0&&db<0)||(da<0&&db>0)){var t=da/(da-db);out.push([A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t])}}return out}
    return cut(cut(poly,s0,true),s1,false);
  }

  /* 丸い渦格子（真円の鱗）：丸い渦格子と同じ格子点（右回り・左回りの螺旋の交点。花びらの仕切りで本数2倍）に、
     真円を1枚ずつ置き、内側の円ほど手前に重ねる（屋根瓦・青海波の重ね方）。
     タイル＝その円から、手前に重なる円を取り除いた見えている部分。縁はすべて真円の弧になる。
     半径は、同じ輪の隣の円と接する大きさ（格子の間隔の√2/2 倍）を少し大きくして、重ねたときにすき間が残らないようにする。
     仕切りの両側では、内と外の帯の円がそのまま重なる（内の帯の円を手前にする）。
     色は右回りの腕ごとに交互。中心は同心円 */
  function whirl(g, inward) {
    var W0 = g.edge * 1.2, t = 1, B = bands6(g, W0), discs = [], out = [];
    B.list.forEach(function (b, bi) {
      var n = b.n, u = Math.PI / (n * t), k = 1 / u;
      // 帯の外へ半歩はみ出す格子点まで円を置く（隣の帯の円と重なって、仕切りにすき間を作らない）
      var lo = b.s0 - 1.5 * u, hi = b.s1 + (bi === B.list.length - 1 ? 3 : 1.5) * u;
      var d0 = Math.floor(lo * k) - 1, d1 = Math.ceil(hi * k) + 1;
      var rho = u * Math.SQRT2 / 2 * Math.SQRT2 * 1.04;          // 対数極座標での半径（斜めの隣までの距離の半分×√2 ×1.04）
      var mg = g.edge + TAU * Math.exp(hi) / n * 2;
      for (var i = 0; i < n; i++) for (var d = d0; d <= d1; d++) {
        var j = i + d, sN = (j - i) * u, th = (i + j) * Math.PI / n;
        if (sN < lo || sN > hi) continue;
        var c = xy(g, sN, th), r = Math.exp(sN) * rho;
        if (c[0] < -mg || c[0] > g.W + mg || c[1] < -mg || c[1] > g.H + mg) continue;
        discs.push({ c: c, r: r, s: sN, band: bi, cls: i & 1, dir: ((d % 5) + 5) % 5 });
      }
    });
    // 画面に掛からない円は最初に捨てる（以降の比べる数を減らす）
    discs = discs.filter(function (D) { return !(D.c[0] + D.r < 0 || D.c[0] - D.r > g.W || D.c[1] + D.r < 0 || D.c[1] - D.r > g.H); });
    // 近くの円だけを比べるための升目。キーは数（文字列のキーと forEach の関数は、生成の時間の大半を食っていた）
    var cell = g.edge * 4, grid = new Map(), GW = 4096;
    function cellsOf(D, fn) {
      var gx0 = Math.floor((D.c[0] - D.r) / cell), gx1 = Math.floor((D.c[0] + D.r) / cell),
          gy0 = Math.floor((D.c[1] - D.r) / cell), gy1 = Math.floor((D.c[1] + D.r) / cell);
      for (var x = gx0; x <= gx1; x++) for (var y = gy0; y <= gy1; y++) fn((x + 64) * GW + (y + 64));
    }
    discs.forEach(function (D, idx) { cellsOf(D, function (key) { var a = grid.get(key); if (!a) grid.set(key, a = []); a.push(idx); }); });
    var stamp = new Int32Array(discs.length), mark = 0;
    // D に重なる円を1度ずつ fn に渡す
    function nearby(D, idx, fn) {
      mark++;
      cellsOf(D, function (key) {
        var a = grid.get(key); if (!a) return;
        for (var m = 0; m < a.length; m++) { var o = a[m]; if (o === idx || stamp[o] === mark) continue; stamp[o] = mark; fn(o); }
      });
    }
    var R0 = Math.exp(B.list[0].s0);
    // 重ねる順。外向き（inward が偽）：内側の円ほど手前 → 見えるのは各円の外側の縁（鱗の丸みが外を向く）。
    // 内向き：同じ帯の中では外側の円ほど手前 → 鱗の丸みが中心を向く。帯を先に比べ、同じ帯なら中心からの距離、同じなら番号で決める
    function inFront(E, eo, D, dox) {
      var sgn = inward ? -1 : 1;
      // 帯どうしは、向きによらず内の帯（大きい円）を手前にする。外の帯の小さな円を手前にすると、
      // 仕切りの近くで小さな円の列が大きな円を横切って2つに切り分け、1枚のタイルにならなくなる
      if (E.band !== D.band) return E.band < D.band;
      if (Math.abs(E.s - D.s) > 1e-9) return sgn * (E.s - D.s) < 0;
      return eo < dox;
    }
    // 手前の円が奥の円の中にすっぽり入ると、奥の円に穴が空く（穴のあるタイルは作れない）。
    // 仕切りの近くで小さな円が大きな円の中に入るときに起きるので、その小さな円は置かない（大きな円の一部になる）
    var hidden = {};
    discs.forEach(function (D, idx) {
      nearby(D, idx, function (o) {
        var E = discs[o];
        if (E.r >= D.r || !inFront(E, o, D, idx)) return;
        var dx = E.c[0] - D.c[0], dy = E.c[1] - D.c[1];
        if (Math.sqrt(dx * dx + dy * dy) + E.r <= D.r) hidden[o] = 1;
      });
    });
    discs.forEach(function (D, idx) {
      if (hidden[idx]) return;
      var front = [];
      nearby(D, idx, function (o) {
        if (hidden[o]) return;
        var E = discs[o];
        if (!inFront(E, o, D, idx)) return;
        var dx = E.c[0] - D.c[0], dy = E.c[1] - D.c[1];
        if (dx * dx + dy * dy >= (E.r + D.r) * (E.r + D.r)) return;
        front.push(E);
      });
      var pts = [], q, NQ = 90;
      for (q = 0; q < NQ; q++) { var a0 = TAU * q / NQ; pts.push([D.c[0] + D.r * Math.cos(a0), D.c[1] + D.r * Math.sin(a0)]); }
      front.sort(function (A, Bq) { return Math.hypot(A.c[0] - D.c[0], A.c[1] - D.c[1]) - Math.hypot(Bq.c[0] - D.c[0], Bq.c[1] - D.c[1]); });
      for (var f = 0; f < front.length && pts; f++) pts = minusDisk(pts, front[f].c, front[f].r);
      if (pts) pts = minusDisk(pts, [g.ox, g.oy], R0);
      if (pts && pts.length > 2 && onScreen(g, pts, 0)) out.push({ p: pts, cls: D.cls, dir: D.dir });
    });
    return out.concat(rings(g, R0, 5));
  }

  /* 渦の花びら（6回対称・螺旋）：螺旋の腕を、外へふくらむ弧で切った一画一画。一画は上が丸く、下が前の一画の丸みを受けて反る
     （花びら・鱗の形）。境目の丸みは「その境目の下の帯の腕の幅」で1つずつふくらむので、
     仕切りで腕が2本に分かれても、境目は上下の一画で同じ曲線になり、隙間ができない。色は腕ごとに交互 */
  function petals(g){
    var W0=g.edge*0.85,K=1.3,t=0.8,B=bands6(g,W0),out=[],rows=[];
    // 境目の列を作る：{s, n（ふくらみの幅を決める腕の本数）, h（ふくらみの高さ）}
    B.list.forEach(function(b){
      var m=Math.max(1,Math.round((b.s1-b.s0)*(1+t*t)*b.n/(TAU*K)));
      for(var k=0;k<m;k++) rows.push({s0:b.s0+(b.s1-b.s0)*k/m, s1:b.s0+(b.s1-b.s0)*(k+1)/m, n:b.n});
    });
    var bd=rows.map(function(r,k){return {s:r.s0,n:k?rows[k-1].n:r.n/2,h:(r.s1-r.s0)*0.42}});
    bd.push({s:rows[rows.length-1].s1,n:rows[rows.length-1].n,h:0});
    function sOn(k,v,n){var b=bd[k];return b.s+b.h*Math.abs(Math.sin(Math.PI*v*b.n/n))}
    function P(v,s,n){return xy(g,s,TAU*v/n+t*s)}
    // 中心の花：6の倍数枚の花びら。外の縁は最初の境目の丸み
    var n0=bd[0].n;
    for(var i=0;i<n0;i++){
      var pts=[[g.ox,g.oy]];
      for(var q=0;q<=8;q++){var v=i+q/8;pts.push(P(v,sOn(0,v,n0),n0))}
      out.push({p:pts,cls:1-(i&1),dir:i%5});
    }
    // 画面の外の一画は、点を打つ前に中心の位置だけで捨てる（外側の帯は腕の本数が多く、大半が画面の外）
    function near(p,m){return p[0]>-m&&p[0]<g.W+m&&p[1]>-m&&p[1]<g.H+m}
    rows.forEach(function(r,k){
      var mg=g.edge+TAU*Math.exp(r.s1)/r.n*2;
      for(var i=0;i<r.n;i++){
        if(!near(P(i+0.5,(r.s0+r.s1)/2,r.n),mg)) continue;
        var pts=[],q,S=16;
        for(q=0;q<=S;q++){var v=i+q/S;pts.push(P(v,sOn(k,v,r.n),r.n))}                  // 下の境目（反り）
        var sA=sOn(k,i+1,r.n),sB=sOn(k+1,i+1,r.n);
        for(q=1;q<4;q++) pts.push(P(i+1,sA+(sB-sA)*q/4,r.n));                                 // 右の腕
        for(q=S;q>=0;q--){var v2=i+q/S;pts.push(P(v2,sOn(k+1,v2,r.n),r.n))}               // 上の境目（丸み）
        var sC=sOn(k+1,i,r.n),sD=sOn(k,i,r.n);
        for(q=1;q<4;q++) pts.push(P(i,sC+(sD-sC)*q/4,r.n));                                   // 左の腕
        if(onScreen(g,pts,g.edge)) out.push({p:pts,cls:i&1,dir:(i+k)%5});
      }
    });
    return out;
  }


  /* 巻き尺の渦（長さのたんいの背景）：一定の幅の帯がアルキメデスの渦（r = a + bθ）を巻く。帯の幅は1周で広がる長さ 2πb と同じなので、
     となりの周の帯とすき間なく接する（巻いた巻き尺）。帯を1目盛りずつ同じ長さに区切り、10目盛りごとに色を替える。
     1周の長さは10目盛りの倍数にならないので、色の帯が周ごとに少しずつずれ、別の渦が浮かんで見える */
  function tape(g) {
    var W = g.edge * 1.35, b = W / TAU, a = g.edge * 1.2, L = g.edge * 1.05, far = farthest(g) + W * 2, out = [];
    var thMax = (far - a) / b, th = 0, idx = 0, cur = 0;
    // 帯の中心線（r = a + bθ + W/2）の長さで区切る。区切りの角度を細かい刻みで積算して求める
    var cuts = [0];
    for (var tt = 0; tt < thMax; tt += 0.004) {
      var rc = a + b * tt + W / 2; cur += rc * 0.004;
      if (cur >= L) { cuts.push(tt); cur -= L; }
    }
    function P(t, off) { var rr = a + b * t + off; return [g.ox + rr * Math.cos(t), g.oy + rr * Math.sin(t)]; }
    for (var k = 0; k + 1 < cuts.length; k++) {
      var t0 = cuts[k], t1 = cuts[k + 1], pts = [], st = Math.max(2, Math.ceil((t1 - t0) / 0.04)), q;
      for (q = 0; q <= st; q++) pts.push(P(t0 + (t1 - t0) * q / st, W));     // 外の縁
      for (q = st; q >= 0; q--) pts.push(P(t0 + (t1 - t0) * q / st, 0));     // 内の縁
      if (!onScreen(g, pts, 0)) continue;
      out.push({ p: pts, cls: Math.floor(k / 10) & 1, dir: k % 5 });
    }
    // 中心：渦の始まりまでを埋める（半径 a の円板と、最初の1周の内側のすき間）
    var hub = [];
    for (q = 0; q <= 120; q++) { var t2 = TAU * q / 120; hub.push(P(t2, 0)); }
    out.push({ p: hub, cls: 1, dir: 0 });
    return out;
  }

  /* ================================================================
   *  3年の単元に向けた図形（利用者の評価でストックとして採用）
   *  clockstar 時こくと時間 / pascal たし算とひき算の筆算 / chair かけ算の筆算 / fibgrid 表とグラフ /
   *  farey 分数 / padovan 三角形と角 / decimal 小数
   * ================================================================ */
  var SQ3 = Math.sqrt(3);

  /* ---------- 文字盤の星：12回対称。多重格子（6方向・同じずれ）の 60°菱形を短い対角線で正三角形2枚に割る ---------- */
  function clockstar(g) {
    var raw = multigrid(6, 0.5)({ W: g.W, H: g.H, ox: g.ox, oy: g.oy, edge: g.edge * 1.25, margin: g.margin }), out = [];
    function ang(p, i) {
      var a = p[(i + 3) % 4], b = p[i], c = p[(i + 1) % 4];
      var u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]];
      return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(u[0], u[1]) / Math.hypot(v[0], v[1])) * 180 / Math.PI;
    }
    raw.forEach(function (t) {
      var p = t.p, a0 = ang(p, 0), mn = Math.min(a0, 180 - a0);
      if (mn > 75) { out.push({ p: p, cls: 1, dir: t.dir }); return; }            // 正方形
      if (mn < 45) { out.push({ p: p, cls: 1, dir: (t.dir + 2) % 5 }); return; }  // 細い菱形（30°）
      var o = a0 > 90 ? 0 : 1;                                                    // 鈍角の頂点を結ぶ（短い対角線）
      out.push({ p: [p[o], p[(o + 1) % 4], p[(o + 2) % 4]], cls: 0, dir: t.dir });
      out.push({ p: [p[(o + 2) % 4], p[(o + 3) % 4], p[o]], cls: 0, dir: (t.dir + 1) % 5 });
    });
    return out;
  }

  /* ---------- パスカルの偶奇：六角のマスを中心から輪に数え、輪 n の各辺の k 番目に C(n,k) を置く。
     どのマスも内側の隣2つの和になる（6つの扇それぞれがパスカルの三角形）。奇数を色1。C(n,k) が奇数 ⇔ (k & n) === k ---------- */
  function pascal(g) {
    var R = g.edge * 0.5, far = farthest(g) + R * 3, N = Math.ceil(far / (R * 1.5)) + 1, out = [];
    var D = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
    function hex(q, r) {
      var cx = g.ox + R * SQ3 * (q + r / 2), cy = g.oy + R * 1.5 * r, p = [];
      for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; p.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
      return p;
    }
    out.push({ p: hex(0, 0), cls: 1, dir: 0 });
    for (var n = 1; n <= N; n++) {
      var q = D[4][0] * n, r = D[4][1] * n;
      for (var s = 0; s < 6; s++) for (var k = 0; k < n; k++) {
        var p = hex(q, r);
        if (onScreen(g, p, 0)) out.push({ p: p, cls: (k & n) === k ? 1 : 0, dir: 0 });
        q += D[s][0]; r += D[s][1];
      }
    }
    return out;
  }

  /* ---------- くり上がりの六角（たし算）：パスカルの偶奇と同じ六角のマスと並び（中心から輪に数え、輪 n の各辺の k 番目）。
     どのマスも k ＋（n − k）＝ n の筆算で、色2＝どこかの位で くり上がるマス。
     一の位のくり上がりが10段ごとの階段を、十の位のくり上がりがその10倍の階段を作り、10ずつの入れ子が浮かぶ。
     明暗の段（dir）は くり上がる位の数 ---------- */
  function carry(g) {
    var R = g.edge * 0.5, far = farthest(g) + R * 3, N = Math.ceil(far / (R * 1.5)) + 1, out = [];
    var D = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
    function hex(q, r) {
      var cx = g.ox + R * SQ3 * (q + r / 2), cy = g.oy + R * 1.5 * r, p = [];
      for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; p.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
      return p;
    }
    function nc(a, b) { var c = 0; for (; a > 0 || b > 0; a = Math.floor(a / 10), b = Math.floor(b / 10)) if (a % 10 + b % 10 >= 10) c++; return c; }
    out.push({ p: hex(0, 0), cls: 1, dir: 0 });
    for (var n = 1; n <= N; n++) {
      var q = D[4][0] * n, r = D[4][1] * n;
      for (var s = 0; s < 6; s++) for (var k = 0; k < n; k++) {
        var p = hex(q, r);
        if (onScreen(g, p, 0)) { var c = nc(k, n - k); out.push({ p: p, cls: c ? 0 : 1, dir: Math.min(4, c * 2) }); }
        q += D[s][0]; r += D[s][1];
      }
    }
    return out;
  }

  /* 円周率の数字（Rabinowitz–Wagon の栓抜き）。くり下がりの三角の縁に流し込む */
  var PI_DIGITS = null;
  function piDigits(n) {
    if (PI_DIGITS && PI_DIGITS.length >= n) return PI_DIGITS;
    var len = Math.floor(n * 10 / 3) + 2, a = [], out = [], nines = 0, pre = -1, i, j;
    for (i = 0; i < len; i++) a[i] = 2;
    for (j = 0; j < n + 1; j++) {
      var q = 0;
      for (i = len - 1; i >= 0; i--) { var x = 10 * a[i] + q * (i + 1); a[i] = x % (2 * i + 1); q = Math.floor(x / (2 * i + 1)); }
      a[0] = q % 10; q = Math.floor(q / 10);
      if (q === 9) nines++;
      else if (q === 10) { out.push(pre + 1); for (; nines > 0; nines--) out.push(0); pre = 0; }
      else { if (pre >= 0) out.push(pre); pre = q; for (; nines > 0; nines--) out.push(9); }
    }
    PI_DIGITS = out;
    return out;
  }

  /* ---------- くり下がりの三角（ひき算）：三角形のマスを6つの扇に並べる。扇の n 段目は 2n−1 枚の三角（外向き・内向きが交互）。
     段の j 番目のマスは m − j の筆算で、色2＝どこかの位で くり下がるマス。ひかれる数 m は段ごとに2ずつ増える。
     一の位のくり下がりが三角の帯を、十の位のくり下がりがその外の大きな三角を作る。
     扇ごとに m の始まりをずらす（SHIFT）。そろえると6つの扇が同じ位相になり、大きな三角が市松に並んで周期的に見える。
     明暗の段（dir）は くり下がる位の数 ---------- */
  function borrow(g) {
    var a = g.edge * 1.05, far = farthest(g) + a * 2, N = Math.ceil(far / (a * SQ3 / 2)) + 1, out = [];
    var SHIFT = [0, 3, 7, 1, 5, 9];
    function P(i, j, s) {                           // 扇 s の格子点 i·u + j·v（u, v は60°ずつ回した単位）
      var t = s * Math.PI / 3, u = [Math.cos(t), Math.sin(t)], v = [Math.cos(t + Math.PI / 3), Math.sin(t + Math.PI / 3)];
      return [g.ox + a * (i * u[0] + j * v[0]), g.oy + a * (i * u[1] + j * v[1])];
    }
    function nb(x, y) { var c = 0; for (; y > 0; x = Math.floor(x / 10), y = Math.floor(y / 10)) if (x % 10 < y % 10) c++; return c; }
    function tile(p, m, j) { var c = nb(m, j); out.push({ p: p, cls: c ? 0 : 1, dir: Math.min(4, c * 2) }); }
    for (var s = 0; s < 6; s++) for (var n = 1; n <= N; n++) {
      var m = 2 * n - 2 + SHIFT[s];
      for (var e = 0; e < n; e++) {
        var i = n - 1 - e, p = [P(i, e, s), P(i + 1, e, s), P(i, e + 1, s)];     // 外向き（j＝2e）
        if (onScreen(g, p, 0)) tile(p, m, 2 * e);
        if (e < n - 1) {                                                           // 内向き（j＝2e+1）
          var q = [P(i, e, s), P(i, e + 1, s), P(i - 1, e + 1, s)];
          if (onScreen(g, q, 0)) tile(q, m, 2 * e + 1);
        }
      }
    }
    return out;
  }

  /* ---------- 椅子のタイル：L字（2×2 の箱から1隅を欠いた形）を、半分の大きさのL字4つに分ける置き換え。
     o＝欠けた隅の向き（0..3、90°ずつ）。色は向きの組（0と2／1と3）で分ける ---------- */
  function chair(g) {
    var target = g.edge * 0.95, m = g.edge * 2;
    var L = target; while (L < 2 * (Math.max(g.W, g.H) + 2 * m)) L *= 2;
    var cx = g.W + m, cy = g.H + m;   // 欠けた隅（右下）の角を画面の右下の外に置き、画面を覆う3/4の側に入れる
    // 子：[箱の中心のずれ（親の箱の1/4単位）, 向きの差]
    var KIDS = [[0, 0, 0], [-1, -1, 0], [1, -1, 1], [-1, 1, 3]];
    function rot(x, y, o) { for (var i = 0; i < o; i++) { var t = x; x = -y; y = t; } return [x, y]; }
    function poly(c) {   // c = [cx, cy, 箱の一辺, o]
      var h = c[2] / 2, P = [[-1, -1], [1, -1], [1, 0], [0, 0], [0, 1], [-1, 1]];
      return P.map(function (v) { var w = rot(v[0], v[1], c[3]); return [c[0] + w[0] * h, c[1] + w[1] * h]; });
    }
    var T = [[cx, cy, L, 0]];
    while (T[0][2] > target * 1.01) {
      var N = [];
      for (var i = 0; i < T.length; i++) {
        var t = T[i], u = t[2] / 4;
        for (var j = 0; j < 4; j++) {
          var d = rot(KIDS[j][0], KIDS[j][1], t[3]);
          var c = [t[0] + d[0] * u, t[1] + d[1] * u, t[2] / 2, (t[3] + KIDS[j][2]) % 4];
          if (onScreen(g, poly(c), c[2] * 0.1)) N.push(c);
        }
      }
      T = N;
    }
    return T.map(function (c) {
      var k = Math.floor(c[0] / c[2]) + Math.floor(c[1] / c[2]);
      return { p: poly(c), cls: c[3] % 2, dir: (c[3] + ((k % 3) + 3) % 3) % 5 };
    });
  }

  /* ---------- フィボナッチの格子：列の幅と行の高さが長 L・短 S（L/S＝黄金比）で、フィボナッチ語の順に並ぶ。
     色1＝長×長と短×短、色2＝長×短 ---------- */
  function fibgrid(g) {
    var PHI = (1 + Math.sqrt(5)) / 2, S = g.edge * 0.62, L = S * PHI;
    function cuts(lo, hi, o, beta) {
      function X(n) { return S * n + (L - S) * Math.floor(n / PHI + beta); }
      var n0 = Math.floor((lo - o) / S) - 2, n1 = Math.ceil((hi - o) / S) + 2, xs = [];
      for (var n = n0; n <= n1; n++) xs.push([o + X(n) - X(0), X(n + 1) - X(n) > (S + L) / 2]);
      return xs;
    }
    var C = cuts(0, g.W, g.ox, 0.5), R = cuts(0, g.H, g.oy, 0.19), out = [];
    for (var i = 0; i < C.length - 1; i++) {
      var x0 = C[i][0], x1 = C[i + 1][0]; if (x1 < 0 || x0 > g.W) continue;
      for (var j = 0; j < R.length - 1; j++) {
        var y0 = R[j][0], y1 = R[j + 1][0]; if (y1 < 0 || y0 > g.H) continue;
        var a = C[i][1], b = R[j][1];
        out.push({ p: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], cls: a === b ? 1 : 0, dir: a ? (b ? 0 : 2) : (b ? 3 : 1) });
      }
    }
    return out;
  }

  /* ---------- ファレイの円盤：上半平面のファレイ分割（頂点は既約分数 p/q）を ρ=e^{iπ/3} が中心に来るように円板へ写す。
     隣り合う a/b・c/d の間には (a+c)/(b+d) の三角形が入る。大きい三角形は中心 ρ から6つに割る（モジュラー群の三角形）。
     小さくなった先は、測地線と円周で囲まれた残りを1枚にする。円の外には円での鏡映の写しを置く（リーマン球面の南北） ---------- */
  function farey(g) {
    var Rd = Math.min(g.W, g.H) * 0.44, cx = g.W / 2, cy = g.H / 2, STEP = 4, out = [];
    var RX = 0.5, RY = SQ3 / 2;
    function cdiv(a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }
    function toDisk(z) { return cdiv([z[0] - RX, z[1] - RY], [z[0] - RX, z[1] + RY]); }
    function ideal(v) { return cdiv([v[0] - RX * v[1], -RY * v[1]], [v[0] - RX * v[1], RY * v[1]]); }   // p/q（q=0 は ∞）
    function scr(w) { return [cx + Rd * w[0], cy - Rd * w[1]]; }
    // 円の外は、円での鏡映（反転 w → w/|w|²）で内側の写しを置く。中心 0 は無限遠へ行くので、両隣の向きの遠い2点に置き換える
    function mirror(ws) {
      var o = [];
      for (var i = 0; i < ws.length; i++) {
        var w = ws[i], m = w[0] * w[0] + w[1] * w[1];
        if (m > 1e-12) { o.push([w[0] / m, w[1] / m]); continue; }
        [ws[(i + ws.length - 1) % ws.length], ws[(i + 1) % ws.length]].forEach(function (q) {
          var l = Math.hypot(q[0], q[1]); o.push([q[0] / l * 40, q[1] / l * 40]);
        });
      }
      return o;
    }
    function geo(P, Q) {   // 円板の2点を結ぶ測地線（P を含み Q を含まない）。向きに依らず同じ点列になるよう正規の向きで作る
      var flip = P[0] > Q[0] || (P[0] === Q[0] && P[1] > Q[1]); if (flip) { var t = P; P = Q; Q = t; }
      var det = P[0] * Q[1] - P[1] * Q[0], pts = [];
      var len = Math.hypot(P[0] - Q[0], P[1] - Q[1]) * Rd;
      if (Math.abs(det) < 1e-9 || len < STEP) { pts = [P, Q]; }
      else {
        var a = (P[0] * P[0] + P[1] * P[1] + 1) / 2, b = (Q[0] * Q[0] + Q[1] * Q[1] + 1) / 2;
        var c = [(a * Q[1] - b * P[1]) / det, (b * P[0] - a * Q[0]) / det], r = Math.hypot(P[0] - c[0], P[1] - c[1]);
        var a0 = Math.atan2(P[1] - c[1], P[0] - c[0]), a1 = Math.atan2(Q[1] - c[1], Q[0] - c[0]), d = a1 - a0;
        while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU;
        // 円の外の写しは最大で4倍ほどに伸びるので、その分細かく打つ
        var n = Math.max(1, Math.ceil(Math.abs(d) * r * Rd * 2 / STEP));
        for (var k = 0; k <= n; k++) { var t2 = a0 + d * k / n; pts.push([c[0] + r * Math.cos(t2), c[1] + r * Math.sin(t2)]); }
        pts[0] = P; pts[n] = Q;
      }
      if (flip) pts.reverse();
      pts.pop();
      return pts;
    }
    function emit(ws, cls, dir) {
      if (ws.length < 3) return;
      var s = ws.map(scr); if (onScreen(g, s, 0)) out.push({ p: s, cls: cls, dir: dir });
      var m = mirror(ws).map(scr); if (onScreen(g, m, 0)) out.push({ p: m, cls: 1 - cls, dir: (dir + 2) % 5 });
    }
    function tile(ws, cls, dir) {
      var p = [];
      for (var i = 0; i < ws.length; i++) p = p.concat(geo(ws[i], ws[(i + 1) % ws.length]));
      emit(p, cls, dir);
    }
    function mob(M, z) { return cdiv([M[0] * z[0] + M[1], M[0] * z[1]], [M[2] * z[0] + M[3], M[2] * z[1]]); }
    var BASE = [[0.5, RY], [0, 1], [1, 1], [0.5, 0.5]];   // ρ, i, 1+i, (1+i)/2
    function triangle(u, v, depth) {   // 頂点 u＝0、v＝∞、u+v＝1 に当たる三角形
      var M = [v[0], u[0], v[1], u[1]], n = [u[0] + v[0], u[1] + v[1]];
      var wc = toDisk(mob(M, BASE[0])), rc = Math.hypot(wc[0], wc[1]), size = (1 - rc) * Rd * Math.max(1, 1 / Math.max(rc, 0.25));
      var U = ideal(u), V = ideal(v), N = ideal(n);
      if (size < g.edge * 0.6) { tile([U, N, V], depth & 1, depth % 5); return; }
      var wi = toDisk(mob(M, BASE[1])), w1 = toDisk(mob(M, BASE[2])), wh = toDisk(mob(M, BASE[3]));
      var six = [[U, wi], [wi, V], [V, w1], [w1, N], [N, wh], [wh, U]];
      for (var k = 0; k < 6; k++) tile([six[k][0], six[k][1], wc], k & 1, (depth + (k >> 1)) % 5);
    }
    function region(a, b, t, depth) {   // 辺 a–b の、t と反対の側
      var s = [a[0] + b[0], a[1] + b[1]];
      if ((s[0] === t[0] && s[1] === t[1]) || (s[0] === -t[0] && s[1] === -t[1])) s = [a[0] - b[0], a[1] - b[1]];
      var A = ideal(a), B = ideal(b), chord = Math.hypot(A[0] - B[0], A[1] - B[1]) * Rd;
      // 残りの領域（測地線 A–B と円周の弧）の点列。t の無い側の弧を回る
      var aa = Math.atan2(A[1], A[0]), ab = Math.atan2(B[1], B[0]), T = ideal(t), at = Math.atan2(T[1], T[0]);
      function between(x, lo, hi) { var d1 = ((hi - lo) % TAU + TAU) % TAU, d2 = ((x - lo) % TAU + TAU) % TAU; return d2 < d1; }
      var d = ((aa - ab) % TAU + TAU) % TAU; if (between(at, ab, aa)) d -= TAU;   // B から A へ回る角
      var n = Math.max(1, Math.ceil(Math.abs(d) * Rd / STEP)), arcP = [];
      for (var k = 0; k < n; k++) { var th = ab + d * k / n; arcP.push([Math.cos(th), Math.sin(th)]); }
      var poly = geo(A, B).concat(arcP);
      if (!onScreen(g, poly.map(scr), 0) && !onScreen(g, mirror(poly).map(scr), 0)) return;
      if (chord < g.edge * 0.8) { emit(poly, depth & 1, depth % 5); return; }
      var bb2 = (s[0] === a[0] + b[0] && s[1] === a[1] + b[1]) ? b : [-b[0], -b[1]];
      triangle(a, bb2, depth);
      region(a, s, b, depth + 1);
      region(s, b, a, depth + 1);
    }
    var u0 = [0, 1], v0 = [1, 0], n0 = [1, 1];
    triangle(u0, v0, 0);
    region(u0, n0, v0, 1); region(n0, v0, u0, 1); region(v0, u0, n0, 1);
    return out;
  }

  /* ---------- パドバンの三角渦：正三角形を渦に並べる。外形を六角形（辺の長さ s[0..5]、向きは60°刻み）で持ち、
     辺 i に外向きの正三角形を足すと s[i-1]・s[i+1] が s[i] だけ伸びて s[i] は0になる。i を1つずつ回すと辺は
     1,1,1,2,2,3,4,5,7,9,12…（パドバン数）。各三角形を、どれも同じくらいの大きさのタイルになるよう三角格子で割る（小さい三角形は1枚のまま）。どの三角形も縁から中心まで同じ比で入れ子の3段に分け、段ごと・三角形ごとに色を交互にする（大きい三角形ほど段が太い＝相似の入れ子） ---------- */
  function padovan(g) {
    var tsz = g.edge * 1.15, u = g.edge * 0.22, far = farthest(g) + tsz * 2, out = [];   // u＝パドバンの1、tsz＝タイルの1辺
    var DV = []; for (var k = 0; k < 6; k++) DV.push([Math.cos(k * Math.PI / 3), -Math.sin(k * Math.PI / 3)]);
    var V = [[0, 0], [1, 0], [1, 0], [0.5, -SQ3 / 2], [0.5, -SQ3 / 2], [0, 0]], s = [1, 0, 1, 0, 1, 0];
    // 最初の三角形の重心を育ち始める点に置く
    var gx = 0.5, gy = -SQ3 / 6;
    V = V.map(function (p) { return [p[0] - gx, p[1] - gy]; });
    function emit(P0, P1, P2, Lm, idx) {
      var pts = [P0, P1, P2].map(function (p) { return [g.ox + p[0] * u, g.oy + p[1] * u]; });
      if (!onScreen(g, pts, u * Lm * 0.1)) return;
      var m = Math.max(1, Math.round(Lm * u / tsz));   // 1辺を m 等分して、どの三角形も同じくらいの大きさのタイルに割る
      var ex = [(pts[1][0] - pts[0][0]) / m, (pts[1][1] - pts[0][1]) / m], ey = [(pts[2][0] - pts[0][0]) / m, (pts[2][1] - pts[0][1]) / m];
      function P(a, b) { return [pts[0][0] + a * ex[0] + b * ey[0], pts[0][1] + a * ex[1] + b * ey[1]]; }
      function band(r) { return Math.floor(r * 6 / m); }   // 縁から中心まで同じ比で3段（相似の入れ子）
      for (var a = 0; a < m; a++) for (var b = 0; a + b < m; b++) {
        var c = m - 1 - a - b, ring = Math.min(a, b, c), tri = [P(a, b), P(a + 1, b), P(a, b + 1)];
        if (onScreen(g, tri, 0)) out.push({ p: tri, cls: (band(ring) + idx) & 1, dir: (idx + (ring >> 1)) % 5 });
        if (a + b < m - 1) {
          var c2 = m - 2 - a - b, ring2 = Math.min(a, b, c2), tri2 = [P(a + 1, b), P(a + 1, b + 1), P(a, b + 1)];
          if (onScreen(g, tri2, 0)) out.push({ p: tri2, cls: (band(ring2) + idx) & 1, dir: (idx + (ring2 >> 1) + 2) % 5 });
        }
      }
    }
    emit(V[0], V[1], V[3], 1, 0);
    var i = 0, idx = 1, Lm = 1;
    function covers() {   // 画面の四隅（＋余白）が外形の六角形の内側か
      var C = [[-tsz, -tsz], [g.W + tsz, -tsz], [-tsz, g.H + tsz], [g.W + tsz, g.H + tsz]];
      return C.every(function (c) {
        var x = (c[0] - g.ox) / u, y = (c[1] - g.oy) / u;
        for (var e = 0; e < 6; e++) {
          if (s[e] === 0) continue;
          var a = V[e], d = DV[e];   // 最初の三角形の重心（原点）と同じ側にあるか
          if (((x - a[0]) * d[1] - (y - a[1]) * d[0]) * ((0 - a[0]) * d[1] - (0 - a[1]) * d[0]) < 0) return false;
        }
        return true;
      });
    }
    while (!covers() && Lm * u < far * 12) {
      Lm = s[i];
      var im = (i + 5) % 6, ip = (i + 1) % 6, A = [V[i][0] + Lm * DV[im][0], V[i][1] + Lm * DV[im][1]];
      emit(V[i], V[ip], A, Lm, idx);
      s[im] += Lm; s[ip] += Lm; s[i] = 0; V[i] = A; V[ip] = A.slice();
      i = (i + 1) % 6; idx++;
    }
    return out;
  }

  /* ---------- 十進の渦：対数極座標 (θ, s=log r) で、腕の線 s − kθ = 一定（k = ln10/2π、1周で10倍）と
     放射の線 θ = 一定 で切る。半径が2倍になる円（仕切り）ごとに腕と放射の本数を2倍にして、マスの大きさをそろえる。
     中心は10等分の輪と円。色は腕ごとに交互 ---------- */
  function decimal(g) {
    var K = Math.log(10) / TAU, n0 = 10, c0 = 30;
    var R0 = g.edge * 0.8 * n0 / Math.log(10), far = farthest(g) + g.edge * 2, out = [];
    function toXY(th, s) { var r = Math.exp(s); return [g.ox + r * Math.cos(th), g.oy + r * Math.sin(th)]; }
    function edgePts(P, Q) {   // (θ,s) の線分を、画面で細かく打った点列に（P を含み Q を含まない）
      var r = Math.exp(Math.max(P[1], Q[1])), len = Math.hypot((Q[0] - P[0]) * r, (Q[1] - P[1]) * r);
      var n = Math.max(1, Math.ceil(len / 4)), pts = [];
      for (var k = 0; k < n; k++) pts.push(toXY(P[0] + (Q[0] - P[0]) * k / n, P[1] + (Q[1] - P[1]) * k / n));
      return pts;
    }
    function clip(poly, lo, hi) {   // s の範囲で切る
      function cut(pl, keep, val) {
        var o = [];
        for (var i = 0; i < pl.length; i++) {
          var A = pl[i], B = pl[(i + 1) % pl.length], ia = keep(A[1]), ib = keep(B[1]);
          if (ia) o.push(A);
          if (ia !== ib) { var t = (val - A[1]) / (B[1] - A[1]); o.push([A[0] + (B[0] - A[0]) * t, val]); }
        }
        return o;
      }
      poly = cut(poly, function (s) { return s >= lo; }, lo);
      if (poly.length < 3) return poly;
      return cut(poly, function (s) { return s <= hi; }, hi);
    }
    // 中心：円と10等分の輪
    var rc = R0 * 0.45, cpts = [];
    for (var q = 0; q < 60; q++) cpts.push([g.ox + rc * Math.cos(q * TAU / 60), g.oy + rc * Math.sin(q * TAU / 60)]);
    out.push({ p: cpts, cls: 1, dir: 0 });
    for (var j = 0; j < 10; j++) {
      var P = edgePts([j * TAU / 10, Math.log(rc)], [(j + 1) * TAU / 10, Math.log(rc)]).concat([toXY((j + 1) * TAU / 10, Math.log(rc))]);
      var Q = edgePts([(j + 1) * TAU / 10, Math.log(R0)], [j * TAU / 10, Math.log(R0)]).concat([toXY(j * TAU / 10, Math.log(R0))]);
      out.push({ p: P.concat(Q), cls: j & 1, dir: j % 5 });
    }
    for (var b = 0; R0 * Math.pow(2, b) < far; b++) {
      var n = n0 << b, c = c0 << b, du = Math.log(10) / n, dth = TAU / c;
      var lo = Math.log(R0) + b * Math.LN2, hi = lo + Math.LN2;
      var rb = Math.exp(hi), tsz = rb * Math.max(dth, du) * 2 + g.edge;
      for (var jj = 0; jj < c; jj++) {
        var t0 = jj * dth, t1 = t0 + dth;
        // 帯の中のこの扇が画面から遠ければ、形を作らずに飛ばす（外側の帯は大半が画面の外）
        var ex0 = 1e9, ex1 = -1e9, ey0 = 1e9, ey1 = -1e9;
        [[t0, lo], [t1, lo], [t0, hi], [t1, hi]].forEach(function (q) { var xy = toXY(q[0], q[1]); ex0 = Math.min(ex0, xy[0]); ex1 = Math.max(ex1, xy[0]); ey0 = Math.min(ey0, xy[1]); ey1 = Math.max(ey1, xy[1]); });
        if (ex1 < -tsz || ex0 > g.W + tsz || ey1 < -tsz || ey0 > g.H + tsz) continue;
        var i0 = Math.floor((lo - K * t1) / du) - 1, i1 = Math.ceil((hi - K * t0) / du) + 1;
        for (var i = i0; i < i1; i++) {
          var ua = i * du, ub = ua + du;
          var poly = clip([[t0, ua + K * t0], [t1, ua + K * t1], [t1, ub + K * t1], [t0, ub + K * t0]], lo, hi);
          if (poly.length < 3) continue;
          var pts = [];
          for (var e = 0; e < poly.length; e++) pts = pts.concat(edgePts(poly[e], poly[(e + 1) % poly.length]));
          if (!onScreen(g, pts, 0)) continue;
          var arm = ((i % n) + n) % n;
          out.push({ p: pts, cls: arm & 1, dir: jj % 5 });
        }
      }
    }
    return out;
  }

  /* ================================================================
   *  鱗のピル（利用者の評価でストックとして採用：輪ごとに逆×渦の腕、同じ向き×フィボナッチ）
   *  ピル＝長方形の短辺に半円（直径＝帯の幅）が付いた形。曲がったピルは同心の2本の弧を半円2つで結んだ形。
   *  試作の経緯（輪郭のある版・すき間のある版・3つのパラメータの8通り）は ideas/pills.js
   * ================================================================ */
  /* 鱗のピル：曲がる・隙間なし。どの継ぎ目でも、片方のピルの端をもう片方の端の後ろに入れ、輪をピルだけで埋める。
     見える形はどれも「片方の端がふくらみ、もう片方がえぐれた」同じ形（鱗）。中心の円は長さ0のピル。
     dirMode：'same'＝どの輪も同じ向きに重ねる、'alt'＝輪ごとに向きを逆にする（隣の輪が逆回りに見える）
     colMode：'alt'＝輪の中で A/B 交互、'fib'＝フィボナッチ語、'arm'＝対数螺旋の腕（色の層に渦が浮かぶ） */
  function pillFib(j) { return Math.floor((j + 2) / PHI) - Math.floor((j + 1) / PHI); }   // フィボナッチ語（1 が約62%）
  function makeScales(dirMode, colMode) {
    return function (g) {
      var w = g.edge * 0.72, SLOT = 2.6 * w, r0 = w * 0.8, far = farthest(g) + w * 2, out = [];
      function P(u, v) { return [g.ox + v * Math.cos(u), g.oy + v * Math.sin(u)]; }
      function side(v, ua, ub) {
        var d = ub - ua, n = Math.max(1, Math.ceil(Math.abs(d) / Math.min(0.25, Math.sqrt(0.2 / v)))), o = [];
        for (var k = 0; k < n; k++) o.push(P(ua + d * k / n, v));
        return o;
      }
      function cap(v0, v1, u, s) {
        var c = P(u, (v0 + v1) / 2), h = (v1 - v0) / 2, cr = [Math.cos(u), Math.sin(u)], ct = [-Math.sin(u) * s, Math.cos(u) * s];
        var n = Math.max(6, Math.ceil(Math.PI * h / 3)), o = [];
        for (var k = 0; k < n; k++) {
          var a = Math.PI * k / n;
          o.push([c[0] + h * (Math.cos(a) * cr[0] + Math.sin(a) * ct[0]), c[1] + h * (Math.cos(a) * cr[1] + Math.sin(a) * ct[1])]);
        }
        return o;
      }
      function rev(pts, first) { return [first].concat(pts.slice(1).reverse()); }
      var ARMS = 8, TW = 1.6;
      function color(k, i, n, uc, vm) {
        if (colMode === 'alt') return i & 1;
        if (colMode === 'fib') return pillFib(i + k * 7);
        var t = uc - TW * Math.log(vm / r0 + 1);
        return Math.floor((((t / TAU) % 1 + 1) % 1) * ARMS) & 1;
      }
      var disk = []; for (var q = 0; q < 60; q++) disk.push(P(q * TAU / 60, r0));
      out.push({ p: disk, cls: 1, dir: 0 });
      for (var k = 0, v0 = r0; v0 < far; k++, v0 += w) {
        var v1 = v0 + w, vm = v0 + w / 2, n = Math.max(3, Math.round(TAU * vm / SLOT));
        if (colMode === 'alt' && n % 2) n++;                       // 交互は偶数でないと1周で食い違う
        var al = TAU / n, off = k * Math.PI * (3 - Math.sqrt(5)), fwd = dirMode === 'same' || (k & 1) === 0;
        // fwd：どのピルも終わりの端が次のピルの始まりの後ろ（始まり＝ふくらむ、終わり＝えぐれる）。逆はその鏡
        for (var i = 0; i < n; i++) {
          var s0 = off + i * al, s1 = s0 + al;
          var mc = P(s0 + al / 2, vm), rad = vm * al / 2 + w * 2;
          if (mc[0] < -rad || mc[0] > g.W + rad || mc[1] < -rad || mc[1] > g.H + rad) continue;
          var sg = fwd ? -1 : 1;   // 継ぎ目の半円がふくらむ向き（手前のピルの端）
          var poly = side(v1, s0, s1).concat(cap(v0, v1, s1, sg), side(v0, s1, s0), rev(cap(v0, v1, s0, sg), P(s0, v0)));
          if (!onScreen(g, poly, 0)) continue;
          out.push({ p: poly, cls: color(k, i, n, s0 + al / 2, vm), dir: (k + i) % 5 });
        }
      }
      return out;
    };
  }



  /* ================================================================
   *  円と球（起点が2つ。利用者の評価で採用、単元「円と球」の床）
   *  円＝鱗のピル・渦（makeScales('alt','arm')）を育ち始める点 (ox, oy) から。
   *  球＝フィボナッチ球を、画面の反対側の隅寄りに置いた円板に写したもの。球は床（円の模様）の上に乗っている：
   *  円のタイルは球の輪郭で削り（minusDisk）、球の中にまるごと入るタイルは持たない。
   *  育つ順：タイルに o（0〜1）を持たせる。円と球それぞれの中で起点からの距離の順位を枚数で割った値なので、
   *  共通エンジンが o の順に並べると、円と球が同じ割合ずつ交互に育つ（どちらも同じ正答数で全部そろう）。
   *  球：点 i を z=1-(2i+1)/N、経度 i×黄金角に置き、x 軸まわりに −0.62、y 軸まわりに 0.38 傾けて正射影する。
   *  手前の半球の点のボロノイ細胞（円板で切る）をタイルにする（縁に近いほど細胞が詰まり、球に見える）。
   *  色は元の経度で8つの舟形に分けて交互（ビーチボールの縫い目）。明暗は光（左上手前から）の当たり方を5段の dir に写す
   * ================================================================ */
  function sphereCenter(g) {
    var wide = g.W >= g.H;
    return { c: wide ? [g.W * 0.86, g.H * 0.28] : [g.W * 0.5, g.H * 0.7], R: Math.min(g.W, g.H) * 0.3 };
  }
  function fibSphere(g, c, R) {
    var edge = g.edge, N = Math.max(80, Math.round(2 * Math.PI * R * R / (edge * edge * 0.95))), GA = Math.PI * (3 - Math.sqrt(5));
    var cx = Math.cos(-0.62), sx = Math.sin(-0.62), cy = Math.cos(0.38), sy = Math.sin(0.38), pts = [];
    for (var i = 0; i < N; i++) {
      var z = 1 - (2 * i + 1) / N, r = Math.sqrt(1 - z * z), th = i * GA, x = r * Math.cos(th), y = r * Math.sin(th);
      var lon = Math.atan2(y, x), y1 = y * cx - z * sx, z1 = y * sx + z * cx, x2 = x * cy + z1 * sy, z2 = -x * sy + z1 * cy;
      if (z2 < -0.02) continue;
      pts.push({ X: c[0] + R * x2, Y: c[1] - R * y1, n: [x2, y1, z2], gore: Math.floor((lon + Math.PI) / (Math.PI / 4)) & 7 });
    }
    var disk = []; for (var q = 0; q < 120; q++) disk.push([c[0] + R * Math.cos(q * Math.PI / 60), c[1] + R * Math.sin(q * Math.PI / 60)]);
    function clip(poly, p, o) {
      var mx = (p.X + o.X) / 2, my = (p.Y + o.Y) / 2, nx = o.X - p.X, ny = o.Y - p.Y, out = [];
      for (var i = 0; i < poly.length; i++) {
        var A = poly[i], B = poly[(i + 1) % poly.length], da = (A[0] - mx) * nx + (A[1] - my) * ny, db = (B[0] - mx) * nx + (B[1] - my) * ny;
        if (da <= 0) out.push(A);
        if ((da < 0 && db > 0) || (da > 0 && db < 0)) { var u = da / (da - db); out.push([A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]); }
      }
      return out;
    }
    var L = [-0.45, 0.55, 0.7], ll = Math.sqrt(L[0] * L[0] + L[1] * L[1] + L[2] * L[2]), rr = edge * 4.5, out = [];
    // 明るさ k（−0.28〜0.22）を、共通エンジンの5段の明暗（dir 0..4 ＝ 0, −0.1, +0.14, −0.18, +0.24）の近い段に写す
    var STEP = [[-0.18, 3], [-0.1, 1], [0, 0], [0.14, 2], [0.24, 4]];
    pts.forEach(function (p) {
      var poly = disk;
      for (var j = 0; j < pts.length; j++) {
        var o = pts[j]; if (o === p) continue;
        var dx = o.X - p.X, dy = o.Y - p.Y; if (dx * dx + dy * dy < rr * rr) poly = clip(poly, p, o);
      }
      if (poly.length < 3) return;
      var lam = Math.max(0, (p.n[0] * L[0] + p.n[1] * L[1] + p.n[2] * L[2]) / ll), k = -0.28 + 0.5 * lam, best = 0;
      for (var s = 1; s < 5; s++) if (Math.abs(STEP[s][0] - k) < Math.abs(STEP[best][0] - k)) best = s;
      out.push({ p: poly, cls: p.gore & 1, dir: STEP[best][1] });
    });
    return out;
  }
  function circleSphere(g) {
    var S = sphereCenter(g), R2 = S.R * S.R, circ = [], sph;
    function vis(p) {
      var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (var i = 0; i < p.length; i++) { x0 = Math.min(x0, p[i][0]); x1 = Math.max(x1, p[i][0]); y0 = Math.min(y0, p[i][1]); y1 = Math.max(y1, p[i][1]); }
      return !(x1 <= 0 || x0 >= g.W || y1 <= 0 || y0 >= g.H);
    }
    makeScales('alt', 'arm')(g).forEach(function (t) {
      if (!vis(t.p)) return;
      var p = t.p, any = false;
      for (var i = 0; i < p.length; i++) { var dx = p[i][0] - S.c[0], dy = p[i][1] - S.c[1]; if (dx * dx + dy * dy < R2) { any = true; break; } }
      if (any) { p = minusDisk(p, S.c, S.R, true); if (!p || p.length < 3) return; }
      circ.push({ p: p, cls: t.cls, dir: t.dir });
    });
    sph = fibSphere(g, S.c, S.R).filter(function (t) { return vis(t.p); });
    function order(list, o) {
      list.forEach(function (t) {
        var cx = 0, cy = 0; t.p.forEach(function (q) { cx += q[0]; cy += q[1]; });
        cx /= t.p.length; cy /= t.p.length; t._d = (cx - o[0]) * (cx - o[0]) + (cy - o[1]) * (cy - o[1]);
      });
      list.sort(function (a, b) { return a._d - b._d; });
      list.forEach(function (t, i) { t.o = (i + 0.5) / list.length; delete t._d; });
    }
    order(circ, [g.ox, g.oy]); order(sph, S.c);
    return circ.concat(sph);
  }

  /** Factorization Diagrams。中心を空け、子の上を親の中心へ向ける。
   * 円の数は n と一致。2×2 だけは4方向にまとめ、素因数の積は保つ。 */
  function factorPoints(n, radius) {
    if (!(n >= 2 && n <= 10000 && n % 1 === 0)) return [];
    var factors = [], v = n, out = [];
    for (var p = 2; p * p <= v; p++) while (v % p === 0) { factors.push(p); v /= p; }
    if (v > 1) factors.push(v);
    factors.reverse();
    function nest(i, x, y, r, up, path) {
      if (i === factors.length) { out.push({x:x, y:y, r:r * 0.72, cls:path[path.length-1] % 2, dir:2}); return; }
      var count = factors[i], step = 1;
      if (count === 2 && factors[i+1] === 2) { count = 4; step = 2; }
      var sine = Math.sin(Math.PI/count), child = r * sine/(1+sine) * 0.9, ring = r-child;
      for (var j=0; j<count; j++) {
        var angle = up + (count === 4 ? Math.PI/4 : 0) + j*2*Math.PI/count;
        nest(i+step, x+ring*Math.cos(angle), y+ring*Math.sin(angle), child, angle+Math.PI, path.concat(j));
      }
    }
    nest(0,0,0,radius || 135,-Math.PI/2,[]);
    return out;
  }
  /** 720 = 5×3×3×4×4。空白を残す単一の円図（敷き詰め模様ではない）。 */
  function factor720(g) {
    var dots = factorPoints(720, Math.min(g.W,g.H)*0.47);
    return dots.map(function(d,i){
      var poly = [];
      for(var j=0;j<32;j++){var a=j*2*Math.PI/32;poly.push([g.W/2+d.x+d.r*Math.cos(a),g.H/2+d.y+d.r*Math.sin(a)]);}
      return {p:poly, cls:d.cls, dir:d.dir, o:((i%144)*5+Math.floor(i/144))/720};
    });
  }

  /* かけ算の渦（kake1／kake2）。ピルの区間の関数は ideas/pill-math.js（二心の二重渦）と同じもの */
  var KS = (function(){
  function arcSeg(c, ri, ro, a0, d) {
    return {
      len: Math.abs(d) * (ri + ro) / 2,
      st: function (s) {
        var a = a0 + d * s, ca = Math.cos(a), sa = Math.sin(a), sg = d > 0 ? 1 : -1;
        return { O: [c[0] + ro * ca, c[1] + ro * sa], I: [c[0] + ri * ca, c[1] + ri * sa], t: [-sa * sg, ca * sg] };
      },
      side: function (outer, s0, s1) {   // s0 から s1 へ（s0 を含み s1 を含まない）
        var r = outer ? ro : ri;
        if (r < 1e-9) return [c.slice()];
        var da = d * (s1 - s0), n = Math.max(1, Math.ceil(Math.abs(da) / Math.min(0.25, Math.sqrt(0.2 / r)))), o = [];
        for (var k = 0; k < n; k++) { var a = a0 + d * s0 + da * k / n; o.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); }
        return o;
      }
    };
  }  function cap(q) {
    var c = [(q.O[0] + q.I[0]) / 2, (q.O[1] + q.I[1]) / 2], ux = q.O[0] - c[0], uy = q.O[1] - c[1], h = Math.hypot(ux, uy);
    ux /= h; uy /= h;
    var n = Math.max(6, Math.ceil(Math.PI * h / 2.5)), o = [];
    for (var k = 0; k < n; k++) {
      var a = Math.PI * k / n;
      o.push([c[0] + h * (Math.cos(a) * ux - Math.sin(a) * q.t[0]), c[1] + h * (Math.cos(a) * uy - Math.sin(a) * q.t[1])]);
    }
    return o;
  }  function emit(g, out, seg, cuts, clsOf, dirOf) {
    var qs = cuts.map(function (s) { return seg.st(s); });
    for (var j = 0; j + 1 < cuts.length; j++) {
      var a = qs[j], b = qs[j + 1];
      if (!onScreen(g, [a.O, a.I, b.O, b.I], seg.len / (cuts.length - 1) + 40)) continue;
      var rc = cap(a), poly = seg.side(true, cuts[j], cuts[j + 1]).concat(cap(b), seg.side(false, cuts[j + 1], cuts[j]), [a.I].concat(rc.slice(1).reverse()));
      if (onScreen(g, poly, 0)) out.push({ p: poly, cls: clsOf(j), dir: dirOf(j) });
    }
  }  function even(n) { var o = []; for (var i = 0; i <= n; i++) o.push(i / n); return o; }

  /* ---------- 二心の二重渦 ---------- */
  function spiral2(g) {
    var w = g.edge * 0.72, L = 2.5 * w, far = farthest(g) + w * 3, out = [];
    var A = [g.ox - w / 2, g.oy], B = [g.ox + w / 2, g.oy], K = Math.ceil(far / w) + 1;
    for (var k = 0; k <= K; k++) {
      var ri = k * w, ro = ri + w, rm = (ri + ro) / 2, n = Math.max(1, Math.round(Math.PI * rm / L));
      // 上（画面の上）：中心 A、右端（角0）から左端（角−π）へ。下：中心 B、左端（角π）から右端（角0）へ
      var top = arcSeg(A, ri, ro, 0, -Math.PI), bot = arcSeg(B, ri, ro, Math.PI, -Math.PI);
      var ct = k & 1, cb = (k & 1) ^ 1;
      emit(g, out, top, even(n), function () { return ct; }, function (j) { return (k + j) % 5; });
      emit(g, out, bot, even(n), function () { return cb; }, function (j) { return (k + j + 2) % 5; });
    }
    return out;
  }  function carries(a, b) { var c = 0, k = 0; for (; a > 0; a = Math.floor(a / 10)) { var v = (a % 10) * b + c; c = Math.floor(v / 10); if (v >= 10) k++; } return k; }
  function kakeSpiral(two) {
    return function (g) {
      var w = g.edge * 0.72, L = 2.5 * w, far = farthest(g) + w * 3, out = [];
      var d = two ? w : w / 2, A = [g.ox - d / 2, g.oy], B = [g.ox + d / 2, g.oy], K = Math.ceil(far / w) + 1;
      var cnt = [0, 0];   // 腕ごとの通し番号
      function prob(arm, n) {
        var a = 10 + n % 90, st = Math.floor(n / 90);
        var b = arm === 0 ? 2 + st % 8 : 1 + (st * 3) % 9;   // 腕B（十の位の段）は別の順で段を巡る
        return carries(a, b);
      }
      function run(seg, arm, rm, k, sh) {
        var n = Math.max(1, Math.round(Math.PI * rm / L)), base = cnt[arm];
        cnt[arm] += n;
        emit(g, out, seg, even(n), function (j) { return prob(arm, base + j) >= 2 ? 0 : 1; },
          function (j) { var c = prob(arm, base + j); return c ? Math.min(4, 2 * c + (arm & 1)) : (k + j + sh) % 2; });
      }
      for (var k = 0; k <= K; k++) {
        if (two) {
          var ri = k * w, ro = ri + w;
          run(arcSeg(A, ri, ro, 0, -Math.PI), k & 1, ri + w / 2, k, 0);
          run(arcSeg(B, ri, ro, Math.PI, -Math.PI), (k + 1) & 1, ri + w / 2, k, 1);
        } else {
          var r1 = k * w, r2 = (k + 0.5) * w;
          run(arcSeg(A, r1, r1 + w, 0, -Math.PI), 0, r1 + w / 2, k, 0);
          run(arcSeg(B, r2, r2 + w, Math.PI, -Math.PI), 0, r2 + w / 2, k, 1);
        }
      }
      return out;
    };
  }  /* ---------- かけ算の渦（1けた・2けた）。二心渦巻き線をピルでたどる「筆算のテープ」 ----------
     テープの n 枚目のピル＝筆算1問 a×b。a は 10〜99 を順に、90枚ごとに かける数 b が次の段へ進む。
     色2＝くり上がりが2回以上ある問題（第6時の 43×6 の型）。明暗の段＝くり上がる位の数。
     一の位のくり上がりは10枚ごとにくり返すが、1周の枚数が10の倍数でないので、周ごとに色がずれて渦の腕が浮かぶ。
     かける数の段（90枚ごと）で くり上がりの濃さが変わるので、場所で見え方が変わる。
     1けた：腕1本（中心を w/2 ずらし、下の半円を半幅ずらす）。
     2けた：腕2本（spiral2 と同じ幾何）。腕A＝かける数の一の位の段（1けた版と同じ列）、腕B＝十の位の段 */


  return kakeSpiral;
  })();

  var GENERATORS = {
    factor720: { name: '素因数分解720（5方向の円）', make: factor720, coverage: 'sparse', tileCount: 720 },
    penrose:   { name: 'ペンローズ（5回対称）', make: penrose },
    octagon:   { name: '八角の星（8回対称）',   make: multigrid(4) },
    heptagon:  { name: '七角（7回対称）',       make: multigrid(7) },
    dodecagon: { name: '十二角（12回対称）',    make: multigrid(6) },
    sunflower: { name: 'ひまわり（葉序）',      make: sunflower },
    // 丸い渦格子は内向き（鱗の丸みが中心を向く）を採用。外向きは whirl(g, false) で出せる（SPEC.md「見送った図形」）
    whirl:     { name: '丸い渦格子（6回対称・真円の鱗）', make: function (g) { return whirl(g, true); } },
    flower:    { name: '生命の花（6回対称）',   make: flower },
    mandala:   { name: '円弧の曼荼羅（4回対称）', make: mandala },
    decagon:   { name: '十角の星（10回対称）',   make: multigrid(5, 0.5) },
    petals:    { name: '渦の花びら（6回対称）',  make: petals },
    tape:      { name: '巻き尺の渦',             make: tape },
    clockstar: { name: '文字盤の星（12回対称・正方形と三角形）', make: clockstar },
    pascal:    { name: 'パスカルの偶奇（六角のマス）',          make: pascal },
    chair:     { name: '椅子のタイル（L字の置き換え）',         make: chair },
    fibgrid:   { name: 'フィボナッチの格子',                    make: fibgrid },
    farey:     { name: 'ファレイの円盤（ポアンカレ円板）',      make: farey },
    padovan:   { name: 'パドバンの三角渦',                      make: padovan },
    decimal:   { name: '十進の渦（1周で10倍）',                 make: decimal },
    scaleswirl: { name: '鱗のピル・渦（輪ごとに逆向き・渦の腕で染め分け）', make: makeScales('alt', 'arm') },
    scalefib:   { name: '鱗のピル・フィボナッチ（同じ向き・フィボナッチ語で染め分け）', make: makeScales('same', 'fib') },
    circlesphere: { name: '円と球（起点2つ：鱗のピルの渦とフィボナッチ球）', make: circleSphere },
    carry:     { name: 'くり上がりの六角（たし算）',             make: carry },
    borrow:    { name: 'くり下がりの三角（ひき算）',             make: borrow },
    kake1:     { name: 'かけ算の渦（1けた）', make: KS(false) },
    kake2:     { name: 'かけ算の渦（2けた）', make: KS(true) }
  };

  var api = { GENERATORS: GENERATORS, multigrid: multigrid, factorPoints: factorPoints };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.GrowingFigures = api;
})(window);   // 写し元は (this)。この画面は strict なので window を渡す
'FLOOR_GEN_END';
'FLOOR_UI_BEGIN';   // 生成器とは別の区画：床の見え方の共有部品。教師画面のプレビューにも同じものが埋め込まれる

/* ---- 色：学年の色（--acc）と第二の色の「系統」。菱形の向き（5方向）ごとに明暗を少しずらし、宝石の切子面のように見せる ---- */
function floorFam_(hex){
  var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(hex||'').trim());
  var c = m ? [parseInt(m[1],16), parseInt(m[2],16), parseInt(m[3],16)] : [53,208,165];
  return [0, -0.1, 0.14, -0.18, 0.24].map(function(k){
    return c.map(function(v){ return Math.round(k >= 0 ? v + (255 - v) * k : v * (1 + k)); }).join(',');
  });
}

/* ---- 3つの層の進み。u 枚ぶん育った時、輪郭→色1（thick）→色2（thin）の順に何枚目まで描くか。
   u の出し方は使う側ごと（児童は標準の分数 × 育ちの速さ、教師プレビューは正答数 × 1正答あたりの育ち） ---- */
function floorProg_(u, N, K, T){
  return { line: Math.min(u, N), thick: Math.max(0, Math.min(u - N, K)), thin: Math.max(0, Math.min(u - N - K, T)) };
}

/* ---- 描画の定数と菱形のパス。濃さは40段階に丸め、同じ色・同じ濃さの菱形を1本のパスに集めて1回で塗る ---- */
var FLOOR_Q = 40, FLOOR_LINE = '16,23,40', FLOOR_A = { line: 0.18, thick: 0.30, thin: 0.26 };
// 輪郭は closePath() で閉じない：多くの図形を1本の Path2D にまとめると、closePath() の回数に対して時間が二乗で伸びる
// （Chromium で4万枚 7.5秒、始点へ lineTo で戻すと 13ms）。始点の次の点まで重ねて引き、線の角も閉じた時と同じにする
function floorPoly_(P, t){
  var p = t.p, i; P.moveTo(p[0][0], p[0][1]); for(i = 1; i < p.length; i++) P.lineTo(p[i][0], p[i][1]); P.lineTo(p[0][0], p[0][1]); P.lineTo(p[1][0], p[1][1]);
  // 穴（逆回り）があれば同じパスに足す。塗りは非ゼロ規則なので穴が抜ける（丸い渦格子の中心の輪など）
  if(t.h){ var h = t.h; P.moveTo(h[0][0], h[0][1]); for(i = 1; i < h.length; i++) P.lineTo(h[i][0], h[i][1]); P.lineTo(h[0][0], h[0][1]); P.lineTo(h[1][0], h[1][1]); }
}
'FLOOR_UI_END';

/* ---- 床を作る：単元が宣言した図形（UNIT.floorPattern。既定はペンローズ）の生成器を呼び、
   育ち始める点からの距離順に並べ、色を割り当てる ---- */
function floorGen_(){
  var F = FLOOR, cv = $('floorBase'), W = cv.clientWidth, H = cv.clientHeight;
  if(!W || !H) return false;
  F.W = W; F.H = H; F.dpr = Math.min(window.devicePixelRatio || 1, 2);
  F.edge = Math.max(15, Math.min(28, Math.sqrt(W * H) / 40));
  // 育ち始める点。横長の画面では左下寄り、縦長では上端。中央に置くとカードの陰になって最初の成長が見えない
  F.ox = W * (W < H ? 0.5 : 0.14); F.oy = H * (W < H ? 0.06 : 0.78);
  var G = window.GrowingFigures.GENERATORS, gen = G[F.pat] || G.penrose;
  var raw = gen.make({ W: W, H: H, ox: F.ox, oy: F.oy, edge: F.edge, margin: F.edge * 2 });
  var fam1 = floorFam_(getComputedStyle(document.documentElement).getPropertyValue('--acc')),
      fam2 = floorFam_(FLOOR.c2 || '#8A6CE5'), tiles = [];
  for(var i = 0; i < raw.length; i++){
    var t = raw[i], p = t.p, cx = 0, cy = 0;
    for(var j = 0; j < p.length; j++){ cx += p[j][0]; cy += p[j][1]; }
    cx /= p.length; cy /= p.length;
    // 画面に掛からないタイルは持たない。外接する四角で見る（中心の位置で見ると、一部だけ画面に掛かる大きなタイルが抜けて穴になる）
    var bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9;
    for(j = 0; j < p.length; j++){ bx0 = Math.min(bx0, p[j][0]); bx1 = Math.max(bx1, p[j][0]); by0 = Math.min(by0, p[j][1]); by1 = Math.max(by1, p[j][1]); }
    if(bx1 <= 0 || bx0 >= W || by1 <= 0 || by0 >= H) continue;
    var one = t.cls === 1;                         // 1＝色1（学年の色）の層、0＝色2（サイトの色）の層
    tiles.push({ p: p, h: t.h, thick: one, rgb: (one ? fam1 : fam2)[t.dir],
                 d: Math.sqrt((cx-F.ox)*(cx-F.ox) + (cy-F.oy)*(cy-F.oy)), o: t.o, cx: cx, cy: cy, m: 1 });
  }
  // 育つ順：生成器がタイルに o（0〜1）を持たせた図形（起点が複数。円と球など）はその順、無ければ育ち始める点からの距離の順
  F.byO = tiles.length > 0 && tiles[0].o != null;
  tiles.sort(F.byO ? function(a, b){ return a.o - b.o; } : function(a, b){ return a.d - b.d; });
  F.tiles = tiles;
  F.thick = tiles.filter(function(t){ return t.thick; });
  F.thin  = tiles.filter(function(t){ return !t.thick; });
  [$('floorBase'), $('floorGrow')].forEach(function(c){ c.width = W * F.dpr; c.height = H * F.dpr; });
  F.maskSig = '';
  return true;
}

/* ---- 文字・カード・ボタンの際で模様を薄める。菱形ごとに「一番近い要素までの距離」から濃さの係数 m を出す ---- */
var FLOOR_MASK_SEL = '.apptitle,#timelede,#modeGrid,#startHint,.prow .pbtn,#teacherLink,#floorReplay';
function floorMask_(){
  var F = FLOOR, o = $('floorBase').getBoundingClientRect(), rs = [], sig = '';
  [].forEach.call(document.querySelectorAll(FLOOR_MASK_SEL), function(e){
    var r = e.getBoundingClientRect(); if(!r.width || !r.height) return;
    rs.push([r.left - o.left - 2, r.top - o.top - 2, r.right - o.left + 2, r.bottom - o.top + 2]);
  });
  sig = rs.map(function(r){ return r.map(Math.round).join(','); }).join('|');
  if(sig === F.maskSig) return false;
  F.maskSig = sig;
  var FADE = 10, MIN_K = 0.1;
  for(var i = 0; i < F.tiles.length; i++){
    var t = F.tiles[i], d = 1e9;
    for(var j = 0; j < rs.length; j++){
      var r = rs[j], dx = Math.max(r[0]-t.cx, 0, t.cx-r[2]), dy = Math.max(r[1]-t.cy, 0, t.cy-r[3]), dd = dx*dx + dy*dy;
      if(dd < d) d = dd;
    }
    var k = Math.min(1, Math.sqrt(d) / FADE); t.m = MIN_K + (1 - MIN_K) * k * k * (3 - 2 * k);
  }
  return true;
}

/** 標準の分数から、3つの層それぞれの進み（何枚目まで描くか）を出す。層の数え方は FLOOR_UI 区画の floorProg_ が正本 */
function floorProgMin_(min){
  var F = FLOOR;
  return floorProg_(Math.floor(min * floorRate_()), F.tiles.length, F.thick.length, F.thin.length);
}

/* ---- 描画。濃さを40段階に丸め、同じ色・同じ濃さの菱形を1本のパスに集めて1回で塗る ---- */
function floorQ_(a){ return Math.max(1, Math.round(a * FLOOR_Q)); }
function floorBucket_(){
  var m = {};
  return { add: function(key, t){ var P = m[key] || (m[key] = new Path2D()); floorPoly_(P, t); },
           fill: function(ctx){ for(var k in m){ var s = k.split('|'); ctx.fillStyle = 'rgba(' + s[0] + ',' + (s[1]/FLOOR_Q) + ')'; ctx.fill(m[k]); } },
           stroke: function(ctx, w){ ctx.lineWidth = w; for(var k in m){ var s = k.split('|'); ctx.strokeStyle = 'rgba(' + s[0] + ',' + (s[1]/FLOOR_Q) + ')'; ctx.stroke(m[k]); } } };
}
function floorFillKey_(t){ return t.rgb + '|' + floorQ_((t.thick ? FLOOR_A.thick : FLOOR_A.thin) * t.m); }
function floorLineKey_(t){ return FLOOR_LINE + '|' + floorQ_(FLOOR_A.line * t.m); }
function floorCtx_(id){
  var ctx = $(id).getContext('2d');
  ctx.setTransform(FLOOR.dpr, 0, 0, FLOOR.dpr, 0, 0); ctx.lineJoin = 'round';
  return ctx;
}

/** 土台：その時点の3層をまとめて描く */
function floorDraw_(g){
  var F = FLOOR, ctx = floorCtx_('floorBase'), i;
  ctx.clearRect(0, 0, F.W, F.H);
  var fills = floorBucket_(), lines = floorBucket_(), hints = floorBucket_();
  for(i = 0; i < g.thick; i++) fills.add(floorFillKey_(F.thick[i]), F.thick[i]);
  for(i = 0; i < g.thin; i++)  fills.add(floorFillKey_(F.thin[i]), F.thin[i]);
  for(i = 0; i < g.line; i++)  lines.add(floorLineKey_(F.tiles[i]), F.tiles[i]);
  // ①の途中だけ、輪郭の先にうっすら次の輪郭をにじませる（この先にまだ何かある予告）
  if(g.line && g.line < F.tiles.length){
    var front = F.tiles[g.line - 1].d, band = F.edge * 6;
    for(i = g.line; i < F.tiles.length; i++){
      // o の順の図形は距離が単調でないので、枚数（次の60枚）でにじませる
      var t = F.tiles[i], f = F.byO ? 1 - (i - g.line) / 60 : 1 - (t.d - front) / band; if(f <= 0) break;
      hints.add(FLOOR_LINE + '|' + floorQ_(0.12 * f * f * t.m), t);
    }
  }
  fills.fill(ctx); lines.stroke(ctx, 1); hints.stroke(ctx, 0.8);
  F.shown = g;
}

/** 演出を途中で打ち切り、最終の状態を土台に焼き付ける */
function floorSettle_(){
  var F = FLOOR;
  if(!F.anim) return;
  cancelAnimationFrame(F.anim); F.anim = 0;
  floorCtx_('floorGrow').clearRect(0, 0, F.W, F.H);
  if(F.target) floorDraw_(F.target);
}

/**
 * 育つ演出。増えた菱形だけを上の層に、内側から順に1枚ずつまるごと描き足す（①→②→③の順）。
 * 各フレームで描くのは「そのフレームで順番が来た菱形」だけで、描いたものは消さずに重ねる。
 * 終わったら土台に焼き付けて上の層を消す
 */
function floorGrow_(g0, g1){
  var F = FLOOR;
  floorSettle_();
  var steps = [
    { list: F.tiles.slice(g0.line, g1.line),  fill: false },
    { list: F.thick.slice(g0.thick, g1.thick), fill: true },
    { list: F.thin.slice(g0.thin, g1.thin),    fill: true }
  ].filter(function(s){ return s.list.length; });
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce || !steps.length){ floorDraw_(g1); return; }
  var ctx = floorCtx_('floorGrow'), DUR = 1100, GAP = 250, at = 0;
  ctx.clearRect(0, 0, F.W, F.H);
  steps.forEach(function(s){ s.start = at; s.i = 0; at += DUR + GAP; });
  var t0 = performance.now(), END = at - GAP;
  F.target = g1;
  F.anim = requestAnimationFrame(function frame(now){
    var el = now - t0;
    steps.forEach(function(s){
      if(el < s.start || s.i >= s.list.length) return;
      var p = Math.min(1, (el - s.start) / DUR), upto = Math.ceil(s.list.length * (1 - Math.pow(1 - p, 2)));
      var fills = floorBucket_(), lines = floorBucket_();
      for(; s.i < upto; s.i++){ var t = s.list[s.i]; if(s.fill) fills.add(floorFillKey_(t), t); lines.add(floorLineKey_(t), t); }
      fills.fill(ctx); lines.stroke(ctx, 1);   // 塗った菱形にも輪郭を引き直し、焼き付け後と同じ見え方にする
    });
    if(el < END){ F.anim = requestAnimationFrame(frame); return; }
    F.anim = 0;
    floorDraw_(g1);
    ctx.clearRect(0, 0, F.W, F.H);
  });
}

function floorSame_(a, b){ return a && b && a.line === b.line && a.thick === b.thick && a.thin === b.thin; }

/**
 * メニューが見えている間に呼ぶ。必要な時だけ描く。
 * animate が真なら増えた分を演出つきで、偽なら黙って描き直す
 * （起動直後やサーバーの値で追いついた時は演出しない。演出は本番を終えて戻った時だけ）
 */
function floorRender_(animate){
  var F = FLOOR, on = floorOn_();
  $('floorBase').hidden = !on; $('floorGrow').hidden = !on;
  if(!on || scr !== 'start'){ $('floorReplay').hidden = true; return; }
  if(!F.tiles.length && !floorGen_()) return;
  $('floorReplay').hidden = !(floorProgMin_(F.min).line > 0);   // まだ何も育っていなければ見返すものが無い
  var moved = floorMask_(), g = floorProgMin_(F.replay >= 0 ? F.min * F.replay / 6 : F.min);
  if(!F.shown){ floorDraw_(g); F.grew = false; return; }   // 初めて描く時は演出しない
  var grow = (animate || F.grew) && !floorSame_(F.shown, g);
  F.grew = false;
  if(moved){                                     // メニューの配置が変わった：薄める範囲を新しくして描き直す
    floorSettle_(); floorDraw_(grow ? F.shown : g);
  }else if(!grow){
    if(!floorSame_(F.shown, g)) floorDraw_(g);
    return;
  }
  if(grow) floorGrow_(F.shown, g);
}

/* 床の計算と描画は、メニューを描き終えた次の区切りに回す（初回は重いので、押せるまでの時間を遅らせない） */
function floorLater_(animate){
  if(FLOOR.pending) return;
  FLOOR.pending = true;
  requestAnimationFrame(function(){ setTimeout(function(){ FLOOR.pending = false; floorRender_(animate); }, 0); });
}
/**
 * 見返し：左下のボタン。1回目で無地に戻し、押すたびに今の育ちの 1/6 ずつ、本番のあとと同じ演出で広げる。
 * 6回で今の育ちに戻り、次に押すとまた無地から。見せ方だけで、控えにもサーバーにも触れない。
 * 重さは本番のあとの演出1回と同じ（押した時だけ動き、常に回るループは無い）
 */
function floorReplay(){
  var F = FLOOR;
  if(!floorOn_() || scr !== 'start' || !F.tiles.length) return;
  floorSettle_();
  if(F.replay < 0 || F.replay >= 6){ F.replay = 0; floorDraw_(floorProgMin_(0)); return; }
  F.replay++;
  floorGrow_(F.shown, floorProgMin_(F.min * F.replay / 6));
}
/* メニューを離れる時は見返しをやめ、今の育ちを黙って描いておく（戻った時に、見返しの途中から育つ演出にならないように） */
function floorReplayEnd_(){
  var F = FLOOR;
  if(F.replay < 0) return;
  F.replay = -1; floorSettle_();
  if(F.tiles.length) floorDraw_(floorProgMin_(F.min));
}
/* ---- 正答回数の図（UNIT.menuFigure='factor' の単元だけ）。メニューのモードの左に置く ----
 * 正答回数＝モードごとの本番の正答 × 育ちの倍率（小数点以下切り捨て）の合計。図は素因数で入れ子にした円。
 * 10000ごとに「1万の玉」1つにまとめて左に縦に積み、図は残り（0〜9999）から育ち直す。玉10個は「10万の玉」1つにまとめる。
 * 上限を外すだけだと、10007 のような素数で1万個の粒が1つの輪に並ぶだけになり構造が見えない。位取りで畳めば図は常に1万未満
 * 左下の欄に正答回数以下の数を入れると、その数の図に変わる（空にすると正答回数の図に戻る） */
var MENUFIG = '';
var MENUFIG_MAX = 10000;   // 1つの図に描く上限。これに届くごとに玉1つにまとめる
var MENUFIG_TOK = {};      // 玉の絵の控え（段・大きさごと）。1万個の粒を毎回描かない
// 玉の色。金属の光沢に見えるよう、左上の明るい色から右下の暗い色へ塗る。1万＝金、10万＝紫水晶。
// 段は大きさ・形（10万は1万の玉10個の輪）・位置（上下）でも区別しており、色はその二重の手がかり。
// 暗い側は紙色の地に 3:1 以上、強度2色覚の見えでも金と紫は明度差で分かれる（color-coding の check-palette で確認）
var MENUFIG_TOK_COLOR = { 1: ['#F4D27A', '#B07D0A', '#6E4A00'], 2: ['#C9A6F0', '#5B2A86', '#2E1048'] };
// 図なし（body.figoff）は地が黒になる。上の暗い側は黒に沈む（#5B2A86 で 2.0:1）ので、全体を明るい側へずらす（暗い側でも 4:1 以上）
var MENUFIG_TOK_COLOR_DARK = { 1: ['#FFE9A8', '#E0B23A', '#B07D0A'], 2: ['#E6D4FF', '#B58AE8', '#8E5BC8'] };
var MENUFIG_FREE = false;   // 教師が開いた時 true（boot の teacher）
function menuFigCount_(){
  var n = 0;
  Object.keys(FLOOR.tcm || {}).forEach(function(m){ n += Math.floor((Number(FLOOR.tcm[m]) || 0) * (Number((FLOOR.gw || {})[m]) || 1)); });
  return n;
}
function menuFigDraw_(){
  if(!MENUFIG || typeof GrowingFigures === 'undefined') return;
  var total = menuFigCount_(), inp = $('menuFigN'), v = Math.floor(Number(inp.value));
  // 教師が開いた時（boot の teacher）は、正答回数を超える数も入れられる（授業で好きな数の図を見せるため）
  inp.placeholder = MENUFIG_FREE ? 'すきな数' : total + ' まで';
  var ok = inp.value.trim() !== '' && v >= 0 && (MENUFIG_FREE || v <= total);
  inp.classList.toggle('over', inp.value.trim() !== '' && !ok);
  var n = ok ? v : total, shown = n % MENUFIG_MAX;
  var man = Math.floor(n / MENUFIG_MAX) % 10, juman = Math.floor(n / (MENUFIG_MAX * 10));
  $('menuFigNum').textContent = n;
  var cv = $('menuFigCv'), box = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  var W = Math.max(1, Math.round(box.width * dpr)), Hh = Math.max(1, Math.round(box.height * dpr));
  if(cv.width !== W || cv.height !== Hh){ cv.width = W; cv.height = Hh; }
  var g = cv.getContext('2d'); g.clearRect(0, 0, W, Hh);
  if(FIGOFF) g.drawImage(batsu_(W, Hh), 0, 0);    // 図なしの時だけ、図形の後ろに絵筆のばつ印
  var acc = getComputedStyle($('start')).getPropertyValue('--acc').trim() || '#245BC2';   // 数字は沈めた色なので、図は強調色を直接読む
  // 玉は左の列に縦に積む（上が10万、下が1万）。玉がある時だけ図を右へ寄せて縮める
  var toks = [], i, paper = getComputedStyle(document.body).getPropertyValue('--paper').trim() || '#05060A';
  for(i = 0; i < juman; i++) toks.push(2);
  for(i = 0; i < man; i++) toks.push(1);
  var cx = W / 2, R = Math.min(W, Hh) * 0.48;
  if(toks.length){
    var colW = Math.min(W, Hh) * 0.16, sz = Math.min(colW, Hh * 0.94 / toks.length);
    var y0 = Hh / 2 - sz * toks.length / 2;
    toks.forEach(function(lv, j){
      var px = Math.max(4, Math.round(sz * (lv === 2 ? 1 : 0.86))), t = menuFigTok_(lv, px, FIGOFF);
      var tx = colW / 2 - px / 2, ty = y0 + sz * j + (sz - px) / 2;
      if(FIGOFF){
        // 後ろのばつ印の線（鉄色）と玉が重なると玉が読めないので、玉の下だけ地の色の丸で線を隠す
        g.fillStyle = paper; g.beginPath(); g.arc(tx + px / 2, ty + px / 2, px * 0.52, 0, Math.PI * 2); g.fill();
      }
      g.drawImage(t, tx, ty);
    });
    cx = colW + (W - colW) / 2; R = Math.min(W - colW, Hh) * 0.46;
  }
  if(shown < 2){                                 // 0は図なし、1は中心に円を1つだけ
    if(shown === 1){ g.fillStyle = acc; g.beginPath(); g.arc(cx, Hh / 2, R * 0.125, 0, Math.PI * 2); g.fill(); }
    return;
  }   // メニューの地（明るい紙色）での強調色。数字と同じ色で描く
  g.save(); g.translate(cx, Hh / 2); g.fillStyle = acc;
  // 円は factorPoints の大きさ（隙間を広く取った 0.72 倍）より大きく描き、点ではなく粒として見えるようにする。
  // 交互の濃淡（cls）は残すが、薄い側も 0.8 までにして紙色に沈ませない
  var pts = GrowingFigures.factorPoints(shown, R), k = 0.95 / 0.72;
  pts.forEach(function(d){
    g.globalAlpha = d.cls ? 0.8 : 1; g.beginPath(); g.arc(d.x, d.y, Math.max(1.2 * dpr, d.r * k), 0, Math.PI * 2); g.fill();
  });
  g.restore();
}
/** 玉の絵。段1＝10000 の図を縮めたもの、段2＝段1の玉10個を輪にしたもの。裏の canvas に一度だけ描いて控える */
function menuFigTok_(lv, px, dark){
  var key = lv + ':' + px + ':' + (dark ? 1 : 0), pal = dark ? MENUFIG_TOK_COLOR_DARK : MENUFIG_TOK_COLOR;
  if(MENUFIG_TOK[key]) return MENUFIG_TOK[key];
  var c = document.createElement('canvas'); c.width = c.height = px;
  var g = c.getContext('2d'); g.translate(px / 2, px / 2);
  if(lv === 1){
    var cs = pal[1], gr = g.createLinearGradient(-px / 2, -px / 2, px / 2, px / 2);
    gr.addColorStop(0, cs[0]); gr.addColorStop(0.5, cs[1]); gr.addColorStop(1, cs[2]);
    g.fillStyle = gr;
    GrowingFigures.factorPoints(MENUFIG_MAX, px * 0.48).forEach(function(d){
      g.globalAlpha = d.cls ? 0.8 : 1; g.beginPath(); g.arc(d.x, d.y, Math.max(0.5, d.r * 0.95 / 0.72), 0, Math.PI * 2); g.fill();
    });
  }else{
    var t = menuFigTok_(1, Math.max(4, Math.round(px * 0.3)), dark);
    for(var i = 0; i < 10; i++){
      var a = -Math.PI / 2 + i * Math.PI / 5;
      g.drawImage(t, Math.cos(a) * px * 0.34 - t.width / 2, Math.sin(a) * px * 0.34 - t.height / 2);
    }
    // 金の玉を並べた形だけを残して紫水晶に塗り替える（形は1万の玉10個のまま）
    var cv2 = pal[2], gr2 = g.createLinearGradient(-px / 2, -px / 2, px / 2, px / 2);
    gr2.addColorStop(0, cv2[0]); gr2.addColorStop(0.5, cv2[1]); gr2.addColorStop(1, cv2[2]);
    g.globalCompositeOperation = 'source-in'; g.fillStyle = gr2; g.fillRect(-px / 2, -px / 2, px, px);
  }
  return MENUFIG_TOK[key] = c;
}
/* ばつ印。筆で書いたばつの輪郭線の画像（線だけが不透明。640px の webp）を鉄色に染めて、図形の後ろに敷く。
 * 色は染める側で決めるので、画像は形だけを持つ。大きさが変わった時だけ裏の canvas に作り直す */
var BATSU = { key: '', cv: null, img: null, color: '#353B55' };   // 鉄色。光る数字・図形より沈む
var BATSU_SRC = 'data:image/webp;base64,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';
function batsu_(W, H){
  if(!BATSU.img){ BATSU.img = new Image(); BATSU.img.onload = function(){ BATSU.key = ''; menuFigDraw_(); }; BATSU.img.src = BATSU_SRC; }
  var key = W + 'x' + H, cv = BATSU.cv || document.createElement('canvas');
  if(BATSU.key === key || !BATSU.img.complete || !BATSU.img.naturalWidth) return BATSU.cv || cv;
  cv.width = W; cv.height = H;
  var g = cv.getContext('2d'), S = Math.min(W, H) * 1.12;   // 枠より少し大きく。はみ出た毛先は切れてよい
  g.drawImage(BATSU.img, (W - S) / 2, (H - S) / 2, S, S);
  g.globalCompositeOperation = 'source-in'; g.fillStyle = BATSU.color; g.fillRect(0, 0, W, H);
  BATSU.key = key; BATSU.cv = cv;
  return cv;
}
function floorOnShow(id){
  if(id === 'start'){ menuFigDraw_(); if(rvShelfFit_) rvShelfFit_(); rvBgDraw_(); }
  if(id !== 'start'){ floorReplayEnd_(); floorSettle_(); return; }   // メニューを離れたら演出は打ち切って焼き付ける
  floorLater_(true);                              // 本番から戻った時は、増えた分がここで育つ
}
function floorSync(){
  if(scr !== 'start') return;
  floorLater_(false);
  // 正答回数の図：最初のメニューは記録が届く前に出ているので、届いた後（ここ）でも描く。枠の大きさが決まってから描くよう次のフレームで
  requestAnimationFrame(menuFigDraw_);
}

var floorRT = 0;
window.addEventListener('resize', function(){
  clearTimeout(floorRT);
  floorRT = setTimeout(function(){
    if(!floorOn_()) return;
    floorSettle_(); FLOOR.tiles = []; FLOOR.shown = null; floorRender_(false);
  }, 200);
});

/* ============================================================
 *  画面
 * ============================================================ */
function show(id){
  if(id !== 'play')clearTimeout(PRIME.timer);
  ['start','keyset','popt','ptime','ptype','play','result'].forEach(function(s){ $(s).classList.remove('on'); });
  $(id).classList.add('on'); scr = id;
  document.body.setAttribute('data-scr', id);   // 協力の印を出す画面の目印
  floorOnShow(id);
}
function fatal(t){ $('msg').textContent = t; $('msg').classList.add('on'); }
/**
 * サーバーが混んでいて進めないとき。fatal と違って画面を塞がない。
 * 帯活動では40人が同じ数秒に集中するので、混雑は事故ではなく通常の状態。
 * 児童は最初の画面に戻って、もう一度押せばよい。
 */
function busy(t){
  var cd = $('countdown'); if(cd) cd.classList.remove('on');
  show('start');
  $('startHint').textContent = t;
}

/* 教師がクラスごとに公開したモードだけを出す。非公開のものは一覧に載せない */
function visibleModes(){
  return MODES_ALL.filter(function(m){ return !MODES[m].pair && !!CFG.open[m]; }).map(figMode_);
}
/* ---- 図あり／図なし（UNIT.modes の pair）。図なしは pair 付きの別モードとして始め、記録も別に残る ----
 * 切り替えは端末に覚える（児童ごとの好み。消えても図ありに戻るだけ） */
var FIGOFF = false, PAIR_OF = {};
function figMode_(m){ return (FIGOFF && PAIR_OF[m]) || m; }
function figIcon_(off){
  var dark = FIGOFF, col = dark ? '#5FE3FF' : '#245BC2', bg = dark ? '#0C0F18' : '#FFFFFF', fg = dark ? '#E9F6FF' : '#101728';
  // 12＝4×3 の図：3粒の組を上下左右に4つ。素因数で入れ子にする図の形を残しつつ、組を×（／と＼）の間に置いて、図なしで重ねても隠れないようにする
  var dots = [];
  [0, 1, 2, 3].forEach(function(i){
    var a = i * Math.PI / 2, gx = 22 + Math.sin(a) * 12.5, gy = 22 - Math.cos(a) * 12.5;
    [0, 1, 2].forEach(function(k){
      var b = a + k * 2 * Math.PI / 3;
      dots.push('<circle cx="' + (gx + Math.sin(b) * 3.2).toFixed(1) + '" cy="' + (gy - Math.cos(b) * 3.2).toFixed(1) + '" r="2" fill="' + col + '"/>');
    });
  });
  return '<svg viewBox="0 0 44 44" aria-hidden="true">' + dots.join('') +
    (off ? ['9,35,35,9', '9,9,35,35'].map(function(l){          // ／と＼を重ねて×にする
        var c = l.split(','), at = ' x1="' + c[0] + '" y1="' + c[1] + '" x2="' + c[2] + '" y2="' + c[3] + '"';
        return '<line' + at + ' stroke="' + bg + '" stroke-width="5" stroke-linecap="round"/>';
      }).join('') + ['9,35,35,9', '9,9,35,35'].map(function(l){
        var c = l.split(','), at = ' x1="' + c[0] + '" y1="' + c[1] + '" x2="' + c[2] + '" y2="' + c[3] + '"';
        return '<line' + at + ' stroke="' + fg + '" stroke-width="2.5" stroke-linecap="round"/>';
      }).join('') : '') + '</svg>';
}
function figTogPaint_(){
  document.body.classList.toggle('figoff', FIGOFF);
  Array.prototype.forEach.call(document.querySelectorAll('#figTog button'), function(b){
    var off = b.getAttribute('data-off') === '1';
    b.setAttribute('aria-pressed', String(off === FIGOFF)); b.innerHTML = figIcon_(off);
  });
}
/* 切り替えの演出：波紋。新しい画面を、押したアイコンを中心に円で広げ、その先を細くなりながら進む輪が走る
 * （View Transitions の新しい側を clip-path で切り抜く）。円の数を全コマで同じにして、コマの間を補間させる */
function figFxFrames_(ox, oy){
  var W = innerWidth, H = innerHeight, far = Math.max(Math.hypot(ox, oy), Math.hypot(W - ox, oy), Math.hypot(ox, H - oy), Math.hypot(W - ox, H - oy));
  var F = 36, frames = [];
  function circ(r){ r = Math.max(0, r); return 'M' + (ox - r).toFixed(1) + ' ' + oy.toFixed(1) + 'a' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 1 0 ' + (2 * r).toFixed(1) + ' 0a' + r.toFixed(1) + ' ' + r.toFixed(1) + ' 0 1 0 ' + (-2 * r).toFixed(1) + ' 0Z'; }
  // 波紋：内側の円（新しい画面）＋その先の輪4本。輪は外ほど細く、間隔は一定。evenodd で輪の内側を抜く
  for(var f2 = 0; f2 <= F; f2++){
    var p2 = f2 / F, e2 = 1 - Math.pow(1 - p2, 2.2), R = e2 * (far + 140) - 60, path2 = circ(R), grow = Math.min(1, p2 * 5);
    for(var k = 0; k < 4; k++){
      var rr = R + 26 + k * 30, w = (10 - k * 2.2) * grow * (1 - p2 * .6);
      path2 += circ(rr + w / 2) + circ(rr - w / 2);
    }
    frames.push({ clipPath: 'path(evenodd, \'' + path2 + '\')' });
  }
  return frames;
}
function figSet_(off, from){
  if(FIGOFF === off) return;
  FIGOFF = off;
  try { localStorage.setItem('figoff:' + APP_ID, off ? '1' : ''); } catch (e) {}
  var apply = function(){ figTogPaint_(); renderMenu(); menuFigDraw_(); };
  // 動きを減らす設定の端末と、View Transitions の無いブラウザでは、すぐ切り替える
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){ apply(); figFxDiag_('なし（端末が「動きを減らす」設定）'); return; }
  if(!document.startViewTransition){ apply(); figFxDiag_('なし（このブラウザに View Transitions が無い）'); return; }
  var box = from ? from.getBoundingClientRect() : { left: 0, top: innerHeight, width: 0, height: 0 };
  var ox = box.left + box.width / 2, oy = box.top + box.height / 2;
  var vt;
  try { vt = document.startViewTransition(apply); }
  catch (e) { apply(); figFxDiag_('なし（開始できない：' + (e && e.message) + '）'); return; }
  vt.ready.then(function(){
    try {
      var an = document.documentElement.animate(figFxFrames_(ox, oy),
        { duration: 1100, easing: 'linear', pseudoElement: '::view-transition-new(root)' });
      figFxDiag_('あり（' + (an && an.playState) + '）');
    } catch (e) { figFxDiag_('なし（動かせない：' + (e && e.message) + '）'); }
  }).catch(function(e){ figFxDiag_('なし（取り消された：' + (e && (e.name + ' ' + e.message)) + '）'); });
}
/* 切り替えの演出が出なかった理由。GAS の実機でしか起きない不具合を測るため、教師が開いた時だけ画面に出す */
function figFxDiag_(t){
  if(!MENUFIG_FREE) return;
  var el = $('fxDiag');
  if(el){ el.textContent = '切り替えの演出：' + t; el.hidden = false; }
}
function isLocked(m){ return !!LOCKED[m]; }

/**
 * 公開されたモードが0件のときの箱。
 * 教師が公開すれば openWatch が拾って自動で出るので、児童は待てばよい。
 * 見張りを打ち切ったあと（WATCH_GAVEUP）だけ、再読み込みを頼む。
 */
function emptyBox(){
  return '<div class="empty">まだ もんだいが ひらいて いません。<br>' +
    (WATCH_GAVEUP ? 'がめんを さいど よみこんで ください。'
                  : 'せんせいが ひらくと じどうで でます。') + '</div>';
}

/* 上段＝番号とモード名だけ。副題は出さない（児童が選ぶのに要らず、名前の幅を奪う） */
function cardTop(m, idx){
  return '<div class="top"><div class="k">'+(idx+1)+'</div>'+
         '<div class="t">'+esc(MODES[MODES[m].pair || m].name)+'</div></div>';
}

function renderMenu(){
  var vis = visibleModes();
  if(!vis.length){
    $('modeGrid').innerHTML = BOOTED ? emptyBox() : '';
    setMsg($('startHint'), BOOTED ? '' : 'よみこみ中…');
    return;
  }
  $('modeGrid').innerHTML = vis.map(function(m, idx){
    if(isLocked(m)){
      return '<div class="card locked" data-mode="'+m+'">'+ cardTop(m, idx) +
        '<div class="bot"><div class="lock">'+esc(LOCKED[m])+'</div></div></div>';
    }
    var hs = BEST[m];
    return '<div class="card" data-mode="'+m+'">'+ cardTop(m, idx) +
      '<div class="bot">'+
        '<div class="medal">'+(MEDAL[m]||'')+'</div>'+
        (STARS[m] ? '<div class="star">★'+STARS[m]+'</div>' : '')+
        '<div class="hsbox"><div class="hs'+(hs?'':' none')+'">'+(hs||'—')+'</div>'+
        '<div class="hslbl">'+CFG.limitSec+'びょう ベスト</div></div>'+
      '</div></div>';
  }).join('');
  // 押せる番号だけを案内する。順次開放で閉じているモードの番号を混ぜると、
  // 押しても始まらないキーを児童に教えることになる。
  // 1から連続して開いているうちは「1〜3」と範囲で言う（列挙より短い）
  var open = vis.map(function(m, i){ return isLocked(m) ? 0 : i+1; })
                .filter(function(n){ return n; });
  var seq = open.length && open[open.length-1] === open.length;
  $('startHint').textContent = !open.length ? ''
    : open.length === 1 ? (open[0] + ' のキーで はじまります')
    : seq ? ('1〜' + open.length + ' のキーで はじまります')
    : (open.join('・') + ' のキーで はじまります');
  floorSync();
}
function openPractice(){
  if(!rvCanPlay_()) return;   // 3年生TAで出せる問題が無い。理由は開始画面の枠に出ている
  var vis = visibleModes();
  if(!vis.length){
    // 本番と同じ理由で空になる。ここだけ白い画面にすると、押した児童が戻り方に迷う
    $('poptGrid').innerHTML = emptyBox();
    show('popt');
    return;
  }
  $('poptGrid').innerHTML = vis.map(function(m, idx){
    return '<div class="card'+(isLocked(m)?' locked':'')+'" data-pmode="'+m+'">'+
      cardTop(m, idx) +
      (isLocked(m) ? '<div class="bot"><div class="lock">'+esc(LOCKED[m])+'</div></div>' : '')+
      '</div>';
  }).join('');
  show('popt');
}

/* 練習も本番と同じ解禁条件で扱う。ここだけ開いていると順序が意味を失う */
function pickPractice(m){
  if(isLocked(m)) return;
  pMode = m; toTimeSelect();
}
function toTimeSelect(){ $('ptimeLimitLabel').textContent = CFG.limitSec + 'びょう'; show('ptime'); }

/**
 * 型を絞る画面。むせいげん（記録しない）を選んだときだけ出る。
 * 「この子は◯◯が弱い」という診断は画面に出さない。児童が自分で選ぶだけにする
 * （名指しは、遅さを隠す行動を誘発する。README の weak_child の項を参照）。
 * 例外：学習BASE で先生が指示ごとに「★ おすすめを見せる」を選んだ型だけ、カードに「★ おすすめ」と出す（既定は出さない。
 * 理由・弱さの語は出さない）。見せるかどうかは、その子とその場を知る担任が決める。
 */
function openTypeSelect(){
  var list = (TYPES_BY_MODE[pMode] || []).slice(0, 8);
  var cards = ['<div class="card" data-ptype=""><div class="k">1</div>' +
               '<div><div class="t">ぜんぶ</div><div class="s">いろいろ まざる</div></div></div>'];
  list.forEach(function(t, i){
    // 先生が見せると選んだ指示の型にだけ「★ おすすめ」（理由は出さない。並びは変えない）
    cards.push('<div class="card" data-ptype="'+esc(t)+'"><div class="k">'+(i+2)+'</div>' +
               '<div><div class="t">'+esc(TYPES[t] || t)+'</div>' +
               (RECO.indexOf(t) >= 0 ? '<div class="s">★ おすすめ</div>' : '') + '</div></div>');
  });
  $('ptypeGrid').innerHTML = cards.join('');
  show('ptype');
}

/* ============================================================
 *  出題の描画（2欄対応）
 * ============================================================ */
/* まきじゃくを SVG で描く。目盛りは 1cm きざみ、10cm ごとに数字。
   描画は問題の切り替え時だけなので、入力の速さには影響しない。 */
/** 単元が宣言した設定を読む。無ければ既定値（＝従来の見た目）に落とす */
function uset_(k, dflt){
  var v = (CFG.settings || {})[k];
  return (v === undefined || v === null || v === '' || isNaN(v)) ? dflt : Number(v);
}

function rulerSVG(r){
  var W = 1180;
  var padL = 30, padR = 30;
  var innerW = W - padL - padR;
  var px = innerW / r.span;                 // 1cm あたりの px

  // 見た目は教師設定で変えられる。出題（r.span / r.at）は一切変えない。
  var tapeH = uset_('ruler_tape', 128);     // テープ本体（厚くして目盛りを読みやすく）
  var fs    = uset_('ruler_font', 44);      // 目盛りの数字
  var top   = 100 + uset_('ruler_offset', 0);
  // 上の緑矢印は top-76 まで、下の赤いm表示は top+tapeH+88 まで伸びる。
  // 位置を上げても切れないよう viewBox の上端を負にできるようにする。
  var minY = Math.min(0, top - 86);
  // 下の余白は 1m・2m の赤い表示のためのもの。窓の中にその表示が無ければ要らない。
  // 高さで詰まる画面（表示領域600px前後）では、余白のぶんだけ図が縮んで描かれるので、
  // 「めもり きほん」（0〜85cm＝1mの表示が出ない）は、これで横いっぱいに描ける。
  var hasM = Math.floor((r.from + r.span) / 100) * 100 >= Math.max(100, r.from);
  var H = (top + tapeH + (hasM ? 100 : 16)) - minY;
  var s = [];

  s.push('<rect x="'+padL+'" y="'+top+'" width="'+innerW+'" height="'+tapeH+'" rx="4" fill="#F3E4C4"/>');

  for(var c = 0; c <= r.span; c++){
    var v = r.from + c;
    var x = padL + c*px;
    var big = (v % 10 === 0), mid = (v % 5 === 0);
    // テープの太さを変えても目盛りがはみ出さないよう比率で持つ（既定128のときの56/37/22）
    var h = Math.round(tapeH * (big ? 0.4375 : (mid ? 0.289 : 0.172)));
    s.push('<line x1="'+x.toFixed(1)+'" y1="'+top+'" x2="'+x.toFixed(1)+'" y2="'+(top+h)+
           '" stroke="#5A4A2A" stroke-width="'+(big?4:2)+'"/>');
    if(big){
      var isM = (v % 100 === 0) && v > 0;
      var label = isM ? (v/100)+'m' : String(v % 100);
      // 端に来た数字は、中央ぞろえのままだと半分がテープの外へ出る
      // （左端は金具の下に隠れ、「0から測る」ことが読み取れない）。
      // はみ出す時だけ内側へ寄せる。実物の巻き尺も 0 は線の右に印刷されている。
      var w2 = fs * 0.6, anchor = 'middle', tx = x;
      if(x - w2 < padL){ anchor = 'start'; tx = x + 6; }
      else if(x + w2 > padL + innerW){ anchor = 'end'; tx = x - 6; }
      s.push('<text x="'+tx.toFixed(1)+'" y="'+(top+tapeH-Math.round(tapeH*0.14))+'" '+
             'text-anchor="'+anchor+'" '+
             'font-size="'+fs+'" font-weight="800" fill="'+(isM?'#C25A2A':'#5A4A2A')+'">'+label+'</text>');
    }
  }

  // 1m・2m の位置を、テープの下から赤い↑で示す
  for(var mv = 100; mv <= r.from + r.span; mv += 100){
    if(mv < r.from) continue;
    var mx = padL + (mv - r.from)*px;
    var by = top + tapeH;
    s.push('<path d="M '+mx.toFixed(1)+' '+(by+6)+' l -15 26 l 30 0 z" fill="#E5484D"/>');
    s.push('<line x1="'+mx.toFixed(1)+'" y1="'+(by+32)+'" x2="'+mx.toFixed(1)+'" y2="'+(by+50)+
           '" stroke="#E5484D" stroke-width="6" stroke-linecap="round"/>');
    s.push('<text x="'+mx.toFixed(1)+'" y="'+(by+88)+'" text-anchor="middle" '+
           'font-size="'+Math.round(fs*0.95)+'" font-weight="800" fill="#E5484D">'+(mv/100)+'m</text>');
  }

  // 矢印（読み取る位置）と「？」。矢印だけだと「ここが何か」を言葉にしないまま
  // 数字を打つ児童が出る。？を添えて、問われているのがこの位置の長さだと明示する。
  var ax = padL + (r.at - r.from)*px;
  s.push('<path d="M '+ax.toFixed(1)+' '+(top-6)+' l -16 -28 l 32 0 z" style="fill:var(--acc)"/>');
  s.push('<line x1="'+ax.toFixed(1)+'" y1="'+(top-32)+'" x2="'+ax.toFixed(1)+'" y2="'+(top-76)+
         '" style="stroke:var(--acc)" stroke-width="6" stroke-linecap="round"/>');
  // 既定は矢印の右。右端に寄って窓からはみ出す時だけ左へ回す
  var qx = ax + 22, qAnchor = 'start';
  if(qx + fs*0.7 > padL + innerW){ qx = ax - 22; qAnchor = 'end'; }
  // 「？」は矢印（--acc）と分けて、問われている位置だと一目で分かる色にする
  s.push('<text x="'+qx.toFixed(1)+'" y="'+(top-14)+'" text-anchor="'+qAnchor+'" '+
         'font-size="'+Math.round(fs*1.15)+'" font-weight="800" style="fill:var(--q)">?</text>');

  // 左端の金具（0 から始まるときだけ）
  if(r.from === 0){
    s.push('<rect x="'+(padL-28)+'" y="'+(top-8)+'" width="30" height="'+(tapeH+16)+
           '" rx="5" fill="#3A4260"/>');
  }
  return '<svg viewBox="0 '+minY+' '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg">'+s.join('')+'</svg>';
}

/**
 * まるい文字盤（はかり）を SVG で描く。単元が宣言した刻みだけを見る。
 *   dial = { max:一周ぶんの値, step:1目もりの値, label:数字を書く間隔, at:針の位置,
 *            unit:数字につける単位, big/bigUnit:大きい単位（任意） }
 * 「g」「kg」をここに書かないこと。まきじゃくが cm を決め打ちしているのと
 * 同じ誤りをもう一度作ることになる。単位名は宣言から受け取る。
 */
/* 拡大窓の一辺（SVG座標）。答えをはさむ2本の「数字つき目盛り」の根本が、どの針位置でも
   両方入る大きさにしてある（730g なら 700g と 800g の根本。数える起点と終点が窓の中で
   そろうので、右の文字盤を見に行かずに数えきれる）。
   窓の中心は針先ではなく、その2本の中点の方向に取る。針を中心にすると、針が一方の
   目盛りの真上に来たときにもう一方まで36度離れ、一辺265が要る（倍率1.3、目盛り間9px）。
   中点なら2本が左右対称に入るので177で足り、その分だけ大きく拡大できる。
   180 は必要量177に余白を足した値。全針位置（1kg側177通り・2kg側89通り）で、
   2本の根本・その数字・針先がすべて窓に収まることを確認してある。 */
var DIAL_ZOOM = 180;

/**
 * 全体表示と拡大窓は、まったく同じ図形を別の viewBox で見たもの。
 * 図形を1回だけ作って両方に渡すので、2つの間で目盛りがずれることが構造的に起きない。
 * 返り値 { full:全体（拡大枠つき）, zoom:拡大窓 }。
 */
function dialSVG(d){
  var W = 520, cx = 260, cy = 260, R = 222;
  var step  = Math.max(1, Number(d.step) || 1);
  var max   = Math.max(step, Number(d.max) || 1000);
  var label = Math.max(step, Number(d.label) || max);
  var at    = Number(d.at) || 0;
  var s = [], labs = [];

  s.push('<circle cx="'+cx+'" cy="'+cy+'" r="'+(R+16)+'" fill="#EDEFF5" stroke="#3A4260" stroke-width="8"/>');
  s.push('<circle cx="'+cx+'" cy="'+cy+'" r="'+(R-2)+'" fill="#FBF7E8"/>');

  function ang(v){ return (v / max) * Math.PI * 2 - Math.PI / 2; }   // 0 は真上、時計回り
  function pt(v, rad){
    var th = ang(v);
    return [cx + rad * Math.cos(th), cy + rad * Math.sin(th)];
  }
  function fmt(v){
    if(v === 0) return '0';
    if(d.big && v % d.big === 0) return (v / d.big) + (d.bigUnit || '');
    return v + (d.unit || '');
  }

  // 目盛りは4階層。1目もり／5目もり／10目もり／20目もり（＝数字つき）。
  // 5目もりごとの区切りがあると、1つずつ数えなくても「5、10、13」と跳べる。
  // 色は足さない：文字盤に3色目が入ると針の独立性が落ちる。長さと太さだけで分ける。
  for(var v = 0; v < max; v += step){
    var isBig  = (v % label === 0);
    var isHalf = (v % (label / 2) === 0);
    var isFif  = (v % (step * 5) === 0);
    var len, w;
    if(isBig)       { len = 26; w = 4; }
    else if(isHalf) { len = 17; w = 2.5; }
    else if(isFif)  { len = 13; w = 2; }
    else            { len = 10; w = 1.6; }
    var a = pt(v, R), b = pt(v, R - len);
    s.push('<line x1="'+a[0].toFixed(1)+'" y1="'+a[1].toFixed(1)+'" x2="'+b[0].toFixed(1)+
           '" y2="'+b[1].toFixed(1)+'" stroke="#5A4A2A" stroke-width="'+w+'"/>');
    if(isBig){
      var tp = pt(v, R - 54);
      labs.push({ t: fmt(v), x: tp[0], y: tp[1] });
    }
  }

  /* 数字だけは全体表示と拡大窓で別に描く。
     目盛りと針は同じ図形をそのまま拡大するので位置は絶対にずれないが、数字は
     2倍で描くと窓を占領し、窓の縁にかかると「100g」が「00g」に切れて別の数に読める。
     box を渡すと、窓に入っている大目盛りの数字だけを、字が縁からはみ出さない位置に描く。
     どの針位置でも窓には大目盛りが必ず1つ以上入るので、数える起点は窓の中で完結する。 */
  function labels(fs, box){
    var out = [];
    for(var i = 0; i < labs.length; i++){
      var L = labs[i], x = L.x, y = L.y + fs * 0.37, anc = 'middle';
      if(box){
        if(L.x < box.x || L.x > box.x + box.s || L.y < box.y || L.y > box.y + box.s) continue;
        var w2 = L.t.length * fs * 0.34;
        if(x - w2 < box.x + 4){ x = box.x + 4; anc = 'start'; }
        else if(x + w2 > box.x + box.s - 4){ x = box.x + box.s - 4; anc = 'end'; }
        if(y - fs < box.y) y = box.y + fs;
        else if(y > box.y + box.s - 4) y = box.y + box.s - 4;
      }
      out.push('<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" text-anchor="'+anc+
               '" font-size="'+fs+'" font-weight="800" fill="#5A4A2A">'+L.t+'</text>');
    }
    return out.join('');
  }

  // 針は目盛りの根元(R-4)まで届かせる。以前は R-76 で止まっていて、児童は針の延長線を
  // 頭の中で引いてから目盛りを選んでいた。先端を点まで細めてあるので、目盛りに重なっても
  // 隠さない（実物の指針と同じ形）。根元を太くしてあるぶん、針自体は前より見つけやすい。
  var th = ang(at), dx = Math.cos(th), dy = Math.sin(th), nx = -dy, ny = dx;
  function P(along, side){
    return (cx + dx*along + nx*side).toFixed(1) + ',' + (cy + dy*along + ny*side).toFixed(1);
  }
  s.push('<polygon points="'+
         [P(R-4,0), P(40,5.5), P(14,7), P(-38,4), P(-38,-4), P(14,-7), P(40,-5.5)].join(' ')+
         '" fill="#E5484D"/>');
  s.push('<circle cx="'+cx+'" cy="'+cy+'" r="15" fill="#3A4260"/>');

  /* 拡大する範囲。答えをはさむ数字つき目盛り v0・v1 の中点の方向に、半径 R-28 を
     中心として取る。半径方向では 104〜284 を写すので、数字（168）・目盛り（196〜222）・
     ふち（238）がすべて入り、目盛りの輪が窓のまん中あたりに来る。
     v1 が一周ぶん（max）に当たるときは真上の目盛りと同じ点になり、そこの数字は
     文字盤と同じく「0」のまま。数えるのは必ず下側の v0 からなので、これで足りる。 */
  var v0 = Math.floor(at / label) * label, v1 = v0 + label;
  var zc = pt((v0 + v1) / 2, R - 28), zh = DIAL_ZOOM / 2;
  var box = { x: zc[0] - zh, y: zc[1] - zh, s: DIAL_ZOOM };
  var shapes = s.join('');
  var ns = ' xmlns="http://www.w3.org/2000/svg"';

  return {
    full: '<svg viewBox="0 10 '+W+' 500"'+ns+'>'+ shapes + labels(30, null) +'</svg>',
    zoom: '<svg viewBox="'+box.x.toFixed(1)+' '+box.y.toFixed(1)+' '+DIAL_ZOOM+' '+DIAL_ZOOM+'"'+ns+'>'+
          shapes + labels(13, box) +'</svg>'
  };
}

/* 打った数字を、その欄の字形で描く。宣言が無い欄はそのまま返す */
function glyph_(unit, sv){
  var g = GLYPH[unit];
  if(!g || !sv) return sv || '';
  var out = '';
  for(var i=0;i<sv.length;i++){ var d = g[+sv[i]]; out += (d === undefined ? sv[i] : d); }
  return out;
}

/* rows の欄の印。'_' は f の順に消費し、'_0' '_1' … は f の何番目かを名指す。
   名指すのは、打つ順（f の順）と画面の並びを分けたいとき。筆算は一の位から打つが、画面では右端に来る */
function isSlotTok_(tok){ return /^_\d$/.test(tok); }
function slotIdx_(tok){ return +tok.slice(1); }

/* 分数。'3/5' は分数の字、'_1/_0' は分子に f[1]、分母に f[0] の欄を置く（打つ順と上下を分ける）。
   共通画面は分数の意味を知らない。字を上下に組むだけ */
var FRAC_RE = /^(\d+)\/(\d+)$/, FRAC_SLOT_RE = /^_(\d)\/_(\d)$/, FRAC_ANY_RE = /^(\d+|_\d)\/(\d+|_\d)$/;
function fracHtml_(top, bottom){ return '<span class="frac"><span>'+top+'</span><span>'+bottom+'</span></span>'; }
/* 問いのトークン1つ（欄でないもの）。分数・単位・演算子・字 */
function tokHtml_(tok){
  var m = FRAC_RE.exec(tok);
  if(m) return fracHtml_(m[1], m[2]);
  if(UNITS.hasOwnProperty(tok)) return unitSpan(tok);
  if(OPS.hasOwnProperty(tok)) return '<span class="op">'+OPS[tok]+'</span>';
  return '<span>'+esc(tok)+'</span>';
}
/* 分数の欄を持つ問題なら [分子の欄番号, 分母の欄番号]。無ければ null */
function fracSlots_(q){
  if(!q.rows) return null;
  for(var r=0;r<q.rows.length;r++) for(var c=0;c<q.rows[r].length;c++){
    var m = /^_(\d)\/_(\d)$/.exec(q.rows[r][c]);   // FRAC_SLOT_RE と同じ（テストが関数だけを取り出すので中に書く）
    if(m) return [+m[1], +m[2]];
  }
  return null;
}
function fracAns_(q, fs){ return q.ans[q.f[fs[0]]] + '/' + q.ans[q.f[fs[1]]]; }

/* 筆算（col）の欄を画面の並び（左から）で返す */
function colOrder_(q){
  var out = [];
  q.rows.forEach(function(row){ row.forEach(function(tok){ if(isSlotTok_(tok)) out.push(slotIdx_(tok)); }); });
  return out;
}
/* 筆算の答えを、画面の並びの1つの数として読む（上の位の0は書かない）。値は f のキーで引く */
function colNum_(q, vals){
  var s = colOrder_(q).map(function(i){ return String(vals[q.f[i]] || 0); }).join('').replace(/^0+(?=\d)/, '');
  return s;
}

/* 答えの欄ひとつ。既定の並べ方でも rows でも、欄はここだけで作る */
function slotSpan_(q, i){
  var unit = q.f[i];
  // 宣言は単元から来るが、そのまま style に入れるので形だけ確かめる
  var c = /^#[0-9A-Fa-f]{3,8}$/.test(SLOTCOLOR[unit] || '') ? SLOTCOLOR[unit] : '';
  return '<span class="slot'+(c ? ' accent' : '')+(i===fi ? ' cur' : '')+
         '" id="slot'+i+'" data-fi="'+i+'"'+(c ? ' style="--slotc:'+c+'"' : '')+'>'+
         (glyph_(unit, typed[unit]) || '&nbsp;')+'</span>';
}

/**
 * 打ち終えた答えの中身。欄の値を、画面に出ていたのと同じ字で並べる。
 *
 * 単位ラベル（「3あまり5」の「あまり」）を足すのは、既定の並べ方のときだけ。
 * rows を持つ問題では欄キーは画面に出ない名前で（'かける' 'つみ' 'しょう'）、
 * 足すと「9かける63」と読めない字が流れる。draw() の分岐と同じ規準。
 */
function ghostHtml_(q){
  if(q.col) return '<span>'+colNum_(q, q.ans)+'</span>';
  var fs = fracSlots_(q);
  if(fs) return fracHtml_(q.ans[q.f[fs[0]]], q.ans[q.f[fs[1]]]);
  return q.f.map(function(u){
    var v = glyph_(u, String(q.ans[u]));
    return '<span>'+v+'</span>' + (q.rows ? '' : unitSpan(u));
  }).join('');
}

/**
 * 答えの残像を1枚置く。次の問題の描画より前に呼ぶこと（欄がまだ画面にある）。
 *
 * **式の上に置く。** 欄のあった場所から立ち上げると、次の問題の1段目を
 * 通り抜けることになる（②なら「64まで」の行）。主指標は提示から初打鍵までで、
 * そこは次の問題を読んでいる最中なので、読む場所に大きな字を重ねてはいけない。
 * 式の箱の上の余白へ出せば、重ならずに、目を動かさずに見える。
 *
 * 横は欄の真ん中に合わせる（答えが左に来る単元でも、答えの真上に出る）。
 * 縦は bottom で留める。上へ伸びるので、残像自身の高さを測らなくてよい。
 * まきじゃく・はかりは図が画面いっぱいなので、上の余白が足りなければ
 * 画面の上端で止める（stage からはみ出させない）。
 *
 * 消すのは setTimeout。animationend は、動きを減らす設定で発火しない。
 */
function ghostAnswer_(q){
  var stage = eqEl.parentNode;
  var a = $('slot0'), b = $('slot'+(q.f.length-1));
  if(!stage || !a || !b) return;
  var sr = stage.getBoundingClientRect();
  var er = eqEl.getBoundingClientRect();
  var ar = a.getBoundingClientRect(), br = b.getBoundingClientRect();
  if(!sr.width || !er.height) return;

  if(ghostEl){ ghostEl.remove(); ghostEl = null; }
  clearTimeout(ghostTimer);

  var g = document.createElement('div');
  // 単位ラベルで切れない問題だけ、欄のあいだを空ける（ghostHtml_ と同じ規準）
  g.className = 'ghost' + (q.rows ? ' sp' : '');
  var fs = parseFloat(getComputedStyle(eqEl).fontSize) || 40;
  g.style.fontSize = fs + 'px';                        // 式と同じ大きさで抜ける
  g.style.left = (((ar.left + br.right) / 2) - sr.left) + 'px';
  // 式の上端より .12em 上に、残像の下端を置く。上端は stage の中に留める
  g.style.bottom = Math.min(sr.bottom - er.top + fs * 0.12,
                            sr.height - fs * 1.35) + 'px';
  g.innerHTML = ghostHtml_(q);
  stage.appendChild(g);
  ghostEl = g;
  ghostTimer = setTimeout(function(){
    if(ghostEl === g) ghostEl = null;
    g.remove();
  }, 460);
}

/**
 * 正答すると次の問題がすぐ描かれるため、pkb の上に○を別の層で表示する（待ち時間は加えない）。
 */
function pickOk_(q){
  var stage = eqEl.parentNode;
  var grp = eqEl.querySelector('.figbox [data-pick="' + q.ans[q.f[0]] + '"]');
  var pkb = grp && grp.querySelector('.pkb'), pkv = grp && grp.querySelector('.pkv');
  if(!stage || !pkb) return;
  var r = pkb.getBoundingClientRect(), sr = stage.getBoundingClientRect();
  if(!r.width || !r.height || !sr.width || !sr.height) return;

  if(ghostEl){ ghostEl.remove(); ghostEl = null; }
  clearTimeout(ghostTimer);

  var v = pkv ? pkv.getBoundingClientRect() : null;
  var base = Math.min(r.width, r.height) * 1.15;
  var d = pkv ? Math.min(Math.max(base, v.width * 1.25), r.height * 1.6) : base;
  var c = v || r;
  var g = document.createElement('div');
  g.className = 'pick-ok';
  g.style.width = d + 'px';
  g.style.height = d + 'px';
  g.style.left = (c.left + c.width / 2 - sr.left) + 'px';
  g.style.top = (c.top + c.height / 2 - sr.top) + 'px';
  g.style.borderWidth = Math.max(6, Math.round(d * 0.08)) + 'px';
  stage.appendChild(g);
  ghostEl = g;
  ghostTimer = setTimeout(function(){
    if(ghostEl === g) ghostEl = null;
    g.remove();
  }, 600);
}

/**
 * 覆う段かどうか。
 * q.veil は「この番号以降の欄は、そこに着くまで見せない」という宣言で、
 * 段の中に入っている欄の番号で判定する。欄の無い段は覆わない。
 */
function rowVeiled_(q, ri){
  if(!q.rows || q.veil == null || fi >= q.veil) return false;
  var si = 0, hit = false;
  for(var r=0;r<q.rows.length;r++){
    for(var c=0;c<q.rows[r].length;c++){
      if(q.rows[r][c] !== SLOT) continue;
      if(r === ri && si >= q.veil) hit = true;
      si++;
    }
  }
  return hit;
}

/* 覆いの向こうの欄へは行かせない。タップでも矢印でも同じ */
function capField_(q, i){
  return (q.veil != null && fi < q.veil && i >= q.veil) ? q.veil - 1 : i;
}

function unitSpan(u){
  var c = UNITS[u];
  return '<span class="u"'+(c ? ' style="color:'+c+'"' : '')+'>'+esc(u)+'</span>';
}

/* 宣言された素数キーで積を分解する対話。出題生成は UNIT.gen のみ。 */
var INTERACTION = null;
var PRIME = { left:0, parts:[], previous:'', done:false, timer:0, animation:null };
function primeMode_(){ return !!(INTERACTION && INTERACTION.kind === 'prime-division'); }
function primeReset_(){
  clearTimeout(PRIME.timer); PRIME.timer=0; PRIME.done=false; PRIME.previous=''; PRIME.parts=[];
  if(PRIME.animation) PRIME.animation.cancel();
}
/* 素数キーの並び。モードが keys を持つ時（素数の上限があるモード）はそちらを使う */
function primeKeyList_(){
  var m=practice?pMode:mode;
  return (MODES[m] && MODES[m].keys) || INTERACTION.keys || [];
}
function primeKeys_(){
  var row=$('primeKeys');
  row.replaceChildren(); row.dataset.keys='';
  if(!primeMode_()) return;
  var list=primeKeyList_(); row.dataset.keys=list.join(',');
  list.forEach(function(p){
    var b=document.createElement('button'); b.type='button'; b.textContent=p;
    b.dataset.prime=p; b.setAttribute('aria-label',p+'でわる');
    b.addEventListener('click',function(){primeChoose_(p);}); row.appendChild(b);
  });
}
function primeDraw_(){
  var q=queue[qi];
  if(!q){ practice ? finishPractice() : finish(); return; }
  PRIME.left=Number(q.q[0]); PRIME.parts=[]; PRIME.done=false;
  if($('primeKeys').dataset.keys!==primeKeyList_().join(',')) primeKeys_();   // モードでキーの並びが変わる時だけ作り直す
  $('primeKeys').scrollTop=0;
  primePaint_(); shownAt=performance.now(); firstKeyAt=0; curAns=[];
}
function primePaint_(){
  var q=queue[qi], m=practice?pMode:mode, diagram=!!(MODES[m] && MODES[m].diagram);
  eqEl.className='eq prime-equation';
  eqEl.innerHTML='<div class="prime-main'+(diagram?'':' no-diagram')+'">'+
    (diagram?'<svg class="prime-diagram" viewBox="-150 -150 300 300" role="img" aria-label="'+(PRIME.done?'クリア':PRIME.left+'個の円')+'"></svg>':'')+
    '<div class="prime-number"><div class="prime-origin">もとの数 '+esc(q.q[0])+'</div><div class="prime-value'+(PRIME.done?' solved':'')+'">'+(PRIME.done?'クリア！':PRIME.left)+'</div></div></div>'+
    '<div class="prime-current'+(PRIME.done?' solved':'')+'">'+esc(q.q[0])+' ＝ '+(PRIME.done?PRIME.parts:PRIME.parts.concat('？')).join(' × ')+'</div>'+
    '<div class="prime-previous" aria-label="前の問題の正解">'+esc(PRIME.previous)+'</div>';
  if(diagram && !PRIME.done){
    var svg=eqEl.querySelector('svg');
    GrowingFigures.factorPoints(PRIME.left,135).forEach(function(d){
      var c=document.createElementNS('http://www.w3.org/2000/svg','circle');
      c.setAttribute('cx',d.x);c.setAttribute('cy',d.y);c.setAttribute('r',Math.min(12,d.r));svg.appendChild(c);
    });
  }
}
function primeAnswer_(parts){
  var a=parts.slice(), size=queue[qi].f.length;
  while(a.length<size)a.push(0);
  return a;
}
function primeNext_(){
  clearTimeout(PRIME.timer); PRIME.timer=0;
  if(scr!=='play' || !PRIME.done) return;
  var q=queue[qi]; PRIME.previous=q.q[0]+' ＝ '+PRIME.parts.join(' × ');
  PRIME.done=false; nextQuestion();
  var el=eqEl.querySelector('.prime-previous');
  if(el && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    PRIME.animation=el.animate([{transform:'translateY(-32px)',opacity:1},{transform:'translateY(0)',opacity:0.76}],{duration:220,easing:'ease-out'});
  }
}
function primeChoose_(p){
  if(scr!=='play' || !ready || locked || $('countdown').classList.contains('on')) return;
  if((!practice || pTimed) && performance.now()-startT>=CFG.limitSec*1000){practice?finishPractice():finish();return;}
  if(PRIME.done){primeNext_();return;}
  if(primeKeyList_().indexOf(p)<0)return;
  if(!firstKeyAt)firstKeyAt=performance.now();
  if(PRIME.left%p!==0){
    attempts++; miss++; curAns.push(primeAnswer_(PRIME.parts.concat(p))); showMiss();
    // 誤答後も現在の因数と残りを保つ。正解の公開や自動送りはしない。
    return;
  }
  PRIME.parts.push(p); PRIME.left/=p;
  if(PRIME.left===1){
    PRIME.done=true; correct++; attempts++; countEl.textContent=correct; bumpCount();
    curAns.push(primeAnswer_(PRIME.parts));
    if(!practice || pRecorded)pushItem();else curAns=[];
    miss=0; PRIME.timer=setTimeout(primeNext_,380);
  }
  primePaint_();
}
function primeUnfinished_(){
  clearTimeout(PRIME.timer); PRIME.timer=0;
  if(primeMode_() && !PRIME.done && PRIME.parts.length)curAns.push(primeAnswer_(PRIME.parts));
}
$('menuFigN').addEventListener('input', function(){ this.value = this.value.replace(/[^0-9０-９]/g, '').replace(/[０-９]/g, function(c){ return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); }); menuFigDraw_(); });
$('menuFigN').addEventListener('keydown', function(e){ e.stopPropagation(); });
$('figTog').addEventListener('click', function(e){
  e.stopPropagation();
  var b = e.target.closest('button'); if(b) figSet_(b.getAttribute('data-off') === '1', b);
});   // 数字キーでモードを選ぶ操作に取られない
window.addEventListener('resize', function(){ if(scr === 'start'){ menuFigDraw_(); rvBgDraw_(); } });

/* rows の1トークン。next() は '_' が消費する次の欄番号を返す */
function rowTokHtml_(q, tok, next){
  if(tok === SLOT) return slotSpan_(q, next());
  if(isSlotTok_(tok)) return slotSpan_(q, slotIdx_(tok));
  var m = FRAC_ANY_RE.exec(tok);
  if(m && tok.indexOf('_') >= 0){
    var part = function(x){ return x.charAt(0) === '_' ? slotSpan_(q, +x.slice(1)) : '<span>'+x+'</span>'; };
    return fracHtml_(part(m[1]), part(m[2]));
  }
  return tokHtml_(tok);
}

function draw(){
  if(primeMode_()){ primeDraw_(); return; }
  var q = queue[qi];
  applyQuestionMeta_(q);

  var rhs = '';
  q.f.forEach(function(unit, i){ rhs += slotSpan_(q, i) + unitSpan(unit); });

  $('play').classList.toggle('ruler-mode', !!(q.ruler || q.dial));
  $('play').classList.toggle('dial-mode', !!q.dial);
  $('play').classList.toggle('fig-mode', !!q.fig);
  $('play').classList.toggle('pick-mode', isPick_(q));
  setHelp();

  if(q.fig){
    /*
     * 単元が描いた図（SVG文字列）をそのまま置く。上に問い＋欄、下に図。
     * 共通画面は図の中身（円・箱・選択肢）を知らない。まきじゃく・文字盤と違って
     * 描画を単元側に持たせるのは、図の種類が単元ごとに違い、ここに足していくと
     * 共通画面が単元を知ることになるため。問いには「＝」を付けない（式ではない）。
     */
    var ask = q.q.map(function(tok){
      return UNITS.hasOwnProperty(tok) ? unitSpan(tok) : FRAC_RE.test(tok) ? tokHtml_(tok) : '<span>'+esc(tok)+'</span>';
    }).join('');
    // 欄の並べ方（分数の欄など）を問題が持つなら、1段目をそれで組む
    if(q.rows) { var fsi = 0; ask = q.rows[0].map(function(tok){ return rowTokHtml_(q, tok, function(){ return fsi++; }); }).join(''); rhs = ''; }
    eqEl.className = 'eq';
    eqEl.innerHTML =
      '<span class="line ans">'+ask+rhs+'</span>'+
      '<div class="figbox">'+q.fig+'</div>';
  }else if(q.dial){
    // はかりは、拡大窓（左）と文字盤（右）を並べ、式と正答数は上の帯へ。
    // 大きさは段の高さで決まる。dial_size は上限としてのみ効く。
    var fig = dialSVG(q.dial);
    var cap = Math.max(20, Math.min(70, uset_('dial_size', 64)));
    eqEl.className = 'eq';
    eqEl.innerHTML =
      '<span class="line ans">'+rhs+'</span>'+
      '<div class="dialrow" style="max-height:'+cap+'vh">'+
        '<div class="dialzoom">'+ fig.zoom +'</div>'+
        '<div class="dialfull">'+ fig.full +'</div>'+
      '</div>';
  }else if(q.ruler){
    // まきじゃくは図の下に答えの欄を置く。横幅(%)で大きさを決める
    eqEl.className = 'eq';
    eqEl.innerHTML =
      '<div class="rulerwrap">'+
        '<div class="ruler" style="width:'+
          Math.max(30, Math.min(100, uset_('ruler_width', 100)))+'%">'+ rulerSVG(q.ruler) +'</div>'+
        '<span class="line ans">'+rhs+'</span>'+
      '</div>';
  }else if(q.rows){
    /*
     * 問題が自分の並べ方を持つ場合。'_' の位置に答えの欄が入る。
     *
     * 既定の経路は「式 ＝ 欄」に固定されていて、欄は必ず右端にまとまる。
     * 「□＝4×8」のように答えが左に来る形も、
     * 「八 □ □ ／ 73−72＝□」のように段をまたいで欄が散る形も、そこでは作れない。
     * rows はその制約を外すためだけのもので、中身の意味は単元が持つ。
     */
    var si = 0;
    // 筆算（col）は位をそろえて縦に並べる。答えの段の1つ上の段の下に線を引く
    var ncol = 0, ruleRow = -1;
    if(q.col){
      q.rows.forEach(function(row, ri){
        ncol = Math.max(ncol, row.length);
        if(ruleRow < 0 && row.some(isSlotTok_)) ruleRow = ri - 1;
      });
    }
    eqEl.className = 'eq' + (q.col ? ' col' : '');
    eqEl.innerHTML = q.rows.map(function(row, ri){
      var inner = row.map(function(tok){
        if(q.col && tok === '') return '<span></span>';
        return rowTokHtml_(q, tok, function(){ return si++; });
      }).join('');
      return '<span class="line'+(rowVeiled_(q, ri) ? ' veiled' : '')+(ri === ruleRow ? ' rule' : '')+
             '" data-row="'+ri+'"'+(q.col ? ' style="--nc:'+ncol+'"' : '')+'>'+inner+'</span>';
    }).join('');
  }else{
    var lhs = '';
    q.q.forEach(function(tok){ lhs += tokHtml_(tok); });
    // 式が長いときは「＝」以下を2段目に落とす。
    var oneHtml = '<span class="line">'+lhs+'<span class="op">=</span>'+rhs+'</span>';
    var twoHtml = '<span class="line">'+lhs+'</span>'+
                  '<span class="line ans"><span class="op">=</span>'+rhs+'</span>';
    var two = (q.q.length > 4);
    eqEl.className = 'eq' + (two ? '' : ' oneline');
    eqEl.innerHTML = two ? twoHtml : oneHtml;

    // トークン数では幅を測れない。日本語の語（「一万の位の数字」）や、
    // 単位ラベル付きの2欄（「□あまり□」）があると、同じトークン数でも幅が倍ちがう。
    // .stage は鍵盤のぶん画面より狭いので、はみ出すと式の頭と答えの欄が画面の外へ出る。
    // 実際に描いてから幅を見て、収まらなければ2段に落とす。単元の内容には依存しない。
    var box = eqEl.parentNode;
    if(!two && box.clientWidth > 0 && eqEl.getBoundingClientRect().width > box.clientWidth){
      eqEl.className = 'eq';
      eqEl.innerHTML = twoHtml;
    }
  }

  shownAt = performance.now();
  firstKeyAt = 0;            // 初打鍵はまだ。最初の数字キーで一度だけ立てる
  curAns = [];
}

function paintSlots(){
  var q = queue[qi];
  q.f.forEach(function(unit, i){
    var el = $('slot'+i);
    if(!el) return;
    el.innerHTML = glyph_(unit, typed[unit]) || '&nbsp;';
    el.classList.toggle('cur', i===fi);
  });
  if(q.rows && q.veil != null){
    var rows = eqEl.querySelectorAll('.line[data-row]');
    for(var i=0;i<rows.length;i++){
      rows[i].classList.toggle('veiled', rowVeiled_(q, +rows[i].dataset.row));
    }
  }
}
function clearTyped(){
  typed = {}; fi = 0; COLSTR = '';
  var q = queue[qi];
  if(q) q.f.forEach(function(u){ typed[u] = ''; });
}
function bumpCount(){
  countEl.classList.remove('bump'); void countEl.offsetWidth;
  countEl.classList.add('bump');
}
function showMiss(){
  var ml = $('missline');
  ml.classList.remove('on'); void ml.offsetWidth; ml.classList.add('on');
  setTimeout(function(){ ml.classList.remove('on'); }, 260);
}

/* ============================================================
 *  判定
 * ============================================================ */
/**
 * 自動確定（Enterなし）に使う桁数の「宣言」を引く。
 * DIGITCAP = { 問題型 or モードid: { 欄キー: 桁数 } }。問題型を先に見る。
 *
 * 現在の問題の答え（q.ans）は一切参照しない — 参照すると、桁数の大小が
 * 「もうすぐ確定する／しない」という形でヒントに変わるため（docs/ARCHITECTURE.md 参照）。
 *
 * 問題型キーを許すのは、1つのモードに桁幅の違う型が同居するときにモードキーでは
 * 書けないため（例：「1200g=□kg□g」の g は下位で3桁、「1kg500g=□g」の g は合計で4桁。
 * どちらも欄キーは g）。型は問題文として画面に出ているので、型ごとに確定タイミングが
 * 違っても新たな情報漏れにはならない。漏れるとまずいのは答えの大きさであって型ではない。
 *
 * 宣言が無ければ null を返し、呼び出し側が単元非依存の既定値にフォールバックする。
 */
function digitCap_(m, t, unit){
  var q = queue[qi];
  if(q && q.meta){
    var sm = q.meta.srcMode;
    var ot = q.meta.origT;
    var rByType = ot && DIGITCAP[ot];
    if(rByType && rByType[unit]) return rByType[unit];
    var rByMode = DIGITCAP[sm];
    return (rByMode && rByMode[unit]) || null;
  }
  var byType = t && DIGITCAP[t];
  if(byType && byType[unit]) return byType[unit];
  var byMode = DIGITCAP[m];
  return (byMode && byMode[unit]) || null;
}

/* 空欄は 0 とみなす。400m を「0km400m」でも「km欄は空のまま400」でも正解にする */
function valOf(u){ return typed[u] === '' ? 0 : parseInt(typed[u], 10); }
function currentAns(){
  var q = queue[qi];
  return q.f.map(function(u){ return typed[u] === '' ? 0 : parseInt(typed[u],10); });
}
function isRight(){
  var q = queue[qi];
  var anyTyped = false;
  for(var i=0;i<q.f.length;i++) if(typed[q.f[i]] !== '') anyTyped = true;
  if(!anyTyped) return false;                       // 全部空は判定しない

  if(q.ruler || q.dial){
    // めもりは合計で見る。1m32cm も 132cm も、1kg500g も 1500g も正解にする。
    // 換算率は単元が SCALE で宣言したものを使う（ここに単位名を書かない）
    var got=0, want=0;
    q.f.forEach(function(u){
      var k = SCALE[u] || 1;
      got  += valOf(u) * k;
      want += q.ans[u] * k;
    });
    return got === want;
  }
  for(var i=0;i<q.f.length;i++){
    if(valOf(q.f[i]) !== q.ans[q.f[i]]) return false;
  }
  return true;
}
function pushItem(){
  items.push({
    i:  qi,
    a:  curAns.slice(),
    ms: Math.round(performance.now()-shownAt),          // 提示→送信（打鍵・欄移動を含む）
    tk: firstKeyAt ? Math.round(firstKeyAt-shownAt) : 0  // 提示→初打鍵（0＝取れなかった）
  });
  curAns = [];
}
function nextQuestion(){
  if(practice && !pRecorded){ pServe(); return; }   // 記録しない練習は1問ずつサーバーから
  qi++;                                             // 記録する練習は本番と同じ問題列を進む
  clearTyped(); draw();
}

function submit(){
  if(locked) return;
  var q = queue[qi];
  var anyTyped = false;
  for(var i=0;i<q.f.length;i++) if(typed[q.f[i]] !== '') anyTyped = true;
  if(!anyTyped) return;              // 何も打っていなければ何もしない

  attempts++;
  curAns.push(currentAns());

  if(isRight()){
    correct++; countEl.textContent = correct; bumpCount();
    // 次の問題を描く前に写す。draw() が式や図を書き換えるので、演出は別の層に置く。
    // 次の問題の描画は1msも遅れない
    // （遅らせると60秒あたりの問題数が減り、過去のベストと比べられなくなる）
    if(isPick_(q)) pickOk_(q); else ghostAnswer_(q);
    rvRecordBreakdown_(q, true);
    if(!practice || pRecorded) pushItem();
    miss = 0;
    nextQuestion();
  }else{
    miss++; showMiss();
    locked = true;
    // 1回目のまちがいは「×」だけ出して、もう一度打たせる（自分で直す機会を残す）。
    // 2回目から正しい答えを赤で見せる。1回で次へ進む設定（missLimit=1）なら、進む前に見せる
    var reveal = miss >= 2 || miss >= CFG.missLimit;
    if(reveal){
      if(isPick_(q)){
        var box = eqEl.querySelector('.figbox');
        var answer = box && box.querySelector('[data-pick="' + q.ans[q.f[0]] + '"]');
        if(answer) answer.classList.add('pick-ans');
        if(box) box.classList.add('revealing');
        $('footnote').textContent = 'こたえは これ';
      }else{
        q.f.forEach(function(u){ typed[u] = String(q.ans[u]); });
        // 筆算は上の位の0を書かない（85 を 085 と見せない）
        if(q.col){ var ord = colOrder_(q);
          for(var k=0; k<ord.length-1 && q.ans[q.f[ord[k]]] === 0; k++) typed[q.f[ord[k]]] = ''; }
        fi = q.f.length - 1;
        paintSlots();
        eqEl.classList.add('reveal');
        $('footnote').textContent = 'こたえは ' + (q.col ? colNum_(q, q.ans) : fracSlots_(q) ? fracAns_(q, fracSlots_(q)) :
          q.f.map(function(u){ return glyph_(u, String(q.ans[u])) + u; }).join(' '));
      }
    }
    setTimeout(function(){
      locked = false;
      setHelp();
      if(miss >= CFG.missLimit){
        rvRecordBreakdown_(q, false);
        if(!practice || pRecorded) pushItem();
        miss = 0; nextQuestion();
      }else{
        clearTyped(); draw();
        $('footnote').textContent = 'もう いちど';
      }
    }, reveal ? 1500 : 500);
  }
}

/* ============================================================
 *  入力（input要素を使わず keydown を直接拾う）
 * ============================================================ */
function moveField(d){
  var q = queue[qi];
  if(!q) return;
  var n = q.f.length;
  fi = Math.max(0, Math.min(n-1, capField_(q, fi + d)));
  paintSlots();
}
function setField(i){
  var q = queue[qi];
  if(!q || locked) return;
  i = capField_(q, i);
  if(i >= 0 && i < q.f.length){ fi = i; paintSlots(); }
}

function handleInput(k){
  if(typeof primeMode_ === 'function' && primeMode_()) return; // 自由入力を受け付けない
  if(locked || !ready) return;
  var q = queue[qi];
  if(!q) return;
  var unit = q.f[fi];
  var curMode = practice ? pMode : mode;        // beginPractice は mode を更新しないため

  if(q.col && typeof colLeft_ === 'function' && colLeft_() && q.f.length > 1){
    if(k>='0' && k<='9'){
      if(!firstKeyAt) firstKeyAt = performance.now();
      if(COLSTR.length < q.f.length){ COLSTR += k; colPlace_(q); paintSlots(); }
      if(isRight()){ submit(); return; }
      if(COLSTR.length >= q.f.length) submit();      // 欄が全部埋まったら確定（右から打つ時と同じ）
    }else if(k === 'Backspace'){
      COLSTR = COLSTR.slice(0, -1); colPlace_(q); paintSlots();
    }else if(k === 'Enter'){
      submit();
    }
    return;
  }
  if(k>='0' && k<='9'){
    // 提示から最初の数字キーまで＝想起（＋手続きの組み立て）にかかった時間。
    // 送信までの時間には打鍵と欄移動が乗るので、型ごとに答えの桁数が違うと
    // 型間の比較ができない。分離しておくのはそのため。
    if(!firstKeyAt) firstKeyAt = performance.now();
    if(typed[unit].length < 4){ typed[unit] += k; paintSlots(); }
    // 全欄が正解と一致したら即座に通す（空欄は0扱い）
    if(isRight()){ submit(); return; }

    var declared = digitCap_(curMode, q.t, unit);   // Unit が桁数を宣言していれば最優先
    if(fi < q.f.length - 1){
      // 前の欄 → 次の欄 への移動。正解と一致したら移る。
      // 一致しなくても、その欄の上限桁まで打てば移る。
      var lead = declared || ((q.ruler || q.dial) ? 1 : 2); // めもりの上位欄は1桁、他は最大2桁
      var right = parseInt(typed[unit],10) === q.ans[unit];
      // 覆いより手前の欄は、正解でないと次へ進めない。
      // 埋めただけで越えられると、誤った値のまま次の段が開き、
      // その段の式（前の段の答えを使って書いてある）と画面の中で食い違う。
      // 打ち切っても越えられないので、そこで1回のまちがいとして数える。
      if(q.veil != null && fi < q.veil && !right){
        if(typed[unit].length >= lead) submit();
        return;
      }
      if(right || typed[unit].length >= lead){
        fi++; paintSlots();
      }
    }else{
      // 最後の欄。
      // 宣言があれば宣言どおりの桁数で確定する（この問題の答えの桁数は見ない＝ヒント漏れなし）。
      // 宣言が無い単元は既存の既定動作のまま（正解の桁数 or 欄の上限で確定）。
      if(declared){
        if(typed[unit].length >= declared) submit();
      }else if(q.ruler || q.dial){
        var capR = (q.f.length === 1) ? 2 : 3;
        if(typed[unit].length >= capR) submit();
      }else{
        var need = String(q.ans[unit]).length;
        var cap = (q.f.length === 1) ? 4 : 3;
        if(typed[unit].length >= need || typed[unit].length >= cap) submit();
      }
    }
  }else if(k === 'Backspace'){
    if(typed[unit].length > 0){ typed[unit] = typed[unit].slice(0,-1); }
    else if(fi > 0){ fi--; typed[q.f[fi]] = typed[q.f[fi]].slice(0,-1); }
    paintSlots();
  }else if(k === 'Enter'){
    submit();
  }else if(k === 'ArrowRight' || k === 'Tab'){
    moveField(q.col && k === 'ArrowRight' ? -1 : 1);   // 筆算は打つ順が右から左。矢印は画面の向きに合わせる
  }else if(k === 'ArrowLeft'){
    moveField(q.col ? 1 : -1);
  }
}

/* 画面キーのハイライト（背景色1回変更のみ＝軽い） */
var keyEls = {};
function indexKeys(){
  document.querySelectorAll('#pad .key').forEach(function(el){ keyEls[el.dataset.key] = el; });
}
function flashKey(k){
  var el = keyEls[k];
  if(!el) return;
  el.classList.add('down');
  setTimeout(function(){ el.classList.remove('down'); }, 160);
}

/* ---- 数字キーレイアウト ---- */
var LAYOUTS = ['tr','tl','row'];
var LAYOUT_LABEL = {tr:'テンキー（みぎきき）', tl:'テンキー（ひだりきき）', row:'よこ1れつ'};
var SIZES = ['l','m','s'];
var SIZE_LABEL = {l:'大', m:'中', s:'小'};
var SIZE_SCALE = {l:1, m:0.85, s:0.7};

function getLayout(){
  try{ var v = localStorage.getItem('km_layout'); if(LAYOUTS.indexOf(v)>=0) return v; }catch(e){}
  return 'tr';
}
function availableLayouts_(){ return primeMode_() ? ['tr','tl'] : LAYOUTS; }
function effectiveLayout_(){ var v=getLayout(); return primeMode_() && v==='row' ? 'tr' : v; }
function setLayout(v){ try{ localStorage.setItem('km_layout', v); }catch(e){} applyLayout(); updateKeysetNow(); }
function getSize(){
  try{ var v = localStorage.getItem('km_keysize'); if(SIZES.indexOf(v)>=0) return v; }catch(e){}
  return 'l';
}
function setSize(v){ try{ localStorage.setItem('km_keysize', v); }catch(e){} applyLayout(); updateKeysetNow(); }

/* めもりモードは巻き尺に横幅が要るので、テンキー設定でも横一列に切り替える。
   テンキーだと表示域が画面の2/3に狭まり、目盛りが読めなくなるため。
   どのモードがそうかは単元が modes の wide で宣言する（モード番号で決め打ちすると、
   めもりの無い単元のモード5・6までテンキーが使えなくなっていた） */
function needsWide(){
  var m = practice ? pMode : mode;
  return !!(MODES[m] && MODES[m].wide);
}
/* こたえあわせのキーを出すか。単元が modes の enterKey で宣言する */
function needsEnter(){
  var m = practice ? pMode : mode;
  return !!(MODES[m] && MODES[m].enterKey);
}
function applyLayout(){
  var v = effectiveLayout_(), play = $('play');
  play.style.setProperty('--prime-scale', SIZE_SCALE[getSize()]);
  play.classList.toggle('prime-mode',primeMode_());
  if(needsWide() && !primeMode_()) v = 'row';
  play.classList.remove('layout-tr','layout-tl');
  play.classList.toggle('has-enter', needsEnter());
  // 利き手そのものは残す。めもりモードは横一列に切り替わって layout-tl が外れるが、
  // 正答数をどちらの隅へ逃がすかは、キー配置ではなく利き手で決まる。
  play.classList.toggle('hand-left', getLayout() === 'tl');
  if(v==='tr') play.classList.add('layout-tr');
  if(v==='tl') play.classList.add('layout-tl');
  if(v==='row') layoutRow(); else layoutTenkey();
}
function layoutTenkey(){
  var pos = {'7':[0,0],'8':[1,0],'9':[2,0],'4':[0,1],'5':[1,1],'6':[2,1],
             '1':[0,2],'2':[1,2],'3':[2,2],'0':[0,3],'Backspace':[2,3],'Enter':[1,3]};
  var ent = needsEnter();   // 出すときは 0 を1マスにして、空いたところに置く
  var sc = SIZE_SCALE[getSize()];
  var gapX = 3.5*sc, gapY = 2.6*sc, kw = 30*sc, kh = 20*sc;
  var gridW = kw*3 + gapX*2, gridH = kh*4 + gapY*3;
  var left0 = (getLayout()==='tl') ? 2 : (98 - gridW);
  var top0 = 96 - gridH;
  Object.keys(keyEls).forEach(function(k){
    var el = keyEls[k], p = pos[k];
    el.style.left = (left0 + p[0]*(kw+gapX)) + '%';
    el.style.top = (top0 + p[1]*(kh+gapY)) + '%';
    el.style.width = (k==='0' && !ent ? (kw*2+gapX) : kw) + '%';
    el.style.height = kh + '%';
    el.style.bottom = 'auto';
  });
}
function layoutRow(){
  Object.keys(keyEls).forEach(function(k){
    var el = keyEls[k];
    el.style.left=''; el.style.top=''; el.style.bottom=''; el.style.width=''; el.style.height='';
  });
}
function renderKeyset(){
  var cur = effectiveLayout_();
  var cd = $('keysetDir');
  if(cd){
    cd.hidden = !COLDIR_OK;
    $('keysetDirGrid').innerHTML = [['R', 7, 'みぎから', 'いちの くらいから'], ['L', 8, 'ひだりから', 'ふつうの じゅん']].map(function(o){
      var on = COLDIR === o[0];
      return '<div class="szbtn" data-coldir="'+o[0]+'" style="'+(on?'border-color:var(--acc);color:var(--acc)':'')+'">'+
        '<span class="k2">'+o[1]+'</span>'+o[2]+'<div style="font-size:.7rem;font-weight:700;color:var(--mute)">'+o[3]+'</div></div>';
    }).join('');
  }
  $('keysetGrid').innerHTML = availableLayouts_().map(function(v, i){
    var on = v===cur;
    return '<div class="card" data-layout="'+v+'" style="'+(on?'border-color:var(--acc);':'')+'">'+
      '<div class="k">'+(i+1)+'</div><div><div class="t">'+LAYOUT_LABEL[v]+'</div>'+
      (on?'<div class="s" style="color:var(--acc)">いま これ</div>':'')+'</div></div>';
  }).join('');
  var wrap = $('keysetSize');
  if(cur === 'row'){ wrap.style.display='none'; return; }
  wrap.style.display = '';
  var cs = getSize();
  $('keysetSizeGrid').innerHTML = SIZES.map(function(v, i){
    var on = v===cs;
    return '<div class="szbtn" data-size="'+v+'" style="'+(on?'border-color:var(--acc);color:var(--acc)':'')+'">'+
      '<span class="k2">'+(i+4)+'</span>'+SIZE_LABEL[v]+'</div>';
  }).join('');
}
function openKeyset(){ renderKeyset(); show('keyset'); }
function updateKeysetNow(){
  var el = $('keysetNow'); if(!el) return;
  var v=effectiveLayout_();
  el.textContent = LAYOUT_LABEL[v] + (v==='row' ? '' : ' / '+SIZE_LABEL[getSize()]);
}

/* ============================================================
 *  タイマー
 * ============================================================ */
function tick(){
  var left = CFG.limitSec*1000 - (performance.now()-startT);
  if(left <= 0){ practice ? finishPractice() : finish(); return; }
  var p = left / (CFG.limitSec*1000);
  barEl.style.transform = 'scaleX('+p+')';
  if(p < 0.17) barEl.classList.add('low');
  raf = requestAnimationFrame(tick);
}

/* ============================================================
 *  開始・終了
 * ============================================================ */
/** 練習が記録の対象か。時間制限あり かつ ランダム出題のときだけ */
function practiceRecorded(timed){
  return !!timed;
}

/* 記録しない練習（むせいげん）の出題。サーバーから1問ずつ受け取る。
   GAS の1往復は1〜数秒かかり、素因数分解のように速く解ける問題では1問の先読みでは追いつかず「…」で待たせていた。
   そこで3問先まで並行して先読みする。応答が8秒来ない時は、その往復を捨てて取り直す（届かないまま止まらないように）。
   練習を始め直すたびに pGen を進め、前の練習の遅れて届いた問題は捨てる。 */
var P_AHEAD = 3, P_STALL_MS = 8000;
var pBuf = [], pFetching = 0, pFail = 0, pWaitTimer = 0, pGen = 0, pWaitFrom = 0;

function pFetch(){
  if(!SRV) return;
  while(pBuf.length + pFetching < P_AHEAD) pFetchOne_();
}
function pFetchOne_(){
  var gen = pGen, t0 = Date.now();
  pFetching++;
  google.script.run.withSuccessHandler(function(r){
    if(gen !== pGen) return;
    pFetching = Math.max(0, pFetching - 1);
    if(r && r.ok){
      pFail = 0;
      var a = {};
      r.f.forEach(function(u, i){ a[u] = r.ans[i]; });
      // キュー項目の形は packQueue_（Core.gs の QI_）と同じ。こちらはキーで届く
      pBuf.push({q:r.q, f:r.f, ans:a, ruler:r.ruler||null, t:r.t||null, dial:r.dial||null,
                 rows:r.rows||null, veil:(r.veil == null ? null : r.veil), fig:r.fig||null, col:!!r.col, meta:r.meta||null});
      pDiag_('れんしゅうの 1もんの おうふく ' + (Date.now() - t0) + 'ms');
    }else{ pFail++; }
  }).withFailureHandler(function(){ if(gen !== pGen) return; pFetching = Math.max(0, pFetching - 1); pFail++; })
    .nextPracticeItem(pMode, pType);
}
/* 教師が開いた時だけ、往復の時間を出す（GAS の実機でしか測れない待ちを測るため） */
function pDiag_(t){
  if(!MENUFIG_FREE) return;
  var el = $('pDiag'); if(el){ el.textContent = t; el.hidden = false; }
}

/** 先読みが間に合っていればすぐ描く。間に合わなければ届き次第 描く */
function pServe(){
  clearTimeout(pWaitTimer);
  if(!SRV){ queue = [previewItem()]; qi = 0; ready = true; clearTyped(); draw(); return; }
  if(pFail >= 3){ fatal('つうしんに しっぱいしました。ページを ひらきなおして ください。'); return; }
  if(pBuf.length){
    pWaitFrom = 0;
    queue = [pBuf.shift()]; qi = 0;
    ready = true; clearTyped(); draw();
    pFetch();                                  // 減った分を仕込んでおく
    return;
  }
  if(!pWaitFrom) pWaitFrom = Date.now();
  if(Date.now() - pWaitFrom > P_STALL_MS){     // 届かない往復は捨てて取り直す（遅れて届いた分は数に入れない）
    pGen++; pFetching = 0; pWaitFrom = Date.now();
  }
  ready = false;                               // 到着まで入力を受けない
  eqEl.className = 'eq oneline';
  eqEl.innerHTML = '<span class="line">…</span>';
  pFetch();
  pWaitTimer = setTimeout(pServe, 120);
}

function beginPractice(timed){
  practice = true; pTimed = !!timed;
  primeReset_();
  coopBadge_(true);                         // 前の本番の協力の印を残さない（れんしゅうは数えない）
  // 記録する経路では型を絞らない。同じ型ばかりの記録が入ると
  // weak_child の平均がその型だけ短く出て、診断が壊れる
  if(timed) pType = '';
  pRecorded = practiceRecorded(timed);
  correct=0; attempts=0; miss=0; locked=false; items=[]; curAns=[]; token='';
  ready = !pRecorded;                       // 記録するときは問題列の到着を待つ
  startAborted = false;
  countEl.textContent='0';
  $('playMedal').textContent='';
  $('playLabel').textContent = MODES[pMode].name +
    (pTimed ? (pRecorded ? '（きろく あり）' : '')
            : ' ／ むせいげん' + (pType ? '（' + (TYPES[pType] || pType) + '）' : ''));
  $('footnote').textContent='';
  applyLayout();

  if(pRecorded && SRV){
    // 本番と同じ経路を通す。点数を自己申告させないため
    google.script.run.withSuccessHandler(function(r){
      if(!r.ok){ fatal(r.msg); return; }
      token = r.token;
      CFG.limitSec = r.limitSec; CFG.missLimit = r.missLimit;
      queue = r.qs.map(function(x){
        var a = {};
        x[QI.F].forEach(function(u, i){ a[u] = x[QI.ANS][i]; });
        return {q:x[QI.Q], f:x[QI.F], ans:a, ruler:x[QI.RULER]||null, t:x[QI.T]||null, dial:x[QI.DIAL]||null,
                rows:x[QI.ROWS]||null, veil:(x[QI.VEIL] == null ? null : x[QI.VEIL]), fig:x[QI.FIG]||null,
                col:!!x[QI.COL], meta:x[QI.META]||null};
      });
      qi = 0; clearTyped(); ready = true;
      if(r.coop) COOP = r.coop;                    // 開いたまま協力モードが始まっても、次の本番で印が出る
      coopBadge_(true);                           // れんしゅうは数えないので、印は出さない
    }).withFailureHandler(function(){
      startAborted = true;
      busy('サーバーが こんでいます。すこし まってから もういちど おしてね');
    }).startSession(pMode, true);
  }else{
    pGen++; pBuf = []; pFetching = 0; pFail = 0; pWaitFrom = 0; ready = false; clearTyped();
  }

  show('play');
  setHelp();
  if(pTimed){
    barEl.classList.remove('hidden','low');
    barEl.style.transform='scaleX(1)';
    eqEl.innerHTML='';
    countdown(3);
  }else{
    barEl.classList.add('hidden');
    pServe();                                  // 1問目の到着を待って描く
  }
}

function finishPractice(){
  cancelAnimationFrame(raf);
  primeUnfinished_();
  if(curAns.length > 0 && pRecorded) pushItem();

  $('finalScore').textContent = correct;
  $('rank').textContent = '';

  if(!pRecorded){
    $('acc').textContent=''; $('best').textContent='';
    $('saving').textContent = 'れんしゅう：きろくしません';
    document.body.classList.add('practice-result');
    show('result');
    return;
  }

  // 記録する練習：本番と同じ送信経路。ランキングには入らない
  var m = pMode, sent = { token: token, items: items.slice(), mode: m, practice: true };
  $('acc').textContent = attempts ? Math.round(correct/attempts*100)+'%' : '0%';
  $('best').textContent = Math.max(PBEST[m]||0, correct);
  $('bestLbl').textContent = 'れんしゅう ベスト';
  document.body.classList.remove('practice-result');
  show('result');

  if(!SRV || !sent.token || !sent.items.length){ $('saving').textContent=''; return; }
  setMsg($('saving'), 'きろく中…');
  pendSave(sent);
  google.script.run.withSuccessHandler(function(r){
    if(r.ok){
      pendClear(sent.token); PEND_TRY = 0;
      pendFlush();                   // 前に送れなかった回が残っていれば、通ったこの機に送る
      PBEST[r.mode] = r.best;
      renderMenu();
      if(scr === 'result') $('best').textContent = r.best;
      $('saving').textContent = r.updated ? 'じこベスト こうしん！' : '';
    }else{
      if(r.code==='gone'||r.code==='bad') pendClear(sent.token);
      else { PEND_SHOWN = sent.token; pendRetry_(); }
      $('saving').textContent = r.msg || '';
    }
  }).withFailureHandler(function(){
    PEND_SHOWN = sent.token; pendRetry_();
    $('saving').textContent = 'あとで ほぞんします';
  }).submitSession(sent.token, sent.items);
}

function begin(m){
  if(!CFG.open[m] || isLocked(m)) return;
  if(!rvCanPlay_()) return;
  primeReset_();
  practice=false; pTimed=false; pRecorded=false;
  document.body.classList.remove('practice-result');
  mode=m; token=''; ready=false; startAborted=false;
  barEl.classList.remove('hidden');
  $('playLabel').textContent = MODES[m].name;
  $('footnote').textContent='';

  if(SRV){
    google.script.run.withSuccessHandler(function(r){
      if(!r.ok){ fatal(r.msg); return; }
      token = r.token;
      CFG.limitSec = r.limitSec; CFG.missLimit = r.missLimit;
      queue = r.qs.map(function(x){
        var a = {};
        x[QI.F].forEach(function(u, i){ a[u] = x[QI.ANS][i]; });
        return {q:x[QI.Q], f:x[QI.F], ans:a, ruler:x[QI.RULER]||null, t:x[QI.T]||null, dial:x[QI.DIAL]||null,
                rows:x[QI.ROWS]||null, veil:(x[QI.VEIL] == null ? null : x[QI.VEIL]), fig:x[QI.FIG]||null,
                col:!!x[QI.COL], meta:x[QI.META]||null};
      });
      ready = true; clearTyped();
      if(r.coop){ COOP = r.coop; coopBadge_(); }
    }).withFailureHandler(function(){
      startAborted = true;
      busy('サーバーが こんでいます。すこし まってから もういちど おしてね');
    }).startSession(m);
  }else{
    queue = []; for(var i=0;i<200;i++) queue.push(previewItem());
    token=''; ready=true; clearTyped();
  }

  qi=0; correct=0; attempts=0; miss=0; locked=false; items=[]; curAns=[]; rvSessMap={};
  countEl.textContent='0';
  $('playMedal').textContent = MEDAL[m] || '';
  barEl.classList.remove('low'); barEl.style.transform='scaleX(1)';
  eqEl.innerHTML='';
  applyLayout();
  show('play');
  setHelp();
  countdown(3);
}
/* 桁数が揃わず自動確定できないモードは、Unit.gs が help に案内文を持つ */
function setHelp(){
  var m = practice ? pMode : mode, h = (MODES[m] && MODES[m].help) || '';
  var q = queue[qi];
  if(isPick_(q)){ $('footnote').textContent = 'こたえを タップ'; return; }
  if(colLeft_() && /いちの くらいから/.test(h)) h = 'ひだりから じゅんに うとう';   // 左から打つ設定では、案内も合わせる
  $('footnote').textContent = h;
}
function isPick_(q){
  return !!(q && q.fig && q.f.length === 1 && /data-pick=/.test(q.fig));
}
function pickTap_(n){
  var q = queue[qi];
  if(!q || locked || !ready || !isPick_(q) || !(n >= 1 && n <= 9 && Math.floor(n) === n)) return;
  typed[q.f[0]] = '';
  fi = 0;
  handleInput(String(n));
}
/* ---- 筆算の形の問題（q.col）で、答えを右から打つか左から打つか（UNIT.colDir の単元だけ。児童が選び、端末に覚える） ----
 * みぎから（既定）：一の位の欄から順に打つ。頭の中の筆算と同じ順。
 * ひだりから：ふつうに数を書く順で打つ。打った数字は電卓のように右へ詰めて並べる（85 なら 8・5 と打つと十・一に入る）。
 *   百の欄を空けるかどうかを先に決めさせないため（先に決めさせると、答えの桁数を打つ前に考えることになる）。 */
var COLDIR_OK = false, COLDIR = 'R', COLSTR = '';
function colLeft_(){ return COLDIR_OK && COLDIR === 'L'; }
function colDirSet_(v){
  COLDIR = v === 'L' ? 'L' : 'R';
  try { localStorage.setItem('coldir:' + APP_ID, COLDIR); } catch (e) {}
}
/* 左から打った数字列 COLSTR を、一の位から順の欄（q.f）へ右詰めで置く */
function colPlace_(q){
  var ord = colOrder_(q).slice().reverse();        // 画面の右（一の位）の欄から
  ord.forEach(function(ix, i){ var c = COLSTR.charAt(COLSTR.length - 1 - i); typed[q.f[ix]] = c || ''; });
  fi = 0;
}
function countdown(n){
  var el = $('countdown');
  // 開始が失敗していれば、残っている「3・2・1」の連鎖もここで畳む。
  // 畳まないと、最初の画面に戻したあとに数字だけが浮かぶ
  if(startAborted){ el.classList.remove('on'); return; }
  el.classList.add('on'); el.textContent = n;
  if(n > 1){ setTimeout(function(){ countdown(n-1); }, 700); return; }
  // 問題列の到着を待つ上限。これが無いと、サーバーが詰まったとき
  // カウントダウンの「1」を出したまま永久に止まる（何も知らせないまま）
  var until = Date.now() + 15000;
  var go = function(){
    if(startAborted){ el.classList.remove('on'); return; }
    if(!ready){
      if(Date.now() > until){
        el.classList.remove('on');
        busy('サーバーが こんでいます。すこし まってから もういちど おしてね');
        return;
      }
      setTimeout(go, 120); return;
    }
    el.classList.remove('on');
    clearTyped(); draw();
    startT = performance.now();
    raf = requestAnimationFrame(tick);
  };
  setTimeout(go, 700);
}

function finish(){
  cancelAnimationFrame(raf);
  primeUnfinished_();
  if(curAns.length > 0) pushItem();
  var m = mode;
  var sent = { token: token, items: items.slice(), mode: m };

  $('finalScore').textContent = correct;
  $('acc').textContent = attempts ? Math.round(correct/attempts*100)+'%' : '0%';
  $('best').textContent = Math.max(BEST[m], correct);
  $('rank').textContent = '';
  renderRvBreakdown_();
  show('result');

  if(!SRV){
    $('saving').textContent = '（ローカル表示：記録されません）';
    floorAdd(m, correct);            // プレビューでは記録の代わりにその場で育てて、動きを確かめられるようにする
    return;
  }
  if(!sent.token || !sent.items.length){
    $('saving').textContent = CFG.guest ? 'おためしモード：きろくされません' : '';
    return;
  }
  setMsg($('saving'), 'きろく中…');
  pendSave(sent);
  google.script.run.withSuccessHandler(function(r){
    if(r.ok){
      if(r.reviewStats){ RV_STATS = r.reviewStats; renderReviewStats_(); }
      pendClear(sent.token); PEND_TRY = 0;
      pendFlush();                   // 前に送れなかった回が残っていれば、通ったこの機に送る
      BEST[r.mode]=r.best; MEDAL[r.mode]=r.medal;
      if(r.star) STARS[r.mode] = r.star;
      floorAdd(r.mode, r.score);     // 記録できた本番の正答だけ床が育つ
      renderMenu();
      if(mode===r.mode && scr==='result'){
        $('best').textContent = r.best;
        $('rank').textContent = r.medal;
        $('playMedal').textContent = r.medal;
        var bl=$('bestLbl'); if(bl) bl.textContent = r.limitSec + 'びょう ベスト';
      }
      $('saving').textContent = r.updated ? 'じこベスト こうしん！ ★'+r.star : '';
    }else{
      if(r.code==='gone'||r.code==='bad') pendClear(sent.token);
      else { PEND_SHOWN = sent.token; pendRetry_(); }
      $('saving').textContent = r.msg || '';
    }
  }).withFailureHandler(function(){
    PEND_SHOWN = sent.token; pendRetry_();
    $('saving').textContent = 'あとで ほぞんします';
  }).submitSession(sent.token, sent.items);
}

/* ============================================================
 *  もどる
 * ============================================================ */
function goBack(){
  if(scr === 'keyset') show('start');
  else if(scr === 'popt') show('start');
  else if(scr === 'ptime') show('popt');
  else if(scr === 'ptype') show('ptime');
  else if(scr === 'result'){
    document.body.classList.remove('practice-result');
    show(practice ? (pTimed ? 'ptime' : 'ptype') : 'start');
  }else if(scr === 'play'){
    cancelAnimationFrame(raf);
    show(practice ? (pTimed ? 'ptime' : 'ptype') : 'start');
  }
}

/* ============================================================
 *  キー入力
 * ============================================================ */
document.addEventListener('keydown', function(e){
  var k = e.key;

  if(scr === 'start'){
    if(k>='1' && k<='6'){
      e.preventDefault();
      var vis = visibleModes();
      if(+k <= vis.length) begin(vis[+k-1]);
    }else if(k === '0'){ e.preventDefault(); openPractice(); }
    else if(k === '9'){ e.preventDefault(); openKeyset(); }
    return;
  }
  if(scr === 'keyset'){
    if(k>='1' && k<='3'){ var layouts=availableLayouts_(); if(layouts[+k-1]){e.preventDefault(); setLayout(layouts[+k-1]); renderKeyset();} }
    else if(k>='4' && k<='6'){ e.preventDefault(); setSize(SIZES[+k-4]); renderKeyset(); }
    else if(COLDIR_OK && (k === '7' || k === '8')){ e.preventDefault(); colDirSet_(k === '8' ? 'L' : 'R'); renderKeyset(); }
    else if(k === 'Escape'){ e.preventDefault(); goBack(); }
    return;
  }
  if(scr === 'popt'){
    if(k>='1' && k<='6'){
      e.preventDefault();
      var v2 = visibleModes();
      if(+k <= v2.length) pickPractice(v2[+k-1]);
    }else if(k === 'Escape'){ e.preventDefault(); goBack(); }
    return;
  }
  if(scr === 'ptime'){
    if(k === '1'){ e.preventDefault(); beginPractice(true); }
    else if(k === '2'){ e.preventDefault(); openTypeSelect(); }
    else if(k === 'Escape'){ e.preventDefault(); goBack(); }
    return;
  }
  if(scr === 'ptype'){
    if(k>='1' && k<='9'){
      e.preventDefault();
      var tl = (TYPES_BY_MODE[pMode] || []).slice(0, 8);
      if(+k === 1){ pType = ''; beginPractice(false); }
      else if(+k - 2 < tl.length){ pType = tl[+k-2]; beginPractice(false); }
    }else if(k === 'Escape'){ e.preventDefault(); goBack(); }
    return;
  }
  if(scr === 'result'){
    if(k === 'Enter'){
      e.preventDefault();
      document.body.classList.remove('practice-result');
      practice ? beginPractice(pTimed) : begin(mode);
    }else if(k === 'Escape'){ e.preventDefault(); goBack(); }
    return;
  }
  if(scr === 'play'){
    if(k === 'Escape'){ goBack(); return; }
    if(primeMode_())return; // Tab・Enter・Space は素数ボタンの標準操作
    if(locked || !ready) return;
    if((k>='0' && k<='9') || k==='Backspace' || k==='Enter'){
      e.preventDefault();
      flashKey(k);
      handleInput(k);
    }
  }
}, {passive:false});

/* ============================================================
 *  クリック
 * ============================================================ */
document.addEventListener('click', function(e){
  var t = e.target;
  if(t.closest('[data-back]')){ goBack(); return; }
  if(t.closest('[data-act="again"]') && scr === 'result'){
    document.body.classList.remove('practice-result');
    practice ? beginPractice(pTimed) : begin(mode);
    return;
  }

  if(scr === 'start'){
    if(t.closest('#toPractice')){ openPractice(); return; }
    if(t.closest('#toKeyset')){ openKeyset(); return; }
    if(t.closest('#floorReplay')){ floorReplay(); return; }
    var c = t.closest('.card');
    if(c && c.dataset.mode) begin(+c.dataset.mode);
  }else if(scr === 'keyset'){
    var lc = t.closest('[data-layout]');
    if(lc){ setLayout(lc.dataset.layout); renderKeyset(); return; }
    var sz = t.closest('[data-size]');
    if(sz){ setSize(sz.dataset.size); renderKeyset(); return; }
    var cdv = t.closest('[data-coldir]');
    if(cdv){ colDirSet_(cdv.dataset.coldir); renderKeyset(); }
  }else if(scr === 'popt'){
    var pc = t.closest('[data-pmode]');
    if(pc) pickPractice(+pc.dataset.pmode);
  }else if(scr === 'ptime'){
    var tc = t.closest('.timecard');
    if(tc){
      if(tc.dataset.time === 'limit') beginPractice(true);
      else openTypeSelect();                    // むせいげんのときだけ型を選ばせる
    }
  }else if(scr === 'ptype'){
    var yc = t.closest('[data-ptype]');
    if(yc){ pType = yc.dataset.ptype || ''; beginPractice(false); }
  }else if(scr === 'play'){
    var pk = t.closest('[data-pick]');
    if(pk){ pickTap_(+pk.getAttribute('data-pick')); return; }
    var slot = t.closest('.slot');
    if(slot){ setField(+slot.dataset.fi); return; }   // 解答欄をタップして移動
    var key = t.closest('.key');
    if(key){ flashKey(key.dataset.key); handleInput(key.dataset.key); }
  }
}, false);

/* ============================================================
 *  起動
 * ============================================================ */
indexKeys();
applyLayout();
updateKeysetNow();

/** タイトルは id ではなく class="apptitle"。要素が無くても落とさない */
function setAppTitle(t, ruby){
  var el = document.querySelector('.apptitle');
  if(!el) return;
  // ふりがな（UNIT.titleRuby）は、つないだ文字が title と同じ時だけ使う（片方だけ直した時に別の題が出ないように）
  var plain = Array.isArray(ruby) ? ruby.map(function(x){ return Array.isArray(x) ? x[0] : x; }).join('') : '';
  if(!plain || plain !== String(t).replace(/（プレビュー）$/, '')){ setMsg(el, t); return; }
  el.innerHTML = ruby.map(function(x){
    return Array.isArray(x) ? '<ruby>' + esc(x[0]) + '<rt>' + esc(x[1]) + '</rt></ruby>' : esc(x);
  }).join('') + esc(String(t).slice(plain.length));
}

/**
 * boot() の結果を画面に反映する。
 * サーバーからの応答でも、localStorage の前回分でも、同じ経路を通す。
 */
function applyBoot(r, live){
  CFG.limitSec=r.limitSec; CFG.missLimit=r.missLimit;
  CFG.open = r.open || {}; CFG.guest = !!r.guest;
  CFG.settings = r.settings || {};
  LOCKED = r.locked || {};             // 古い控えには無いので {}（＝全部開いて見える）に落とす
  NUNLOCK = (r.nGate && r.unit.nUnlock) || null;
  MODES = {}; MODES_ALL = []; PAIR_OF = {};
  (r.unit.modes||[]).forEach(function(m){ MODES[m.id]=m; MODES_ALL.push(m.id); if(m.pair) PAIR_OF[m.pair] = m.id; });
  INTERACTION = r.unit.interaction || null;
  COLDIR_OK = !!r.unit.colDir;
  COLDIR = 'R';
  if(COLDIR_OK){ try { if(localStorage.getItem('coldir:' + APP_ID) === 'L') COLDIR = 'L'; } catch (e) {} }
  IS_REVIEW = !!r.unit.isReview;
  RV_READY = r.unit.reviewReady !== false;
  RV_STATS = r.reviewStats || null;
  RV_LEARNED_N = Number(r.reviewLearnedCount) || 0;
  renderReviewStats_();
  if(scr === 'start') rvBgDraw_();
  document.body.classList.toggle('special-unit',r.unit.category === 'special');
  primeKeys_();
  UNITS = r.unit.units || {};
  DIGITCAP = r.unit.digitCap || {};    // 古い localStorage の控えには無いので {} に落とす
  SCALE = r.unit.scale || {};
  GLYPH = r.unit.glyph || {};          // 古い localStorage の控えには無いので {} に落とす
  SLOTCOLOR = r.unit.slotColor || {};
  setPalette_(r.unit.accent, r.unit.alert, r.unit.q);   // 古い控えには無いので既定（3年）のまま
  // 背景の床。標準の分数・モードごとの1分あたり平均正答・第二の色。
  // 古い控え・古いエンジンには無いので 0・既定・既定色に落とす
  FLOOR.min = Number((r.floor || {}).min) || 0;
  FLOOR.pace = (r.floor || {}).pace || {};
  FLOOR.tcm = (r.floor || {}).tcm || {};   // モードごとの本番の正答の累計（正答回数の図に使う）
  FLOOR.gw = (r.floor || {}).gw || {};
  MENUFIG = r.unit.menuFigure || '';
  $('start').classList.toggle('figmode', !!MENUFIG); $('menuFig').hidden = !MENUFIG; $('menuFigN').hidden = !MENUFIG;
  var hasPair = Object.keys(PAIR_OF).length > 0;
  $('figTog').hidden = !hasPair;
  FIGOFF = false;
  if(hasPair){ try { FIGOFF = localStorage.getItem('figoff:' + APP_ID) === '1'; } catch (e) {} }
  figTogPaint_();
  FLOOR.c2 = r.unit.floor2 || '';
  FLOOR.pat = r.unit.floorPattern || '';   // 図形。古い控え・古いエンジンには無いのでペンローズに落とす
  TYPES = r.unit.types || {};
  TYPES_BY_MODE = r.unit.typesByMode || {};
  setAppTitle(r.unit.title, r.unit.titleRuby);
  BEST=r.best; MEDAL=r.medals;
  // 控えを描いただけでは「開いていない」と断定できない。
  // 断定してよいのはサーバーが答えた時だけ（live）
  if(live) BOOTED = true;
  STARS = r.stars || {}; PBEST = r.practiceBest || {}; RECO = r.reco || [];
  MENUFIG_FREE = !!r.teacher;
  var tl = $('teacherLink');
  if(tl){
    // 教師のアカウントで児童画面を開いた時だけ、教師画面への導線を出す。
    // 判定はサーバー（isTeacher_）。児童には teacherUrl 自体が渡らない
    if(r.teacher && r.teacherUrl){
      tl.innerHTML = '<a href="' + esc(r.teacherUrl) + '">せんせい用の ページ →</a>';
      tl.style.display = '';
    }else{
      tl.style.display = 'none';
    }
  }
  COOP = r.coop || {active:false};           // 古い控えには無いので非表示に落とす
  coopBadge_();
  if(r.keyGap >= 0) $('pad').style.gap = Math.min(Number(r.keyGap)||8, 40) + 'px';
  $('timelede').textContent = '1回 ' + r.limitSec + 'びょう';
  var bl0=$('bestLbl'); if(bl0) bl0.textContent = r.limitSec + 'びょう ベスト';
  renderMenu();
  // エンジンと画面の版がちがうと、新しい機能が呼べず黙って止まる。
  // localStorage の古い控え（r.ver 無し）では判定しない。確かなのは live の応答だけ
  if(live && r.ver !== undefined && r.ver !== WANT_VER){
    $('startHint').textContent = 'アプリの版が古いようです。先生に つたえてください';
  }
}

/**
 * 前回の boot() 結果を控えておき、次回の起動で「先に」描く。
 *
 * GAS はサンドボックスの起動と1往復（300〜800ms）が終わるまで応答が来ない。
 * 以前はその間 show() が呼ばれず、児童は真っ白な画面を見ていた。
 * 控えを先に描けばメニューは往復ゼロで出る。到着後に applyBoot で上書きする。
 *
 * 古い控えでモードが多く見えても、startSession 側が modeAllowed_ で
 * 弾くので不正には通らない（表示だけが最大1往復ぶん古い）。
 * デプロイURLごとに分けて持つ（九九と長さで混ざらないように）。
 */
/* ============================================================
 *  公開待ちの見張り
 *
 *  boot() は起動時の1回だけ。教師が授業中にモードを公開しても、
 *  画面を開いたままの端末は再読み込みするまで空のまま残る。
 *  帯活動の最中に40人へ「もう一回ひらいて」と言わせないために、
 *  「公開が0件のときだけ」取り直す。1件でも開けば止まる。
 *
 *  既に開いている児童は1回も余計に叩かない（通常は通信が増えない）。
 *  待っている端末だけが対象なので、負荷は「まだ開いていない人数」で頭打ちになり、
 *  教師が公開した瞬間に0へ戻る。
 * ============================================================ */
var WATCH_EVERY = 15000;     // 間隔(ms)。教室で「押したらすぐ出る」と感じる範囲の上限
var WATCH_MAX   = 40;        // 打ち切りまでの回数。15秒×40＝約10分
var WATCH_LEFT  = WATCH_MAX, WATCH_GAVEUP = false, watchTimer = 0;

function watchNext(ms){
  if(watchTimer) clearTimeout(watchTimer);
  // 端末ごとに散らす。40台が同じ授業の頭に開くと、揃った秒に一斉に叩くことになる
  watchTimer = setTimeout(watchRun, ms + Math.floor(Math.random() * 5000));
}
function watchRun(){
  watchTimer = 0;
  if(!SRV || visibleModes().length) return;                 // 開いた＝見張り終了
  if(scr !== 'start' && scr !== 'popt'){ watchNext(WATCH_EVERY); return; }
  if(document.hidden){ watchNext(WATCH_EVERY); return; }     // ふたを閉じた端末は数えない
  if(WATCH_LEFT <= 0){ WATCH_GAVEUP = true; renderMenu(); return; }
  WATCH_LEFT--;
  google.script.run.withSuccessHandler(function(r){
    if(r && r.ok){
      applyBoot(r, true); bootCacheSave(r);
      if(visibleModes().length){
        if(scr === 'popt') openPractice();                   // 練習の選択画面も描き直す
        return;
      }
    }
    watchNext(WATCH_EVERY);
  }).withFailureHandler(function(){ watchNext(WATCH_EVERY); }).boot();
}
/* ふたを開け直した・タブに戻ってきた時は、次の15秒を待たずに見に行く。
   打ち切っていても、戻ってきた操作を「まだ待つ」の合図として数え直す */
document.addEventListener('visibilitychange', function(){
  if(document.hidden || !SRV) return;
  coopPing();                        // 戻ってきたら協力の状態もすぐ見直す
  if(!BOOTED){                       // 起動そのものが通っていない。数え直して取り直す
    if(bootTry > 0){ bootTry = 0; bootFetch(); }
    return;
  }
  if(visibleModes().length) return;
  WATCH_LEFT = WATCH_MAX; WATCH_GAVEUP = false;
  renderMenu();
  watchNext(1000);
});

/**
 * 起動の取得。失敗しても黙らない。
 *
 * 以前は「控えがあれば何もしない」だった。控えがある端末では失敗が画面に出ず、
 * 案内は『よみこみ中…』のまま残る。帯活動で40人が同時に開くと、
 * サーバー側の同時実行の枠を超えた児童はこの状態のまま置き去りになり、
 * 教師には「読み込み中で止まった」としか見えない。
 *
 * 混雑は事故ではなく通常の状態なので、間を空けて自分で取り直す。
 * 間隔は 2,4,8,16,30,30… 秒（＋ばらつき）。40台が揃って再挑戦すると
 * 混雑をそのまま再現するので、ここでも秒をずらす。
 */
var bootTry = 0;
function bootFetch(){
  google.script.run.withSuccessHandler(function(r){
    if(!r.ok){ fatal(r.msg); return; }
    bootTry = 0;
    applyBoot(r, true);
    bootCacheSave(r);
    // ここで show('start') を呼ばない。控えからメニューを先に描いているので、
    // 児童は往復の前にもう始められる。応答が届いた時に画面を戻すと、
    // 始めた直後の児童をカウントダウンごと最初の画面へ引きはがすことになる。
    setTimeout(pendFlush, Math.floor(Math.random() * 8000));   // 未送信の再送も散らす
    if(!visibleModes().length) watchNext(WATCH_EVERY);         // 公開0件のときだけ見張る
  }).withFailureHandler(function(){
    bootTry++;
    // 遊べる控えがあるなら黙って取り直す。案内文を混雑の知らせで潰さない
    if(!visibleModes().length){
      setMsg($('startHint'), (bootTry >= 8)
        ? 'サーバーが こんでいます。ページを ひらきなおして ください。'
        : 'サーバーが こんでいます。まっててね…');
    }
    if(bootTry >= 8) return;
    setTimeout(bootFetch, Math.min(2000 * Math.pow(2, bootTry - 1), 30000)
                          + Math.floor(Math.random() * 3000));
  }).boot();
}

var BOOT_KEY = 'km_boot_' + APP_ID + '_' + (location.pathname || '');
function bootCacheSave(r){
  try{ localStorage.setItem(BOOT_KEY, JSON.stringify(r)); }catch(e){}
}
function bootCacheLoad(){
  try{
    var r = JSON.parse(localStorage.getItem(BOOT_KEY) || 'null');
    // 別の単元の控えは使わない（キーを分けたうえで、念のため中身の単元も確かめる）
    return (r && r.ok && r.unit && r.unit.modes && r.unit.id === APP_ID) ? r : null;
  }catch(e){ return null; }
}

if(SRV){
  var cached = bootCacheLoad();
  if(cached){
    applyBoot(cached);
    show('start');                 // 往復を待たずにメニューを出す
  }else{
    setAppTitle('よみこみ中…');   // 初回だけ。空白を見せない
    renderMenu();
    show('start');
  }

  bootFetch();
  // 協力の見張り。開いた直後は触っているとして生きさせ、あとは操作がある間だけ続く
  coopIdleUntil = Date.now() + COOP_WATCH_IDLE_MS;
  coopWatchNext(8000);               // boot の集中を避けて遅らせる（boot 自体が coop を運ぶ）
}else{
  BEST={1:18,2:12,3:9,4:0}; MEDAL={1:'🥈',2:'',3:'',4:''};
  STARS={1:7,2:3,3:1,4:0}; PBEST={1:15,2:0,3:0,4:0};
  renderMenu(); show('start');
}
