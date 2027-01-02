import { $, call, cfg, date, doneToday, dayCard, err, errText, h, hasSession, initLang, link, loadToday, num, root, s, say, store, t, time, today, track, alt, setView, watchInsets } from './core';
import { EXPERIMENTS, experimentFor, firstRun } from '../../shared/content';
import * as same from './same'; import * as beat from './beat'; import * as exp from './exp';
import { shareBox } from './share'; import { TEST_IDS } from '../../shared/scoring';
function dayPanel(d: string, n: number) {
  const c = dayCard(), rows: [string, string, string][] = [];
  if (c.same != null) rows.push(['🧠', t('same'), num(c.same) + '%']);
  const b = TEST_IDS.filter((i) => c.beat?.[i] != null); b.forEach((i) => rows.push(['⏱️', t('t_' + i), beat.S(i, c.beat![i]) + ' · ' + t('v' + beat.band(i, c.beat![i]))]));
  if (c.exp) rows.push(['🗳️', t('exp'), c.exp]);
  const played = store.get<string[]>('days', []), base = Date.parse(d + 'T12:00Z'), week = Array.from({ length: 7 }, (_, i) => new Date(base - (6 - i) * 864e5).toISOString().slice(0, 10));
  const dots = h('ul', { class: 'hm-week', 'aria-label': t('wk') }, ...week.map((w) => h('li', { class: played.includes(w) ? 'on' : '' }, h('span', { 'aria-hidden': 'true' }, played.includes(w) ? '✓' : ''), h('small', {}, date(w + 'T12:00Z', { weekday: 'short' })), h('span', { class: 'hm-sr' }, t(played.includes(w) ? 'played' : 'missed')))));
  const title = t('dayShare', { d: date(d + 'T12:00Z') }), grid = rows.map((r) => `${r[0]} ${r[1]}: ${r[2]}`).join('\n');
  return h('section', { class: 'hm-day', 'aria-labelledby': 'hm-day-h' }, h('div', { class: 'hm-row', style: 'flex-wrap:wrap' }, h('h2', { id: 'hm-day-h' }, t(n >= 3 ? 'dayFull' : 'dayH')), dots), h('dl', {}, ...rows.map((r) => h('div', {}, h('dt', {}, h('span', { 'aria-hidden': 'true' }, r[0] + ' '), r[1]), h('dd', {}, r[2])))),
    shareBox({ kind: 'day', text: title, grid, path: '/humanity', i: 2, title, big: `${n}/3`, line: rows.slice(0, 3).map((r) => `${r[1]}: ${r[2]}`).join(' · '), inv: t('h1') }));
}
/** Yesterday's crowd favourite. Shown only once that question has 20 or more votes. */
async function yesterday() {
  const d = today?.day; if (!d) return; const y = experimentFor(Date.parse(d + 'T12:00Z') - 864e5); if (firstRun(y) >= d) return;
  try { const r = (await call('GET', '/experiments/' + y.id, undefined, false)).results; if (!r || r.total < 20) return; const top = Object.entries(r.counts as Record<string, number>).sort((a, b) => b[1] - a[1])[0]; $('hm-more').append(h('div', { class: 'hm-feature' }, h('div', {}, h('span', { class: 'hm-lab' }, s(`exp.${y.id}.q`)), h('p', {}, h('strong', {}, t('yest', { x: exp.nameOf(y, top[0]), n: num(Math.round((100 * top[1]) / r.total)) })))), h('a', { class: 'hm-alt', href: '/humanity/experiments?e=' + y.id }, t('table')))); } catch { /* optional */ }
}
function hub() {
  const fill = () => {
    const d = today?.day || new Date().toISOString().slice(0, 10), x = experimentFor(Date.parse(d + 'T12:00Z')), q = s(`exp.${x.id}.q`), st = store.get('streak', { d: '', n: 0 }), kids: Node[] = [];
    document.querySelector('[data-card=exp] p')!.textContent = t('expDToday', { q });
    const m = store.get<any>('sb:match', null), dr = store.get<any>('sb:draft', null), inv = store.get('sb:invite', '');
    if (m || inv || dr?.picks?.length) kids.push(h('div', { class: 'hm-feature' }, h('div', {}, h('h2', { style: 'font-size:22px' }, t('resume'))), h('a', { class: 'hm-cta', href: '/humanity/same-brain' }, t('resumeGo'))));
    const dn = doneToday(); dn.forEach((k) => { const e = document.querySelector(`[data-card=${k}] .hm-pill`); if (e) { e.textContent = '✓ ' + t('doneT'); e.classList.add('ok'); } });
    const line = [dn.length ? t(dn.length >= 3 ? 'progAll' : 'prog', { n: num(dn.length) }) : '', today ? t('resets', { time: time(today.resets) }) : '', today?.votesToday ? t('votesToday', { n: num(today.votesToday) }) : '', st.n > 1 && Date.parse(d) - Date.parse(st.d) <= 864e5 ? '★ ' + t('streak', { n: num(st.n) }) : ''].filter(Boolean).join(' · ');
    kids.push(h('div', { class: 'hm-feature' }, h('div', {}, h('span', { class: 'hm-lab' }, t('today', { n: num(today?.edition || 1), date: date(d + 'T12:00Z') })), h('h2', { style: 'font-size:22px;margin:6px 0' }, q), h('p', { class: 'hm-note' }, line)), h('a', { class: 'hm-alt', href: '/humanity/experiments' }, dn.includes('exp') ? t('table') : EXPERIMENTS.some((e) => firstRun(e) < d) ? t('sameExp') : t('expGo'))));
    if (dn.length) kids.unshift(dayPanel(d, dn.length));
    $('hm-more').replaceChildren(...kids);
  }; fill(); setView(() => { fill(); yesterday(); }); return fill;
}
function privacy() {
  const b = $('hm-del'), box = $('hm-del-box'); b.addEventListener('click', () => { box.replaceChildren(h('span', {}, t('privacyAsk') + ' '), alt(t('privacyYes'), async () => { try { if (hasSession()) await call('DELETE', '/me'); store.clear(); box.textContent = t('privacyDone'); say(t('privacyDone')); } catch (e) { box.replaceChildren(err(errText(e))); } }), link(t('cancel'), () => box.replaceChildren())); });
}
async function go() {
  if (!root || root.dataset.hmReady) return; root.dataset.hmReady = '1'; await initLang(); watchInsets(); privacy();
  root.querySelectorAll<HTMLElement>('[data-card]').forEach((c) => c.addEventListener('click', () => track('card_select', { hm_to: c.dataset.card! })));
  track('view');
  if (cfg.page === 'hub') { const f = hub(); await loadToday(); f(); yesterday(); return; }
  const ready = loadToday(); if (cfg.page === 'same') { await same.start(); return; }
  await ready; if (cfg.page === 'beat') beat.start(); else await exp.start();
}
go().catch((e) => { console.error('Humanity', e); $('hm-play')?.replaceChildren(h('div', {}, err(t('unavailable')), h('a', { class: 'hm-alt', href: location.pathname, style: 'margin-top:12px' }, t('retry')))); });
// Saved pages restored by Back should show current state, not a frozen run.
addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
