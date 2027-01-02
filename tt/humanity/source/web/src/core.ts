import en from '../i18n/en.json';
import { experimentFor } from '../../shared/content';
export type Attrs = Record<string, any>;
/** Text children always go in as text nodes. Raw markup is only ever our own constants, through `html`. */
export function h(tag: string, a: Attrs = {}, ...kids: (Node | string | null | undefined | false)[]): HTMLElement {
  const e = document.createElement(tag);
  for (const k in a) { const v = a[k]; if (v == null || v === false) continue; if (k === 'html') e.innerHTML = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else e.setAttribute(k, v === true ? '' : String(v)); }
  for (const c of kids) if (c) e.append(c); return e;
}
export const root = document.getElementById('hm') as HTMLElement;
export const cfg = { page: root?.dataset.hmPage as 'hub' | 'same' | 'beat' | 'exp', api: root?.dataset.hmApi || '', base: root?.dataset.hmBase || location.origin, assets: root?.dataset.hmAssets || '', exp: root?.dataset.hmExp || '' };
export const $ = (id: string) => document.getElementById(id)!;
let memory: Record<string, string> = {};
export const store = {
  get<T>(k: string, d: T): T { try { const v = localStorage.getItem('hm:' + k) ?? memory[k]; return v == null ? d : JSON.parse(v); } catch { return memory[k] ? JSON.parse(memory[k]) : d; } },
  set(k: string, v: unknown) { const s = JSON.stringify(v); memory[k] = s; try { localStorage.setItem('hm:' + k, s); } catch { /* private mode: memory only */ } },
  del(k: string) { delete memory[k]; try { localStorage.removeItem('hm:' + k); } catch { /* ignore */ } },
  clear() { memory = {}; try { Object.keys(localStorage).filter((k) => k.startsWith('hm:')).forEach((k) => localStorage.removeItem(k)); } catch { /* ignore */ } },
};

/* ---- language ---- */
export const LAUNCH: Record<string, string> = { en: 'English', es: 'Español', 'pt-BR': 'Português (Brasil)' };
export const PREPARED: Record<string, string> = { hi: 'हिन्दी', id: 'Bahasa Indonesia', fr: 'Français', de: 'Deutsch', ar: 'العربية', ja: '日本語', tr: 'Türkçe' };
let dict: any = en; export let lang = 'en';
const look = (d: any, p: string) => p.split('.').reduce((o, k) => (o == null ? o : o[k]), d);
export const s = (path: string, v: Record<string, unknown> = {}): string => String(look(dict, path) ?? look(en, path) ?? path).replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ''));
export const t = (k: string, v?: Record<string, unknown>) => s('ui.' + k, v);
export const loc = () => (lang === 'en' ? 'en-GB' : lang);
export const num = (n: number, d = 0) => new Intl.NumberFormat(loc(), { maximumFractionDigits: d }).format(n);
export const date = (x: number | string, o: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }) => new Intl.DateTimeFormat(loc(), o).format(new Date(x));
export const time = (x: number) => date(x, { hour: '2-digit', minute: '2-digit' });
/** The screen being shown, as something that can be drawn again. Used when the language changes, so nothing is lost. */
let view: (() => void) | null = null, redrawing = false;
export const setView = (f: () => void) => { if (!redrawing) view = f; };
const ALL: Record<string, string> = { ...LAUNCH, ...PREPARED };
const find = (x: string | null | undefined, m: Record<string, string>) => x ? Object.keys(m).find((k) => k.toLowerCase() === x.toLowerCase()) || Object.keys(m).find((k) => k.split('-')[0] === x.split('-')[0].toLowerCase()) : undefined;
/** Three tries with a short wait, because one dropped connection shouldn't cost anyone their language. */
async function loadDict(l: string): Promise<any> {
  if (l === 'en') return en;
  for (let i = 0; ; i++) { try { const r = await fetch(`${cfg.assets}i18n/${l}.json`, i ? { cache: 'reload' } : {}); if (!r.ok) throw 0; return await r.json(); } catch (e) { if (i >= 2) throw e; await new Promise((z) => setTimeout(z, 400 * 3 ** i)); } }
}
/** Editorial paragraphs are swapped one by one, in place, so anything the ad wrapper has added between them stays put. */
let readEn: string[] | null = null;
function editorial() {
  const box = root.querySelector<HTMLElement>('.hm-read'); if (!box || cfg.exp) return; const own = [...box.querySelectorAll<HTMLElement>('.sqs-html-content>h2:not([class]),.sqs-html-content>p:not([class])')].filter((e) => e.dataset.r != null || !readEn);
  if (!readEn) { readEn = own.map((e) => e.innerHTML); own.forEach((e, i) => { e.dataset.r = String(i); }); }
  const tr: string[] | undefined = lang === 'en' ? readEn : dict.read?.[cfg.page], use = tr && tr.length === readEn.length ? tr : readEn; own.forEach((e) => { e.innerHTML = use[+e.dataset.r!]; });
  box.lang = use === readEn ? 'en-GB' : loc(); box.dir = use === readEn ? 'ltr' : root.dir || 'ltr';
}
function applyLang() {
  root.dir = lang === 'ar' ? 'rtl' : 'ltr'; root.lang = loc(); editorial();
  root.querySelectorAll<HTMLElement>('.hm-ui [data-t]').forEach((e) => { e.textContent = t(e.dataset.t!); });
  const put = (q: string, k: string) => { const e = root.querySelector(q); if (e) e.textContent = t(k); }; put('.hm-skip', 'skip'); put('.hm-foot a[href="/games"]', 'fGames'); put('.hm-foot a[href="/privacy-policy"]', 'fPrivacy');
  if (!cfg.exp) document.title = t('m_' + cfg.page); if (cfg.page !== 'hub') board().setAttribute('aria-label', t(cfg.page));
  const st = document.querySelector('#hm-stamp'); if (st) t('free').split('|').forEach((x, i) => { const e = st.children[i]; if (e) { e.textContent = x.toUpperCase(); x.length > 9 ? e.setAttribute('font-size', '12') : e.removeAttribute('font-size'); } });
}
export async function initLang() {
  const q = new URLSearchParams(location.search).get('lang');
  let want = find(q, ALL) || find(store.get('lang', ''), ALL) || (navigator.languages || []).map((l) => find(l, LAUNCH)).find(Boolean) || 'en';
  if (q) store.set('lang', want);
  try { dict = await loadDict(want); lang = want; } catch { lang = 'en'; } applyLang();
  const sel = $('hm-lang') as HTMLSelectElement; const opts = PREPARED[lang] ? { ...LAUNCH, [lang]: PREPARED[lang] } : LAUNCH;
  sel.replaceChildren(...Object.entries(opts).map(([k, v]) => h('option', { value: k, lang: k }, v))); sel.value = lang;
  const warn = (x: string) => { root.querySelector('.hm-langerr')?.remove(); if (x) root.querySelector('.hm-top')!.after(h('p', { class: 'hm-err hm-langerr', role: 'alert' }, x)); };
  sel.addEventListener('change', async () => {
    want = sel.value; const was = want; sel.setAttribute('aria-busy', 'true');
    try { const d = await loadDict(want); if (want !== was) return; dict = d; lang = was; store.set('lang', lang); warn(''); const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); history.replaceState(null, '', u); } applyLang(); redrawing = true; try { view?.(); } finally { redrawing = false; } say(t('lang') + ': ' + ALL[lang]); }
    catch { if (want === was) { sel.value = lang; warn(t('langFail')); } } finally { sel.removeAttribute('aria-busy'); }
  });
}

/* ---- what the screen really has free ---- */
/** Height covered at the top and bottom by things we don't control: the site header, the ad bar, a consent banner. We measure them and never touch them. */
export const inset = { top: 0, bottom: 0 };
/** True when the thing you'd hit at this point is pinned to the screen and isn't ours. Ad containers can be far taller than the ad, so size alone proves nothing. */
const pinned = (x: number, y: number) => { let e = document.elementFromPoint(x, y); if (!e || root.contains(e)) return false; for (; e && e !== document.body; e = e.parentElement) { const c = getComputedStyle(e).position; if (c === 'fixed' || c === 'sticky') return true; } return false; };
const cover = (side: 'top' | 'bottom') => { let m = 0; for (const fx of [0.5, 0.12, 0.88]) { const x = innerWidth * fx, at = (d: number) => (side === 'top' ? d : innerHeight - 1 - d); let d = 2; if (!pinned(x, at(d))) continue; while (d < innerHeight * 0.5 && pinned(x, at(d + 12))) d += 12; while (pinned(x, at(d + 2)) && d < innerHeight * 0.5) d += 2; m = Math.max(m, d + 2); } return m; };
let lastScroll = 0, ours = 0;
export function measure() {
  const a = cover('top'), b = cover('bottom'); if (Math.abs(a - inset.top) < 3 && Math.abs(b - inset.bottom) < 3) return false; const grew = b > inset.bottom + 2; inset.top = a; inset.bottom = b;
  root.style.setProperty('--ht', a + 'px'); root.style.setProperty('--hb', b + 'px'); const d = document.documentElement.style; d.scrollPaddingTop = a + 12 + 'px'; d.scrollPaddingBottom = b + 12 + 'px'; return grew;
}
/** Brings the question and its button into the free part of the screen, moving as little as possible. */
export function frame(smooth = true) {
  const b = board(), go = b.querySelector<HTMLElement>('[data-go]') || b, hd = b.querySelector<HTMLElement>('.hm-lab,h2') || b; const lo = inset.top + 10, hi = innerHeight - inset.bottom - 14, r0 = hd.getBoundingClientRect().top, r1 = (go === b ? b.querySelector<HTMLElement>('.hm-cta') || b : go).getBoundingClientRect().bottom;
  let by = 0; if (r1 - r0 > hi - lo || r0 < lo) by = r0 - lo; else if (r1 > hi) by = Math.min(r1 - hi, r0 - lo); if (Math.abs(by) < 4) return;
  ours = Date.now(); scrollBy({ top: by, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto' });
}
export function watchInsets() {
  addEventListener('scroll', () => { if (Date.now() - ours > 900) lastScroll = Date.now(); }, { passive: true });
  // A bar that grows over the button gets one correction, once the player has stopped scrolling. If they scroll after it grows, we leave them to it.
  let q = 0, due = 0; const tick = () => { cancelAnimationFrame(q); q = requestAnimationFrame(() => {
    if (measure()) due = Date.now(); if (!due || cfg.page === 'hub') return; if (lastScroll > due + 300) { due = 0; return; } if (document.body.classList.contains('hm-playing') || Date.now() - lastScroll < 1200) return;
    due = 0; const r = board().getBoundingClientRect(); if (painted && r.top < innerHeight * 0.7 && r.bottom > 0) frame();
  }); };
  let gate = 0; tick(); addEventListener('resize', tick); addEventListener('orientationchange', tick); addEventListener('scroll', () => { if (Date.now() - gate > 250) { gate = Date.now(); tick(); } }, { passive: true }); new MutationObserver(tick).observe(document.body, { childList: true }); setInterval(() => { if (!document.hidden) tick(); }, 1500);
}

/* ---- api ---- */
export class ApiError extends Error { constructor(public code: string, public status = 0) { super(code); } }
let tok: string = '', pending: Promise<string> | null = null;
export const hasSession = () => !!(tok || store.get('tok', ''));
async function raw(m: string, path: string, body?: unknown, auth?: string, ms = 12000): Promise<any> {
  const c = new AbortController(), to = setTimeout(() => c.abort(), ms); let r: Response;
  try { r = await fetch(cfg.api + '/v1' + path, { method: m, signal: c.signal, cache: 'no-store', credentials: 'omit', referrerPolicy: 'origin', headers: { ...(body !== undefined ? { 'content-type': 'application/json' } : {}), ...(auth ? { authorization: 'Bearer ' + auth } : {}) }, body: body !== undefined ? JSON.stringify(body) : undefined }); }
  catch { throw new ApiError(navigator.onLine === false ? 'offline' : 'unavailable'); } finally { clearTimeout(to); }
  const j = await r.json().catch(() => null); if (!r.ok || !j) throw new ApiError(j?.error || 'unavailable', r.status); return j;
}
async function token() {
  tok ||= store.get('tok', ''); if (tok) return tok;
  pending ||= raw('POST', '/session', {}).then((j) => { tok = j.token; store.set('tok', tok); return tok; }).finally(() => { pending = null; }); return pending;
}
/** need: create an anonymous session if there isn't one. Reads that don't need one stay anonymous. */
export async function call(m: string, path: string, body?: unknown, need = true): Promise<any> {
  const a = need ? await token() : store.get('tok', ''); return raw(m, path, body, a || undefined);
}
export const errText = (e: unknown) => { const c = e instanceof ApiError ? e.code : 'unavailable'; return ['offline', 'slow_down'].includes(c) ? t(c) : t('unavailable'); };
export const day = () => today?.day || new Date().toISOString().slice(0, 10);
export let today: any = null;
export async function loadToday() { try { today = await raw('GET', '/today', undefined, undefined, 8000); } catch { today = null; } return today; }

/* ---- ui helpers ---- */
export function say(x: string) { const n = $('hm-say'); n.textContent = ''; setTimeout(() => { n.textContent = x; }, 60); }
export const board = () => $('hm-play');
let painted = false;
export function paint(kids: (Node | null | false)[], focus = true) {
  const b = board(); b.replaceChildren(...(kids.filter(Boolean) as Node[])); b.removeAttribute('aria-busy');
  const f = b.querySelector<HTMLElement>('h2,[data-focus]');
  if (painted && focus && f) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); measure(); requestAnimationFrame(() => frame()); }
  painted = true;
}
import { arrow } from './art';
export const cta = (label: string, on: (e: Event) => void, a: Attrs = {}) => h('button', { type: 'button', class: 'hm-cta', onclick: on, ...a }, h('span', {}, label), h('span', { html: arrow, style: 'display:contents' }));
export const alt = (label: string, on: (e: Event) => void, a: Attrs = {}) => h('button', { type: 'button', class: 'hm-alt', onclick: on, ...a }, label);
export const link = (label: string, on: (e: Event) => void, a: Attrs = {}) => h('button', { type: 'button', class: 'hm-link', onclick: on, ...a }, label);
export const lab = (x: string) => h('span', { class: 'hm-lab' }, x);
export const note = (x: string) => h('p', { class: 'hm-note' }, x);
export const err = (x: string) => h('p', { class: 'hm-err', role: 'alert' }, x);
export const busy = (x = t('loading')) => { const k = h('div', { class: 'hm-skel', style: 'padding:16px' }, x + '…'); paint([k], false); board().setAttribute('aria-busy', 'true'); setTimeout(() => { if (k.isConnected) { k.textContent = t('slow'); say(t('slow')); } }, 5000); };
export function side(label: string, title: string, paras: string[], ...extra: Node[]) { const a = $('hm-side'), art = a.querySelector('svg')!; a.replaceChildren(art, lab(label), h('h2', {}, title), ...paras.map((p) => h('p', {}, p)), ...extra); }
/** A press acts on finger-down and may replace what's under the finger. Swallow the click that same tap produces, so it can't hit a new button. */
let swallow = false; const release = () => setTimeout(() => { swallow = false; }, 350);
if (typeof window !== 'undefined') { addEventListener('pointerup', release, true); addEventListener('pointercancel', release, true); addEventListener('click', (e) => { if (swallow && e.detail > 0 && root?.contains(e.target as Node)) { e.stopPropagation(); e.preventDefault(); } }, true); }
/** The three controls of a timed test. Acts on press, ignores key repeat, and still works for assistive-tech clicks. */
export function press(el: HTMLElement, fn: (at: number, dev: 'touch' | 'mouse' | 'keyboard') => void) {
  el.addEventListener('pointerdown', (e) => { if (e.button === 0) { swallow = true; fn(e.timeStamp, e.pointerType === 'mouse' ? 'mouse' : 'touch'); } });
  el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (!e.repeat) fn(e.timeStamp, 'keyboard'); } });
  el.addEventListener('keyup', (e) => { if (e.key === ' ') e.preventDefault(); });
  el.addEventListener('click', (e) => { if (e.detail === 0 && e.isTrusted) fn(e.timeStamp, 'keyboard'); });
}
export const path = (p: string) => p + (lang !== 'en' && !LAUNCH[lang] ? '?lang=' + lang : '');

/* ---- measurement: consent stays with the site's existing gtag set-up ---- */
const sent = new Set<string>();
export function track(name: string, p: Record<string, string | number> = {}) {
  try { const g = (window as any).gtag; if (typeof g === 'function') g('event', 'hm_' + name, { hm_experience: cfg.page, hm_lang: lang, ...p, page_location: cfg.base + location.pathname, page_referrer: '' }); } catch { /* never block play */ }
}
export const once = (k: string, name: string, p?: Record<string, string | number>) => { if (!sent.has(k)) { sent.add(k); track(name, p); } };
type Exp = 'same' | 'beat' | 'exp';
/** Which of the three experiences this browser has finished today. Local only. */
export const doneToday = (): Exp[] => { const v = store.get<{ d: string; k: Exp[] }>('done', { d: '', k: [] }); return v.d === day() ? v.k : []; };
export const markDone = (k: Exp) => { const v = doneToday(); if (!v.includes(k)) store.set('done', { d: day(), k: [...v, k] }); const w = store.get<string[]>('days', []); if (!w.includes(day())) store.set('days', [...w, day()].slice(-30)); };
/** Today's headline results, for the hub's day card. Kept in this browser only. */
export type DayCard = { d: string; same?: number; beat?: Record<string, number>; exp?: string };
export const dayCard = (): DayCard => { const v = store.get<DayCard>('card', { d: '' }); return v.d === day() ? v : { d: day() }; };
export const saveCard = (p: Partial<DayCard>) => store.set('card', { ...dayCard(), ...p });
/** A short buzz on phones that allow it. Skipped when reduced motion is on. */
export const buzz = (ms = 15) => { try { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) navigator.vibrate?.(ms); } catch { /* unsupported */ } };
/** Side panel after a result: the next experience not yet done today. */
export function nextSide(cur: Exp) {
  const order: Exp[] = ['same', 'beat', 'exp'], rest = [...order.slice(order.indexOf(cur) + 1), ...order.slice(0, order.indexOf(cur))], n = doneToday(), to = rest.find((k) => !n.includes(k)) || rest[0];
  side(n.length >= 3 ? t('progAll') : t('prog', { n: num(n.length) }), t(to), [to === 'exp' ? t('expDToday', { q: s(`exp.${experimentFor(Date.parse(day() + 'T12:00Z')).id}.q`) }) : t(to + 'D')], h('a', { class: 'hm-cta', href: '/humanity/' + { same: 'same-brain', beat: 'beat-humanity', exp: 'experiments' }[to], onclick: () => track('next_experience', { hm_to: to }) }, h('span', {}, t(to + 'Go')), h('span', { html: arrow, style: 'display:contents' })));
}
export function streak() {
  const d = day(), s0 = store.get<{ d: string; n: number }>('streak', { d: '', n: 0 }); if (s0.d === d) return s0.n;
  const y = new Date(Date.parse(d) - 86400000).toISOString().slice(0, 10), n = s0.d === y ? s0.n + 1 : 1; store.set('streak', { d, n }); if (n > 1) track('return', { hm_streak: Math.min(n, 30) }); return n;
}
