import { $, call, cfg, date, doneToday, err, errText, h, hasSession, initLang, link, loadToday, num, root, s, say, store, t, time, today, track, alt } from './core';
import { EXPERIMENTS, experimentFor, firstRun } from '../../shared/content';
import * as same from './same'; import * as beat from './beat'; import * as exp from './exp';
function hub() {
  const fill = () => {
    const d = today?.day || new Date().toISOString().slice(0, 10), x = experimentFor(Date.parse(d + 'T12:00Z')), q = s(`exp.${x.id}.q`), st = store.get('streak', { d: '', n: 0 }), kids: Node[] = [];
    document.querySelector('[data-card=exp] p')!.textContent = t('expDToday', { q });
    const m = store.get<any>('sb:match', null), dr = store.get<any>('sb:draft', null), inv = store.get('sb:invite', '');
    if (m || inv || dr?.picks?.length) kids.push(h('div', { class: 'hm-feature' }, h('div', {}, h('h2', { style: 'font-size:22px' }, t('resume'))), h('a', { class: 'hm-cta', href: '/humanity/same-brain' }, t('resumeGo'))));
    const dn = doneToday(); dn.forEach((k) => { const e = document.querySelector(`[data-card=${k}] .hm-pill`); if (e) { e.textContent = '✓ ' + t('doneT'); e.classList.add('ok'); } });
    const line = [dn.length ? t(dn.length >= 3 ? 'progAll' : 'prog', { n: num(dn.length) }) : '', today ? t('resets', { time: time(today.resets) }) : '', today?.votesToday ? t('votesToday', { n: num(today.votesToday) }) : '', st.n > 1 && Date.parse(d) - Date.parse(st.d) <= 864e5 ? '★ ' + t('streak', { n: num(st.n) }) : ''].filter(Boolean).join(' · ');
    kids.push(h('div', { class: 'hm-feature' }, h('div', {}, h('span', { class: 'hm-lab' }, t('today', { n: num(today?.edition || 1), date: date(d + 'T12:00Z') })), h('h2', { style: 'font-size:22px;margin:6px 0' }, q), h('p', { class: 'hm-note' }, line)), h('a', { class: 'hm-alt', href: '/humanity/experiments' }, EXPERIMENTS.some((e) => firstRun(e) < d) ? t('sameExp') : t('expGo'))));
    $('hm-more').replaceChildren(...kids);
  }; fill(); return fill;
}
function privacy() {
  const b = $('hm-del'), box = $('hm-del-box'); b.addEventListener('click', () => { box.replaceChildren(h('span', {}, t('privacyAsk') + ' '), alt(t('privacyYes'), async () => { try { if (hasSession()) await call('DELETE', '/me'); store.clear(); box.textContent = t('privacyDone'); say(t('privacyDone')); } catch (e) { box.replaceChildren(err(errText(e))); } }), link(t('cancel'), () => box.replaceChildren())); });
}
async function go() {
  if (!root || root.dataset.hmReady) return; root.dataset.hmReady = '1'; await initLang(); privacy();
  root.querySelectorAll<HTMLElement>('[data-card]').forEach((c) => c.addEventListener('click', () => track('card_select', { hm_to: c.dataset.card! })));
  track('view');
  if (cfg.page === 'hub') { const f = hub(); await loadToday(); f(); return; }
  const ready = loadToday(); if (cfg.page === 'same') { await same.start(); return; }
  await ready; if (cfg.page === 'beat') beat.start(); else await exp.start();
}
go().catch((e) => { console.error('Humanity', e); $('hm-play')?.replaceChildren(h('div', {}, err(t('unavailable')), h('a', { class: 'hm-alt', href: location.pathname, style: 'margin-top:12px' }, t('retry')))); });
// Saved pages restored by Back should show current state, not a frozen run.
addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
