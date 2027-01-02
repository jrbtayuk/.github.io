import { DECKS, deckOf, deckScene } from './decks';
/** Versioned content. Never edit a published scene's geometry or an experiment's option ids: add a new id instead. */
export const CONTENT_VERSION = 2;
export const SCENE_W = 1000, SCENE_H = 640;
/** First edition day (UTC). Earlier dates show edition 1. */
export const START_DAY = '2027-01-02';

export type Area = { shape: 'rect'; x: number; y: number; w: number; h: number } | { shape: 'ellipse'; cx: number; cy: number; rx: number; ry: number };
export type Spot = { id: string; x: number; y: number };
export type GridScene = { id: string; v: number; kind: 'grid'; rows: number; cols: number; gapAfter?: number; labels: 'rowLetter' | 'rowNumber' };
export type PointScene = { id: string; v: number; kind: 'point'; area: Area; spots: Spot[] };
export type ChoiceScene = { id: string; v: number; kind: 'choice'; options: Spot[] };
export type Scene = GridScene | PointScene | ChoiceScene;

export const SCENES: Scene[] = [
  { id: 'cinema', v: 1, kind: 'grid', rows: 3, cols: 6, labels: 'rowLetter' },
  { id: 'restaurant', v: 1, kind: 'choice', options: [{ id: 'window', x: 190, y: 275 }, { id: 'booth', x: 800, y: 290 }, { id: 'centre', x: 490, y: 430 }, { id: 'bar', x: 800, y: 468 }, { id: 'door', x: 190, y: 565 }] },
  { id: 'square', v: 1, kind: 'point', area: { shape: 'rect', x: 40, y: 200, w: 920, h: 400 }, spots: [{ id: 'fountain', x: 500, y: 400 }, { id: 'clock', x: 210, y: 300 }, { id: 'statue', x: 800, y: 330 }, { id: 'bench', x: 300, y: 530 }, { id: 'kiosk', x: 760, y: 520 }] },
  { id: 'beach', v: 1, kind: 'point', area: { shape: 'rect', x: 40, y: 260, w: 920, h: 340 }, spots: [{ id: 'shore', x: 500, y: 290 }, { id: 'palm', x: 830, y: 420 }, { id: 'hut', x: 160, y: 440 }, { id: 'middle', x: 500, y: 430 }, { id: 'back', x: 560, y: 570 }] },
  { id: 'forest', v: 1, kind: 'choice', options: [{ id: 'bridge', x: 150, y: 80 }, { id: 'stairs', x: 385, y: 80 }, { id: 'river', x: 615, y: 80 }, { id: 'dark', x: 850, y: 80 }] },
  { id: 'island', v: 1, kind: 'point', area: { shape: 'ellipse', cx: 500, cy: 340, rx: 400, ry: 220 }, spots: [{ id: 'hill', x: 480, y: 250 }, { id: 'cove', x: 220, y: 390 }, { id: 'woods', x: 690, y: 290 }, { id: 'spring', x: 520, y: 410 }, { id: 'jetty', x: 780, y: 440 }] },
  { id: 'train', v: 1, kind: 'grid', rows: 4, cols: 4, gapAfter: 2, labels: 'rowNumber' },
  { id: 'cafe', v: 1, kind: 'choice', options: [{ id: 'short', x: 190, y: 570 }, { id: 'fast', x: 500, y: 592 }, { id: 'machine', x: 810, y: 350 }] },
  { id: 'park', v: 1, kind: 'point', area: { shape: 'rect', x: 40, y: 160, w: 920, h: 440 }, spots: [{ id: 'oak', x: 230, y: 330 }, { id: 'pond', x: 740, y: 400 }, { id: 'hilltop', x: 560, y: 210 }, { id: 'open', x: 470, y: 480 }, { id: 'path', x: 860, y: 560 }] },
  { id: 'gallery', v: 1, kind: 'point', area: { shape: 'rect', x: 40, y: 60, w: 920, h: 520 }, spots: [{ id: 'portrait', x: 200, y: 220 }, { id: 'circle', x: 500, y: 230 }, { id: 'tiny', x: 730, y: 200 }, { id: 'sculpture', x: 840, y: 440 }, { id: 'cat', x: 330, y: 500 }] },
];
const A4 = ['a', 'b', 'c', 'd'].map((id) => ({ id, x: 0, y: 0 }));
export const sceneById = (id: string): Scene | undefined => SCENES.find((s) => s.id === id) || (deckOf(id) ? { id, v: 1, kind: 'choice', options: A4 } : undefined);
export const SETS: Record<string, string[]> = {
  a: ['cinema', 'restaurant', 'square', 'beach', 'forest'],
  b: ['train', 'island', 'cafe', 'park', 'gallery'],
  full: SCENES.map((s) => s.id),
  ...Object.fromEntries(Object.keys(DECKS).flatMap((d) => { const all = Array.from({ length: 10 }, (_, n) => deckScene(d, n)); return [[d, all.filter((_, n) => n % 2 === 0)], [d + '-b', all.filter((_, n) => n % 2)], [d + '-full', all]]; })),
};

export type ExpType =
  | { type: 'grid'; rows: number; cols: number; gapAfter?: number; labels: 'rowLetter' | 'rowNumber' | 'plain'; look: 'plane' | 'train' | 'cinema' | 'lift' }
  | { type: 'choice'; options: string[]; shuffle?: boolean }
  | { type: 'place'; scene: string; cols: number; rows: number }
  | { type: 'order'; items: string[] }
  | { type: 'estimate'; min: number; max: number; step: number; bin: number; dots?: number; seed?: number };
export type Experiment = { id: string; v: number; cat: 'visual' | 'dilemma' | 'order' | 'estimate'; status: 'live' | 'retired' } & ExpType;
const e = (id: string, cat: Experiment['cat'], x: ExpType): Experiment => ({ id, v: 1, cat, status: 'live', ...x });
const place = (scene: string): ExpType => ({ type: 'place', scene, cols: 10, rows: 6 });

/** Order is the schedule: one entry per UTC day from START_DAY, then it loops. */
export const EXPERIMENTS: Experiment[] = [
  e('flight-seat', 'visual', { type: 'grid', rows: 3, cols: 6, gapAfter: 3, labels: 'rowNumber', look: 'plane' }),
  e('certain-or-chance', 'dilemma', { type: 'choice', options: ['certain', 'chance'], shuffle: true }),
  e('meeting-place', 'visual', place('square')),
  e('dot-jar', 'estimate', { type: 'estimate', min: 20, max: 300, step: 1, bin: 20, dots: 137, seed: 71 }),
  e('hour-or-money', 'dilemma', { type: 'choice', options: ['hour', 'money'], shuffle: true }),
  e('empty-carriage', 'visual', { type: 'grid', rows: 4, cols: 4, gapAfter: 2, labels: 'rowNumber', look: 'train' }),
  e('pack-first', 'order', { type: 'order', items: ['charger', 'clothes', 'snacks'] }),
  e('shop-queue', 'dilemma', { type: 'choice', options: ['trolleys', 'baskets', 'self'], shuffle: true }),
  e('first-noticed', 'visual', place('gallery')),
  e('one-to-ten', 'estimate', { type: 'estimate', min: 1, max: 10, step: 1, bin: 1 }),
  e('last-slice', 'dilemma', { type: 'choice', options: ['take', 'offer', 'split', 'leave'], shuffle: true }),
  e('beach-towel', 'visual', place('beach')),
  e('landscape', 'dilemma', { type: 'choice', options: ['mountain', 'sea', 'forest', 'city', 'desert'], shuffle: true }),
  e('lift-spot', 'visual', { type: 'grid', rows: 3, cols: 3, labels: 'plain', look: 'lift' }),
  e('coffee-wait', 'estimate', { type: 'estimate', min: 0, max: 60, step: 1, bin: 5 }),
  e('identical-paths', 'dilemma', { type: 'choice', options: ['left', 'right'] }),
  e('morning-order', 'order', { type: 'order', items: ['wash', 'breakfast', 'phone'] }),
  e('cinema-alone', 'visual', { type: 'grid', rows: 3, cols: 6, labels: 'rowLetter', look: 'cinema' }),
  e('certain-loss', 'dilemma', { type: 'choice', options: ['certain', 'chance'], shuffle: true }),
  e('picnic-spot', 'visual', place('park')),
  e('phone-charge', 'estimate', { type: 'estimate', min: 0, max: 100, step: 1, bin: 10 }),
  e('past-or-future', 'dilemma', { type: 'choice', options: ['past', 'future'], shuffle: true }),
  e('umbrella', 'dilemma', { type: 'choice', options: ['yes', 'no'], shuffle: true }),
  e('camp-spot', 'visual', place('island')),
  e('weekend-order', 'order', { type: 'order', items: ['rest', 'friends', 'chores'] }),
  e('one-power', 'dilemma', { type: 'choice', options: ['fly', 'invisible', 'pause', 'languages'], shuffle: true }),
  e('dot-crowd', 'estimate', { type: 'estimate', min: 20, max: 400, step: 1, bin: 20, dots: 212, seed: 903 }),
  e('know-ending', 'dilemma', { type: 'choice', options: ['yes', 'no'], shuffle: true }),
  e('arrival-time', 'dilemma', { type: 'choice', options: ['early', 'exact', 'late'], shuffle: true }),
  e('coin-call', 'dilemma', { type: 'choice', options: ['heads', 'tails'], shuffle: true }),
];
export const expById = (id: string) => EXPERIMENTS.find((x) => x.id === id);

export function binOf(x: Extract<ExpType, { type: 'estimate' }>, n: number) { return Math.min(Math.floor((n - x.min) / x.bin), Math.floor((x.max - x.min) / x.bin)); }
/** Every valid stored option id for an experiment. Anything else is rejected by the server. */
export function optionIds(x: Experiment): string[] {
  switch (x.type) {
    case 'choice': return x.options;
    case 'grid': return Array.from({ length: x.rows * x.cols }, (_, i) => 's' + i);
    case 'place': return Array.from({ length: x.rows * x.cols }, (_, i) => 'c' + i);
    case 'order': { const r: string[] = []; const p = (a: string[], rest: string[]) => rest.length ? rest.forEach((i) => p([...a, i], rest.filter((j) => j !== i))) : r.push(a.join('>')); p([], x.items); return r; }
    case 'estimate': return Array.from({ length: Math.floor((x.max - x.min) / x.bin) + 1 }, (_, i) => 'b' + i);
  }
}
export function seatLabel(g: { cols: number; labels: string }, i: number) {
  const r = Math.floor(i / g.cols), c = i % g.cols;
  return g.labels === 'rowLetter' ? 'ABCDEFGH'[r] + (c + 1) : g.labels === 'rowNumber' ? r + 1 + 'ABCDEFGH'[c] : String(i + 1);
}

const DAY = 86400000;
/** Groups: this many people, and this many before anything can be revealed. */
export const GROUP_MAX = 10, GROUP_MIN = 3, ALIASES = 12;
export const dayKey = (t: number) => new Date(t).toISOString().slice(0, 10);
export const editionNo = (t: number) => Math.max(1, Math.floor((Math.floor(t / DAY) * DAY - Date.parse(START_DAY + 'T00:00:00Z')) / DAY) + 1);
export function experimentFor(t: number): Experiment { const live = EXPERIMENTS; let i = (editionNo(t) - 1) % live.length; for (let k = 0; k < live.length; k++) { const x = live[(i + k) % live.length]; if (x.status === 'live') return x; } return live[0]; }
export const firstRun = (x: Experiment) => dayKey(Date.parse(START_DAY + 'T00:00:00Z') + EXPERIMENTS.indexOf(x) * DAY);
/** Results become public to non-voters once the first scheduled day is over. */
export const isPast = (x: Experiment, t: number) => dayKey(t) > firstRun(x);
export const REGIONS = ['GB', 'IE', 'US', 'CA', 'AU', 'NZ', 'IN', 'SG', 'BR', 'MX', 'ES', 'XX'];
