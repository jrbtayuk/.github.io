// Isolated, ad-free local staging: the real worker, real SQL, in-memory database.
import { Miniflare } from 'miniflare'; import { readFileSync } from 'node:fs';
export async function serve(port = 8787, extra = {}) {
  const mf = new Miniflare({ port, modules: true, script: readFileSync('dist/worker/preview.js', 'utf8'), compatibilityDate: '2026-08-01', d1Databases: ['DB'], bindings: { SECRET: 'e2e-secret-e2e-secret-e2e-secret-e2e', ADMIN_TOKEN: 'e2e-admin-e2e-admin-e2e-admin', ORIGINS: 'https://www.taylortailored.co.uk', PREVIEW: '1', ...extra } });
  const db = await mf.getD1Database('DB'); for (const l of readFileSync('worker/schema.sql', 'utf8').split('\n')) if (l && !l.startsWith('--')) await db.prepare(l).run(); await mf.ready; return { mf, db, url: `http://127.0.0.1:${port}` };
}
if (process.argv[1].endsWith('server.mjs')) { const s = await serve(+(process.argv[2] || 8787)); console.log('ready', s.url); }
