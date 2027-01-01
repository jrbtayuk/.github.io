/// <reference types="@cloudflare/workers-types" />
import { dayKey, editionNo, expById, EXPERIMENTS, experimentFor, firstRun, isPast, optionIds, REGIONS, sceneById, SETS, START_DAY, CONTENT_VERSION } from '../shared/content';
import { bucket, DEVICES, matchScore, percentile, RULES_VERSION, scoreRun, TEST_IDS, TestId, TESTS, validChoice } from '../shared/scoring';

export interface Env { DB: D1Database; SECRET: string; ADMIN_TOKEN?: string; ORIGINS: string; PREVIEW?: string }
type Site = { page(path: string, origin: string): { html: string; status: number } | null; asset(path: string): { body: string | Uint8Array; type: string } | null };
let site: Site | null = null;
export const setSite = (s: Site) => { site = s; };

const DAY = 86400000, WEEK = 7 * DAY;
class Fail extends Error { constructor(public status: number, public code: string) { super(code); } }
const enc = new TextEncoder();
const b64 = (b: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(b as ArrayBuffer))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const keys = new Map<string, Promise<CryptoKey>>();
async function mac(env: Env, s: string) {
  if (!env.SECRET || env.SECRET.length < 32) throw new Fail(500, 'config');
  let k = keys.get(env.SECRET); if (!k) keys.set(env.SECRET, (k = crypto.subtle.importKey('raw', enc.encode(env.SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])));
  return b64(await crypto.subtle.sign('HMAC', await k, enc.encode(s)));
}
const random = (n = 24) => b64(crypto.getRandomValues(new Uint8Array(n)));
function same(a: string, b: string) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }

/** Best-effort burst guard per isolate. Durable limits live in D1. */
const burst = new Map<string, { n: number; until: number }>();
function guard(k: string, max: number, now: number) {
  if (burst.size > 20000) burst.clear(); const b = burst.get(k);
  if (!b || b.until < now) { burst.set(k, { n: 1, until: now + 60000 }); return; } if (++b.n > max) throw new Fail(429, 'slow_down');
}
async function limit(env: Env, k: string, max: number, ms: number, now: number) {
  const r = await env.DB.prepare('INSERT INTO limits VALUES (?1,1,?2) ON CONFLICT(k) DO UPDATE SET n = CASE WHEN until < ?3 THEN 1 ELSE n + 1 END, until = CASE WHEN until < ?3 THEN ?2 ELSE until END RETURNING n').bind(k, now + ms, now).first<{ n: number }>();
  if (r && r.n > max) throw new Fail(429, 'slow_down');
}
const cache = new Map<string, { at: number; v: Promise<any> }>();
function cached<T>(k: string, ttl: number, now: number, f: () => Promise<T>): Promise<T> {
  const c = cache.get(k); if (c && now - c.at < ttl) return c.v; if (cache.size > 500) cache.clear();
  const v = f(); cache.set(k, { at: now, v }); v.catch(() => cache.delete(k)); return v;
}
export const _reset = () => { cache.clear(); burst.clear(); };

async function body(req: Request): Promise<any> {
  if (!(req.headers.get('content-type') || '').startsWith('application/json')) throw new Fail(415, 'json_only');
  const t = await req.text(); if (t.length > 16384) throw new Fail(413, 'too_big');
  try { const j = JSON.parse(t || '{}'); if (j && typeof j === 'object' && !Array.isArray(j)) return j; } catch { /* below */ } throw new Fail(400, 'bad_json');
}
/** Anonymous bearer session: random part + server signature. Only its keyed hash is ever stored. */
async function session(env: Env, req: Request, need = true): Promise<string> {
  const m = /^Bearer ([\w-]{32})\.([\w-]{43})$/.exec(req.headers.get('authorization') || '');
  if (m && same(await mac(env, 'session:' + m[1]), m[2])) return (await mac(env, 'sid:' + m[1])).slice(0, 32);
  if (need) throw new Fail(401, 'session'); return '';
}

/* ---- Same Brain ---- */
type MatchRow = { id: string; rounds: string; owner: string; guest: string | null; gen: number; revoked: number; created: number; expires: number; finished: number | null; version: number };
const inviteToken = (env: Env, id: string, gen: number) => mac(env, `invite:${id}:${gen}`);
const inviteHash = (env: Env, t: string) => mac(env, 'ih:' + t);
async function viewMatch(env: Env, m: MatchRow, sid: string, now: number) {
  const role = m.owner === sid ? 'a' : m.guest === sid ? 'b' : null; if (!role) throw new Fail(404, 'not_found');
  const ids: string[] = JSON.parse(m.rounds), out: any = { id: m.id, role, rounds: ids, version: m.version, expires: m.expires, joined: !!m.guest };
  const p = (await env.DB.prepare('SELECT role, choices FROM picks WHERE match_id = ?').bind(m.id).all<{ role: string; choices: string }>()).results;
  const get = (r: string) => { const q = p.find((x) => x.role === r); return q ? JSON.parse(q.choices) : null; };
  out.mine = get(role); out.partnerDone = !!get(role === 'a' ? 'b' : 'a');
  out.state = m.finished ? 'done' : m.revoked ? 'revoked' : m.expires < now ? 'expired' : m.guest ? 'joined' : 'open';
  // Choices leave the server only once both sides are locked.
  if (m.finished) { const a = get('a'), b = get('b'); out.theirs = role === 'a' ? b : a; out.result = matchScore(ids, a, b); }
  else if (role === 'a' && !m.guest && out.state === 'open') out.invite = await inviteToken(env, m.id, m.gen);
  return out;
}
const getMatch = (env: Env, id: string) => env.DB.prepare('SELECT * FROM matches WHERE id = ?').bind(id).first<MatchRow>();
function choices(ids: string[], c: unknown) {
  if (!Array.isArray(c) || c.length !== ids.length || !c.every((x, i) => validChoice(sceneById(ids[i])!, x))) throw new Fail(422, 'choices');
  return JSON.stringify(c.map((x: any) => (x.k === 'g' ? { k: 'g', i: x.i } : x.k === 'c' ? { k: 'c', id: x.id } : { k: 'p', x: Math.round(x.x * 10) / 10, y: Math.round(x.y * 10) / 10 })));
}

/* ---- Experiments ---- */
async function results(env: Env, id: string, now: number, fresh = false) {
  const run = async () => {
    const rows = (await env.DB.prepare('SELECT region, opt, n FROM tally WHERE exp = ?').bind(id).all<{ region: string; opt: string; n: number }>()).results;
    const counts: Record<string, number> = {}, reg: Record<string, Record<string, number>> = {}; let total = 0;
    for (const r of rows) if (r.region === '') { counts[r.opt] = r.n; total += r.n; } else (reg[r.region] ||= {})[r.opt] = r.n;
    // Regional groups under 100 are never sent, nor is the fact that they exist.
    const regions: typeof reg = {}; for (const k in reg) if (Object.values(reg[k]).reduce((a, b) => a + b, 0) >= 100) regions[k] = reg[k];
    return { total, counts, regions, at: now };
  };
  if (fresh) { const v = await run(); cache.set('x:' + id, { at: now, v: Promise.resolve(v) }); return v; }
  return cached('x:' + id, 20000, now, run);
}

/* ---- Beat Humanity ---- */
const seedFor = async (env: Env, test: string, day: string, issue: number) => (await mac(env, `seed:${RULES_VERSION}:${test}:${day}:${issue}`)).slice(0, 16);
async function stats(env: Env, test: TestId, device: string, now: number, fresh = false) {
  const days = Array.from({ length: 7 }, (_, i) => dayKey(now - i * DAY));
  const run = async () => {
    const rows = (await env.DB.prepare(`SELECT edition, bucket, n FROM hist WHERE edition IN (${days.map(() => '?').join()}) AND test = ? AND rules = ? AND device = ?`).bind(...days, test, RULES_VERSION, device).all<{ edition: string; bucket: number; n: number }>()).results;
    const by: Record<string, [number, number][]> = {}; for (const r of rows) (by[r.edition] ||= []).push([r.bucket, r.n]);
    return { at: now, by };
  };
  const k = `h:${test}:${device}:${days[0]}`; if (fresh) cache.delete(k); return cached(k, 20000, now, run);
}
async function standing(env: Env, test: TestId, day: string, device: string, score: number, now: number, fresh = false) {
  const s = await stats(env, test, device, now, fresh), h = s.by[day] || [], p = percentile(test, h, score);
  const history = Object.entries(s.by).map(([d, b]) => { const n = b.reduce((a, x) => a + x[1], 0); let c = 0, m = 0; for (const [k, q] of [...b].sort((x, y) => x[0] - y[0])) { c += q; if (c >= n / 2) { m = k; break; } } return { day: d, n, median: n >= 100 ? Math.round(m * TESTS[test].unit * 10) / 10 : null }; }).filter((x) => x.median !== null).sort((a, b) => (a.day < b.day ? -1 : 1));
  // Below 100 eligible results only the sample size is returned.
  return { n: p.n, pct: p.n >= 100 ? Math.round(p.pct!) : null, tied: p.n >= 100 ? p.tied : null, hist: p.n >= 100 ? h : null, history, at: s.at };
}

async function api(req: Request, env: Env, url: URL, now: number): Promise<unknown> {
  const path = url.pathname.slice(3), m = req.method, P = path.split('/').filter(Boolean);
  const ip = (await mac(env, `ip:${dayKey(now)}:${req.headers.get('cf-connecting-ip') || 'local'}`)).slice(0, 20); // rotates daily, never stored with a session
  guard(ip, 240, now);
  const today = dayKey(now);

  if (path === '/today' && m === 'GET') {
    const x = experimentFor(now), votes = await cached('today:' + today, 30000, now, async () => (await env.DB.prepare("SELECT n FROM metrics WHERE day = ? AND name = 'vote'").bind(today).first<{ n: number }>())?.n || 0);
    return { now, day: today, edition: editionNo(now), experiment: x.id, resets: Math.floor(now / DAY) * DAY + DAY, votesToday: votes >= 20 ? votes : null, content: CONTENT_VERSION };
  }
  if (path === '/session' && m === 'POST') { await body(req); await limit(env, 's:' + ip, 120, 3600000, now); const r = random(24); return { token: r + '.' + (await mac(env, 'session:' + r)) }; }

  if (P[0] === 'matches' || P[0] === 'invites') {
    const sid = await session(env, req);
    if (path === '/matches' && m === 'POST') {
      const b = await body(req), ids = SETS[b.set]; if (!ids || !/^[\w-]{8,40}$/.test(b.cid || '')) throw new Fail(422, 'set');
      const c = choices(ids, b.choices), old = await env.DB.prepare('SELECT * FROM matches WHERE owner = ? AND cid = ?').bind(sid, b.cid).first<MatchRow>();
      if (old) return viewMatch(env, old, sid, now); await limit(env, 'm:' + sid, 40, DAY, now);
      const id = random(12), h = await inviteHash(env, await inviteToken(env, id, 1));
      const r = await env.DB.batch([
        env.DB.prepare('INSERT INTO matches (id,cid,version,rounds,owner,invite,created,expires) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(owner,cid) DO NOTHING').bind(id, b.cid, CONTENT_VERSION, JSON.stringify(ids), sid, h, now, now + WEEK),
        env.DB.prepare("INSERT INTO picks SELECT id, 'a', ?, ? FROM matches WHERE id = ?").bind(c, now, id)]);
      const row = r[0].meta.changes ? await getMatch(env, id) : await env.DB.prepare('SELECT * FROM matches WHERE owner = ? AND cid = ?').bind(sid, b.cid).first<MatchRow>();
      return viewMatch(env, row!, sid, now);
    }
    if (P[0] === 'invites' && m === 'POST' && (P[1] === 'check' || P[1] === 'join')) {
      guard('i:' + sid, 30, now); const b = await body(req); if (typeof b.token !== 'string' || !/^[\w-]{43}$/.test(b.token)) throw new Fail(404, 'invalid');
      const h = await inviteHash(env, b.token), row = await env.DB.prepare('SELECT * FROM matches WHERE invite = ?').bind(h).first<MatchRow>();
      if (!row) throw new Fail(404, 'invalid'); if (row.guest === sid) return { state: 'mine', id: row.id };
      if (row.revoked) throw new Fail(410, 'revoked'); if (row.expires < now) throw new Fail(410, 'expired');
      if (row.owner === sid) throw new Fail(409, 'self'); if (row.guest) throw new Fail(409, 'taken');
      if (P[1] === 'check') return { state: 'open', rounds: JSON.parse(row.rounds).length, expires: row.expires };
      const u = await env.DB.prepare('UPDATE matches SET guest = ?1 WHERE id = ?2 AND guest IS NULL AND owner <> ?1 AND revoked = 0 AND expires >= ?3').bind(sid, row.id, now).run();
      if (!u.meta.changes) { const z = await getMatch(env, row.id); if (z?.guest !== sid) throw new Fail(409, 'taken'); }
      return viewMatch(env, (await getMatch(env, row.id))!, sid, now);
    }
    const row = P[1] && /^[\w-]{16}$/.test(P[1]) ? await getMatch(env, P[1]) : null; if (!row || (row.owner !== sid && row.guest !== sid)) throw new Fail(404, 'not_found');
    if (P.length === 2 && m === 'GET') return viewMatch(env, row, sid, now);
    if (P.length === 2 && m === 'DELETE') { await env.DB.batch([env.DB.prepare('DELETE FROM picks WHERE match_id = ?').bind(row.id), env.DB.prepare('DELETE FROM matches WHERE id = ?').bind(row.id)]); return { deleted: true }; }
    if (P[2] === 'revoke' && m === 'POST') { if (row.owner !== sid) throw new Fail(403, 'owner_only'); if (row.guest) throw new Fail(409, 'taken'); await env.DB.prepare('UPDATE matches SET revoked = 1 WHERE id = ? AND guest IS NULL').bind(row.id).run(); return viewMatch(env, (await getMatch(env, row.id))!, sid, now); }
    if (P[2] === 'picks' && m === 'POST') {
      if (row.guest !== sid) throw new Fail(409, 'locked'); if (!row.finished && row.expires < now) throw new Fail(410, 'expired');
      const c = choices(JSON.parse(row.rounds), (await body(req)).choices);
      // First lock wins; the match closes in the same transaction.
      await env.DB.batch([env.DB.prepare("INSERT INTO picks SELECT id,'b',?1,?2 FROM matches WHERE id = ?3 AND guest = ?4 ON CONFLICT DO NOTHING").bind(c, now, row.id, sid), env.DB.prepare('UPDATE matches SET finished = ?1 WHERE id = ?2 AND finished IS NULL AND (SELECT COUNT(*) FROM picks WHERE match_id = ?2) = 2').bind(now, row.id)]);
      return viewMatch(env, (await getMatch(env, row.id))!, sid, now);
    }
  }

  if (P[0] === 'attempts' && m === 'POST') {
    const sid = await session(env, req), b = await body(req), t = b.test as TestId; if (!TEST_IDS.includes(t)) throw new Fail(422, 'test');
    if (P[1] === 'state') {
      const r = await env.DB.prepare('SELECT done, score, device, issue FROM attempts WHERE session = ? AND edition = ? AND test = ?').bind(sid, today, t).first<any>();
      return { edition: today, done: !!r?.done, left: r ? 6 - r.issue : 6, ...(r?.done ? { score: r.score, device: r.device, ...(await standing(env, t, today, r.device, r.score, now)) } : {}) };
    }
    if (P.length === 1) {
      const id = random(12), r = await env.DB.prepare('INSERT INTO attempts (session,edition,test,id,rules,issued) VALUES (?1,?2,?3,?4,?5,?6) ON CONFLICT DO UPDATE SET id = ?4, issue = issue + 1, issued = ?6 WHERE done IS NULL AND issue < 6 RETURNING issue').bind(sid, today, t, id, RULES_VERSION, now).first<{ issue: number }>();
      if (!r) { const o = await env.DB.prepare('SELECT done FROM attempts WHERE session = ? AND edition = ? AND test = ?').bind(sid, today, t).first<any>(); throw new Fail(409, o?.done ? 'done' : 'restarts'); }
      return { id, edition: today, seed: await seedFor(env, t, today, r.issue), rules: RULES_VERSION, left: 6 - r.issue };
    }
    if (P[1] === 'finish') {
      if (!DEVICES.includes(b.device) || typeof b.id !== 'string') throw new Fail(422, 'device');
      const r = await env.DB.prepare('SELECT * FROM attempts WHERE id = ? AND session = ?').bind(b.id, sid).first<any>(); if (!r || r.test !== t) throw new Fail(404, 'not_found');
      if (r.done) return { score: r.score, device: r.device, duplicate: true, edition: r.edition, ...(await standing(env, t, r.edition, r.device, r.score, now)) };
      const s = scoreRun(t, await seedFor(env, t, r.edition, r.issue), b.data); if (!s.ok) throw new Fail(422, 'run_' + s.why);
      const took = now - r.issued; if (took < s.minMs - 3000 || took > 20 * 60000) throw new Fail(422, 'run_timing');
      const u = await env.DB.prepare('UPDATE attempts SET done = ?, score = ?, bucket = ?, device = ? WHERE id = ? AND done IS NULL').bind(now, s.score, bucket(t, s.score), b.device, b.id).run();
      if (!u.meta.changes) throw new Fail(409, 'done');
      return { score: s.score, device: b.device, edition: r.edition, ...(await standing(env, t, r.edition, b.device, s.score, now, true)) };
    }
  }

  if (P[0] === 'experiments') {
    const x = expById(P[1] || ''); if (!x) throw new Fail(404, 'not_found');
    if (P.length === 2 && m === 'GET') {
      const sid = await session(env, req, false), v = sid ? await env.DB.prepare('SELECT opt, region FROM votes WHERE exp = ? AND session = ?').bind(x.id, sid).first<any>() : null;
      const open = !!v || isPast(x, now);
      return { id: x.id, scheduled: firstRun(x), voted: v?.opt || null, region: v?.region || null, results: open ? await results(env, x.id, now) : null };
    }
    if (m === 'POST' && P[2] === 'vote') {
      const sid = await session(env, req), b = await body(req); if (x.status !== 'live') throw new Fail(410, 'retired');
      if (firstRun(x) > today && x !== experimentFor(now)) throw new Fail(403, 'not_open'); if (!optionIds(x).includes(b.option)) throw new Fail(422, 'option');
      const r = await env.DB.prepare('INSERT INTO votes VALUES (?,?,?,NULL,?) ON CONFLICT DO NOTHING').bind(x.id, sid, b.option, now).run();
      const v = await env.DB.prepare('SELECT opt, region FROM votes WHERE exp = ? AND session = ?').bind(x.id, sid).first<any>();
      return { id: x.id, duplicate: !r.meta.changes, voted: v.opt, region: v.region, results: await results(env, x.id, now, !!r.meta.changes) };
    }
    if (m === 'POST' && P[2] === 'region') {
      const sid = await session(env, req), b = await body(req); if (!REGIONS.includes(b.region)) throw new Fail(422, 'region');
      await env.DB.prepare('UPDATE votes SET region = ? WHERE exp = ? AND session = ? AND region IS NULL').bind(b.region, x.id, sid).run();
      const v = await env.DB.prepare('SELECT opt, region FROM votes WHERE exp = ? AND session = ?').bind(x.id, sid).first<any>(); if (!v) throw new Fail(409, 'vote_first');
      return { id: x.id, voted: v.opt, region: v.region, results: await results(env, x.id, now, true) };
    }
  }
  if (path === '/me' && m === 'DELETE') {
    const sid = await session(env, req); // aggregates keep their anonymous totals
    await env.DB.batch([env.DB.prepare('DELETE FROM picks WHERE match_id IN (SELECT id FROM matches WHERE owner = ?1 OR guest = ?1)').bind(sid), env.DB.prepare('DELETE FROM matches WHERE owner = ?1 OR guest = ?1').bind(sid), env.DB.prepare('DELETE FROM attempts WHERE session = ?').bind(sid), env.DB.prepare('DELETE FROM votes WHERE session = ?').bind(sid)]); return { deleted: true };
  }
  if (path === '/admin/stats' && m === 'GET') {
    const t = (req.headers.get('authorization') || '').replace(/^Bearer /, ''); if (!env.ADMIN_TOKEN || env.ADMIN_TOKEN.length < 24 || !same(t, env.ADMIN_TOKEN)) throw new Fail(401, 'admin');
    const since = dayKey(now - 30 * DAY);
    return { start: START_DAY, today: experimentFor(now).id, schedule: EXPERIMENTS.map((x) => ({ id: x.id, day: firstRun(x), status: x.status })), metrics: (await env.DB.prepare('SELECT * FROM metrics WHERE day >= ? ORDER BY day DESC, name').bind(since).all()).results, votes: (await env.DB.prepare("SELECT exp, SUM(n) AS n FROM tally WHERE region = '' GROUP BY exp").all()).results };
  }
  throw new Fail(404, 'not_found');
}

/** Retention: see docs/PRIVACY.md. */
export async function purge(env: Env, now: number) {
  const q = (s: string, ...a: unknown[]) => env.DB.prepare(s).bind(...a);
  await env.DB.batch([
    q('DELETE FROM picks WHERE match_id IN (SELECT id FROM matches WHERE (finished IS NULL AND expires < ?1) OR expires < ?2)', now - DAY, now - 30 * DAY),
    q('DELETE FROM matches WHERE (finished IS NULL AND expires < ?1) OR expires < ?2', now - DAY, now - 30 * DAY),
    q('DELETE FROM attempts WHERE edition < ?', dayKey(now - 30 * DAY)), q('DELETE FROM limits WHERE until < ?', now), q('DELETE FROM votes WHERE at < ?', now - 400 * DAY)]);
}

const SEC = { 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin' };
export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url), origin = req.headers.get('origin'), allowed = env.ORIGINS.split(',').map((s) => s.trim());
    if (url.pathname.startsWith('/v1/')) {
      const ok = !origin || allowed.includes(origin) || (env.PREVIEW === '1' && origin === url.origin);
      const h: Record<string, string> = { ...SEC, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', vary: 'Origin', 'x-robots-tag': 'noindex', ...(ok && origin ? { 'access-control-allow-origin': origin, 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, DELETE', 'access-control-max-age': '86400' } : {}) };
      const send = (s: number, v: unknown) => new Response(JSON.stringify(v), { status: s, headers: h });
      if (!ok || (req.method !== 'GET' && !origin && req.method !== 'OPTIONS')) return send(403, { error: 'origin' });
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
      try { return send(200, await api(req, env, url, Date.now())); }
      catch (e) { if (e instanceof Fail) return send(e.status, { error: e.code }); console.error('unhandled', url.pathname.split('/')[2], (e as Error).name, (e as Error).message); return send(503, { error: 'unavailable' }); }
    }
    if (env.PREVIEW === '1' && site && (req.method === 'GET' || req.method === 'HEAD')) {
      if (url.pathname === '/') return Response.redirect(url.origin + '/humanity', 302);
      if (url.pathname === '/robots.txt') return new Response('User-agent: *\nDisallow: /\n');
      const a = site.asset(url.pathname); if (a) return new Response(a.body as BodyInit, { headers: { ...SEC, 'content-type': a.type, 'cache-control': 'public, max-age=300' } });
      const p = site.page(url.pathname.replace(/\/+$/, ''), url.origin); if (p) return new Response(p.html, { status: p.status, headers: { ...SEC, 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex, nofollow', 'cache-control': 'no-cache' } });
    }
    return new Response('Not found', { status: 404, headers: SEC });
  },
  async scheduled(_: unknown, env: Env) { await purge(env, Date.now()); },
};
