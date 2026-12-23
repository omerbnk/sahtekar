/* Sahtekâr — tek telefon modu ve ortak arayüz.
 * Şüpheli çizimleri suspects.js, kelimeler words.js içinde. Bu dosya internet gerektirmez. Online mod (online.js + Supabase) yalnızca
 * kullanıcı "Online oda"ya girince yüklenir. */
'use strict';

/* ================= Yardımcılar ================= */
const $ = s => document.querySelector(s);
const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const rnd = n => Math.floor(Math.random() * n);
const pick = a => a[rnd(a.length)];
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const fmt = s => Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
function loadScript(src) {
  return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
}

/* ================= Veri ================= */
const CATS = {};
(window.SK_DATA || []).forEach(c => {
  const words = c.kelimeler.trim().split('\n').map(l => {
    const i = l.indexOf(':');
    return { w: l.slice(0, i).trim(), tags: l.slice(i + 1).split(',').map(s => s.trim()).filter(Boolean) };
  }).filter(x => x.w && x.tags.length);
  const count = {};
  words.forEach(x => x.tags.forEach(t => { count[t] = (count[t] || 0) + 1; }));
  CATS[c.ad] = { name: c.ad, emoji: c.emoji, acc: c.renk, words, count };
});
const CAT_NAMES = Object.keys(CATS);
const isCat = k => typeof k === 'string' && Object.prototype.hasOwnProperty.call(CATS, k);
const findWord = (cat, w) => CATS[cat].words.find(x => x.w === w);
const overlap = (a, b) => a.tags.filter(t => b.tags.includes(t)).length;

/* İpucu: kelimenin etiketlerinden, kategorideki başka kelimelerle de paylaşılanı seç.
 * level: 0 kapalı, 1 zor, 2 normal, 3 kolay */
function hintsFor(cat, word, level) {
  if (!level || !isCat(cat)) return [];
  const C = CATS[cat], me = findWord(cat, word);
  if (!me) return [];
  let cand = shuffle(me.tags.map(t => ({ t, n: C.count[t] - 1 })));
  const shared = cand.filter(x => x.n > 0);
  if (shared.length) cand = shared;
  if (level === 1) return [cand.slice().sort((a, b) => b.n - a.n)[0].t];
  if (level === 3) return cand.slice().sort((a, b) => a.n - b.n).slice(0, 2).map(x => x.t);
  const ws = cand.map(x => Math.pow(x.n + 0.5, 1.4));
  let r = Math.random() * ws.reduce((a, b) => a + b, 0), i = 0;
  while (i < ws.length - 1 && r > ws[i]) { r -= ws[i]; i++; }
  return [cand[i].t];
}
/* Gizli sahtekâr modu: aynı kategoriden en benzer kelimelerden biri */
function similarWord(cat, word) {
  const me = findWord(cat, word);
  const others = shuffle(CATS[cat].words.filter(x => x.w !== word)).sort((a, b) => overlap(me, b) - overlap(me, a));
  const top = others.slice(0, 3).filter(x => overlap(me, x) > 0);
  return (top.length ? pick(top) : others[0]).w;
}
/* Sahtekârın son tahmini için şıklar: doğru + 4 benzer + rastgele */
function guessOptions(cat, word, n = 8) {
  const me = findWord(cat, word);
  const others = shuffle(CATS[cat].words.filter(x => x.w !== word));
  const sim = others.slice().sort((a, b) => overlap(me, b) - overlap(me, a)).slice(0, 4);
  const rest = others.filter(x => !sim.includes(x)).slice(0, n - 1 - sim.length);
  return shuffle([me, ...sim, ...rest]).map(x => x.w);
}

/* ================= Durum ================= */
const DEF = { players: ['', '', '', '', ''], imp: 1, min: 3, hint: 2, surp: false, under: false, snd: true, cats: CAT_NAMES.slice() };
const S = Object.assign({}, DEF, store.get('sk_set', {}));
if (!Array.isArray(S.cats)) S.cats = DEF.cats.slice();
S.cats = S.cats.filter(isCat);
/* Yeni sürümle gelen kategoriler, o ana kadarki kategorilerin hepsini açık tutanlarda kendiliğinden açılır */
{
  const v2 = ['Yiyecek', 'Hayvanlar', 'Şehirler', 'Meslekler', 'Eşyalar', 'Sporlar', 'Futbolcular', 'Doğa', 'Mekanlar', 'Ulaşım', 'Film & Dizi', 'Bizden'];
  const known = store.get('sk_known', v2);
  if (known.every(k => !isCat(k) || S.cats.includes(k))) CAT_NAMES.forEach(k => { if (!S.cats.includes(k)) S.cats.push(k); });
  store.set('sk_known', CAT_NAMES);
}
if (!Array.isArray(S.players) || S.players.length < 3) S.players = DEF.players.slice();
if (typeof S.hint !== 'number') S.hint = S.hint === false ? 0 : 2;
let score = store.get('sk_score', { pts: {}, last: {}, rounds: 0 });
let used = store.get('sk_used', {});
let R = store.get('sk_round', null);   // devam eden tur
let err = '';
let playerCount = () => S.players.length;   // online.js lobi için değiştirir
const saveSet = () => store.set('sk_set', { players: S.players, imp: S.imp, min: S.min, hint: S.hint, surp: S.surp, under: S.under, snd: S.snd, cats: S.cats });
const saveRound = () => (R ? store.set('sk_round', R) : store.del('sk_round'));
const saveScore = () => store.set('sk_score', score);
const maxImp = n => Math.max(1, Math.floor((n - 1) / 2));

/* ================= Ekran, geri tuşu, pencere ================= */
const app = $('#app');
const A = {};       // data-a="..." eylemleri
const INPUT = {};   // data-in="..." giriş olayları
let backFn = null, curFn = null, guard = false, ignorePop = false, modalDone = null;

function render(html, opt) {
  opt = opt || {};
  stopTimer();
  const y = window.scrollY;
  app.innerHTML = '<div class="' + (opt.keep ? '' : 'screen') + '">' + (opt.wide ? html : '<div class="narrow">' + html + '</div>') + '</div>';
  window.scrollTo(0, opt.keep ? y : 0);
  setBack(opt.back || null);
}
function show(fn) { curFn = fn; fn(false); }      // ekranı aç ve ayar değişince yenilenebilsin
function refresh() { if (curFn) curFn(true); }
const backBtn = () => '<button class="back" data-a="back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Geri</button>';

/* Android/tarayıcı geri tuşu, ekrandaki Geri ile aynı işi yapar */
function setBack(fn) {
  backFn = fn;
  if (fn && !guard) { history.pushState({ sk: 1 }, ''); guard = true; }
  else if (!fn && guard) { guard = false; ignorePop = true; history.back(); }
}
window.addEventListener('popstate', () => {
  if (ignorePop) { ignorePop = false; return; }
  guard = false;
  if (modalDone) { modalDone(false); setBack(backFn); return; }
  if (backFn) { const f = backFn; setBack(f); f(); }
});
A.back = () => { if (backFn) backFn(); };

function ask(msg, yes, no) {
  return new Promise(res => {
    if (modalDone) modalDone(false);
    const m = document.createElement('div');
    m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = '<div class="box"><p>' + esc(msg) + '</p><button class="big" data-m="1">' + esc(yes || 'Evet') + '</button><button class="big ghost" data-m="0">' + esc(no || 'Vazgeç') + '</button></div>';
    document.body.appendChild(m);
    const done = v => { m.remove(); modalDone = null; res(v); };
    modalDone = done;
    m.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) done(b.dataset.m === '1'); else if (e.target === m) done(false); });
    m.querySelector('[data-m="1"]').focus();
  });
}
function toast(t) {
  const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; d.setAttribute('role', 'status');
  document.body.appendChild(d); setTimeout(() => d.remove(), 2200);
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modalDone) modalDone(false); });
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]');
  if (!el || el.closest('.modal')) return;
  const f = A[el.dataset.a];
  if (f) { e.preventDefault(); unlockAudio(); f(el.dataset.v, el); }
});
document.addEventListener('input', e => { const f = INPUT[e.target.dataset.in]; if (f) f(e.target); });

/* ================= Tema, ses, titreşim, ekran kilidi ================= */
function theme(k) {
  const r = document.documentElement.style;
  if (isCat(k)) r.setProperty('--c', CATS[k].acc); else r.removeProperty('--c');
}
let AC = null;
function unlockAudio() {
  if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  if (AC && AC.state === 'suspended') AC.resume();
}
function tone(f, d, at, type, vol) {
  if (!AC) return;
  try {
    const t = AC.currentTime + (at || 0), o = AC.createOscillator(), g = AC.createGain();
    o.type = type || 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(vol || 0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + d + 0.02);
  } catch (e) {}
}
/* Kâğıt hışırtısı ve mühür için süzülmüş gürültü */
function noise(d, at, freq, vol, type) {
  if (!AC) return;
  try {
    const n = Math.floor(AC.sampleRate * d), b = AC.createBuffer(1, n, AC.sampleRate), x = b.getChannelData(0);
    for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n);
    const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
    s.buffer = b; f.type = type || 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
    s.connect(f); f.connect(g); g.connect(AC.destination); s.start(AC.currentTime + (at || 0));
  } catch (e) {}
}
function vib(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
function buz(kind) {
  if (!S.snd) return;
  if (kind === 'card') { noise(0.28, 0, 2600, 0.35); vib(30); }
  else if (kind === 'shut') noise(0.16, 0, 1500, 0.3);
  else if (kind === 'stamp') { tone(78, 0.22, 0, 'sine', 0.5); noise(0.09, 0, 500, 0.8, 'lowpass'); vib(70); }
  else if (kind === 'news') { for (let i = 0; i < 4; i++) noise(0.16, i * 0.14, 1800 + i * 300, 0.3); }
  else if (kind === 'tick') tone(880, 0.06, 0, 'square', 0.05);
  else if (kind === 'end') { tone(660, 0.4); tone(880, 0.5, 0.35); vib([200, 100, 200]); }
  else if (kind === 'drum') { for (let i = 0; i < 14; i++) tone(110 + i * 6, 0.08, i * 0.12, 'triangle', 0.18); }
  else if (kind === 'win') { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.25, i * 0.12, 'triangle', 0.14)); vib([60, 40, 60]); }
  else if (kind === 'lose') { [440, 370, 311, 262].forEach((f, i) => tone(f, 0.3, i * 0.16, 'sawtooth', 0.06)); vib(300); }
}
let wl = null, wantWake = false;
async function wake(on) {
  wantWake = on;
  try {
    if (on && !wl && 'wakeLock' in navigator) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); }
    else if (!on && wl) { const w = wl; wl = null; await w.release(); }
  } catch (e) {}
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && wantWake) wake(true); });
/* ================= Ortak parçalar ================= */
function avIdx(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.codePointAt(0)) >>> 0; return h % 20; }
function avatar(i) { return '<span class="av">' + suspect(i) + '</span>'; }
/* Sabıka fotoğrafı. masked: kişi sahtekâr çıktıysa maskeli çizilir */
function mug(i, name, cls, masked) { return '<span class="mug ' + (cls || '') + '"><span class="wall">' + suspect(i, masked) + '</span><b>' + esc(name) + '</b></span>'; }

/* Dosya: kapağı sola çekilerek ya da dokunarak açılır, tekrar dokununca kapanır */
const FILE_OPEN = 150;
function fileHTML(cat, i, name, sheet) {
  return '<div class="file" id="file" data-a="file" role="button" tabindex="0" aria-expanded="false" aria-label="' + esc(name) + ' için dosyayı aç">' +
    '<span class="tab">' + CATS[cat].emoji + ' ' + esc(cat) + '</span><div class="sheet">' + sheet + '</div>' +
    '<div class="cover"><div class="out">' + mug(i, name) + '<span class="stamp">GİZLİ</span><p>Sadece sen bak.<br>Kapağı sola çek ya da dokun.</p></div><div class="in"></div></div></div>';
}
function sheetHTML(o) {   // o: {imp, word, hints, note}
  if (o.imp) return '<span class="stamp">SAHTEKÂR</span><div class="k" style="margin-top:44px">Gizli kelime</div><span class="redact" role="img" aria-label="Karartılmış"></span>' +
    (o.hints.length ? '<div class="k">' + (o.hints.length > 1 ? 'İpuçların' : 'İpucun') + '</div>' + o.hints.map(h => '<div class="hint">' + esc(h) + '</div>').join('') : '') +
    '<p class="note">Kelimeyi bilmiyorsun. Fark ettirme!</p>';
  return '<div class="k">Gizli kelime</div><div class="typed">' + esc(o.word) + '</div><p class="note">' + (o.note || 'Sahtekâra belli etmeden anlat.') + '</p>';
}
function fileAngle(f, a) { f.style.setProperty('--a', a); f.classList.toggle('peek', a > 0); }
function fileSet(open) {
  const f = $('#file'); if (!f) return;
  f.classList.remove('drag'); f.classList.toggle('open', open); f.setAttribute('aria-expanded', open);
  fileAngle(f, open ? FILE_OPEN : 0); buz(open ? 'card' : 'shut');
  const n = $('#nx'); if (open && n) n.classList.add('on');
}
let drag = null, dragEnd = 0;
A.file = () => { if (Date.now() - dragEnd > 250) fileSet(!$('#file').classList.contains('open')); };
document.addEventListener('pointerdown', e => {
  const f = e.target.closest && e.target.closest('#file'); if (!f || !e.isPrimary) return;
  const from = f.classList.contains('open') ? FILE_OPEN : 0;
  drag = { f, id: e.pointerId, x: e.clientX, from, ang: from, w: f.offsetWidth, on: false };
});
document.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = drag.x - e.clientX;
  if (!drag.on) {
    if (Math.abs(dx) < 8) return;
    drag.on = true; drag.f.classList.add('drag'); try { drag.f.setPointerCapture(e.pointerId); } catch (x) {}
  }
  drag.ang = Math.max(0, Math.min(FILE_OPEN, drag.from + dx / (drag.w * 0.75) * FILE_OPEN));
  fileAngle(drag.f, drag.ang);
});
['pointerup', 'pointercancel'].forEach(t => document.addEventListener(t, e => {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag; drag = null; if (!d.on) return;
  dragEnd = Date.now(); fileSet(d.ang > (d.from ? 100 : 50));
}));
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.id === 'file') { e.preventDefault(); A.file(); } });

function stepRow(t, k, u) {
  const v = k === 'min' && !S.min ? 'Kapalı' : S[k] + (u ? ' ' + u : '');
  return '<div class="row"><b>' + t + '</b><div class="step"><button data-a="step" data-v="-1" data-k="' + k + '" aria-label="' + t + ' azalt">−</button><span aria-live="polite">' + v + '</span><button data-a="step" data-v="1" data-k="' + k + '" aria-label="' + t + ' artır">+</button></div></div>';
}
function togRow(t, s, k) {
  return '<div class="row"><b>' + t + '<small>' + s + '</small></b><button class="tog" data-a="tog" data-v="' + k + '" aria-pressed="' + !!S[k] + '" aria-label="' + t + '"></button></div>';
}
function hintRow() {
  const L = ['Kapalı', 'Zor', 'Normal', 'Kolay'];
  return '<div class="row wrap"><b>Sahtekâra ipucu<small>Kolayda iki net ipucu, zorda tek ve genel bir ipucu</small></b><div class="seg" role="group" aria-label="İpucu">' +
    L.map((l, i) => '<button data-a="hint" data-v="' + i + '" aria-pressed="' + (S.hint === i) + '">' + l + '</button>').join('') + '</div></div>';
}
function catBox() {
  return '<h2>Kategoriler <span>' + S.cats.length + '/' + CAT_NAMES.length + '<button data-a="cats" data-v="1">Hepsi</button><button data-a="cats" data-v="0">Temizle</button></span></h2><div class="cats">' +
    CAT_NAMES.map(k => { const C = CATS[k]; return '<button class="cat" data-a="cat" data-v="' + esc(k) + '" aria-pressed="' + S.cats.includes(k) + '" style="--c:' + C.acc + '"><i aria-hidden="true">' + C.emoji + '</i><span><b>' + esc(k) + '</b><small>' + C.words.length + ' kelime</small></span></button>'; }).join('') + '</div>';
}
const startDock = a => '<div class="dock"><div class="err" role="alert">' + esc(err) + '</div><button class="big" data-a="' + a + '">Oyunu başlat</button></div>';
const LAMP = '<svg viewBox="0 0 120 72" aria-hidden="true"><path d="M60 0v24" stroke="#081c19" stroke-width="4"/><path d="M50 22h20l4 10c20 5 32 17 36 32H10c4-15 16-27 36-32z" fill="#2f7d6b"/><path d="M10 64h100v5H10z" fill="#1d5548"/><ellipse cx="60" cy="68" rx="17" ry="4" fill="#fff0bd"/></svg>';
function ringHTML() { return '<div class="lamp" id="ring">' + LAMP + '<div class="cone"></div><div class="tm" id="tm" role="timer"></div></div>'; }
function drawRing(left, total) {
  const r = $('#ring'); if (!r) return false;
  r.style.setProperty('--f', total ? Math.max(0, left) / total : 0);
  r.classList.toggle('warn', left > 0 && left <= 10); r.classList.toggle('end', left <= 0);
  $('#tm').textContent = left <= 0 ? 'Süre doldu' : fmt(left);
  return true;
}
let tid = 0;
function stopTimer() { clearInterval(tid); tid = 0; }
function scoreList(rows) {
  rows = rows.slice().sort((a, b) => b.p - a.p);
  const max = Math.max(1, ...rows.map(r => r.p));
  return '<ol class="scl">' + rows.map((x, i) =>
    '<li class="sc' + (x.p === max && x.p > 0 ? ' first' : '') + '">' + avatar(x.i) + '<b>' + esc(x.n) + '</b><span class="d">' + (x.d ? '+' + x.d : '') + '</span><span class="p">' + x.p + '</span><span class="bar" style="width:' + (x.p / max * 100) + '%"></span></li>').join('') + '</ol>';
}

/* Ayar eylemleri (tek telefon ve online lobi ortak) */
A.step = (v, el) => {
  const k = el.dataset.k, d = +v; let x = S[k] + d;
  if (k === 'min') x = Math.max(0, Math.min(15, x)); else x = Math.max(1, Math.min(4, x));
  S[k] = x; S.imp = Math.min(S.imp, maxImp(playerCount())); saveSet(); refresh();
};
A.tog = k => { if (['surp', 'under', 'snd'].includes(k)) { S[k] = !S[k]; saveSet(); refresh(); } };
A.hint = v => { S.hint = Math.max(0, Math.min(3, +v)); saveSet(); refresh(); };
A.cat = k => { if (!isCat(k)) return; S.cats = S.cats.includes(k) ? S.cats.filter(x => x !== k) : S.cats.concat(k); err = ''; saveSet(); refresh(); };
A.cats = v => { S.cats = v === '1' ? CAT_NAMES.slice() : []; err = ''; saveSet(); refresh(); };

/* ================= Ana sayfa ================= */
const ICON = {
  phone: '<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="16" height="28" rx="4"/><path d="M15 26h4"/></svg>',
  room: '<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="3" y="11" width="11" height="19" rx="3"/><rect x="20" y="11" width="11" height="19" rx="3"/><path d="M9 5.500c5-3 11-3 16 0"/></svg>',
  back: '<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 9h9l3 4h14v15H4z"/><path d="M13 20h9m-3.500-4l4 4-4 4"/></svg>'
};
/* Teşhis duvarı: el feneri parmağı izler. Beş kişiden biri maskelidir; dokununca kim olduğu söylenir */
let LU = null;
function lineupPeople() {
  LU = { ids: shuffle([...Array(20).keys()]).slice(0, 5), imp: rnd(5) };
  const tall = shuffle([0, 10, 20, 32, 44]);
  return LU.ids.map((p, i) => '<span style="margin-bottom:-' + tall[i] + 'px">' + suspect(p, i === LU.imp, true) + '</span>').join('');
}
function lineupMove(el, x, y) { el.style.setProperty('--x', x + 'px'); el.style.setProperty('--y', y + 'px'); }
function lineupStart() {
  const el = $('#lineup'); if (!el) return;
  let auto = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const at = e => { auto = false; const r = el.getBoundingClientRect(); lineupMove(el, e.clientX - r.left, e.clientY - r.top); return (e.clientX - r.left) / r.width; };
  el.addEventListener('pointermove', at); el.addEventListener('pointerdown', at);
  el.addEventListener('click', e => {
    if (el.querySelector('.stamp')) return;
    const i = Math.max(0, Math.min(4, Math.floor((at(e) - 0.05) / 0.18))), hit = i === LU.imp;
    unlockAudio(); buz('stamp');
    const s = document.createElement('span'); s.className = 'stamp' + (hit ? '' : ' ok'); s.textContent = hit ? 'YAKALANDI!' : 'MASUM'; s.setAttribute('role', 'status');
    el.appendChild(s);
    setTimeout(() => { if (!el.isConnected) return; s.remove(); if (hit) el.querySelector('.ppl').innerHTML = lineupPeople(); }, hit ? 1500 : 800);
  });
  const t0 = performance.now();
  (function sweep(t) {
    if (!auto || !el.isConnected) return;
    const w = el.clientWidth, h = el.clientHeight, a = (t - t0) / 1000;
    lineupMove(el, w * (0.5 - 0.36 * Math.cos(a * 0.7)), h * (0.5 + 0.06 * Math.sin(a * 1.3)));
    requestAnimationFrame(sweep);
  })(t0);
}

function home() {
  curFn = null; theme(); wake(false);
  const live = R && R.phase && Date.now() - R.t < 6 * 3600e3;
  const os = onlineSess();
  const mode = (cls, a, ic, t, d) => '<button class="mode ' + cls + '" data-a="' + a + '">' + ICON[ic] + '<div><b>' + t + '</b><span>' + d + '</span></div></button>';
  render('<div class="hm"><h1 class="ttl">Sahtekâr</h1><p class="tag">Kelimeyi bilmeyeni bul.</p>' +
    '<div class="lineup" id="lineup" role="img" aria-label="Duvar önünde beş şüpheli. Biri maskeli."><div class="nums" aria-hidden="true">190\n180\n170\n160\n150\n140\n130\n120</div><div class="ppl">' + lineupPeople() + '</div><div class="dark"></div></div>' +
    '<p class="cap">Feneri gezdir, maskeliyi görünce dokun.</p>' +
    (live ? mode('first', 'resume', 'back', 'Tura devam et', esc(R.cat) + ', ' + R.names.length + ' oyuncu') : '') +
    (os ? mode('first', 'oresume', 'back', 'Odaya geri dön', esc(os.code) + ', ' + esc(os.name) + (os.admin ? ' (yönetici)' : '')) : '') +
    mode(live || os ? '' : 'first', 'setup', 'phone', 'Tek telefon', 'Telefon elden ele dolaşır, internet gerekmez') +
    mode('', 'online', 'room', 'Online oda', 'Herkes kendi telefonundan kodla katılır') +
    '<div class="foot"><button class="link" data-a="rules">Nasıl oynanır?</button><span>' + CAT_NAMES.length + ' kategoride ' + CAT_NAMES.reduce((a, k) => a + CATS[k].words.length, 0) + ' kelime</span></div></div>');
  lineupStart();
}
A.home = home;
A.rules = () => {
  curFn = null; theme();
  const li = r => '<li><b>' + r[0] + '</b>' + r[1] + '</li>';
  render(backBtn() + '<h1>Nasıl oynanır?</h1><ol class="rules num">' + [
    ['Dosyanı gizlice aç', 'Telefon sırayla dolaşır. Herkes kapağı çekip gizli kelimeyi görür. Sahtekârın kelimesi karartılmıştır; o yalnızca kategoriyi ve ayara göre ipucunu görür.'],
    ['Sırayla konuşun', 'Kelimeyle ilgili tek bir şey söyleyin. Çok açık olursa sahtekâr anlar, çok belirsiz olursa şüpheli görünürsün.'],
    ['Oylayın', 'Süre bitince tartışıp en şüpheli kişiyi seçin. Seçtiğiniz kişi masumsa sahtekâr kazanır.'],
    ['Son şans', 'Yakalanan sahtekâr kelimeyi şıklar arasından tahmin eder. Bilirse yine kazanır.']
  ].map(li).join('') + '</ol><h2>Ek kurallar</h2><ul class="rules">' + [
    ['Gizli sahtekâr', 'Sahtekâr benzer bir kelime görür ve sahtekâr olduğunu bilmez. Yakalanırsa masumlar kazanır.'],
    ['Sürpriz tur', 'Bazı turlarda hiç sahtekâr olmaz. Birini boş yere suçlarsanız o kişi 2 puan alır.'],
    ['Puan', 'Sahtekâr kazanırsa 2 puan alır. Masumlar kazanırsa her masum 1 puan alır.']
  ].map(li).join('') + '</ul><button class="big" data-a="home">Anladım</button>', { back: home });
};

/* ================= Kurulum ================= */
function setup(keep) {
  theme(); wake(false);
  const n = S.players.length;
  const players = S.players.map((p, i) =>
    '<div class="pl">' + avatar(i) + '<input data-in="pname" data-i="' + i + '" maxlength="14" autocomplete="off" enterkeyhint="done" placeholder="Oyuncu ' + (i + 1) + '" value="' + esc(p) + '" aria-label="Oyuncu ' + (i + 1) + ' adı">' +
    (n > 3 ? '<button class="x" data-a="pdel" data-v="' + i + '" aria-label="Oyuncu ' + (i + 1) + ' çıkar">×</button>' : '') + '</div>').join('') +
    (n < 20 ? '<button class="add" data-a="padd">+ Oyuncu ekle</button>' : '');
  const hasScore = Object.keys(score.pts).length > 0;
  render(backBtn() + '<h1>Yeni dosya</h1>' +
    '<div class="split"><div><h2>Oyuncular <span>' + n + ' kişi</span></h2>' + players +
    '<h2>Ayarlar</h2>' + stepRow('Sahtekâr sayısı', 'imp', '') + stepRow('Tartışma süresi', 'min', 'dk') +
    (S.under ? '' : hintRow()) +
    togRow('Gizli sahtekâr', 'Sahtekâr benzer bir kelime görür, sahtekâr olduğunu bilmez', 'under') +
    togRow('Sürpriz tur', 'Bazen hiç sahtekâr olmaz', 'surp') + togRow('Ses ve titreşim', 'Dosya, süre ve sonuçta', 'snd') +
    (hasScore ? '<button class="mini" style="width:100%;margin-top:18px" data-a="scores">Skor tablosu (' + score.rounds + ' tur)</button>' : '') +
    '</div><div>' + catBox() + '</div></div>' + startDock('start'), { wide: true, keep, back: home });
}
A.setup = () => show(setup);
INPUT.pname = el => { S.players[+el.dataset.i] = el.value.slice(0, 14); saveSet(); };
A.padd = () => {
  if (S.players.length >= 20) return;
  S.players.push(''); saveSet(); setup(true);
  const ins = document.querySelectorAll('.pl input'); if (ins.length) ins[ins.length - 1].focus();
};
A.pdel = v => { if (S.players.length <= 3) return; S.players.splice(+v, 1); S.imp = Math.min(S.imp, maxImp(S.players.length)); saveSet(); setup(true); };

function cleanNames() {
  const seen = {};
  return S.players.map((p, i) => {
    let n = p.trim() || 'Oyuncu ' + (i + 1), k = n, j = 2;
    while (seen[k.toLocaleLowerCase('tr')]) k = n + ' ' + j++;
    seen[k.toLocaleLowerCase('tr')] = 1; return k;
  });
}

/* ================= Tur ================= */
A.start = startRound;
function startRound() {
  if (!S.cats.length) { err = 'En az bir kategori seç.'; return show(setup); }
  err = '';
  const names = cleanNames(), n = names.length;
  const pool = [];
  S.cats.forEach(k => CATS[k].words.forEach(x => pool.push([k, x.w])));
  let fresh = pool.filter(p => !used[p[0] + '|' + p[1]]);
  if (!fresh.length) { S.cats.forEach(k => CATS[k].words.forEach(x => { delete used[k + '|' + x.w]; })); fresh = pool; }
  const [cat, word] = pick(fresh);
  used[cat + '|' + word] = 1; store.set('sk_used', used);
  const imps = (S.surp && Math.random() < 0.2) ? [] : shuffle([...Array(n).keys()]).slice(0, Math.min(S.imp, maxImp(n)));
  R = {
    t: Date.now(), names, cat, word, imps, under: S.under, surp: S.surp,
    hints: S.under ? [] : hintsFor(cat, word, S.hint), alt: S.under ? similarWord(cat, word) : null,
    i: 0, start: rnd(n), phase: 'pass', min: S.min, timer: { run: false, left: S.min * 60, end: 0 },
    choice: null, outcome: null, guess: null, applied: false, no: score.rounds + 1
  };
  saveRound(); go();
}
A.resume = () => { if (R) { if (R.phase === 'sus') R.phase = 'vote'; go(); } };
function go() {
  theme(R.cat);
  const f = { pass, play, vote, accused, guess, result }[R.phase] || pass;
  curFn = null; wake(R.phase !== 'result'); f();
}
function phase(p) { R.phase = p; saveRound(); go(); }
async function quit() {
  if (await ask('Tur iptal edilsin mi? Bu turun puanı yazılmaz.', 'Turu iptal et', 'Devam et')) { R = null; saveRound(); show(setup); }
}
const pillTop = () => '<div class="topbar">' + backBtn() + '<span class="pill">Tur ' + R.no + '</span></div>';

function pass() {
  const i = R.i, last = i === R.names.length - 1, imp = R.imps.includes(i);
  const sheet = sheetHTML(imp && !R.under ? { imp: 1, hints: R.hints } : { word: imp ? R.alt : R.word, note: R.under ? 'Aranızda farklı kelimeyi gören biri var. O sen olabilirsin!' : '' });
  render(pillTop() + '<div class="center"><div class="who">Telefonu ver</div><div class="name" style="margin:0">' + esc(R.names[i]) + '</div>' + fileHTML(R.cat, i, R.names[i], sheet) +
    '<button class="big" id="nx" data-a="next">' + (last ? 'Kapat ve oyuna geç' : 'Kapat, sıradaki: ' + esc(R.names[i + 1])) + '</button></div>', { back: quit });
}
A.next = () => { R.i++; if (R.i >= R.names.length) phase('play'); else { saveRound(); pass(); } };

function play() {
  const T = R.timer, total = R.min * 60;
  const ctl = !R.min ? '' : '<div class="btns">' +
    (T.run ? '<button class="big alt" data-a="tpause">Duraklat</button>' : (T.left > 0 ? '<button class="big alt" data-a="tstart">' + (T.left < total ? 'Devam et' : 'Süreyi başlat') + '</button>' : '')) +
    (T.left < total || T.run ? '<button class="big ghost" data-a="treset">Baştan al</button>' : '') + '</div>';
  render(pillTop() + '<div class="center">' + (R.min ? ringHTML() : '') + '<div class="first1">' + avatar(R.start) + '<div><div class="who">İlk konuşan</div><div class="name">' + esc(R.names[R.start]) + '</div></div></div>' +
    '<p class="sub">Sırayla kelimeyle ilgili tek bir şey söyleyin, sonra en şüpheliyi oylayın.</p>' + ctl +
    '<button class="big" data-a="tovote">Oylamaya geç</button></div>', { back: quit });
  if (R.min) runLocalTimer();
}
function timerLeft() { const T = R.timer; return T.run ? Math.max(0, Math.ceil((T.end - Date.now()) / 1000)) : T.left; }
function runLocalTimer() {
  stopTimer(); let last = -1;
  const step = () => {
    if (!R || R.phase !== 'play') return stopTimer();
    const left = timerLeft();
    if (!drawRing(left, R.min * 60)) return stopTimer();
    if (R.timer.run && left !== last) {
      if (left > 0 && left <= 5) buz('tick');
      if (left <= 0) { R.timer.run = false; R.timer.left = 0; saveRound(); buz('end'); stopTimer(); play(); return; }
    }
    last = left;
  };
  step(); if (R.timer.run) tid = setInterval(step, 250);
}
A.tstart = () => { R.timer.run = true; R.timer.end = Date.now() + R.timer.left * 1000; saveRound(); play(); };
A.tpause = () => { R.timer.left = timerLeft(); R.timer.run = false; saveRound(); play(); };
A.treset = () => { R.timer = { run: false, left: R.min * 60, end: 0 }; saveRound(); play(); };
A.tovote = () => { if (R.timer.run) { R.timer.left = timerLeft(); R.timer.run = false; } phase('vote'); };

function vote() {
  render(pillTop() + '<h1>Kimi seçtiniz?</h1><p class="sub">Tartışın, oylayın ve en çok oyu alan kişiye dokunun.</p><div class="vote">' +
    R.names.map((n, i) => '<button class="mug" data-a="pickv" data-v="' + i + '"><span class="wall">' + suspect(i) + '</span><b>' + esc(n) + '</b></button>').join('') +
    (R.surp ? '<button class="mug none" data-a="pickv" data-v="-1">Sahtekâr yok</button>' : '') +
    '</div>', { back: () => phase('play') });
}
A.pickv = async v => {
  const c = +v;
  const q = c < 0 ? 'Bu turda sahtekâr olmadığına karar verdiniz. Emin misiniz?' : R.names[c] + ' seçiliyor. Emin misiniz?';
  if (!(await ask(q, 'Evet, açıkla', 'Vazgeç'))) return;
  R.choice = c; saveRound();
  if (c < 0) return finish(R.imps.length ? 'imp-none' : 'crew-none');
  R.phase = 'sus'; saveRound();
  render('<div class="center sus">' + mug(c, R.names[c], 'xl') + '<div class="who dots" style="margin-top:22px;font-size:22px">Sahtekâr mı</div></div>', { back: null });
  buz('drum'); setTimeout(() => { if (R && R.phase === 'sus') phase('accused'); }, 2100);
};
function accused() {
  const c = R.choice, imp = R.imps.includes(c);
  let next;
  if (!R.imps.length) next = '<button class="big" data-a="fin" data-v="fooled">Sonucu gör</button>';
  else if (!imp) next = '<p class="sub" style="margin-top:14px">Masum birini seçtiniz!</p><button class="big" data-a="fin" data-v="imp-wrong">Sonucu gör</button>';
  else if (R.under) next = '<p class="sub" style="margin-top:14px">Gizli sahtekâr yakalandı!</p><button class="big" data-a="fin" data-v="crew-caught">Sonucu gör</button>';
  else next = '<p class="sub" style="margin-top:14px">Ama son bir şansı var: kelimeyi tahmin ederse yine kazanır.</p><button class="big" data-a="toguess">Son şans: kelimeyi tahmin et</button><p class="sub" style="margin-top:10px">Telefonu sahtekâra verin.</p>';
  render('<div class="center">' + mug(c, R.names[c], 'xl', imp) +
    '<div><span class="stamp on' + (imp ? '' : ' ok') + '">' + (imp ? 'SAHTEKÂR' : 'MASUM') + '</span></div>' + next + '</div>', { back: null });
  buz('stamp'); imp ? buz('win') : buz('lose');
}
A.fin = v => finish(v);
A.toguess = () => { R.opts = R.opts || guessOptions(R.cat, R.word); phase('guess'); };
function guess() {
  const c = R.choice;
  render('<div class="center"><div class="who">' + esc(R.names[c]) + ', telefon sende</div><h1 style="margin:6px 0">Kelime hangisiydi?</h1><p class="sub">Kategori: ' + esc(R.cat) + '</p><div class="opts">' +
    R.opts.map(w => '<button data-a="guessw" data-v="' + esc(w) + '">' + esc(w) + '</button>').join('') + '</div></div>', { back: null });
}
A.guessw = w => { R.guess = w; finish(w === R.word ? 'imp-guess' : 'crew-guess'); };

function finish(outcome) {
  R.outcome = outcome;
  if (!R.applied) {
    const d = {};
    const impWin = outcome.startsWith('imp');
    R.names.forEach((n, i) => {
      const imp = R.imps.includes(i);
      let p = 0;
      if (outcome === 'fooled') p = i === R.choice ? 2 : 0;
      else if (impWin) p = imp ? 2 : 0;
      else p = imp ? 0 : 1;
      d[n] = p; score.pts[n] = (score.pts[n] || 0) + p;
    });
    score.last = d; score.rounds++; R.applied = true; saveScore();
  }
  R.phase = 'result'; saveRound(); go();
  buz('news'); buz(outcome.startsWith('crew') ? 'win' : 'lose');
}
function newsHTML(title, text, pics, word, extra, no) {
  return '<div class="news"><div class="head"><b>Sahtekâr Postası</b><span>' + (no ? 'Tur ' + no : 'Son baskı') + '</span></div><h1>' + esc(title) + '</h1><div class="body' + (pics.length > 1 ? ' multi' : '') + '">' +
    (pics.length ? '<div class="pics">' + pics.join('') + '</div>' : '') + '<div style="flex:1;min-width:0"><p>' + esc(text) + '</p><div class="word"><small>Gizli kelime</small><b>' + esc(word) + '</b>' +
    (extra ? '<small style="margin-top:8px">Sahtekârın kelimesi</small><b>' + esc(extra) + '</b>' : '') + '</div></div></div></div>';
}
function result() {
  const T = {
    'imp-wrong': ['Sahtekâr kaçtı!', (R.names[R.choice] || '') + ' boşuna suçlandı. Turu sahtekâr kazandı.'],
    'imp-none': ['Sahtekâr aramızdaymış!', '“Sahtekâr yok” dediniz ama vardı. Turu sahtekâr kazandı.'],
    'imp-guess': ['Yakalandı ama kelimeyi bildi!', 'Son şansını kullandı ve turu sahtekâr kazandı.'],
    'crew-guess': ['Sahtekâr yakalandı!', 'Kelimeyi bilemedi' + (R.guess ? ', “' + R.guess + '” dedi' : '') + '. Turu masumlar kazandı.'],
    'crew-caught': ['Gizli sahtekâr yakalandı!', 'Benzer kelime onu ele verdi. Turu masumlar kazandı.'],
    'crew-none': ['Masada sahtekâr yokmuş!', 'Oyuna gelmediniz. Turu masumlar kazandı.'],
    'fooled': ['Ortada sahtekâr yoktu!', (R.names[R.choice] || '') + ' boşuna suçlandı ve teselli olarak 2 puan aldı.']
  }[R.outcome] || ['Tur bitti', ''];
  render('<div class="center">' + newsHTML(T[0], T[1], R.imps.map(i => mug(i, R.names[i], '', true)), R.word, R.under && R.alt, R.no) +
    '<button class="big" style="margin-top:28px" data-a="start">Yeni tur</button><div class="btns"><button class="big alt" data-a="scores">Skorlar</button><button class="big alt" data-a="setup">Ayarlar</button></div></div>', { back: () => show(setup) });
}

/* ================= Skor ================= */
function scores() {
  theme(R && R.cat); wake(false);
  const names = cleanNames();
  const rows = names.map((n, i) => ({ n, i, p: score.pts[n] || 0, d: score.last[n] || 0 }));
  render(backBtn() + '<h1>Skor tablosu</h1><p class="sub">' + score.rounds + ' tur oynandı</p>' + scoreList(rows) +
    '<button class="big" data-a="start">Yeni tur</button><button class="big alt" data-a="setup">Ayarlar</button>' +
    '<button class="link" style="width:100%;margin-top:10px" data-a="sreset">Puanları sıfırla</button>', { back: () => show(setup) });
}
A.scores = () => { curFn = null; scores(); };
A.sreset = async () => { if (await ask('Tüm puanlar sıfırlansın mı?', 'Sıfırla')) { score = { pts: {}, last: {}, rounds: 0 }; saveScore(); scores(); } };

/* ================= Online mod (isteğe bağlı yüklenir) ================= */
function onlineSess() {
  const x = store.get('sk_sess', null);
  return x && x.code && Date.now() - x.t < 3 * 3600e3 ? x : null;
}
let onlineLoad = null;
async function withOnline(fn) {
  if (!onlineLoad) onlineLoad = loadScript('online.js');
  try { await onlineLoad; fn(); }
  catch (e) {
    onlineLoad = null; home();
    toast(navigator.onLine === false ? 'Online mod için internet gerekli.' : 'Online mod yüklenemedi. Tekrar dene.');
  }
}
A.online = () => withOnline(() => omenu());
A.oresume = () => withOnline(() => back2());

/* ================= Başlat ================= */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
(function boot() {
  if (/[?&]oda=/.test(location.search)) return A.online();
  const os = onlineSess();
  if (os && Date.now() - os.t < 600000) return A.oresume();
  home();
})();
