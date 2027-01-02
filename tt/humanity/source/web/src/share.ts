import { alt, cfg, h, lang, note, say, t, track } from './core';
import { COLORS, mascot } from './art';
type Share = { kind: string; text: string; path: string; i: 0 | 1 | 2; big: string; line: string; grid?: string; title?: string; inv?: string };
const url = (p: string) => cfg.base + p + (lang !== 'en' ? (p.includes('?') ? '&' : '?') + 'lang=' + lang : '');
export async function copy(text: string, box: HTMLElement) {
  try { await navigator.clipboard.writeText(text); box.replaceChildren(h('p', { class: 'hm-note' }, '✓ ' + t('copied'))); say(t('copied')); return true; }
  catch { const i = h('textarea', { readonly: true, rows: 3, 'aria-label': t('copyFail'), style: 'width:100%;min-height:72px;padding:10px;font:inherit;font-size:16px;border:1.7px solid var(--k);border-radius:12px' }, text) as HTMLTextAreaElement; box.replaceChildren(note(t('copyFail')), i); i.select(); return false; }
}
const image = (svg: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
function wrap(c: CanvasRenderingContext2D, text: string, x: number, y: number, w: number, size: number, lh: number, max = 4) {
  c.font = `700 ${size}px "HM Sans","Noto Sans",system-ui,sans-serif`; const sp = text.includes(' '), parts = sp ? text.split(' ') : [...text], lines: string[] = []; let l = '';
  for (const p of parts) { const n = l ? l + (sp ? ' ' : '') + p : p; if (c.measureText(n).width > w && l) { lines.push(l); l = p; } else l = n; } lines.push(l);
  if ((lines.length > max || lines.some((q) => c.measureText(q).width > w)) && size > 30) return wrap(c, text, x, y, w, size - 6, lh * ((size - 6) / size), max);
  lines.forEach((q, i) => c.fillText(q, x, y + i * lh)); return y + lines.length * lh;
}
/** Draws the card from public facts only: a score, a title and the domain. No picks, tokens or ids. */
export type Size = 'story' | 'feed' | 'wide';
export async function drawCard(s: Share, size: Size): Promise<Blob> {
  const story = size !== 'wide', F = size === 'feed', W = story ? 1080 : 1200, H = F ? 1350 : story ? 1920 : 630, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d')!;
  try { await document.fonts.load('700 60px "HM Sans"'); } catch { /* system font */ }
  const art = await image(mascot(s.i, 'width="930" height="480"')); c.direction = lang === 'ar' ? 'rtl' : 'ltr';
  c.fillStyle = '#FAF8F2'; c.fillRect(0, 0, W, H); c.fillStyle = COLORS[s.i]; c.strokeStyle = '#191920'; c.lineWidth = 5;
  c.beginPath(); const m = story ? 60 : 32; c.roundRect(m, F ? 150 : story ? 210 : m, W - 2 * m, F ? 1060 : story ? 1350 : H - 2 * m - 62, story ? 60 : 40); c.fill(); c.stroke();
  c.fillStyle = '#191920'; c.textBaseline = 'alphabetic'; const title = s.title || t(['same', 'beat', 'exp'][s.i]), inv = s.inv || t('inv_' + ['same', 'beat', 'exp'][s.i]);
  if (F) {
    c.textAlign = 'center'; wrap(c, 'Humanity', W / 2, 108, 800, 66, 70, 1); c.drawImage(art, 230, 185, 620, 320); wrap(c, title, W / 2, 580, 840, 52, 60, 1);
    const y = wrap(c, s.big, W / 2, 755, 860, s.big.length > 14 ? 88 : 150, s.big.length > 14 ? 94 : 154, 2); wrap(c, inv, W / 2, wrap(c, s.line, W / 2, Math.max(y + 10, 880), 820, 44, 56, 3) + 24, 820, 44, 56, 2); wrap(c, 'taylortailored.co.uk/humanity', W / 2, 1292, 960, 48, 56, 1);
  } else if (story) {
    c.textAlign = 'center'; wrap(c, 'Humanity', W / 2, 140, 800, 76, 80, 1); c.drawImage(art, 130, 290, 820, 423); wrap(c, title, W / 2, 830, 840, 62, 70, 1);
    const y = wrap(c, s.big, W / 2, 1030, 860, s.big.length > 14 ? 104 : 170, s.big.length > 14 ? 112 : 176, 2); wrap(c, inv, W / 2, wrap(c, s.line, W / 2, Math.max(y + 20, 1180), 820, 50, 64, 4) + 30, 820, 50, 64, 2); wrap(c, 'taylortailored.co.uk/humanity', W / 2, 1700, 960, 52, 60, 1);
  } else {
    const x = lang === 'ar' ? 720 : 80; c.textAlign = lang === 'ar' ? 'right' : 'left'; c.drawImage(art, lang === 'ar' ? 60 : 690, 120, 460, 237); wrap(c, title, x, 110, 560, 42, 50, 1);
    const y = wrap(c, s.big, x, 235, 600, s.big.length > 14 ? 70 : 116, s.big.length > 14 ? 76 : 120, 2); wrap(c, inv, x, Math.max(wrap(c, s.line, x, Math.max(y + 10, 330), 600, 36, 46, 3) + 8, 440), 1000, 36, 46, 1); wrap(c, 'taylortailored.co.uk/humanity', x, 594, 900, 34, 40, 1);
  }
  return new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error('canvas'))), 'image/png'));
}
export function shareBox(s: Share): HTMLElement {
  const out = h('div', { class: 'hm-full', 'aria-live': 'polite' }), msg = s.text + (s.grid ? '\n' + s.grid : ''), full = msg + '\n' + url(s.path); let file: File | null = null;
  const save = async (size: Size) => { try { const b = await drawCard(s, size), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `humanity-${s.kind}-${size}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); out.replaceChildren(note('✓ ' + t('saved'))); track('share_intent', { hm_method: size + '_image' }); } catch { out.replaceChildren(note(t('unavailable'))); } };
  const kids: HTMLElement[] = [];
  if (typeof navigator.share === 'function') {
    setTimeout(() => drawCard(s, 'story').then((b) => { file = new File([b], 'humanity.png', { type: 'image/png' }); }).catch(() => {}), 400);
    kids.push(alt(t('share'), async () => { track('share_intent', { hm_method: 'native' }); const d: ShareData = { text: msg, url: url(s.path) }; if (file && navigator.canShare?.({ files: [file] })) d.files = [file]; try { await navigator.share(d); } catch (e) { if ((e as Error).name !== 'AbortError') copy(full, out); } }));
  }
  kids.push(alt(t('copy'), async () => { if (await copy(full, out)) track('copy_confirmed', { hm_kind: s.kind }); }), h('a', { class: 'hm-alt', href: 'https://wa.me/?text=' + encodeURIComponent(full), target: '_blank', rel: 'noopener noreferrer', onclick: () => track('share_intent', { hm_method: 'whatsapp' }) }, t('whatsapp')), alt(t('story'), () => save('story')), alt(t('feed'), () => save('feed')), alt(t('card'), () => save('wide')));
  return h('div', { class: 'hm-full' }, s.grid && s.kind !== 'day' ? h('p', { class: 'hm-sq', 'aria-hidden': 'true' }, s.grid.split(' ')[0]) : null, h('div', { class: 'hm-acts hm-share', role: 'group', 'aria-label': t('shareRes') }, ...kids), out);
}
