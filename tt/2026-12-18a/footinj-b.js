/* Taylor Tailored footinj-b, moved from Squarespace sitewide footer code injection on 2026-12-18a. Edit here (repo jrbtayuk/.github.io), not in Squarespace. */
/* ---- TT LISTEN 2026-12-05 START ---- */
try{

(() => {
  'use strict';
  if (window.__ttListen) return; window.__ttListen = 1;
  const L = {
    page: '/podcast',
    apple: 'https://podcasts.apple.com/gb/podcast/taylor-tailored/id6790565923',
    spotify: 'https://open.spotify.com/show/6kFK32WAaIXrRrANMu5RmO',
    youtube: 'https://www.youtube.com/@TaylorTailored?sub_confirmation=1'
  };
  window.TT_LISTEN = L;
  const ico = {
    apple: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/></svg>',
    spotify: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M7 9.5c3.5-1 7-.6 10 1M7.5 13c3-.8 5.8-.4 8.3.9M8 16.3c2.3-.6 4.4-.3 6.3.7"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>'
  };
  const android = /Android/.test(navigator.userAgent);
  function order() { return android ? ['spotify','apple','youtube'] : ['apple','spotify','youtube']; }
  const lab = { apple: ['Apple Podcasts','Follow free'], spotify: ['Spotify','Follow free'], youtube: ['YouTube','Subscribe'] };
  function track(where, dest) {
    try { if (window.gtag) gtag('event', 'podcast_click', { tt_where: where, tt_dest: dest }); } catch (e) {}
  }
  function buttons(where) {
    return '<div class="tt-lc__b">' + order().map(k =>
      '<a href="' + L[k] + '" target="_blank" rel="noopener" data-tt-pod="' + k + '" data-tt-where="' + where + '">' +
      ico[k] + '<span>' + lab[k][0] + '<small>' + lab[k][1] + '</small></span></a>').join('') + '</div>';
  }
  window.TT_LISTEN_BUTTONS = buttons;
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[data-tt-pod]');
    if (a) track(a.dataset.ttWhere || 'site', a.dataset.ttPod);
  }, true);

  /* 1. Point existing header / menu / homepage "Listen" links at the podcast page */
  function repoint() {
    document.querySelectorAll('a[href*="open.spotify.com/show/6kFK32WAaIXrRrANMu5RmO"]').forEach(a => {
      if (a.closest('footer, .tt-lc, .ttp') || /spotify/i.test(a.textContent) || a.querySelector('img')) return;
      if (a.getAttribute('href') !== L.page) {
        a.setAttribute('href', L.page); a.removeAttribute('target'); a.setAttribute('data-tt-pod', 'page');
        a.setAttribute('data-tt-where', a.closest('header') ? 'header' : 'home');
      }
    });
  }

  /* 1b. Podcast promo cards in feeds (tt-promo--pod): point at the podcast page and name all three apps */
  function promos() {
    document.querySelectorAll('.tt-promo--pod:not([data-tt-l])').forEach(p => {
      p.setAttribute('data-tt-l', '1');
      p.querySelectorAll('a').forEach(a => {
        if (/open\.spotify\.com\/show/.test(a.href)) {
          a.setAttribute('href', L.page); a.removeAttribute('target');
          a.setAttribute('data-tt-pod', 'page'); a.setAttribute('data-tt-where', 'promo');
          if (/listen on spotify/i.test(a.textContent)) a.textContent = 'Listen free';
        }
      });
      const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) {
        const n = w.currentNode;
        if (/ on Spotify\.\s*$/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/ on Spotify\.\s*$/, ' on Apple Podcasts, Spotify and YouTube.');
      }
    });
  }

  /* 2. Footer: add Podcast to the footer links, Apple Podcasts to the Follow row */
  function footer() {
    const f = document.querySelector('footer'); if (!f || f.dataset.ttListen) return;
    const sp = [...f.querySelectorAll('a')].find(a => /open\.spotify\.com\/show/.test(a.href));
    if (sp && !f.querySelector('a[href*="podcasts.apple.com"]')) {
      const ap = document.createElement('a');
      ap.href = L.apple; ap.textContent = 'Apple Podcasts'; ap.target = '_blank'; ap.rel = 'noopener';
      ap.dataset.ttPod = 'apple'; ap.dataset.ttWhere = 'footer';
      sp.before(ap, document.createTextNode(' · '));
    }
    const nl = [...f.querySelectorAll('a')].find(a => a.getAttribute('href') === '/newsletter');
    if (nl && !f.querySelector('a[href="/podcast"]')) {
      const pa = document.createElement('a');
      pa.href = L.page; pa.textContent = 'Podcast'; pa.dataset.ttPod = 'page'; pa.dataset.ttWhere = 'footer';
      const sep = nl.previousSibling && nl.previousSibling.nodeType === 3 ? nl.previousSibling.textContent : ' · ';
      nl.after(document.createTextNode(sep.trim() ? sep : ' · '), pa);
    }
    f.dataset.ttListen = '1';
  }

  /* 3. Article end card, after Sources (or Read next), only below the reader's viewport (no layout shift) */
  function card() {
    const body = document.querySelector('.blog-item-content'); if (!body || document.querySelector('.tt-lc')) return true;
    if (location.pathname.indexOf('/podcast') === 0) return true;
    const anchor = body.querySelector('.tt-sources') || body.querySelector('.tt-rn');
    if (!anchor) return false;
    const r = anchor.getBoundingClientRect();
    if (r.bottom < innerHeight + 120) return 'skip';
    const el = document.createElement('aside');
    el.className = 'tt-lc'; el.setAttribute('aria-label', 'Listen to the Taylor Tailored podcast');
    el.innerHTML = '<div class="tt-lc__k">The Taylor Tailored podcast</div><div class="tt-lc__t">Prefer to listen?</div>' +
      '<div class="tt-lc__s">Our stories, explained in audio episodes. Follow free and listen on the commute, at the gym or wherever you are.</div>' +
      buttons('article') + '<a class="tt-lc__all" href="' + L.page + '" data-tt-pod="page" data-tt-where="article">All episodes and ways to listen →</a>';
    anchor.after(el);
    return true;
  }

  function run() {
    repoint(); footer();
    let n = 0;
    const t = setInterval(() => {
      repoint(); footer();
      const c = card();
      if (c === true || c === 'skip' || ++n > 20) clearInterval(t);
    }, 400);
    let q = 0;
    const tick = () => { q = 0; repoint(); promos(); };
    promos();
    new MutationObserver(() => { if (!q) q = setTimeout(tick, 300); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
})();

}catch(e){try{console.error("[tt footinj-b] script 1 failed",e)}catch(_){}}
/* ---- TT GAME STATS 2026-12-06 START: "How everyone did" for the Timeline game (/history, /games, /games/timeline). Reads tttl ---- */
try{

(function(){
  if (window.__ttgs) return; window.__ttgs = 1;
  if (/[?&]ttgs=0/.test(location.search)) return;
  var path = location.pathname.replace(/\/+$/, '') || '/';
  if (!/^\/(history|games|games\/timeline)$/.test(path)) return;
  var API = 'https://ttdm-stats.james-822.workers.dev', MINN = 1, LAUNCH = Date.UTC(2026, 11, 6) / 864e5, cache = {};
  function ds(n){ return new Date((LAUNCH + n - 1) * 864e5).toISOString().slice(0, 10); }
  function ls(k, v){ try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function key(){ var k = ls('ttdm:k'); if (!k || k.length < 16) { k = ''; var a = new Uint8Array(12); try { crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < 12; i++) a[i] = Math.random() * 256 | 0; } for (var j = 0; j < 12; j++) k += ('0' + a[j].toString(16)).slice(-2); ls('ttdm:k', k); } return k; }
  function rec(arc, d){ try { var o = JSON.parse(ls(arc ? 'tttl:arc:v1' : 'tttl:v1')); return o && o.days && o.days[d]; } catch (e) { return null; } }
  function el(t, c, txt){ var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }
  function draw(box, j, mine){
    box.textContent = ''; box.appendChild(el('h3', '', 'How everyone did'));
    if (!j) { box.appendChild(el('p', 'n', 'Player results are unavailable right now.')); return; }
    if (j.total < MINN) { box.appendChild(el('p', 'n', 'No results yet. Yours will be the first.')); return; }
    var ol = el('ol'); [1, 2, 3, 0].forEach(function(b){
      var pc = Math.round(100 * (j.dist[b] || 0) / j.total), li = el('li', b === mine ? 'me' : '');
      li.appendChild(el('span', 'k', b ? 'Attempt ' + b : 'Not solved'));
      var bar = el('span', 'b'), i = el('i'); i.style.width = Math.max(2, pc) + '%'; bar.appendChild(i); li.appendChild(bar);
      li.appendChild(el('span', 'p', pc + '%' + (b === mine ? ' • you' : ''))); ol.appendChild(li);
    });
    box.appendChild(ol);
    box.appendChild(el('p', 'n', Math.round(100 * (j.total - j.dist[0]) / j.total) + '% of ' + j.total.toLocaleString('en-GB') + (j.total === 1 ? ' player put' : ' players put') + ' the events in order. Results are counted anonymously.'));
  }
  function get(n, cb){ var c = cache[n]; if (c && Date.now() - c.t < 60000) return cb(c.j);
    fetch(API + '/s?g=tl&p=' + n, {credentials: 'omit'}).then(function(r){ return r.ok ? r.json() : null; })
      .then(function(j){ if (j && j.p === n) cache[n] = {t: Date.now(), j: j}; cb(j); }).catch(function(){ cb(null); }); }
  function send(n, b, cb){ if (ls('ttgs:tl:' + n) === '1') return cb(false); ls('ttgs:tl:' + n, '1');
    fetch(API + '/r', {method: 'POST', headers: {'Content-Type': 'application/json'}, credentials: 'omit', keepalive: true, body: JSON.stringify({g: 'tl', p: n, b: b, k: key()})})
      .then(function(r){ return r.ok ? r.json() : null; }).then(function(j){ if (j && j.p === n) cache[n] = {t: Date.now(), j: j}; cb(true); }).catch(function(){ cb(true); }); }
  function process(m){
    var res = m.querySelector('.tttl-res'); if (!res || m.querySelector('.ttgs')) return;
    var numEl = m.querySelector('.tttl-num'), n = parseInt(((numEl && numEl.textContent) || '').replace(/\D/g, ''), 10); if (!(n > 0)) return;
    var arc = !!m.querySelector('.tttl-banner'), r = rec(arc, ds(n)), mine = r && r.done ? (r.win ? (r.a | 0) : 0) : -1;
    var box = el('div', 'ttgs'); box.setAttribute('aria-live', 'polite'); box.appendChild(el('h3', '', 'How everyone did')); box.appendChild(el('p', 'n', 'Loading results…'));
    res.parentNode.insertBefore(box, res.nextSibling);
    function show(){ get(n, function(j){ if (document.contains(box)) draw(box, j, mine); }); }
    if (!arc && r && r.done && mine >= 0 && mine <= 3) send(n, mine, show); else show();
  }
  var q = 0; function scan(){ q = 0; try { [].forEach.call(document.querySelectorAll('.tttl'), process); } catch (e) {} }
  function boot(){ scan(); new MutationObserver(function(){ if (!q) q = requestAnimationFrame(scan); }).observe(document.body, {childList: true, subtree: true}); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

}catch(e){try{console.error("[tt footinj-b] script 2 failed",e)}catch(_){}}
/* ---- TT GAME ANSWERS 2026-12-06 START: sends one GA4 "game_answer" event per answer for Timeline, Fact or Fiction, World Expl ---- */
try{

(function(){
  if (window.__ttga || /[?&]ttga=0/.test(location.search)) return; window.__ttga = 1;
  var path = location.pathname.replace(/\/+$/, '') || '/';
  if (!/^\/(|history|science|geopolitics|games(\/[a-z-]+)?)$/.test(path)) return;
  var LAUNCH = Date.UTC(2026, 11, 6) / 864e5;
  function num(d){ var a = String(d).split('-'); return Math.round(Date.UTC(+a[0], a[1] - 1, +a[2]) / 864e5 - LAUNCH) + 1; }
  function cut(s, n){ s = String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function send(p){ try { if (typeof window.gtag !== 'function') return; p.page_location = location.href.split('#')[0]; window.gtag('event', 'game_answer', p); } catch (e) {} }
  function parse(v){ try { return JSON.parse(v); } catch (e) { return null; } }
  var GAMES = {
    'tttl:v1': 'Timeline', 'tttl:arc:v1': 'Timeline',
    'ttff:v1': 'Fact or Fiction', 'ttff:arc:v1': 'Fact or Fiction',
    'ttwe:v1': 'World Explorer', 'ttwe:arc:v1': 'World Explorer',
    'ttdq:v2': 'Daily Quiz'
  };
  var snap = {};
  function read(k){ try { return parse(localStorage.getItem(k)); } catch (e) { return null; } }
  Object.keys(GAMES).forEach(function(k){ snap[k] = read(k); });
  function dayRec(o, d){ return o && o.days && o.days[d]; }
  function diff(k, before, after){
    var game = GAMES[k], arc = /:arc:/.test(k) ? 1 : 0;
    if (k === 'ttdq:v2') {
      if (!after || !after.ans || !after.qs) return;
      var prevN = before && before.d === after.d && before.ans ? before.ans.length : 0;
      for (var i = prevN; i < after.ans.length; i++) {
        var q = after.qs[i] || {}, a = after.ans[i] || {};
        send({game: game, puzzle_id: after.d, puzzle_date: after.d, answer_number: i + 1, answer: cut((q.opts || [])[a.k], 100), answer_correct: a.ok ? 1 : 0, question: cut(q.t === 'f' ? (q.pre || '') + ' ___ ' + (q.post || '') : (q.s || q.ti || ''), 100), archive: 0});
      }
      return;
    }
    if (!after || !after.days) return;
    Object.keys(after.days).forEach(function(d){
      var r = after.days[d] || {}, p = dayRec(before, d) || {}, n = num(d), base = {game: game, puzzle_id: n, puzzle_date: d, archive: arc};
      if (game === 'Fact or Fiction') {
        var P = (window.__TTFF_P || [])[n - 1], aa = r.a || [], pa = (p.a || []).length;
        for (var j = pa; j < aa.length; j++) {
          var q2 = P && P.q && P.q[j];
          send(Object.assign({}, base, {answer_number: j + 1, answer: aa[j] ? 'Fact' : 'Fiction', answer_correct: q2 ? (aa[j] === q2[1] ? 1 : 0) : '', question: q2 ? cut(q2[0], 100) : ''}));
        }
      } else if (game === 'World Explorer') {
        var g = r.g || [], pg = (p.g || []).length;
        for (var x = pg; x < g.length; x++) send(Object.assign({}, base, {answer_number: x + 1, answer: cut(g[x], 100), answer_correct: 0}));
        if (r.done && r.win && !p.done) { var W = (window.__TTWE_P || [])[n - 1]; send(Object.assign({}, base, {answer_number: g.length + 1, answer: cut(W ? W.nm : 'correct country', 100), answer_correct: 1})); }
      } else if (game === 'Timeline') {
        var ho = r.ho || [], ph = (p.ho || []).length;
        for (var y = ph; y < ho.length; y++) {
          var order = String(ho[y] || '').replace(/\D/g, '').split(''), ok = (r.h && r.h[y]) || [], right = ok.filter(Boolean).length;
          var ranks = order.map(function(ix){ return +ix + 1; });
          send(Object.assign({}, base, {answer_number: y + 1, answer: cut('Order ' + ranks.join('-') + ' (' + right + '/5 in place)', 100), answer_correct: right === 5 ? 1 : 0}));
        }
      }
    });
  }
  var orig = Storage.prototype.setItem;
  Storage.prototype.setItem = function(k, v){
    var r = orig.apply(this, arguments);
    try { if (this === window.localStorage && Object.prototype.hasOwnProperty.call(GAMES, k)) { var after = parse(v); diff(k, snap[k], after); snap[k] = after; } } catch (e) {}
    return r;
  };
})();

}catch(e){try{console.error("[tt footinj-b] script 3 failed",e)}catch(_){}}
/* ---- Taylor Tailored games navigation and directory ---- */
try{

(function () {
  function addMenuLink(selector) {
    var first = document.querySelector(selector);
    if (!first || first.parentElement.querySelector('a[href="/games"]')) return;
    var link = first.cloneNode(false);
    link.href = '/games'; link.textContent = 'Games'; link.removeAttribute('aria-current');
    if (location.pathname === '/games') link.setAttribute('aria-current', 'page');
    first.after(link);
  }
  function update() {
    addMenuLink('.tte-r2 .tte-chip'); addMenuLink('.tte-dchip');
    var page = document.querySelector('.ttg-page'), grid = page && page.querySelector('.ttgd-grid');
    if (!grid || grid.querySelector('a[href="/games/butterfly-effect"]')) return;
    var additions = [['The Butterfly Effect','/games/butterfly-effect','Rebuild the chain of events that connects two surprising outcomes.'],['Daily Quiz','/#tt-q','Test your knowledge of five recent Taylor Tailored stories.']];
    additions.forEach(function (game) {
      var link = document.createElement('a'); link.href = game[1]; link.className = 'ttgd-card ttgd-c0';
      [['h2',game[0]],['p',game[2]],['span','Play now →']].forEach(function (item) { var el = document.createElement(item[0]); el.textContent = item[1]; if (item[0] === 'span') el.className = 'ttgd-go'; link.appendChild(el); }); grid.appendChild(link);
      var list = page.querySelector('ul'); if (list && !list.querySelector('a[href="'+game[1]+'"]')) { var li = document.createElement('li'), a=document.createElement('a'); a.href=game[1]; a.textContent=game[0]; li.appendChild(a); li.appendChild(document.createTextNode(' — '+game[2])); list.appendChild(li); }
    });
    var lead=page.querySelector('.ttg-lede'); if (lead) lead.textContent='Six free games to play each day. Choose a puzzle or try the daily news quiz.';
    page.querySelectorAll('p').forEach(function(p){if(p.textContent.indexOf('Each game scores out of 5')===0) p.textContent=p.textContent.replace('Each game scores out of 5','Daily Mystery, Timeline, Fact or Fiction, World Explorer and Typeset each score out of 5');});
    var date=page.querySelector('.ttgd-date'); if(date) date.textContent=date.textContent.replace(' for every game','');
  }
  update(); new MutationObserver(function(changes){if(changes.some(function(c){return Array.from(c.addedNodes).some(function(n){return n.nodeType===1 && (n.matches('.tte-r2,.tte-chip,.tte-dchip,.ttgd-grid') || n.querySelector('.tte-r2,.tte-dchip,.ttgd-grid'));});})) update();}).observe(document.body,{childList:true,subtree:true});
})();

}catch(e){try{console.error("[tt footinj-b] script 4 failed",e)}catch(_){}}
/* ---- Taylor Tailored daily games layout ---- */
try{

(function(){if(location.pathname.replace(/\/$/,'')!='/games')return;
function setup(){var grid=document.querySelector('.ttgd-grid');if(!grid||grid.children.length<6)return false;var page=grid.closest('.ttg-page'),cards=Array.from(grid.children),scored=cards.filter(function(c){return !!c.querySelector('.ttgd-s')}),next=scored.find(function(c){var s=c.querySelector('.ttgd-go');return s&&!/result/i.test(s.textContent)} )||cards[scored.length]||cards[0];var btn=page.querySelector('.tt-next');if(!btn){btn=document.createElement('a');btn.className='tt-next';page.querySelector('.ttg-lede').after(btn)}btn.href=next.href;btn.textContent='Play '+next.querySelector('h2').textContent+' →';var label=page.querySelector('.ttgd-sum>div:nth-child(2)>span');if(label)label.textContent='Scoring games played';var note=page.querySelector('.ttgd-note');if(note&&!note.closest('details')){var details=document.createElement('details'),summary=document.createElement('summary');summary.textContent='How scores and streaks work';note.before(details);details.append(summary,note)}return true}
function start(){if(!document.body)return;setup();new MutationObserver(function(changes){if(changes.some(function(c){return Array.from(c.addedNodes).some(function(n){return n.nodeType===1&&(n.matches('.ttgd-grid,.ttgd-card')||n.querySelector('.ttgd-grid'))})}))setup()}).observe(document.body,{childList:true,subtree:true})}start()})();

}catch(e){try{console.error("[tt footinj-b] script 5 failed",e)}catch(_){}}
/* ---- TT GA4 CONSENT BRIDGE 2026-12-10 START. Grants GA4 analytics_storage when Mediavine's consent tool (IAB TCF) reports tha ---- */
try{

(function(){
 if(window.__ttCB||/[?&]ttcb=0(&|$)/.test(location.search))return;window.__ttCB=1;
 var W=window,on=false,got=false;
 function ck(v){return new RegExp('(^|;\\s*)ss_performanceCookiesAllowed='+v+'(;|$)').test(document.cookie)}
 function set(v){try{if(typeof W.gtag==='function')W.gtag('consent','update',{analytics_storage:v})}catch(e){}}
 function pv(){try{var a=performance.getEntriesByType('resource'),den=0,gr=0,i,u,m;for(i=0;i<a.length;i++){u=a[i].name;if(u.indexOf('/g/collect')<0||u.indexOf('en=page_view')<0)continue;m=/[?&]gcs=([^&]*)/.exec(u);if(m&&/1$/.test(m[1]))gr=1;else den=1}if(!gr&&!den&&performance.now()>3000&&!W.__ttCBpv){W.__ttCBpv=1;W.gtag('event','page_view')}}catch(e){}}
 function tc(d,ok){
  if(ok&&d)got=true;
  if(!ok||!d||d.gdprApplies!==true)return;
  if(d.eventStatus!=='tcloaded'&&d.eventStatus!=='useractioncomplete')return;
  var c=(d.purpose&&d.purpose.consents)||{},v=(d.vendor&&d.vendor.consents)||{};
  var yes=!!(c[1]&&c[8]&&v[755]);
  if(yes&&!ck('false')){if(!on){on=true;set('granted');pv()}}
  else if(on&&!ck('true')){on=false;set('denied')}
 }
 var n=0;(function w(){if(got)return;if(typeof W.__tcfapi==='function'){try{W.__tcfapi('addEventListener',2,tc)}catch(e){}}if(n++<45)setTimeout(w,n<12?500:1500)})();
})();

}catch(e){try{console.error("[tt footinj-b] script 6 failed",e)}catch(_){}}
/* ---- TT GAME STATS V2 2026-12-10 START: "How everyone did" for Fact or Fiction, World Explorer and Daily Quiz. Reads ttff:v1  ---- */
try{

(function blk(){
 if(window.__ttg2)return;window.__ttg2=1;
 if(/[?&]ttgs=0/.test(location.search))return;
 var API='https://ttdm-stats.james-822.workers.dev',LAUNCH=Date.UTC(2026,11,6)/864e5,cache={};
 function ds(n){return new Date((LAUNCH+n-1)*864e5).toISOString().slice(0,10);}
 function dn(d){return Math.round(Date.parse(d+'T00:00:00Z')/864e5-LAUNCH)+1;}
 function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
 function key(){var k=ls('ttdm:k');if(!k||k.length<16){k='';var a=new Uint8Array(12);try{crypto.getRandomValues(a);}catch(e){for(var i=0;i<12;i++)a[i]=Math.random()*256|0;}for(var j=0;j<12;j++)k+=('0'+a[j].toString(16)).slice(-2);ls('ttdm:k',k);}return k;}
 function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
 function pl(n){return n===1?' player':' players';}
 function avg(j){var s=0;for(var i=0;i<j.dist.length;i++)s+=i*(j.dist[i]||0);return (s/j.total).toFixed(1);}
 var G={
  ff:{rows:[5,4,3,2,1,0],lab:function(b){return b+'/5 correct';},note:function(j){return 'Average score '+avg(j)+'/5 from '+j.total.toLocaleString('en-GB')+pl(j.total)+'. Results are counted anonymously.';}},
  we:{rows:[1,2,3,4,5,0],lab:function(b){return b?'Clue '+b:'Not found';},note:function(j){return Math.round(100*(j.total-j.dist[0])/j.total)+'% of '+j.total.toLocaleString('en-GB')+pl(j.total)+' found the country. Results are counted anonymously.';}},
  qz:{rows:[5,4,3,2,1,0],lab:function(b){return b+' correct';},note:function(j){return 'Average score '+avg(j)+' from '+j.total.toLocaleString('en-GB')+pl(j.total)+'. Results are counted anonymously.';}}
 };
 function draw(box,g,j,mine){
  box.textContent='';box.appendChild(el('h3','','How everyone did'));
  if(!j){box.appendChild(el('p','n','Player results are unavailable right now.'));return;}
  if(j.total<1){box.appendChild(el('p','n','No results yet. Yours will be the first.'));return;}
  var ol=el('ol');
  G[g].rows.forEach(function(b){
   var c=j.dist[b]||0,pc=Math.round(100*c/j.total),li=el('li',b===mine?'me':'');
   li.appendChild(el('span','k',G[g].lab(b)));
   var bar=el('span','b'),i=el('i');i.style.width=Math.max(2,pc)+'%';bar.appendChild(i);li.appendChild(bar);
   li.appendChild(el('span','p',pc+'%'+(b===mine?' • you':'')));ol.appendChild(li);
  });
  box.appendChild(ol);box.appendChild(el('p','n',G[g].note(j)));
 }
 function get(g,n,cb){var c=cache[g+n];if(c&&Date.now()-c.t<60000)return cb(c.j);
  fetch(API+'/s?g='+g+'&p='+n,{credentials:'omit'}).then(function(r){return r.ok?r.json():null;})
  .then(function(j){if(j&&j.p===n&&j.dist)cache[g+n]={t:Date.now(),j:j};cb(j&&j.dist?j:null);}).catch(function(){cb(null);});}
 function send(g,n,b,cb){var f='ttgs:'+g+':'+n;if(ls(f)==='1')return cb();ls(f,'1');
  fetch(API+'/r',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',keepalive:true,body:JSON.stringify({g:g,p:n,b:b,k:key()})})
  .then(function(r){return r.ok?r.json():null;}).then(function(j){if(j&&j.p===n&&j.dist)cache[g+n]={t:Date.now(),j:j};cb();}).catch(function(){cb();});}
 function rec(k,d){try{var o=JSON.parse(ls(k));return o&&o.days&&o.days[d];}catch(e){return null;}}
 function mount(g,n,arc,mine,place){
  var box=el('div','ttg2');box.setAttribute('aria-live','polite');box.appendChild(el('h3','','How everyone did'));box.appendChild(el('p','n','Loading results…'));
  place(box);
  function show(){get(g,n,function(j){if(document.contains(box))draw(box,g,j,mine);});}
  if(!arc&&mine>=0&&mine<=5)send(g,n,mine,show);else show();
 }
 function num(m,sel){var e=m.querySelector(sel);return parseInt(((e&&e.textContent)||'').replace(/\D/g,''),10);}
 function scan(){
  [].forEach.call(document.querySelectorAll('.ttff-res'),function(res){
   var m=res.closest('.ttff')||res.parentNode;if(m.querySelector('.ttg2'))return;
   var n=num(m,'.ttff-num');if(!(n>0))return;var arc=!!m.querySelector('.ttff-banner');
   var r=rec(arc?'ttff:arc:v1':'ttff:v1',ds(n)),mine=r&&r.done?(r.score|0):-1;
   mount('ff',n,arc,mine,function(b){res.parentNode.insertBefore(b,res.nextSibling);});
  });
  [].forEach.call(document.querySelectorAll('.ttwe-res'),function(res){
   var m=res.closest('.ttwe')||res.parentNode;if(m.querySelector('.ttg2'))return;
   var n=num(m,'.ttwe-num');if(!(n>0))return;var arc=!!m.querySelector('.ttwe-banner');
   var r=rec(arc?'ttwe:arc:v1':'ttwe:v1',ds(n)),mine=r&&r.done?(r.win?(r.st|0):0):-1;
   mount('we',n,arc,mine,function(b){res.parentNode.insertBefore(b,res.nextSibling);});
  });
  [].forEach.call(document.querySelectorAll('.ttdq__marks'),function(mk){
   var c=mk.closest('.ttdq');if(!c||c.querySelector('.ttg2'))return;
   var o=null;try{o=JSON.parse(ls('ttdq:v2'));}catch(e){}
   if(!o||!o.done||!o.d)return;var n=dn(o.d);if(!(n>0))return;
   mount('qz',n,false,o.score|0,function(b){var h=c.querySelector('.ttdq__h4');if(h)h.parentNode.insertBefore(b,h);else c.appendChild(b);});
  });
 }
 var q=0;function run(){q=0;try{scan();}catch(e){}}
 function boot(){run();new MutationObserver(function(){if(!q)q=requestAnimationFrame(run);}).observe(document.body,{childList:true,subtree:true});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

}catch(e){try{console.error("[tt footinj-b] script 7 failed",e)}catch(_){}}
/* ---- TT BANNERS 2026-12-11 START. Promo banners: footer (dark X/Instagram/YouTube), article end (Weekly + Long reads), /podca ---- */
try{

(function(){
'use strict';
if(window.__ttBn)return;window.__ttBn=1;
var CDN='https://images.squarespace-cdn.com/content/v1/6914ae344119776708eb085a/';
var P={
x:['1796959099141-QLHRXMK1B1K2ALEP72WK','follow-taylor-tailored-on-x-twitter-banner-dark.png','Follow Taylor Tailored on X (Twitter) for breaking news and explainers','https://x.com/TayTailore'],
ig:['1796959108488-MTLBOR9C7WFN70DU3W7J','follow-taylor-tailored-on-instagram-banner-dark.png','Follow Taylor Tailored on Instagram for daily story highlights','https://www.instagram.com/tay.tailored/'],
yt:['1796959107179-5ESJVEJV17MP0O9LHLLP','watch-taylor-tailored-on-youtube-banner-dark.png','Watch Taylor Tailored on YouTube: news explainers and podcast episodes','https://www.youtube.com/@TaylorTailored?sub_confirmation=1'],
ytl:['1796959112555-8QKX4ZU90BNQ7GWXAVY9','watch-taylor-tailored-on-youtube-banner-light.png','Watch Taylor Tailored on YouTube: news explainers and podcast episodes','https://www.youtube.com/@TaylorTailored?sub_confirmation=1'],
wk:['1796959115366-T3X7CD9NAZID0114F47V','taylor-tailored-weekly-friday-newsletter-banner-light.png','Taylor Tailored Weekly: free Friday newsletter with three stories and one weekend recommendation','/newsletter'],
lr:['1796959114056-4OKRHUX7VRXI0I5PFGEJ','explore-taylor-tailored-long-reads-banner-light.png','Explore the Taylor Tailored long reads: book, film, history and true crime deep dives','/explore'],
spl:['1796959116724-MY9JE4PV6U8O0AN78H6D','listen-taylor-tailored-podcast-spotify-banner-light.png','Listen to the Taylor Tailored podcast on Spotify','https://open.spotify.com/show/6kFK32WAaIXrRrANMu5RmO'],
am:['1796959943821-76CU0BA04NLVAJWZHZRM','listen-taylor-tailored-podcast-apple-music-banner-light.png','Listen to the Taylor Tailored podcast on Apple Music and Apple Podcasts','https://podcasts.apple.com/cz/podcast/taylor-tailored/id6790565923'],
rd:['1796959945062-SGKPNOLHQQ853CNVQP6T','find-your-next-great-read-taylor-tailored-amazon-books-banner-light.png','Find your next great read: Taylor Tailored book recommendations on Amazon','/recommended'],
apl:['1796959117908-AVWZOAC6XER9KKYGHXA2','listen-taylor-tailored-podcast-apple-podcasts-banner-light.png','Listen to the Taylor Tailored podcast on Apple Podcasts','https://podcasts.apple.com/gb/podcast/taylor-tailored/id6790565923']
};
function a(k,where,first){var d=P[k],u=CDN+d[0]+'/'+d[1],ext=/^https?:/.test(d[3]);
var e=document.createElement('a');e.className='tt-bn';e.href=d[3];e.setAttribute('data-tt-banner',k);
if(ext){e.target='_blank';e.rel='noopener'}
var s=[500,750,1000,1500].map(function(w){return u+'?format='+w+'w '+w+'w'}).join(', ');
e.innerHTML='<img src="'+u+'?format=1000w" srcset="'+s+'" sizes="(min-width:700px) 540px, 92vw" width="1200" height="400" alt="'+d[2].replace(/"/g,'&quot;')+'" loading="lazy" decoding="async">';
e.addEventListener('click',function(){try{if(window.gtag)gtag('event','banner_click',{tt_banner:k,tt_where:where,tt_dest:d[3]})}catch(x){}});
return e}
function grid(keys,where,cls){var g=document.createElement('div');g.className='tt-bn-grid '+cls;keys.forEach(function(k){g.appendChild(a(k,where))});return g}
function footer(){var f=document.querySelector('#footer-sections')||document.querySelector('footer');if(!f||f.querySelector('.tt-bn-foot'))return;
var w=document.createElement('nav');w.className='tt-bn-foot';w.setAttribute('aria-label','Follow Taylor Tailored');w.appendChild(grid(['x','ig','yt'],'footer','tt-bn-grid--3'));f.insertBefore(w,f.firstChild)}
function article(){if(document.querySelector('.tt-bn-art'))return true;var l=document.querySelector('aside.tt-lc');if(!l)return false;
var w=document.createElement('aside');w.className='tt-bn-art';w.setAttribute('aria-label','Subscribe and keep reading');w.appendChild(grid(['wk','rd','lr'],'article','tt-bn-grid--2 tt-bn-grid--art'));l.parentNode.insertBefore(w,l.nextSibling);return true}
function podcast(){if(document.querySelector('.tt-bn-pod'))return true;var f=document.querySelector('.tte-feed');if(!f)return false;
var w=document.createElement('section');w.className='tt-bn-wrap tt-bn-pod';w.setAttribute('aria-label','Follow the podcast');w.appendChild(grid(['apl','am','spl','ytl'],'podcast','tt-bn-grid--2'));f.parentNode.insertBefore(w,f);return true}
function home(){if(document.querySelector('.tt-bn-home'))return true;var s=[].filter.call(document.querySelectorAll('.tt-s'),function(x){return /EDITOR/i.test(x.innerText.slice(0,40))})[0];if(!s)return false;
var w=document.createElement('section');w.className='tt-bn-wrap tt-bn-home';w.setAttribute('aria-label','Explore the long reads');var g=grid(['rd','lr'],'home','tt-bn-grid--2');w.appendChild(g);s.parentNode.insertBefore(w,s.nextSibling);return true}
var path=location.pathname.replace(/\/+$/,'')||'/';
function run(){footer();if(path==='/')return home();if(path==='/podcast')return podcast();if(path.split('/').length>2)return article();return true}
function go(){var done=run(),t=0;if(done&&document.querySelector('.tt-bn-foot'))return;var iv=setInterval(function(){t++;var d=run();if((d&&document.querySelector('.tt-bn-foot'))||t>160)clearInterval(iv)},250)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go,{once:true});else go();
})();

}catch(e){try{console.error("[tt footinj-b] script 8 failed",e)}catch(_){}}
/* ---- TT HISTORY ATLAS CARD 2026-12-11 START: adds a link card to /the-past-beneath-your-feet on Home (after the Daily Mystery ---- */
try{
(function(){try{
var p=location.pathname.replace(/\/+$/,'')||'/';
if(p!=='/'&&p!=='/games')return;
var CSS='.tth-hc{box-sizing:border-box;margin:28px auto;padding:0}.tth-hc.g{max-width:1100px;padding:0 20px}.tth-hc a{display:block;text-decoration:none;color:#06131f;background:#fff;border:1px solid #d9dee5;border-left:4px solid #d4af37;border-radius:10px;padding:18px 20px;font-family:"Source Serif 4",Georgia,serif}.tth-hc a:hover,.tth-hc a:focus-visible{border-color:#06264a;outline:2px solid #06264a;outline-offset:2px}.tth-hc small{display:block;font:700 12px/1.2 Inter,system-ui,sans-serif;letter-spacing:.09em;text-transform:uppercase;color:#566579;margin-bottom:6px}.tth-hc b{display:block;font-size:22px;line-height:1.25;color:#06264a}.tth-hc span{display:block;margin-top:6px;font:15px/1.45 Inter,system-ui,sans-serif;color:#566579}';
var HTML='<a href="/the-past-beneath-your-feet"><small>Explore history worldwide</small><b>The Past Beneath Your Feet</b><span>One short, true story a day about a historic place somewhere in the world. Pick your country and town, then build your own atlas.</span></a>';
function anchor(){if(p==='/')return document.getElementById('ttdm-home');var d=document.getElementById('ttg-dash');return d&&(d.closest('section.page-section')||d)}
function put(){var a=anchor();if(!a)return;var ex=document.getElementById('tth-hc');if(ex&&ex.previousElementSibling===a)return;if(ex)ex.remove();
if(!document.getElementById('tth-hc-css')){var st=document.createElement('style');st.id='tth-hc-css';st.textContent=CSS;document.head.appendChild(st)}
var s=document.createElement('section');s.id='tth-hc';s.className='tth-hc'+(p==='/'?'':' g');s.innerHTML=HTML;a.parentNode.insertBefore(s,a.nextSibling)}
var n=0,iv=setInterval(function(){n++;try{put()}catch(e){}if(n>80)clearInterval(iv)},250);
}catch(e){}})();
}catch(e){try{console.error("[tt footinj-b] script 9 failed",e)}catch(_){}}
/* ---- TT GP ACCESS 6 START ---- */
try{

(function(){
 'use strict';
 if(window.ttGPAccess6||window!==window.top)return;
 window.ttGPAccess6=true;
 var gp='/gp-notes',path=location.pathname.replace(/\/$/,'')||'/';
 function link(href,label){
  var a=document.createElement('a');
  a.href=href;a.textContent=label;
  if(path===href)a.setAttribute('aria-current','page');
  return a;
 }
 function open(e){
  var opener=e.target.closest&&e.target.closest('button.tte-menu');
  if(!opener||!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal||document.querySelector('#tt-gp-nav6'))return;
  var links=new Map();
  document.querySelectorAll('.tte-r2 a.tte-chip,.tt-gnav__menu a,#header .header-nav-item a').forEach(function(a){
   var title=a.textContent.trim().replace(/\s+/g,' '),href=a.getAttribute('href');
   if(!title||!href||!/^\/(?!\/)/.test(href)||href===gp||links.has(href))return;
   links.set(href,title);
  });
  if(!links.size)return;
  links.set('/health','Health');
  if(!links.has('/search'))links.set('/search','Search');
  var menu=document.createElement('dialog'),top=document.createElement('div'),nav=document.createElement('nav'),close=document.createElement('button');
  menu.id='tt-gp-nav6';menu.setAttribute('aria-label','Taylor Tailored menu');
  close.type='button';close.textContent='Close';close.autofocus=true;
  top.append('Taylor Tailored',close);
  nav.setAttribute('aria-label','Sections');
  links.forEach(function(title,url){
   nav.appendChild(link(url,title));
   if(url==='/health')nav.appendChild(link(gp,'My GP notes'));
  });
  menu.append(top,nav);
  close.onclick=function(){menu.close()};
  menu.addEventListener('click',function(ev){
   if(ev.target.closest('a')||ev.clientX>menu.getBoundingClientRect().right)menu.close()
  });
  menu.addEventListener('close',function(){menu.remove();opener.setAttribute('aria-expanded','false');opener.focus({preventScroll:true})});
  document.body.appendChild(menu);
  try{menu.showModal()}catch(err){menu.remove();return}
  opener.setAttribute('aria-expanded','true');
  e.preventDefault();e.stopImmediatePropagation();
 }
 window.addEventListener('click',open,true);
 function insert(target,label,before){
  var a=link(gp,label);a.className='tt-gp-jump6';
  if(before)target.before(a);else target.after(a);
 }
 function place(){
  if(path==='/search'){
   var present=document.querySelector('.tt-gp-jump6');
   var field=document.querySelector('.sqs-search-page-input input,main input[type="search"]');
   var matches=/\b(gp|symptoms?|appointments?|myeloma|myleoma)\b/i.test(field&&field.value||new URLSearchParams(location.search).get('q')||'');
   if(!matches){if(present)present.remove();return true}
  }
  if(document.querySelector('.tt-gp-jump6'))return true;
  if(path==='/health'){
   var intro=document.querySelector('.tt-hubintro .tt-wrap');
   if(!intro)return false;
   var a=link(gp,'My GP notes · Prepare for your GP appointment');a.className='tt-gp-jump6';intro.appendChild(a);return true;
  }
  if(path==='/search'){
   var search=document.querySelector('main input[type="search"],.sqs-search-page-input input,main input[placeholder*="earch"]');

   var slot=document.querySelector('.sqs-search-page .search-results,.sqs-search-page .sqs-search-page-output,main [role="list"]');
   if(slot)insert(slot,'My GP notes · Free GP appointment planner',true);
   else if(search)insert(search.closest('form')||search.parentElement,'My GP notes · Free GP appointment planner');
   else return false;
   return true;
  }
  /* 19 Dec 2026: every health-tagged article, in any section, gets one link to My GP notes (see tt/README.md) */
  var tagged=document.querySelector('article.tag-health');
  if(!tagged&&!/^\/(health|science|science-technology-1)\/[^/]+$/.test(path))return true;
  var root=document.querySelector('article .sqs-html-content,article .blog-item-content');
  if(!root)return false;
  var h=Array.from(root.querySelectorAll('h2,h3')).find(function(el){return /what to ask|questions? (to ask|for)|prepar(e|ing) for (a|your) (GP|appointment)|talking to your GP|before your appointment/i.test(el.textContent)});
  var end=h;
  if(h){
  while(end.nextElementSibling&&!/^(H[1-4]|ASIDE|FOOTER)$/.test(end.nextElementSibling.tagName)&&!end.nextElementSibling.matches('.tt-sources,.tt-rn,.tt-inline'))end=end.nextElementSibling;
   if(end!==h){insert(end,'Prepare your questions with My GP notes');return true}
  }
  if(!tagged)return false;
  /* no "questions to ask" section: one link at the end of the article text, before its Sources or Next Reads heading if it has one */
  var label='Got a GP appointment coming up? Prepare with My GP notes, free';
  var boxes=Array.from(root.matches('.sqs-html-content')?[root]:root.querySelectorAll('.sqs-html-content')).filter(function(b){return b.querySelector('p')});
  if(!boxes.length)return false;
  var stop=null,i,k;
  for(i=0;i<boxes.length&&!stop;i++)for(k=boxes[i].firstElementChild;k;k=k.nextElementSibling)if(/^H[2-4]$/.test(k.tagName)&&/^(sources?|references|next reads?|read next|further reading|related)\b/i.test(k.textContent.trim())){stop=k;break}
  if(stop){insert(stop,label,true);return true}
  var last=boxes[boxes.length-1].lastElementChild;
  while(last&&(!/^(P|UL|OL|BLOCKQUOTE)$/.test(last.tagName)||last.matches('.tt-sources,.tt-rn,.tt-inline')))last=last.previousElementSibling;
  if(!last)return false;
  insert(last,label);return true;
 }
 if(path==='/search'){
  var task;
  document.addEventListener('input',function(e){
   if(!e.target.matches('.sqs-search-page-input input,main input[type="search"]'))return;
   clearTimeout(task);task=setTimeout(function(){
    if(!e.target.value.trim()){var el=document.querySelector('.tt-gp-jump6');if(el)el.remove()}
    else place()
   },240)
  });
  window.addEventListener('popstate',function(){setTimeout(place,300)})
 }
 function run(){
  if(place())return;
  var ticks=0,timer=setInterval(function(){if(place()||++ticks>=10)clearInterval(timer)},450)
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
})();

}catch(e){try{console.error("[tt footinj-b] script 10 failed",e)}catch(_){}}
/* ---- TT GP SECTION LINKS 6 START ---- */
try{

(function(){
 if(window!==window.top||window.ttGPSections6)return;
 window.ttGPSections6=true;
 function sections(){
  document.querySelectorAll('.tt-gnav__menu,.tt-mnav__group ul').forEach(function(list){
   var health=list.querySelector('a[href="/health"]');
   if(!health||list.querySelector('a[href="/gp-notes"]')||!health.closest('li'))return;
   var item=document.createElement('li'),link=document.createElement('a');
   link.href='/gp-notes';link.textContent='My GP notes';
   if(location.pathname==='/gp-notes')link.setAttribute('aria-current','page');
   item.appendChild(link);health.closest('li').after(item);
  });
 }
 function start(){
  sections();setTimeout(sections,1000);setTimeout(sections,4000)
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
 document.addEventListener('click',function(event){
  if(event.target.closest&&event.target.closest('.tt-gnav__item,.tt-mnav__group'))requestAnimationFrame(sections)
 })
})();

}catch(e){try{console.error("[tt footinj-b] script 11 failed",e)}catch(_){}}
/* ---- TT GP SECTION LINKS 6 END ---- */
try{
(function(){var U="/app",D=document;function run(){try{if(window.Capacitor||/; wv\)|TaylorTailoredApp/i.test(navigator.userAgent))return;var p=location.pathname.replace(/\/+$/,"")||"/";if(p==="/app")return;if(!D.getElementById("ttp-css")){var s=D.createElement("style");s.id="ttp-css";s.textContent=".ttp-bar{position:fixed;left:16px;bottom:76px;z-index:50;max-width:330px;box-sizing:border-box;background:#06264A;color:#F6F7F9;border:1px solid #B8913A;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.28);font:600 14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;padding:12px 46px 12px 16px}.ttp-bar a{color:#E8C170;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}.ttp-bar button{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:36px;height:36px;border:0;background:transparent;color:#F6F7F9;font-size:20px;cursor:pointer;border-radius:50%}.ttp-bar button:focus-visible,.ttp-bar a:focus-visible,.ttp-card a:focus-visible,.ttp-foot a:focus-visible{outline:3px solid #E8C170;outline-offset:2px}.ttp-card{box-sizing:border-box;max-width:720px;margin:40px auto;padding:22px 24px;border-radius:18px;background:linear-gradient(135deg,#06101E,#06264A);border:1px solid #B8913A;color:#F6F7F9;display:flex;gap:18px;align-items:center;justify-content:space-between;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}.ttp-card strong{display:block;font-size:19px;line-height:1.3;margin-bottom:4px}.ttp-card span{font-size:14px;line-height:1.5;opacity:.88}.ttp-card a{flex:none;background:#E8C170;color:#06101E;font-weight:700;font-size:15px;text-decoration:none;padding:12px 20px;border-radius:999px;min-height:44px;box-sizing:border-box;display:inline-flex;align-items:center}.ttp-foot{text-align:center;padding:14px 16px 4px;font:600 14px system-ui,sans-serif}.ttp-foot a{color:inherit;text-decoration:underline;text-underline-offset:3px}@media(max-width:600px){.ttp-bar{left:12px;right:12px;max-width:none}.ttp-card{flex-direction:column;align-items:stretch;text-align:left;margin:32px 16px;width:auto}.ttp-card a{justify-content:center}}";D.head.appendChild(s)}var m=D.querySelector("main");var closed=false;try{closed=localStorage.getItem("ttp-bar")==="1"}catch(e){}if(p==="/"&&!closed&&!D.getElementById("ttp-bar")){var b=D.createElement("div");b.id="ttp-bar";b.className="ttp-bar";b.setAttribute("role","region");b.setAttribute("aria-label","Taylor Tailored app");b.innerHTML='Taylor Tailored is now on Android. <a href="'+U+'">Get the app</a><button type="button" aria-label="Dismiss">\u00d7</button>';b.querySelector("button").onclick=function(){b.remove();try{localStorage.setItem("ttp-bar","1")}catch(e){}};D.body.appendChild(b)}var a=D.querySelector(".blog-item-content");if(a&&!D.getElementById("ttp-card")){var c=D.createElement("aside");c.id="ttp-card";c.className="ttp-card";c.setAttribute("aria-label","Taylor Tailored app");c.innerHTML='<div><strong>Take Taylor Tailored with you</strong><span>The news, saved articles and a daily puzzle in one free Android app.</span></div><a href="'+U+'">Get the app</a>';a.parentNode.insertBefore(c,a.nextSibling)}var f=D.getElementById("footer-sections");if(f&&!D.getElementById("ttp-foot")){var t=D.createElement("div");t.id="ttp-foot";t.className="ttp-foot";t.innerHTML='<a href="'+U+'">Get the Taylor Tailored app</a>';f.appendChild(t)}}catch(e){}}if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",run);else run();window.addEventListener("mercury:load",run)})();
}catch(e){try{console.error("[tt footinj-b] script 12 failed",e)}catch(_){}}
/* ---- TT CONSENT BANNER LIFT 2026-12-31 START. The Squarespace cookie banner was drawn over Journey's bottom adhesion ad (all of it on phones, most of it on desktop) until the visitor chose. This measures the adhesion ad and publishes its height as --tt-adh-h so footinj-b.css can sit the banner directly above it. Nothing in Journey's markup is changed. Rollback: delete this block and the matching CSS rule. ---- */
try{

(function(){
 if(window.__ttCL)return;window.__ttCL=1;
 var D=document.documentElement,last=-1,ro=null,seen=null,n=0;
 function ad(){return document.querySelector('#fixed_container_bottom .adhesion_wrapper')}
 function set(){
  var a=ad(),v=0;
  if(a){var r=a.getBoundingClientRect();if(r.height>0&&r.bottom>0)v=Math.round(r.height);
   if(a!==seen&&window.ResizeObserver){seen=a;if(ro)ro.disconnect();ro=new ResizeObserver(set);ro.observe(a)}}
  if(v!==last){last=v;D.style.setProperty('--tt-adh-h',v+'px')}
 }
 (function w(){set();if(n>20&&!document.querySelector('section.gdpr-cookie-banner'))return;if(n++<60)setTimeout(w,n<20?500:2000)})();
})();

}catch(e){try{console.error("[tt footinj-b] consent banner lift failed",e)}catch(_){}}
/* ---- TT CONSENT BANNER LIFT 2026-12-31 END ---- */
/* ---- TT TYPESET NUDGE 2026-12-31 START. One slim link to the daily word game at the end of each article's text (before its Sources or Next Reads heading when it has one). Kill switch: ?ttty=0. Rollback: delete START to END. ---- */
try{

(function(){
 if(window.__tttyN||window!==window.top||/[?&]ttty=0(&|$)/.test(location.search))return;window.__tttyN=1;
 var path=location.pathname.replace(/\/$/,'')||'/';
 if(!/^\/[^/]+\/[^/]+$/.test(path)||/^\/(games|config|api)\//.test(path))return;
 function place(){
  if(document.querySelector('.tt-typeset-nudge'))return true;
  var root=document.querySelector('article.blog-item .sqs-html-content,article .blog-item-content .sqs-html-content');
  if(!root)return false;
  if((root.textContent||'').length<1200)return true;
  var p=document.createElement('p');p.className='tt-typeset-nudge';
  p.style.cssText='margin:28px 0;padding:14px 16px;background:#fbf8f1;border:1px solid #e2d9c4;border-left:4px solid #a8842f;border-radius:10px;font-size:16px;line-height:1.5';
  var b=document.createElement('strong');b.textContent='Two-minute break? ';
  var a=document.createElement('a');a.href='/games/typeset';a.textContent='Play today\u2019s Typeset, the six-letter daily word game \u2192';a.style.cssText='color:#06264a;font-weight:700;text-decoration:underline;text-underline-offset:3px';
  a.addEventListener('click',function(){try{if(typeof window.gtag==='function')window.gtag('event','typeset_nudge_click',{page_location:location.href.split('#')[0]})}catch(e){}});
  p.appendChild(b);p.appendChild(a);
  var h=Array.from(root.querySelectorAll('h2,h3')).find(function(el){return /^\s*(sources|next reads?|read next|further reading|related reads?)\b/i.test(el.textContent)})||root.querySelector('.tt-sources,aside.tt-lc,aside.tt-bn-art');
  if(h&&h.parentNode)h.parentNode.insertBefore(p,h);else root.appendChild(p);
  return true;
 }
 var n=0;(function go(){try{if(place())return}catch(e){return}if(n++<20)setTimeout(go,500)})();
})();

}catch(e){try{console.error("[tt footinj-b] typeset nudge failed",e)}catch(_){}}
/* ---- TT TYPESET NUDGE 2026-12-31 END ---- */
/* ---- TT TYPESET HUB 2026-12-31 START. Adds Typeset as the fifth scoring game on /games (card, score out of 25, games played of 5, combined streak) by reading the same per-game day records the dashboard reads, plus ttty:v1; and adds a Typeset link to the homepage "Play a little longer" strip. Kill switch: ?tttyh=0. Rollback: delete START to END. ---- */
try{

(function(){
 if(window.__tttyH||window!==window.top||/[?&]tttyh=0(&|$)/.test(location.search))return;window.__tttyH=1;
 var path=location.pathname.replace(/\/+$/,'')||'/';
 if(path!=='/games'&&path!=='/'&&path!=='/home')return;
 function ld(k){try{var o=JSON.parse(localStorage.getItem(k));return o&&o.days?o.days:{}}catch(e){return{}}}
 function today(){try{var p={};new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value});return p.year+'-'+p.month+'-'+p.day}catch(e){return new Date().toISOString().slice(0,10)}}
 function dn(d){return Math.round(Date.parse(d+'T00:00:00Z')/864e5)}
 function streak(days,t){var ks=Object.keys(days).filter(function(k){return days[k]&&days[k].done}).sort(),cur=0,max=0,run=0,prev=null;ks.forEach(function(k){run=prev!==null&&dn(k)-dn(prev)===1?run+1:1;if(run>max)max=run;prev=k});if(prev&&dn(t)-dn(prev)<=1)cur=run;return{cur:cur,max:max,n:ks.length}}
 function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
 function set(e,v){if(e&&e.textContent!==v)e.textContent=v}
 function hub(){
  var page=document.querySelector('.ttg-page'),grid=page&&page.querySelector('.ttgd-grid'),sum=page&&page.querySelectorAll('.ttgd-sum>div>b');
  if(!grid||!sum||sum.length<3)return;
  var t=today(),all={},score=0,played=0;
  ['ttdm:v1','tttl:v1','ttff:v1','ttwe:v1','ttty:v1'].forEach(function(k){var d=ld(k);Object.keys(d).forEach(function(x){if(d[x]&&d[x].done)all[x]={done:1}});var r=d[t];if(r&&r.done){played++;score+=r.score||0}});
  var st=streak(all,t);set(sum[0],score+'/25');set(sum[1],played+' of 5');set(sum[2],st.cur+(st.cur===1?' day':' days'));
  [].forEach.call(page.querySelectorAll('p'),function(p){if(p.children.length===0&&p.textContent.indexOf('up to 20 points')>-1)p.textContent=p.textContent.replace('up to 20 points','up to 25 points').replace('Fact or Fiction and World Explorer each','Fact or Fiction, World Explorer and Typeset each')});
  var days=ld('ttty:v1'),r=days[t],me=streak(days,t),card=grid.querySelector('a.ttgd-ty');
  var status=r&&r.done?(r.win?'Completed':'Finished')+' \u00b7 '+(r.score||0)+'/5':r&&r.g&&r.g.length?'In progress':'Not played yet';
  if(!card){
   card=el('a','ttgd-card ttgd-c0 ttgd-ty');card.href='/games/typeset';
   card.appendChild(el('span','ttgd-k','New \u00b7 Word game'));card.appendChild(el('h2','','Typeset'));card.appendChild(el('p','','Six letters. Seven proofs.'));
   card.appendChild(el('p','ttgd-s',''));card.appendChild(el('p','ttgd-m',''));card.appendChild(el('span','ttgd-go',''));
   grid.insertBefore(card,grid.children[4]||null);
  }
  if(r&&r.done)card.classList.add('done');
  set(card.querySelector('.ttgd-s'),(r&&r.done?'\u2713 ':'')+status);
  set(card.querySelector('.ttgd-m'),'Played '+me.n+' \u00b7 Streak '+me.cur+' \u00b7 Best '+me.max);
  set(card.querySelector('.ttgd-go'),r&&r.done?'See today\u2019s result \u2192':'Play now \u2192');
 }
 function home(){
  var box=document.querySelector('.te-extras');if(!box||box.querySelector('a[href$="/games/typeset"]'))return;
  var ref=box.querySelector('a[href$="/games/daily-mystery"]');if(!ref)return;
  var a=ref.cloneNode(false);a.href='/games/typeset';a.textContent='Typeset';
  var unit=ref.parentNode===box?ref:(ref.parentNode.parentNode===box||ref.parentNode.children.length===1?ref.parentNode:ref);
  if(unit===ref)ref.parentNode.insertBefore(a,ref);else{var w=unit.cloneNode(false);w.appendChild(a);unit.parentNode.insertBefore(w,unit)}
 }
 var q=0;function run(){q=0;try{path==='/games'?hub():home()}catch(e){}}
 function boot(){run();new MutationObserver(function(){if(!q)q=requestAnimationFrame(run)}).observe(document.body,{childList:true,subtree:true})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

}catch(e){try{console.error("[tt footinj-b] typeset hub failed",e)}catch(_){}}
/* ---- TT TYPESET HUB 2026-12-31 END ---- */
/* ---- TT CONSENT SEQUENCE 2026-12-31 START. UK and EU visitors were shown two consent requests at once: Journey's advertising consent dialog (IAB TCF) and the Squarespace cookie banner. This listens to the standard TCF events and adds html.tt-cmp-open while the advertising dialog is on screen; footinj-b.css hides the Squarespace banner for that time and shows it again once the visitor has answered. No choice is set, copied or removed by this block. Rollback: delete this block and the matching CSS rule. ---- */
try{

(function(){
 if(window.__ttCS)return;window.__ttCS=1;
 var D=document.documentElement,n=0,got=false;
 /* 2026-12-31b: the Squarespace banner used to appear about a second before the advertising dialog and then vanish. It now waits (tt-cmp-wait) until the consent tool has reported, or 9 seconds at most. */
 /* 2026-12-31c: the consent tool first reports "loading"; that is not an answer, so keep waiting. Wait 9s if the tool never starts, 25s if it has started but not reported. */
 D.classList.add('tt-cmp-wait');
 setTimeout(function(){if(typeof window.__tcfapi!=='function')D.classList.remove('tt-cmp-wait')},9000);
 setTimeout(function(){D.classList.remove('tt-cmp-wait')},25000);
 function tc(d,ok){
  if(!ok||!d)return;got=true;
  if(d.eventStatus!=='cmpuishown'&&d.eventStatus!=='tcloaded'&&d.eventStatus!=='useractioncomplete')return;
  D.classList.remove('tt-cmp-wait');
  if(d.gdprApplies===true&&d.eventStatus==='cmpuishown')D.classList.add('tt-cmp-open');
  else D.classList.remove('tt-cmp-open');
 }
 (function w(){if(got)return;if(typeof window.__tcfapi==='function'){try{window.__tcfapi('addEventListener',2,tc)}catch(e){}}if(n++<45)setTimeout(w,n<12?500:1500)})();
})();

}catch(e){try{console.error("[tt footinj-b] consent sequence failed",e)}catch(_){}}
/* ---- TT CONSENT SEQUENCE 2026-12-31 END ---- */
/* ---- TT CONSENT COPY 2026-12-31 START. Sets the wording of the Squarespace cookie banner (analytics and affiliate-link cookies; advertising consent in the UK and EU is Journey's own dialog). The buttons and their behaviour are Squarespace's and are not touched. To change the wording edit TEXT below; for a permanent version paste the same text into Squarespace > Settings > Cookies & Visitor Data and delete this block. ---- */
try{

(function(){
 if(window.__ttCC)return;window.__ttCC=1;
 var HEAD='Help keep Taylor Tailored free',TEXT='With your permission we use optional cookies to see which articles and games readers value, and to support the links that help fund our journalism. You can change your choice at any time using Cookie preferences at the foot of any page.';
 function apply(){
  var b=document.querySelector('section.gdpr-cookie-banner');if(!b||b.getAttribute('data-tt-copy'))return !!b;
  var ps=b.querySelectorAll('p'),p=null,i;for(i=0;i<ps.length;i++){if(ps[i].textContent.replace(/\s+/g,'').length>20){p=ps[i];break}}
  if(!p)return false;
  var s=document.createElement('strong');s.textContent=HEAD;p.textContent=TEXT;p.insertBefore(s,p.firstChild);
  b.setAttribute('data-tt-copy','1');return true;
 }
 if(apply())return;
 var mo=new MutationObserver(function(){if(apply())mo.disconnect()});
 mo.observe(document.body,{childList:true,subtree:true});
 setTimeout(function(){mo.disconnect()},30000);
})();

}catch(e){try{console.error("[tt footinj-b] consent copy failed",e)}catch(_){}}
/* ---- TT CONSENT COPY 2026-12-31 END ---- */
/* ---- TT COOKIE PREFS LINK 2026-12-31 START. The footer "Cookie preferences" link (header injection, 10 Dec) cleared the Squarespace choices and then, when Journey's consent tool was present, returned without reloading: outside the UK and EU nothing visible happened, and in the UK only Journey's dialog came back while the Squarespace choices were silently wiped. This takes over the click: clear the Squarespace choices, reload so its banner is offered again, and after the reload reopen Journey's dialog for UK and EU visitors. Rollback: delete this block. ---- */
try{

(function(){
 if(window.__ttCP)return;window.__ttCP=1;
 document.addEventListener('click',function(e){
  var l=e.target&&e.target.closest&&e.target.closest('#tt-cookie-prefs');if(!l)return;
  e.preventDefault();e.stopImmediatePropagation();
  ['ss_performanceCookiesAllowed','ss_marketingCookiesAllowed'].forEach(function(n){document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'});
  try{sessionStorage.setItem('tt-reopen-consent','1')}catch(x){}
  location.reload();
 },true);
 var flag=null;try{flag=sessionStorage.getItem('tt-reopen-consent');sessionStorage.removeItem('tt-reopen-consent')}catch(x){}
 if(!flag)return;
 var n=0,done=false;
 (function w(){
  if(done)return;
  if(typeof window.__tcfapi==='function'){
   try{window.__tcfapi('addEventListener',2,function(d,ok){
    if(done||!ok||!d)return;
    if(d.eventStatus==='tcloaded'){done=true;if(d.gdprApplies===true&&typeof window.__cmp==='function'){try{window.__cmp('showScreen')}catch(x){}}}
    else if(d.eventStatus==='cmpuishown'||d.eventStatus==='useractioncomplete')done=true;
   });return}catch(x){}
  }
  if(n++<40)setTimeout(w,500);
 })();
})();

}catch(e){try{console.error("[tt footinj-b] cookie prefs link failed",e)}catch(_){}}
/* ---- TT COOKIE PREFS LINK 2026-12-31 END ---- */
