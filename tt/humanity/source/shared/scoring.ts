import { Area, Scene, SCENE_H, SCENE_W, sceneById } from './content';
import { rng, median } from './rng'; import { MORE, MORE_BANDS, MORE_TESTS, MoreId, scoreMore } from './more';

export type Choice = { k: 'g'; i: number } | { k: 'p'; x: number; y: number } | { k: 'c'; id: string };

export function inArea(a: Area, x: number, y: number) {
  return a.shape === 'rect' ? x >= a.x && x <= a.x + a.w && y >= a.y && y <= a.y + a.h : ((x - a.cx) / a.rx) ** 2 + ((y - a.cy) / a.ry) ** 2 <= 1.0001;
}
export const maxDistance = (a: Area) => (a.shape === 'rect' ? Math.hypot(a.w, a.h) : 2 * Math.max(a.rx, a.ry));

export function validChoice(s: Scene, c: unknown): c is Choice {
  if (!c || typeof c !== 'object') return false; const q = c as any;
  if (s.kind === 'grid') return q.k === 'g' && Number.isInteger(q.i) && q.i >= 0 && q.i < s.rows * s.cols;
  if (s.kind === 'choice') return q.k === 'c' && s.options.some((o) => o.id === q.id);
  return q.k === 'p' && Number.isFinite(q.x) && Number.isFinite(q.y) && inArea(s.area, q.x, q.y);
}
/** Similarity for one round, 0-100, unrounded. */
export function roundScore(s: Scene, a: Choice, b: Choice): number {
  if (s.kind === 'choice') return (a as any).id === (b as any).id ? 100 : 0;
  let d: number, m: number;
  if (s.kind === 'grid') {
    const i = (a as any).i, j = (b as any).i;
    d = Math.hypot(Math.floor(i / s.cols) - Math.floor(j / s.cols), (i % s.cols) - (j % s.cols)); m = Math.hypot(s.rows - 1, s.cols - 1);
  } else { d = Math.hypot((a as any).x - (b as any).x, (a as any).y - (b as any).y); m = maxDistance(s.area); }
  return 100 * Math.max(0, 1 - d / m);
}
/** Free-point picks count as exact within 1.5% of the scene diagonal (about a fingertip). */
export function isExact(s: Scene, a: Choice, b: Choice) {
  return s.kind === 'point' ? Math.hypot((a as any).x - (b as any).x, (a as any).y - (b as any).y) <= 0.015 * Math.hypot(SCENE_W, SCENE_H) : roundScore(s, a, b) === 100;
}
export function matchScore(ids: string[], a: Choice[], b: Choice[]) {
  const rounds = ids.map((id, n) => { const s = sceneById(id)!; return { id, score: roundScore(s, a[n], b[n]), exact: isExact(s, a[n], b[n]) }; });
  return { total: Math.round(rounds.reduce((t, r) => t + r.score, 0) / rounds.length), exact: rounds.filter((r) => r.exact).length, rounds: rounds.map((r) => ({ ...r, score: Math.round(r.score) })) };
}
/** Maps a pointer position to scene units, excluding letterboxing. Returns null outside the drawing. */
export function toScene(px: number, py: number, box: { left: number; top: number; width: number; height: number }) {
  const k = Math.min(box.width / SCENE_W, box.height / SCENE_H); if (!(k > 0)) return null;
  const x = (px - box.left - (box.width - SCENE_W * k) / 2) / k, y = (py - box.top - (box.height - SCENE_H * k) / 2) / k;
  return x < 0 || y < 0 || x > SCENE_W || y > SCENE_H ? null : { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
}

/* ---- Beat Humanity ---- */
export const RULES_VERSION = 1;
export type CoreId = 'time' | 'reaction' | 'spatial' | 'sequence' | 'estimate';
export type TestId = CoreId | MoreId;
/** unit = size of one comparison bucket in raw score units; cap = worst bucketed score. */
export const TESTS: Record<TestId, { lower: boolean; unit: number; cap: number }> = {
  time: { lower: true, unit: 10, cap: 10000 }, reaction: { lower: true, unit: 5, cap: 2000 },
  spatial: { lower: true, unit: 0.1, cap: 50 }, sequence: { lower: false, unit: 1, cap: 40 }, estimate: { lower: true, unit: 1, cap: 200 }, ...MORE_TESTS,
};
/** Our own bands, fixed per test. They describe a score, not a person. */
export const BANDS: Record<TestId, number[]> = { time: [50, 200, 600], reaction: [210, 270, 350], spatial: [1, 2.5, 5], sequence: [9, 7, 5], estimate: [5, 12, 25], ...MORE_BANDS };
export const band = (id: TestId, v: number) => { const i = BANDS[id].findIndex((b) => (TESTS[id].lower ? v <= b : v >= b)); return i < 0 ? 3 : i; };
/** Weekly points for the daily mystery test: 100, 75, 50 or 25 by band, plus nothing else. */
export const points = (id: TestId, v: number) => [100, 75, 50, 25][band(id, v)];
export const mysteryFor = (day: string): MoreId => MORE[((Math.floor(Date.parse(day + 'T00:00:00Z') / 864e5) % 15) * 7 + 3) % 15];
/** The Monday that starts a day's week, in UTC. */
export const weekOf = (day: string) => { const t = Date.parse(day + 'T00:00:00Z'), d = (new Date(t).getUTCDay() + 6) % 7; return new Date(t - d * 864e5).toISOString().slice(0, 10); };
export const TEST_IDS = Object.keys(TESTS) as TestId[];
export const DEVICES = ['touch', 'mouse', 'keyboard', 'assist'] as const;
/** Typing is compared within one language and one kind of keyboard. */
export const validDevice = (t: TestId, d: unknown) => (t === 'typing' ? /^(touch|keyboard)-(en|es|pt)$/.test(String(d)) : DEVICES.includes(d as any));

export { rng, median };

export const reactionDelays = (seed: string) => { const r = rng(seed + ':r'); return Array.from({ length: 15 }, () => Math.round(2000 + r() * 3000)); };
/** Five irregular polygons. Target = centroid of the filled area. Sizes are fixed per slot, so every set is equally hard. */
export function shapes(seed: string) {
  const r = rng(seed + ':s');
  return [5, 6, 7, 5, 8].map((n, k) => {
    const R = [200, 170, 150, 185, 160][k], cx = 320 + r() * 360, cy = 260 + r() * 120, off = r() * 6.283;
    const pts = Array.from({ length: n }, (_, i) => { const a = off + (i / n) * 6.283, q = R * (0.55 + 0.45 * r()); return [Math.round(cx + q * Math.cos(a)), Math.round(cy + q * Math.sin(a))] as [number, number]; });
    let A = 0, X = 0, Y = 0; pts.forEach(([x, y], i) => { const [u, v] = pts[(i + 1) % n], f = x * v - u * y; A += f; X += (x + u) * f; Y += (y + v) * f; });
    return { pts, x: X / (3 * A), y: Y / (3 * A) };
  });
}
export function sequence(seed: string) { const r = rng(seed + ':q'); const o: number[] = []; while (o.length < 40) { const n = Math.floor(r() * 9); if (n !== o[o.length - 1]) o.push(n); } return o; }
export function dotField(seed: string, n: number) {
  const r = rng(seed + ':d'), p: [number, number][] = []; const min = n > 150 ? 26 : 34;
  for (let t = 0; p.length < n && t < 60000; t++) { const x = 30 + r() * 940, y = 30 + r() * 580; if (p.every(([a, b]) => Math.hypot(a - x, b - y) > min)) p.push([Math.round(x), Math.round(y)]); }
  return p;
}
export function dotCounts(seed: string) { const r = rng(seed + ':n'); return [[12, 20], [24, 36], [40, 60], [65, 90], [95, 130]].map(([a, b]) => a + Math.floor(r() * (b - a + 1))); }

export type Scored = { ok: true; score: number; minMs: number } | { ok: false; why: string };
const nums = (a: unknown, n: number, lo: number, hi: number): a is number[] => Array.isArray(a) && a.length === n && a.every((x) => typeof x === 'number' && Number.isFinite(x) && x >= lo && x <= hi);
/** Recomputes a score from raw inputs. minMs is the least time the run could have taken. */
export function scoreRun(test: TestId, seed: string, d: any): Scored {
  const bad = (why: string): Scored => ({ ok: false, why });
  if (!d || typeof d !== 'object') return bad('shape');
  if ((MORE as readonly string[]).includes(test)) return scoreMore(test as MoreId, seed, d);
  if (test === 'time') { const t = d.ms; if (!nums([t], 1, 500, 60000)) return bad('range'); return { ok: true, score: Math.round(Math.abs(t - 10000)), minMs: t }; }
  if (test === 'reaction') {
    if (!nums(d.ms, 5, 90, 3000)) return bad('range'); const f = d.false; if (!Number.isInteger(f) || f < 0 || f > 10) return bad('false');
    return { ok: true, score: Math.round(median(d.ms)), minMs: 5 * 2000 + d.ms.reduce((a: number, b: number) => a + b, 0) };
  }
  if (test === 'spatial') {
    if (!Array.isArray(d.pts) || d.pts.length !== 5 || !d.pts.every((p: any) => nums(p, 2, 0, 1000) && p[1] <= 640)) return bad('range');
    const s = shapes(seed), D = Math.hypot(SCENE_W, SCENE_H); const m = s.reduce((t, q, i) => t + Math.hypot(q.x - d.pts[i][0], q.y - d.pts[i][1]), 0) / 5;
    return { ok: true, score: Math.round((m / D) * 1000) / 10, minMs: 1000 };
  }
  if (test === 'sequence') {
    if (!Array.isArray(d.taps) || d.taps.length > 900 || !d.taps.every((x: any) => Number.isInteger(x) && x >= 0 && x < 9)) return bad('range');
    const q = sequence(seed); let i = 0, best = 0, ms = 0;
    for (let L = 3; L <= 40; L++) { let ok = true; for (let k = 0; k < L; k++, i++) { if (i >= d.taps.length) return bad('unfinished'); if (d.taps[i] !== q[k]) { ok = false; i++; break; } } ms += L * 400; if (!ok) return i === d.taps.length ? { ok: true, score: best, minMs: ms } : bad('extra'); best = L; }
    return { ok: true, score: best, minMs: ms };
  }
  if (!nums(d.guesses, 5, 1, 999)) return bad('range');
  const c = dotCounts(seed); return { ok: true, score: Math.round(median(c.map((n, i) => (Math.abs(d.guesses[i] - n) / n) * 100))), minMs: 5 * 1200 };
}
export const bucket = (t: TestId, score: number) => Math.round(Math.min(score, TESTS[t].cap) / TESTS[t].unit);
/** 100 x (worse + half of ties) / all. The player's own entry is in the histogram and counts as a tie. */
export function percentile(t: TestId, hist: [number, number][], score: number) {
  const b = bucket(t, score); let worse = 0, tied = 0, n = 0;
  for (const [k, c] of hist) { n += c; if (k === b) tied += c; else if (TESTS[t].lower ? k > b : k < b) worse += c; }
  return { n, pct: n ? (100 * (worse + tied / 2)) / n : null, tied };
}
/** Whole-number percentages, always shown with the same rounding. Empty totals give 0. */
export const pct = (n: number, total: number) => (total > 0 ? Math.round((100 * n) / total) : 0);
