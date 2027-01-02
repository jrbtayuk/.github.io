import { sceneById, SETS } from '../../shared/content';
import { Choice, matchScore } from '../../shared/scoring';
import { $, alt, ApiError, board, busy, call, cta, date, err, errText, frame, h, hasSession, lab, link, markDone, nextSide, note, num, saveCard, buzz, setView, once, paint, s, say, side, store, streak, t, track } from './core';
import { choiceName, compareScene, pickScene, sceneText } from './scene';
import { DECKS, DECK_IDS, icons } from '../../shared/decks';
import * as groups from './groups';
import { copy, shareBox } from './share';
type Draft = { set: string; mode: 'remote' | 'local' | 'guest' | 'group' | 'member'; picks: Choice[]; cid: string; id?: string; first?: Choice[]; rounds?: string[]; at: number; now?: Choice };
const HOME = '/humanity/same-brain'; let timer = 0;
const fresh = (set = 'a', mode: Draft['mode'] = 'remote'): Draft => ({ set, mode, picks: [], cid: crypto.randomUUID?.() || Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join(''), at: Date.now() });
const save = (d: Draft | null) => (d ? store.set('sb:draft', d) : store.del('sb:draft'));
const ids = (d: Draft) => d.rounds || SETS[d.set];
const stop = () => clearTimeout(timer);
/** Set names: a deck is `name`, its other five `name-b`, all ten `name-full`. The classic places are a, b and full. */
const family = (set: string) => (['a', 'b', 'full'].includes(set) ? 'a' : set.replace(/-(b|full)$/, ''));
const isFull = (set: string) => /(^|-)full$/.test(set);
const fullOf = (f: string) => (f === 'a' ? 'full' : f + '-full');
const otherOf = (set: string) => { const f = family(set); return isFull(set) ? f : f === 'a' ? (set === 'b' ? 'a' : 'b') : set === f ? f + '-b' : f; };
const setOf = (rounds: string[]) => Object.keys(SETS).find((k) => SETS[k].join() === rounds.join()) || 'a';
const fixed = (d: Draft | null) => !d || !!d.picks.length || !!d.first || d.mode === 'guest' || d.mode === 'member';
function aside(d: Draft | null) {
  const sc = d ? sceneById(ids(d)[d.picks.length]) : null;
  const extra = d && !fixed(d) ? [h('div', { class: 'hm-chips', role: 'group', 'aria-label': t('modes'), style: 'justify-content:flex-start' }, alt(t('five5'), () => swap(d, { set: family(d.set) }), { 'aria-pressed': String(!isFull(d.set)) }), alt(t('ten10'), () => swap(d, { set: fullOf(family(d.set)) }), { 'aria-pressed': String(isFull(d.set)) }))] : [];
  side(sc ? t('round', { a: d!.picks.length + 1, b: ids(d!).length }) : t('sameK'), sc ? sceneText(sc.id, 'h') : t('sameH'), [sc ? sceneText(sc.id, 'about') : t('sameP'), d?.picks.length ? t('sameNote') : t('sameP')].filter((x, i, a) => a.indexOf(x) === i), ...extra); decks(d);
}
const swap = (d: Draft, p: Partial<Draft>) => { const n = { ...d, ...p }; if (n.set !== d.set) delete n.now; play(n); };
/** How to play comes first, in the board, because it changes who can see the phone. */
const modes = (d: Draft) => h('div', { class: 'hm-seg', role: 'group', 'aria-label': t('howPlay') }, ...([['remote', 'mFriend'], ['local', 'mPhone'], ['group', 'mGroup']] as const).map(([m, k]) => h('button', { type: 'button', 'aria-pressed': String(d.mode === m), onclick: () => { track('mode_select', { hm_mode: m }); swap(d, { mode: m }); } }, t(k))));
function decks(d: Draft | null) {
  const box = $('hm-more'); if (fixed(d)) return box.replaceChildren(); const cur = family(d!.set);
  const tile = (f: string, e: string, n: string, x: string) => h('li', {}, h('button', { type: 'button', class: 'hm-tile', 'aria-current': String(f === cur), onclick: () => { track('deck_select', { hm_deck: f }); play({ ...fresh(isFull(d!.set) ? fullOf(f) : f, d!.mode), cid: d!.cid }); frame(); } }, h('span', { class: 'hm-em', 'aria-hidden': 'true' }, e), h('b', {}, n), h('span', {}, x)));
  box.replaceChildren(h('h2', {}, t('decks')), h('p', { class: 'hm-note', style: 'margin:-6px 0 12px' }, t('decksP')), h('ul', { class: 'hm-tiles' }, tile('a', '🎬🏖️', t('classic'), t('classicD')), ...DECK_IDS.map((k) => tile(k, icons(DECKS[k][0]).slice(0, 2).join(''), s(`deck.${k}.n`), s(`deck.${k}.d`)))));
}
function play(d: Draft) {
  stop(); const list = ids(d), n = d.picks.length, c = sceneById(list[n])!; let v: Choice | null = d.now || null; aside(d); save(d); setView(() => play(d));
  const go = cta(t(c.kind === 'grid' ? 'lockSeat' : 'lock'), () => {
    if (!v) { say(t(c.kind === 'point' ? 'pickSpot' : 'pickOne')); return; } if (!n) track('start', { hm_mode: d.mode, hm_rounds: list.length });
    buzz(); d.picks.push(v); delete d.now; save(d); track('round_complete', { hm_round: n + 1 }); d.picks.length < list.length ? play(d) : finish(d);
  }, { 'aria-disabled': v ? null : 'true', 'data-go': '' });
  const who = d.mode === 'local' ? ' · ' + t(d.first ? 'p2' : 'p1') : '';
  paint([!fixed(d) ? modes(d) : null, lab(`${sceneText(c.id, 'k')} / ${t('round', { a: n + 1, b: list.length })}${who}`), h('h2', {}, sceneText(c.id, 'q')), pickScene(c, (x) => { v = d.now = x; save(d); go.removeAttribute('aria-disabled'); }, v || undefined), go], fixed(d));
}
async function finish(d: Draft) {
  if (d.mode === 'local') {
    if (!d.first) { const next: Draft = { ...d, first: d.picks, picks: [] }; save(next); return paint([lab(t('curtainK')), h('h2', {}, t('curtainH')), h('p', {}, t('curtainP')), cta(t('curtainGo'), () => play(next))]); }
    save(null); track('pair_complete', { hm_mode: 'local' }); return result({ rounds: ids(d), mine: d.first, theirs: d.picks, result: matchScore(ids(d), d.first, d.picks) }, d.set);
  }
  if (d.mode === 'group') return groups.create('brain', { set: d.set, choices: d.picks, cid: d.cid, done: () => save(null) });
  busy(t('saving'));
  try {
    if (d.mode === 'member') { const g = await call('POST', `/groups/${d.id}/picks`, { choices: d.picks }); save(null); return groups.show(g); }
    const m = d.mode === 'guest' ? await call('POST', `/matches/${d.id}/picks`, { choices: d.picks }) : await call('POST', '/matches', { set: d.set, cid: d.cid, choices: d.picks });
    save(null); store.set('sb:match', { id: m.id, at: Date.now() }); if (d.mode === 'remote') track('invite_created', { hm_rounds: d.picks.length }); show(m);
  } catch (e) {
    const code = e instanceof ApiError ? e.code : ''; if (d.mode === 'member' && ['not_found', 'expired', 'locked'].includes(code)) { save(null); if (code === 'locked') return void groups.open('brain', member); store.del('sb:group'); return dead(code === 'expired' ? code : 'gone'); } if (['not_found', 'expired', 'revoked'].includes(code)) { save(null); return dead(code === 'not_found' ? 'gone' : code); }
    paint([h('h2', {}, t('inviteK')), err(errText(e)), cta(t('retry'), () => finish(d))]);
  }
}
/** A guest in a group plays the host's rounds, picking up a half-finished go. */
const member = (g: any) => { const d = store.get<Draft | null>('sb:draft', null); play(d && d.mode === 'member' && d.id === g.id ? d : { ...fresh('a', 'member'), id: g.id, rounds: g.rounds }); };
const own = () => cta(t('startOwn'), () => play(fresh()));
function dead(code: string) { stop(); store.del('sb:match'); aside(null); track('error', { hm_code: code }); paint([h('h2', {}, t('joinK')), err(t('e_' + code)), own()]); }
function show(m: any) {
  setView(() => show(m)); stop(); aside(null); if (m.state === 'done') { once('pair' + m.id, 'pair_complete', { hm_mode: 'remote' }); return result(m, setOf(m.rounds), m.id); }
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
  const rows = m.rounds.map((x: string, i: number) => { const c = sceneById(x)!; return h('li', { style: 'display:grid;gap:10px;justify-items:center;width:100%' }, h('h3', {}, sceneText(x, sceneById(x)!.kind === 'choice' && /\d$/.test(x) ? 'q' : 'k')), compareScene(c, m.mine[i], m.theirs[i]), note(t('roundRes', { s: num(r.rounds[i].score), a: choiceName(c, m.mine[i]), b: choiceName(c, m.theirs[i]) }))); });
  const full = isFull(set), lbl = (i: number) => sceneText(m.rounds[i], /\d$/.test(m.rounds[i]) ? 'q' : 'k'), by = r.rounds.map((q: any, i: number) => [q.score, i]).sort((p: number[], q: number[]) => q[0] - p[0]), hi = by[0], lo = by[by.length - 1], out = h('div', { class: 'hm-full' });
  paint([lab(t('resK')), h('h2', { class: 'hm-big' }, t('resH', { n: num(k) })), h('p', {}, h('strong', {}, t(k === 100 ? 'resAll' : k >= 70 ? 'resHigh' : k >= 40 ? 'resMid' : 'resLow')), ' ' + t('exact', { n: num(r.exact), m: num(L) })), hi[0] > lo[0] ? h('p', {}, t('closest', { a: lbl(hi[1]) }), h('br'), t('furthest', { b: lbl(lo[1]) })) : null,
    shareBox({ kind: 'same-brain', text: t('sameShare', { n: num(k), m: num(r.exact) }), path: HOME, i: 0, grid: r.rounds.map((q: any) => (q.exact ? '🟪' : q.score >= 70 ? '🟦' : q.score >= 40 ? '🟨' : '⬜')).join(''), big: num(k) + '%', line: t('exact', { n: num(r.exact), m: num(L) }) }),
    h('div', { class: 'hm-acts' }, cta(full ? t('newFriend') : t('rematch'), () => { store.del('sb:match'); track('replay'); play(fresh(otherOf(set), id ? 'remote' : 'local')); }), full ? null : alt(t('newFriend'), () => { store.del('sb:match'); play(fresh()); })),
    h('details', { open: true }, h('summary', {}, t('breakdown')), h('ul', { style: 'list-style:none;display:grid;gap:26px;padding-top:8px' }, ...rows)), note(t('sameDisc')), id ? link(t('del'), () => remove(id, out)) : null, out]);
  nextSide('same');
}
function invited(token: string) {
  const join = async (accept: boolean) => {
    busy(); try {
      const m = await call('POST', '/invites/' + (accept ? 'join' : 'check'), { token });
      if (m.kind === 'league') return location.replace('/humanity/beat-humanity'); if (m.kind) return void groups.invited(token, m, member);
      if (m.state === 'mine') { store.del('sb:invite'); store.set('sb:match', { id: m.id, at: Date.now() }); return show(await call('GET', '/matches/' + m.id)); }
      if (accept) { store.del('sb:invite'); store.set('sb:match', { id: m.id, at: Date.now() }); save(null); track('invite_joined', { hm_rounds: m.rounds.length }); return show(m); }
      aside(null); paint([lab(t('joinK')), h('h2', {}, t('joinH')), h('p', {}, t('joinP', { n: num(m.rounds) })), cta(t('joinGo'), () => join(true))]);
    } catch (e) { const c = e instanceof ApiError ? e.code : ''; if (['expired', 'revoked', 'taken', 'self', 'invalid', 'closed', 'full'].includes(c)) { store.del('sb:invite'); return dead(c); } paint([h('h2', {}, t('joinH')), err(errText(e)), cta(t('retry'), () => join(accept))]); }
  }; join(false);
}
export async function start() {
  // The head snippet has usually moved the token out of the address already; this covers pages without it.
  const m = /[#&]i=([\w-]{43})/.exec(location.hash); if (m) { store.set('sb:invite', m[1]); history.replaceState(null, '', location.pathname + location.search); }
  const inv = store.get('sb:invite', ''); if (inv) return invited(inv);
  addEventListener('hashchange', () => location.reload());
  const d = store.get<Draft | null>('sb:draft', null); if (d && Date.now() - d.at < 7 * 864e5 && (d.picks.length || d.first)) return d.picks.length >= ids(d).length ? finish(d) : d.first && !d.picks.length ? finish({ ...d, picks: d.first, first: undefined }) : play(d);
  const nx = store.get<{ set: string; mode: Draft['mode'] } | null>('sb:next', null); if (nx) { store.del('sb:next'); return play(fresh(SETS[nx.set] ? nx.set : 'a', nx.mode)); }
  if (hasSession() && await groups.open('brain', member)) return;
  const last = store.get<{ id: string } | null>('sb:match', null);
  if (last && hasSession()) { busy(); try { return show(await call('GET', '/matches/' + last.id)); } catch (e) { if (e instanceof ApiError && e.status === 404) return dead('gone'); return paint([h('h2', {}, t('resume')), err(errText(e)), cta(t('retry'), () => start()), alt(t('startOwn'), () => play(fresh()))]); } }
  play(fresh());
}
