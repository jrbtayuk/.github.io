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
export async function initLang() {
  const q = new URLSearchParams(location.search).get('lang'), all: Record<string, string> = { ...LAUNCH, ...PREPARED };
  const find = (x: string | null | undefined, m: Record<string, string>) => x ? Object.keys(m).find((k) => k.toLowerCase() === x.toLowerCase()) || Object.keys(m).find((k) => k.split('-')[0] === x.split('-')[0].toLowerCase()) : undefined;
  lang = find(q, all) || find(store.get('lang', ''), all) || (navigator.languages || []).map((l) => find(l, LAUNCH)).find(Boolean) || 'en';
  if (q) store.set('lang', lang);
  if (lang !== 'en') { try { const r = await fetch(`${cfg.assets}i18n/${lang}.json`); if (!r.ok) throw 0; dict = await r.json(); } catch { lang = 'en'; } }
  const ui = root.querySelectorAll<HTMLElement>('.hm-ui'); root.dir = lang === 'ar' ? 'rtl' : 'ltr'; root.lang = loc();
  (root.querySelector('.hm-read') as HTMLElement)?.setAttribute('dir', 'ltr');
  ui.forEach((u) => u.querySelectorAll<HTMLElement>('[data-t]').forEach((e) => { e.textContent = t(e.dataset.t!); }));
  const st = document.querySelector('#hm-stamp'); if (st) t('free').split('|').forEach((x, i) => { const e = st.children[i]; if (e) { e.textContent = x.toUpperCase(); if (x.length > 9) e.setAttribute('font-size', '12'); } });
  const sel = $('hm-lang') as HTMLSelectElement; const opts = PREPARED[lang] ? { ...LAUNCH, [lang]: PREPARED[lang] } : LAUNCH;
  sel.replaceChildren(...Object.entries(opts).map(([k, v]) => h('option', { value: k, lang: k }, v))); sel.value = lang;
  sel.addEventListener('change', () => { store.set('lang', sel.value); const u = new URL(location.href); u.searchParams.delete('lang'); location.replace(u.pathname + u.search + u.hash); setTimeout(() => location.reload(), 30); });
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
  if (painted && focus && f) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); const r = b.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * 0.6) b.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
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
