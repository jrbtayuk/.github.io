import { Area, Scene, SCENE_W, SCENE_H, seatLabel, sceneById } from '../../shared/content';
import { Choice, inArea, toScene } from '../../shared/scoring';
import { h, num, s, say, t } from './core';
import { sceneSvg } from './art';
import { DECKS, deckOf, icons } from '../../shared/decks';
/** Words for a round. Classic places have their own entries; deck rounds keep theirs in one line: question, then four answers. */
export function sceneText(id: string, part: string) { const d = deckOf(id); if (!d) return s(`scene.${id}.${part === 'about' ? 'd' : part}`); if (part === 'k') return s(`deck.${d.deck}.n`); if (part === 'about') return t('deckD'); if (part === 'h') return s(`deck.${d.deck}.d`); return s(`deck.${d.deck}.q.${d.n}`).split('|')[part === 'q' ? 0 : 'abcd'.indexOf(part) + 1] || ''; }
const face = (id: string, i: number) => h('span', { class: 'hm-em', 'aria-hidden': 'true' }, icons(DECKS[deckOf(id)!.deck][deckOf(id)!.n])[i]);
type Grid = { rows: number; cols: number; gapAfter?: number; labels: string };
export const seatName = (g: Grid, i: number, look = '') => {
  const c = i % g.cols, base = seatLabel(g, i); if (look === 'lift') return liftName(i);
  const edge = c === 0 || c === g.cols - 1, aisle = g.gapAfter && (c === g.gapAfter - 1 || c === g.gapAfter);
  return base + (look === 'cinema' ? '' : edge ? ', ' + t('window') : aisle ? ', ' + t('aisle') : '');
};
const liftName = (i: number) => `${t('r' + Math.floor(i / 3))}, ${t('c' + (i % 3))}`;
export function seats(g: Grid, o: { look: string; on?: number; pick?: (i: number) => void; cell?: (i: number, b: HTMLElement) => void; label: string }) {
  const cols = Array.from({ length: g.cols }, (_, c) => 'minmax(0,1fr)' + (g.gapAfter && c === g.gapAfter - 1 ? ' var(--aisle)' : '')).join(' ');
  const box = h('div', { class: 'hm-seats', role: 'group', 'aria-label': o.label, style: `grid-template-columns:${cols}` + (g.cols < 6 ? `;max-width:${g.cols * 70 + 20}px` : '') });
  const all = Array.from({ length: g.rows * g.cols }, (_, i) => {
    const b = o.pick ? h('button', { type: 'button', class: 'hm-seat', 'aria-pressed': String(o.on === i), 'aria-label': seatName(g, i, o.look) }, o.look === 'lift' ? '' : seatLabel(g, i)) : h('div', { class: 'hm-seat' });
    const c = i % g.cols; b.style.gridColumn = String(c + 1 + (g.gapAfter && c >= g.gapAfter ? 1 : 0)); b.style.gridRow = String(Math.floor(i / g.cols) + 1); o.cell?.(i, b);
    if (o.pick) b.addEventListener('click', () => { all.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); o.pick!(i); }); return b;
  });
  if (o.pick) box.addEventListener('keydown', (e) => { const i = all.indexOf(document.activeElement as HTMLElement), d = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -g.cols, ArrowDown: g.cols } as any)[e.key]; if (i >= 0 && d && all[i + d]) { if (Math.abs(d) === 1 && Math.floor((i + d) / g.cols) !== Math.floor(i / g.cols)) return; e.preventDefault(); all[i + d].focus(); } });
  box.append(...all); if (!g.gapAfter || o.look === 'lift') return box;
  return h('div', { class: 'hm-full' }, h('div', { class: 'hm-wa', 'aria-hidden': 'true' }, h('span', {}, t('window')), h('span', {}, t('aisle')), h('span', {}, t('window'))), box);
}
export const areaSvg = (a: Area) => a.shape === 'rect' ? `<rect x="${a.x}" y="${a.y}" width="${a.w}" height="${a.h}" rx="14" fill="none" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/>` : `<ellipse cx="${a.cx}" cy="${a.cy}" rx="${a.rx}" ry="${a.ry}" fill="none" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/>`;
export const pin = (x: number, y: number, f = '#191920', label = '', dash = false) => `<g transform="translate(${x} ${y})"><circle r="27" fill="#fff"/><circle r="27" fill="${f}" ${dash ? 'stroke-dasharray="9 7"' : ''} stroke-width="5"/>${label ? `<text y="10" text-anchor="middle" font-size="29" font-weight="700" stroke="none" font-family="HM Sans,sans-serif" fill="${f === '#191920' ? '#fff' : '#191920'}">${label}</text>` : `<path d="M-13 0H13M0 -13V13" stroke="#fff" stroke-width="5" fill="none"/>`}</g>`;
export function nearest(id: string, x: number, y: number) { const c = sceneById(id)!; if (c.kind !== 'point') return ''; const n = [...c.spots].sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0]; return s(`scene.${id}.${n.id}`); }
/** Free-point picker: pointer, arrow keys or named spots, all in the same canonical units. */
export function pointPicker(o: { svg: string; area: Area; label: string; spots?: { id: string; x: number; y: number; name: string }[]; name?: (x: number, y: number) => string; on?: { x: number; y: number }; pick: (x: number, y: number, dev: string) => void }) {
  let p = { x: 500, y: 400, on: false }, tm = 0; if (!inArea(o.area, p.x, p.y)) p.y = 340;
  const svg = h('div', { style: 'display:contents', html: o.svg.replace('</svg>', `<g class="lay">${areaSvg(o.area)}</g></svg>`) });
  const box = h('div', { class: 'hm-scene', tabindex: 0, role: 'application', 'aria-label': o.label + '. ' + t('keys') }, svg), msg = h('p', { class: 'hm-note', 'aria-live': 'polite' }, t(o.spots?.length ? 'pickSpot' : 'mark')), lay = svg.querySelector('.lay')!;
  const set = (x: number, y: number, dev: string) => { p = { x, y, on: true }; lay.innerHTML = areaSvg(o.area) + pin(x, y); const n = o.name?.(x, y); msg.textContent = n ? t('picked', { x: n }) : t('marker', { x: num(x / 10) + '%', y: num(y / 6.4) + '%' }); chips.forEach((c) => c.setAttribute('aria-pressed', 'false')); o.pick(x, y, dev); };
  box.addEventListener('pointerup', (e) => { if (!e.isPrimary || e.button !== 0) return; const q = toScene(e.clientX - box.clientLeft, e.clientY - box.clientTop, { ...rect(box) }); if (!q) return; if (!inArea(o.area, q.x, q.y)) { msg.textContent = t('outside'); lay.innerHTML = areaSvg(o.area) + (p.on ? pin(p.x, p.y) : '') + `<g class="hm-miss" transform="translate(${q.x} ${q.y})"><circle r="27" fill="#fff" stroke-width="5"/><path d="M-11-11 11 11M11-11-11 11" stroke-width="6"/></g>`; return; } set(q.x, q.y, e.pointerType === 'mouse' ? 'mouse' : 'touch'); });
  box.addEventListener('keydown', (e) => { const d = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as any)[e.key]; if (!d) return; e.preventDefault(); const k = e.shiftKey ? 60 : 12, x = Math.max(0, Math.min(SCENE_W, p.x + d[0] * k)), y = Math.max(0, Math.min(SCENE_H, p.y + d[1] * k)); if (inArea(o.area, x, y)) { set(x, y, 'keyboard'); clearTimeout(tm); } });
  const chips = (o.spots || []).map((q) => h('button', { type: 'button', class: 'hm-alt', 'aria-pressed': 'false', onclick: (e: Event) => { set(q.x, q.y, 'keyboard'); (e.currentTarget as HTMLElement).setAttribute('aria-pressed', 'true'); msg.textContent = t('picked', { x: q.name }); } }, q.name));
  if (o.on) { lay.innerHTML = areaSvg(o.area) + pin(o.on.x, o.on.y); p = { ...o.on, on: true }; const n = o.name?.(p.x, p.y); if (n) msg.textContent = t('picked', { x: n }); }
  return h('div', { class: 'hm-full', style: 'display:grid;gap:10px;justify-items:center' }, box, msg, chips.length ? h('details', {}, h('summary', {}, t('spots')), h('div', { class: 'hm-chips' }, ...chips)) : null);
}
const rect = (e: HTMLElement) => { const r = e.getBoundingClientRect(); return { left: r.left, top: r.top, width: e.clientWidth, height: e.clientHeight }; };
/** Picture choices: the whole illustration is live. The forest is four upright panels, so the panel you touch is the path you take. */
export const optionAt = (c: Extract<Scene, { kind: 'choice' }>, x: number, y: number) => c.id === 'forest' ? c.options[Math.min(3, Math.floor(x / 250))] : [...c.options].sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0];
export function pickScene(c: Scene, on: (x: Choice) => void, now?: Choice): Node {
  const q = sceneText(c.id, 'q');
  if (c.kind === 'choice' && deckOf(c.id)) { const bs = c.options.map((o, i) => h('button', { type: 'button', class: 'hm-dk', 'aria-pressed': String(now?.k === 'c' && now.id === o.id), onclick: () => { bs.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i))); on({ k: 'c', id: o.id }); } }, face(c.id, i), h('span', {}, sceneText(c.id, o.id)))); return h('div', { class: 'hm-dks', role: 'group', 'aria-label': q }, ...bs); }
  if (c.kind === 'grid') return h('div', { class: 'hm-full' }, c.id === 'cinema' ? h('div', { class: 'hm-screen hm-lab', style: 'font-size:12px' }, t('screen')) : null, seats(c, { look: c.id, label: q, on: now?.k === 'g' ? now.i : undefined, pick: (i) => on({ k: 'g', i }) }));
  if (c.kind === 'choice') {
    const set = (id: string) => { bs.forEach((b, i) => b.setAttribute('aria-pressed', String(c.options[i].id === id))); mark(id); on({ k: 'c', id }); };
    const bs = c.options.map((o) => h('button', { type: 'button', class: 'hm-opt', 'data-w': c.id === 'forest' ? '' : null, 'aria-pressed': String(now?.k === 'c' && now.id === o.id), style: `left:${o.x / 10}%;top:${o.y / 6.4}%`, onclick: () => set(o.id) }, s(`scene.${c.id}.${o.id}`)));
    const box = h('div', { class: 'hm-scene', role: 'group', 'aria-label': q, html: sceneSvg(c.id, '<g class="lay"></g>') }, ...bs), lay = box.querySelector('.lay')!;
    const mark = (id: string) => { const o = c.options.find((x) => x.id === id)!; lay.innerHTML = c.id === 'forest' ? `<rect x="${c.options.indexOf(o) * 250 + 7}" y="7" width="236" height="626" rx="12" fill="none" stroke="#fff" stroke-width="16"/><rect x="${c.options.indexOf(o) * 250 + 7}" y="7" width="236" height="626" rx="12" fill="none" stroke="#191920" stroke-width="8"/>` : ''; };
    box.addEventListener('click', (e) => { if ((e.target as Element).closest('.hm-opt')) return; const p = toScene(e.clientX - box.clientLeft, e.clientY - box.clientTop, rect(box)); if (p) set(optionAt(c, p.x, p.y).id); });
    if (now?.k === 'c') mark(now.id); return box;
  }
  return pointPicker({ svg: sceneSvg(c.id), area: c.area, label: q, spots: c.spots.map((p) => ({ ...p, name: s(`scene.${c.id}.${p.id}`) })), name: (x, y) => nearest(c.id, x, y), on: now?.k === 'p' ? now : undefined, pick: (x, y) => on({ k: 'p', x, y }) });
}
export function choiceName(c: Scene, x: Choice) { return x.k === 'g' ? seatName(c as any, x.i, c.id) : x.k === 'c' ? sceneText(c.id, x.id) : nearest(c.id, x.x, x.y); }
export function compareScene(c: Scene, a: Choice, b: Choice): Node {
  const Y = t('you'), F = t('friend'), B = t('both'), i1 = [...Y][0].toUpperCase(), i2 = [...F][0].toUpperCase();
  if (c.kind === 'grid') return h('div', { class: 'hm-full', 'aria-hidden': 'true' }, seats(c, { look: c.id, label: '', cell: (i, n) => { const m = (a as any).i === i, f = (b as any).i === i; if (m || f) n.classList.add(m && f ? 'bo' : m ? 'me' : 'fr'); n.append(seatLabel(c, i)); if (m || f) n.append(h('small', {}, m && f ? B : m ? Y : F)); } }));
  if (c.kind === 'choice' && deckOf(c.id)) return h('div', { class: 'hm-dks', 'aria-hidden': 'true' }, ...c.options.map((o, i) => { const m = (a as any).id === o.id, f = (b as any).id === o.id; return h('div', { class: 'hm-dk ' + (m && f ? 'bo' : m ? 'me' : f ? 'fr' : '') }, face(c.id, i), h('span', {}, sceneText(c.id, o.id)), m || f ? h('small', {}, m && f ? B : m ? Y : F) : null); }));
  if (c.kind === 'choice') return h('div', { class: 'hm-scene static', 'aria-hidden': 'true', html: sceneSvg(c.id) }, ...c.options.map((o) => { const m = (a as any).id === o.id, f = (b as any).id === o.id; return h('span', { class: 'hm-opt ' + (m ? 'me' : f ? 'fr' : ''), style: `left:${o.x / 10}%;top:${o.y / 6.4}%;cursor:default` }, s(`scene.${c.id}.${o.id}`) + (m || f ? ' · ' + (m && f ? B : m ? Y : F) : '')); }));
  const p = a as any, q = b as any, near = Math.hypot(p.x - q.x, p.y - q.y) < 8;
  return h('div', { class: 'hm-scene static', 'aria-hidden': 'true', html: sceneSvg(c.id, `<path d="M${p.x} ${p.y}L${q.x} ${q.y}" stroke="#fff" stroke-width="12"/><path d="M${p.x} ${p.y}L${q.x} ${q.y}" stroke-width="5" stroke-dasharray="14 9"/>${near ? pin(p.x, p.y, '#191920', '=') : pin(q.x, q.y, '#FFF8EC', i2 === i1 ? '2' : i2, true) + pin(p.x, p.y, '#191920', i2 === i1 ? '1' : i1)}`) });
}
