import { binOf, Experiment, EXPERIMENTS, expById, experimentFor, firstRun, optionIds, REGIONS, sceneById, seatLabel } from '../../shared/content';
import { pct } from '../../shared/scoring';
import { $, alt, board, busy, call, cfg, cta, date, err, errText, h, hasSession, lab, markDone, nextSide, note, num, saveCard, once, paint, s, say, side, streak, t, time, today, track, setView } from './core';
import { dotsSvg, sceneSvg } from './art';
import { nearest, pointPicker, seatName, seats } from './scene';
import { shareBox } from './share';
const HOME = '/humanity/experiments'; let x: Experiment;
const q = (k: string) => s(`exp.${x.id}.${k}`);
function name(id: string): string {
  if (x.type === 'choice') return q(id); if (x.type === 'order') return id.split('>').map(q).join(' → '); if (x.type === 'grid') return seatName(x, +id.slice(1), x.look);
  if (x.type === 'estimate') { const a = x.min + +id.slice(1) * x.bin, b = Math.min(x.max, a + x.bin - 1); return a >= b ? num(a) : `${num(a)}–${num(b)}`; }
  const i = +id.slice(1), c = sceneById(x.scene)!; return nearest(c.id, ((i % x.cols) + 0.5) * (1000 / x.cols), (Math.floor(i / x.cols) + 0.5) * (640 / x.rows)) + ` (${'ABCDEFGHIJ'[i % x.cols]}${Math.floor(i / x.cols) + 1})`;
}
/** Plain name of a stored option, for pages other than the experiment's own. */
export const nameOf = (e: Experiment, id: string) => { const keep = x; x = e; const n = short(id); x = keep; return n; };
const short = (id: string) => (x.type === 'grid' && x.look !== 'lift' ? seatLabel(x, +id.slice(1)) : name(id));
const head = () => lab(x === experimentFor(Date.parse((today?.day || '') + 'T12:00Z') || Date.now()) ? t('todayTag') + ' / ' + date(Date.now()) : t('ran', { date: date(firstRun(x) + 'T12:00Z') }));
type Kept = { v: string | null; label: string; redo?: (c: HTMLElement) => void };
let kept: Kept = { v: null, label: '' };
function ask(keep = false) {
  if (!keep) kept = { v: null, label: '' }; setView(() => { info(); archive(); ask(true); }); let v: string | null = null, label = ''; const chosen = h('p', { class: 'hm-note', role: 'status' }, ''), go = cta(t('reveal'), () => { if (!v) return say(t('pickOne')); vote(v); }, { 'aria-disabled': 'true', 'data-go': '' });
  const set = (o: string | null, l = '') => { kept.v = v = o; label = l; o ? go.removeAttribute('aria-disabled') : go.setAttribute('aria-disabled', 'true'); chosen.textContent = o ? t('picked', { x: label }) : ''; if (o) once('s' + x.id, 'start', { hm_item: x.id }); };
  let ui: Node;
  if (x.type === 'grid') ui = h('div', { class: 'hm-full' }, h('div', { class: 'hm-screen hm-lab', style: x.look === 'cinema' ? '' : 'border:0;padding:0;margin-bottom:10px' }, x.look === 'cinema' ? t('screen') : x.look === 'lift' ? t('doors') + ' ↑' : t('front') + ' ↑'), seats(x, { look: x.look, label: q('q'), on: kept.v ? +kept.v.slice(1) : undefined, pick: (i) => set('s' + i, seatName(x as any, i, (x as any).look)) }));
  else if (x.type === 'choice') { const o = order(x.options, !!x.shuffle); const bs = o.map((k) => h('button', { type: 'button', class: 'hm-choice', 'aria-pressed': String(kept.v === k), onclick: (e: Event) => { bs.forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); set(k, q(k)); } }, q(k))); ui = h('div', { class: 'hm-list', role: 'group', 'aria-label': q('q') }, ...bs); }
  else if (x.type === 'order') { let p: string[] = kept.v ? kept.v.split('>') : []; const items = x.items, bs = order(items, true).map((k) => h('button', { type: 'button', class: 'hm-choice', 'data-k': k, onclick: () => { if (!p.includes(k)) p.push(k); draw(); } }, q(k), h('b', {}, ''))); const draw = () => { bs.forEach((b) => { const i = p.indexOf(b.dataset.k!); b.querySelector('b')!.textContent = i < 0 ? '' : String(i + 1); b.setAttribute('aria-pressed', String(i >= 0)); }); set(p.length === items.length ? p.join('>') : null, p.map(q).join(' → ')); }; if (p.length) draw(); ui = h('div', { class: 'hm-list' }, note(t('order1')), ...bs, alt(t('clear'), () => { p = []; draw(); })); }
  else if (x.type === 'place') { const c = sceneById(x.scene) as any, e = x, at = kept.v ? { x: ((+kept.v.slice(1) % e.cols) + 0.5) * (1000 / e.cols), y: (Math.floor(+kept.v.slice(1) / e.cols) + 0.5) * (640 / e.rows) } : undefined; ui = pointPicker({ on: at, svg: sceneSvg(c.id), area: c.area, label: q('q'), spots: c.spots.map((p: any) => ({ ...p, name: s(`scene.${c.id}.${p.id}`) })), name: (a, b) => nearest(c.id, a, b), pick: (a, b) => set('c' + (Math.min(e.rows - 1, Math.floor(b / (640 / e.rows))) * e.cols + Math.min(e.cols - 1, Math.floor(a / (1000 / e.cols)))), nearest(c.id, a, b)) }); }
  else { const e = x, mid = kept.label ? +kept.label : Math.round((e.min + e.max) / 2), r = h('input', { type: 'range', min: e.min, max: e.max, step: e.step, value: mid, 'aria-label': t('estimateL') }) as HTMLInputElement, n = h('output', { class: 'hm-num' }, num(mid)), up = () => { n.textContent = num(+r.value); kept.label = r.value; set('b' + binOf(e, +r.value), num(+r.value)); }, b = (d: number) => () => { r.value = String(+r.value + d); up(); }; r.addEventListener('input', up); r.addEventListener('change', up);
    ui = h('div', { class: 'hm-full', style: 'display:grid;gap:10px;justify-items:center' }, e.dots ? h('div', { class: 'hm-scene static', role: 'img', 'aria-label': t('visualOnly'), html: dotsSvg(String(e.seed), e.dots) }) : null, n, r, h('div', { class: 'hm-acts' }, alt('−', b(-1), { 'aria-label': t('lessN') }), alt('+', b(1), { 'aria-label': t('moreN') }))); }
  if (keep && kept.v) set(kept.v, x.type === 'estimate' ? num(+kept.label) : name(kept.v));
  paint([head(), h('h2', {}, q('q')), ui, chosen, go, note(t('voteOnce'))], !keep);
}
/** Shuffled once per visit, so a language change doesn't move the answers about. */
const orders = new Map<string, string[]>();
const order = (o: string[], mix: boolean) => { if (!mix) return o; if (!orders.has(x.id)) orders.set(x.id, [...o].sort(() => Math.random() - 0.5)); return orders.get(x.id)!; };
async function vote(o: string) {
  const btn = board().querySelector<HTMLButtonElement>('.hm-cta')!; if (btn.disabled) return; btn.disabled = true; btn.firstChild!.textContent = t('loading') + '…';
  try { const r = await call('POST', `/experiments/${x.id}/vote`, { option: o }); track(r.duplicate ? 'duplicate_vote' : 'valid_submission', { hm_item: x.id }); streak(); track('reveal', { hm_item: x.id }); reveal(r, r.duplicate && r.voted !== o); }
  catch (e) { btn.disabled = false; btn.firstChild!.textContent = t('retry'); board().querySelector('.hm-err')?.remove(); btn.before(err(errText(e))); track('error', { hm_code: 'vote' }); }
}
function reveal(r: any, already = false) {
  setView(() => { info(); archive(); reveal(r, already); });
  const R = r.results, n = R.total, me = r.voted, enough = n >= 20, P = (o: string) => pct(R.counts[o] || 0, n), rank = Object.entries(R.counts as Record<string, number>).sort((a, b) => b[1] - a[1]), mx = rank[0]?.[1] || 0, top = rank.filter((a) => a[1] === mx).map((a) => a[0]);
  let ui: Node | null = null; const shade = (o: string) => `linear-gradient(to top,#fff ${(100 * (R.counts[o] || 0)) / (mx || 1)}%,transparent 0)`;
  const val = (o: string) => (enough ? num(P(o)) + '%' : R.counts[o] ? num(R.counts[o]) : '');
  if (n && enough) {
    if (x.type === 'grid') { const g = x; ui = h('div', { class: 'hm-full', 'aria-hidden': 'true' }, seats(g, { look: g.look, label: '', cell: (i, b) => { const o = 's' + i; if (o === me) b.classList.add('me'); else b.style.background = shade(o); b.append(val(o) || (g.look === 'lift' ? '' : seatLabel(g, i))); if (!enough && !R.counts[o]) b.style.opacity = '.75'; if (o === me) b.append(h('small', {}, t('you'))); } })); }
    else if (x.type === 'place') { const e = x, w = 1000 / e.cols, k = 640 / e.rows; ui = h('div', { class: 'hm-scene static', 'aria-hidden': 'true', html: sceneSvg(e.scene, rank.map(([o, c]) => { const i = +o.slice(1); return `<rect x="${(i % e.cols) * w}" y="${Math.floor(i / e.cols) * k}" width="${w}" height="${k}" fill="#191920" fill-opacity="${(0.12 + 0.68 * (c / mx)).toFixed(2)}" stroke="${o === me ? '#fff' : 'none'}" stroke-width="9"/>${c === mx ? `<text x="${((i % e.cols) + 0.5) * w}" y="${(Math.floor(i / e.cols) + 0.5) * k + 12}" text-anchor="middle" font-size="36" font-weight="700" font-family="HM Sans,sans-serif" stroke="none" fill="#fff">${val(o)}</text>` : ''}`; }).join('')) }); }
    else { const sorted = x.type === 'estimate' ? optionIds(x) : [...optionIds(x)].sort((a, b) => (R.counts[b] || 0) - (R.counts[a] || 0)); ui = h('ul', { class: 'hm-list', style: 'margin:0 auto' }, ...sorted.map((o) => h('li', { class: 'hm-bar' + (o === me ? ' me' : '') }, h('i', { style: `width:${P(o)}%` }), h('span', {}, (o === me ? '✓ ' : '') + name(o)), h('span', {}, val(o) || num(0))))); }
  }
  const c = x.type === 'estimate' && x.dots ? h('p', {}, h('strong', {}, t('answer', { n: num(x.dots) }))) : null, rest = Object.keys(R.regions || {});
  const table = h('details', {}, h('summary', {}, t('table')), h('table', {}, h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, t('opt')), h('th', { scope: 'col', class: 'n' }, t('votesC')), h('th', { scope: 'col', class: 'n' }, t('share_')))), h('tbody', {}, ...rank.map(([o, k]) => h('tr', {}, h('th', { scope: 'row' }, name(o) + (o === me ? ` (${t('you')})` : '')), h('td', { class: 'n' }, num(k)), h('td', { class: 'n' }, num(pct(k, n)) + '%'))))));
  const title = enough ? (me ? t('votedH', { n: num(P(me)), x: short(me) }) : q('q')) : me ? t('votedFirst') : q('q');
  paint([head(), h('h2', {}, title), already ? note(t('already')) : null, !enough ? h('div', { class: 'hm-stat' }, me ? h('strong', {}, t('yourVote', { x: name(me) })) : null, h('div', { class: 'hm-prog', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 20, 'aria-valuenow': n, 'aria-label': t('early20') }, h('i', { style: `width:${5 * n}%` })), t('need20', { n: num(n) })) : null, ui, enough ? h('p', {}, h('strong', {}, top.length > 1 ? t('topTie', { x: top.slice(0, 3).map(name).join(', '), n: num(P(top[0])) }) : t('top', { x: name(top[0]), n: num(P(top[0])) }))) : null, c, h('p', { style: 'max-width:52ch' }, q('n')), enough ? note(t('votes', { n: num(n), t: time(R.at) })) : null,
    me ? shareBox({ kind: x.id, text: enough ? t('expShare', { q: q('q'), x: short(me), n: num(P(me)) }) : t('expShare0', { q: q('q'), x: short(me) }), path: HOME + '?e=' + x.id, i: 2, big: enough ? num(P(me)) + '%' : short(me), line: enough ? q('q') + ' ' + t('votedH', { n: num(P(me)), x: short(me) }) : q('q') }) : cta(t('expGo'), () => ask()), enough ? table : null,
    ...rest.map((k) => { const g = R.regions[k], tot = Object.values(g as Record<string, number>).reduce((a, b) => a + b, 0), m = Object.entries(g as Record<string, number>).sort((a, b) => b[1] - a[1])[0]; return note(t('regionIn', { r: s('regions.' + k), n: num(tot), x: name(m[0]), p: num(pct(m[1], tot)) })); }), me ? region(r) : null, note(t('notRep')), me ? later() : null]);
  if (me) { if (x === experimentFor(Date.parse((today?.day || '') + 'T12:00Z') || Date.now())) { markDone('exp'); saveCard({ exp: short(me) }); } }
  if (me) say(title); nextSide('exp');
}
function later() {
  const ms = Math.max(0, (today?.resets || Math.ceil(Date.now() / 864e5) * 864e5) - Date.now()), i = EXPERIMENTS.indexOf(x), p = i > 0 ? EXPERIMENTS[i - 1] : null;
  return h('div', { class: 'hm-stat' }, h('strong', {}, t('nextIn', { h: num(Math.floor(ms / 36e5)), m: num(Math.floor((ms % 36e5) / 6e4)) })), p && p.status === 'live' ? h('a', { class: 'hm-link', style: 'display:inline-block', href: `${HOME}?e=${p.id}` }, t('prev', { q: s(`exp.${p.id}.q`) })) : null);
}
function region(r: any) {
  const box = h('details', {}, h('summary', {}, t('region'))); if (r.region) return note(t('regionSaved'));
  const sel = h('select', { 'aria-label': t('region') }, ...REGIONS.map((k) => h('option', { value: k }, s('regions.' + k)))) as HTMLSelectElement;
  box.append(h('p', { class: 'hm-note' }, t('regionP')), h('div', { class: 'hm-acts', style: 'justify-content:flex-start;margin-top:8px' }, sel, alt(t('regionGo'), async () => { try { reveal(await call('POST', `/experiments/${x.id}/region`, { region: sel.value })); } catch (e) { box.append(err(errText(e))); } }))); return box;
}
function archive() {
  const d = today?.day || new Date().toISOString().slice(0, 10), list = EXPERIMENTS.filter((e) => firstRun(e) <= d && e.status === 'live'), cur = experimentFor(Date.parse(d + 'T12:00Z')); if (!list.includes(cur)) list.push(cur);
  $('hm-more').replaceChildren(h('h2', {}, t('archive')), h('p', { style: 'margin-bottom:14px' }, t('archiveP')), h('ul', { class: 'hm-tiles' }, ...list.reverse().map((e) => h('li', {}, h('a', { class: 'hm-tile', href: `${HOME}?e=${e.id}`, 'aria-current': String(e === x) }, h('b', {}, s(`exp.${e.id}.q`)), h('span', {}, e === cur ? t('todayTag') : date(firstRun(e) + 'T12:00Z')))))));
}
const info = () => side(t('expK'), q('h'), [q('d')]);
export async function start() {
  const d = Date.parse((today?.day || '') + 'T12:00Z') || Date.now(), want = new URLSearchParams(location.search).get('e') || cfg.exp; x = (want && expById(want)) || (today && expById(today.experiment)) || experimentFor(d);
  const shut = firstRun(x) > (today?.day || new Date().toISOString().slice(0, 10)) && x !== experimentFor(d);
  info(); archive();
  if (shut) return paint([h('h2', {}, t('notYet')), h('a', { class: 'hm-cta', href: HOME }, t('expGo'))]);
  if (!hasSession()) return ask(); busy(); try { const r = await call('GET', '/experiments/' + x.id, undefined, false); r.voted && r.results ? reveal(r) : ask(); } catch { ask(); }
}
