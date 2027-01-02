import { sceneById, SETS } from '../../shared/content';
import { Choice, matchScore } from '../../shared/scoring';
import { alt, ApiError, board, busy, call, cta, date, err, errText, h, hasSession, lab, link, markDone, nextSide, note, num, saveCard, buzz, setView, once, paint, s, say, side, store, streak, t, track } from './core';
import { choiceName, compareScene, pickScene } from './scene';
import { copy, shareBox } from './share';
type Draft = { set: string; mode: 'remote' | 'local' | 'guest'; picks: Choice[]; cid: string; id?: string; first?: Choice[]; rounds?: string[]; at: number; now?: Choice };
const HOME = '/humanity/same-brain'; let timer = 0;
const fresh = (set = 'a', mode: Draft['mode'] = 'remote'): Draft => ({ set, mode, picks: [], cid: crypto.randomUUID?.() || Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join(''), at: Date.now() });
const save = (d: Draft | null) => (d ? store.set('sb:draft', d) : store.del('sb:draft'));
const ids = (d: Draft) => d.rounds || SETS[d.set];
const stop = () => clearTimeout(timer);
function aside(d: Draft | null) {
  const sc = d ? sceneById(ids(d)[d.picks.length]) : null;
  const extra = d && !d.picks.length && d.mode !== 'guest' ? [h('div', {}, lab(t('modes')), h('div', { class: 'hm-chips', style: 'justify-content:flex-start;margin-top:10px' }, ...([['a', 'remote', 'quick'], ['full', 'remote', 'full'], ['a', 'local', 'pass']] as const).map(([x, m, k]) => alt(t(k), () => { if (!d.first) play(fresh(x, m)); }, { 'aria-pressed': String((d.set === 'b' ? 'a' : d.set) === x && d.mode === m) }))))] : [];
  side(sc ? t('round', { a: d!.picks.length + 1, b: ids(d!).length }) : t('sameK'), sc ? s(`scene.${sc.id}.h`) : t('sameH'), [sc ? s(`scene.${sc.id}.d`) : t('sameP'), d?.picks.length ? t('sameNote') : t('sameP')].filter((x, i, a) => a.indexOf(x) === i), ...extra);
}
function play(d: Draft) {
  stop(); const list = ids(d), n = d.picks.length, c = sceneById(list[n])!; let v: Choice | null = d.now || null; aside(d); save(d); setView(() => play(d));
  const go = cta(t(c.kind === 'grid' ? 'lockSeat' : 'lock'), () => {
    if (!v) { say(t(c.kind === 'point' ? 'pickSpot' : 'pickOne')); return; } if (!n) track('start', { hm_mode: d.mode, hm_rounds: list.length });
    buzz(); d.picks.push(v); delete d.now; save(d); track('round_complete', { hm_round: n + 1 }); d.picks.length < list.length ? play(d) : finish(d);
  }, { 'aria-disabled': v ? null : 'true', 'data-go': '' });
  const who = d.mode === 'local' ? ' · ' + t(d.first ? 'p2' : 'p1') : '';
  paint([lab(`${s(`scene.${c.id}.k`)} / ${t('round', { a: n + 1, b: list.length })}${who}`), h('h2', {}, s(`scene.${c.id}.q`)), pickScene(c, (x) => { v = d.now = x; save(d); go.removeAttribute('aria-disabled'); }, v || undefined), go], n > 0 || !!d.first || d.mode === 'guest');
}
async function finish(d: Draft) {
  if (d.mode === 'local') {
    if (!d.first) { const next: Draft = { ...d, first: d.picks, picks: [] }; save(next); return paint([lab(t('curtainK')), h('h2', {}, t('curtainH')), h('p', {}, t('curtainP')), cta(t('curtainGo'), () => play(next))]); }
    save(null); track('pair_complete', { hm_mode: 'local' }); return result({ rounds: ids(d), mine: d.first, theirs: d.picks, result: matchScore(ids(d), d.first, d.picks) }, d.set);
  }
  busy(t('saving'));
  try {
    const m = d.mode === 'guest' ? await call('POST', `/matches/${d.id}/picks`, { choices: d.picks }) : await call('POST', '/matches', { set: d.set, cid: d.cid, choices: d.picks });
    save(null); store.set('sb:match', { id: m.id, at: Date.now() }); if (d.mode === 'remote') track('invite_created', { hm_rounds: d.picks.length }); show(m);
  } catch (e) {
    const code = e instanceof ApiError ? e.code : ''; if (['not_found', 'expired', 'revoked'].includes(code)) { save(null); return dead(code === 'not_found' ? 'gone' : code); }
    paint([h('h2', {}, t('inviteK')), err(errText(e)), cta(t('retry'), () => finish(d))]);
  }
}
const own = () => cta(t('startOwn'), () => play(fresh()));
function dead(code: string) { stop(); store.del('sb:match'); aside(null); track('error', { hm_code: code }); paint([h('h2', {}, t('joinK')), err(t('e_' + code)), own()]); }
function show(m: any) {
  setView(() => show(m)); stop(); aside(null); if (m.state === 'done') { once('pair' + m.id, 'pair_complete', { hm_mode: 'remote' }); return result(m, m.rounds.join() === SETS.b.join() ? 'b' : m.rounds.length > 5 ? 'full' : 'a', m.id); }
  if (m.state === 'expired') return dead('expired');
  if (m.role === 'b') { const d = store.get<Draft | null>('sb:draft', null); return play(d && d.id === m.id ? d : { ...fresh('a', 'guest'), id: m.id, rounds: m.rounds }); }
  const out = h('div', { class: 'hm-full', 'aria-live': 'polite' }), url = m.invite ? `${location.origin}${location.pathname}#i=${m.invite}` : '', msg = t('inviteMsg');
  const acts = url ? h('div', { class: 'hm-acts' }, typeof navigator.share === 'function' ? alt(t('shareInvite'), async () => { track('share_intent', { hm_method: 'native_invite' }); try { await navigator.share({ text: msg, url }); } catch (e) { if ((e as Error).name !== 'AbortError') copy(url, out); } }) : null, h('a', { class: 'hm-alt', target: '_blank', rel: 'noopener noreferrer', href: 'https://wa.me/?text=' + encodeURIComponent(msg + ' ' + url), onclick: () => track('share_intent', { hm_method: 'whatsapp_invite' }) }, t('whatsapp'))) : null;
  const status = h('p', { class: 'hm-stat', role: 'status' }, m.state === 'revoked' ? t('revoked') : t(m.joined ? 'waitJoined' : 'waitOpen'));
  const chk = link(t('check'), () => poll(m, status, 0, true));
  paint([lab(t('inviteK')), h('h2', {}, m.joined ? t('waitJoined') : m.state === 'revoked' ? t('revoked') : t('inviteH')), !!url && h('p', {}, t('inviteP', { date: date(m.expires) })), !!url && cta(t('copyInvite'), async () => { if (await copy(url, out)) track('copy_confirmed', { hm_kind: 'invite' }); }), acts, out, m.state !== 'revoked' && !m.joined && status, m.state !== 'revoked' && note(t('waitNote')),
    h('div', { class: 'hm-acts' }, m.state !== 'revoked' ? chk : null, link(t('newFriend'), () => { store.del('sb:match'); play(fresh()); }), m.state === 'open' ? link(t('revoke'), async () => { try { show(await call('POST', `/matches/${m.id}/revoke`, {})); } catch (e) { out.replaceChildren(err(errText(e))); } }) : null, link(t('del'), () => remove(m.id, out)))]);
  if (m.state !== 'revoked') poll(m, status, 0);
}
async function remove(id: string, out: HTMLElement) { try { await call('DELETE', '/matches/' + id); } catch (e) { if (!(e instanceof ApiError && e.status === 404)) { out.replaceChildren(err(errText(e))); return; } } stop(); store.del('sb:match'); say(t('deleted')); play(fresh()); }
/** Checks every 12s, slowing to 60s, and only while the page is visible. */
function poll(m: any, status: HTMLElement, n: number, now = false) {
  stop(); const run = async () => {
    if (!status.isConnected && !board().contains(status) && !now) return; if (document.hidden) { document.addEventListener('visibilitychange', () => { if (!document.hidden) run(); }, { once: true }); return; }
    try { const x = await call('GET', '/matches/' + m.id); if (x.state !== m.state || x.joined !== m.joined) return show(x); if (now) say(t(x.joined ? 'waitJoined' : 'waitOpen')); }
    catch (e) { if (e instanceof ApiError && e.status === 404) return dead('gone'); if (now) status.textContent = errText(e); }
    poll(m, status, n + 1);
  }; if (now) run(); else timer = window.setTimeout(run, Math.min(60000, 12000 * 1.25 ** n));
}
function result(m: any, set: string, id?: string) {
  setView(() => result(m, set, id)); const r = m.result, k = r.total, L = m.rounds.length; streak(); markDone('same'); saveCard({ same: k }); once('reveal' + (id || ''), 'reveal', { hm_score_band: Math.floor(k / 10) * 10 });
  const rows = m.rounds.map((x: string, i: number) => { const c = sceneById(x)!; return h('li', { style: 'display:grid;gap:10px;justify-items:center;width:100%' }, h('h3', {}, s(`scene.${x}.k`)), compareScene(c, m.mine[i], m.theirs[i]), note(t('roundRes', { s: num(r.rounds[i].score), a: choiceName(c, m.mine[i]), b: choiceName(c, m.theirs[i]) }))); });
  const other = set === 'b' ? 'a' : 'b', out = h('div', { class: 'hm-full' });
  paint([lab(t('resK')), h('h2', { class: 'hm-big' }, t('resH', { n: num(k) })), h('p', {}, h('strong', {}, t(k === 100 ? 'resAll' : k >= 70 ? 'resHigh' : k >= 40 ? 'resMid' : 'resLow')), ' ' + t('exact', { n: num(r.exact), m: num(L) })),
    shareBox({ kind: 'same-brain', text: t('sameShare', { n: num(k), m: num(r.exact) }), path: HOME, i: 0, grid: r.rounds.map((q: any) => (q.exact ? '🟪' : q.score >= 70 ? '🟦' : q.score >= 40 ? '🟨' : '⬜')).join(''), big: num(k) + '%', line: t('exact', { n: num(r.exact), m: num(L) }) }),
    h('div', { class: 'hm-acts' }, cta(set === 'full' ? t('newFriend') : t('rematch'), () => { store.del('sb:match'); track('replay'); play(fresh(set === 'full' ? 'a' : other, id ? 'remote' : 'local')); }), set === 'full' ? null : alt(t('newFriend'), () => { store.del('sb:match'); play(fresh()); })),
    h('details', { open: true }, h('summary', {}, t('breakdown')), h('ul', { style: 'list-style:none;display:grid;gap:26px;padding-top:8px' }, ...rows)), note(t('sameDisc')), id ? link(t('del'), () => remove(id, out)) : null, out]);
  nextSide('same');
}
function invited(token: string) {
  const join = async (accept: boolean) => {
    busy(); try {
      const m = await call('POST', '/invites/' + (accept ? 'join' : 'check'), { token });
      if (m.state === 'mine') { store.del('sb:invite'); store.set('sb:match', { id: m.id, at: Date.now() }); return show(await call('GET', '/matches/' + m.id)); }
      if (accept) { store.del('sb:invite'); store.set('sb:match', { id: m.id, at: Date.now() }); save(null); track('invite_joined', { hm_rounds: m.rounds.length }); return show(m); }
      aside(null); paint([lab(t('joinK')), h('h2', {}, t('joinH')), h('p', {}, t('joinP', { n: num(m.rounds) })), cta(t('joinGo'), () => join(true))]);
    } catch (e) { const c = e instanceof ApiError ? e.code : ''; if (['expired', 'revoked', 'taken', 'self', 'invalid'].includes(c)) { store.del('sb:invite'); return dead(c); } paint([h('h2', {}, t('joinH')), err(errText(e)), cta(t('retry'), () => join(accept))]); }
  }; join(false);
}
export async function start() {
  // The head snippet has usually moved the token out of the address already; this covers pages without it.
  const m = /[#&]i=([\w-]{43})/.exec(location.hash); if (m) { store.set('sb:invite', m[1]); history.replaceState(null, '', location.pathname + location.search); }
  const inv = store.get('sb:invite', ''); if (inv) return invited(inv);
  addEventListener('hashchange', () => location.reload());
  const d = store.get<Draft | null>('sb:draft', null); if (d && Date.now() - d.at < 7 * 864e5 && (d.picks.length || d.first)) return d.picks.length >= ids(d).length ? finish(d) : d.first && !d.picks.length ? finish({ ...d, picks: d.first, first: undefined }) : play(d);
  const last = store.get<{ id: string } | null>('sb:match', null);
  if (last && hasSession()) { busy(); try { return show(await call('GET', '/matches/' + last.id)); } catch (e) { if (e instanceof ApiError && e.status === 404) return dead('gone'); return paint([h('h2', {}, t('resume')), err(errText(e)), cta(t('retry'), () => start()), alt(t('startOwn'), () => play(fresh()))]); } }
  play(fresh());
}
