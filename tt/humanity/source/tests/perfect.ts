import * as M from '../shared/more';
/** A flawless run of each newer test, built from the seed the way the page builds it. */
export function perfect(t: M.MoreId, s: string, lang = 'en'): any {
  switch (t) {
    case 'colour': return { p: M.colours(s).map((q) => q.odd) }; case 'search': return { ms: [800, 900, 1000, 1100, 1200], miss: 0 };
    case 'track': return { p: M.tracks(s).map((q) => q.want) }; case 'typing': return { text: M.passage(s, lang).slice(0, 200), ms: 30000, lang };
    case 'digits': return { a: [...M.digits(s).slice(0, 5), '1'] }; case 'edge': return { p: M.edges(s).map((q) => q.dir) };
    case 'trace': { const f = M.wave(s); return { pts: Array.from({ length: 161 }, (_, i) => [100 + i * 5, f(100 + i * 5)]) }; }
    case 'maths': return { a: M.sums(s).slice(0, 20).map((q) => q.a), ms: 45000 }; case 'pattern': return { p: M.patterns(s).map((q) => q.at) }; case 'change': return { p: M.changes(s).map((q) => q.at) };
    case 'count': return { ms: [3000, 3000, 3000, 3000], a: M.crowds(s).map((q) => q.k) }; case 'lines': return { p: M.lines(s).map((q) => q.long) }; case 'angle': return { g: M.angles(s).map((q) => q.deg) };
    case 'rotate': return { p: M.rotations(s).map((q) => q.mirror) }; case 'focus': return { ms: Array(12).fill(400), p: M.flankers(s).map((q) => q.dir) };
  }
}
export const TOP: Record<M.MoreId, number> = { colour: 18, search: 1000, track: 12, typing: 80, digits: 8, edge: 12, trace: 0, maths: 20, pattern: 8, change: 8, count: 3000, lines: 12, angle: 0, rotate: 10, focus: 400 };
