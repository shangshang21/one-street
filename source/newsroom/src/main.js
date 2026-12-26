import * as THREE from 'three';
import { Engine } from './engine.js';
import { Street } from './street.js';
import { Sieve } from './sieve.js';
import { Table } from './table.js';
import { Press, slam } from './press.js';
import { Depart, DT } from './depart.js';
import { City, QT } from './city.js';
import { Spread, HTML } from './spread.js';
import { Verify } from './verify.js';
import { Score, Player, USED, rack } from './sound.js';
import { ST } from './stations.js';
import { clamp, seg, ss } from './rig.js';

const Q = new URLSearchParams(location.search), $ = (s) => document.querySelector(s), root = document.documentElement;
const still = Q.has('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- 页面 ----------
const phr = (t) => t.replace(/[^、，。？]+[、，。？]?/g, (m) => `<span>${m}</span>`);
const main = $('main'), nav = $('nav');
for (const s of ST) {
  const el = document.createElement('section'); el.id = 's' + s.id; el.className = 'stage'; el.style.setProperty('--n', still ? s.pose.length * 1.1 : s.len); el.setAttribute('aria-label', s.alt);
  el.innerHTML = s.id === 8 ? HTML : `<div class="cap cap${s.id}">${s.id === 0 ? '<h1>' : '<p>'}${phr(s.cap)}${s.id === 0 ? '</h1>' : '</p>'}</div>`;
  main.append(el); s.el = el; const a = document.createElement('a'); a.href = '#s' + s.id; a.setAttribute('aria-label', '第 ' + s.id + ' 站：' + s.cap); a.innerHTML = '<i></i>'; nav.append(a); s.a = a;
}
$('main').insertAdjacentHTML('beforeend', '<div class="hint" aria-hidden="true"><svg viewBox="0 0 40 60"><path d="M20 4 C18 20 22 34 20 52 M8 40 C13 45 17 50 20 54 C24 49 28 45 33 41"/></svg></div>');

let vh = innerHeight, vw = innerWidth, tops = [];
const measure = () => { const H = main.offsetHeight; tops = ST.map(s => s.el.offsetHeight ? s.el.offsetTop : H); tops.push(H); const sp = $('.spread'); sp.style.top = Math.min(0, innerHeight - sp.offsetHeight) + 'px'; };

// ---------- 声音开关：默认关，打开才下载 ----------
let score = null, player = null, sndOn = false; const sb = $('#snd');
sb.addEventListener('click', async () => {
  sndOn = !sndOn; sb.setAttribute('aria-pressed', sndOn); const lab = sb.querySelector('b');
  if (sndOn && !player) { player = new Player(); lab.textContent = '取声音'; try { await player.start(); } catch { player = null; sndOn = false; sb.setAttribute('aria-pressed', false); lab.textContent = '没取到'; return; } }
  lab.textContent = sndOn ? '有声' : '静音'; player.set(sndOn); score = sndOn ? new Score(player) : null;
});
document.addEventListener('visibilitychange', () => { if (player?.c && sndOn) document.hidden ? player.c.suspend() : player.c.resume(); });

// ---------- 画面 ----------
let E, st, cam, cur = -1, dprMax, dpr;
// 画不了三维：九张静帧加原来的字，话照样讲完
const fail = () => { if (root.classList.contains('flat')) return; root.classList.add('flat'); frozen = true; release(); for (const s of ST) if (s.id < 8) s.el.insertAdjacentHTML('afterbegin', `<img src="stills/${s.id}.jpg" alt="${s.alt}" width="1280" height="800" loading="lazy">`); else s.el.querySelector('.fig').innerHTML = `<img src="stills/8.jpg" alt="" width="640" height="720" loading="lazy">`; root.dataset.tone = 'ink'; window.__ready = 'flat'; };
const touch = matchMedia('(pointer: coarse)').matches || Math.min(vw, vh) < 600;

function resize(force) {
  const w = innerWidth, h = Math.max(innerHeight, $('#c').clientHeight || 0); if (!force && w === vw && Math.abs(h - vh) < 130) return;
  vw = w; vh = h; E.size(w, h, dpr); cam.aspect = w / h; measure();
}
const layout = () => vw / vh > .82 ? 'wide' : 'tall';

// 唯一的进度：滚动位置，折成“第几站、站内 0 到 1”
function where(y) {
  let i = 0; const n = root.classList.contains('held') ? 6 : 8; while (i < n && y >= tops[i + 1]) i++;
  const s = ST[i], h = tops[i + 1] - tops[i];
  return [i, clamp((y - tops[i]) / h)];
}
// 站内进度。九站首尾相接，直接剪过去
const span = (i, y) => clamp((y - tops[i]) / Math.max(1, tops[i + 1] - tops[i]));
const yOf = (i, p) => tops[i] + (tops[i + 1] - tops[i]) * p;

let P = null, t0 = performance.now(), last = t0, frozen = null, drawT = 0;
const make = [0, 0, () => new Sieve(E, touch), () => new Verify(E), () => new Table(E), () => new Press(E), () => new Depart(E), () => new City(E, touch), () => new Spread(E)], sc = [];
const scene = (i) => sc[i] ||= make[i] && make[i]();
const draw = (s) => { E.r.setClearColor(s.bg ?? 0x10262A, 1); E.r.info.reset(); E.r.setRenderTarget(null); E.r.clear(); E.r.render(s.scene, cam); };
function show(i, p, t, L) {
  const u = E.u;
  if (i <= 1) {
    const a = i ? 1 : p, b = i ? Math.max(1e-4, p) : 0, d = still ? 1 : clamp(Math.max(drawT / 6.2, a / .09));
    if (street !== 0) { street = 0; u.uShadowOn.value = 1; st.key = ''; u.uLineA.value = 1; }
    u.uDraw.value = d < 1 ? 1 - Math.pow(1 - d, 1.15) : 1; u.uDrawn.value = d; u.uHullShow.value = d; st.update(cam, a, b, t, L, still); draw(st);
  } else { street = 1; const s = scene(i); if (s) { s.update(cam, p, t, L, still, i === 6 ? { k: pullK(t), auto: pull.auto } : undefined); draw(s); if (i === 6) grip(s, p, pullK(t)); } }
}
let street = 0, fixed = false;
// ---------- 第 6 站的拉杆 ----------
// 没拉之前，后面两站不存在，页面就到这儿为止；拉了（或 8 秒没人动，主编来拉），路才接着往下。
const pull = { on: false, at: 0, auto: false, k: null }, PULL = 5.2; let idle = 0, honk = 0;
const pullK = (t) => pull.k ?? (pull.on ? still ? 1 : clamp((t - pull.at) / PULL) : 0);
function release(anim, auto) { if (pull.on) return; pull.on = true; pull.auto = !!auto; pull.at = anim ? clock() : -99; root.classList.remove('held'); measure(); btn.setAttribute('aria-pressed', 'true'); if (anim) { score?.pull(auto, clock()); say(auto ? '主编替你拉了。车开走了，往下还有两站。' : '车开走了，往下还有两站。'); } }
const clock = () => (performance.now() - t0) / 1000, say = (x) => { $('#say').textContent = x; };
const btn = document.createElement('button'); btn.type = 'button'; btn.id = 'lever'; btn.innerHTML = '<span>拉一下<svg viewBox="0 0 24 34" aria-hidden="true"><path d="M12 2C11 12 13 20 12 31M4 22C7 25 10 28 12 31C14 28 17 25 21 21"/></svg></span>'; btn.setAttribute('aria-pressed', 'false'); ST[6].el.append(btn); btn.addEventListener('click', () => release(true));
const gv = new THREE.Vector3();
function grip(s, p, k) { const v = gv.copy(s.hand).project(cam); btn.style.transform = `translate(${((v.x + 1) / 2 * vw).toFixed(1)}px,${((1 - v.y) / 2 * vh).toFixed(1)}px)`; btn.classList.toggle('on', p > DT.wait - .02 && !k && !still); }
function waiting(dt, y) { // 到了门口、车响着、没人动
  const [i, p] = where(y); if (pull.on || i !== 6 || p < DT.wait) { idle = 0; honk = 0; return; } idle += dt; if (idle > 4.2 && honk < 1) { honk = 1; score?.now('horn', .8, clock()); } if (idle > 8) release(true, true); }
for (const e of ['wheel', 'touchstart', 'pointermove', 'keydown']) addEventListener(e, () => { idle = Math.min(idle, 0); }, { passive: true });
const slamAt = (y, t) => { const [i] = where(y); return slam.step(i, span(4, y), span(5, y), t); };
const state = (y, d, t) => { const [i] = where(y), p = ST.map((_, k) => span(k, y)); if (t !== undefined) slamAt(y, t); if (i === 5) p[5] = slam.pe; return { p, on: i, slam: slam.dt, black: slam.black !== null && slam.dt < 0, d: clamp(Math.max(d, span(0, y) / .09)) }; };
function frame(y, t, dt) {
  E.u.uTime.value = t; E.u.uFrame.value = (still ? 0 : Math.floor(t * 8)) % 3; // 三张来回换，一秒八次
  let [i, p] = where(y); if (still && !fixed) { const q = ST[i].pose; p = q[Math.min(q.length - 1, p * q.length | 0)]; t = 3; const k = i + '|' + p + '|' + vw + '|' + vh; if (k === held) return; held = k; } // 关掉动画：一站停几格，不沸腾
  if (!fixed) slamAt(y, t); if (i === 5 && !fixed && !still) p = slam.pe;
  if (i !== 6) btn.classList.remove('on');
  show(i, p, t, layout()); if (score) score.update(state(y, drawT / 6.2), t); dom(y, p);
}
let held = '';
// 每站那句话：什么时候出来、什么时候收
const CAP = { 7: [.05, .07, 2, 3], 6: [.54, .60, 2, 3], 5: [.19, .23, .90, .94], 4: [.12, .16, .92, .95], 0: [.90, .95, 2, 3], 1: [.22, .28, .40, .44], 2: [.10, .16, .78, .84], 3: [.30, .35, .97, 1] };
function dom(y, pq) {
  const [n] = where(Math.min(y + (still ? 0 : vh * .5), tops[9] - 1)), [i, p0] = where(y), p = still ? pq : i === 5 && !fixed ? slam.pe : p0;
  if (cur !== n) { ST[cur]?.a.removeAttribute('aria-current'); ST[n].a.setAttribute('aria-current', 'true'); cur = n; }
  for (const k in CAP) { const c = CAP[k], e = ST[k].cap$ ||= ST[k].el.querySelector('.cap'); if (!e) continue; const v = still ? +(+k === i) : +k === i ? ss(p, c[0], c[1]) * (1 - ss(p, c[2], c[3])) : +k === 0 && i === 1 ? 1 - ss(p, .02, .08) : 0; e.style.opacity = v.toFixed(3); e.style.visibility = v < .01 ? 'hidden' : 'visible'; }
  if (i === 7) { const e = ST[7].span$ ||= ST[7].el.querySelectorAll('.cap span'); [.05, .10, .40, .80, QT.hit + .012].forEach((q, n) => { e[n].style.opacity = ss(p, q, q + .02).toFixed(3); }); }   // 一句一句出
  { const v = i === 8 ? '' : '0', q = ST[8].sp$ ||= $('.spread'); if (q.style.opacity !== v) q.style.opacity = v; }
  if (i === 8) { const e = ST[8].in$ ||= ST[8].el.querySelectorAll('header,h2 span,li'); e.forEach((x, n) => { const v = still ? 1 : ss(p, .36 + n * .038, .42 + n * .038); x.style.opacity = v.toFixed(3); x.style.visibility = v < .02 ? 'hidden' : 'visible'; x.style.transform = v < 1 ? `translateY(${((1 - v) * 14).toFixed(1)}px)` : ''; }); }
  root.dataset.tone = i === 8 ? 'chip' : i === 0 ? (p < .72 ? 'ink' : 'chalk') : i === 1 && p < .14 ? 'chalk' : 'chip';
  root.classList.toggle('started', y > vh * .06);
}

// 后面的站趁空备好：建模型、过一遍着色器，同一拍里马上被正式那一帧盖掉。人停住了就备，不停的话走到半路也得备
let calm = 0;
function ahead(dt, v) {
  const [i, p] = where(P); let n = -1; for (let k = 2; k <= Math.min(root.classList.contains('held') ? 7 : 8, i + 2); k++) if (!sc[k]) { n = k; break; } if (n < 0) return;
  calm = v < 1 ? calm + dt : 0; if (calm < .35 && !(n <= i + 1 && p > .3)) return; calm = 0;
  const s = scene(n), L = layout(); for (const q of ST[n].pose) { s.update(cam, q, 1, L, true, { k: 0 }); draw(s); } held = '';
}
function loop(now) {
  requestAnimationFrame(loop); if (frozen) return;
  const dt = Math.min(.1, (now - last) / 1000); last = now; drawT += dt;
  const y = scrollY; P = P === null || still ? y : Math.abs(y - P) > vh * 6 ? y : P + (y - P) * (1 - Math.exp(-dt * 7)); if (Math.abs(y - P) < .3) P = y;
  if (cur >= 0) ahead(dt, Math.abs(y - P)); frame(P, (now - t0) / 1000, dt); waiting(dt, P); fps(dt);
}
// 跑不动就先降像素比，再降描边
let acc = 0, cnt = 0, bad = 0;
function fps(dt) { acc += dt; if (++cnt < 45) return; const f = cnt / acc; window.__fps = f; acc = cnt = 0; if (document.hidden) return; if (f < 42) bad++; else bad = Math.max(0, bad - .5); if (bad >= 2 && dpr > 1) { dpr = Math.max(1, dpr - .25); E.size(vw, vh, dpr); bad = 0; } else if (bad >= 3) { E.u.uHullPx.value = 0.001; bad = 0; } }

async function boot() {
  try { const c = document.createElement('canvas'); if (Q.has('flat') || !c.getContext('webgl2')) return fail(); } catch { return fail(); }
  await Promise.all([document.fonts.load('40px Bao', '报馆'), document.fonts.load('40px Shou', '热搜'), document.fonts.load('800 24px Song', '报馆')]).catch(() => {});
  dprMax = dpr = +(Q.get('dpr') || Math.min(devicePixelRatio || 1, touch ? 1.75 : 2));
  $('#c').addEventListener('webglcontextlost', () => fail());
  E = new Engine($('#c')); cam = new THREE.PerspectiveCamera(30, 1, 1, 220);
  st = new Street(E, touch); resize(true);
  // 预热：开场是张白纸，趁还没落笔，把三站的着色器和贴图都先过一遍，后面滚动就不卡
  { const L = layout(), go = (sc) => { E.r.clear(); E.r.render(sc, cam); }; // 直接画在画布上，管线状态才跟正式的一样；同一拍里会被第一帧盖掉
    st.update(cam, 1, .3, 1, L, still); go(st.scene); st.big.visible = true; go(st.scene); st.update(cam, 1, 0, 1, L, still); st.first.visible = true; go(st.scene); st.key = '';
for (const i of [2, 3]) { // 后面几站等有空再备
      const s = scene(i); s.update(cam, .5, 1, L); go(s.scene); s.update(cam, .74, 1, L); go(s.scene); } E.u.uShadowOn.value = 1; frame(scrollY, 0, 0); E.r.getContext().finish(); }
  // 定点复现：?s=站&p=站内进度&t=秒，画面停住
  const goto = (i, p, t = 3) => { frozen = fixed = true; slam.set(t, Q.has('hit') ? +Q.get('hit') : i === 5 && p < .01 ? null : 9); if (i > 6) release(); if (Q.has('pull')) pull.k = +Q.get('pull'); const y = yOf(i, Math.min(p, .99999)); root.style.scrollBehavior = 'auto'; scrollTo(0, y); drawT = Q.has('draw') ? +Q.get('draw') * 6.2 : 99; frame(y, t, 0); };
  window.__bao = { rack, slam, Score, USED, rec: (y, t, d) => { frozen = true; fixed = false; root.style.scrollBehavior = 'auto'; scrollTo(0, y); drawT = d * 6.2; frame(y, t, 0); }, state, pullAt: (t) => { release(); Object.assign(pull, { on: true, at: t, k: null, auto: false }); }, pull: (k, auto) => { release(); pull.k = k; pull.auto = !!auto; }, setScore: (x) => { score = x; },  goto, play: () => { frozen = null; fixed = false; }, E, info: () => ({ ...E.r.info.render, dpr, fps: window.__fps }), tops: () => tops, yOf, draw: (d) => { drawT = d * 6.2; }, frame: (y, t, d = 99) => { frozen = true; drawT = d; frame(y, t, 0); } };
  if (Q.has('s')) { goto(+Q.get('s'), +(Q.get('p') || 0), +(Q.get('t') || 3)); if (!Q.has('t') && Q.has('live')) { frozen = null; fixed = false; } }
  else drawT = 0;
  addEventListener('resize', () => resize()); document.fonts.ready.then(measure);
  window.__ready = 'ok'; t0 = last = performance.now(); requestAnimationFrame(loop);
}
addEventListener('keydown', (e) => { // 左右键一站一站走
  if (e.altKey || e.metaKey || e.ctrlKey || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
  const [i] = where(scrollY + 4), j = clamp(i + (e.key === 'ArrowRight' ? 1 : -1), 0, 8); e.preventDefault(); if (j > 6) release(); ST[j].el.scrollIntoView({ behavior: 'auto' });
});
for (const j of [7, 8]) ST[j].a.addEventListener('click', () => release());
if (/^#s[78]$/.test(location.hash) || still) release(); else root.classList.add('held');
measure(); boot();
