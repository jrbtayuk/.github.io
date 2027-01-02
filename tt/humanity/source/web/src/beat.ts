import { band, CoreId, dotCounts, mysteryFor, reactionDelays, scoreRun, sequence, shapes, TestId, TEST_IDS, TESTS } from '../../shared/scoring';
import { MORE } from '../../shared/more';
import { MOREUI } from './more';
import * as groups from './groups';
import { checkBadges, countryPanel, logRun, recordPanel, regionNow, weekPanel } from './record';
import { $, alt, ApiError, doneToday, busy, call, cta, date, day, err, h, hasSession, lab, link, loc, markDone, nextSide, note, num, buzz, dayCard, saveCard, paint, press, say, side, frame, store, streak, t, time, track, setView } from './core';
import { dotsSvg } from './art';
import { pointPicker } from './scene';
import { shareBox } from './share';
export { band };
type Dev = 'touch' | 'mouse' | 'keyboard' | 'assist';
type Run = { test: TestId; seed: string; ranked: boolean; id?: string; issue?: Promise<any>; over: boolean; cleanup: (() => void)[] };
export const CORE: CoreId[] = ['time', 'reaction', 'spatial', 'sequence', 'estimate'];
const no = (id: TestId) => String(TEST_IDS.indexOf(id) + 1).padStart(2, '0'), today5 = () => CORE.filter((i) => dayCard().beat?.[i] != null).length;
const HOME = '/humanity/beat-humanity', two = (n: number) => new Intl.NumberFormat(loc(), { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);
let target: { test: TestId; score: number } | null = null;
const versus = (id: TestId, v: number) => { if (!target || target.test !== id) return null; const d = TESTS[id].lower ? target.score - v : v - target.score; return h('p', { class: 'hm-vs' }, h('strong', {}, t(d > 0 ? 'tWin' : d < 0 ? 'tLose' : 'tTie', { s: S(id, target.score) }))); };
let cur: TestId = 'time', run: Run | null = null, assist = store.get('bh:assist', false);
export const S = (id: TestId, v: number) => t('unit_' + id, { n: num(v, 1) });
const rnd = () => 'p' + Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, '0')).join('');
const best = (id: TestId) => store.get<number | null>('bh:pb:' + id, null);
const K = (n = '') => lab(`${no(cur)} / ${t('t_' + cur)}${n ? ' · ' + n : ''}`);
function dial(text: string, sub: string) {
  const ticks = Array.from({ length: 60 }, (_, i) => `<path d="M0 ${i % 5 ? -92 : -94}V${i % 15 ? (i % 5 ? -86 : -82) : -81}" transform="rotate(${i * 6})" stroke-width="${i % 5 ? 1.1 : 2.2}"/>`).join('');
  return h('div', { class: 'hm-dial', html: `<svg aria-hidden="true" viewBox="-100 -100 200 200" stroke="#191920" stroke-linecap="butt">${ticks}</svg>` }, h('div', { class: 'hm-num' }, text), lab(sub));
}
function end(r: Run) { r.over = true; r.cleanup.forEach((f) => f()); r.cleanup = []; if (run === r) run = null; lock(false); }
const lock = (on: boolean) => { document.body.classList.toggle('hm-playing', on); ($('hm-lang') as HTMLSelectElement).disabled = on; };
/** Leaving, losing focus or turning the screen ends a timed run without a score. */
function watch(r: Run) {
  const w = innerWidth, out = () => { if (r.over) return; end(r); track('abandon', { hm_test: r.test, hm_reason: 'interrupted' }); paint([K(), h('h2', {}, t('interrupted')), cta(t('retry'), () => begin(r.ranked)), link(t('practise'), () => begin(false))]); };
  const vis = () => document.hidden && out(), size = () => Math.abs(innerWidth - w) > 80 && out(), blur = () => setTimeout(() => { if (!document.hasFocus()) out(); }, 0);
  document.addEventListener('visibilitychange', vis); addEventListener('resize', size); addEventListener('blur', blur); addEventListener('pagehide', out);
  r.cleanup.push(() => { document.removeEventListener('visibilitychange', vis); removeEventListener('resize', size); removeEventListener('blur', blur); removeEventListener('pagehide', out); });
}
const later = (r: Run, ms: number, f: () => void) => { const x = setTimeout(() => { if (!r.over) f(); }, ms); r.cleanup.push(() => clearTimeout(x)); };
let audio: AudioContext | null = null;
function tone(f = 660) { if (!assist) return; try { audio ||= new AudioContext(); const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = f; g.gain.value = 0.15; o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + 0.18); } catch { /* silent */ } }

function info() {
  const extra: Node[] = []; if (cur === 'reaction' || cur === 'sequence') { const b = alt(t('assist'), () => { assist = !assist; store.set('bh:assist', assist); b.setAttribute('aria-pressed', String(assist)); if (assist) tone(); }, { 'aria-pressed': String(assist) }); extra.push(b, note(t('assistNote'))); } else if (!['time', 'maths', 'typing', 'digits', 'pattern'].includes(cur)) extra.push(note(t(CORE.includes(cur as CoreId) ? 'visualOnly' : 'seeOnly')));
  side(`${no(cur)} / ${t('t_' + cur)}`, t('h_' + cur), [t('p_' + cur), t('x_' + cur)], ...extra);
}
const tile = (id: TestId) => h('li', {}, h('button', { type: 'button', class: 'hm-tile', 'aria-current': String(id === cur), onclick: () => { select(id); track('card_select', { hm_test: id }); } }, h('b', {}, (dayCard().beat?.[id] != null ? '✓ ' : '') + t('t_' + id)), h('span', {}, dayCard().beat?.[id] != null ? t('todayTag') + ': ' + S(id, dayCard().beat![id]) : best(id) != null ? t('pb', { x: S(id, best(id)!) }) : t('h_' + id))));
function tabs() {
  const my = mysteryFor(day()), wk = h('div', { class: 'hm-wk' }), played = dayCard().beat?.[my] != null; if (hasSession()) weekPanel(wk);
  $('hm-more').replaceChildren(
    h('div', { class: 'hm-feature hm-mys' }, h('div', {}, lab(t('mystery')), h('h2', { style: 'font-size:22px;margin:6px 0' }, '🎯 ' + t('t_' + my) + (played ? ' ✓' : '')), h('p', { class: 'hm-note' }, t('mysteryP')), wk), cur === my ? null : h('button', { type: 'button', class: played ? 'hm-alt' : 'hm-cta', onclick: () => { select(my); frame(); track('card_select', { hm_test: my, hm_from: 'mystery' }); } }, t('mysteryGo'))),
    h('h2', { style: 'margin-top:30px' }, t('five')), h('p', { class: 'hm-note', style: 'margin:-6px 0 12px' }, t('testsN', { n: num(today5()) })), h('ul', { class: 'hm-tiles' }, ...CORE.map(tile)),
    h('h2', { style: 'margin-top:30px' }, t('fifteen')), h('p', { class: 'hm-note', style: 'margin:-6px 0 12px' }, t('fifteenP')), h('ul', { class: 'hm-tiles' }, ...MORE.map(tile)),
    h('div', { class: 'hm-feature' }, h('div', {}, h('h2', { style: 'font-size:22px;margin-bottom:6px' }, t('league')), h('p', { class: 'hm-note' }, t('leagueP'))), alt(t(groups.saved('league') ? 'leagueOpen' : 'leagueGo'), async () => { if (run) end(run); if (groups.saved('league') && await groups.open('league', () => {})) return; groups.create('league'); })),
    recordPanel(best), countryPanel(cur, cur === 'typing' ? 'touch-en' : matchMedia('(hover:hover) and (pointer:fine)').matches ? 'mouse' : 'touch'));
}
export function select(id: TestId) {
  if (run) end(run); cur = id; const u = new URL(location.href); id === 'time' ? u.searchParams.delete('t') : u.searchParams.set('t', id); if (target && target.test !== id) { target = null; u.searchParams.delete('beat'); } history.replaceState(null, '', u); info(); tabs();
  const done = store.get<any>('bh:done:' + id, null);
  if (done?.edition === day()) return finished(id, done.score, done, true);
  intro(); if (hasSession()) call('POST', '/attempts/state', { test: id }).then((x) => { if (cur !== id || run) return; if (x.done) { store.set('bh:done:' + id, x); saveCard({ beat: { ...dayCard().beat, [id]: x.score } }); tabs(); finished(id, x.score, x, true); } }).catch(() => {});
}
function intro(msg?: string) {
  setView(() => { info(); tabs(); intro(); });
  const visual = cur === 'time' ? dial(two(10), t('seconds')) : h('p', { style: 'max-width:38ch' }, t('p_' + cur));
  const go = cta(t(cur === 'time' ? 'start' : 'begin'), () => {}); cur === 'time' ? timePress(go, true) : go.addEventListener('click', () => begin(true));
  const pr = link(t('practise'), () => { cur === 'time' ? practiceTime() : begin(false); });
  paint([K(), cur === 'time' ? null : h('h2', {}, t('h_' + cur)), visual, msg ? err(msg) : null, target ? h('p', { class: 'hm-vs' }, h('strong', {}, t('target', { s: S(cur, target.score) }))) : null, go, h('div', { class: 'hm-acts', style: 'align-items:center' }, pr), note(t('ranked'))]);
}
const practiceTime = () => { const go = cta(t('start'), () => {}); timePress(go, false); paint([K(), lab(t('practiceTag')), dial(two(10), t('seconds')), go]); };
/** One button starts and stops. It never moves, and the attempt is registered while the clock is already running. */
function timePress(go: HTMLElement, ranked: boolean) {
  let t0 = 0, r: Run;
  press(go, (at, dev) => {
    if (!t0) { t0 = at; r = run = { test: 'time', seed: '', ranked, over: false, cleanup: [] }; lock(true); watch(r); if (ranked) { r.issue = call('POST', '/attempts', { test: 'time' }); r.issue.catch(() => {}); } track('start', { hm_test: 'time', hm_ranked: Number(ranked) });
      const d = go.parentElement!.querySelector('.hm-dial')!; d.querySelector('.hm-num')!.textContent = '···'; d.querySelector('.hm-lab')!.textContent = t('counting'); go.firstChild!.textContent = t('stop'); go.parentElement!.querySelectorAll<HTMLElement>('.hm-acts,.hm-note').forEach((x) => { x.style.visibility = 'hidden'; }); return; }
    if (at - t0 < 500 || r.over) return; complete(r, { ms: Math.round(at - t0) }, dev, Math.round(at - t0));
  });
}
async function begin(ranked: boolean) {
  if (run) end(run); if (cur === 'time') return ranked ? intro() : practiceTime();
  const r: Run = { test: cur, seed: rnd(), ranked, over: false, cleanup: [] };
  if (ranked) { busy(); try { const a = await call('POST', '/attempts', { test: cur }); r.seed = a.seed; r.id = a.id; } catch (e) { const c = e instanceof ApiError ? e.code : ''; if (c === 'done') { store.del('bh:done:' + cur); return select(cur); } return intro(t(c === 'restarts' ? 'restarts' : c === 'offline' ? 'offline' : 'unavailable')); } }
  run = r; lock(true); track('start', { hm_test: cur, hm_ranked: Number(ranked) }); if ((MORE as readonly string[]).includes(cur)) MOREUI[cur as keyof typeof MOREUI](r as any, kit); else ({ reaction, spatial, sequence: memory, estimate } as any)[cur](r);
}
const tag = (r: Run, a: number, b: number) => K(t('trial', { a, b }) + (r.ranked ? '' : ' · ' + t('practiceTag')));
function reaction(r: Run) {
  watch(r); const waits = reactionDelays(r.seed), ms: number[] = []; let w = 0, early = 0, at = 0, dev: Dev = 'mouse';
  const pad = h('button', { type: 'button', class: 'hm-react', 'data-focus': '' }, t('wait')), msg = h('p', { class: 'hm-note', role: 'status' }, ''), head = h('div', {}); paint([head, pad, msg]);
  const next = () => { at = 0; head.replaceChildren(tag(r, ms.length + 1, 5)); pad.textContent = t('wait'); pad.classList.remove('go'); later(r, waits[w++ % waits.length], () => { pad.textContent = t('go'); pad.classList.add('go'); tone(880); if (assist) say(t('go')); requestAnimationFrame(() => { at = performance.now(); }); }); };
  let gap = false;
  press(pad, (when, d) => {
    if (r.over || gap) return; if (!at) { early++; r.cleanup.splice(1).forEach((f) => f()); gap = true; pad.textContent = '–'; msg.textContent = t('early'); if (early > 10) { end(r); return intro(t('restarts')); } later(r, 1200, () => { gap = false; next(); }); return; }
    dev = d; const v = Math.round(when - at); if (v < 90) { msg.textContent = t('early'); early++; next(); return; } ms.push(Math.min(v, 3000)); msg.textContent = num(Math.min(v, 3000)) + ' ms'; gap = true; pad.classList.remove('go'); pad.textContent = '✓';
    if (ms.length === 5) return complete(r, { ms, false: early }, assist ? 'assist' : dev); later(r, 900, () => { gap = false; next(); });
  }); next();
}
function spatial(r: Run) {
  const list = shapes(r.seed), pts: [number, number][] = []; let dev: Dev = 'mouse';
  const step = () => { let p: [number, number] | null = null; const q = list[pts.length], svg = `<svg aria-hidden="true" viewBox="0 0 1000 640" stroke="#191920" stroke-width="5" stroke-linejoin="round"><rect width="1000" height="640" fill="#FFF8EC" stroke="none"/><polygon points="${q.pts.map((x) => x.join()).join(' ')}" fill="#BEAAFF"/></svg>`;
    const go = cta(t('confirm'), () => { if (!p) return say(t('mark')); pts.push(p); track('round_complete', { hm_test: 'spatial', hm_round: pts.length }); pts.length < 5 ? step() : complete(r, { pts }, dev); }, { 'aria-disabled': 'true' });
    paint([tag(r, pts.length + 1, 5), h('h2', {}, t('mark')), pointPicker({ svg, area: { shape: 'rect', x: 0, y: 0, w: 1000, h: 640 }, label: t('mark'), pick: (x, y, d) => { p = [x, y]; dev = d as Dev; go.removeAttribute('aria-disabled'); } }), go]); }; step();
}
function memory(r: Run) {
  watch(r); const q = sequence(r.seed), taps: number[] = []; let L = 3, k = 0, live = false, dev: Dev = 'mouse';
  const head = h('div', {}), h2 = h('h2', {}, t('watch')), pads = Array.from({ length: 9 }, (_, i) => h('button', { type: 'button', class: 'hm-pad', 'aria-label': t('pad', { n: i + 1 }) }, String(i + 1))); const box = h('div', { class: 'hm-pads', role: 'group', 'aria-label': t('t_sequence') }, ...pads);
  paint([head, h2, box]); const on = (i: number, ms: number) => { pads[i].classList.add('on'); tone(300 + i * 60); later(r, ms, () => pads[i].classList.remove('on')); };
  const show = () => { live = false; k = 0; h2.textContent = t('watch'); head.replaceChildren(lab(t('unit_sequence', { n: L }))); const a = assist ? 1100 : 620; if (assist) say(t('watch')); for (let i = 0; i < L; i++) later(r, 700 + i * a, () => { on(q[i], a * 0.68); if (assist) say(String(q[i] + 1)); }); later(r, 700 + L * a, () => { live = true; h2.textContent = t('repeat'); say(t('repeat')); }); };
  pads.forEach((p, i) => press(p, (_, d) => { if (!live || r.over) return; dev = d; taps.push(i); on(i, 160); if (i !== q[k]) { live = false; return void later(r, 350, () => complete(r, { taps }, assist ? 'assist' : dev)); } if (++k === L) { live = false; L++; track('round_complete', { hm_test: 'sequence', hm_round: L - 3 }); if (L > 40) return void complete(r, { taps }, assist ? 'assist' : dev); later(r, 500, show); } })); show();
}
function estimate(r: Run) {
  if (r.ranked) watch(r); const counts = dotCounts(r.seed), g: number[] = []; let dev: Dev = 'mouse', last = '';
  const step = () => { const n = counts[g.length], i = g.length; paint([tag(r, i + 1, 5), h('h2', {}, t('look')), last ? note(last) : null, cta(t('show', { n: i + 1 }), () => {
    const pic = h('div', { class: 'hm-scene static', role: 'img', 'aria-label': t('visualOnly'), html: dotsSvg(r.seed + i, n) }); const ask = () => {
      const inp = h('input', { type: 'number', inputmode: 'numeric', min: 1, max: 999, 'aria-label': t('howMany') }) as HTMLInputElement, bump = (d: number) => () => { inp.value = String(Math.max(1, Math.min(999, (parseInt(inp.value) || 0) + d))); ok(); };
      const go = cta(t('confirm'), () => { const v = parseInt(inp.value); if (!(v >= 1 && v <= 999)) return inp.focus(); g.push(v); last = t('answerWas', { n: num(n), g: num(v) }); track('round_complete', { hm_test: 'estimate', hm_round: g.length }); g.length < 5 ? step() : complete(r, { guesses: g }, dev); }, { 'aria-disabled': 'true' }), ok = () => { const v = parseInt(inp.value); go.toggleAttribute('aria-disabled', !(v >= 1 && v <= 999)); if (!(v >= 1)) go.setAttribute('aria-disabled', 'true'); };
      inp.addEventListener('input', ok); inp.addEventListener('keydown', (e) => { dev = 'keyboard'; if (e.key === 'Enter') go.click(); });
      paint([tag(r, i + 1, 5), h('h2', {}, t('howMany')), h('div', { class: 'hm-field' }, alt('−', bump(-1), { 'aria-label': '−1' }), inp, alt('+', bump(1), { 'aria-label': '+1' })), go]); if (matchMedia('(hover:hover)').matches) inp.focus({ preventScroll: true }); };
    paint([tag(r, i + 1, 5), pic, r.ranked ? null : cta(t('next'), ask)], false); if (r.ranked) later(r, 1000, ask);
  }, { onpointerdown: (e: PointerEvent) => { dev = e.pointerType === 'mouse' ? 'mouse' : 'touch'; } })]); }; step();
}
const kit = { watch, later, tag, done: (r: Run, data: any, dev: string) => void complete(r, data, dev as Dev) };
async function complete(r: Run, data: any, dev: Dev, raw?: number) {
  if (r.over) return; end(r); const sc = scoreRun(r.test, r.seed, data), id = r.test; if (!sc.ok) return intro(t('interrupted'));
  const old = best(id), better = old == null || (TESTS[id].lower ? sc.score < old : sc.score > old); if (better) store.set('bh:pb:' + id, sc.score); track(r.ranked ? 'finish' : 'practice_finish', { hm_test: id }); streak(); if (r.ranked) { markDone('beat'); saveCard({ beat: { ...dayCard().beat, [id]: sc.score } }); } buzz(25); logRun(id, sc.score); checkBadges({ today: today5(), uncanny: band(id, sc.score) === 0, streak: store.get('streak', { n: 0 }).n, all3: doneToday().length >= 3 }); tabs();
  const base: any = { score: sc.score, device: dev, raw, edition: day(), better: better && old != null };
  if (!r.ranked) return finished(id, sc.score, { ...base, practice: true });
  finished(id, sc.score, { ...base, pending: true });
  try { if (r.issue) r.id = (await r.issue).id; const x = await call('POST', '/attempts/finish', { id: r.id, test: id, device: dev, data, region: regionNow() }); const v = { ...base, ...x }; store.set('bh:done:' + id, { ...v, better: false }); track('valid_submission', { hm_test: id }); if (cur === id && !run) finished(id, x.score, v); if (x.won) { weekPanel($('hm-more').querySelector<HTMLElement>('.hm-wk')!, true); } }
  catch (e) { track('error', { hm_code: e instanceof ApiError ? e.code : 'unknown' }); if (e instanceof ApiError && e.code === 'done') { if (cur === id && !run) select(id); return; } if (cur === id && !run) finished(id, sc.score, { ...base, practice: true, failed: true }); }
}
function chart(id: TestId, hist: [number, number][], score: number, n: number) {
  const u = TESTS[id].unit, vals = hist.map(([b, c]) => [b * u, c]).sort((a, b) => a[0] - b[0]), lo = vals[0][0]; let c = 0, hi = vals[vals.length - 1][0]; for (const [v, k] of vals) { c += k; if (c >= n * 0.95) { hi = v; break; } } hi = Math.max(hi, score, lo + u);
  const N = Math.min(24, Math.max(4, Math.round((hi - lo) / u) + 1)), w = (hi - lo) / N || 1, bins = Array(N).fill(0); vals.forEach(([v, k]) => { bins[Math.max(0, Math.min(N - 1, Math.floor((v - lo) / w)))] += k; }); const mx = Math.max(...bins), me = Math.max(0, Math.min(N - 1, Math.floor((score - lo) / w))), W = 460 / N;
  return h('figure', { class: 'hm-full' }, h('figcaption', { class: 'hm-lab', style: 'margin-bottom:6px' }, t('chart')), h('div', { role: 'img', 'aria-label': t('chartAlt', { n: num(n), a: S(id, lo), b: S(id, hi), x: S(id, score) }), html: `<svg class="hm-chart" viewBox="0 0 460 150" direction="ltr"><path d="M0 128H460" stroke="#191920" stroke-width="2"/>${bins.map((b, i) => `<rect x="${i * W + 1.5}" y="${126 - (100 * b) / mx}" width="${W - 3}" height="${(100 * b) / mx}" rx="3" fill="${i === me ? '#191920' : '#fff'}" stroke="#191920" stroke-width="1.5"/>`).join('')}<path d="M${me * W + W / 2 - 7} 6h14l-7 9Z" fill="#191920"/></svg>` }), h('div', { class: 'hm-row hm-note', style: 'max-width:460px;margin:-14px auto 0;direction:ltr' }, h('span', {}, num(lo, 1)), h('strong', {}, t('you')), h('span', {}, num(hi, 1))));
}
function finished(id: TestId, score: number, x: any, returning = false) {
  setView(() => { info(); tabs(); finished(id, score, x, true); });
  const fam: readonly TestId[] = CORE.includes(id as CoreId) ? CORE : MORE, nx = fam[(fam.indexOf(id) + 1) % fam.length], raw = x.raw, title = S(id, score);
  const what = id === 'time' ? (raw == null ? null : raw === 10000 ? t('spotOn') : t(raw < 10000 ? 'early_by' : 'late_by', { n: num(Math.abs(raw - 10000)) })) : null;
  const big = id === 'time' && raw != null ? two(Math.floor(raw / 10) / 100) : title;
  let stand: Node | null = null;
  if (x.pending) stand = h('div', { class: 'hm-stat' }, t('loading') + '…'); else if (x.failed) stand = h('div', { class: 'hm-stat' }, t('notSent'));
  else if (!x.practice && x.n != null) stand = x.pct == null ? h('div', { class: 'hm-stat' }, h('strong', {}, t('building')), t('buildingP', { n: num(x.n) })) : h('div', { class: 'hm-stat' }, h('strong', {}, t('beats', { n: num(x.pct) })), t('sample', { n: num(x.n), d: t('d_' + String(x.device).split('-')[0]), t: time(x.at) }));
  const text = x.pct != null ? t('beatShareP', { t: t('t_' + id), s: title, p: num(x.pct) }) : t('beatShare', { t: t('t_' + id), s: title });
  paint([K(x.practice ? t('practiceTag') : returning ? t('doneToday') : ''), h('h2', { class: 'hm-big' }, big), id === 'time' && raw != null ? lab(t('seconds')) : null, h('p', { class: 'hm-band' }, t('v' + band(id, score))), what ? h('p', {}, h('strong', {}, what)) : null, versus(id, score), x.better ? h('p', {}, h('strong', {}, '★ ' + t('pbNew'))) : best(id) != null ? note(t('pb', { x: S(id, best(id)!) })) : null, x.won ? h('p', { class: 'hm-vs' }, h('strong', {}, '🎯 ' + t('won', { n: num(x.won) }))) : null, stand,
    x.hist?.length ? chart(id, x.hist, score, x.n) : null, h('div', { class: 'hm-acts' }, x.practice && store.get<any>('bh:done:' + id, null)?.edition !== day() ? cta(t(id === 'time' ? 'again' : 'begin'), () => (id === 'time' ? intro() : begin(true))) : cta(t('nextTest', { x: t('t_' + nx) }), () => { track('replay'); select(nx); }), alt(t('practiseAgain'), () => begin(false))),
    x.pending ? null : shareBox({ kind: 'beat-' + id, text, path: HOME + '?' + (id === 'time' ? '' : 't=' + id + '&') + 'beat=' + score, i: 1, grid: '🟩'.repeat(4 - band(id, score)) + '⬜'.repeat(band(id, score)) + ' ' + t('v' + band(id, score)), big: title, line: t('t_' + id) + '. ' + t('v' + band(id, score)) + (x.pct != null ? '. ' + t('beats', { n: num(x.pct) }) : '') }),
    x.history?.length > 1 ? h('details', {}, h('summary', {}, t('history')), h('table', {}, h('tbody', {}, ...x.history.map((d: any) => h('tr', {}, h('th', { scope: 'row' }, date(d.day + 'T12:00Z')), h('td', { class: 'n' }, S(id, d.median))))))) : null, x.pct != null ? note(t('tieNote')) : null, note(t('recr'))], !x.pending || !returning);
  if (!x.pending) nextSide('beat');
  if (!x.pending && !returning) say([title, what, x.pct != null ? t('beats', { n: num(x.pct) }) : x.practice ? t('practiceTag') : t('building')].filter(Boolean).join('. '));
}
export async function start() {
  const m = /[#&]i=([\w-]{43})/.exec(location.hash); if (m) { store.set('sb:invite', m[1]); history.replaceState(null, '', location.pathname + location.search); } addEventListener('hashchange', () => location.reload());
  const inv = store.get('sb:invite', ''); if (inv) { busy(); tabs(); try { const c = await call('POST', '/invites/check', { token: inv }); if (c.kind === 'league') return void groups.invited(inv, c, () => {}); return location.replace('/humanity/same-brain'); } catch (e) { const c = e instanceof ApiError ? e.code : ''; if (['closed', 'full', 'expired', 'invalid'].includes(c)) { store.del('sb:invite'); return paint([h('h2', {}, t('league')), err(t('e_' + c)), cta(t('mysteryGo'), () => select(mysteryFor(day())))]); } return paint([h('h2', {}, t('league')), err(t('unavailable')), cta(t('retry'), () => location.reload())]); } }
  const q = new URLSearchParams(location.search).get('t') as TestId, id = TEST_IDS.includes(q) ? q : 'time', b = Number(new URLSearchParams(location.search).get('beat') ?? NaN); if (Number.isFinite(b) && b >= 0 && b <= TESTS[id].cap) target = { test: id, score: Math.round(b * 10) / 10 }; select(id); }
