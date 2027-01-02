/** Fifteen further tests. Everything a round shows comes from the seed, so the server can rebuild it and score the raw answers itself. */
import { rng, median } from './rng';
export const MORE = ['colour', 'search', 'track', 'typing', 'digits', 'edge', 'trace', 'maths', 'pattern', 'change', 'count', 'lines', 'angle', 'rotate', 'focus'] as const;
export type MoreId = (typeof MORE)[number];
type Scored = { ok: true; score: number; minMs: number } | { ok: false; why: string };
const int = (r: () => number, a: number, b: number) => a + Math.floor(r() * (b - a + 1));
const shuffle = <T>(r: () => number, a: T[]) => { const o = [...a]; for (let i = o.length - 1; i > 0; i--) { const j = int(r, 0, i); [o[i], o[j]] = [o[j], o[i]]; } return o; };

/* 1 colour: one tile is a slightly different shade. The gap narrows each level. */
export const colours = (s: string) => { const r = rng(s + ':colour'); return Array.from({ length: 18 }, (_, i) => { const side = i < 2 ? 2 : i < 6 ? 3 : 4; return { side, hue: int(r, 0, 359), light: int(r, 52, 66), gap: +(20 * 0.86 ** i + 1.2).toFixed(2) * (r() < 0.5 ? -1 : 1), odd: int(r, 0, side * side - 1) }; }); };
/* 2 search: find the one upright T among turned Ls. */
export const searches = (s: string) => { const r = rng(s + ':search'); return Array.from({ length: 5 }, (_, i) => { const n = 24 + i * 6; return { n, at: int(r, 0, n - 1), turn: Array.from({ length: n }, () => int(r, 0, 3)) }; }); };
/* 3 track: follow the marked dots while everything moves. */
export const tracks = (s: string) => { const r = rng(s + ':track'); return [[6, 2], [7, 3], [8, 3], [10, 4]].map(([n, k]) => { const a = r() * 6.283; return { n, want: shuffle(r, Array.from({ length: n }, (_, i) => i)).slice(0, k).sort((x, y) => x - y), dots: Array.from({ length: n }, (_, i) => ({ x: Math.round(500 + 330 * Math.cos(a + (i / n) * 6.283)), y: Math.round(320 + 210 * Math.sin(a + (i / n) * 6.283)), a: r() * 6.283 })) }; }); };
/* 5 digits */
export const digits = (s: string) => { const r = rng(s + ':digits'); return Array.from({ length: 17 }, (_, i) => Array.from({ length: i + 4 }, (_, k) => int(r, k ? 0 : 1, 9)).join('')); };
/* 6 edge: a brief flash in one of eight directions, 0 = up, clockwise. */
export const edges = (s: string) => { const r = rng(s + ':edge'); return Array.from({ length: 12 }, () => ({ dir: int(r, 0, 7), wait: int(r, 700, 1900) })); };
/* 7 trace: a smooth wave across the picture. */
export const wave = (s: string) => { const r = rng(s + ':trace'), a = 70 + r() * 50, b = 30 + r() * 40, p = r() * 6.283, q = r() * 6.283; return (x: number) => 320 + a * Math.sin((x / 1000) * 9 + p) + b * Math.sin((x / 1000) * 19 + q); };
/* 8 maths */
export const sums = (s: string) => { const r = rng(s + ':maths'); return Array.from({ length: 70 }, (_, i) => { const k = int(r, 0, i < 4 ? 1 : 2), m = Math.min(1 + i / 8, 4); if (k === 2) { const a = int(r, 2, 5 + Math.round(m)), b = int(r, 3, 9); return { q: `${a} × ${b}`, a: a * b }; } const a = int(r, 4, Math.round(12 * m)), b = int(r, 2, Math.round(9 * m)); return k ? { q: `${Math.max(a, b)} − ${Math.min(a, b)}`, a: Math.abs(a - b) } : { q: `${a} + ${b}`, a: a + b }; }); };
/* 9 pattern: what number comes next? */
export const patterns = (s: string) => { const r = rng(s + ':pattern'); return Array.from({ length: 8 }, (_, i) => {
  const k = i < 2 ? 0 : i < 4 ? 1 : i < 6 ? 2 : 3, v: number[] = [], a = int(r, 1, 9), d = int(r, 2, 7);
  if (k === 0) for (let n = 0; n < 5; n++) v.push(a + d * n); else if (k === 1) { const e = int(r, 1, 3); let x = a; for (let n = 0; n < 5; n++) { v.push(x); x += d + e * n; } } else if (k === 2) { const e = int(r, 1, d - 1); let x = a + 10; for (let n = 0; n < 6; n++) { v.push(x); x += n % 2 ? -e : d; } } else { let x = int(r, 1, 3), y = int(r, 2, 5); for (let n = 0; n < 6; n++) { v.push(x); [x, y] = [y, x + y]; } }
  const ans = v.pop()!, o = new Set([ans]); while (o.size < 4) { const z = ans + int(r, -6, 6); if (z > 0) o.add(z); } const opts = shuffle(r, [...o]); return { shown: v, opts, at: opts.indexOf(ans) }; }); };
/* 10 change: one square changes colour between two looks. */
export const changes = (s: string) => { const r = rng(s + ':change'); return [3, 4, 4, 5, 6, 7, 8, 9].map((n) => { const cells = shuffle(r, Array.from({ length: 16 }, (_, i) => i)).slice(0, n), col = cells.map(() => int(r, 0, 5)), at = int(r, 0, n - 1); return { cells, col, at, to: (col[at] + int(r, 1, 5)) % 6 }; }); };
/* 11 count: how many of one shape are in the crowd? Take your time; time counts too. */
export const crowds = (s: string) => { const r = rng(s + ':count'); return [[16, 5, 8], [22, 7, 11], [28, 8, 14], [34, 10, 17]].map(([n, a, b]) => { const k = int(r, a, b), want = int(r, 0, 2), kinds = shuffle(r, Array.from({ length: n }, (_, i) => (i < k ? want : (want + int(r, 1, 2)) % 3))); return { n, k, want, kinds, turn: kinds.map(() => int(r, 0, 89)), off: kinds.map(() => [int(r, -14, 14), int(r, -12, 12)]) }; }); };
/* 12 lines: which is longer? */
export const lines = (s: string) => { const r = rng(s + ':lines'); return Array.from({ length: 12 }, (_, i) => { const base = int(r, 300, 430), gap = 0.18 * 0.78 ** i + 0.012, long = int(r, 0, 1), L = [base, base]; L[long] = Math.round(base * (1 + gap)); return { long, L, dx: [int(r, -90, 90), int(r, -90, 90)], tilt: i > 5 ? [int(r, -24, 24), int(r, -24, 24)] : [0, 0] }; }); };
/* 13 angle */
export const angles = (s: string) => { const r = rng(s + ':angle'); return Array.from({ length: 5 }, () => ({ deg: int(r, 12, 168), turn: int(r, 0, 359) })); };
/* 14 rotate: same shape turned, or its mirror image? */
const SH = [[[0, 0], [0, 1], [0, 2], [1, 2], [1, 3]], [[0, 0], [1, 0], [1, 1], [1, 2], [0, 2], [1, 3]], [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [1, 3]], [[0, 0], [1, 0], [2, 0], [2, 1], [1, 2], [2, 2]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 2]]];
export const rotations = (s: string) => { const r = rng(s + ':rotate'); return Array.from({ length: 10 }, (_, i) => ({ shape: SH[int(r, 0, SH.length - 1)], turn: [90, 180, 270][int(r, 0, 2)] + (i > 4 ? [0, 45, -45][int(r, 0, 2)] : 0), mirror: int(r, 0, 1) })); };
/* 15 focus: which way does the middle arrow point? */
export const flankers = (s: string) => { const r = rng(s + ':focus'); return Array.from({ length: 12 }, () => ({ dir: int(r, 0, 1), side: int(r, 0, 1), wait: int(r, 500, 1300) })); };
/* 4 typing: our own sentences, so nobody has seen them before. */
export const PASSAGES: Record<string, string[]> = {
  en: ['The last bus had gone, so they walked home along the river and counted the lights on the far bank. Nobody spoke for a while. Then one of them remembered the cake in the fridge, and the pace picked up at once. By the bridge they were nearly running, coats open, laughing at nothing in particular.', 'Every town has a shop that sells one thing nobody needs and somehow stays open. Ours sells clocks. None of them agree, and the owner says that is the point. If you want to know the time, he tells you, look out of the window. If you want a clock, you have come to the right place.', 'She kept a list of small good things on the back of an old receipt: warm bread, an empty train, the sound of rain when you are already indoors. When the paper was full she folded it up, put it in her coat pocket and started again on the other side of the week.'],
  es: ['El último autobús ya se había ido, así que volvieron a casa andando junto al río y contaron las luces de la otra orilla. Nadie habló durante un rato. Luego alguien se acordó de la tarta que había en la nevera y todos apretaron el paso. Al llegar al puente ya casi corrían y se reían por nada.', 'En cada pueblo hay una tienda que vende algo que nadie necesita y que, no se sabe cómo, sigue abierta. La nuestra vende relojes. Ninguno marca la misma hora, y el dueño dice que esa es la gracia. Si quieres saber la hora, mira por la ventana. Si quieres un reloj, has venido al sitio perfecto.', 'Guardaba una lista de pequeñas cosas buenas en un recibo viejo: pan caliente, un tren vacío, el ruido de la lluvia cuando ya estás en casa. Cuando el papel se llenó, lo dobló, lo metió en el bolsillo del abrigo y empezó otra vez por el otro lado de la semana.'],
  pt: ['O último ônibus já tinha ido embora, então eles voltaram para casa a pé pela beira do rio e contaram as luzes da outra margem. Ninguém falou por um tempo. Depois alguém se lembrou do bolo na geladeira e todos apertaram o passo. Na ponte já estavam quase correndo e rindo de nada em especial.', 'Toda cidade tem uma loja que vende uma coisa de que ninguém precisa e que, de algum jeito, continua aberta. A nossa vende relógios. Nenhum deles concorda com o outro, e o dono diz que essa é a graça. Se você quer saber as horas, olhe pela janela. Se quer um relógio, veio ao lugar certo.', 'Ela guardava uma lista de pequenas coisas boas em um recibo velho: pão quente, um trem vazio, o barulho da chuva quando você já está em casa. Quando o papel ficou cheio, ela dobrou, colocou no bolso do casaco e começou de novo do outro lado da semana.'],
};
export const passage = (s: string, lang: string) => { const p = PASSAGES[lang] || PASSAGES.en; return p[Math.floor(rng(s + ':typing')() * p.length)]; };
/** Right characters in the right place. A slip doesn't throw off the rest: we realign at each space. */
export function typedRight(text: string, got: string) { const a = text.split(' '), b = got.split(' '); let n = 0; b.forEach((w, i) => { if (a[i] === undefined) return; for (let k = 0; k < w.length && k < a[i].length; k++) if (w[k] === a[i][k]) n++; if (i < b.length - 1 && w === a[i]) n++; }); return n; }

const list = (a: unknown, n: number, lo: number, hi: number, whole = true): a is number[] => Array.isArray(a) && a.length === n && a.every((x) => typeof x === 'number' && Number.isFinite(x) && x >= lo && x <= hi && (!whole || Number.isInteger(x)));
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
export function scoreMore(t: MoreId, s: string, d: any): Scored {
  const bad = (why = 'range'): Scored => ({ ok: false, why }), good = (score: number, minMs: number): Scored => ({ ok: true, score, minMs });
  const hits = (want: number[], hi: number, ms: number) => list(d.p, want.length, 0, hi) ? good(want.filter((w, i) => w === d.p[i]).length, want.length * ms) : bad();
  switch (t) {
    case 'colour': { const q = colours(s); if (!Array.isArray(d.p) || !d.p.length || d.p.length > q.length || !list(d.p, d.p.length, 0, 15)) return bad(); let n = 0; while (n < d.p.length && d.p[n] === q[n].odd) n++; return n === d.p.length ? (n === q.length ? good(n, n * 250) : bad('unfinished')) : d.p.length === n + 1 ? good(n, n * 250) : bad('extra'); }
    case 'search': return list(d.ms, 5, 150, 60000) && Number.isInteger(d.miss) && d.miss >= 0 && d.miss <= 40 ? good(Math.round(median(d.ms) + 500 * d.miss), sum(d.ms)) : bad();
    case 'track': { const q = tracks(s); if (!Array.isArray(d.p) || d.p.length !== 4 || !d.p.every((a: any, i: number) => list(a, q[i].want.length, 0, q[i].n - 1) && new Set(a).size === a.length)) return bad(); return good(sum(q.map((x, i) => x.want.filter((w) => d.p[i].includes(w)).length)), 4 * 4500); }
    case 'typing': { if (typeof d.text !== 'string' || d.text.length > 700 || !list([d.ms], 1, 29000, 32000, false) || !['en', 'es', 'pt'].includes(d.lang)) return bad(); return good(Math.round(typedRight(passage(s, d.lang), d.text) / 5 / (d.ms / 60000)), 29000); }
    case 'digits': { const q = digits(s); if (!Array.isArray(d.a) || !d.a.length || d.a.length > q.length || !d.a.every((x: any) => typeof x === 'string' && /^\d{0,24}$/.test(x))) return bad(); let n = 0; while (n < d.a.length && d.a[n] === q[n]) n++; if (n < d.a.length - 1) return bad('extra'); if (n === d.a.length && n < q.length) return bad('unfinished'); return good(n ? n + 3 : 0, n * 1500); }
    case 'edge': return hits(edges(s).map((x) => x.dir), 7, 800);
    case 'trace': { const f = wave(s), p = d.pts; if (!Array.isArray(p) || p.length < 20 || p.length > 400 || !p.every((q: any) => Array.isArray(q) && list(q, 2, 0, 1000, false))) return bad(); const xs = p.map((q: number[]) => q[0]); if (Math.min(...xs) > 130 || Math.max(...xs) < 870) return bad('unfinished'); const bins = Array.from({ length: 30 }, () => [] as number[]); p.forEach(([x, y]: number[]) => { if (x >= 100 && x < 900) bins[Math.floor((x - 100) / 26.67)]?.push(Math.abs(y - f(x))); }); const full = bins.filter((b) => b.length); if (full.length < 20) return bad('unfinished'); return good(Math.round((sum(bins.map((b) => (b.length ? sum(b) / b.length : 90))) / 30 / 640) * 1000) / 10, 700); }
    case 'maths': { const q = sums(s); if (!Array.isArray(d.a) || d.a.length > q.length || !list(d.a, d.a.length, 0, 9999) || !list([d.ms], 1, 44000, 48000, false)) return bad(); return good(d.a.filter((x: number, i: number) => x === q[i].a).length, 44000); }
    case 'pattern': return hits(patterns(s).map((x) => x.at), 3, 400);
    case 'change': return hits(changes(s).map((x) => x.at), 8, 1500);
    case 'count': { const q = crowds(s); return list(d.ms, 4, 500, 180000) && list(d.a, 4, 0, 99) ? good(Math.round(sum(d.ms) / 4 + 1000 * sum(q.map((x, i) => Math.abs(x.k - d.a[i])))), sum(d.ms)) : bad(); }
    case 'lines': return hits(lines(s).map((x) => x.long), 1, 250);
    case 'angle': { const q = angles(s); return list(d.g, 5, 0, 180) ? good(median(q.map((x, i) => Math.abs(x.deg - d.g[i]))), 5 * 500) : bad(); }
    case 'rotate': return hits(rotations(s).map((x) => x.mirror), 1, 300);
    case 'focus': { const q = flankers(s); if (!list(d.ms, 12, 90, 5000) || !list(d.p, 12, 0, 1)) return bad(); const right = d.ms.filter((_: number, i: number) => d.p[i] === q[i].dir); return good(right.length < 7 ? 3000 : Math.round(median(right) + 50 * (12 - right.length)), sum(q.map((x) => x.wait))); }
  }
}
export const MORE_TESTS: Record<MoreId, { lower: boolean; unit: number; cap: number }> = { colour: { lower: false, unit: 1, cap: 18 }, search: { lower: true, unit: 50, cap: 20000 }, track: { lower: false, unit: 1, cap: 12 }, typing: { lower: false, unit: 1, cap: 250 }, digits: { lower: false, unit: 1, cap: 20 }, edge: { lower: false, unit: 1, cap: 12 }, trace: { lower: true, unit: 0.1, cap: 15 }, maths: { lower: false, unit: 1, cap: 70 }, pattern: { lower: false, unit: 1, cap: 8 }, change: { lower: false, unit: 1, cap: 8 }, count: { lower: true, unit: 250, cap: 60000 }, lines: { lower: false, unit: 1, cap: 12 }, angle: { lower: true, unit: 1, cap: 90 }, rotate: { lower: false, unit: 1, cap: 10 }, focus: { lower: true, unit: 10, cap: 3000 } };
export const MORE_BANDS: Record<MoreId, number[]> = { colour: [14, 11, 8], search: [1200, 2200, 4000], track: [12, 10, 8], typing: [75, 50, 30], digits: [9, 7, 5], edge: [12, 10, 7], trace: [1, 2, 4], maths: [24, 16, 9], pattern: [8, 6, 4], change: [8, 6, 4], count: [5000, 8000, 14000], lines: [11, 10, 8], angle: [3, 7, 14], rotate: [10, 8, 6], focus: [420, 560, 800] };
