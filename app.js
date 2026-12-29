/* Flexforge app logic. Content (exercises, programme, goals, modules) lives in library.js. */
{
'use strict';

/* ---------- small helpers ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const pad = n => String(n).padStart(2, '0');
const keyOf = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const dateOf = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = dateOf(k); d.setDate(d.getDate() + n); return keyOf(d); };
const daysBetween = (a, b) => Math.round((dateOf(b) - dateOf(a)) / 864e5);
const todayKey = () => keyOf(new Date());
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const nice = k => { const d = dateOf(k); return `${d.getDate()} ${MON[d.getMonth()]}`; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r5 = v => Math.max(5, Math.round(v / 5) * 5);
const fmtT = s => s >= 60 ? Math.floor(s / 60) + ':' + pad(s % 60) : String(s);
const ICON = {
  chev: '<svg class="chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  left: '<svg class="i" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  right: '<svg class="i" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  set: '<svg class="i" viewBox="0 0 24 24"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  more: '<svg class="i" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>',
  bell: '<svg class="i" viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/></svg>',
  glove: '<svg class="i" viewBox="0 0 24 24"><path d="M7 10V7a4 4 0 0 1 8 0v1h1a3 3 0 0 1 3 3v3a6 6 0 0 1-6 6H10a3 3 0 0 1-3-3z"/><path d="M7 14h6"/></svg>',
  scale: '<svg class="i" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="4"/><path d="M9 9a4 4 0 0 1 6 0l-3 3"/></svg>',
  book: '<svg class="i" viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
  belt: '<svg class="i" viewBox="0 0 24 24"><path d="M3 10h18v4H3zM10 14l-2 6M14 14l2 6"/></svg>',
  gear: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/></svg>',
  close: '<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
  prev: '<svg viewBox="0 0 24 24"><path d="M6 5h2v14H6zM20 5L9 12l11 7z"/></svg>',
  skip: '<svg viewBox="0 0 24 24"><path d="M16 5h2v14h-2zM4 5l11 7-11 7z"/></svg>',
  snd: '<svg class="i" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
  mute: '<svg class="i" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>',
  target: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>',
  ruler: '<svg class="i" viewBox="0 0 24 24"><rect x="2" y="8" width="20" height="8" rx="2"/><path d="M6 8v3M10 8v4M14 8v3M18 8v4"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5z"/></svg>'
};
const toast = msg => { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2400); };

/* ---------- library ---------- */
function parseCSV(text) {
  const rows = []; let row = [], cur = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); if (row.some(v => v.trim())) rows.push(row); row = []; cur = ''; }
    else cur += c;
  }
  row.push(cur); if (row.some(v => v.trim())) rows.push(row);
  return rows;
}
const EX = (() => {
  const rows = parseCSV(EXERCISES_CSV.trim()), head = rows.shift().map(h => h.trim());
  return rows.map(r => {
    const o = {}; head.forEach((h, i) => o[h] = (r[i] || '').trim());
    return { id: o.id, name: o.name, cat: o.category, mus: o.muscles, type: o.type || 'reps', sets: +o.sets || 1, reps: +o.reps || 0, hold: +o.hold || 0,
      side: o.side === '1', alt: o.side === '2', level: +o.level || 1, session: o.session || 'any', eq: (o.equipment || 'none').split(';').map(s => s.trim()).filter(Boolean),
      img: o.image || o.id, met: +o.met || 3.5, move: o.type === 'time' || (typeof KEEP_MOVING !== 'undefined' && KEEP_MOVING.includes(o.id)) };
  }).filter(e => e.id && e.name);
})();
const BY = Object.fromEntries(EX.map(e => [e.id, e]));
const CATS = [...new Set(EX.map(e => e.cat))];

/* ---------- saved state (on this device) ---------- */
const KEY = 'flexforge.v1';
const DEF = { v: 2, start: todayKey(), sess: 'pm', rest: 20, restEx: 45, ready: 5, sound: 'On', voice: 'On', level: 'Beginner', weight: 65, equip: ['dumbbell', 'barbell', 'box or bench'], equipV: 2, load: {},
  done: {}, sessions: [], logs: [], swaps: {}, goals: {}, custom: [], depth: [], weights: [], tests: {},
  focus: { muscles: [], ex: [], min: 20, mode: 'muscles' }, adapt: {}, dayAdj: 1, efforts: [], effortMark: 0, checkins: [], rem: { on: false, am: '07:00', pm: '18:00', fired: {} },
  box: { rounds: 3, round: 120, rest: 60, prep: 10, calls: 'On' }, warmup: 'On', photos: [], vrate: 0.85, amOff: 0, rollK: '', carry: {},
  hang: { n: 30, run: 0, last: '', days: {}, rounds: [] }, squat: { n: 60, fmt: 4, run: 0, last: '', days: {}, rounds: [] },
  pushup: { n: 33, auto: true, run: 0, last: '', days: {}, rounds: [] } };
let S = structuredClone(DEF), storageOK = true;
try {
  const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (raw) { S = Object.assign(structuredClone(DEF), raw); if (raw.v !== 2) { S.done = {}; S.v = 2; } }
} catch (e) { storageOK = false; }
if (!S.equipV) {
  const old = ['dumbbell', 'resistance band', 'box or bench'];
  if (S.equip.length === old.length && old.every(q => S.equip.includes(q))) S.equip = ['dumbbell', 'barbell', 'box or bench'];
  else ['dumbbell', 'barbell', 'box or bench'].forEach(q => S.equip.includes(q) || S.equip.push(q));
  S.equipV = 2;
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { storageOK = false; } };
save();

/* ---------- sound ---------- */
let AC;
function tone(f = 880, ms = 120, vol = .25, type = 'sine', when = 0) {
  if (S.sound !== 'On') return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime + when, o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.value = f; o.connect(g); g.connect(AC.destination);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + ms / 1000); o.start(t); o.stop(t + ms / 1000 + .02);
  } catch (e) {}
}
function say(t, soft) { try { if (S.sound !== 'On' || S.voice !== 'On' || !window.speechSynthesis) return; if (soft && speechSynthesis.speaking) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.rate = S.vrate || 0.85; u.lang = 'en-GB'; speechSynthesis.speak(u); } catch (e) {} }
const bell = (n = 1) => { for (let i = 0; i < n; i++) { tone(1568, 900, .22, 'sine', i * .35); tone(2350, 600, .1, 'sine', i * .35); tone(784, 1100, .12, 'triangle', i * .35); } };
/* Keep the screen on while a workout or the boxing timer runs.
   The phone drops the lock whenever the app is hidden (a YouTube video in another tab, a message, the home button),
   so the app remembers that it wants the lock and takes it again as soon as you come back or touch the screen. */
let wake = null, wantWake = false, wakeBusy = false, wakeTry = 0;
const takeWake = async () => {
  if (!wantWake || wake || wakeBusy || !navigator.wakeLock || document.visibilityState !== 'visible') return;
  wakeBusy = true; wakeTry = Date.now();
  try { const w = await navigator.wakeLock.request('screen'); if (!wantWake) { w.release().catch(() => {}); } else { wake = w; w.addEventListener('release', () => { if (wake === w) wake = null; }); } } catch (e) {}
  wakeBusy = false;
};
const keepAwake = async on => {
  wantWake = !!on;
  if (on) return takeWake();
  const w = wake; wake = null; if (w) { try { await w.release(); } catch (e) {} }
};
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') takeWake(); });
document.addEventListener('pointerdown', () => takeWake(), true);
setInterval(() => { if (wantWake && !wake && Date.now() - wakeTry > 5000) takeWake(); }, 1000);

/* ---------- programme ---------- */
const LVL = { Beginner: 1, Intermediate: 1.15, Advanced: 1.3 };
const TOTAL = 112;
const todayN = () => Math.max(1, daysBetween(S.start, todayKey()) + 1);
/* Catch-up: each part (AM stretching, PM strength) only moves to the next programme day once every exercise in it is ticked.
   PM follows S.start (the date of Day 1 is pushed later when strength is not finished); AM is S.amOff days ahead/behind PM. */
const APPV = 'ff-42';
/* Daily dead hang: 3 hangs of n seconds, 60 s rest. Every round is kept in S.hang.rounds ({ d, t, n, r, sec }).
   A day is a full day when any of its rounds was "All 3 full". 4 full days in a row add 5 s and start the count again.
   A day with only cut-short rounds keeps n and resets the count. A missed day breaks the row, so it never raises n.
   S.hang.days keeps one summary per date ({ n, r, was }) for this rule. */
const HANG = { sets: 3, rest: 60, need: 4, step: 5, min: 5, max: 300 };
function hangState() {
  const h = S.hang && typeof S.hang === 'object' ? S.hang : (S.hang = {});
  if (!(h.n >= HANG.min)) h.n = 30;
  if (!(h.run >= 0)) h.run = 0;
  if (typeof h.last !== 'string') h.last = '';
  if (!h.days || typeof h.days !== 'object') h.days = {};
  if (!Array.isArray(h.rounds)) h.rounds = Object.keys(h.days).sort().map(d => ({ d, t: '', n: h.days[d].n, r: h.days[d].r, sec: h.days[d].r === 'full' ? HANG.sets * h.days[d].n : null })); /* ff-28 data: one result per day */
  return h;
}
function hangRecord(day, res, round) {
  const h = hangState(), old = h.days[day];
  if (round) h.rounds.push(Object.assign({ d: day }, round));
  if (old && old.r === 'full') res = 'full';  /* the day is full if any round was */
  if (old && old.was) { h.n = old.was.n; h.run = old.was.run; h.last = old.was.last; }  /* same day again: work the day out afresh */
  const was = { n: h.n, run: h.run, last: h.last }, used = old ? old.n : h.n;
  let up = false;
  if (res === 'full') {
    h.run = (h.last === addDays(day, -1) && h.run > 0 ? h.run : 0) + 1;
    if (h.run >= HANG.need) { h.n = Math.min(HANG.max, h.n + HANG.step); h.run = 0; up = true; }
  } else h.run = 0;
  h.last = day;
  h.days[day] = { n: used, r: res === 'full' ? 'full' : 'short', was };
  return up;
}
function hangSetN(v) { const h = hangState(), t = h.days[todayKey()]; h.n = clamp(Math.round(v / 5) * 5, HANG.min, HANG.max); h.run = 0; if (t && t.was) { t.was.n = h.n; t.was.run = 0; } }
function hangRunNow() { const h = hangState(); return h.run > 0 && (h.last === todayKey() || h.last === addDays(todayKey(), -1)) ? h.run : 0; }
let hangEdit = false;
const hangDur = sec => sec == null ? '?' : sec >= 60 ? Math.floor(sec / 60) + ' min ' + (sec % 60 ? sec % 60 + ' s' : '') : sec + ' s';
const hangToday = () => hangState().rounds.filter(r => r.d === todayKey());
function hangCard() {
  const h = hangState(), t = h.days[todayKey()], run = hangRunNow(), R = hangToday();
  const tot = R.reduce((a, r) => a + (r.sec || 0), 0);
  const status = t ? `Today: ${R.length} round${R.length > 1 ? 's' : ''}, ${hangDur(tot).trim()} in total · ${t.r === 'full' ? 'full day' : 'not a full day yet'}` : `${run} of ${HANG.need} full days in a row`;
  const list = R.length ? `<ul class="list" style="margin:10px 0 0;font-size:13px">${R.map((r, i) => `<li><span>Round ${i + 1}${r.t ? ' · ' + esc(r.t) : ''}</span><span class="muted">${HANG.sets} × ${r.n} s · ${r.r === 'full' ? 'all 3 full' : 'cut short'}</span></li>`).join('')}</ul>` : '';
  return `<div class="card hang" style="margin:12px 16px 0"><div style="display:flex;align-items:center;gap:14px">${pic('dead-hang')}<div class="info" style="min-width:0"><b>Daily dead hang</b><span class="a">${HANG.sets} × ${h.n} s</span><em>${status}</em></div>
    <button class="chk" data-act="hangInfo" aria-pressed="${!!t}" aria-label="${t ? 'Done today' : 'Not done yet today'}" style="flex:none"><span>${ICON.check}</span></button></div>${list}
    <div class="frow" style="margin-top:10px"><button class="btn sm" data-act="hangGo" style="flex:1">${t ? 'Do it again' : 'Start'}</button><a class="btn sm ghost" href="#hang" style="flex:none">History</a><button class="btn sm ghost" data-act="hangEdit" style="flex:none" aria-expanded="${hangEdit}">Time</button></div>
    ${hangEdit ? `<div class="step" style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:16px"><button class="btn sm ghost" data-act="hangN" data-v="-5" aria-label="5 seconds less">−5 s</button><b style="font-size:18px">${h.n} s</b><button class="btn sm ghost" data-act="hangN" data-v="5" aria-label="5 seconds more">+5 s</button></div><p class="muted" style="font-size:12px;margin-top:6px;text-align:center">Changing the time starts the count of full days again.</p>` : ''}</div>`;
}
/* Dead hang history: rounds and hang time per day (last 14 days) and per week (last 8 weeks). */
function vHang() {
  const h = hangState(), t = todayKey(), byDay = {};
  h.rounds.forEach(r => { const o = byDay[r.d] = byDay[r.d] || { n: 0, sec: 0, full: false }; o.n++; o.sec += r.sec || 0; o.full = o.full || r.r === 'full'; });
  const days = Array.from({ length: 14 }, (_, i) => addDays(t, -i));
  const dMax = Math.max(1, ...days.map(d => (byDay[d] || {}).sec || 0));
  const wkStart = k => addDays(k, -((dateOf(k).getDay() + 6) % 7)); /* weeks start on Monday */
  const weeks = Array.from({ length: 8 }, (_, i) => addDays(wkStart(t), -7 * i));
  const wk = weeks.map(w => { let n = 0, sec = 0; for (let i = 0; i < 7; i++) { const o = byDay[addDays(w, i)]; if (o) { n += o.n; sec += o.sec; } } return { w, n, sec }; });
  const wMax = Math.max(1, ...wk.map(x => x.sec));
  const bar = (v, m) => `<div style="height:8px;border-radius:4px;background:var(--soft);margin-top:4px"><div style="height:8px;border-radius:4px;background:var(--acc);width:${Math.round(100 * v / m)}%"></div></div>`;
  const total = h.rounds.reduce((a, r) => a + (r.sec || 0), 0);
  return topBar() + `<header class="hero"><span class="tag">Daily dead hang</span><h1 class="sm">${HANG.sets} × ${h.n} s</h1><p class="sub">${h.rounds.length} rounds so far · ${hangDur(total).trim()} of hanging · ${hangRunNow()} of ${HANG.need} full days in a row</p></header>
    <div class="card" style="margin:12px 16px 0"><h3 style="margin:0 0 6px">Last 14 days</h3><ul class="list">${days.map(d => { const o = byDay[d]; return `<li style="display:block"><div style="display:flex;justify-content:space-between"><span>${d === t ? 'Today' : nice(d)}</span><span class="muted">${o ? `${o.n} round${o.n > 1 ? 's' : ''} · ${hangDur(o.sec).trim()}${o.full ? ' · full day' : ''}` : '—'}</span></div>${o ? bar(o.sec, dMax) : ''}</li>`; }).join('')}</ul></div>
    <div class="card" style="margin:12px 16px 0"><h3 style="margin:0 0 6px">Per week</h3><ul class="list">${wk.map(x => `<li style="display:block"><div style="display:flex;justify-content:space-between"><span>Week of ${nice(x.w)}</span><span class="muted">${x.n ? `${x.n} round${x.n > 1 ? 's' : ''} · ${hangDur(x.sec).trim()}` : '—'}</span></div>${x.n ? bar(x.sec, wMax) : ''}</li>`).join('')}</ul>
    <p class="muted" style="font-size:12px;margin-top:8px">Hang time is what the timer measured. Rounds saved before this version count 3 × the time when all 3 were full.</p></div>`;
}
function hangStart() {
  const h = hangState(), it = { id: 'dead-hang', type: 'hold', side: false, sets: HANG.sets, reps: 0, hold: h.n, step: 0, sess: 'hang' };
  startPlayer([it], { N: 'focus', kind: 'hang', rest: HANG.rest });
}
/* Daily squats: n squats a day as 4 sets (n / 4 reps each), 60 s rest. Builds from 60 (4 x 15) to 200 (4 x 50).
   4 full days in a row add 4 (1 rep to each set; was 8 before ff-38). The card is hidden on Nordic curl days,
   and a Nordic curl day does not break the row. The squat type changes each day (DAILY_SQUATS in library.js). */
const SQ = { sets: 4, rest: 60, need: 4, step: 4, min: 8, max: 200 };
/* Counts are kept to whole reps per set (a multiple of 4). Before ff-34 the card was 5 sets (from 50): move up to at least 60. */
const sqFix = n => clamp(Math.max(60, Math.round(n / SQ.sets) * SQ.sets), SQ.min, SQ.max);
function sqState() {
  const h = S.squat && typeof S.squat === 'object' ? S.squat : (S.squat = {});
  if (!(h.n >= SQ.min)) h.n = 60;
  if (h.fmt !== 4) { h.n = sqFix(h.n); const t = h.days && h.days[todayKey()]; if (t && t.was && t.was.n >= 0) t.was.n = sqFix(t.was.n); h.fmt = 4; }
  if (!(h.run >= 0)) h.run = 0;
  if (typeof h.last !== 'string') h.last = '';
  if (!h.days || typeof h.days !== 'object') h.days = {};
  if (!Array.isArray(h.rounds)) h.rounds = [];
  return h;
}
const NORDIC = /^(bench-)?nordic/;
/* Only Nordic curls from the plan itself count: a Nordic goal step is added to every PM session, and skipping all those days would stop the squats. */
const isNordicN = N => N >= 1 && planFor(N, 'pm').some(it => NORDIC.test(it.id) && !it.goal);
const nordicDay = k => isNordicN(daysBetween(S.start, k) + 1);
/* The day before `day` that counts for the row: Nordic curl days in between are skipped (at most 2). */
function sqPrevDay(day) { let d = addDays(day, -1); for (let i = 0; i < 2 && nordicDay(d); i++) d = addDays(d, -1); return d; }
function sqRecord(day, res, round) {
  const h = sqState(), old = h.days[day];
  if (round) h.rounds.push(Object.assign({ d: day }, round));
  if (old && old.r === 'full') res = 'full';
  if (old && old.was) { h.n = old.was.n; h.run = old.was.run; h.last = old.was.last; }
  const was = { n: h.n, run: h.run, last: h.last }, used = old ? old.n : h.n;
  let up = false;
  if (res === 'full') {
    h.run = (h.last && h.last >= sqPrevDay(day) && h.last < day && h.run > 0 ? h.run : 0) + 1;
    if (h.run >= SQ.need) { if (h.n < SQ.max) { h.n = Math.min(SQ.max, h.n + SQ.step); up = true; } h.run = 0; }
  } else h.run = 0;
  h.last = day;
  h.days[day] = { n: used, r: res === 'full' ? 'full' : 'short', was };
  return up;
}
function sqSetN(v) { const h = sqState(), t = h.days[todayKey()]; h.n = clamp(Math.round(v / SQ.sets) * SQ.sets, SQ.min, SQ.max); h.run = 0; if (t && t.was) { t.was.n = h.n; t.was.run = 0; } }
function sqRunNow() { const h = sqState(), t = todayKey(); return h.run > 0 && h.last && (h.last === t || h.last >= sqPrevDay(t)) ? h.run : 0; }
const sqType = (k = todayKey()) => { const L = DAILY_SQUATS.filter(id => BY[id]); return L.length ? L[((daysBetween('2026-01-01', k) % L.length) + L.length) % L.length] : 'squats'; };
const sqToday = () => sqState().rounds.filter(r => r.d === todayKey());
let sqEdit = false;
function squatCard() {
  if (typeof DAILY_SQUATS === 'undefined') return '';
  if (nordicDay(todayKey())) return `<div class="card" style="margin:12px 16px 0"><b>Daily squats</b><p class="muted" style="margin:4px 0 0">Rest day for squats: today has Nordic curl work.</p></div>`;
  const h = sqState(), t = h.days[todayKey()], run = sqRunNow(), R = sqToday(), id = sqType(), reps = Math.round(h.n / SQ.sets);
  const did = R.reduce((a, r) => a + (r.done || 0), 0);
  const status = t ? `Today: ${did} squats in ${R.length} round${R.length > 1 ? 's' : ''} · ${t.r === 'full' ? 'full day' : 'not a full day yet'}` : `${run} of ${SQ.need} full days in a row`;
  return `<div class="card hang" style="margin:12px 16px 0"><div style="display:flex;align-items:center;gap:14px">${pic(id)}<div class="info" style="min-width:0"><b>Daily squats · ${h.n}</b><span class="a">${SQ.sets} × ${reps} · ${esc(BY[id].name)}</span><em>${status}</em></div>
    <button class="chk" data-act="sqInfo" aria-pressed="${!!t}" aria-label="${t ? 'Done today' : 'Not done yet today'}" style="flex:none"><span>${ICON.check}</span></button></div>
    <div class="frow" style="margin-top:10px"><button class="btn sm" data-act="sqGo" style="flex:1">${t ? 'Do it again' : 'Start'}</button><a class="btn sm ghost" href="#squats" style="flex:none">History</a><button class="btn sm ghost" data-act="sqEdit" style="flex:none" aria-expanded="${sqEdit}">Count</button></div>
    ${sqEdit ? `<div class="step" style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:16px"><button class="btn sm ghost" data-act="sqN" data-v="-4" aria-label="4 squats less (1 per set)">−4</button><b style="font-size:18px">${h.n}</b><button class="btn sm ghost" data-act="sqN" data-v="4" aria-label="4 squats more (1 per set)">+4</button></div><p class="muted" style="font-size:12px;margin-top:6px;text-align:center">Changing the count starts the count of full days again.</p>` : ''}</div>`;
}
function vSquats() {
  const h = sqState(), t = todayKey(), byDay = {};
  h.rounds.forEach(r => { const o = byDay[r.d] = byDay[r.d] || { n: 0, q: 0, full: false }; o.n++; o.q += r.done || 0; o.full = o.full || r.r === 'full'; });
  const days = Array.from({ length: 14 }, (_, i) => addDays(t, -i));
  const dMax = Math.max(1, ...days.map(d => (byDay[d] || {}).q || 0));
  const wkStart = k => addDays(k, -((dateOf(k).getDay() + 6) % 7));
  const weeks = Array.from({ length: 8 }, (_, i) => addDays(wkStart(t), -7 * i));
  const wk = weeks.map(w => { let q = 0; for (let i = 0; i < 7; i++) { const o = byDay[addDays(w, i)]; if (o) q += o.q; } return { w, q }; });
  const wMax = Math.max(1, ...wk.map(x => x.q));
  const bar = (v, m) => `<div style="height:8px;border-radius:4px;background:var(--soft);margin-top:4px"><div style="height:8px;border-radius:4px;background:var(--acc);width:${Math.round(100 * v / m)}%"></div></div>`;
  const total = h.rounds.reduce((a, r) => a + (r.done || 0), 0);
  return topBar() + `<header class="hero"><span class="tag">Daily squats</span><h1 class="sm">${h.n} a day</h1><p class="sub">${total} squats so far · ${sqRunNow()} of ${SQ.need} full days in a row · goal ${SQ.max} a day</p></header>
    <div class="card" style="margin:12px 16px 0"><h3 style="margin:0 0 6px">Last 14 days</h3><ul class="list">${days.map(d => { const o = byDay[d]; return `<li style="display:block"><div style="display:flex;justify-content:space-between"><span>${d === t ? 'Today' : nice(d)}</span><span class="muted">${o ? `${o.q} squats${o.full ? ' · full day' : ''}` : nordicDay(d) ? 'Nordic curl day' : '—'}</span></div>${o ? bar(o.q, dMax) : ''}</li>`; }).join('')}</ul></div>
    <div class="card" style="margin:12px 16px 0"><h3 style="margin:0 0 6px">Per week</h3><ul class="list">${wk.map(x => `<li style="display:block"><div style="display:flex;justify-content:space-between"><span>Week of ${nice(x.w)}</span><span class="muted">${x.q ? x.q + ' squats' : '—'}</span></div>${x.q ? bar(x.q, wMax) : ''}</li>`).join('')}</ul></div>`;
}
function sqStart() {
  const h = sqState(), id = sqType(), it = { id, type: 'reps', side: false, sets: SQ.sets, reps: Math.round(h.n / SQ.sets), hold: 0, step: 0, sess: 'squat' };
  startPlayer([it], { N: 'focus', kind: 'squat', rest: SQ.rest });
}
/* Daily push-ups: n push-ups a day as 3 sets (n / 3 reps each), 60 s rest. Builds from 33 (3 x 11) to 90 (3 x 30).
   When the automatic increase is on, 4 full days in a row add 3 (1 rep to each set; was 6 before ff-38). A missed day breaks the row.
   With it off, the count only changes with the Count buttons; full days are still counted and saved. */
const PU = { sets: 3, rest: 60, need: 4, step: 3, min: 6, max: 90, id: 'regular-push-up' };
function puState() {
  const h = S.pushup && typeof S.pushup === 'object' ? S.pushup : (S.pushup = {});
  if (!(h.n >= PU.min)) h.n = 33;
  /* ff-38: he now does 11 reps a set, so a count below 33 moves up to 33 once (history and the row of full days kept). */
  if (!h.v38) { if (h.n < 33) { h.n = 33; const t = h.days && h.days[todayKey()]; if (t && t.was && t.was.n < 33) t.was.n = 33; } h.v38 = true; }
  if (typeof h.auto !== 'boolean') h.auto = true;
  if (!(h.run >= 0)) h.run = 0;
  if (typeof h.last !== 'string') h.last = '';
  if (!h.days || typeof h.days !== 'object') h.days = {};
  if (!Array.isArray(h.rounds)) h.rounds = [];
  return h;
}
function puRecord(day, res, round) {
  const h = puState(), old = h.days[day];
  if (round) h.rounds.push(Object.assign({ d: day }, round));
  if (old && old.r === 'full') res = 'full';
  if (old && old.was) { h.n = old.was.n; h.run = old.was.run; h.last = old.was.last; }
  const was = { n: h.n, run: h.run, last: h.last }, used = old ? old.n : h.n;
  let up = false;
  if (res === 'full') {
    h.run = (h.last === addDays(day, -1) && h.run > 0 ? h.run : 0) + 1;
    if (h.run >= PU.need) { if (h.auto && h.n < PU.max) { h.n = Math.min(PU.max, h.n + PU.step); up = true; } h.run = 0; }
  } else h.run = 0;
  h.last = day;
  h.days[day] = { n: used, r: res === 'full' ? 'full' : 'short', was };
  return up;
}
function puSetN(v) { const h = puState(), t = h.days[todayKey()]; h.n = clamp(Math.round(v / PU.sets) * PU.sets, PU.min, PU.max); h.run = 0; if (t && t.was) { t.was.n = h.n; t.was.run = 0; } }
function puRunNow() { const h = puState(), t = todayKey(); return h.run > 0 && (h.last === t || h.last === addDays(t, -1)) ? h.run : 0; }
const puToday = () => puState().rounds.filter(r => r.d === todayKey());
let puEdit = false;
function pushCard() {
  if (!BY[PU.id]) return '';
  const h = puState(), t = h.days[todayKey()], run = puRunNow(), R = puToday(), reps = Math.round(h.n / PU.sets);
  const did = R.reduce((a, r) => a + (r.done || 0), 0);
  const status = t ? `Today: ${did} push-ups in ${R.length} round${R.length > 1 ? 's' : ''} · ${t.r === 'full' ? 'full day' : 'not a full day yet'}` : `${run} of ${PU.need} full days in a row${h.auto ? '' : ' · increase off'}`;
  return `<div class="card hang" style="margin:12px 16px 0"><div style="display:flex;align-items:center;gap:14px">${pic(PU.id)}<div class="info" style="min-width:0"><b>Daily push-ups · ${h.n}</b><span class="a">${PU.sets} × ${reps} · ${esc(BY[PU.id].name)}</span><em>${status}</em></div>
    <button class="chk" data-act="puInfo" aria-pressed="${!!t}" aria-label="${t ? 'Done today' : 'Not done yet today'}" style="flex:none"><span>${ICON.check}</span></button></div>
    <div class="frow" style="margin-top:10px"><button class="btn sm" data-act="puGo" style="flex:1">${t ? 'Do it again' : 'Start'}</button><a class="btn sm ghost" href="#pushups" style="flex:none">History</a><button class="btn sm ghost" data-act="puEdit" style="flex:none" aria-expanded="${puEdit}">Count</button></div>
    ${puEdit ? `<div class="step" style="margin-top:10px;display:flex;align-items:center;justify-content:center;gap:16px"><button class="btn sm ghost" data-act="puN" data-v="-3" aria-label="3 push-ups less (1 per set)">−3</button><b style="font-size:18px">${h.n}</b><button class="btn sm ghost" data-act="puN" data-v="3" aria-label="3 push-ups more (1 per set)">+3</button></div><p class="muted" style="font-size:12px;margin-top:6px;text-align:center">Changing the count starts the count of full days again.</p>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px"><span style="font-size:14px">Automatic increase<br><span class="muted" style="font-size:12px">+${PU.step} a day (1 per set) after ${PU.need} full days in a row, up to ${PU.max}</span></span><button class="btn sm ${h.auto ? '' : 'ghost'}" data-act="puAuto" aria-pressed="${h.auto}" style="flex:none;min-width:64px">${h.auto ? 'On' : 'Off'}</button></div>` : ''}</div>`;
}
function vPushups() {
  const h = puState(), t = todayKey(), byDay = {};
  h.rounds.forEach(r => { const o = byDay[r.d] = byDay[r.d] || { n: 0, q: 0, full: false }; o.n++; o.q += r.done || 0; o.full = o.full || r.r === 'full'; });
  const days = Array.from({ length: 14 }, (_, i) => addDays(t, -i));
  const dMax = Math.max(1, ...days.map(d => (byDay[d] || {}).q || 0));
  const wkStart = k => addDays(k, -((dateOf(k).getDay() + 6) % 7));
  const weeks = Array.from({ length: 8 }, (_, i) => addDays(wkStart(t), -7 * i));
  const wk = weeks.map(w => { let q = 0; for (let i = 0; i < 7; i++) { const o = byDay[addDays(w, i)]; if (o) q += o.q; } return { w, q }; });
  const wMax = Math.max(1, ...wk.map(x => x.q));
  const bar = (v, m) => `<div style="height:8px;border-radius:4px;background:var(--soft);margin-top:4px"><div style="height:8px;border-radius:4px;background:var(--acc);width:${Math.round(100 * v / m)}%"></div></div>`;
  const total = h.rounds.reduce((a, r) => a + (r.done || 0), 0);
  return topBar() + `<header class="hero"><span class="tag">Daily push-ups</span><h1 class="sm">${h.n} a day</h1><p class="sub">${total} push-ups so far · ${puRunNow()} of ${PU.need} full days in a row · ${h.auto ? `goal ${PU.max} a day` : 'automatic increase off'}</p></header>
    <div class="card" style="margin:12px 16px 0"><h3 style="margin:0 0 6px">Last 14 days</h3><ul class="list">${days.map(d => { const o = byDay[d]; return `<li style="display:block"><div style="display:flex;justify-content:space-between"><span>${d === t ? 'Today' : nice(d)}</span><span class="muted">${o ? `${o.q} push-ups${o.full ? ' · full day' : ''}` : '—'}</span></div>${o ? bar(o.q, dMax) : ''}</li>`; }).join('')}</ul></div>
    <div class="card" style="margin:12px 16px 0"><h3 style="margin:0 0 6px">Per week</h3><ul class="list">${wk.map(x => `<li style="display:block"><div style="display:flex;justify-content:space-between"><span>Week of ${nice(x.w)}</span><span class="muted">${x.q ? x.q + ' push-ups' : '—'}</span></div>${x.q ? bar(x.q, wMax) : ''}</li>`).join('')}</ul></div>`;
}
function puStart() {
  const h = puState(), it = { id: PU.id, type: 'reps', side: false, sets: PU.sets, reps: Math.round(h.n / PU.sets), hold: 0, step: 0, sess: 'pushup' };
  startPlayer([it], { N: 'focus', kind: 'pushup', rest: PU.rest });
}
const amN = N => Math.max(1, N + (S.amOff || 0));
const sessN = (N, sess) => sess === 'am' ? amN(N) : N;
function partDone(N, sess) {
  const d = S.done[N] || {};
  if (d['!' + sess]) return true;
  const L = planFor(N, sess);
  return L.every(it => d[sess + ':' + it.id]);
}
function markParts(pairs) { pairs.forEach(([N, sess]) => { if (N === 'focus' || (sess !== 'am' && sess !== 'pm')) return; if (partDone(N, sess)) { S.done[N] = S.done[N] || {}; S.done[N]['!' + sess] = true; } }); }
function rollDecide(r) {
  /* r = { t: day the check ran, pN/aN: the PM/AM programme days that were due the day before } */
  const pmOK = partDone(r.pN, 'pm'), amOK = partDone(r.aN, 'am');
  const newP = r.pN + (pmOK ? 1 : 0), newA = r.aN + (amOK ? 1 : 0);
  S.start = addDays(r.t, -(newP - 1));
  S.amOff = newA - newP;
  S.carry = { am: !amOK, pm: !pmOK, d: r.t };
}
function rollover() {
  const t = todayKey();
  if (!S.rollK || S.rollK >= t || S.rollK < S.start) {
    if (S.rollK !== t) { S.rollK = t; save(); }
    /* one-time: the check already ran today before re-checking existed, so rebuild what it looked at */
    else if (!S.rollFrom && S.carry && S.carry.d === t) {
      const n = todayN(), a = amN(n);
      S.rollFrom = { t, pN: S.carry.pm ? n : n - 1, aN: S.carry.am ? a : a - 1 };
      if (S.rollFrom.pN >= 1 && S.rollFrom.aN >= 1) rollDecide(S.rollFrom); else delete S.rollFrom;
      save();
    }
    return;
  }
  const pN = Math.max(1, daysBetween(S.start, S.rollK) + 1);
  S.rollFrom = { t, pN, aN: amN(pN) };
  rollDecide(S.rollFrom);
  S.rollK = t; save();
}
/* Changing a tick on yesterday's page (after today's check ran) re-runs the check, so an untick there still carries the part over to today.
   Ticks made on today's page never re-run it: finishing a carried part today moves the plan on tomorrow, not straight away. */
function recheck(N, sess) {
  const r = S.rollFrom;
  if (!r || r.t !== todayKey()) return;
  if ((sess === 'pm' && N === r.pN) || (sess === 'am' && N === r.aN)) rollDecide(r);
}
function dayInfo(N) {
  const week = Math.ceil(N / 7), w = Math.min(week, 16);
  const ph = PHASES.find(p => w >= p.weeks[0] && w <= p.weeks[1]) || PHASES[PHASES.length - 1];
  const dow = (N - 1) % 7;
  return { N, week, ph, dow, tpl: WEEK[dow], date: addDays(S.start, N - 1) };
}
function hash(str) { let h = 1779033703 ^ str.length; for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return h >>> 0; }
function rng(seed) { let a = hash(seed); return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffle(arr, seed) { const r = rng(seed), a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const eqOK = e => e.eq.some(q => q === 'none' || q === 'wall' || S.equip.includes(q));
const sessOK = (e, sess) => sess === 'any' || e.session === 'any' || e.session === sess;
/* ---------- adapting to you ---------- */
const AREA = { push: ['Push', 'Shoulders & scapula'], pull: ['Pull', 'Grip, wrists & forearms', 'Upper back & posture'], core: ['Core', 'Skills', 'Neck'],
  legs: ['Quads & knees', 'Glutes', 'Hamstrings & posterior chain', 'Adductors & inner thigh', 'Lower leg, ankles & feet', 'Isometric holds', 'Tendons', 'Power, speed & conditioning', 'Boxing'],
  flex: ['Splits & flexibility', 'Hip mobility', 'Spine & nerve glides'] };
const AREA_NAME = { push: 'Pushing', pull: 'Pulling and grip', core: 'Core', legs: 'Legs', flex: 'Flexibility' };
const LEVEL_NAME = ['', 'Foundation', 'Intermediate', 'Advanced'];
const areaOf = cat => Object.keys(AREA).find(a => AREA[a].includes(cat));
function latestDepth(measure) {
  for (let i = S.depth.length - 1; i >= 0; i--) {
    const d = S.depth[i], vals = measure === 'Middle split' ? [d.mid] : [d.fl, d.fr];
    const ok = vals.filter(v => v !== null && v !== undefined && v !== '');
    if (ok.length) return Math.max(...ok);
  }
  return null;
}
const depthLevel = d => d === null ? null : d > 30 ? 1 : d > 10 ? 2 : 3;
function lastCheckin() { return S.checkins[S.checkins.length - 1] || null; }
function checkLevel(a) {
  const c = lastCheckin(); if (!c) return null;
  const t = (v, lo, hi) => v === null || v === undefined || v === '' ? null : v < lo ? 1 : v <= hi ? 2 : 3;
  if (a === 'push') return t(c.push, 8, 20);
  if (a === 'pull') return c.pullups >= 3 ? 3 : t(c.hang, 20, 45);
  if (a === 'core') return t(c.plank, 45, 90);
  if (a === 'legs') return t(c.wall, 45, 90);
  return null;
}
function flexLevelFor(filter) {
  const f = latestDepth('Front split'), m = latestDepth('Middle split');
  return depthLevel(filter === 'middle' ? (m ?? f) : filter === 'front' ? (f ?? m) : (f !== null && m !== null ? Math.max(f, m) : f ?? m));
}
function levelFor(cat, ph, filter) {
  const a = areaOf(cat);
  if (a === 'flex') { const L = flexLevelFor(filter); return L ?? ph.maxLevel; }
  const L = checkLevel(a); return L === null ? ph.maxLevel : clamp(L, 1, Math.min(3, ph.maxLevel + 1));
}
function resolveEx(e) { let i = 0; while (i < 4 && S.adapt[e.id] && S.adapt[e.id].to && BY[S.adapt[e.id].to]) { e = BY[S.adapt[e.id].to]; i++; } return e; }
const words = n => new Set(n.toLowerCase().replace(/\(.*?\)/g, '').split(/[^a-z]+/).filter(w => w.length > 3));
function variant(e, dir) {
  const same = t => (t === 'reps') === (e.type === 'reps');
  const w = words(e.name);
  const c = EX.filter(x => x.cat === e.cat && x.id !== e.id && x.level === e.level + dir && eqOK(x) && same(x.type));
  if (!c.length) return null;
  return c.map(x => [x, [...words(x.name)].filter(k => w.has(k)).length]).sort((a, b) => b[1] - a[1])[0][0];
}
function rateEx(id, v) {
  const e = BY[id], a = S.adapt[id] = S.adapt[id] || { step: 0, easy: 0 };
  let msg = 'Thanks, noted.';
  const kg = S.load[id];
  if (v === 'easy') { a.easy++; if (a.easy >= 2) { a.easy = 0; if (kg) { S.load[id] = kg + loadStep(e); save(); toast(`Two "too easy" in a row: next time ${S.load[id]} kg.`); return; } a.step++; msg = 'Two "too easy" in a row: harder next time.'; } else msg = 'Noted. One more "too easy" and it gets harder.'; }
  if (v === 'hard' && kg) { a.easy = 0; S.load[id] = Math.max(0, kg - loadStep(e)) || kg; save(); toast(`Lighter next time: ${S.load[id]} kg.`); return; }
  if (v === 'right') { a.easy = 0; msg = 'Great, keeping it there.'; }
  if (v === 'hard') { a.easy = 0; a.step--; msg = 'Made a little easier for next time.'; }
  if (a.step >= 3) { const h = variant(e, 1); if (h) { a.to = h.id; a.step = 0; msg = `Next time you move up to ${h.name}.`; } else a.step = 3; }
  if (a.step <= -2) { const h = variant(e, -1); if (h) { a.to = h.id; a.step = 0; msg = `Next time you do the easier ${h.name}.`; } else a.step = -2; }
  a.d = todayKey(); save(); toast(msg);
}
function rateEffort(v) {
  S.efforts.push({ d: todayKey(), v });
  const recent = S.efforts.slice(S.effortMark).map(x => x.v);
  let msg = 'Effort saved.';
  if (recent.length >= 3 && recent.slice(-3).every(x => x <= 2)) { S.dayAdj = Math.min(1.4, Math.round((S.dayAdj + .1) * 100) / 100); S.effortMark = S.efforts.length; msg = 'Three easy sessions in a row: sessions get 10% harder.'; }
  else if (recent.length >= 2 && recent.slice(-2).every(x => x >= 5)) { S.dayAdj = Math.max(.7, Math.round((S.dayAdj - .1) * 100) / 100); S.effortMark = S.efforts.length; msg = 'Two very hard sessions in a row: sessions get 10% easier.'; }
  save(); toast(msg);
}
const isLoaded = e => e.eq.includes('dumbbell') || e.eq.includes('barbell');
const loadStep = e => e.eq.includes('barbell') ? 2.5 : 1;
const LOADCATS = ['Push', 'Pull', 'Quads & knees', 'Hamstrings & posterior chain', 'Glutes', 'Shoulders & scapula', 'Adductors & inner thigh', 'Core', 'Power, speed & conditioning', 'Isometric holds', 'Tendons', 'Upper back & posture'];
const daysSince = k => k ? daysBetween(k, todayKey()) : 999;

function pool(cat, sess, ph, filter) {
  const maxL = levelFor(cat, ph, filter);
  ph = Object.assign({}, ph, { maxLevel: maxL });
  let p = EX.filter(e => e.cat === cat && e.level <= ph.maxLevel && eqOK(e) && sessOK(e, sess));
  if (filter && SPLIT_FOCUS[filter]) { const f = p.filter(e => SPLIT_FOCUS[filter].some(k => e.name.toLowerCase().includes(k))); if (f.length) p = f; }
  if (ph.maxLevel > 1) { const hard = p.filter(e => e.level >= ph.maxLevel - 1 && e.level > 1); if (hard.length >= 3) p = hard.concat(p.filter(e => e.level === 1).slice(0, 2)); }
  if (!p.length) p = EX.filter(e => e.cat === cat && e.level <= ph.maxLevel && eqOK(e));
  return p;
}
function dose(e, ph) {
  const m = (LVL[S.level] || 1) * (S.dayAdj || 1), st = S.adapt[e.id] ? S.adapt[e.id].step : 0, am = 1 + .15 * st;
  const it = { id: e.id, type: e.type, side: e.side, alt: e.alt, sets: clamp(e.sets + (ph ? ph.setsAdd : 0), 1, 5), reps: 0, hold: 0, step: st };
  if (e.type === 'reps') it.reps = Math.max(1, Math.round(e.reps * (ph ? ph.repsMul : 1) * m * am));
  else if (e.cat === 'Splits & flexibility' || (e.type === 'stretch' && areaOf(e.cat) === 'flex')) { const fl = flexLevelFor() || 1; it.hold = r5((e.hold + 15 * (fl - 1)) * am); }
  else it.hold = r5(e.hold * (ph ? ph.holdMul : 1) * m * am);
  return it;
}
const activeGoals = () => allGoals().filter(g => (S.goals[g.id] || {}).on);
function planFor(N, sess) {
  const { ph, dow, week, tpl } = dayInfo(N), block = Math.floor(((week - 1) % 4) / 2);
  const slots = (tpl[sess] || []).concat(sess === 'pm' && tpl.pm.length ? (ph.extraPM[dow] || []) : []);
  const used = new Set(), out = [];
  slots.forEach(([cat, count, filter], si) => {
    let p = shuffle(pool(cat, sess, ph, filter), `${ph.n}|${block}|${dow}|${sess}|${cat}|${si}|${week > 16 ? week : ''}`);
    if (sess === 'pm' && LOADCATS.includes(cat) && (ph.n >= 2 || ['Glutes', 'Quads & knees', 'Hamstrings & posterior chain'].includes(cat))) {
      const li = p.findIndex(e => isLoaded(e) && !used.has(e.id)); if (li > 0) p = [p[li]].concat(p.filter((_, j) => j !== li));
    }
    let k = 0;
    for (const e0 of p) { if (k >= count) break; const e = resolveEx(e0); if (used.has(e0.id) || used.has(e.id)) continue; used.add(e0.id); used.add(e.id); out.push(dose(e, ph)); k++; }
  });
  out.forEach((it, i) => { const sw = S.swaps[`${N}-${sess}-${i}`]; if (sw && BY[sw]) out[i] = dose(BY[sw], ph); });
  if (tpl[sess] && tpl[sess].length && !(sess === 'pm' && !tpl.pm.length)) {
    activeGoals().filter(g => (g.session || 'pm') === sess).forEach(g => {
      const st = goalStep(g); if (!st || !st.ex || !BY[st.ex] || out.some(o => o.id === st.ex)) return;
      const it = dose(BY[st.ex], ph); it.goal = g.name; out.push(it);
    });
  }
  return out.map(it => (it.sess = sess, it.N = N, it));
}
const itemsFor = (N, sess) => sess === 'all' ? planFor(amN(N), 'am').concat(planFor(N, 'pm')) : planFor(sessN(N, sess), sess);
const quick = (id, hold, sess) => { const e = BY[id]; return { id, type: e.type, side: e.side, alt: e.alt, sets: 1, reps: e.type === 'reps' ? Math.min(e.reps || 8, 10) : 0, hold: e.type === 'reps' ? 0 : hold, step: 0, sess }; };
const WRISTY = /fingertip|handstand|planche|crow|frog-stand|pike-hold|pike-push-up|90-degree-hold|elbow-lever|l-sit|straddle-sit|underbalance/;
const wristDay = N => typeof WRIST_PREP !== 'undefined' && planFor(N, 'pm').some(it => WRISTY.test(it.id));
function wrapFor(N, sess) {
  const none = { pre: [], post: [] };
  if (!(sess === 'pm' || sess === 'all') || !planFor(N, 'pm').length) return none;
  const wrist = wristDay(N) ? WRIST_PREP.ex.filter(id => BY[id]).map(id => quick(id, WRIST_PREP.hold, 'warm')) : [];
  if (S.warmup !== 'On' || typeof WARMUP === 'undefined') return { pre: wrist, post: [] };
  const pick = (L, tag, n) => shuffle(L.ex.filter(id => BY[id] && eqOK(BY[id]) && !(wrist.length && WRIST_PREP.ex.includes(id))), tag + N).slice(0, n ?? L.count).map(id => quick(id, L.hold, tag));
  return { pre: sess === 'pm' ? pick(WARMUP, 'warm', wrist.length ? Math.max(0, WARMUP.count - 2) : WARMUP.count).concat(wrist) : wrist, post: pick(COOLDOWN, 'cool') };
}
const routineItems = r => r.ex.filter(id => BY[id]).map(id => quick(id, r.hold, 'routine'));
const workSec = it => (it.type === 'reps' ? it.reps * 3 : it.hold);
/* Timed exercise where you keep moving (circles, flows, walks), not a still hold. List in library.js KEEP_MOVING. */
const moving = it => it.type !== 'reps' && !!(BY[it.id] && BY[it.id].move);
const itemSec = it => { const n = it.sets * (it.side ? 2 : 1); return workSec(it) * n + S.rest * (n - 1) + 10; };
const kcal = items => Math.round(items.reduce((a, it) => a + BY[it.id].met * S.weight * itemSec(it) / 3600, 0));
/* Longer rest when a new main exercise starts. Warm-up, cool-down and quick routines keep the short rest. */
const exRest = it => it && ['warm', 'cool', 'routine'].includes(it.sess) ? S.rest : (S.restEx || 45);
const mins = items => Math.max(1, Math.round(items.reduce((a, it) => a + itemSec(it) + exRest(it), 0) / 60));
const amt = it => (it.sets > 1 ? it.sets + ' × ' : '') + (it.type === 'reps' ? it.reps + ' reps' : fmtT(it.hold) + (it.hold >= 60 ? '' : 's')) + (it.side ? ' / side' : it.alt ? ' · alternate sides' : '') + (S.load && S.load[it.id] ? ' · ' + S.load[it.id] + ' kg' : '');

/* ---------- logs & progress ---------- */
const best = (id, f) => S.logs.reduce((m, l) => l.ex === id && l[f] ? Math.max(m, l[f]) : m, 0);
const logsOf = id => S.logs.filter(l => l.ex === id);
function addLog(id, val, kind, set) { const l = { d: todayKey(), ex: id, set: set || 1 }; l[kind] = val; S.logs.push(l); if (S.logs.length > 20000) S.logs.splice(0, S.logs.length - 20000); }
function dayDone(date) { return S.sessions.filter(s => s.d === date); }
function streak() {
  const days = new Set(S.sessions.map(s => s.d)); let k = todayKey(), n = 0;
  if (!days.has(k)) k = addDays(k, -1);
  while (days.has(k)) { n++; k = addDays(k, -1); }
  return n;
}
function goalStep(g) { const i = goalIndex(g); return i < g.steps.length ? g.steps[i] : null; }
function stepMet(g, s, i) {
  const t = (S.goals[g.id] || {}).ticks || {};
  if (t[i]) return true;
  let ok = !!(s.hold || s.reps || s.depth !== undefined);
  if (s.hold && !(s.ex && best(s.ex, 's') >= s.hold)) ok = false;
  if (s.reps && !(s.ex && best(s.ex, 'r') >= s.reps)) ok = false;
  if (s.depth !== undefined) { const d = bestDepth(g.measure); if (d === null || d > s.depth) ok = false; }
  return ok;
}
function goalIndex(g) { let i = 0; while (i < g.steps.length && stepMet(g, g.steps[i], i)) i++; return i; }
function bestDepth(measure) {
  if (!measure || !S.depth.length) return null;
  const vals = S.depth.map(d => measure === 'Front split' ? Math.max(d.fl ?? 999, d.fr ?? 999) : d.mid ?? 999).filter(v => v < 999);
  return vals.length ? Math.min(...vals) : null;
}
const allGoals = () => GOALS.concat(S.custom);
function readiness(ph) {
  const startN = (ph.weeks[0] - 1) * 7 + 1, endN = Math.min(ph.weeks[1] * 7, todayN());
  let planned = 0, did = 0;
  for (let N = startN; N <= endN; N++) {
    const di = dayInfo(N), date = di.date, ss = dayDone(date);
    planned += di.tpl.pm.length ? 2 : 1;
    did += Math.min(di.tpl.pm.length ? 2 : 1, ss.reduce((a, s) => a + (s.k === 'all' ? 2 : 1), 0));
  }
  const pct = planned ? Math.round(did / planned * 100) : 0;
  const tests = (PHASE_TESTS[ph.n] || []).map(t => { const v = t.hold ? best(t.ex, 's') : best(t.ex, 'r'); return { ...t, v, ok: v >= (t.hold || t.reps) }; });
  const daysIn = todayN() - startN + 1;
  return { pct, tests, ready: pct >= 75 && tests.every(t => t.ok) && daysIn >= 21, daysIn };
}

/* ---------- pictures ---------- */
const FIG = '<svg viewBox="0 0 64 64"><g class="b"><circle cx="32" cy="12" r="6"/><path d="M32 18v20M32 24l-12 8M32 24l12 8M32 38l-9 16M32 38l9 16"/></g></svg>';
function pic(id, cls = '') {
  const e = BY[id], n = esc(e ? e.img : id);
  return `<div class="pic ${cls}" data-img="${n}"><div class="ph">${FIG}<i>image soon</i></div><img class="s" src="images/${n}-start.jpg" alt="" loading="lazy"><img class="e" src="images/${n}-end.jpg" alt="${esc(e ? e.name : '')}" loading="lazy">${(cls === 'hero' || cls === 'stage') && typeof LOOPS !== 'undefined' && LOOPS[id] ? `<video class="loop" src="${esc(LOOPS[id])}" autoplay muted loop playsinline preload="auto" aria-label="${esc(e ? e.name : '')} animation"></video>` : ''}${(cls === 'hero' || cls === 'stage') ? (vidOf(id) ? `<button class="picvid" data-act="video" data-id="${esc(id)}">▶ Watch video</button>` : `<a class="picvid" href="${ytFind(id)}" target="_blank" rel="noopener">▶ Find a video</a>`) : ''}</div>`;
}
document.addEventListener('load', ev => { const t = ev.target; if (t.tagName === 'IMG' && t.classList.contains('s')) t.parentNode.classList.add('has'); }, true);
document.addEventListener('error', ev => {
  const t = ev.target; if (t.tagName !== 'IMG' || !t.parentNode || !t.parentNode.dataset) return;
  const n = t.parentNode.dataset.img;
  if (n && !t.dataset.pair) { t.dataset.pair = 1; t.style.objectPosition = t.classList.contains('e') ? 'right center' : 'left center'; t.src = `images/${n}.jpg`; return; }
  t.style.display = 'none';
  if (t.classList.contains('e')) t.parentNode.classList.add('solo');
}, true);

/* ---------- rendering ---------- */
const app = $('app');
let route = 'today', viewN = null, viewSess = null, calMonth = null, planWeek = null, focusBuilt = null, libCat = '', libQ = '';
function topBar(title) {
  return `<div class="top"><div class="logo"><svg viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="#ff5f2e"/><path d="M9 23V9h12M9 16h9M17 23l3-7 3 7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>${title || 'Flexforge'}</div>
  <div class="topr"><div class="pill" title="Day streak">${ICON.flame}<span>${streak()}</span></div><a class="ib" href="#more" aria-label="More">${ICON.more}</a></div></div>`;
}
const exRow = (it, i, ctx) => {
  const e = BY[it.id], dN = ctx.N === 'focus' ? 'focus' : (it.N || ctx.N), done = !!((S.done[dN] || {})[it.sess + ':' + it.id]);
  return `<li><button class="open" data-act="ex" data-id="${e.id}" data-i="${i}" data-sess="${it.sess}" data-n="${it.N || ''}">${pic(e.id)}<div class="info"><b>${esc(e.name)}</b><span class="a">${amt(it)}</span><em>${it.goal ? 'Goal: ' + esc(it.goal) : esc(e.cat)}${it.step > 0 ? ' · adjusted up' : it.step < 0 ? ' · adjusted down' : ''}</em></div></button>
  ${ctx.N === 'focus' ? '' : `<button class="chk" data-act="tick" data-id="${e.id}" data-sess="${it.sess}" data-n="${dN}" aria-pressed="${done}" aria-label="Mark ${esc(e.name)} done"><span>${ICON.check}</span></button>`}</li>`;
};

function vToday() {
  const N = viewN || todayN(), di = dayInfo(N), sess = viewSess || S.sess;
  const isToday = N === todayN();
  const wStart = (di.week - 1) * 7 + 1;
  const strip = Array.from({ length: 7 }, (_, i) => {
    const n = wStart + i, d = dateOf(addDays(S.start, n - 1)), ss = dayDone(keyOf(d));
    const dots = ss.map(s => `<s class="${s.k === 'pm' ? 'p' : ''}"></s>`).slice(0, 3).join('');
    return `<button class="wd${n === N ? ' on' : ''}" data-act="day" data-n="${n}">${'SMTWTFS'[d.getDay()]}<b>${d.getDate()}</b><i>${dots}</i></button>`;
  }).join('');
  const recovery = !di.tpl.pm.length;
  const items = itemsFor(N, sess), W = wrapFor(N, sess), all = W.pre.concat(items, W.post);
  const n = items.filter(it => (S.done[it.N] || {})[it.sess + ':' + it.id]).length;
  const amDay = amN(N), car = S.carry && S.carry.d === todayKey() ? S.carry : {};

  /* Offer to repeat yesterday's part when it was started but not finished (a part never started is a missed day: those don't stack). */
  const started = (n, k) => Object.keys(S.done[n] || {}).some(x => x.startsWith(k + ':') && S.done[n][x]);
  const unfinished = (n, k) => n >= 1 && (started(n, k) || car[k]) && !partDone(n, k);
  const offer = isToday ? [sess !== 'am' && unfinished(N - 1, 'pm') ? 'pm' : '', sess !== 'pm' && unfinished(amN(N) - 1, 'am') ? 'am' : ''].filter(Boolean) : [];
  const catchUp = isToday ? [car.pm && sess !== 'am' && !offer.includes('pm') ? 'Strength' : '', car.am && sess !== 'pm' && !offer.includes('am') ? 'Stretching' : ''].filter(Boolean) : [];
  const wrapPart = (L, t) => L.length ? `<div class="part">${t} · ${mins(L)} min · automatic</div><ul class="ex">${L.map((it, i) => exRow(it, i, { N: 'focus' })).join('')}</ul>` : '';
  const list0 = sess === 'all'
    ? `<div class="part">AM · Mobility + splits</div><ul class="ex">${items.filter(i => i.sess === 'am').map((it, i) => exRow(it, i, { N })).join('')}</ul>` +
      (recovery ? '' : `<div class="part">PM · Strength, holds + tendons</div><ul class="ex">${items.filter(i => i.sess === 'pm').map((it, i) => exRow(it, i, { N })).join('')}</ul>`)
    : items.length ? `<ul class="ex">${items.map((it, i) => exRow(it, i, { N })).join('')}</ul>` : `<div class="card empty">Recovery day: no PM session. Do the AM mobility, walk, and rest.</div>`;
  const list = wrapPart(W.pre, 'Warm-up') + (W.pre.length ? '<div class="part">Main workout</div>' : '') + list0 + wrapPart(W.post, 'Cool-down');
  const rem = S.rem.on ? '' : '';
  $('go').hidden = !items.length;
  return topBar() + `<header class="hero"><span class="tag">Phase ${di.ph.n} · ${esc(di.ph.name)} · Week ${Math.min(di.week, 16)} of 16 · v${APPV.slice(3)}</span>
    <div class="dnav"><h1>Day ${N}</h1><button data-act="day" data-n="${Math.max(1, N - 1)}" aria-label="Previous day">${ICON.left}</button><button data-act="day" data-n="${N + 1}" aria-label="Next day">${ICON.right}</button></div>
    <p class="sub">${esc(di.tpl.title)}${amDay !== N && sess !== 'pm' ? ` · Stretching from Day ${amDay} (${esc(dayInfo(amDay).tpl.title)})` : ''} · ${isToday ? 'Today' : nice(di.date)}${N > TOTAL ? ' · programme finished, repeating Phase 4' : ''}</p>
    <div class="week">${strip}</div></header>
    ${catchUp.length ? `<div class="banner">${catchUp.join(' and ')} carried over: finish ${catchUp.length > 1 ? 'them' : 'it'} to move on to the next day.</div>` : ''}
    ${offer.length ? `<div class="banner">Yesterday's ${offer.map(k => k === 'pm' ? 'strength' : 'stretching').join(' and ')} ${offer.length > 1 ? "aren't" : "isn't"} finished.<button data-act="repeatPart" data-k="${offer.join(',')}">Repeat today</button></div>` : ''}
    ${!isToday ? `<div class="banner">Viewing ${nice(di.date)}<button data-act="day" data-n="${todayN()}">Back to today</button></div>` : ''}
    ${isToday && daysSince((lastCheckin() || {}).d) >= 14 ? `<a class="row" href="#checkin" style="text-decoration:none;color:inherit"><span class="ic">${ICON.target}</span><div><b>${lastCheckin() ? 'Check-in test due' : 'Take your first check-in test'}</b><span>4 quick tests set your level for each body area</span></div>${ICON.chev}</a>` : ''}
    ${isToday && daysSince((S.depth[S.depth.length - 1] || {}).d) >= 7 ? `<a class="row" href="#progress" style="text-decoration:none;color:inherit"><span class="ic">${ICON.ruler}</span><div><b>Log your split depth</b><span>Weekly measurement that sets your stretch holds</span></div>${ICON.chev}</a>` : ''}
    ${isToday ? hangCard() + squatCard() + pushCard() : ''}
    <div class="seg" role="group" aria-label="Session">
      <button data-act="sess" data-s="am" aria-pressed="${sess === 'am'}">AM<small>Mobility + splits</small></button>
      <button data-act="sess" data-s="pm" aria-pressed="${sess === 'pm'}">PM<small>Strength + tendons</small></button>
      <button data-act="sess" data-s="all" aria-pressed="${sess === 'all'}">Merged<small>One session</small></button></div>
    <div class="stats"><div><b>${esc(S.level)}</b><span>Level</span></div><div><b>${items.length ? mins(all) : 0} min</b><span>Duration</span></div><div><b>${items.length ? kcal(all) : 0} kcal</b><span>Calories</span></div></div>
    <button class="row" data-act="settings"><span class="ic">${ICON.set}</span><div><b>Workout settings</b><span>Rest ${S.rest}s · Get ready ${S.ready}s · Warm-up ${S.warmup === 'On' ? 'on' : 'off'}</span></div>${ICON.chev}</button>
    <h2><span>Exercises (${items.length})</span><small>${n ? `${n} of ${items.length} done` : ''}</small></h2>${route !== 'focus' ? '<p class="tiphint">Tap the round circle on the right of an exercise to mark it done. Tap a green one again to undo it.</p>' : ''}${list}
    <a class="row" href="#routines" style="text-decoration:none;color:inherit;margin-top:16px"><span class="ic">${ICON.flame}</span><div><b>Quick routines</b><span>Short on time? Wake up, posture, desk, sleep, hips</span></div>${ICON.chev}</a>
    ${storageOK ? '' : '<p class="muted" style="margin:16px 20px">This browser is blocking storage, so progress will not be saved here.</p>'}`;
}

function vPlan() {
  const cur = dayInfo(todayN()), wk = planWeek || Math.min(cur.week, 16);
  const ph = dayInfo((wk - 1) * 7 + 1).ph;
  const grid = Array.from({ length: 16 }, (_, i) => { const w = i + 1, p = dayInfo(i * 7 + 1).ph.n; return `<button class="p${p}${w === Math.min(cur.week, 16) ? ' now' : ''}" data-act="pweek" data-w="${w}" aria-pressed="${w === wk}" aria-label="Week ${w}">${w}</button>`; }).join('');
  const days = Array.from({ length: 7 }, (_, i) => {
    const N = (wk - 1) * 7 + i + 1, di = dayInfo(N), ss = dayDone(di.date), am = planFor(amN(N), 'am'), pm = planFor(N, 'pm');
    const done = ss.length ? `<span class="ok">${ss.map(s => s.k.toUpperCase()).join(' + ')} done</span>` : N === todayN() ? '<span class="warn">Today</span>' : '';
    return `<button class="row" data-act="day" data-n="${N}"><span class="ic"><b style="font-size:14px">${N}</b></span><div><b>${esc(di.tpl.title)}</b><span>${nice(di.date)} · AM ${am.length} · PM ${pm.length ? pm.length : 'rest'} · ${mins(am.concat(pm))} min</span></div>${done}${ICON.chev}</button>`;
  }).join('');
  const r = readiness(cur.ph);
  return topBar() + `<header class="hero"><span class="tag">16-week programme</span><h1 class="sm">Phase ${cur.ph.n}: ${esc(cur.ph.name)}</h1><p class="sub">${esc(cur.ph.goal)}</p>
    <div class="phases">${grid}</div><p class="muted" style="margin:8px 0 0">Darker = later phase. Tap a week to see its days.</p></header>
    <div class="card"><h3>Week ${wk} · Phase ${ph.n} ${esc(ph.name)}</h3><p class="muted">${esc(ph.goal)}</p></div>${days}
    <h2>Phases</h2>${PHASES.map(p => `<div class="card"><b>Phase ${p.n} · ${esc(p.name)}</b> <span class="muted">weeks ${p.weeks[0]} to ${p.weeks[1]}</span><p class="muted">${esc(p.goal)}</p></div>`).join('')}
    <h2>Programme dates</h2><div class="card"><p>Started ${nice(S.start)} · today is Day ${todayN()}.</p>
    <p class="muted">Ready for Phase ${Math.min(cur.ph.n + 1, 4)}: ${r.ready ? '<span class="ok">yes</span>' : `not yet (${r.pct}% of sessions, ${r.tests.filter(t => t.ok).length} of ${r.tests.length} tests)`}.</p>
    <div class="frow" style="margin-top:10px"><button class="btn sm ghost" data-act="repeatWeek">Repeat this week</button>${cur.ph.n < 4 ? `<button class="btn sm dark" data-act="nextPhase">Start Phase ${cur.ph.n + 1} now</button>` : ''}</div></div>`;
}

function vFocus() {
  const f = S.focus, mode = f.mode || 'muscles';
  const chosen = mode === 'muscles' ? `<div class="chips">${CATS.map(c => `<button data-act="fmus" data-c="${esc(c)}" aria-pressed="${f.muscles.includes(c)}">${esc(c)}</button>`).join('')}</div>`
    : `<input type="search" id="fq" placeholder="Search exercises" value="${esc(libQ)}" aria-label="Search exercises"><div id="fres" class="list"></div>
       <div class="chips" style="margin-top:8px">${f.ex.map(id => `<button data-act="fex" data-id="${id}" aria-pressed="true">${esc(BY[id] ? BY[id].name : id)} ✕</button>`).join('')}</div>`;
  const built = focusBuilt || [];
  const track = [...new Set(f.ex.concat(built.map(b => b.id)))].filter(id => logsOf(id).length);
  const weekStart = addDays(todayKey(), -((new Date().getDay() + 6) % 7));
  const vol = f.muscles.map(c => {
    const ids = new Set(EX.filter(e => e.cat === c).map(e => e.id));
    const tw = S.logs.filter(l => ids.has(l.ex) && l.d >= weekStart).length, lw = S.logs.filter(l => ids.has(l.ex) && l.d >= addDays(weekStart, -7) && l.d < weekStart).length;
    return `<li><b>${esc(c)}</b><span>${tw} sets this week · ${lw} last week</span></li>`;
  }).join('');
  $('go').hidden = !built.length;
  return topBar() + `<header class="hero"><span class="tag">Focus mode</span><h1 class="sm">Train what you choose</h1><p class="sub">Pick muscle groups or exact exercises. Flexforge builds the session and tracks them.</p></header>
    <div class="seg two"><button data-act="fmode" data-m="muscles" aria-pressed="${mode === 'muscles'}">Muscles</button><button data-act="fmode" data-m="ex" aria-pressed="${mode === 'ex'}">Exercises</button></div>
    <div class="card">${chosen}<div class="field"><span>Session length</span><div class="chips">${[10, 15, 20, 30, 45].map(m => `<button data-act="fmin" data-m="${m}" aria-pressed="${f.min === m}">${m} min</button>`).join('')}</div></div>
    <button class="btn" style="margin-top:14px" data-act="fbuild">Build focus session</button></div>
    ${built.length ? `<h2><span>Focus session (${built.length})</span><small>${mins(built)} min · ${kcal(built)} kcal</small></h2><ul class="ex">${built.map((it, i) => exRow(it, i, { N: 'focus' })).join('')}</ul>` : ''}
    <h2>Your focus progress</h2>
    ${vol ? `<div class="card"><h3>Sets per muscle group</h3><ul class="list">${vol}</ul></div>` : ''}
    ${track.length ? track.map(id => progCard(id)).join('') : '<div class="card muted">Finish a focus session and your best holds and reps for those exercises appear here.</div>'}`;
}
function spark(vals) {
  if (vals.length < 2) return '';
  const mx = Math.max(...vals), mn = Math.min(...vals), sp = mx - mn || 1;
  const pts = vals.map((v, i) => `${(i / (vals.length - 1) * 100).toFixed(1)},${(28 - (v - mn) / sp * 24).toFixed(1)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 100 30" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="#ff5f2e" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
}
function progCard(id) {
  const e = BY[id], L = logsOf(id), f = e.type === 'reps' ? 'r' : 's';
  const byDay = {}; L.forEach(l => byDay[l.d] = Math.max(byDay[l.d] || 0, l[f] || 0));
  const vals = Object.keys(byDay).sort().map(k => byDay[k]).slice(-20), last = vals[vals.length - 1] || 0;
  return `<div class="card"><div class="frow"><b>${esc(e.name)}</b><span class="muted" style="flex:none">Best <b class="warn">${best(id, f)}${f === 's' ? 's' : ''}</b> · Last ${last}${f === 's' ? 's' : ''}</span></div>${spark(vals)}</div>`;
}

function vGoals() {
  const goals = allGoals();
  return topBar() + `<header class="hero"><span class="tag">Goals</span><h1 class="sm">Step by step</h1><p class="sub">Each step unlocks when your logs reach its target, or when you tick it. Switch a goal on to add its current step to your daily plan.</p></header>
    ${goals.map(g => {
      const i = goalIndex(g), st = g.steps[i], on = !!(S.goals[g.id] || {}).on, pct = Math.round(i / g.steps.length * 100);
      const d = g.measure ? bestDepth(g.measure) : null;
      return `<div class="card"><div class="frow"><h3 style="margin:0">${esc(g.name)}</h3><button class="btn sm ${on ? '' : 'ghost'}" style="flex:none" data-act="gon" data-g="${esc(g.id)}" aria-pressed="${on}">${on ? 'In my plan' : 'Add to plan'}</button></div>
        <div class="bar" style="margin-top:10px"><i style="width:${pct}%"></i></div>
        <p class="muted">${i >= g.steps.length ? '<span class="ok">Goal reached!</span>' : `Step ${i + 1} of ${g.steps.length}: <b style="color:var(--ink)">${esc(st.t)}</b>`}${d !== null ? ` · best depth ${d} cm` : ''}</p>
        <details><summary>All steps</summary><ol class="steps">${g.steps.map((s, j) => {
          const met = stepMet(g, s, j), cur = j === i;
          const have = s.ex && BY[s.ex] ? (s.hold ? `best ${best(s.ex, 's')}s` : s.reps ? `best ${best(s.ex, 'r')} reps` : '') : '';
          return `<li class="${met ? 'd' : cur ? 'c' : ''}"><span class="n">${met ? '✓' : j + 1}</span><div>${esc(s.t)}<small>${s.ex && BY[s.ex] ? esc(BY[s.ex].name) + (have ? ' · ' + have : '') : ''}</small></div><button class="chk" data-act="gtick" data-g="${esc(g.id)}" data-j="${j}" aria-pressed="${!!((S.goals[g.id] || {}).ticks || {})[j]}" aria-label="Tick step ${j + 1}"><span>${ICON.check}</span></button></li>`;
        }).join('')}</ol>${g.custom ? `<button class="btn sm ghost" style="margin-top:8px" data-act="gdel" data-g="${esc(g.id)}">Delete this goal</button>` : ''}</details></div>`;
    }).join('')}
    <h2>Add your own goal</h2><form class="card" id="goalForm"><label class="field"><span>Goal name</span><input name="name" required placeholder="e.g. Pistol squat"></label>
    <label class="field"><span>Steps, one per line</span><textarea name="steps" required placeholder="Box pistol to a high box, 3 × 5&#10;Box pistol to a low box, 3 × 5&#10;Full pistol squat"></textarea></label>
    <label class="field"><span>Exercise to add to your plan (optional)</span><select name="ex"><option value="">None</option>${EX.slice().sort((a, b) => a.name.localeCompare(b.name)).map(e => `<option value="${e.id}">${esc(e.name)}</option>`).join('')}</select></label>
    <label class="field"><span>Session</span><select name="session"><option value="pm">PM</option><option value="am">AM</option></select></label>
    <button class="btn" style="margin-top:14px">Add goal</button></form>`;
}

function vProgress() {
  const cur = dayInfo(todayN()), r = readiness(cur.ph), st = streak();
  const m = calMonth || todayKey().slice(0, 7), [y, mo] = m.split('-').map(Number);
  const first = new Date(y, mo - 1, 1), lead = (first.getDay() + 6) % 7, dim = new Date(y, mo, 0).getDate();
  const cells = Array.from({ length: lead }, () => '<span class="x"></span>').join('') + Array.from({ length: dim }, (_, i) => {
    const k = `${y}-${pad(mo)}-${pad(i + 1)}`, ss = dayDone(k), full = ss.some(s => s.k === 'all') || (ss.some(s => s.k === 'am') && ss.some(s => s.k === 'pm'));
    return `<span class="${full ? 'f' : ss.length ? 'a' : ''}${k === todayKey() ? ' t' : ''}">${i + 1}</span>`;
  }).join('');
  const wkS = addDays(todayKey(), -((new Date().getDay() + 6) % 7));
  const wkCount = S.sessions.filter(s => s.d >= wkS).length;
  const recent = [...new Set(S.logs.slice().reverse().map(l => l.ex))].filter(id => BY[id]).slice(0, 8);
  const dp = S.depth.slice(-12);
  const w = S.weights.slice(-1)[0];
  return topBar() + `<header class="hero"><span class="tag">Progress</span><h1 class="sm">${st} day streak</h1><p class="sub">${wkCount} session${wkCount === 1 ? '' : 's'} this week · ${S.sessions.length} in total · ${S.logs.length} sets logged</p></header>
    <div class="card"><div class="frow"><button class="ib" style="flex:none" data-act="cal" data-d="-1" aria-label="Previous month">${ICON.left}</button><h3 style="text-align:center;margin:0">${MON[mo - 1]} ${y}</h3><button class="ib" style="flex:none" data-act="cal" data-d="1" aria-label="Next month">${ICON.right}</button></div>
    <div class="cal">${'MTWTFSS'.split('').map(d => `<b>${d}</b>`).join('')}${cells}</div><p class="muted">Light = one session · orange = AM and PM (or merged)</p></div>
    <h2>Consistency</h2>${chartsCard()}
    <h2>Next phase</h2><div class="card"><b>Phase ${cur.ph.n} · ${esc(cur.ph.name)}</b> → ${cur.ph.n < 4 ? `Phase ${cur.ph.n + 1} · ${esc(PHASES[cur.ph.n].name)}` : 'finish line'}
      <p class="muted">Sessions done this phase: ${r.pct}% (aim for 75%) · day ${r.daysIn} of the phase</p><div class="bar"><i style="width:${r.pct}%"></i></div>
      <ul class="list">${r.tests.map(t => `<li><span>${esc(BY[t.ex].name)}</span><span>${t.v}${t.hold ? 's' : ''} / ${t.hold ? t.hold + 's' : t.reps + ' reps'} ${t.ok ? '<span class="ok">✓</span>' : ''}</span><button class="btn sm ghost" style="flex:none" data-act="ex" data-id="${t.ex}">Log</button></li>`).join('')}</ul>
      <p style="margin-top:10px">${r.ready ? '<span class="ok">You are ready for the next phase.</span>' : '<span class="muted">Keep going: you will be ready when sessions reach 75% and every test is met.</span>'}</p></div>
    <h2>Your levels</h2><a class="row" href="#checkin" style="text-decoration:none;color:inherit"><span class="ic">${ICON.target}</span><div><b>${Object.keys(AREA_NAME).map(a => { const L = a === 'flex' ? flexLevelFor() : checkLevel(a); return L ? AREA_NAME[a].split(' ')[0] + ' ' + L : null; }).filter(Boolean).join(' · ') || 'Not tested yet'}</b><span>${lastCheckin() ? 'Check-in ' + nice(lastCheckin().d) + (daysSince(lastCheckin().d) >= 14 ? ' · new test due' : '') : 'Take the check-in test'}</span></div>${ICON.chev}</a>
    <h2>Splits depth</h2><div class="card"><p class="muted">Distance from your hips to the floor in cm. 0 = full split. Log it weekly: your stretch holds and split variations follow it.</p>
      <form id="depthForm" class="frow" style="margin-top:8px"><input name="fl" type="number" inputmode="decimal" step="0.5" min="0" placeholder="Front L"><input name="fr" type="number" inputmode="decimal" step="0.5" min="0" placeholder="Front R"><input name="mid" type="number" inputmode="decimal" step="0.5" min="0" placeholder="Middle"><button class="btn sm" style="flex:none">Save</button></form>
      ${depthChart()}${dp.length ? `<details><summary>All measurements</summary><ul class="list">${dp.slice().reverse().map(d => `<li><span>${nice(d.d)}</span><span>Front L ${d.fl ?? '–'} · R ${d.fr ?? '–'} · Middle ${d.mid ?? '–'}</span></li>`).join('')}</ul></details>` : ''}</div>
    <a class="row" href="#photos" style="text-decoration:none;color:inherit"><span class="ic">${ICON.ruler}</span><div><b>Split photos</b><span>${S.photos.length ? S.photos.length + ' photo' + (S.photos.length === 1 ? '' : 's') + ' · compare side by side' : 'Take a weekly photo and compare'}</span></div>${ICON.chev}</a>
    ${kgCards() ? `<h2><span>Weights lifted</span><small>heaviest per day</small></h2>${kgCards()}` : ''}
    <h2><span>Holds and reps</span><small>best · last</small></h2>${recent.length ? recent.map(progCard).join('') : '<div class="card muted">Complete a workout and your logged holds and reps show up here.</div>'}
    <h2>Body weight</h2><a class="row" href="#weight" style="text-decoration:none;color:inherit"><span class="ic">${ICON.scale}</span><div><b>${w ? w.kg + ' kg' : 'No entries yet'}</b><span>${w ? 'Last weigh-in ' + nice(w.d) : 'Log your weight'}</span></div>${ICON.chev}</a>`;
}

function vMore() {
  const r = (href, ic, b, s) => `<a class="row" href="#${href}" style="text-decoration:none;color:inherit"><span class="ic">${ic}</span><div><b>${b}</b><span>${s}</span></div>${ICON.chev}</a>`;
  return topBar() + `<header class="hero"><span class="tag">More</span><h1 class="sm">Tools</h1><p class="sub">Timers, logs and settings.</p></header>
    ${r('routines', ICON.flame, 'Quick routines', ROUTINES.length + ' short sessions: wake up, posture, sleep and more')}
    ${r('photos', ICON.ruler, 'Split photos', S.photos.length ? S.photos.length + ' saved on this phone' : 'Weekly photos, side by side')}
    ${r('checkin', ICON.target, 'Check-in test', lastCheckin() ? 'Last ' + nice(lastCheckin().d) + ' · every 2 weeks' : 'Not done yet')}
    ${r('timer', ICON.glove, 'Boxing round timer', `${S.box.rounds} rounds × ${fmtT(S.box.round)} · rest ${S.box.rest}s`)}
    ${r('reminders', ICON.bell, 'Reminders', S.rem.on ? `AM ${S.rem.am} · PM ${S.rem.pm}` : 'Off')}
    ${r('weight', ICON.scale, 'Body-weight log', S.weights.length ? S.weights.slice(-1)[0].kg + ' kg' : 'No entries yet')}
    ${r('martial', ICON.belt, 'Martial arts', MODULES.map(m => m.name).join(', '))}
    ${r('library', ICON.book, 'Exercise library', `${EX.length} exercises in ${CATS.length} groups`)}
    ${r('setup', ICON.gear, 'Setup and backup', 'Start date, equipment, level, backup')}
    <p class="muted" style="margin:18px 20px">Your progress is saved on this device in this browser. Use Setup and backup to copy it somewhere safe.</p>`;
}

/* boxing timer */
const TPRESETS = { boxing: { label: 'Boxing', rounds: 3, round: 120, rest: 60, calls: 'On' }, drill: { label: 'BJJ drilling', rounds: 5, round: 180, rest: 30, calls: 'Off' }, roll: { label: 'BJJ rolling', rounds: 6, round: 300, rest: 60, calls: 'Off' } };
const COMBOS = ['1-2', '1-1-2', '1-2-3', '1-2-3-2', '1-6-3-2', '2-3-2', '1-2 slip 2', '3-2-3', '1-2-5-2', 'jab body jab', '1-2 roll 2-3', '5-6-3-2'];
let BX = { on: false, phase: 'idle', round: 0, end: 0, left: 0, paused: false, lastSec: -1, combo: '', comboAt: 0 };
function vTimer() {
  const b = S.box, ph = BX.phase, total = ph === 'rest' ? b.rest : ph === 'prep' ? b.prep : b.round;
  const left = BX.on ? BX.left : b.round, frac = BX.on ? clamp(left / total, 0, 1) : 1, C = 2 * Math.PI * 140;
  const opt = (k, vals, f) => `<div class="srow"><span>${f}</span><div class="chips">${vals.map(v => `<button data-act="box" data-k="${k}" data-v="${v}" aria-pressed="${b[k] == v}">${k === 'round' || k === 'rest' ? fmtT(v) + (v < 60 ? 's' : '') : k === 'prep' ? v + 's' : v}</button>`).join('')}</div></div>`;
  const bjj = S.box.mode === 'drill' || S.box.mode === 'roll';
  return topBar() + `<div class="timer"><h1 class="sm">${bjj ? 'Jiu-jitsu' : 'Boxing'} round timer</h1>
    <div class="ring ${ph === 'rest' ? 'rest' : ''}" id="ring"><svg viewBox="0 0 300 300"><circle class="bg" cx="150" cy="150" r="140"/><circle class="fg" id="ringFg" cx="150" cy="150" r="140" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - frac)}"/></svg>
    <div><span id="bxPh">${BX.on ? (ph === 'prep' ? 'GET READY' : ph === 'rest' ? 'REST' : 'ROUND ' + BX.round) : 'READY'}</span><b id="bxT">${fmtT(left)}</b><span id="bxR">${BX.on ? `${BX.round} / ${b.rounds}` : `${b.rounds} rounds`}</span></div></div>
    <div class="combo" id="bxC">${esc(BX.combo)}</div>
    <div class="ctrl">${BX.on ? `<button data-act="bxStop" aria-label="Stop">${ICON.close.replace('class="i"', '')}</button><button class="main" data-act="bxPause" aria-label="${BX.paused ? 'Resume' : 'Pause'}">${BX.paused ? ICON.play : ICON.pause}</button><button data-act="bxSkip" aria-label="Skip">${ICON.skip}</button>` : `<button class="main" data-act="bxStart" aria-label="Start">${ICON.play}</button>`}</div></div>
    <div class="card"><div class="srow"><span>Preset</span><div class="chips">${Object.entries(TPRESETS).map(([k, p]) => `<button data-act="tpreset" data-k="${k}" aria-pressed="${(S.box.mode || 'boxing') === k}">${p.label}</button>`).join('')}</div></div>${opt('rounds', [3, 4, 5, 6, 8, 10, 12], 'Rounds')}${opt('round', [60, 120, 180, 300, 360], 'Round length')}${opt('rest', [30, 45, 60], 'Rest')}${opt('prep', [5, 10, 15], 'Get ready')}${opt('calls', ['On', 'Off'], 'Combo call-outs')}
    <p class="muted">A bell starts and ends each round, with a clap warning 10 seconds before the end.${bjj ? ' Use drilling rounds for techniques and rolling rounds for sparring with a partner.' : ''} Boxing numbers: 1 jab, 2 cross, 3 lead hook, 4 rear hook, 5 lead uppercut, 6 rear uppercut.</p></div>`;
}
function bxGo(phase) {
  const b = S.box; BX.phase = phase; BX.left = phase === 'prep' ? b.prep : phase === 'rest' ? b.rest : b.round; BX.end = Date.now() + BX.left * 1000; BX.lastSec = BX.left;
  if (phase === 'round') { bell(1); BX.combo = ''; BX.comboAt = Date.now() + 6000; }
  if (phase === 'rest') { bell(3); BX.combo = 'Rest. Breathe.'; }
  draw();
}
function bxTick() {
  if (!BX.on || BX.paused) return;
  const left = Math.max(0, Math.ceil((BX.end - Date.now()) / 1000));
  if (left !== BX.lastSec) {
    BX.lastSec = left; BX.left = left;
    if (BX.phase === 'round' && left === 10) { tone(2000, 60, .3, 'square'); tone(2000, 60, .3, 'square', .15); }
    if (BX.phase !== 'round' && left <= 3 && left > 0) tone(880);
    if (left === 0) {
      if (BX.phase === 'prep') { BX.round = 1; bxGo('round'); return; }
      if (BX.phase === 'round') { if (BX.round >= S.box.rounds) { bell(4); BX.on = false; BX.phase = 'idle'; BX.combo = 'Workout done!'; keepAwake(false); S.sessions.push({ d: todayKey(), k: S.box.mode === 'drill' || S.box.mode === 'roll' ? 'jiu-jitsu' : 'boxing', min: Math.round(S.box.rounds * (S.box.round + S.box.rest) / 60) }); save(); draw(); return; } bxGo('rest'); return; }
      if (BX.phase === 'rest') { BX.round++; bxGo('round'); return; }
    }
    if (BX.phase === 'round' && S.box.calls === 'On' && Date.now() >= BX.comboAt) { BX.combo = COMBOS[Math.floor(Math.random() * COMBOS.length)]; BX.comboAt = Date.now() + 7000 + Math.random() * 5000; tone(1200, 80, .15); }
    if (route === 'timer') {
      const t = $('bxT'); if (t) t.textContent = fmtT(left);
      const fg = $('ringFg'), total = BX.phase === 'rest' ? S.box.rest : BX.phase === 'prep' ? S.box.prep : S.box.round, C = 2 * Math.PI * 140;
      if (fg) fg.setAttribute('stroke-dashoffset', C * (1 - left / total));
      const c = $('bxC'); if (c) c.textContent = BX.combo;
    }
  }
}
setInterval(bxTick, 200);

const PUSH_NAMES = ['Excellent', 'Good', 'Above average', 'Average', 'Below average', 'Needs work'];
const ageNow = () => S.born ? new Date().getFullYear() - S.born - (new Date().getMonth() < (S.bornM || 1) - 1 ? 1 : 0) : null;
function rateVal(k, v) {
  if (v === null || v === undefined) return null;
  if (k === 'push') {
    const a = ageNow(), t = typeof NORMS !== 'undefined' && S.sex && a ? (NORMS.push[S.sex] || {}) : null;
    const band = t ? Object.keys(t).map(Number).filter(b => a >= b).sort((x, y) => y - x)[0] : undefined;
    if (band === undefined) return { name: null, src: S.sex && a ? 'no norms loaded for your age group' : 'add your age and sex to compare' };
    const L = t[band], i = L.findIndex(x => v >= x);
    return { name: PUSH_NAMES[i < 0 ? 5 : i], src: `ACSM norms, ${S.sex === 'f' ? 'women' : 'men'} ${band}${band >= 60 ? '+' : '–' + (band + 9)}`, good: i >= 0 && i <= 3 };
  }
  const g = NORMS.guides[k]; if (!g) return null;
  const i = g.lim.findIndex(x => v >= x);
  return { name: g.names[i < 0 ? g.names.length - 1 : i], src: g.src, good: i >= 0 && i <= 2 };
}
function compareCard() {
  const C = S.checkins;
  const c = C[C.length - 1] || {}, p = C.length > 1 ? C[C.length - 2] : null, p2 = C.length > 2 ? C[C.length - 3] : null;
  const rows = [['push', 'Push-ups', 'reps'], ['hang', 'Dead hang', 's'], ['plank', 'Forearm plank', 's'], ['wall', 'Wall sit', 's']].filter(([k]) => c[k] !== null && c[k] !== undefined).map(([k, label, u]) => {
    const r = rateVal(k, c[k]), pv = p && p[k], ch = pv ? Math.round((c[k] - pv) / pv * 100) : null;
    const flat2 = p2 && p2[k] && pv && c[k] <= pv * 1.02 && pv <= p2[k] * 1.02;
    const trend = ch === null ? '' : ch >= 5 ? `<span class="ok">+${ch}% since last check-in</span>` : ch <= -5 ? `<span class="warn">${ch}% since last check-in</span>` : `<span>about the same as last time</span>`;
    return `<li style="display:block"><div style="display:flex;justify-content:space-between"><span>${label}: <b>${c[k]} ${u}</b></span><b>${r && r.name ? r.name : '–'}</b></div><p class="muted" style="margin:2px 0 0">${r ? esc(r.src) : ''}${trend ? ' · ' + trend : ''}${flat2 ? ' · flat for 2 check-ins: sleep and rest well, or rate exercises "Too hard" so they ease off' : ''}</p></li>`;
  }).join('');
  const prof = S.sex && S.born ? `${S.sex === 'm' ? 'Male' : 'Female'}, ${ageNow()}` : 'Not set';
  return `<div class="card"><h3>How you compare</h3>${rows ? `<ul class="list">${rows}</ul>` : '<p class="muted">Save your first check-in below to see how you compare.</p>'}
    <p class="muted">Early on, most beginners get noticeably better between check-ins. Steady gains matter more than the rating. Profile: ${prof}.</p>
    <details style="margin-top:8px"><summary class="muted">Age and sex for comparisons</summary><div class="frow" style="margin-top:8px">
    <select id="profSex" aria-label="Sex"><option value="">Sex</option><option value="m"${S.sex === 'm' ? ' selected' : ''}>Male</option><option value="f"${S.sex === 'f' ? ' selected' : ''}>Female</option></select>
    <input id="profBorn" type="number" inputmode="numeric" min="1920" max="2015" placeholder="Birth year" value="${S.born || ''}" aria-label="Birth year">
    <input id="profBornM" type="number" inputmode="numeric" min="1" max="12" placeholder="Month" value="${S.bornM || ''}" aria-label="Birth month"></div></details></div>`;
}
function vCheckin() {
  const c = lastCheckin() || {};
  const test = (f, label, unit, hold, hint) => `<div class="card"><div class="frow"><div><b>${label}</b><p class="muted">${hint}</p></div></div>
    <div class="frow" style="margin-top:8px"><input name="${f}" type="number" inputmode="numeric" min="0" max="999" placeholder="${unit}" value="" aria-label="${label}">${hold ? `<button type="button" class="btn sm dark" style="flex:none" data-act="sw" data-f="${f}">Start timer</button>` : ''}</div>
    ${c[f] !== undefined && c[f] !== null ? `<p class="muted">Last time: ${c[f]} ${unit}</p>` : ''}</div>`;
  const lv = Object.keys(AREA_NAME).map(a => { const L = a === 'flex' ? flexLevelFor() : checkLevel(a); return `<li><span>${AREA_NAME[a]}</span><b>${L ? LEVEL_NAME[L] : '<span class="muted">not tested</span>'}</b></li>`; }).join('');
  return topBar() + `<header class="hero"><span class="tag">Check-in test</span><h1 class="sm">Find your level</h1><p class="sub">Every 2 weeks, test yourself once. Your results set the level of exercises for each body area. ${lastCheckin() ? 'Last check-in ' + nice(lastCheckin().d) + '.' : ''}</p></header>
    <div class="card"><h3>Your levels now</h3><ul class="list">${lv}</ul><p class="muted">Overall intensity from effort ratings: ${Math.round((S.dayAdj || 1) * 100)}% · ${Object.values(S.adapt).filter(a => a.step || a.to).length} exercises adjusted from your feedback.</p></div>
    ${compareCard()}
    <form id="ciForm">
    ${test('push', 'Max push-ups', 'reps', false, 'Full push-ups with good form, no rest. Use knee push-ups if you cannot do one, and enter 0.')}
    ${test('hang', 'Dead hang', 'seconds', true, 'Hang from a bar with straight arms as long as you can. Skip if you have no bar.')}
    ${test('pullups', 'Strict pull-ups (optional)', 'reps', false, 'Only if you can do at least one.')}
    ${test('plank', 'Forearm plank', 'seconds', true, 'Hold a straight forearm plank until your form breaks.')}
    ${test('wall', 'Wall sit', 'seconds', true, 'Back on the wall, thighs parallel to the floor, as long as you can.')}
    <div class="card"><b>Split depth</b><p class="muted">Logged in Progress, weekly. Latest: front ${latestDepth('Front split') ?? '–'} cm · middle ${latestDepth('Middle split') ?? '–'} cm.</p><a class="btn sm ghost" href="#progress" style="margin-top:8px">Log split depth</a></div>
    <div style="margin:14px 16px 0"><button class="btn">Save check-in</button></div></form>`;
}
let SW = null;
function swToggle(f, b) {
  const inp = document.querySelector(`#ciForm [name=${f}]`); if (!inp) return;
  if (SW && SW.f === f) { clearInterval(SW.h); SW = null; b.textContent = 'Start timer'; tone(1320, 300); return; }
  if (SW) clearInterval(SW.h);
  const t0 = Date.now(); tone(880, 150); b.textContent = 'Stop';
  SW = { f, h: setInterval(() => { inp.value = Math.floor((Date.now() - t0) / 1000); }, 250) };
}
function vWeight() {
  const W = S.weights.slice().sort((a, b) => a.d < b.d ? -1 : 1);
  const last = W[W.length - 1], first = W[0];
  return topBar() + `<header class="hero"><span class="tag">Body weight</span><h1 class="sm">${last ? last.kg + ' kg' : 'Log your weight'}</h1><p class="sub">${W.length > 1 ? `${(last.kg - first.kg > 0 ? '+' : '') + (last.kg - first.kg).toFixed(1)} kg since ${nice(first.d)}` : 'Weigh in at the same time of day, ideally in the morning.'}</p></header>
    <form class="card" id="wForm"><div class="frow"><input name="kg" type="number" inputmode="decimal" step="0.1" min="20" max="300" placeholder="kg" required aria-label="Weight in kg"><input name="d" type="date" value="${todayKey()}" aria-label="Date"><button class="btn sm" style="flex:none">Save</button></div></form>
    ${W.length > 1 ? `<div class="card">${spark(W.slice(-30).map(w => w.kg))}<p class="muted">Last ${Math.min(30, W.length)} entries</p></div>` : ''}
    <div class="card"><ul class="list">${W.slice().reverse().map(w => `<li><span>${nice(w.d)}</span><b>${w.kg} kg</b><button class="btn sm ghost" style="flex:none" data-act="wdel" data-d="${w.d}">Delete</button></li>`).join('') || '<li class="muted">No entries yet.</li>'}</ul>
    <p class="muted">Your latest weight is used for calorie estimates.</p></div>`;
}

function calLink(title, time) {
  const t = time.replace(':', '') + '00', d = todayKey().replace(/-/g, '');
  const [h, m] = time.split(':').map(Number), e = new Date(2000, 0, 1, h, m + 30), te = pad(e.getHours()) + pad(e.getMinutes()) + '00';
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${d}T${t}/${d}T${te}&recur=${encodeURIComponent('RRULE:FREQ=DAILY')}&details=${encodeURIComponent('Open Flexforge and press Start.')}`;
}
function vReminders() {
  const R = S.rem;
  const perm = 'Notification' in window ? Notification.permission : 'unsupported';
  return topBar() + `<header class="hero"><span class="tag">Reminders</span><h1 class="sm">Never miss a session</h1><p class="sub">Flexforge reminds you while it is open. For reminders when it is closed, add them to your calendar.</p></header>
    <div class="card"><div class="srow"><span>Reminders</span><div class="chips"><button data-act="remOn" data-v="1" aria-pressed="${R.on}">On</button><button data-act="remOn" data-v="0" aria-pressed="${!R.on}">Off</button></div></div>
    <label class="srow"><span>AM session</span><input type="time" id="remAm" value="${R.am}" style="width:auto"></label>
    <label class="srow"><span>PM session</span><input type="time" id="remPm" value="${R.pm}" style="width:auto"></label>
    <div class="srow"><span>Phone notifications: ${perm === 'granted' ? '<span class="ok">allowed</span>' : perm === 'denied' ? 'blocked' : perm === 'unsupported' ? 'not available here' : 'not yet allowed'}</span>${perm === 'default' ? '<button class="btn sm ghost" data-act="remPerm">Allow</button>' : ''}</div>
    <button class="btn ghost" style="margin-top:10px" data-act="remTest">Test reminder</button></div>
    <h2>Add to your calendar</h2><div class="card"><p class="muted">Creates a daily repeating event in Google Calendar, which reminds you even when the app is closed.</p>
    <div class="frow" style="margin-top:10px"><a class="btn sm dark" href="${calLink('Flexforge AM: mobility + splits', R.am)}" target="_blank" rel="noopener">AM at ${R.am}</a><a class="btn sm dark" href="${calLink('Flexforge PM: strength + tendons', R.pm)}" target="_blank" rel="noopener">PM at ${R.pm}</a></div></div>`;
}
function remind(title) {
  tone(988, 150); tone(1318, 250, .25, 'sine', .18); toast(title);
  try { if ('Notification' in window && Notification.permission === 'granted') new Notification('Flexforge', { body: title }); } catch (e) {}
}
setInterval(() => {
  const R = S.rem; if (!R.on) return;
  const n = new Date(), hm = pad(n.getHours()) + ':' + pad(n.getMinutes()), k = todayKey();
  ['am', 'pm'].forEach(s => { if (R[s] === hm && R.fired[k + s] !== 1) { R.fired = { [k + s]: 1, ...Object.fromEntries(Object.entries(R.fired).filter(([x]) => x.startsWith(k))) }; save(); remind(`Time for your ${s.toUpperCase()} session (Day ${todayN()}).`); } });
}, 20000);

function drillList(r) {
  const ids = r.ex.filter(id => BY[id]), nv = ids.filter(id => vidOf(id)).length;
  return `<details class="drills"><summary>Drills${nv ? ` · ▶ ${nv} video${nv > 1 ? 's' : ''}` : ''}</summary><ul>${ids.map(id => `<li><button class="dname" data-act="ex" data-id="${id}">${esc(BY[id].name)}</button>${vidOf(id) ? `<button class="dvid" data-act="video" data-id="${id}" aria-label="Watch ${esc(BY[id].name)}">▶ Video</button>` : ''}</li>`).join('')}</ul></details>`;
}
function vMartial() {
  return topBar() + `<header class="hero"><span class="tag">Martial arts</span><h1 class="sm">Modules</h1><p class="sub">Each module has its own guidelines. More can be added in library.js.</p></header>
    ${MODULES.map(m => `<div class="card"><div class="mod"><span class="ic">${esc(m.name[0])}</span><div><h3 style="margin:0">${esc(m.name)}</h3><span class="${m.status === 'Planned' ? 'muted' : 'ok'}">${esc(m.status)}</span><p>${esc(m.about)}</p></div></div>
      ${(m.sessions || []).length ? `<ul class="list" style="margin-top:8px">${m.sessions.map(r => { const its = routineItems(r); return `<li><span><b>${esc(r.name)}</b><br><span class="muted" style="font-size:13px">${esc(r.desc)} · ${its.length} moves · ${mins(its)} min</span>${drillList(r)}</span><button class="btn sm" style="flex:none;align-self:flex-start" data-act="modSess" data-m="${esc(m.id)}" data-s="${esc(r.id)}">Start</button></li>`; }).join('')}</ul>` : ''}
      <details ${m.id === 'boxing' ? 'open' : ''}><summary>Guidelines</summary><ol class="ol">${m.guidelines.map(g => `<li>${esc(g)}</li>`).join('')}</ol></details>
      <div class="frow" style="margin-top:10px">${m.tool === 'timer' ? `<button class="btn sm dark" data-act="modTimer" data-m="${esc(m.id)}">Round timer</button>` : ''}<button class="btn sm ghost" data-act="modFocus" data-m="${esc(m.id)}">Build a session</button></div></div>`).join('')}`;
}

function vLibrary() {
  const q = libQ.toLowerCase();
  const list = EX.filter(e => (!libCat || e.cat === libCat) && (!q || (e.name + ' ' + e.mus + ' ' + e.cat).toLowerCase().includes(q)));
  return topBar() + `<header class="hero"><span class="tag">Library</span><h1 class="sm">${EX.length} exercises</h1><p class="sub">Grouped by what each exercise trains. Edit them in library.js.</p></header>
    <div class="search"><input type="search" id="libq" placeholder="Search by name or muscle" value="${esc(libQ)}" aria-label="Search library"></div>
    <div class="card"><div class="chips"><button data-act="lcat" data-c="" aria-pressed="${!libCat}">All</button>${CATS.map(c => `<button data-act="lcat" data-c="${esc(c)}" aria-pressed="${libCat === c}">${esc(c)}</button>`).join('')}</div></div>
    <div class="card"><b>Pictures</b><p class="muted">Save two square images per exercise in the images folder: <code>name-start.jpg</code> and <code>name-end.jpg</code>, or one wide picture <code>name.jpg</code> with the start on the left half and the end on the right half. The name for each exercise is shown when you open it.</p><button class="btn sm ghost" style="margin-top:8px" data-act="imgCheck">List missing pictures</button><div id="imgOut"></div></div>
    <h2><span>${list.length} shown</span></h2><ul class="ex" id="libList">${list.slice(0, 80).map(e => `<li><button class="open" data-act="ex" data-id="${e.id}">${pic(e.id)}<div class="info"><b>${esc(e.name)}</b><span class="a">${amt(dose(e))}</span><em>${esc(e.cat)} · ${esc(e.mus)}</em></div></button></li>`).join('')}</ul>
    ${list.length > 80 ? `<p class="muted" style="margin:0 20px">Showing 80 of ${list.length}. Search or pick a group to narrow it down.</p>` : ''}`;
}

function vSetup() {
  return topBar() + `<header class="hero"><span class="tag">Setup</span><h1 class="sm">Your setup</h1><p class="sub">The plan only uses equipment you have.</p></header>
    <div class="card"><label class="field"><span>Programme start date (Day 1)</span><input type="date" id="startDate" value="${S.start}"></label>
    <div class="field"><span>Level</span><div class="chips">${Object.keys(LVL).map(l => `<button data-act="opt" data-k="level" data-v="${l}" aria-pressed="${S.level === l}">${l}</button>`).join('')}</div></div>
    <div class="field"><span>Default session</span><div class="chips">${[['am', 'AM'], ['pm', 'PM'], ['all', 'Merged']].map(([v, l]) => `<button data-act="opt" data-k="sess" data-v="${v}" aria-pressed="${S.sess === v}">${l}</button>`).join('')}</div></div>
    <div class="field"><span>Equipment I have (bodyweight and wall are always included)</span><div class="chips">${EQUIPMENT.map(q => `<button data-act="equip" data-v="${q}" aria-pressed="${S.equip.includes(q)}">${q}</button>`).join('')}</div></div></div>
    <h2>Backup</h2><div class="card"><p class="muted">Everything is stored on this device. Copy a backup now and then, and paste it here to restore on a new phone or the PC version.</p>
    <div class="frow" style="margin-top:10px"><button class="btn sm dark" data-act="bkCopy">Copy backup</button><button class="btn sm ghost" data-act="bkFile">Download file</button></div>
    <label class="field"><span>Restore from a backup</span><textarea id="bkText" placeholder="Paste backup text here"></textarea></label>
    <div class="frow"><button class="btn sm ghost" data-act="bkRestore">Restore pasted backup</button><label class="btn sm ghost">Open file<input type="file" id="bkIn" accept=".json,application/json,text/plain" hidden></label></div></div>
    <h2>Reset</h2><div class="card"><p class="muted">Deletes all progress on this device.</p><button class="btn sm ghost" style="margin-top:8px" data-act="reset">Reset everything</button></div>`;
}

/* ---------- sheets ---------- */
function openSheet(html) { $('sheet').innerHTML = '<div class="grab"></div>' + html; $('dim').classList.add('open'); }
const closeSheet = () => $('dim').classList.remove('open');
function sheetSettings() {
  const ch = (k, vals, fmt) => `<div class="chips">${vals.map(v => `<button data-act="opt" data-k="${k}" data-v="${v}" aria-pressed="${S[k] == v}">${fmt ? fmt(v) : v}</button>`).join('')}</div>`;
  openSheet(`<h3>Workout settings</h3><p class="muted" style="margin:-6px 0 8px;font-size:12px">App version ${APPV}</p>
    <div class="srow"><span>Rest between sets</span>${ch('rest', [10, 15, 20, 30, 45, 60, 90], v => v + 's')}</div>
    <div class="srow"><span>Rest before a new exercise (not warm-up, cool-down or quick routines)</span>${ch('restEx', [20, 30, 45, 60, 90, 120], v => v + 's')}</div>
    <div class="srow"><span>Get-ready countdown</span>${ch('ready', [3, 5, 10, 15], v => v + 's')}</div>
    <div class="srow"><span>Beeps</span>${ch('sound', ['On', 'Off'])}</div>
    <div class="srow"><span>Voice: how-to, 3-2-1, "halfway"</span>${ch('voice', ['On', 'Off'])}</div>
    <div class="srow"><span>Voice speed</span><div class="chips">${[[0.7, 'Slow'], [0.85, 'Normal'], [1, 'Fast']].map(([v, t]) => `<button data-act="vrate" data-v="${v}" aria-pressed="${(S.vrate || 0.85) == v}">${t}</button>`).join('')}<button class="btn sm ghost" style="display:inline-flex" data-act="vtest">▶ Test voice</button></div></div>
    <div class="srow"><span>Warm-up and cool-down (PM and merged)</span>${ch('warmup', ['On', 'Off'])}</div>
    <div class="srow"><span>Level</span>${ch('level', Object.keys(LVL))}</div>
    <div class="srow"><span>Overall intensity (from your effort ratings)</span><span><b>${Math.round((S.dayAdj || 1) * 100)}%</b>${S.dayAdj !== 1 ? ' <button class="btn sm ghost" style="display:inline-flex" data-act="dayAdjReset">Reset</button>' : ''}</span></div>
    <div class="srow"><span>Body weight for calories</span><b>${S.weight} kg</b></div>
    <button class="btn dark" style="margin-top:12px" data-act="close">Done</button>`);
}
let exCtx = null;
const you = t => String(t).replace(/\bherself\b/g, 'yourself').replace(/\bher\b/g, 'your').replace(/\bshe is\b/gi, 'you are').replace(/\bshe\b/gi, 'you').replace(/\bhers\b/g, 'yours');
const cap = t => t ? t[0].toUpperCase() + t.slice(1) : t;
function howTo(id) {
  const p = typeof POSES !== 'undefined' && POSES[id]; if (!p) return '';
  return `<div class="howto"><b>How to do it</b><ol><li><span>Start:</span> ${esc(cap(you(p[0])))}.</li><li><span>Move to:</span> ${esc(cap(you(p[1])))}.</li><li><span>Then:</span> ${BY[id] && BY[id].type === 'reps' ? 'go back to the start with control. That is one rep.' : BY[id] && BY[id].move ? 'keep moving between the two, smoothly, until the time is up.' : 'hold this position, breathing slowly.'}</li></ol></div>`;
}
function sheetEx(id, ctx) {
  const e = BY[id]; if (!e) return; exCtx = ctx || null;
  const L = logsOf(id).slice(-8).reverse(), f = e.type === 'reps' ? 'r' : 's';
  const alts = ctx && ctx.sess ? EX.filter(x => x.cat === e.cat && x.id !== id && eqOK(x)).slice(0, 60) : [];
  openSheet(`${pic(id, 'hero')}<h3 style="text-transform:uppercase;text-align:center">${esc(e.name)}</h3>
    <p class="muted" style="text-align:center">${esc(e.cat)} · ${esc(e.mus)}</p>
    ${howTo(id)}
    <div class="srow"><span>Default dose</span><b>${amt(dose(e))}</b></div>
    <div class="srow"><span>Type · level</span><span>${e.move ? 'keep moving' : e.type === 'time' ? 'hold' : esc(e.type)} · ${['', 'beginner', 'intermediate', 'advanced'][e.level]}</span></div>
    <div class="srow"><span>Equipment</span><span>${esc(e.eq.join(', '))}</span></div>
    <div class="srow"><span>Picture files</span><code style="font-size:13px">${esc(e.img)}-start.jpg<br>${esc(e.img)}-end.jpg</code></div>
    ${(() => { const a = S.adapt[id], to = a && a.to && BY[a.to]; return a && (a.step || to) ? `<div class="srow"><span>Adapted to you</span><span>${a.step ? (a.step > 0 ? '+' : '') + a.step * 15 + '% reps or hold time' : ''}${to ? (a.step ? ' · ' : '') + 'now done as ' + esc(to.name) : ''} <button class="btn sm ghost" style="display:inline-flex;margin-left:6px" data-act="adaptReset" data-id="${id}">Reset</button></span></div>` : ''; })()}
    <div class="srow"><span>Best</span><b class="warn">${best(id, f) || '–'}${f === 's' && best(id, f) ? 's' : ''}</b></div>
    ${isLoaded(e) ? `<label class="srow"><span>Weight you use (kg)</span><input id="kgIn" data-id="${id}" type="number" inputmode="decimal" step="0.5" min="0" value="${S.load[id] || ''}" placeholder="kg" style="width:110px"></label>` : ''}
    <form id="logForm" class="frow" style="margin-top:10px"><input name="v" type="number" inputmode="numeric" min="1" max="3600" required placeholder="${f === 's' ? (e.move ? 'Seconds done' : 'Seconds held') : 'Reps done'}" aria-label="Value"><button class="btn sm" style="flex:none">Log a set</button></form>
    ${L.length ? `<ul class="list">${L.map(l => `<li><span>${nice(l.d)}</span><b>${l.r ? l.r + ' reps' : l.s + 's'}${l.kg ? ' · ' + l.kg + ' kg' : ''}</b></li>`).join('')}</ul>` : ''}
    ${alts.length ? `<label class="field"><span>Swap for another ${esc(e.cat)} exercise</span><select id="swapSel"><option value="">Choose…</option>${alts.map(a => `<option value="${a.id}">${esc(a.name)} (level ${a.level})</option>`).join('')}</select></label>` : ''}
    <div class="srow"><span>Video</span>${vidOf(id) ? `<button class="btn sm" style="display:inline-flex" data-act="video" data-id="${id}">▶ Watch how</button>` : `<a class="btn sm" style="display:inline-flex;text-decoration:none" href="${ytFind(id)}" target="_blank" rel="noopener">▶ Find on YouTube</a>`}</div>
    ${typeof POSES !== 'undefined' && POSES[id] ? `<div class="srow"><span>Gemini picture prompts</span><div class="chips"><button data-act="copyPrompt" data-id="${id}" data-w="0">Copy start prompt</button><button data-act="copyPrompt" data-id="${id}" data-w="1">Copy end prompt</button></div></div>` : ''}
    <div class="frow" style="margin-top:12px"><button class="btn sm ghost" data-act="toFocus" data-id="${id}">${S.focus.ex.includes(id) ? 'In focus list' : 'Add to focus'}</button><button class="btn sm dark" data-act="close">Close</button></div>`);
}

/* ---------- in-app video (optional, from VIDEOS in library.js) ---------- */
const ytFind = id => 'https://www.youtube.com/results?search_query=' + encodeURIComponent((BY[id] ? BY[id].name.replace(/\(.*?\)/g, '') : id) + ' exercise how to');
const vidOf = id => { const v = typeof VIDEOS !== 'undefined' && VIDEOS[id]; if (!v) return null; const [url, st, en] = Array.isArray(v) ? v : [v, 0, 0]; return url ? { url, st: +st || 0, en: +en || 0 } : null; };
let vidTimer = 0;
function vidEmbed(v) {
  const yt = v.url.match(/(?:shorts\/|youtu\.be\/|[?&]v=|embed\/)([\w-]{11})/);
  if (yt) return { src: `https://www.youtube-nocookie.com/embed/${yt[1]}?playsinline=1&autoplay=1&rel=0&modestbranding=1${v.st ? '&start=' + Math.floor(v.st) : ''}${v.en ? '&end=' + Math.ceil(v.en) : ''}`, fb: false };
  if (/facebook\.com|fb\.watch/.test(v.url)) return { src: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(v.url)}&show_text=false&autoplay=true&mute=false${v.st ? '&t=' + Math.floor(v.st) : ''}`, fb: true };
  return null;
}
let fbP = null, fbPoll = 0, fbSDK = null;
function loadFB() {
  if (fbSDK) return fbSDK;
  fbSDK = new Promise((ok, no) => {
    window.fbAsyncInit = () => { FB.init({ xfbml: false, version: 'v19.0' }); ok(); };
    const sc = document.createElement('script'); sc.src = 'https://connect.facebook.net/en_US/sdk.js'; sc.async = true; sc.onerror = no; document.head.appendChild(sc);
    setTimeout(no, 8000);
  });
  fbSDK.catch(() => { fbSDK = null; });
  return fbSDK;
}
function fbEnd(v) { // pause at the end second and offer a replay
  if (fbP) try { fbP.pause(); } catch (e) {}
  clearInterval(fbPoll); const o = document.createElement('div'); o.className = 'vidend'; o.innerHTML = '<button class="btn sm" data-vact="replay">↻ Replay clip</button>'; $('vidFrame').appendChild(o);
}
function openVideo(id) {
  const v = vidOf(id), e = BY[id]; if (!v) return;
  if (P && !P.paused && P.phase !== 'ready') pPause(true);
  if (typeof speechSynthesis !== 'undefined') speechSynthesis.cancel();
  const em = vidEmbed(v), box = $('vid');
  const iframe = () => { $('vidFrame').innerHTML = `<iframe src="${esc(em.src)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" title="${esc(e.name)} video"></iframe>`; };
  const play = () => {
    clearTimeout(vidTimer); clearInterval(fbPoll);
    if (!em) { $('vidFrame').innerHTML = `<p class="muted" style="padding:24px;text-align:center">This video can't play inside the app.</p>`; return; }
    if (!em.fb) return iframe();
    if (fbP && $('vidFrame').querySelector('.fb-video')) { $('vidFrame').querySelector('.vidend')?.remove(); try { fbP.seek(v.st); fbP.play(); } catch (x) {} return watch(); }
    // Facebook: use the official SDK player so the clip can stop at the end second
    const fid = 'ffv' + Date.now(); $('vidFrame').innerHTML = `<div id="${fid}" class="fb-video" data-href="${esc(v.url)}" data-width="400" data-show-text="false" data-allowfullscreen="true" data-autoplay="true"></div>`;
    loadFB().then(() => {
      const h = msg => { if (msg.type !== 'video' || msg.id !== fid) return; fbP = msg.instance; try { fbP.seek(v.st); fbP.play(); } catch (x) {} watch(); FB.Event.unsubscribe('xfbml.ready', h); };
      FB.Event.subscribe('xfbml.ready', h); FB.XFBML.parse($('vidFrame'));
    }).catch(() => { iframe(); if (v.en > v.st) vidTimer = setTimeout(() => fbEnd(v), (v.en - v.st) * 1000 + 4000); });
  };
  const watch = () => { clearInterval(fbPoll); if (!(v.en > v.st)) return; fbPoll = setInterval(() => { try { if (fbP.getCurrentPosition() >= v.en - 0.3) fbEnd(v); } catch (x) {} }, 120); };
  box.innerHTML = `<div class="vidcard"><div class="vidtop"><b>${esc(e.name)}</b><button class="btn sm dark" data-vact="close" aria-label="Close video">Close</button></div><div id="vidFrame" class="vidframe"></div><div class="vidfoot muted">${v.st || v.en ? `Clip ${fmtT(Math.floor(v.st))}–${v.en ? fmtT(Math.round(v.en)) : 'end'} · ` : ''}<a href="${esc(v.url)}" target="_blank" rel="noopener">Open original</a></div></div>`;
  box.classList.add('open'); fbP = null; play();
  box.onclick = ev => { const b = ev.target.closest('[data-vact]'); if (ev.target === box || (b && b.dataset.vact === 'close')) closeVideo(); else if (b && b.dataset.vact === 'replay') play(); };
}
window.__vid = () => { try { return { sdk: typeof FB, fb: !!fbP, pos: fbP ? fbP.getCurrentPosition() : null, end: !!document.querySelector("#vidFrame .vidend") }; } catch (x) { return String(x); } };
function closeVideo() { clearTimeout(vidTimer); clearInterval(fbPoll); try { fbP && fbP.pause(); } catch (x) {} fbP = null; const box = $('vid'); box.classList.remove('open'); box.innerHTML = ''; }

/* ---------- player ---------- */
let P = null;
const daily = k => k === 'hang' || k === 'squat' || k === 'pushup';
function startPlayer(items, meta) {
  const Q = [];
  items.forEach((it, ii) => { const sides = it.side ? ['Right', 'Left'] : ['']; for (let s = 1; s <= it.sets; s++) sides.forEach(sd => Q.push({ it, ii, set: s, side: sd })); });
  if (!Q.length) return;
  P = { told: {}, Q, i: 0, phase: 'ready', end: 0, left: 0, paused: false, last: -1, reps: 0, done: {}, ok: {}, sets: {}, chk: null, newEx: false, tok: 0, meta, t0: Date.now(), workStart: 0 };
  tone(660, 1, .001); keepAwake(true); $('player').classList.add('open'); pGo('ready');
}
function describe(q, full) {
  const it = q.it, e = BY[it.id], kg = S.load[it.id];
  const secs = it.hold >= 60 ? Math.floor(it.hold / 60) + ' minute' + (it.hold >= 120 ? 's' : '') + (it.hold % 60 ? ' ' + (it.hold % 60) + ' seconds' : '') : it.hold + ' seconds';
  const target = it.type === 'reps' ? `${it.reps} reps` : moving(it) ? `${secs}, keep moving` : `hold ${secs}`;
  const side = q.side ? `, ${q.side.toLowerCase()} side` : '';
  const alt = it.alt ? ', alternate left and right' : '';
  if (!full) return `Set ${q.set} of ${it.sets}${side}. ${target}${alt}.`;
  const p = typeof POSES !== 'undefined' && POSES[it.id];
  return `${e.name}. ${it.sets > 1 ? it.sets + ' sets of ' : ''}${target}${it.side ? ' each side' : ''}${alt}${kg ? ', ' + kg + ' kilos' : ''}${side}.` + (p ? ` Start: ${p[0]}. Then: ${p[1]}.`.replace(/\bher\b/g, 'your').replace(/\bshe is /g, 'you are ') : '');
}
function vSample() { const id = BY['goblet-squat'] ? 'goblet-squat' : EX[0].id; const it = dose(BY[id], dayInfo(todayN()).ph); say(describe({ it, set: 1, side: '' }, true) + ' Three, two, one. Halfway.'); }
function pSpeak() {
  if (!P || !P.Q[P.i]) return;
  const q = P.Q[P.i], first = !P.told[q.ii];
  P.told[q.ii] = true;
  if (P.newEx) {
    /* A new exercise: its own sound first, then "Next exercise: name" and how to do it. */
    const t = 'Next exercise: ' + (first ? describe(q, true) : BY[q.it.id].name + '. ' + describe(q, false)), tok = P.tok;
    chime(); setTimeout(() => { if (P && P.tok === tok && !P.paused) say(t); }, 900); return;
  }
  say(describe(q, first));
}
function chime() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i === 3 ? 420 : 170, .3, 'triangle', i * .15)); }
function pGo(ph, newEx) {
  const q = P.Q[P.i]; P.phase = ph; P.paused = false; P.cd = false; P.tok++;
  if (ph !== 'work') P.newEx = ph === 'rest' && !!newEx;
  P.left = ph === 'ready' ? S.ready : ph === 'rest' ? (P.meta.rest || (P.newEx ? exRest(q.it) : S.rest)) : ph === 'switch' ? 5 : (q.it.type === 'reps' ? 0 : q.it.hold);
  P.end = Date.now() + P.left * 1000; P.last = P.left;
  if (ph === 'ready' || ph === 'rest' || ph === 'switch') pSpeak();
  if (ph === 'work') { P.rate = null; tone(1320, 350); P.reps = q.it.reps; P.workStart = Date.now(); }
  pDraw();
}
function pLog(full) {
  const q = P.Q[P.i];
  const el = (Date.now() - P.workStart) / 1000;
  const ok = q.it.type === 'reps' ? full && el >= Math.max(4, q.it.reps * 1.2) : (full ? true : el >= q.it.hold * 0.8);
  P.done[q.ii] = P.done[q.ii] || 0;
  if (P.meta.kind === 'pushup') { if (ok) P.ok[q.ii] = (P.ok[q.ii] || 0) + 1; P.done[q.ii]++; P.puDone = (P.puDone || 0) + (full ? Math.max(0, P.reps) : 0); return; }
  if (P.meta.kind === 'squat') { if (ok) P.ok[q.ii] = (P.ok[q.ii] || 0) + 1; P.done[q.ii]++; P.sqDone = (P.sqDone || 0) + (full ? Math.max(0, P.reps) : 0); return; }
  if (P.meta.kind === 'hang') { if (ok) P.ok[q.ii] = (P.ok[q.ii] || 0) + 1; P.done[q.ii]++; P.hangSec = (P.hangSec || 0) + (full ? q.it.hold : Math.min(q.it.hold, Math.round(el))); return; }
  /* The app only guesses here. You confirm each set on the rest screen, and only sets left as Done go to Progress. */
  const held = full && q.it.type !== 'reps' ? q.it.hold : Math.round(el);
  const why = q.it.type === 'reps'
    ? (!full ? 'You skipped this set.' : ok ? `${P.reps} reps in ${Math.round(el)} s.` : `Only ${Math.round(el)} s for ${q.it.reps} reps.`)
    : (full ? 'The timer ran to the end.' : `You ${moving(q.it) ? 'did' : 'held'} ${held} of ${q.it.hold} s.`);
  P.sets[P.i] = { ii: q.ii, set: q.set, side: q.side, ok, why, reps: P.reps, held, kg: S.load[q.it.id] || 0, check: q.it.sess !== 'warm' && q.it.sess !== 'cool' };
  P.chk = P.i;
  if (full || q.it.type !== 'reps') P.done[q.ii]++;
}
/* Count the sets marked Done, per exercise. */
function pOkCount() { const c = {}; Object.values(P.sets).forEach(r => { if (r.ok) c[r.ii] = (c[r.ii] || 0) + 1; }); return c; }
/* Write the sets marked Done to Progress, once, when you save. */
function pCommitLogs() {
  if (P.logged) return; P.logged = true;
  Object.keys(P.sets).map(Number).sort((a, b) => a - b).forEach(i => {
    const r = P.sets[i], it = P.Q[i].it; if (!r.ok) return;
    if (it.type === 'reps') { addLog(it.id, r.reps, 'r', r.set); if (r.kg) S.logs[S.logs.length - 1].kg = r.kg; else if (r.held >= 3) addLog(it.id, r.held, 's', r.set); }
    else if (!r.kg) addLog(it.id, r.held >= 3 ? r.held : it.hold, 's', r.set);
  });
}
/* Pause is on every timed part: holds, get ready, rest and switch sides. It stops the clock and the voice. */
function pPause(on) {
  if (!P || P.phase === 'fin' || !!P.paused === on) return;
  if (on) { P.paused = true; P.pauseAt = Date.now(); try { speechSynthesis.cancel(); } catch (e) {} }
  else { P.workStart += Date.now() - (P.pauseAt || Date.now()); P.end = Date.now() + P.left * 1000; P.paused = false; }
  pDraw();
}
function pNext(skipWork) {
  if (P.paused) { P.workStart += Date.now() - (P.pauseAt || Date.now()); P.paused = false; }
  if (P.phase === 'ready' || P.phase === 'rest' || P.phase === 'switch') { pGo('work'); return; }
  if (P.phase === 'work') {
    if (!skipWork || P.Q[P.i].it.type !== 'reps' || P.meta.kind !== 'hang') pLog(!skipWork);
    const cur = P.Q[P.i], nx0 = P.Q[P.i + 1];
    if ((!nx0 || nx0.ii !== cur.ii) && (P.done[cur.ii] || 0) > 0 && cur.it.sess !== 'warm' && cur.it.sess !== 'cool' && !daily(P.meta.kind)) P.rate = cur.it.id;
    if (P.i >= P.Q.length - 1) { pFinish(); return; }
    const nx = P.Q[P.i + 1]; P.i++;
    pGo(nx.ii === cur.ii && nx.set === cur.set && nx.side ? 'switch' : 'rest', nx.ii !== cur.ii);
  }
}
function pTick() {
  if (!P || P.paused || P.phase === 'fin') return;
  if (P.phase === 'work' && P.Q[P.i].it.type === 'reps') return;
  const left = Math.max(0, Math.ceil((P.end - Date.now()) / 1000));
  if (left === P.last) return;
  P.last = left; P.left = left;
  if (left <= 3 && left > 0) { tone(880, 150, .3); say(String(left), true); }
  if (left === 0) { pNext(false); return; }
  const it = P.Q[P.i].it;
  if (P.phase === 'work' && it.type !== 'reps' && it.hold >= 10 && left === Math.floor(it.hold / 2)) {
    tone(660, 160, .3); tone(990, 260, .3, 'sine', .18); say('Halfway');
    const lb = document.querySelector('#player .pword'); if (lb) { lb.textContent = 'HALFWAY'; setTimeout(() => { if (lb.isConnected && P && P.phase === 'work' && !P.paused) lb.textContent = moving(it) ? 'MOVE' : 'HOLD'; }, 2500); }
  }
  const b = $('pbig'); if (b) b.textContent = fmtT(left);
}
setInterval(pTick, 200);
function pFinish() {
  P.phase = 'fin'; keepAwake(false); if (!P.early) bell(2);
  try { speechSynthesis.cancel(); } catch (e) {}
  const items = P.Q.reduce((a, q) => (a[q.ii] = q.it, a), []);
  if (!daily(P.meta.kind)) P.ok = pOkCount();
  P.rev = {}; P.revT = {};
  if (!daily(P.meta.kind)) items.forEach((it, ii) => { if (it && it.sess !== 'warm' && it.sess !== 'cool') P.rev[ii] = (P.ok[ii] || 0) >= it.sets * (it.side ? 2 : 1); });
  P.mins = Math.max(1, Math.round((Date.now() - P.t0) / 60000));
  save(); pDraw();
}
/* Only what you confirm on the review screen is marked done. */
function pSave() {
  if (!P || P.saved || !P.rev) return; P.saved = true;
  if (daily(P.meta.kind)) { save(); return; }
  pCommitLogs();
  const m = P.meta, items = P.Q.reduce((a, q) => (a[q.ii] = q.it, a), []);
  const ok = Object.keys(P.rev).filter(ii => P.rev[ii]).map(ii => items[ii]), all = Object.keys(P.rev).length;
  if (m.N !== 'focus') { ok.forEach(it => { const n = it.N || m.N; S.done[n] = S.done[n] || {}; S.done[n][it.sess + ':' + it.id] = true; }); markParts(items.filter(it => it && it.N).map(it => [it.N, it.sess])); }
  P.counted = all ? ok.length >= Math.ceil(all / 2) : true;
  if (P.counted) S.sessions.push({ d: todayKey(), k: m.kind, N: m.N, min: P.mins, kcal: kcal(ok.length ? ok : items), n: ok.length });
  save();
}
function pClose() {
  if (P && P.phase === 'fin') pSave();
  else if (P && !daily(P.meta.kind) && Object.keys(P.sets).length) {
    /* Stopping early: show the end screen, so nothing is marked done without you seeing it. */
    P.early = true; pFinish(); return;
  }
  else if (P) save();
  P = null; keepAwake(false); $('player').classList.remove('open'); draw();
}
function reviewBox(items) {
  const keys = Object.keys(P.rev || {}); if (!keys.length) return '';
  const off = keys.filter(ii => !P.rev[ii]), cnt = pOkCount();
  return `<div class="rate review" style="text-align:left"><b>What did you really finish?</b><p class="muted" style="margin:4px 0 8px">Only ticked exercises count as done. ${off.length ? `${off.length} ${off.length > 1 ? 'were' : 'was'} skipped, cut short${P.early ? ' or not reached' : ''}, so ${off.length > 1 ? 'they are' : 'it is'} unticked. Unticked exercises come back next time.` : 'Untick anything you skipped or cut short.'}</p>
    <ul class="list">${keys.map(ii => { const it = items[ii], e = BY[it.id], on = P.rev[ii]; return `<li><button type="button" data-act="prev" data-ii="${ii}" aria-pressed="${on}" style="all:unset;display:flex;gap:10px;align-items:center;width:100%;cursor:pointer"><b style="width:26px;height:26px;border-radius:50%;display:grid;place-items:center;flex:none;${on ? 'background:#1f9d55;color:#fff' : 'border:2px solid #bbb;color:#bbb'}">${on ? '✓' : '✕'}</b><span>${esc(e.name)} <small class="muted">${amt(it)} · ${cnt[ii] || 0} of ${it.sets * (it.side ? 2 : 1)} sets done</small></span></button></li>`; }).join('')}</ul>
    ${off.length ? `<button class="btn sm ghost" data-act="predo" style="margin-top:8px">Do the unticked ones now</button>` : ''}</div>`;
}
/* Done / Not done for the set you just finished, with the app's guess already picked. */
function setBox() {
  const r = P && P.chk != null && P.sets[P.chk]; if (!r || !r.check || daily(P.meta.kind)) return '';
  const it = P.Q[P.chk].it;
  return `<div class="rate setchk"><b>${esc(BY[it.id].name)} · set ${r.set} of ${it.sets}${r.side ? ' · ' + r.side.toLowerCase() + ' side' : ''}</b><p class="muted" style="margin:-4px 0 8px;font-size:13px">${esc(r.why)}</p><div class="chips"><button data-act="pset" data-v="1" aria-pressed="${!!r.ok}">✓ Done</button><button data-act="pset" data-v="0" aria-pressed="${!r.ok}">✕ Not done</button></div></div>`;
}
const rateBox = () => P && P.rate && BY[P.rate] ? `<div class="rate"><b>How was ${esc(BY[P.rate].name)}?</b><div class="chips"><button data-act="prate" data-v="easy">Too easy</button><button data-act="prate" data-v="right">Just right</button><button data-act="prate" data-v="hard">Too hard</button></div></div>` : '';
function pDraw() {
  const el = $('player'); if (!P) return;
  if (P.phase === 'fin' && P.meta.kind === 'pushup') {
    const h = puState(), t = h.days[todayKey()], it = P.Q[0].it, all = (P.ok[0] || 0) >= PU.sets, did = P.puDone || 0;
    el.innerHTML = `<div class="fin" style="display:block"><div class="big">Push-ups done</div><p class="muted">${esc(BY[it.id].name)} · ${did} of ${it.sets * it.reps}</p>
      ${P.puRes ? `<p class="ok" style="font-size:18px">${P.puUp ? `Well done! 4 full days in a row. From now on: ${h.n} a day.` : P.puRes === 'full' ? (h.auto ? `Saved: all ${PU.sets} sets done. ${puRunNow()} of ${PU.need} full days in a row.` : `Saved: all ${PU.sets} sets done.`) : t && t.r === 'full' ? `Saved: cut short. Today still counts as a full day.` : `Saved: cut short. You stay at ${h.n} a day. One round with all ${PU.sets} sets today makes it a full day.`}</p>`
        : `<div class="rate"><b>How did it go?</b><p class="muted" style="margin:4px 0 8px">${t ? `This is round ${puToday().length + 1} today. Every round is saved. ` : ''}${all ? `You pressed Done on all ${PU.sets} sets.` : 'Some sets were skipped or stopped early.'}</p></div><button class="btn" data-act="ppu" data-v="full" style="margin-top:12px">All ${PU.sets} sets done</button><button class="btn ghost" data-act="ppu" data-v="short" style="margin-top:12px">Cut short</button>`}
      ${P.puRes ? '<button class="btn" data-act="pclose" style="margin-top:20px">Close</button>' : '<button class="btn sm ghost" data-act="pclose" style="margin:20px auto 0">Close without saving</button>'}</div>`;
    return;
  }
  if (P.phase === 'fin' && P.meta.kind === 'squat') {
    const h = sqState(), t = h.days[todayKey()], it = P.Q[0].it, all = (P.ok[0] || 0) >= SQ.sets, did = P.sqDone || 0;
    el.innerHTML = `<div class="fin" style="display:block"><div class="big">Squats done</div><p class="muted">${esc(BY[it.id].name)} · ${did} of ${it.sets * it.reps}</p>
      ${P.sqRes ? `<p class="ok" style="font-size:18px">${P.sqUp ? `Well done! 4 full days in a row. From now on: ${h.n} a day.` : P.sqRes === 'full' ? `Saved: all ${SQ.sets} sets done. ${sqRunNow()} of ${SQ.need} full days in a row.` : t && t.r === 'full' ? `Saved: cut short. Today still counts as a full day.` : `Saved: cut short. You stay at ${h.n} a day. One round with all ${SQ.sets} sets today makes it a full day.`}</p>`
        : `<div class="rate"><b>How did it go?</b><p class="muted" style="margin:4px 0 8px">${t ? `This is round ${sqToday().length + 1} today. Every round is saved. ` : ''}${all ? `You pressed Done on all ${SQ.sets} sets.` : 'Some sets were skipped or stopped early.'}</p></div><button class="btn" data-act="psq" data-v="full" style="margin-top:12px">All ${SQ.sets} sets done</button><button class="btn ghost" data-act="psq" data-v="short" style="margin-top:12px">Cut short</button>`}
      ${P.sqRes ? '<button class="btn" data-act="pclose" style="margin-top:20px">Close</button>' : '<button class="btn sm ghost" data-act="pclose" style="margin:20px auto 0">Close without saving</button>'}</div>`;
    return;
  }
  if (P.phase === 'fin' && P.meta.kind === 'hang') {
    const h = hangState(), t = h.days[todayKey()], n = P.Q[0].it.hold, all = (P.ok[0] || 0) >= HANG.sets;
    el.innerHTML = `<div class="fin" style="display:block"><div class="big">Dead hang done</div><p class="muted">${HANG.sets} × ${n} s</p>
      ${P.hangRes ? `<p class="ok" style="font-size:18px">${P.hangUp ? `Well done! 4 full days in a row. From now on: ${HANG.sets} × ${h.n} s.` : P.hangRes === 'full' ? `Saved: all 3 full. ${hangRunNow()} of ${HANG.need} full days in a row.` : t && t.r === 'full' ? `Saved: cut short. Today still counts as a full day.` : `Saved: cut short. You stay at ${h.n} s. One round with all 3 full today makes it a full day.`}</p>`
        : `<div class="rate"><b>How did it go?</b><p class="muted" style="margin:4px 0 8px">${t ? `This is round ${hangToday().length + 1} today. Every round is saved. ` : ''}${all ? 'The timer ran to the end of all 3 hangs.' : 'Some hangs were skipped or stopped early.'}</p></div><button class="btn" data-act="phang" data-v="full" style="margin-top:12px">All 3 full</button><button class="btn ghost" data-act="phang" data-v="short" style="margin-top:12px">Cut short</button>`}
      ${P.hangRes ? '<button class="btn" data-act="pclose" style="margin-top:20px">Close</button>' : '<button class="btn sm ghost" data-act="pclose" style="margin:20px auto 0">Close without saving</button>'}</div>`;
    return;
  }
  if (P.phase === 'fin') {
    const items = P.Q.reduce((a, q) => (a[q.ii] = q.it, a), []);
    el.innerHTML = `<div class="fin" style="display:block"><div class="big">${P.early ? 'Workout stopped' : 'Session complete'}</div><p class="muted">${items.length} exercises · ${Math.max(1, Math.round((Date.now() - P.t0) / 60000))} min · about ${kcal(items)} kcal<br>Sets marked Done go to Progress when you save.</p><p class="big" style="color:var(--acc)">${ICON.flame.replace('<svg', '<svg style="width:40px;height:40px;fill:#ff5f2e;vertical-align:-6px"')} ${streak()}</p><p class="muted">day streak</p>${rateBox()}
      ${P.effort ? `<p class="ok">Effort ${P.effort} of 5 saved.</p>` : `<div class="rate"><b>How hard was this session?</b><div class="chips eff">${['Very easy', 'Easy', 'Good', 'Hard', 'Too hard'].map((l, i) => `<button data-act="peffort" data-v="${i + 1}">${i + 1}<small>${l}</small></button>`).join('')}</div></div>`}
      ${setBox()}${reviewBox(items)}
      <button class="btn" data-act="pclose" style="margin-top:20px">${P.rev && Object.keys(P.rev).length ? 'Save and close' : 'Done'}</button>${P.early ? '<button class="btn sm ghost" data-act="pdiscard" style="margin:12px auto 0">Close without saving</button>' : ''}</div>`;
    return;
  }
  const q = P.Q[P.i], show = P.phase === 'rest' || P.phase === 'ready' ? q : q, e = BY[show.it.id];
  const nx = P.Q.slice(P.i + 1).find(x => x.ii !== q.ii) || null;
  const isReps = P.phase === 'work' && q.it.type === 'reps';
  /* One big word says what the clock is counting: HOLD, MOVE or GO (your exercise, orange), or REST, GET READY, SWITCH SIDES (a pause, green). */
  const word = P.paused ? 'PAUSED' : P.cd ? 'STARTING IN' : { ready: 'GET READY', rest: 'REST', switch: 'SWITCH SIDES', work: q.it.type === 'reps' ? 'GO' : moving(q.it) ? 'MOVE' : 'HOLD' }[P.phase];
  const sub = P.paused || P.cd ? '' : P.phase === 'rest' ? (P.newEx ? 'next exercise coming' : 'next set coming') : P.phase === 'switch' ? 'now the ' + q.side.toLowerCase() + ' side' : P.phase === 'work' ? (q.it.sess === 'warm' ? 'warm-up' : q.it.sess === 'cool' ? 'cool-down' : '') : '';
  const label = `<span class="pword">${word}</span>${sub ? `<small>${sub}</small>` : ''}`;
  const tsec = q.it.hold < 60 ? q.it.hold + ' s' : fmtT(q.it.hold) + ' min';
  const tgt = q.it.type === 'reps' ? q.it.reps + ' reps' : moving(q.it) ? tsec + ', keep moving' : 'hold ' + tsec;
  const sideTxt = q.side ? q.side + ' side' : q.it.alt ? 'Alternate left and right' : '';
  const meta = P.phase === 'work'
    ? `${sideTxt ? '<b class="pside">' + sideTxt + '</b> · ' : ''}Set ${q.set} of ${q.it.sets} · ${tgt}`
    : `<b>Up next:</b> ${q.side ? q.side.toLowerCase() + ' side, ' : ''}set ${q.set} of ${q.it.sets}, ${tgt}${q.it.alt ? ', alternate left and right' : ''}`;
  const big = isReps ? '×' + P.reps : fmtT(P.left);
  const pz = `<button data-act="ppause" aria-label="${P.paused ? 'Resume' : 'Pause'}">${P.paused ? ICON.play : ICON.pause}</button>`;
  const ctrl = P.phase === 'rest' || P.phase === 'switch' || P.phase === 'ready'
    ? `<button data-act="pprev" aria-label="Previous">${ICON.prev}</button><button class="txt" data-act="padd">+10s</button>${pz}<button class="main" data-act="pskip" aria-label="Start now">${ICON.skip}</button>`
    : `<button data-act="pprev" aria-label="Previous">${ICON.prev}</button>${isReps ? '<button class="main txt" data-act="pdone">DONE</button>' : pz.replace('<button ', '<button class="main" ')}<button data-act="pskip" aria-label="Skip">${ICON.skip}</button>`;
  el.className = 'player open ' + P.phase + (P.phase === 'rest' && P.newEx ? ' newex' : '');
  el.innerHTML = `<div class="pbar">${P.Q.map((_, i) => `<i class="${i < P.i ? 'd' : ''}"></i>`).join('')}</div>
    <div class="ptop"><button data-act="pclose" aria-label="Close">${ICON.close}</button><span>${P.i + 1} / ${P.Q.length} <button data-act="psay" class="btn sm ghost" style="display:inline-flex;height:32px;margin-left:6px">How to</button>${vidOf(P.Q[P.i].it.id) ? `<button data-act="pvid" class="btn sm ghost" style="display:inline-flex;height:32px;margin-left:6px">▶ Video</button>` : `<a href="${ytFind(P.Q[P.i].it.id)}" target="_blank" rel="noopener" class="btn sm ghost" style="display:inline-flex;height:32px;margin-left:6px;text-decoration:none">▶ Video</a>`}</span><button data-act="pmute" aria-label="Sound">${S.sound === 'On' ? ICON.snd : ICON.mute}</button></div>
    ${pic(e.id, 'stage')}<div class="plabel${P.paused ? ' paused' : ''}">${label}</div><div class="pname">${esc(e.name)}</div>
    <div class="pmeta${P.phase === 'work' ? '' : ' up'}">${meta}</div>
    <div class="pbig" id="pbig">${big}</div>
    ${isReps ? '<div class="step"><button data-act="pminus" aria-label="One less rep">−</button><span class="muted">reps done</span><button data-act="pplus" aria-label="One more rep">+</button></div>' : ''}
    ${isLoaded(e) && P.phase !== 'rest' ? `<div class="step"><button data-act="pkg" data-v="-1" aria-label="Less weight">−</button><span class="muted"><b style="color:var(--ink)" id="pkgv">${S.load[e.id] || 0} kg</b> weight</span><button data-act="pkg" data-v="1" aria-label="More weight">+</button></div>` : ''}
    <div class="ctrl" style="gap:${P.phase !== 'work' ? 12 : 20}px">${ctrl}</div>${P.phase === 'rest' || P.phase === 'switch' ? setBox() : ''}${P.phase === 'rest' ? rateBox() : ''}
    ${nx ? `<div class="next">${pic(nx.it.id)}<div><small>Next up</small><b>${esc(BY[nx.it.id].name)}</b> <span class="warn" style="font-size:14px">${amt(nx.it)}</span></div></div>` : '<div class="next"><div><small>Last exercise</small><b>Finish strong</b></div></div>'}`;
}
$('player').addEventListener('click', ev => {
  const b = ev.target.closest('[data-act]'); if (!b || !P) return;
  const a = b.dataset.act;
  if (a === 'pclose') pClose();
  else if (a === 'ppu') { if (!P.puRes) { P.puRes = b.dataset.v === 'full' ? 'full' : 'short'; const nw = new Date(), it = P.Q[0].it; P.puUp = puRecord(todayKey(), P.puRes, { t: pad(nw.getHours()) + ':' + pad(nw.getMinutes()), n: it.sets * it.reps, type: it.id, r: P.puRes, done: P.puRes === 'full' ? Math.max(P.puDone || 0, it.sets * it.reps) : (P.puDone || 0) }); save(); } pDraw(); }
  else if (a === 'psq') { if (!P.sqRes) { P.sqRes = b.dataset.v === 'full' ? 'full' : 'short'; const nw = new Date(), it = P.Q[0].it; P.sqUp = sqRecord(todayKey(), P.sqRes, { t: pad(nw.getHours()) + ':' + pad(nw.getMinutes()), n: it.sets * it.reps, type: it.id, r: P.sqRes, done: P.sqRes === 'full' ? Math.max(P.sqDone || 0, it.sets * it.reps) : (P.sqDone || 0) }); save(); } pDraw(); }
  else if (a === 'phang') { if (!P.hangRes) { P.hangRes = b.dataset.v === 'full' ? 'full' : 'short'; const nw = new Date(); P.hangUp = hangRecord(todayKey(), P.hangRes, { t: pad(nw.getHours()) + ':' + pad(nw.getMinutes()), n: P.Q[0].it.hold, r: P.hangRes, sec: P.hangSec || 0 }); save(); } pDraw(); }
  else if (a === 'prev') { P.rev[b.dataset.ii] = !P.rev[b.dataset.ii]; P.revT[b.dataset.ii] = true; pDraw(); }
  else if (a === 'pset') {
    const r = P.sets[P.chk]; if (!r) return; r.ok = b.dataset.v === '1';
    /* On the end screen, the exercise tick follows its sets unless you changed the tick yourself. */
    if (P.phase === 'fin' && P.rev && r.ii in P.rev && !P.revT[r.ii]) { const it = P.Q[P.chk].it; P.rev[r.ii] = (pOkCount()[r.ii] || 0) >= it.sets * (it.side ? 2 : 1); }
    pDraw();
  }
  else if (a === 'pdiscard') { P = null; keepAwake(false); $('player').classList.remove('open'); draw(); }
  else if (a === 'predo') { const items = P.Q.reduce((x, q) => (x[q.ii] = q.it, x), []), redo = Object.keys(P.rev).filter(ii => !P.rev[ii]).map(ii => items[ii]), meta = P.meta; pSave(); P = null; startPlayer(redo, meta); }
  else if (a === 'pvid' || a === 'video') openVideo(b.dataset.id || P.Q[P.i].it.id);
  else if (a === 'prate') { rateEx(P.rate, b.dataset.v); P.rate = null; pDraw(); }
  else if (a === 'peffort') { P.effort = +b.dataset.v; rateEffort(P.effort); pDraw(); }
  else if (a === 'ppause') pPause(!P.paused);
  else if (a === 'padd') { P.end += 10000; P.left += 10; pDraw(); }
  else if (a === 'pskip') {
    /* Skipping a rest or a side switch runs a short 3, 2, 1 first. A second press starts straight away. */
    if ((P.phase === 'rest' || P.phase === 'switch') && !P.cd && P.left > 3) { P.paused = false; P.cd = true; P.left = 3; P.end = Date.now() + 3000; P.last = -1; pDraw(); }
    else pNext(true);
  }
  else if (a === 'pdone') pNext(false);
  else if (a === 'psay') { const q = P.Q[P.i]; if (S.voice !== 'On' || S.sound !== 'On') toast(describe(q, true)); else say(describe(q, true)); }
  else if (a === 'pkg') { const e = BY[P.Q[P.i].it.id]; S.load[e.id] = Math.max(0, (S.load[e.id] || 0) + loadStep(e) * +b.dataset.v); if (!S.load[e.id]) delete S.load[e.id]; save(); $('pkgv').textContent = (S.load[e.id] || 0) + ' kg'; }
  else if (a === 'pplus') { P.reps++; $('pbig').textContent = '×' + P.reps; }
  else if (a === 'pminus') { P.reps = Math.max(0, P.reps - 1); $('pbig').textContent = '×' + P.reps; }
  else if (a === 'pprev') { if (P.i > 0) P.i--; P.newEx = false; pGo('ready'); }
  else if (a === 'pmute') { S.sound = S.sound === 'On' ? 'Off' : 'On'; save(); pDraw(); }
});

/* ---------- quick routines ---------- */
function vRoutines() {
  return topBar() + `<header class="hero"><span class="tag">Quick routines</span><h1 class="sm">Short on time?</h1><p class="sub">Short sessions outside your 16-week plan. They count towards your streak. Edit them in library.js (ROUTINES).</p></header>
    ${ROUTINES.map(r => { const its = routineItems(r); return `<div class="card"><div class="frow"><div><h3 style="margin:0">${esc(r.name)}</h3><p class="muted" style="margin:2px 0 0">${esc(r.desc)} · ${its.length} moves · ${mins(its)} min</p></div><button class="btn sm" style="flex:none" data-act="routine" data-r="${esc(r.id)}">Start</button></div>
      <details><summary>Moves</summary><ul class="ex">${its.map((it, i) => exRow(it, i, { N: 'focus' })).join('')}</ul></details></div>`; }).join('')}`;
}

/* ---------- split photos (kept in IndexedDB on this device) ---------- */
const PH_KINDS = { fl: 'Front split, left leg forward', fr: 'Front split, right leg forward', mid: 'Middle split' };
let phKind = 'fl', phA = null, phB = null;
let PDBp = null;
const PDB = () => PDBp || (PDBp = new Promise((res, rej) => { try { const r = indexedDB.open('flexforge-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('p', { keyPath: 'id' }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }));
const idb = (mode, fn) => PDB().then(db => new Promise((res, rej) => { const t = db.transaction('p', mode), st = t.objectStore('p'), q = fn(st); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }));
const phGet = id => idb('readonly', st => st.get(id));
function phShrink(file) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => { const sc = Math.min(1, 1000 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', .8)); };
    im.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
    im.src = url;
  });
}
async function phAdd(file) {
  try {
    const data = await phShrink(file), id = 'p' + Date.now(), d = todayKey();
    await idb('readwrite', st => st.put({ id, data }));
    S.photos.push({ id, d, k: phKind }); save(); phB = id; toast('Photo saved on this device.'); draw();
  } catch (e) { toast('Could not save the photo here. Storage may be blocked or full.'); }
}
async function phDel(id) { try { await idb('readwrite', st => st.delete(id)); } catch (e) {} S.photos = S.photos.filter(p => p.id !== id); if (phA === id) phA = null; if (phB === id) phB = null; save(); draw(); }
function phHydrate() { document.querySelectorAll('img[data-ph]').forEach(img => phGet(img.dataset.ph).then(o => { if (o) img.src = o.data; }).catch(() => {})); }
const depthOn = (d, k) => { const x = S.depth.filter(z => z.d <= d && z[k] !== null && z[k] !== undefined).pop(); return x ? x[k] : null; };
function vPhotos() {
  const L = S.photos.filter(p => p.k === phKind).sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
  const A = L.find(p => p.id === phA) || L[0], B = L.find(p => p.id === phB) || L[L.length - 1];
  const opt = sel => L.map(p => `<option value="${p.id}"${sel && sel.id === p.id ? ' selected' : ''}>${nice(p.d)}</option>`).join('');
  const side = (p, w) => { const dp = p ? depthOn(p.d, phKind) : null; return `<figure class="phf"><img data-ph="${p ? p.id : ''}" alt="${p ? 'Split photo ' + nice(p.d) : ''}"><figcaption><select data-phsel="${w}" aria-label="${w === 'a' ? 'First' : 'Second'} photo">${opt(p)}</select>${dp !== null ? `<span>${dp} cm</span>` : ''}</figcaption></figure>`; };
  const gap = A && B && A !== B ? daysBetween(A.d, B.d) : 0;
  return topBar() + `<header class="hero"><span class="tag">Split photos</span><h1 class="sm">See your progress</h1><p class="sub">Take one photo a week from the same spot and camera height. Photos stay on this phone only and are not in the backup file.</p></header>
    <div class="card"><div class="chips">${Object.entries(PH_KINDS).map(([k, t]) => `<button data-act="phKind" data-k="${k}" aria-pressed="${phKind === k}">${k === 'mid' ? 'Middle' : 'Front ' + k[1].toUpperCase()}</button>`).join('')}</div>
      <p class="muted" style="margin:10px 0">${PH_KINDS[phKind]}. ${phKind === 'mid' ? 'Face the camera.' : 'Side-on to the camera.'}</p>
      <label class="btn" style="display:flex;cursor:pointer">Add today's photo<input id="phIn" type="file" accept="image/*" capture="environment" hidden></label></div>
    ${L.length >= 2 ? `<h2><span>Compare</span><small>${gap ? gap + ' days apart' : ''}</small></h2><div class="card"><div class="phcmp">${side(A, 'a')}${side(B, 'b')}</div></div>` : L.length === 1 ? '<div class="card muted">One photo so far. Add another next week to compare them side by side.</div>' : ''}
    ${L.length ? `<h2><span>All photos (${L.length})</span></h2><div class="card"><div class="phgrid">${L.slice().reverse().map(p => `<figure class="phf"><img data-ph="${p.id}" alt="Split photo ${nice(p.d)}"><figcaption><span>${nice(p.d)}</span><button class="btn sm ghost" data-act="phDel" data-id="${p.id}">Delete</button></figcaption></figure>`).join('')}</div></div>` : ''}`;
}

/* ---------- charts ---------- */
let chartM = 'sessions';
const weekStartOf = k => addDays(k, -((dateOf(k).getDay() + 6) % 7));
function barChart(vals, labels, unit) {
  const W = 340, H = 150, L = 30, B = 22, T = 14, pw = W - L - 6, ph = H - B - T, mx = Math.max(1, ...vals), top = mx <= 4 ? Math.max(4, mx) : Math.ceil(mx / 4) * 4;
  const bw = pw / vals.length, y = v => T + ph - v / top * ph;
  const grid = [0, top / 2, top].map(g => `<line x1="${L}" x2="${W - 6}" y1="${y(g)}" y2="${y(g)}" class="cg"/><text x="${L - 6}" y="${y(g) + 4}" class="ct" text-anchor="end">${Math.round(g)}</text>`).join('');
  const bars = vals.map((v, i) => { const x = L + i * bw + 1, w = Math.max(2, bw - 2), h = v / top * ph, yy = T + ph - h, r = Math.min(4, w / 2, h);
    return `<g><rect x="${L + i * bw}" y="${T}" width="${bw}" height="${ph}" fill="transparent"/>${v ? `<path d="M${x},${T + ph}V${yy + r}Q${x},${yy} ${x + r},${yy}H${x + w - r}Q${x + w},${yy} ${x + w},${yy + r}V${T + ph}Z" class="cb"/>` : ''}<title>Week of ${labels[i]}: ${v} ${unit}</title></g>`; }).join('');
  const xl = labels.map((l, i) => i % 3 === (labels.length - 1) % 3 ? `<text x="${L + i * bw + bw / 2}" y="${H - 6}" class="ct" text-anchor="middle">${l}</text>` : '').join('');
  const last = vals[vals.length - 1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${unit} per week, last ${vals.length} weeks">${grid}${bars}${xl}<text x="${L + (vals.length - .5) * bw}" y="${y(last) - 4}" class="cv" text-anchor="middle">${last}</text></svg>`;
}
function lineChart(series, unit, yLabel) {
  const pts = series.flatMap(s => s.pts); if (pts.length < 2) return '';
  const W = 340, H = 160, L = 30, R = 44, B = 22, T = 12, pw = W - L - R, ph = H - B - T;
  const ds = pts.map(p => p[0]).sort(), d0 = ds[0], span = Math.max(1, daysBetween(d0, ds[ds.length - 1]));
  const vs = pts.map(p => p[1]), mn = Math.min(0, ...vs), mx = Math.max(...vs, mn + 1);
  const x = d => L + daysBetween(d0, d) / span * pw, y = v => T + ph - (v - mn) / (mx - mn) * ph;
  const grid = [mn, (mn + mx) / 2, mx].map(g => `<line x1="${L}" x2="${L + pw}" y1="${y(g)}" y2="${y(g)}" class="cg"/><text x="${L - 6}" y="${y(g) + 4}" class="ct" text-anchor="end">${Math.round(g * 10) / 10}</text>`).join('');
  const ends = [];
  const body = series.filter(s => s.pts.length).map(s => {
    const P = s.pts.slice().sort((a, b) => a[0] < b[0] ? -1 : 1), last = P[P.length - 1];
    ends.push({ y: y(last[1]), t: series.length > 1 ? s.short : last[1] + ' ' + unit, c: s.c });
    return `<polyline points="${P.map(p => x(p[0]).toFixed(1) + ',' + y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="${s.c}" stroke-width="2" stroke-linejoin="round"/>` +
      P.map(p => `<g><circle cx="${x(p[0])}" cy="${y(p[1])}" r="12" fill="transparent"/><circle cx="${x(p[0])}" cy="${y(p[1])}" r="4" fill="${s.c}" stroke="var(--card)" stroke-width="2"/><title>${esc(s.name)}, ${nice(p[0])}: ${p[1]} ${unit}</title></g>`).join('');
  }).join('');
  ends.sort((a, b) => a.y - b.y); for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 13) ends[i].y = ends[i - 1].y + 13;
  const lab = ends.map(e => `<text x="${L + pw + 6}" y="${e.y + 4}" class="ct">${esc(String(e.t))}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(yLabel)}">${grid}${body}${lab}<text x="${L}" y="${H - 6}" class="ct">${nice(d0)}</text><text x="${L + pw}" y="${H - 6}" class="ct" text-anchor="end">${nice(ds[ds.length - 1])}</text></svg>`;
}
const DEPTH_SERIES = [['fl', 'Front left', 'Left', 'light-dark(#257de0,#338ced)'], ['fr', 'Front right', 'Right', 'light-dark(#f47230,#e76624)'], ['mid', 'Middle', 'Middle', 'light-dark(#00b894,#00a888)']];
function chartsCard() {
  const wk0 = weekStartOf(todayKey()), weeks = Array.from({ length: 12 }, (_, i) => addDays(wk0, (i - 11) * 7));
  const vals = weeks.map(w => S.sessions.filter(s => s.d >= w && s.d < addDays(w, 7)).reduce((a, s) => a + (chartM === 'minutes' ? (s.min || 0) : 1), 0));
  const lab = weeks.map(w => nice(w));
  const active = vals.filter(v => v > 0).length;
  return `<div class="card"><div class="chips">${[['sessions', 'Sessions'], ['minutes', 'Minutes']].map(([k, t]) => `<button data-act="chartM" data-k="${k}" aria-pressed="${chartM === k}">${t}</button>`).join('')}</div>
    <p class="muted" style="margin:8px 0 0">${chartM === 'minutes' ? 'Minutes trained' : 'Sessions'} per week, last 12 weeks · active in ${active} of 12 weeks</p>${barChart(vals, lab, chartM)}</div>`;
}
function depthChart() {
  const ser = DEPTH_SERIES.map(([k, name, short, c]) => ({ name, short, c, pts: S.depth.filter(d => d[k] !== null && d[k] !== undefined).map(d => [d.d, d[k]]) })).filter(s => s.pts.length);
  const ch = lineChart(ser, 'cm', 'Split depth over time');
  return ch ? `${ser.length > 1 ? `<div class="legend">${ser.map(s => `<span><i style="background:${s.c}"></i>${s.name}</span>`).join('')}</div>` : ''}${ch}<p class="muted" style="margin:0">cm from hips to floor · lower is better · 0 = full split</p>` : '';
}
function kgCards() {
  const ids = [...new Set(S.logs.filter(l => l.kg).map(l => l.ex))].filter(id => BY[id]).slice(-6);
  return ids.map(id => { const by = {}; S.logs.filter(l => l.ex === id && l.kg).forEach(l => by[l.d] = Math.max(by[l.d] || 0, l.kg));
    const pts = Object.entries(by); return `<div class="card"><div class="frow"><b>${esc(BY[id].name)}</b><span class="muted" style="flex:none">now <b class="warn">${S.load[id] || pts[pts.length - 1][1]} kg</b></span></div>${pts.length > 1 ? lineChart([{ name: BY[id].name, c: 'var(--acc)', pts }], 'kg', 'Weight lifted over time') : '<p class="muted" style="margin:6px 0 0">Train it on another day to see the line.</p>'}</div>`; }).join('');
}

/* ---------- focus builder ---------- */
function buildFocus() {
  const f = S.focus, target = f.min * 60, ph = dayInfo(todayN()).ph, out = [];
  let ids = [];
  if (f.mode === 'ex' && f.ex.length) ids = f.ex.slice();
  else {
    const cats = f.muscles.length ? f.muscles : ['Core'];
    const pools = cats.map((c, i) => shuffle(EX.filter(e => e.cat === c && e.level <= ph.maxLevel + (S.level === 'Advanced' ? 1 : 0) && eqOK(e)), c + todayKey() + i));
    let k = 0; const seen = new Set();
    while (k < 40) { let added = false; pools.forEach(p => { const e = p.find(x => !seen.has(x.id)); if (e) { seen.add(e.id); ids.push(e.id); added = true; } }); if (!added) break; k++; }
  }
  let t = 0;
  for (const id of ids) { const it = dose(BY[id], ph); it.sess = 'focus'; const s = itemSec(it) + exRest(it); if (out.length && t + s > target * 1.1) break; out.push(it); t += s; }
  return out;
}

/* ---------- draw & routing ---------- */
const VIEWS = { checkin: vCheckin, today: vToday, plan: vPlan, focus: vFocus, goals: vGoals, progress: vProgress, more: vMore, timer: vTimer, weight: vWeight, reminders: vReminders, martial: vMartial, library: vLibrary, setup: vSetup, routines: vRoutines, photos: vPhotos, hang: vHang, squats: vSquats, pushups: vPushups };
function draw() {
  rollover();
  $('go').hidden = true;
  app.innerHTML = (VIEWS[route] || vToday)();
  const tab = ['today', 'plan', 'focus', 'goals', 'progress'].includes(route) ? route : '';
  document.querySelectorAll('.tabs a').forEach(a => a.dataset.t === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (route === 'focus' && S.focus.mode === 'ex') renderFocusSearch();
  if (route === 'photos') phHydrate();
}
function onHash() {
  const h = location.hash.slice(1);
  const m = /^day-(\d+)$/.exec(h);
  if (m) { route = 'today'; viewN = +m[1]; } else { route = VIEWS[h] ? h : 'today'; if (h === 'today' || !h) viewN = null; }
  draw(); window.scrollTo(0, 0);
}
window.addEventListener('hashchange', onHash);
function renderFocusSearch() {
  const box = $('fres'); if (!box) return;
  const q = libQ.trim().toLowerCase();
  const res = q ? EX.filter(e => (e.name + ' ' + e.mus).toLowerCase().includes(q)).slice(0, 8) : [];
  box.innerHTML = res.map(e => `<li><span>${esc(e.name)}<br><small class="muted">${esc(e.cat)}</small></span><button class="btn sm ${S.focus.ex.includes(e.id) ? '' : 'ghost'}" style="flex:none" data-act="fex" data-id="${e.id}">${S.focus.ex.includes(e.id) ? 'Added' : 'Add'}</button></li>`).join('');
}

/* ---------- events ---------- */
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-act]'); if (!b || b.closest('#player')) return;
  const a = b.dataset.act, d = b.dataset;
  switch (a) {
    case 'video': openVideo(d.id); break;
    case 'sess': viewSess = d.s; S.sess = d.s; save(); draw(); break;
    case 'day': { const n = Math.max(1, +d.n); location.hash = n === todayN() ? 'today' : 'day-' + n; if (route === 'today') { viewN = n === todayN() ? null : n; } break; }
    case 'tick': {
      const N = route === 'focus' ? 'focus' : (d.n ? +d.n : sessN(viewN || todayN(), d.sess)), k = d.sess + ':' + d.id;
      if (N === 'focus') break;
      S.done[N] = S.done[N] || {}; S.done[N][k] = !S.done[N][k]; if (!S.done[N][k]) delete S.done[N]['!' + d.sess]; markParts([[N, d.sess]]); if (viewN && viewN !== todayN()) recheck(N, d.sess); save(); draw(); break;
    }
    case 'ex': {
      const N = d.n ? +d.n : sessN(viewN || todayN(), d.sess);
      sheetEx(d.id, route === 'today' && d.sess && d.sess !== 'warm' && d.sess !== 'cool' ? { N, sess: d.sess, i: +d.i } : null); break;
    }
    case 'settings': sheetSettings(); break;
    case 'hangGo': hangStart(); break;
    case 'puGo': puStart(); break;
    case 'puEdit': puEdit = !puEdit; draw(); break;
    case 'puN': puSetN(puState().n + +d.v); save(); draw(); break;
    case 'puAuto': { const h = puState(); h.auto = !h.auto; save(); draw(); toast(h.auto ? 'Automatic increase on.' : 'Automatic increase off. The count stays where it is.'); break; }
    case 'puInfo': { const t = puState().days[todayKey()]; toast(t ? 'Push-ups done today.' : 'Press Start to do today\'s push-ups.'); break; }
    case 'sqGo': sqStart(); break;
    case 'sqEdit': sqEdit = !sqEdit; draw(); break;
    case 'sqN': sqSetN(sqState().n + +d.v); save(); draw(); break;
    case 'sqInfo': { const t = sqState().days[todayKey()]; toast(t ? 'Squats done today.' : 'Press Start to do today\'s squats.'); break; }
    case 'hangEdit': hangEdit = !hangEdit; draw(); break;
    case 'hangN': hangSetN(hangState().n + +d.v); save(); draw(); break;
    case 'hangInfo': { const t = hangState().days[todayKey()]; toast(t ? 'Dead hang done today.' : 'Press Start to do today\'s dead hang.'); break; }
    case 'repeatPart': {
      const t = todayKey(), c = S.carry && S.carry.d === t ? S.carry : { am: false, pm: false, d: t }, ks = d.k.split(',');
      if (ks.includes('pm')) { S.start = addDays(S.start, 1); S.amOff = (S.amOff || 0) + 1; c.pm = true; }
      if (ks.includes('am')) { S.amOff = (S.amOff || 0) - 1; c.am = true; }
      S.carry = c; delete S.rollFrom; save(); toast("Yesterday's unfinished exercises are now today's."); draw(); break;
    }
    case 'opt': S[d.k] = isNaN(d.v) ? d.v : +d.v; save(); if ($('dim').classList.contains('open') && b.closest('#sheet')) sheetSettings(); draw(); break;
    case 'close': closeSheet(); break;
    case 'pweek': planWeek = +d.w; draw(); break;
    case 'repeatWeek': S.start = addDays(S.start, 7); save(); toast('This week will repeat. Dates moved back by 7 days.'); draw(); break;
    case 'nextPhase': { const cur = dayInfo(todayN()).ph, firstN = cur.weeks[1] * 7 + 1; S.start = addDays(todayKey(), -(firstN - 1)); save(); toast(`Phase ${cur.n + 1} starts today.`); draw(); break; }
    case 'fmode': S.focus.mode = d.m; save(); draw(); break;
    case 'fmus': { const m = S.focus.muscles, i = m.indexOf(d.c); i < 0 ? m.push(d.c) : m.splice(i, 1); save(); draw(); break; }
    case 'fex': { const m = S.focus.ex, i = m.indexOf(d.id); i < 0 ? m.push(d.id) : m.splice(i, 1); save(); draw(); break; }
    case 'fmin': S.focus.min = +d.m; save(); draw(); break;
    case 'fbuild': focusBuilt = buildFocus(); if (!focusBuilt.length) toast('Pick at least one muscle group or exercise.'); draw(); setTimeout(() => { const h = document.querySelectorAll('h2')[0]; h && h.scrollIntoView({ behavior: 'smooth' }); }, 50); break;
    case 'toFocus': { const m = S.focus.ex; if (!m.includes(d.id)) m.push(d.id); S.focus.mode = 'ex'; save(); toast('Added to focus. Open the Focus tab to build a session.'); closeSheet(); break; }
    case 'gon': { const g = S.goals[d.g] = S.goals[d.g] || {}; g.on = !g.on; save(); draw(); break; }
    case 'gtick': { const g = S.goals[d.g] = S.goals[d.g] || {}; g.ticks = g.ticks || {}; g.ticks[d.j] = !g.ticks[d.j]; save(); draw(); break; }
    case 'gdel': S.custom = S.custom.filter(g => g.id !== d.g); delete S.goals[d.g]; save(); draw(); break;
    case 'cal': { const m = calMonth || todayKey().slice(0, 7), [y, mo] = m.split('-').map(Number), dt = new Date(y, mo - 1 + +d.d, 1); calMonth = `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}`; draw(); break; }
    case 'wdel': S.weights = S.weights.filter(w => w.d !== d.d); save(); draw(); break;
    case 'box': S.box[d.k] = isNaN(d.v) ? d.v : +d.v; save(); draw(); break;
    case 'tpreset': { const p = TPRESETS[d.k]; if (p) { Object.assign(S.box, { rounds: p.rounds, round: p.round, rest: p.rest, calls: p.calls, mode: d.k }); save(); draw(); } break; }
    case 'modTimer': { const m = MODULES.find(x => x.id === d.m), p = TPRESETS[m && m.preset === 'bjj' ? 'drill' : 'boxing']; if (p && !BX.on) Object.assign(S.box, { rounds: p.rounds, round: p.round, rest: p.rest, calls: p.calls, mode: m && m.preset === 'bjj' ? 'drill' : 'boxing' }); save(); location.hash = 'timer'; break; }
    case 'modSess': { const m = MODULES.find(x => x.id === d.m), r = m && (m.sessions || []).find(x => x.id === d.s); if (r) startPlayer(routineItems(r), { N: 'focus', kind: 'routine' }); break; }
    case 'bxStart': tone(660, 1, .001); BX = { on: true, phase: 'prep', round: 0, paused: false, combo: 'Get ready', comboAt: 0, lastSec: -1 }; keepAwake(true); bxGo('prep'); break;
    case 'bxPause': if (BX.paused) { BX.end = Date.now() + BX.left * 1000; BX.paused = false; } else BX.paused = true; draw(); break;
    case 'bxStop': BX.on = false; BX.phase = 'idle'; BX.combo = ''; keepAwake(false); draw(); break;
    case 'bxSkip': BX.end = Date.now(); break;
    case 'remOn': S.rem.on = d.v === '1'; save(); draw(); break;
    case 'remPerm': try { Notification.requestPermission().then(draw, draw); } catch (e) { toast('Notifications are not available here.'); } break;
    case 'remTest': remind('This is how a reminder looks and sounds.'); break;
    case 'modFocus': { const m = MODULES.find(x => x.id === d.m); S.focus.mode = 'muscles'; S.focus.muscles = m.cats.slice(); save(); focusBuilt = buildFocus(); location.hash = 'focus'; break; }
    case 'lcat': libCat = d.c; draw(); break;
    case 'routine': { const r = ROUTINES.find(x => x.id === d.r); if (r) startPlayer(routineItems(r), { N: 'focus', kind: 'routine' }); break; }
    case 'phKind': phKind = d.k; phA = phB = null; draw(); break;
    case 'phDel': if (b.dataset.sure) phDel(d.id); else { b.dataset.sure = 1; b.textContent = 'Tap again'; } break;
    case 'vrate': S.vrate = +d.v; save(); sheetSettings(); vSample(); break;
    case 'vtest': if (S.sound !== 'On' || S.voice !== 'On') toast('Turn Beeps and Voice on to hear it.'); vSample(); break;
    case 'chartM': chartM = d.k; draw(); break;
    case 'imgCheck': imgCheck(); break;
    case 'equip': { const i = S.equip.indexOf(d.v); i < 0 ? S.equip.push(d.v) : S.equip.splice(i, 1); save(); draw(); break; }
    case 'bkCopy': { const txt = JSON.stringify(S); navigator.clipboard.writeText(txt).then(() => toast('Backup copied. Paste it into a note or email to yourself.'), () => { $('bkText').value = txt; $('bkText').select(); toast('Copy blocked: the backup is in the box below, copy it from there.'); }); break; }
    case 'bkFile': saveFile(); break;
    case 'bkRestore': restore($('bkText').value); break;
    case 'reset': if (b.dataset.sure) { try { indexedDB.deleteDatabase('flexforge-photos'); PDBp = null; } catch (e) {} S = structuredClone(DEF); save(); toast('Everything was reset.'); location.hash = 'today'; draw(); } else { b.dataset.sure = 1; b.textContent = 'Tap again to delete all progress'; } break;
    case 'adaptReset': delete S.adapt[d.id]; save(); toast('Back to the standard dose.'); sheetEx(d.id, exCtx); draw(); break;
    case 'dayAdjReset': S.dayAdj = 1; S.effortMark = S.efforts.length; save(); sheetSettings(); draw(); break;
    case 'sw': swToggle(d.f, b); break;
    case 'copyPrompt': { const txt = geminiPrompt(d.id, +d.w); navigator.clipboard.writeText(txt).then(() => toast(`Copied. Save the picture as ${BY[d.id].img}-${+d.w ? 'end' : 'start'}.jpg`), () => { const t = document.createElement('textarea'); t.value = txt; t.readOnly = true; b.closest('.srow').after(t); t.select(); toast('Copy blocked: select the text below.'); }); break; }
  }
});
$('dim').addEventListener('click', ev => { if (ev.target.id === 'dim') closeSheet(); });
$('startBtn').addEventListener('click', () => {
  if (route === 'focus') { if (focusBuilt && focusBuilt.length) startPlayer(focusBuilt, { N: 'focus', kind: 'focus' }); return; }
  const N = viewN || todayN(), sess = viewSess || S.sess;
  const W = wrapFor(N, sess); startPlayer(W.pre.concat(itemsFor(N, sess), W.post), { N, kind: sess });
});
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.id === 'libq') { libQ = t.value; clearTimeout(t.h); t.h = setTimeout(() => { const pos = t.selectionStart; draw(); const n = $('libq'); n.focus(); n.setSelectionRange(pos, pos); }, 250); }
  if (t.id === 'fq') { libQ = t.value; renderFocusSearch(); }
});
document.addEventListener('change', ev => {
  const t = ev.target;
  if (t.id === 'startDate' && t.value) { S.start = t.value; S.amOff = 0; S.rollK = todayKey(); save(); toast(`Day 1 is ${nice(S.start)}.`); }
  if (t.id === 'profSex') { S.sex = t.value; save(); draw(); }
  if (t.id === 'profBorn' && t.value) { S.born = +t.value; save(); draw(); }
  if (t.id === 'profBornM' && t.value) { S.bornM = +t.value; save(); draw(); }
  if (t.id === 'remAm' && t.value) { S.rem.am = t.value; save(); draw(); }
  if (t.id === 'remPm' && t.value) { S.rem.pm = t.value; save(); draw(); }
  if (t.id === 'swapSel' && t.value && exCtx) {
    S.swaps[`${exCtx.N}-${exCtx.sess}-${exCtx.i}`] = t.value; save(); closeSheet(); toast('Swapped for this day.'); draw();
  }
  if (t.id === 'kgIn') { const v = Math.round(+t.value * 2) / 2; if (v > 0) S.load[t.dataset.id] = v; else delete S.load[t.dataset.id]; save(); draw(); }
  if (t.id === 'bkIn' && t.files[0]) { t.files[0].text().then(restore); }
  if (t.id === 'phIn' && t.files[0]) phAdd(t.files[0]);
  if (t.dataset.phsel) { if (t.dataset.phsel === 'a') phA = t.value; else phB = t.value; draw(); }
});
document.addEventListener('submit', ev => {
  ev.preventDefault(); const f = ev.target, F = new FormData(f);
  if (f.id === 'logForm' && exCtx !== undefined) {
    const id = $('sheet').querySelector('[data-act=toFocus]').dataset.id, e = BY[id], v = Math.round(+F.get('v'));
    if (v > 0) { addLog(id, v, e.type === 'reps' ? 'r' : 's'); save(); toast('Logged.'); sheetEx(id, exCtx); draw(); }
  }
  if (f.id === 'goalForm') {
    const steps = String(F.get('steps')).split('\n').map(s => s.trim()).filter(Boolean), ex = F.get('ex');
    const g = { id: 'c' + Date.now(), name: String(F.get('name')).trim(), session: F.get('session'), custom: true, steps: steps.map(t => ({ t, ex: ex || '' })) };
    if (g.name && steps.length) { S.custom.push(g); S.goals[g.id] = { on: !!ex, ticks: {} }; save(); toast('Goal added.'); draw(); }
  }
  if (f.id === 'ciForm') {
    const n = k => F.get(k) === '' || F.get(k) === null ? null : Math.max(0, Math.round(+F.get(k)));
    const c = { d: todayKey(), push: n('push'), hang: n('hang'), pullups: n('pullups'), plank: n('plank'), wall: n('wall') };
    if ([c.push, c.hang, c.plank, c.wall].every(v => v === null)) { toast('Enter at least one result.'); return; }
    const prev = lastCheckin() || {}; ['push', 'hang', 'pullups', 'plank', 'wall'].forEach(k => { if (c[k] === null && prev[k] !== undefined) c[k] = prev[k]; });
    S.checkins.push(c); if (SW) { clearInterval(SW.h); SW = null; }
    [['push', c.push], ['hang', c.hang], ['plank', c.plank], ['wall', c.wall]].forEach(([k, v]) => { const id = { push: 'regular-push-up', hang: 'dead-hang', plank: 'forearm-plank', wall: 'wall-sit' }[k]; if (v) addLog(id, v, k === 'push' ? 'r' : 's'); });
    if (c.pullups) addLog('pull-ups', c.pullups, 'r');
    save(); toast('Check-in saved. Your plan now matches your level.'); draw(); window.scrollTo(0, 0);
  }
  if (f.id === 'depthForm') {
    const n = k => F.get(k) === '' ? null : +F.get(k), d = { d: todayKey(), fl: n('fl'), fr: n('fr'), mid: n('mid') };
    if (d.fl !== null || d.fr !== null || d.mid !== null) { S.depth = S.depth.filter(x => x.d !== d.d); S.depth.push(d); save(); toast('Splits depth saved.'); draw(); }
  }
  if (f.id === 'wForm') {
    const kg = Math.round(+F.get('kg') * 10) / 10, d = F.get('d') || todayKey();
    if (kg > 0) { S.weights = S.weights.filter(w => w.d !== d); S.weights.push({ d, kg }); S.weights.sort((a, b) => a.d < b.d ? -1 : 1); S.weight = S.weights[S.weights.length - 1].kg; save(); toast('Weight saved.'); draw(); }
  }
});
function geminiPrompt(id, end) {
  const e = BY[id], p = POSES[id], eq = e.eq.filter(q => q !== 'none');
  const extra = (eq.length ? ` Equipment shown: ${eq.join(', ')}.` : '') + (e.side ? ' Show her right side working.' : '');
  return end ? `Now make the END position of the same exercise (${e.name}), with the same woman, same style, same camera angle, scale and framing as the start image. Pose: ${p[1]}.${extra}`
    : `${POSE_STYLE} Exercise: ${e.name}. Show the START position. Pose: ${p[0]}.${extra}`;
}
async function saveFile() {
  const data = JSON.stringify(S), filename = `flexforge-backup-${todayKey()}.json`;
  try {
    const dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null;
    if (dl) { await dl.save({ filename, data }); toast('Backup file saved.'); return; }
  } catch (e) { toast('Download cancelled or blocked. Use Copy backup instead.'); return; }
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = filename; document.body.appendChild(a); a.click(); a.remove(); toast('Backup file saved.'); }
  catch (e) { toast('Downloads are blocked here. Use Copy backup.'); }
}
function restore(txt) {
  try { const o = JSON.parse(txt); if (!o || typeof o !== 'object' || !('logs' in o)) throw 0; S = Object.assign(structuredClone(DEF), o); save(); toast('Backup restored.'); draw(); }
  catch (e) { toast('That does not look like a Flexforge backup.'); }
}
async function imgCheck() {
  const out = $('imgOut'); out.innerHTML = '<p class="muted">Checking…</p>';
  const names = [...new Set(EX.map(e => e.img))], miss = [];
  const probe = src => new Promise(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = src; });
  let have = 0;
  for (let k = 0; k < names.length; k += 20) {
    const part = names.slice(k, k + 20);
    const res = await Promise.all(part.map(n => Promise.all([probe(`images/${n}-start.jpg`), probe(`images/${n}-end.jpg`)])));
    const pairs = await Promise.all(part.map(n => probe(`images/${n}.jpg`)));
    res.forEach(([s, e], j) => { if ((s && e) || pairs[j]) have++; else miss.push(part[j] + '.jpg'); });
  }
  out.innerHTML = `<p><b>${have}</b> of ${names.length} exercises have both pictures. ${miss.length} pictures missing (one wide picture each).</p><button class="btn sm ghost" id="missCopy">Copy missing file names</button><textarea readonly style="margin-top:8px">${esc(miss.join('\n'))}</textarea>`;
  $('missCopy').onclick = () => navigator.clipboard.writeText(miss.join('\n')).then(() => toast('Copied.'), () => toast('Select the list and copy it.'));
}

window.__ff = { planFor, EX, BY, S, dayInfo, rateEx, rateEffort, dose, phAdd, draw };
onHash();
}
