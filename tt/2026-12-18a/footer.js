/* Taylor Tailored footer, moved from a Squarespace footer code block on 2026-12-18a. Edit here (repo jrbtayuk/.github.io), not in Squarespace. */
/* ---- start ---- */
try{

(function(){
  var ICON='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>';
  function make(){var a=document.createElement('a');a.className='tt-search';a.href='/search';a.setAttribute('aria-label','Search');a.innerHTML=ICON;return a;}
  function add(){
    var d=document.querySelector('#header .header-display-desktop .header-actions--right');
    if(d&&!d.querySelector('.tt-search')) d.insertBefore(make(), d.firstChild);
    var m=document.querySelector('#header .header-display-mobile');
    if(m&&!m.querySelector('.tt-search')) m.insertBefore(make(), m.firstChild);
    if(location.pathname==='/search'){var i=document.querySelector('.sqs-search-page-input input, input[type="search"], .search-input');if(i){i.focus();}}
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',add);}else{add();}
  function skip(){if(document.querySelector('.tt-skip'))return;var m=document.querySelector('main')||document.getElementById('sections');if(!m)return;if(!m.id)m.id='tt-main';if(!m.hasAttribute('tabindex'))m.setAttribute('tabindex','-1');var a=document.createElement('a');a.className='tt-skip';a.href='#'+m.id;a.textContent='Skip to content';document.body.insertBefore(a,document.body.firstChild);}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',skip);}else{skip();}
  function labels(){var m={'/book-summary':'Books','/film-summaries':'Film & TV','/news-current-affairs':'News'};document.querySelectorAll('#header .header-display-desktop .header-nav-item > a').forEach(function(a){var t=m[a.getAttribute('href')];if(t&&a.textContent.trim()!==t){a.textContent=t;}});}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',labels);}else{labels();}
  window.addEventListener('load',add);
})();

}catch(e){try{console.error("[tt footer] script 1 failed",e)}catch(_){}}
/* ---- TT GROUPED NAV 2026-12-03 START ---- */
try{

(function(){
  /* Grouped section navigation for the shared masthead (desktop disclosure menus + grouped phone menu).
     2026-12-03: News first, True Crime joins History, phone menu clears the fixed header (Books was clipped), two-column phone groups. */
  var G = [
    ['News', [['UK News','/uk-news'],['World News','/news-current-affairs'],['Geopolitics','/geopolitics'],['Sport','/sport'],['Business & Money','/business-money']]],
    ['Culture', [['Books','/book-summary'],['Film & TV','/film-summaries'],['Celebrity','/celebrity']]],
    ['Science & Tech', [['Science','/science'],['Health','/health'],['AI & Technology','/science-technology-1']]],
    ['History & Crime', [['History','/history'],['True Crime','/true-crime']]],
    ['Explore', [['Explore everything','/explore'],['Science Fiction vs Reality','/science-fiction-vs-reality'],['Daily games','/games']]] /* TT 2026-12-10 Phase 2 */
  ];
  var SECTION_PATHS = ['/sport','/business-money','/health','/celebrity','/book-summary','/film-summaries','/true-crime','/science','/science-technology-1','/history','/news-current-affairs','/geopolitics','/uk-news'];
  var p = location.pathname.replace(/\/+$/, '') || '/';
  function on(u){ return p === u || p.indexOf(u + '/') === 0; }
  function pathOf(a){ try { return new URL(a.getAttribute('href'), location.href).pathname.replace(/\/+$/, '') || '/'; } catch(e){ return ''; } }
  var uid = 0;

  /* Phone menu offset: height of the fixed header bar, so the first menu row is never under it. */
  function headerOffset(){
    var bar = document.querySelector('#header .header-announcement-bar-wrapper') || document.getElementById('header');
    if (!bar) return;
    var h = Math.round(bar.getBoundingClientRect().height);
    if (h > 30 && h < 200) document.documentElement.style.setProperty('--tt-hh', h + 'px');
  }

  function desktop(){
    var list = document.querySelector('.header-display-desktop .header-nav-list');
    if (!list || list.getAttribute('data-ttg')) return;
    list.setAttribute('data-ttg', '1');
    var ul = document.createElement('ul');
    ul.className = 'tt-gnav'; ul.setAttribute('aria-label', 'Sections');
    G.forEach(function(g){
      var li = document.createElement('li'); li.className = 'tt-gnav__item';
      if (typeof g[1] === 'string') {
        var a1 = on(g[1]);
        li.innerHTML = '<a class="tt-gnav__top' + (a1 ? ' is-active' : '') + '" href="' + g[1] + '"' + (a1 ? ' aria-current="page"' : '') + '>' + g[0] + '</a>';
      } else {
        var act = g[1].some(function(x){ return on(x[1]); }), id = 'tt-gnav-menu-' + (++uid);
        li.innerHTML = '<button type="button" class="tt-gnav__top' + (act ? ' is-active' : '') + '" aria-expanded="false" aria-controls="' + id + '">' + g[0] +
          ' <svg aria-hidden="true" focusable="false" width="10" height="6" viewBox="0 0 10 6"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>' +
          '<ul class="tt-gnav__menu" id="' + id + '" hidden>' + g[1].map(function(x){
            return '<li><a href="' + x[1] + '"' + (on(x[1]) ? ' aria-current="page"' : '') + '>' + x[0] + '</a></li>';
          }).join('') + '</ul>';
      }
      ul.appendChild(li);
    });
    list.parentNode.insertBefore(ul, list);
    document.documentElement.classList.add('tt-gnav-on');

    function close(except){
      [].forEach.call(ul.querySelectorAll('button[aria-expanded="true"]'), function(b){
        if (b === except) return;
        b.setAttribute('aria-expanded', 'false'); document.getElementById(b.getAttribute('aria-controls')).hidden = true;
      });
    }
    function open(b){ close(b); b.setAttribute('aria-expanded', 'true'); document.getElementById(b.getAttribute('aria-controls')).hidden = false; }
    [].forEach.call(ul.querySelectorAll('button.tt-gnav__top'), function(b){
      var li = b.parentNode, t = null;
      b.addEventListener('click', function(){ b.getAttribute('aria-expanded') === 'true' ? close() : open(b); });
      li.addEventListener('mouseenter', function(e){ if (e.pointerType === 'touch') return; clearTimeout(t); open(b); });
      li.addEventListener('mouseleave', function(){ t = setTimeout(function(){ if (!li.contains(document.activeElement)) close(); }, 180); });
      li.addEventListener('focusout', function(e){ if (!li.contains(e.relatedTarget)) { b.setAttribute('aria-expanded','false'); document.getElementById(b.getAttribute('aria-controls')).hidden = true; } });
      li.addEventListener('keydown', function(e){
        if (e.key === 'Escape' && b.getAttribute('aria-expanded') === 'true') { close(); b.focus(); e.stopPropagation(); }
        if (e.key === 'ArrowDown' && e.target === b) { e.preventDefault(); open(b); var f = li.querySelector('.tt-gnav__menu a'); if (f) f.focus(); }
      });
    });
    document.addEventListener('click', function(e){ if (!ul.contains(e.target)) close(); });
  }

  function phone(){
    var folder = document.querySelector('.header-menu-nav-list .header-menu-nav-folder-content') || document.querySelector('.header-menu-nav-list');
    if (!folder || folder.getAttribute('data-ttg')) return;
    folder.setAttribute('data-ttg', '1');
    [].forEach.call(folder.querySelectorAll('.header-menu-nav-item'), function(it){
      var a = it.querySelector('a'); if (a && SECTION_PATHS.indexOf(pathOf(a)) > -1) it.classList.add('tt-mnav-native');
    });
    var box = document.createElement('nav'); box.className = 'tt-mnav'; box.setAttribute('aria-label', 'Sections');
    box.innerHTML = G.map(function(g){
      var links = typeof g[1] === 'string' ? [[g[0], g[1]]] : g[1];
      var act = links.some(function(x){ return on(x[1]); });
      return '<div class="tt-mnav__group' + (act ? ' is-active' : '') + '">' + (typeof g[1] === 'string' ? '' : '<p class="tt-mnav__label">' + g[0] + '</p>') +
        '<ul>' + links.map(function(x){ return '<li><a href="' + x[1] + '"' + (on(x[1]) ? ' aria-current="page"' : '') + '>' + x[0] + '</a></li>'; }).join('') + '</ul></div>';
    }).join('') + '<p class="tt-mnav__label tt-mnav__more">More from Taylor Tailored</p>';
    folder.insertBefore(box, folder.firstChild);
  }

  function run(){ try { headerOffset(); desktop(); phone(); } catch(e){} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', run);
  window.addEventListener('resize', headerOffset, {passive:true});
  document.addEventListener('click', function(e){ if (e.target.closest && e.target.closest('.header-burger-btn')) { headerOffset(); var f = document.querySelector('.header-menu-nav-folder'); if (f) f.scrollTop = 0; } }, true);
})();

}catch(e){try{console.error("[tt footer] script 2 failed",e)}catch(_){}}
/* ---- TT SECTION DESKS 2026-12-01 START ---- */
try{

(function(){
  /* Taylor Tailored section desks. Runs only on the list views of the nine section collections.
     Lead = newest post tagged "Desk lead" (else newest post). Picks = newest posts tagged "Desk pick" (else next newest).
     Browse links = tag archives. Display headlines/decks below are optional per-URL overrides. */
  var B = document.body; if (!B || !/\bview-list\b/.test(B.className)) return;
  var ID = (B.id || '').replace('collection-', '');
  var AMAZON = 'https://www.amazon.co.uk/dp/B0H6C58NX7/?tag=taylortailore-21';
  var D = {
    '69208f26a7ff916fd6f6136b': {s:'book-summary', n:'Books', v:'grid', promo:1,
      t:['Endings explained','Big ideas','Reading order'],
      h:{'life-of-pi-explained-the-two-stories-richard-parker-and-what-the-ending-means':{k:'Endings explained',a:'Yann Martel',d:'Two versions of one shipwreck, and why the novel asks you to choose between them.'},
         'the-48-laws-of-power-summary-all-48-laws-explained-and-the-five-strategies-behind-them':{k:'Big ideas',a:'Robert Greene'},
         'bridgerton-books-in-order-which-novel-each-season-adapts':{k:'Reading order',a:'Julia Quinn'}}},
    '6920901ece455d0f85afa0db': {s:'film-summaries', n:'Film & TV', v:'grid',
      t:['Endings explained','Before you watch','True stories','Book vs screen'],
      h:{'lost-in-translation-ending-explained-what-bob-whispers':{k:'Endings explained',h:'What does Bob whisper at the end of Lost in Translation?',d:'Sofia Coppola kept the final words just out of earshot. What the scene shows, what has since been uncovered, and why the mystery still works.'},
         'the-sixth-sense-ending-explained-every-clue-malcolm-was-dead':{k:'Endings explained',h:'The Sixth Sense ending and the clues you missed'},
         'ray-gunn-explained-brad-bird-sci-fi-noir':{k:'Before you watch',h:'Ray Gunn: Brad Bird’s 30-year sci-fi noir'},
         'the-cat-in-the-hat-explained-book-vs-2003-and-2026-films':{k:'Book vs screen',h:'The Cat in the Hat: the book, the 2003 film and the 2026 remake'}}},
    '6998a20d5abaef65013f8bb5': {s:'true-crime', n:'True Crime', v:'grid',
      t:['Case timelines','Court decisions','Documentary fact checks'], h:{}},
    '6920d1b8adba0c019eb1f107': {s:'science', n:'Science', v:'grid',
      t:['Space','Health','Mind','Natural world'], x:['Technology stories','/science-technology-1'], h:{}},
    '69220476a6613464505e94bc': {s:'science-technology-1', n:'AI & Technology', v:'grid', promo:1,
      t:['AI','Cybersecurity','Digital infrastructure','Platforms'], h:{}},
    '69299afa7fea7834bee13e06': {s:'history', n:'History', v:'grid', yr:1,
      t:['Disasters','World wars','Organised crime','Public inquiries'], h:{}},
    '69207a7ff4ddf279c99d3578': {s:'news-current-affairs', n:'World News', v:'news', rg:1,
      t:['Europe','Americas','Middle East','Asia-Pacific','Africa'], h:{}},
    '692b20199a33801497d15746': {s:'geopolitics', n:'Geopolitics', v:'news',
      t:['Diplomacy','Trade','Energy','Conflict'], h:{}},
    '69307a9ec42b8b141a00a2be': {s:'uk-news', n:'UK News', v:'news',
      t:['Politics','Public services','Money','Society'], h:{}}
  };
  var C = D[ID]; if (!C) return;
  B.classList.add('tt-desk', 'tt-desk--' + C.v, 'tt-desk--' + C.s);

  var path = location.pathname.replace(/\/+$/, '');
  var tagMatch = path.match(/\/tag\/([^\/]+)$/);
  var activeTag = tagMatch ? decodeURIComponent(tagMatch[1].replace(/\+/g, ' ')) : null;
  var sp = new URLSearchParams(location.search);
  var isFirst = !tagMatch && !/\/category\//.test(path) && !sp.has('offset') && !sp.has('tag') && !sp.has('category') && !sp.has('author') && !sp.has('month');

  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function slug(u){ return String(u || '').replace(/\/+$/, '').split('/').pop(); }
  function tagUrl(t){ return '/' + C.s + '/tag/' + encodeURIComponent(t).replace(/%20/g, '+'); }
  function fmt(ms, withTime){
    try {
      var o = {day:'numeric', month:'short', year:'numeric', timeZone:'Europe/London'};
      if (withTime){ o.hour = '2-digit'; o.minute = '2-digit'; o.hour12 = false; }
      return new Intl.DateTimeFormat('en-GB', o).format(new Date(ms)).replace(' at ', ', ');
    } catch(e){ return ''; }
  }
  var REG = [
    ['Middle East', /\b(israel|israeli|gaza|palestin\w*|iran|iranian|iraq|iraqi|syria|syrian|lebanon|lebanese|hezbollah|hamas|yemen|houthis?|saudi|qatar|uae|emirat\w*|jordan|kuwait|bahrain|oman|west bank|tehran|beirut|netanyahu)\b/i],
    ['Europe', /\b(ukrain\w*|russia|russian|kremlin|putin|zelensky\w*|france|french|macron|germany|german|merz|italy|italian|spain|spanish|poland|polish|netherlands|dutch|belgi\w*|sweden|swedish|norway|norwegian|denmark|danish|finland|finnish|greece|greek|portugal|portuguese|ireland|irish|austria|austrian|switzerland|swiss|hungary|hungarian|orban|czech|romania|bulgaria|serbia|croatia|bosnia|kosovo|moldova|belarus|georgia|armenia|azerbaijan|baltic|estonia|latvia|lithuania|eu|european union|brussels|vatican|pope|turkey|turkish|erdogan)\b/i],
    ['Americas', /\b(trump|biden|white house|washington|congress|senate|pentagon|united states|u\.s\.|us|america|american|americans|canada|canadian|carney|quebec|mexico|mexican|brazil|brazilian|argentin\w*|chile|chilean|colombia\w*|venezuela\w*|maduro|peru|ecuador|bolivia|cuba|cuban|haiti|caribbean|guatemala|honduras|panama|new york|california|texas|florida|epstein|supreme court)\b/i],
    ['Asia-Pacific', /\b(china|chinese|beijing|xi jinping|taiwan|hong kong|japan|japanese|tokyo|korea|korean|pyongyang|india|indian|modi|lok sabha|pakistan|bangladesh|sri lanka|nepal|afghanistan|taliban|myanmar|thailand|thai|vietnam|cambodia|laos|malaysia|singapore|indonesia\w*|philippine\w*|australia\w*|new zealand|kazakhstan|uzbek\w*|mongolia)\b/i],
    ['Africa', /\b(africa|african|nigeria\w*|kenya\w*|ethiopia\w*|sudan\w*|somalia|egypt\w*|libya|tunisia|algeria|morocco|ghana\w*|congo\w*|drc|rwanda|uganda|tanzania|zimbabwe|zambia|mozambique|angola|cameroon|mali|niger|burkina|senegal\w*|mauritania\w*|chad|sahel|namibia|botswana|malawi|eritrea|madagascar|ivory coast|benin|togo|liberia|sierra leone|guinea|gabon|burundi)\b/i]
  ];
  function region(it){
    var hits = [], txt = it.title + ' ' + (it.tags || []).join(' ');
    for (var i = 0; i < REG.length; i++) if (REG[i][1].test(txt)) hits.push(REG[i][0]);
    return hits.length === 1 ? hits[0] : '';
  }
  function kicker(it){
    var o = C.h[slug(it.fullUrl)] || {}; if (o.k) return o.k;
    var tags = it.tags || [];
    for (var i = 0; i < C.t.length; i++) if (tags.indexOf(C.t[i]) > -1) return C.t[i];
    if (C.rg) { var r = region(it); if (r) return r; }
    return '';
  }
  function img(it, w){ return it.assetUrl ? it.assetUrl + '?format=' + (w || 750) + 'w' : ''; }
  function focal(it){ var f = it.mediaFocalPoint; return f ? Math.round(f.x * 100) + '% ' + Math.round(f.y * 100) + '%' : '50% 50%'; }
  function year(it){ if (!C.yr) return ''; var m = (it.title || '').match(/\b(1[0-9]{3}|20[0-2][0-9])\b/); return m ? m[1] : ''; }
  function meta(it, news){
    var o = C.h[slug(it.fullUrl)] || {}, bits = [];
    if (o.a) bits.push('<span class="tt-meta__author">' + esc(o.a) + '</span>');
    bits.push('<time datetime="' + new Date(it.publishOn).toISOString() + '">' + esc(fmt(it.publishOn, news)) + '</time>');
    return '<p class="tt-meta">' + bits.join('<span aria-hidden="true"> · </span>') + '</p>';
  }

  /* ---------- Browse row, directly under the native intro ---------- */
  var sections = document.getElementById('sections');
  var listSection = document.querySelector('#sections .blog-list') ? document.querySelector('#sections .blog-list').closest('section') : null;
  if (!sections || !listSection) return;
  listSection.classList.add('tt-listsec');
  /* Mark the native intro (first section above the list) and hide empty spacer sections above the list. */
  var above = [].filter.call(sections.children, function(el){ return el.tagName === 'SECTION' && (el.compareDocumentPosition(listSection) & 4); });
  if (above[0]) above[0].classList.add('tt-intro');
  above.slice(1).forEach(function(el){ if (!el.innerText.trim() && !el.querySelector('img,iframe,form,input')) el.classList.add('tt-hide'); });

  var nav = document.createElement('nav');
  nav.className = 'tt-browse'; nav.setAttribute('aria-label', 'Browse ' + C.n);
  var lis = C.t.map(function(t){
    var cur = activeTag === t ? ' aria-current="page"' : '';
    return '<li><a href="' + tagUrl(t) + '"' + cur + '>' + esc(t) + '</a></li>';
  });
  if (C.x) lis.push('<li class="tt-browse__x"><a href="' + C.x[1] + '">' + esc(C.x[0]) + ' <span aria-hidden="true">→</span></a></li>');
  lis.push('<li class="tt-browse__all"><a href="/' + C.s + '"' + (isFirst ? ' aria-current="page"' : '') + '>All ' + esc(C.n) + '</a></li>');
  nav.innerHTML = '<div class="tt-wrap"><ul class="tt-browse__list">' + lis.join('') + '</ul></div>';
  sections.insertBefore(nav, listSection);

  /* Search block: the site search covers every section, so say so. */
  [].forEach.call(document.querySelectorAll('#sections .search-input'), function(i){
    i.setAttribute('placeholder', 'Search Taylor Tailored'); i.setAttribute('aria-label', 'Search Taylor Tailored');
  });

  /* ---------- Featured desk (first page only) ---------- */
  var desk = null;
  if (isFirst) {
    desk = document.createElement('section');
    desk.className = 'tt-feature tt-loading'; desk.setAttribute('aria-labelledby', 'tt-feature-h');
    desk.innerHTML = '<div class="tt-wrap"><h2 id="tt-feature-h" class="tt-vh">Featured ' + esc(C.n) + '</h2><div class="tt-feature__grid"><div class="tt-lead tt-skel"></div><div class="tt-stack tt-skel"></div></div></div>';
    sections.insertBefore(desk, listSection);
    if (C.promo) {
      var bar = document.querySelector('.sqs-announcement-bar a[href*="amazon"]');
      var promo = document.createElement('aside');
      promo.className = 'tt-promo'; promo.setAttribute('aria-label', 'From the author');
      promo.innerHTML = '<div class="tt-wrap"><div class="tt-promo__inner"><p class="tt-kicker">From the author</p><p class="tt-promo__title">Understand the AI revolution before it reshapes everything.</p><a class="tt-promo__btn" href="' + esc(AMAZON) + '" target="_blank" rel="sponsored noopener">Read the new book</a></div></div>';
      sections.insertBefore(promo, listSection);
    }
  }

  /* ---------- Latest heading above the native list ---------- */
  var latestH = document.createElement('h2');
  latestH.id = 'tt-latest'; latestH.className = 'tt-latest-h';
  latestH.textContent = activeTag ? (C.n + ': ' + activeTag) : (isFirst ? 'Latest ' + C.n : C.n + ' archive');
  var listEl = listSection.querySelector('.blog-list');
  listEl.parentNode.insertBefore(latestH, listEl);

  /* Card headings: one H1 per page, so card titles become H3 under the "Latest" H2. */
  [].forEach.call(listEl.querySelectorAll('h1.blog-title'), function(h){
    var n = document.createElement('h3'); n.className = h.className; n.innerHTML = h.innerHTML; h.parentNode.replaceChild(n, h);
  });

  function j(u){ return fetch(u + (u.indexOf('?') > -1 ? '&' : '?') + 'format=json', {credentials:'same-origin'}).then(function(r){ return r.ok ? r.json() : {}; }).catch(function(){ return {}; }); }
  var pageReq = j(location.pathname + location.search);
  var leadReq = isFirst ? j('/' + C.s + '/tag/Desk+lead') : Promise.resolve({});
  var pickReq = isFirst ? j('/' + C.s + '/tag/Desk+pick') : Promise.resolve({});

  Promise.all([pageReq, leadReq, pickReq]).then(function(r){
    var page = (r[0].items || []), leads = (r[1].items || []), picks = (r[2].items || []);
    var byUrl = {}; page.forEach(function(it){ byUrl[it.fullUrl] = it; });

    /* Enrich the native cards: kicker label, and date + time on news desks. */
    [].forEach.call(listEl.querySelectorAll('article.blog-item'), function(a){
      var link = a.querySelector('.blog-title a'); if (!link) return;
      var it = byUrl[link.getAttribute('href')]; if (!it) return;
      var k = kicker(it), y = year(it);
      var text = a.querySelector('.blog-basic-grid--text'); if (!text) return;
      if (k || y) {
        var p = document.createElement('p'); p.className = 'tt-kicker tt-card-kicker';
        p.innerHTML = (y ? '<span class="tt-year">' + y + '</span>' : '') + esc(k);
        text.insertBefore(p, text.firstChild);
      }
      if (C.v === 'news') {
        var t = a.querySelector('time.blog-date');
        if (t) { t.textContent = fmt(it.publishOn, true); t.setAttribute('datetime', new Date(it.publishOn).toISOString()); }
      }
    });

    if (!desk) return;
    var pool = page.slice();
    /* TT 2026-12-10: news desks skip sport/showbiz posts when auto-picking the lead and fill (they live on /sport, /celebrity, Film & TV). A "Desk lead"/"Desk pick" tag still overrides. */
    if (/^(news-current-affairs|uk-news|geopolitics)$/.test(C.s)) { var offDesk = /^(sport|celebrity|film & tv|reality tv|tv news)$/i; var onDesk = page.filter(function(it){ return !(it.tags || []).some(function(t){ return offDesk.test(t); }); }); if (onDesk.length) pool = onDesk; }
    var lead = leads[0] || pool[0];
    if (!lead) { desk.parentNode.removeChild(desk); return; }
    var chosen = [lead];
    var seen = {}; seen[lead.fullUrl] = 1;
    picks.concat(pool).forEach(function(it){ if (chosen.length < 4 && !seen[it.fullUrl]) { seen[it.fullUrl] = 1; chosen.push(it); } });

    var o = C.h[slug(lead.fullUrl)] || {}, news = C.v === 'news';
    var lk = kicker(lead), ly = year(lead);
    var dek = o.d || (lead.excerpt || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (dek.length > 220) dek = dek.slice(0, 217).replace(/\s+\S*$/, '') + '…';
    var leadHtml = '<article class="tt-lead">' +
      '<div class="tt-lead__panel">' +
        ((lk || ly) ? '<p class="tt-kicker">' + (ly ? '<span class="tt-year">' + ly + '</span>' : '') + esc(lk) + '</p>' : '') +
        '<h3 class="tt-lead__title"><a href="' + esc(lead.fullUrl) + '"' + '>' + esc(o.h || lead.title) + '</a></h3>' +
        (dek ? '<p class="tt-lead__dek">' + esc(dek) + '</p>' : '') + meta(lead, news) +
      '</div>' +
      (lead.assetUrl ? '<div class="tt-lead__media"><img src="' + img(lead, 1500) + '" srcset="' + img(lead, 750) + ' 750w, ' + img(lead, 1000) + ' 1000w, ' + img(lead, 1500) + ' 1500w" sizes="(max-width: 767px) 100vw, 820px" alt="" style="object-position:' + focal(lead) + '" fetchpriority="high"></div>' : '') +
    '</article>';
    var stack = chosen.slice(1).map(function(it){
      var oo = C.h[slug(it.fullUrl)] || {}, k = kicker(it), y = year(it);
      return '<article class="tt-row"><div class="tt-row__text">' +
        ((k || y) ? '<p class="tt-kicker">' + (y ? '<span class="tt-year">' + y + '</span>' : '') + esc(k) + '</p>' : '') +
        '<h3 class="tt-row__title"><a href="' + esc(it.fullUrl) + '"' + '>' + esc(oo.h || it.title) + '</a></h3>' + meta(it, news) +
        '</div>' + (it.assetUrl ? '<img class="tt-row__thumb" src="' + img(it, 300) + '" alt="" loading="lazy" style="object-position:' + focal(it) + '">' : '') + '</article>';
    }).join('');
    desk.querySelector('.tt-feature__grid').innerHTML = leadHtml + '<div class="tt-stack">' + stack + '</div>';
    desk.classList.remove('tt-loading');

    /* Do not repeat the featured stories at the top of Latest. */
    var shown = {}; chosen.forEach(function(it){ shown[it.fullUrl] = 1; });
    [].forEach.call(listEl.querySelectorAll('article.blog-item'), function(a){
      var link = a.querySelector('.blog-title a');
      if (link && shown[link.getAttribute('href')]) a.classList.add('tt-dup');
    });
  });
})();

}catch(e){try{console.error("[tt footer] script 3 failed",e)}catch(_){}}
/* ---- TT HISTORY ERAS 2026-12-02 START (2026-12-02 05:25 nav-filters: exits when TTA_ON) ---- */
try{

(function(){
  /* History era + topic filter. Runs on /history list views only. Data = Squarespace tag archives (JSON).
     Era tags are "Era: …" (one per post). Topic tags are the desk topics. State lives in the URL: /history?era=…&topic=… */
  var B = document.body;
  if (window.TTA_ON) return; /* 2026-12-02 nav filters: the History archive browser (intro code block) now owns filtering on /history */
  if (!B || B.id !== 'collection-69299afa7fea7834bee13e06' || !/\bview-list\b/.test(B.className)) return;
  var BASE = '/history';
  var ERAS = [
    {k:'ancient',       t:'Era: Ancient world',    n:'Ancient world',  d:'Before AD 500'},
    {k:'medieval',      t:'Era: Medieval',         n:'Medieval',       d:'500 to 1500'},
    {k:'early-modern',  t:'Era: Early modern',     n:'Early modern',   d:'1500 to 1800'},
    {k:'1800s',         t:'Era: 1800s',            n:'1800s',          d:'1800 to 1900'},
    {k:'1900-1945',     t:'Era: 1900 to 1945',     n:'1900–1945',      d:'The world wars'},
    {k:'1946-1999',     t:'Era: 1946 to 1999',     n:'1946–1999',      d:'The Cold War years'},
    {k:'21st-century',  t:'Era: 21st century',     n:'21st century',   d:'2000 to today'},
    {k:'across-the-ages',t:'Era: Across the ages', n:'Across the ages',d:'Big-picture history'}
  ];
  var TOPICS = ['Disasters','World wars','Organised crime','Public inquiries'].map(function(t){ return {k:t.toLowerCase().replace(/\s+/g,'-'), t:t, n:t}; });
  function byKey(list, k){ for (var i = 0; i < list.length; i++) if (list[i].k === k) return list[i]; return null; }
  function byTag(list, t){ for (var i = 0; i < list.length; i++) if (list[i].t.toLowerCase() === String(t).toLowerCase()) return list[i]; return null; }

  /* Tag archive pages for an era or topic open the same filtered view on /history. */
  var path = location.pathname.replace(/\/+$/, '');
  var tm = path.match(/^\/history\/tag\/([^\/]+)$/);
  if (tm) {
    var tg = decodeURIComponent(tm[1].replace(/\+/g, ' '));
    var e0 = byTag(ERAS, tg), t0 = byTag(TOPICS, tg);
    if (e0 || t0) { /* TT PERF 2026-12-10: no client-side redirect; the native tag page stays crawlable */ return; }
  }
  var onBase = path === BASE;

  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function tagUrl(t){ return BASE + '/tag/' + encodeURIComponent(t).replace(/%20/g, '+'); }
  function fmt(ms){ try { return new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'short', year:'numeric', timeZone:'Europe/London'}).format(new Date(ms)); } catch(e){ return ''; } }
  function strip(h){ return String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, '’').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim(); }
  function img(it, w){ return it.assetUrl ? it.assetUrl + '?format=' + w + 'w' : ''; }
  function focal(it){ var f = it.mediaFocalPoint; return f ? Math.round(f.x * 100) + '% ' + Math.round(f.y * 100) + '%' : '50% 50%'; }
  function year(it){ var m = (it.title || '').match(/\b(1[0-9]{3}|20[0-2][0-9])\b/); return m ? m[1] : ''; }

  var sections = document.getElementById('sections');
  var listSec = document.querySelector('#sections .tt-listsec') || (document.querySelector('#sections .blog-list') || {closest:function(){return null;}}).closest('section');
  if (!sections || !listSec) return;

  /* ---------- Filter panel (replaces the desk's topic-only browse row) ---------- */
  var nav = document.querySelector('.tt-browse');
  if (!nav) { nav = document.createElement('nav'); nav.className = 'tt-browse'; sections.insertBefore(nav, listSec); }
  nav.className = 'tt-browse tt-filters';
  nav.setAttribute('aria-label', 'Filter History articles');
  function chip(kind, o){
    return '<li><button type="button" class="tt-chip tt-chip--' + kind + '" data-' + kind + '="' + o.k + '" aria-pressed="false">' +
      '<span class="tt-chip__n">' + esc(o.n) + '</span>' + (o.d ? '<span class="tt-chip__d">' + esc(o.d) + '</span>' : '') + '</button></li>';
  }
  nav.innerHTML = '<div class="tt-wrap">' +
    '<div class="tt-frow"><p class="tt-flabel" id="tt-fl-era">Era</p><ul class="tt-chips tt-chips--era" aria-labelledby="tt-fl-era">' + ERAS.map(function(e){ return chip('era', e); }).join('') + '</ul></div>' +
    '<div class="tt-frow"><p class="tt-flabel" id="tt-fl-topic">Topic</p><ul class="tt-chips tt-chips--topic" aria-labelledby="tt-fl-topic">' + TOPICS.map(function(t){ return chip('topic', t); }).join('') + '</ul></div>' +
    '<div class="tt-fstatus"><p class="tt-fstatus__txt" role="status" aria-live="polite"></p><button type="button" class="tt-fclear" hidden>Clear filters</button></div>' +
    '</div>';

  /* Results area, shown in place of the featured desk and native list while a filter is on. */
  var res = document.createElement('section');
  res.className = 'tt-results'; res.hidden = true; res.setAttribute('aria-labelledby', 'tt-results-h');
  res.innerHTML = '<div class="tt-wrap"><h2 class="tt-latest-h" id="tt-results-h" tabindex="-1"></h2><p class="tt-results__meta"></p><div class="tt-rgrid"></div><div class="tt-results__foot"></div></div>';
  sections.insertBefore(res, listSec);
  var rH = res.querySelector('#tt-results-h'), rMeta = res.querySelector('.tt-results__meta'), rGrid = res.querySelector('.tt-rgrid'), rFoot = res.querySelector('.tt-results__foot');
  var statusTxt = nav.querySelector('.tt-fstatus__txt'), clearBtn = nav.querySelector('.tt-fclear');

  /* ---------- Data ---------- */
  var cache = {};
  function getJSON(u){ return fetch(u + (u.indexOf('?') > -1 ? '&' : '?') + 'format=json', {credentials:'same-origin'}).then(function(r){ if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function fetchTag(tag){
    if (cache[tag]) return cache[tag];
    var out = [], seen = {};
    function page(u, n){
      return getJSON(u).then(function(j){
        (j.items || []).forEach(function(it){ if (!seen[it.id]) { seen[it.id] = 1; out.push(it); } });
        var p = j.pagination;
        if (p && p.nextPage && p.nextPageUrl && n < 40) return page(p.nextPageUrl, n + 1);
        return out;
      });
    }
    cache[tag] = page(tagUrl(tag), 0).catch(function(e){ delete cache[tag]; throw e; });
    return cache[tag];
  }

  /* ---------- State ---------- */
  var PAGE = 12, state = {era:null, topic:null}, shown = 0, items = [], token = 0;
  function readURL(){
    var sp = new URLSearchParams(location.search);
    return {era: byKey(ERAS, sp.get('era')), topic: byKey(TOPICS, sp.get('topic'))};
  }
  function writeURL(push){
    var sp = new URLSearchParams();
    if (state.era) sp.set('era', state.era.k);
    if (state.topic) sp.set('topic', state.topic.k);
    var u = BASE + (sp.toString() ? '?' + sp.toString() : '');
    if (u !== location.pathname + location.search) history[push ? 'pushState' : 'replaceState']({tt:1}, '', u);
  }
  var native = function(){ return [].slice.call(document.querySelectorAll('.tt-feature, .tt-promo, #tt-latest')).concat([listSec.querySelector('.blog-list'), listSec.querySelector('.blog-list-pagination')]).filter(Boolean); };
  function showNative(on){ native().forEach(function(el){ el.classList.toggle('tt-off', !on); }); res.hidden = on; }

  function syncChips(){
    [].forEach.call(nav.querySelectorAll('.tt-chip--era'), function(b){ b.setAttribute('aria-pressed', String(!!state.era && b.getAttribute('data-era') === state.era.k)); });
    [].forEach.call(nav.querySelectorAll('.tt-chip--topic'), function(b){ b.setAttribute('aria-pressed', String(!!state.topic && b.getAttribute('data-topic') === state.topic.k)); });
    clearBtn.hidden = !(state.era || state.topic);
    /* Keep the selected chip in view on phones. */
    [].forEach.call(nav.querySelectorAll('.tt-chip[aria-pressed="true"]'), function(b){
      var ul = b.closest('.tt-chips'); if (ul && ul.scrollWidth > ul.clientWidth) {
        var li = b.parentNode, target = li.offsetLeft - 18;
        if (target < ul.scrollLeft || li.offsetLeft + li.offsetWidth > ul.scrollLeft + ul.clientWidth) ul.scrollTo({left: Math.max(0, target), behavior: 'smooth'});
      }
    });
  }

  function label(){
    if (state.era && state.topic) return state.topic.n + ': ' + state.era.n;
    if (state.era) return state.era.n;
    return state.topic.n;
  }
  function card(it){
    var y = year(it), k = '';
    if (!state.topic) { for (var i = 0; i < TOPICS.length; i++) if ((it.tags || []).indexOf(TOPICS[i].t) > -1) { k = TOPICS[i].n; break; } }
    if (!k && !state.era) { for (var e = 0; e < ERAS.length; e++) if ((it.tags || []).indexOf(ERAS[e].t) > -1) { k = ERAS[e].n; break; } }
    var dek = strip(it.excerpt); if (dek.length > 200) dek = dek.slice(0, 197).replace(/\s+\S*$/, '') + '…';
    return '<article class="tt-card">' +
      (it.assetUrl ? '<div class="tt-card__media"><img src="' + img(it, 750) + '" srcset="' + img(it, 300) + ' 300w, ' + img(it, 500) + ' 500w, ' + img(it, 750) + ' 750w" sizes="(max-width: 767px) 96px, (max-width: 1023px) 45vw, 380px" alt="" loading="lazy" decoding="async" style="object-position:' + focal(it) + '"></div>' : '<div class="tt-card__media tt-card__media--none"></div>') +
      '<div class="tt-card__text">' +
        ((k || y) ? '<p class="tt-kicker">' + (y ? '<span class="tt-year">' + y + '</span>' : '') + esc(k) + '</p>' : '') +
        '<h3 class="tt-card__title"><a href="' + esc(it.fullUrl) + '">' + esc(it.title) + '</a></h3>' +
        (dek ? '<p class="tt-card__dek">' + esc(dek) + '</p>' : '') +
        '<p class="tt-meta"><time datetime="' + new Date(it.publishOn).toISOString() + '">' + esc(fmt(it.publishOn)) + '</time></p>' +
      '</div></article>';
  }
  function renderMore(focusFirst){
    var next = items.slice(shown, shown + PAGE);
    rGrid.insertAdjacentHTML('beforeend', next.map(card).join(''));
    var firstNew = rGrid.children[shown];
    shown += next.length;
    var left = items.length - shown;
    rFoot.innerHTML = left > 0 ? '<button type="button" class="tt-more">Show ' + Math.min(PAGE, left) + ' more <span class="tt-more__n">(' + shown + ' of ' + items.length + ')</span></button>' : '';
    if (focusFirst && firstNew) { var a = firstNew.querySelector('a'); if (a) a.focus({preventScroll:false}); }
  }
  function skeleton(){ var s = ''; for (var i = 0; i < 6; i++) s += '<div class="tt-card tt-card--skel" aria-hidden="true"><div class="tt-card__media"></div><div class="tt-card__text"><span></span><span></span><span></span></div></div>'; return s; }

  function apply(opts){
    opts = opts || {};
    syncChips();
    if (!state.era && !state.topic) {
      showNative(true); statusTxt.textContent = opts.announce ? 'Showing all History articles.' : ''; return;
    }
    showNative(false);
    var my = ++token;
    rH.textContent = label();
    rMeta.textContent = state.era ? state.era.d : '';
    rGrid.innerHTML = skeleton(); rFoot.innerHTML = ''; res.setAttribute('aria-busy', 'true');
    statusTxt.textContent = 'Loading…';
    var src = state.era ? state.era.t : state.topic.t;
    fetchTag(src).then(function(list){
      if (my !== token) return;
      items = state.era && state.topic ? list.filter(function(it){ return (it.tags || []).indexOf(state.topic.t) > -1; }) : list.slice();
      items.sort(function(a, b){ return b.publishOn - a.publishOn; });
      shown = 0; rGrid.innerHTML = ''; res.removeAttribute('aria-busy');
      var n = items.length, word = n === 1 ? 'article' : 'articles';
      rMeta.textContent = n + ' ' + word + (state.era ? ' · ' + state.era.d : '');
      statusTxt.textContent = n + ' ' + word + ' · ' + label();
      if (!n && !(state.era && state.topic)) { rGrid.innerHTML = '<div class="tt-empty"><p class="tt-empty__t">No articles here yet.</p></div>'; return; }
      if (!n) {
        rGrid.innerHTML = '<div class="tt-empty"><p class="tt-empty__t">No ' + esc(state.topic ? state.topic.n.toLowerCase() : '') + ' articles from this era yet.</p>' +
          '<p class="tt-empty__a"><button type="button" class="tt-empty__btn" data-drop="topic">See all ' + esc(state.era.n) + '</button> <button type="button" class="tt-empty__btn tt-empty__btn--ghost" data-drop="era">All ' + esc(state.topic.n) + '</button></p></div>';
        return;
      }
      renderMore(false);
    }).catch(function(){
      if (my !== token) return;
      res.removeAttribute('aria-busy');
      rGrid.innerHTML = '<div class="tt-empty"><p class="tt-empty__t">These articles didn’t load.</p><p class="tt-empty__a"><button type="button" class="tt-empty__btn" data-retry="1">Try again</button></p></div>';
      statusTxt.textContent = 'Articles didn’t load.';
    });
  }

  function go(next){
    state = next;
    if (!onBase) { var sp = new URLSearchParams(); if (state.era) sp.set('era', state.era.k); if (state.topic) sp.set('topic', state.topic.k); location.href = BASE + (sp.toString() ? '?' + sp : ''); return; }
    writeURL(true); apply({announce:true});
  }

  nav.addEventListener('click', function(e){
    var b = e.target.closest('button'); if (!b) return;
    if (b === clearBtn) { go({era:null, topic:null}); var f = nav.querySelector('.tt-chip'); if (f) f.focus(); return; }
    var ek = b.getAttribute('data-era'), tk = b.getAttribute('data-topic');
    if (ek) { var e1 = byKey(ERAS, ek); go({era: state.era && state.era.k === ek ? null : e1, topic: state.topic}); }
    if (tk) { var t1 = byKey(TOPICS, tk); go({era: state.era, topic: state.topic && state.topic.k === tk ? null : t1}); }
  });
  res.addEventListener('click', function(e){
    var b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('tt-more')) { renderMore(true); return; }
    if (b.getAttribute('data-retry')) { apply(); return; }
    var d = b.getAttribute('data-drop');
    if (d === 'topic') go({era: state.era, topic: null});
    if (d === 'era') go({era: null, topic: state.topic});
  });
  window.addEventListener('popstate', function(){ if (!onBase) return; state = readURL(); apply({announce:true}); });

  /* Initial state from the URL. Other query strings (offset, search) keep the native view. */
  if (onBase) {
    state = readURL();
    if (state.era || state.topic) { writeURL(false); apply(); } else syncChips();
  } else syncChips();
  window.addEventListener('load', function(){ syncChips(); });
})();

}catch(e){try{console.error("[tt footer] script 4 failed",e)}catch(_){}}
/* ---- TT HUB DESKS 2026-12-02 START (2026-12-02 05:25 nav-filters: Newest/Oldest sort) ---- */
try{

(function(){
  /* Taylor Tailored hub desks: /health and /celebrity.
     Each hub merges posts carrying one tag from several section collections. Posts keep their own URLs.
     Lead = newest post tagged "<Hub> lead" (else newest). Picks = next three newest. */
  var B = document.body; if (!B) return;
  var ID = (B.id || '').replace('collection-', '');
  function rx(s){ return new RegExp(s, 'i'); }
  var HUBS = {
    '696b842decab043c79de194e': {s:'health', n:'Health', tag:'Health', lead:'Health lead',
      intro:'NHS and public health news, medical research and the science of the body, checked against the evidence.',
      src:[['uk-news','uk'],['news-current-affairs','world'],['geopolitics','world'],['science','science'],['science-technology-1','science'],['history','history']],
      f:[['uk','UK health'],['world','World health'],['science','Medical science'],['history','Health history']]},
    '6b0f7a97cbf1d82e670cce6a': {s:'celebrity', n:'Celebrity', tag:'Celebrity', lead:'Celebrity lead',
      intro:'Celebrity news, deaths and tributes, court cases and awards, with what has been confirmed and who said it.',
      src:[['news-current-affairs','news'],['uk-news','news'],['film-summaries','screen'],['celebrity','news']],
      f:[['obit','Tributes'],['court','Courts'],['music','Music'],['screen','Film & TV'],['awards','Awards']],
      rules:{
        obit: rx('\\b(dies|died|death|tributes?|remembered|obituar\\w*)\\b'),
        court: rx('\\b(court|trial|lawsuit|sued|restraining|injunction|accused|charged|ofcom|arrest\\w*|allegations?|guilty)\\b'),
        music: rx('\\b(music|singer|rapper|band|album|songs?|tour|grammys?|vmas?|guitarist|beach boys|u2|swift|eilish|sheeran|kanye|rihanna|dua lipa|macklemore|duran duran)\\b'),
        awards: rx('\\b(oscars?|baftas?|golden globes?|grammys?|emmys|vmas?|awards?)\\b'),
        screen: rx('\\b(actor|actress|film|films|tv|television|series|oscars?|baftas?|emmys|traitors|love island|celebrity|presenter|broadcaster|channel 4|bbc|documentary|star)\\b')
      }}
  };
  var C = HUBS[ID]; if (!C) return;
  B.classList.add('tt-desk', 'tt-desk--grid', 'tt-hub', 'tt-hub--' + C.s);

  var sections = document.getElementById('sections'); if (!sections) return;
  [].forEach.call(sections.children, function(el){ if (el.tagName === 'SECTION' && !el.querySelector('.tt-hub-static')) el.classList.add('tt-hide'); });

  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function fmt(ms){ try { return new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'short', year:'numeric', timeZone:'Europe/London'}).format(new Date(ms)); } catch(e){ return ''; } }
  function img(it, w){ return it.assetUrl ? it.assetUrl + '?format=' + (w || 750) + 'w' : ''; }
  function focal(it){ var f = it.mediaFocalPoint; return f ? Math.round(f.x * 100) + '% ' + Math.round(f.y * 100) + '%' : '50% 50%'; }
  function plain(h){ return String(h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
  function keys(it){
    if (!C.rules) return [it._g];
    var t = it.title + ' ' + (it.tags || []).join(' '), out = [];
    if ((it.tags || []).some(function(g){ return /^obituar/i.test(g); })) out.push('obit');
    C.f.forEach(function(f){ if (out.indexOf(f[0]) < 0 && C.rules[f[0]].test(t)) out.push(f[0]); });
    if (it._g === 'screen' && out.indexOf('screen') < 0) out.push('screen');
    return out;
  }
  function label(it){
    var k = keys(it)[0]; if (!k) return C.n;
    for (var i = 0; i < C.f.length; i++) if (C.f[i][0] === k) return C.f[i][1];
    return C.n;
  }
  function meta(it){ return '<p class="tt-meta"><time datetime="' + new Date(it.publishOn).toISOString() + '">' + esc(fmt(it.publishOn)) + '</time></p>'; }

  /* ---------- Page scaffold ---------- */
  var wrap = document.createElement('div');
  wrap.className = 'tt-hubpage';
  wrap.innerHTML =
    '<section class="tt-hubintro"><div class="tt-wrap"><h1>' + esc(C.n) + '</h1><p>' + esc(C.intro) + '</p></div></section>' +
    '<nav class="tt-browse" aria-label="Browse ' + esc(C.n) + '"><div class="tt-wrap"><ul class="tt-browse__list">' +
      '<li><button type="button" data-f="" aria-pressed="true">All ' + esc(C.n) + '</button></li>' +
      C.f.map(function(f){ return '<li><button type="button" data-f="' + f[0] + '" aria-pressed="false">' + esc(f[1]) + '</button></li>'; }).join('') +
    '</ul><label class="tt-hubsort"><span>Sort</span><select data-sort><option value="new">Newest first</option><option value="old">Oldest first</option></select></label></div></nav>' +
    '<section class="tt-feature tt-loading" aria-labelledby="tt-feature-h"><div class="tt-wrap"><h2 id="tt-feature-h" class="tt-vh">Featured ' + esc(C.n) + '</h2><div class="tt-feature__grid"><div class="tt-lead tt-skel"></div><div class="tt-stack tt-skel"></div></div></div></section>' +
    '<section class="tt-hublist"><div class="tt-wrap"><h2 class="tt-latest-h" id="tt-latest">Latest ' + esc(C.n) + '</h2><div class="tt-hgrid" aria-live="polite"></div>' +
      '<p class="tt-hubmore"><button type="button" class="tt-more" hidden>More ' + esc(C.n) + ' stories</button></p></div></section>';
  sections.insertBefore(wrap, sections.firstChild);
  var feature = wrap.querySelector('.tt-feature'), grid = wrap.querySelector('.tt-hgrid'), more = wrap.querySelector('.tt-more'), heading = wrap.querySelector('#tt-latest');

  /* ---------- Data ---------- */
  var feeds = C.src.map(function(s){ return {c:s[0], g:s[1], next:(s[0] === 'celebrity' ? '/celebrity' : '/' + s[0] + '/tag/' + encodeURIComponent(C.tag).replace(/%20/g, '+'))}; });
  var items = [], seen = {}, chosen = {}, filter = '', shown = 24, order = /[?&]sort=oldest\b/.test(location.search) ? 'old' : 'new';
  function j(u){ return fetch(u + (u.indexOf('?') > -1 ? '&' : '?') + 'format=json', {credentials:'same-origin'}).then(function(r){ return r.ok ? r.json() : {}; }).catch(function(){ return {}; }); }
  function pull(f){
    if (!f.next) return Promise.resolve();
    var u = f.next; f.next = null;
    return j(u).then(function(d){
      (d.items || []).forEach(function(it){ if (!seen[it.fullUrl]) { seen[it.fullUrl] = 1; it._g = f.g; items.push(it); } });
      if (d.pagination && d.pagination.nextPage && d.pagination.nextPageUrl) f.next = d.pagination.nextPageUrl;
    });
  }
  function pullAll(){ return Promise.all(feeds.map(pull)).then(function(){ items.sort(function(a, b){ return b.publishOn - a.publishOn; }); }); }
  function anyMore(){ return feeds.some(function(f){ return !!f.next; }); }

  function card(it){
    return '<article class="tt-hcard">' +
      (it.assetUrl ? '<div class="tt-hcard__media"><img src="' + img(it, 750) + '" alt="" loading="lazy" style="object-position:' + focal(it) + '"></div>' : '') +
      '<div class="tt-hcard__text"><p class="tt-kicker">' + esc(label(it)) + '</p>' +
      '<h3 class="tt-hcard__title"><a href="' + esc(it.fullUrl) + '">' + esc(it.title) + '</a></h3>' + meta(it) +
      (it.excerpt ? '<p class="tt-hcard__dek">' + esc(plain(it.excerpt)) + '</p>' : '') + '</div></article>';
  }
  function renderFeature(){
    var lead = null;
    for (var i = 0; i < items.length; i++) if ((items[i].tags || []).indexOf(C.lead) > -1) { lead = items[i]; break; }
    lead = lead || items[0];
    if (!lead) { feature.parentNode.removeChild(feature); return; }
    var pick = [lead]; chosen = {}; chosen[lead.fullUrl] = 1;
    items.forEach(function(it){ if (pick.length < 4 && !chosen[it.fullUrl]) { chosen[it.fullUrl] = 1; pick.push(it); } });
    var dek = plain(lead.excerpt); if (dek.length > 220) dek = dek.slice(0, 217).replace(/\s+\S*$/, '') + '…';
    var html = '<article class="tt-lead"><div class="tt-lead__panel"><p class="tt-kicker">' + esc(label(lead)) + '</p>' +
      '<h3 class="tt-lead__title"><a href="' + esc(lead.fullUrl) + '">' + esc(lead.title) + '</a></h3>' +
      (dek ? '<p class="tt-lead__dek">' + esc(dek) + '</p>' : '') + meta(lead) + '</div>' +
      (lead.assetUrl ? '<div class="tt-lead__media"><img src="' + img(lead, 1500) + '" srcset="' + img(lead, 750) + ' 750w, ' + img(lead, 1000) + ' 1000w, ' + img(lead, 1500) + ' 1500w" sizes="(max-width: 767px) 100vw, 820px" alt="" style="object-position:' + focal(lead) + '" fetchpriority="high"></div>' : '') +
      '</article><div class="tt-stack">' + pick.slice(1).map(function(it){
        return '<article class="tt-row"><div class="tt-row__text"><p class="tt-kicker">' + esc(label(it)) + '</p>' +
          '<h3 class="tt-row__title"><a href="' + esc(it.fullUrl) + '">' + esc(it.title) + '</a></h3>' + meta(it) + '</div>' +
          (it.assetUrl ? '<img class="tt-row__thumb" src="' + img(it, 300) + '" alt="" loading="lazy" style="object-position:' + focal(it) + '">' : '') + '</article>';
      }).join('') + '</div>';
    feature.querySelector('.tt-feature__grid').innerHTML = html;
    feature.classList.remove('tt-loading');
  }
  function list(){
    var l = items.filter(function(it){ return filter ? keys(it).indexOf(filter) > -1 : (order === 'old' || !chosen[it.fullUrl]); }); return order === 'old' ? l.slice().reverse() : l;
  }
  function renderGrid(){
    var l = list(), name = '';
    C.f.forEach(function(f){ if (f[0] === filter) name = f[1]; });
    heading.textContent = (filter ? name : (order === 'old' ? 'All ' + C.n : 'Latest ' + C.n)) + (order === 'old' ? ', oldest first' : '');
    feature.hidden = !!filter || order === 'old';
    grid.innerHTML = l.slice(0, shown).map(card).join('') || '<p class="tt-hubempty">No stories here yet.</p>';
    more.hidden = !(l.length > shown || anyMore());
  }
  function fill(){
    /* Keep loading pages until the current view has enough stories or every feed is exhausted. */
    if ((order !== 'old' && list().length >= shown) || !anyMore()) { renderGrid(); return Promise.resolve(); }
    return pullAll().then(fill);
  }

  pullAll().then(function(){ renderFeature(); return fill(); });

  var sortSel = wrap.querySelector('select[data-sort]'); sortSel.value = order;
  sortSel.addEventListener('change', function(){ order = sortSel.value; shown = 24; try { var u = new URL(location.href); if (order === 'old') u.searchParams.set('sort', 'oldest'); else u.searchParams.delete('sort'); history.replaceState(history.state, '', u.pathname + u.search); } catch (e) {} sortSel.disabled = true; fill().then(function(){ sortSel.disabled = false; renderGrid(); }); });
  more.addEventListener('click', function(){ shown += 24; more.disabled = true; fill().then(function(){ more.disabled = false; }); });
  [].forEach.call(wrap.querySelectorAll('.tt-browse button'), function(b){
    b.addEventListener('click', function(){
      filter = b.getAttribute('data-f'); shown = 24;
      [].forEach.call(wrap.querySelectorAll('.tt-browse button'), function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      fill().then(function(){ if (filter) heading.scrollIntoView({block:'start'}); });
    });
  });
})();

}catch(e){try{console.error("[tt footer] script 5 failed",e)}catch(_){}}
/* ---- TT TAG DESKS 2026-12-04 START ---- */
try{

(function(){
  /* Taylor Tailored tag desks: /sport and /business-money (replaces TT SPORT DESK 2026-12-04).
     Each desk merges posts in its own collection with posts carrying its tag in every other section (they keep their own URLs).
     Classification: tags "<Prefix>: <chip>" and "<TypePrefix>: <type>"; title rules are the fallback for untagged posts.
     Lead = newest post tagged "<Desk> lead", else newest. URL state: ?sport|topic= &type|region= &sort=oldest &q= */
  var B = document.body; if (!B) return;
  function rx(s){ return new RegExp('\\b(' + s + ')\\b', 'i'); }
  var ALL_SRC = ['news-current-affairs', 'uk-news', 'geopolitics', 'history', 'science', 'science-technology-1', 'true-crime', 'film-summaries', 'book-summary'];
  var DESKS = {
    '6b12eeaebcb5970e1d3abc29': {
      s: 'sport', n: 'Sport', all: 'All Sport', tag: 'Sport', lead: 'Sport lead',
      intro: 'Football, boxing, tennis, motorsport and more: results with real tactical analysis, the deals and rows off the field, and the history behind the headlines.',
      placeholder: 'Search Sport: team, player, event',
      chipParam: 'sport', chipAria: 'Browse Sport by sport', chipPrefix: 'Sport: ', chipDefault: 'other',
      chips: [
        ['football', 'Football', 'Football', rx('football\\w*|premier league|champions league|europa league|fa cup|world cup|uefa|fifa|wsl|women\'s super league|striker|goalkeeper|arsenal|chelsea|liverpool|man(chester)? (city|united|utd)|tottenham|spurs|newcastle|everton|aston villa|west ham|brentford|crystal palace|celtic|rangers|wrexham|real madrid|barcelona|psg|bayern|messi|ronaldo|haaland|bellingham|infantino|tuchel|guardiola|pochettino|carrick')],
        ['nfl', 'NFL', 'NFL', rx('nfl|american football|super bowl|quarterback|touchdown|kansas city chiefs|green bay|packers|dallas cowboys|49ers|patriots|travis kelce|josh jacobs')],
        ['nba', 'NBA', 'NBA', rx('nba|basketball|knicks|lakers|celtics|76ers|golden state|wembanyama|lebron')],
        ['boxing', 'Boxing & combat', 'Boxing and combat', rx('boxing|boxer|heavyweight|ufc|mma|wwe|wrestl\\w*|fury v|usyk|joshua')],
        ['tennis', 'Tennis', 'Tennis', rx('tennis|wimbledon|atp|wta|davis cup|alcaraz|sinner|djokovic|us open|australian open|roland garros')],
        ['motorsport', 'Motorsport', 'Motorsport', rx('formula 1|formula one|f1|grand prix|motogp|nascar|indycar|verstappen|hamilton|norris|russell')],
        ['cricket', 'Cricket', 'Cricket', rx('cricket|ashes|test match|ipl|t20')],
        ['rugby', 'Rugby', 'Rugby', rx('rugby|six nations|scrum')],
        ['golf', 'Golf', 'Golf', rx('golf|ryder cup|pga|lpga|the masters|open championship')],
        ['us', 'Other US sports', 'US sports', rx('nhl|mlb|ice hockey|baseball|stanley cup|world series|mls')],
        ['other', 'Olympic & other', 'Olympic and other', rx('olympic\\w*|paralympic\\w*|athletics|marathon|rowing|cycling|tour de france|snooker|darts|sailgp|sailing|swimming|aquatics|fencing|horse racing|grand national')]
      ],
      /* NFL and NBA are tested before Football so "American football" never lands in Football (soccer). */
      match: ['nfl', 'nba', 'us', 'football', 'boxing', 'tennis', 'motorsport', 'cricket', 'rugby', 'golf', 'other'],
      typeParam: 'type', typeLabel: 'Type', typeAll: 'All types', typePrefix: 'Sport format: ', typeDefault: 'news', typeOnTitle: true,
      types: [
        ['analysis', 'Match analysis', rx('\\d+\\s*[-–]\\s*\\d+|how did|lose|beat|defeat|win|won|title race|comeback|tactical|rout')],
        ['news', 'News and transfers', rx('sign\\w*|transfer|deal|sack\\w*|appoint\\w*|contract|retires?|squad|bid|move')],
        ['explainers', 'Explainers', rx('why|how many|what (is|are|does)|explained|which|can a')],
        ['off', 'Off the field', rx('court|trial|guilty|sentenced|arrest\\w*|pardon\\w*|takeover|owners?|scandal|fifa|uefa|cyber|violence|charges?|verdict')],
        ['history', 'History and tributes', rx('dies|died|death|tributes?|remember\\w*|obituar\\w*|disaster|history|documentary|19\\d\\d')]
      ],
      typeOrder: 'reverse'
    },
    '6b12fd5da4ff3442fb909ca4': {
      s: 'business-money', n: 'Business & Money', all: 'All Business & Money', tag: 'Business', lead: 'Business lead',
      intro: 'Interest rates, budgets, markets and the companies behind the headlines, and what each one means for your bills, pay, pension and mortgage.',
      placeholder: 'Search: company, tax, mortgage, tariff',
      chipParam: 'topic', chipAria: 'Browse Business & Money by topic', chipPrefix: 'Business: ', chipDefault: 'economy',
      chips: [
        ['economy', 'Economy', 'Economy', rx('inflation|interest rates?|rate cut|bank of england|federal reserve|the fed|gdp|recession|economy|economic|unemployment|jobs market|budget|chancellor|national debt|borrowing')],
        ['money', 'Personal finance', 'Personal finance', rx('mortgages?|energy bills?|price cap|ofgem|pensions?|triple.lock|benefits?|universal credit|dwp|savings|isa|council tax|cost of living|black friday|refunds?|rents?|house prices|stamp duty|minimum wage|wages?|student loans?|hmrc|petrol prices|water bills|scams?')],
        ['markets', 'Markets & companies', 'Markets and companies', rx('stocks?|stock market|markets|wall street|ftse|nasdaq|ipo|takeover|merger|profits?|bankrupt\\w*|bankruptcy|administration|job cuts|jobs at risk|oil prices|shares|ceo|retail')],
        ['trade', 'Trade & tariffs', 'Trade and tariffs', rx('tariffs?|trade deal|trade war|trade truce|trade surplus|protectionism|exports?|imports?')]
      ],
      match: ['money', 'trade', 'economy', 'markets'],
      typeParam: 'region', typeLabel: 'Region', typeAll: 'All regions', typePrefix: '', typeDefault: 'global', typeOnTitle: false,
      types: [
        ['uk', 'UK', rx('uk-news|uk|britain|british|bank of england|reeves|ftse|hmrc|dwp|ofgem|scottish|scotland|wales|poundland|burnham|starmer|labour|obr|nhs')],
        ['us', 'US', /\bUS\b|\bU\.S\.|\b(America\w*|Federal Reserve|Fed|Wall Street|Nasdaq|Trump|Thanksgiving|Disney|Nike)\b/],
        ['europe', 'Europe', rx('eu|europe\\w*|france|french|germany|german|czech|switzerland|swiss|norway|norwegian|italy|spain|ukraine|russia\\w*')],
        ['asia', 'Asia-Pacific', rx('china|chinese|japan\\w*|india\\w*|korea\\w*|asia\\w*|asia-pacific|taiwan|xi')],
        ['global', 'Global', null]
      ],
      typeOrder: 'forward'
    }
  };
  var ID = (B.id || '').replace('collection-', ''), C = DESKS[ID]; if (!C) return;
  var sections = document.getElementById('sections'); if (!sections) return;
  B.classList.add('tt-desk', 'tt-desk--grid', 'tt-hub', 'tt-hub--' + C.s, 'tt-tagdesk');
  [].forEach.call(sections.children, function(el){ if (el.tagName === 'SECTION') el.classList.add('tt-hide'); });
  var SRC = [C.s].concat(ALL_SRC);

  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function fmt(ms){ try { return new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'short', year:'numeric', timeZone:'Europe/London'}).format(new Date(ms)); } catch(e){ return ''; } }
  function img(it, w){ return it.assetUrl ? it.assetUrl + '?format=' + (w || 750) + 'w' : ''; }
  function focal(it){ var f = it.mediaFocalPoint; return f ? Math.round(f.x * 100) + '% ' + Math.round(f.y * 100) + '%' : '50% 50%'; }
  function plain(h){ var d = document.createElement('div'); d.innerHTML = String(h || ''); return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function meta(it){ return '<p class="tt-meta"><time datetime="' + new Date(it.publishOn).toISOString() + '">' + esc(fmt(it.publishOn)) + '</time></p>'; }
  function chip(k){ for (var i = 0; i < C.chips.length; i++) if (C.chips[i][0] === k) return C.chips[i]; return null; }
  function chipName(k){ var c = chip(k); return c ? c[1] : C.n; }

  function classify(it){
    var tags = it.tags || [], text = it.title + ' ' + tags.join(' ') + ' ' + (it.fullUrl || ''), sp = '', ty = '';
    C.chips.forEach(function(s){ if (!sp && tags.indexOf(C.chipPrefix + s[2]) > -1) sp = s[0]; });
    if (C.typePrefix) C.types.forEach(function(t){ if (!ty && tags.indexOf(C.typePrefix + t[1]) > -1) ty = t[0]; });
    if (!sp) C.match.forEach(function(k){ var s = chip(k); if (!sp && s && s[3].test(text)) sp = k; });
    if (!ty) { var tt = C.typeOrder === 'reverse' ? C.types.slice().reverse() : C.types; tt.forEach(function(t){ if (!ty && t[2] && t[2].test(C.typeOnTitle ? it.title : text)) ty = t[0]; }); }
    it._s = sp || C.chipDefault; it._t = ty || C.typeDefault;
    it._q = (it.title + ' ' + plain(it.excerpt) + ' ' + tags.join(' ')).toLowerCase();
  }

  /* ---------- State (URL) ---------- */
  var P = new URLSearchParams(location.search);
  var st = {sport: P.get(C.chipParam) || '', type: P.get(C.typeParam) || '', q: P.get('q') || '', sort: P.get('sort') === 'oldest' ? 'old' : 'new'};
  function writeUrl(){
    try {
      var u = new URL(location.href);
      [C.chipParam, C.typeParam, 'q', 'sort'].forEach(function(k){ u.searchParams.delete(k); });
      if (st.sport) u.searchParams.set(C.chipParam, st.sport);
      if (st.type) u.searchParams.set(C.typeParam, st.type);
      if (st.q) u.searchParams.set('q', st.q);
      if (st.sort === 'old') u.searchParams.set('sort', 'oldest');
      history.replaceState(history.state, '', u.pathname + u.search);
    } catch(e) {}
  }

  /* ---------- Scaffold ---------- */
  var wrap = document.createElement('div');
  wrap.className = 'tt-hubpage';
  wrap.innerHTML =
    '<section class="tt-hubintro"><div class="tt-wrap"><h1>' + esc(C.n) + '</h1><p>' + esc(C.intro) + '</p></div></section>' +
    '<nav class="tt-browse" aria-label="' + esc(C.chipAria) + '"><div class="tt-wrap"><ul class="tt-browse__list">' +
      '<li><button type="button" data-s="" aria-pressed="true">' + esc(C.all) + '</button></li>' +
      C.chips.map(function(s){ return '<li data-li="' + s[0] + '"><button type="button" data-s="' + s[0] + '" aria-pressed="false">' + esc(s[1]) + '<span class="tt-sp-n"></span></button></li>'; }).join('') +
    '</ul></div></nav>' +
    '<div class="tt-sp-tools"><div class="tt-wrap">' +
      '<label class="tt-sp-search"><span class="tt-vh">Search ' + esc(C.n) + '</span><input type="search" placeholder="' + esc(C.placeholder) + '" autocomplete="off"></label>' +
      '<label class="tt-hubsort"><span>' + esc(C.typeLabel) + '</span><select data-type><option value="">' + esc(C.typeAll) + '</option>' + C.types.map(function(t){ return '<option value="' + t[0] + '">' + esc(t[1]) + '</option>'; }).join('') + '</select></label>' +
      '<label class="tt-hubsort"><span>Sort</span><select data-sort><option value="new">Newest first</option><option value="old">Oldest first</option></select></label>' +
      '<button type="button" class="tt-sp-clear" hidden>Clear filters</button>' +
    '</div></div>' +
    '<section class="tt-feature tt-loading" aria-labelledby="tt-feature-h"><div class="tt-wrap"><h2 id="tt-feature-h" class="tt-vh">Featured ' + esc(C.n) + '</h2><div class="tt-feature__grid"><div class="tt-lead tt-skel"></div><div class="tt-stack tt-skel"></div></div></div></section>' +
    '<section class="tt-hublist"><div class="tt-wrap"><h2 class="tt-latest-h" id="tt-latest">Latest ' + esc(C.n) + '</h2><p class="tt-sp-count" aria-live="polite"></p><div class="tt-hgrid"></div>' +
      '<p class="tt-hubmore"><button type="button" class="tt-more" hidden>More ' + esc(C.n) + ' stories</button></p></div></section>';
  sections.insertBefore(wrap, sections.firstChild);
  var feature = wrap.querySelector('.tt-feature'), grid = wrap.querySelector('.tt-hgrid'), more = wrap.querySelector('.tt-more'),
      heading = wrap.querySelector('#tt-latest'), count = wrap.querySelector('.tt-sp-count'), qIn = wrap.querySelector('.tt-sp-search input'),
      typeSel = wrap.querySelector('select[data-type]'), sortSel = wrap.querySelector('select[data-sort]'), clear = wrap.querySelector('.tt-sp-clear');
  qIn.value = st.q; typeSel.value = st.type; sortSel.value = st.sort;

  /* ---------- Data: load every page of every feed ---------- */
  var items = [], seen = {}, chosen = {}, shown = 24, ready = false;
  function j(u){ return fetch(u + (u.indexOf('?') > -1 ? '&' : '?') + 'format=json', {credentials:'same-origin'}).then(function(r){ return r.ok ? r.json() : {}; }).catch(function(){ return {}; }); }
  function walk(u){
    return j(u).then(function(d){
      (d.items || []).forEach(function(it){ if (it.fullUrl && !seen[it.fullUrl]) { seen[it.fullUrl] = 1; classify(it); items.push(it); } });
      if (d.pagination && d.pagination.nextPage && d.pagination.nextPageUrl) return walk(d.pagination.nextPageUrl);
    });
  }
  Promise.all(SRC.map(function(c){ return walk(c === C.s ? '/' + C.s : '/' + c + '/tag/' + encodeURIComponent(C.tag)); })).then(function(){
    items.sort(function(a, b){ return b.publishOn - a.publishOn; });
    ready = true;
    C.chips.forEach(function(s){
      var n = items.filter(function(it){ return it._s === s[0]; }).length, li = wrap.querySelector('[data-li="' + s[0] + '"]');
      if (!n) li.hidden = true; else li.querySelector('.tt-sp-n').textContent = ' ' + n;
    });
    if (st.sport && !items.some(function(it){ return it._s === st.sport; })) st.sport = '';
    renderFeature(); render();
  });

  function card(it){
    return '<article class="tt-hcard">' +
      (it.assetUrl ? '<div class="tt-hcard__media"><img src="' + img(it, 750) + '" alt="" loading="lazy" style="object-position:' + focal(it) + '"></div>' : '') +
      '<div class="tt-hcard__text"><p class="tt-kicker">' + esc(chipName(it._s)) + '</p>' +
      '<h3 class="tt-hcard__title"><a href="' + esc(it.fullUrl) + '">' + esc(it.title) + '</a></h3>' + meta(it) +
      (it.excerpt ? '<p class="tt-hcard__dek">' + esc(plain(it.excerpt)) + '</p>' : '') + '</div></article>';
  }
  function renderFeature(){
    var lead = null;
    for (var i = 0; i < items.length; i++) if ((items[i].tags || []).indexOf(C.lead) > -1) { lead = items[i]; break; }
    lead = lead || items[0];
    if (!lead) { feature.hidden = true; return; }
    var pick = [lead]; chosen = {}; chosen[lead.fullUrl] = 1;
    items.forEach(function(it){ if (pick.length < 4 && !chosen[it.fullUrl]) { chosen[it.fullUrl] = 1; pick.push(it); } });
    var dek = plain(lead.excerpt); if (dek.length > 220) dek = dek.slice(0, 217).replace(/\s+\S*$/, '') + '…';
    feature.querySelector('.tt-feature__grid').innerHTML =
      '<article class="tt-lead"><div class="tt-lead__panel"><p class="tt-kicker">' + esc(chipName(lead._s)) + '</p>' +
      '<h3 class="tt-lead__title"><a href="' + esc(lead.fullUrl) + '">' + esc(lead.title) + '</a></h3>' +
      (dek ? '<p class="tt-lead__dek">' + esc(dek) + '</p>' : '') + meta(lead) + '</div>' +
      (lead.assetUrl ? '<div class="tt-lead__media"><img src="' + img(lead, 1500) + '" srcset="' + img(lead, 750) + ' 750w, ' + img(lead, 1000) + ' 1000w, ' + img(lead, 1500) + ' 1500w" sizes="(max-width: 767px) 100vw, 820px" alt="" style="object-position:' + focal(lead) + '" fetchpriority="high"></div>' : '') +
      '</article><div class="tt-stack">' + pick.slice(1).map(function(it){
        return '<article class="tt-row"><div class="tt-row__text"><p class="tt-kicker">' + esc(chipName(it._s)) + '</p>' +
          '<h3 class="tt-row__title"><a href="' + esc(it.fullUrl) + '">' + esc(it.title) + '</a></h3>' + meta(it) + '</div>' +
          (it.assetUrl ? '<img class="tt-row__thumb" src="' + img(it, 300) + '" alt="" loading="lazy" style="object-position:' + focal(it) + '">' : '') + '</article>';
      }).join('') + '</div>';
    feature.classList.remove('tt-loading');
  }
  function filtered(){ return !!(st.sport || st.type || st.q || st.sort === 'old'); }
  function list(){
    var words = st.q.toLowerCase().split(/\s+/).filter(Boolean);
    var l = items.filter(function(it){
      if (st.sport && it._s !== st.sport) return false;
      if (st.type && it._t !== st.type) return false;
      for (var i = 0; i < words.length; i++) if (it._q.indexOf(words[i]) < 0) return false;
      return filtered() || !chosen[it.fullUrl];
    });
    return st.sort === 'old' ? l.slice().reverse() : l;
  }
  function render(){
    [].forEach.call(wrap.querySelectorAll('.tt-browse button'), function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-s') === st.sport ? 'true' : 'false'); });
    clear.hidden = !filtered();
    writeUrl();
    if (!ready) return;
    var l = list(), name = st.sport ? chipName(st.sport) : C.n, tn = '';
    C.types.forEach(function(t){ if (t[0] === st.type) tn = t[1]; });
    heading.textContent = filtered() ? (tn ? name + ': ' + tn : (st.sport ? name : C.all)) + (st.sort === 'old' ? ', oldest first' : '') : 'Latest ' + C.n;
    count.textContent = filtered() ? l.length + (l.length === 1 ? ' story' : ' stories') + (st.q ? ' matching "' + st.q + '"' : '') : '';
    feature.hidden = filtered() || !items.length;
    grid.innerHTML = l.slice(0, shown).map(card).join('') ||
      '<p class="tt-hubempty">No stories match these filters yet. <a href="/' + C.s + '">See all ' + esc(C.n) + '</a> or try the <a href="/search?q=' + encodeURIComponent(st.q || C.tag) + '">site search</a>.</p>';
    more.hidden = l.length <= shown;
  }

  [].forEach.call(wrap.querySelectorAll('.tt-browse button'), function(b){
    b.addEventListener('click', function(){ st.sport = b.getAttribute('data-s'); shown = 24; render(); if (st.sport) heading.scrollIntoView({block:'start'}); });
  });
  typeSel.addEventListener('change', function(){ st.type = typeSel.value; shown = 24; render(); });
  sortSel.addEventListener('change', function(){ st.sort = sortSel.value; shown = 24; render(); });
  var tq; qIn.addEventListener('input', function(){ clearTimeout(tq); tq = setTimeout(function(){ st.q = qIn.value.trim(); shown = 24; render(); }, 200); });
  clear.addEventListener('click', function(){ st = {sport:'', type:'', q:'', sort:'new'}; qIn.value = ''; typeSel.value = ''; sortSel.value = 'new'; shown = 24; render(); });
  more.addEventListener('click', function(){ shown += 24; render(); });
  render();
})();

}catch(e){try{console.error("[tt footer] script 6 failed",e)}catch(_){}}
/* ---- TT TAG DESKS 2026-12-04 START ---- */
try{

(function(){
  /* All hub pages (Sport, Business & Money, Health, Celebrity) hide the native first section, which carried the padding that clears the
     absolutely positioned header, so the H1 sat under the header. Give the hub page that clearance instead. */
  var B = document.body; if (!B || !B.classList.contains('tt-hub')) return;
  function fit(){
    var hd = document.getElementById('header'), w = document.querySelector('.tt-hubpage');
    if (!hd || !w) return;
    var pos = getComputedStyle(hd).position, h = Math.round(hd.getBoundingClientRect().height);
    w.style.paddingTop = (pos === 'absolute' || pos === 'fixed') && h > 30 && h < 300 ? h + 'px' : '';
  }
  fit(); window.addEventListener('load', fit); window.addEventListener('resize', fit);
})();

}catch(e){try{console.error("[tt footer] script 7 failed",e)}catch(_){}}
/* ---- TT HOMEPAGE DESK 2026-12-01 START ---- */
try{

(function(){
  /* Homepage in the section-desk style. Restyles the native Fluid Engine blocks; adds labels, a dateline and section links. */
  var B = document.body; if (!B || B.id !== 'collection-6af8644f6b6c3a05a6cfc5b1') return;
  B.classList.add('tt-home');
  var NAMES = {'book-summary':'Books','film-summaries':'Film & TV','true-crime':'True Crime','science':'Science','science-technology-1':'AI & Technology','history':'History','news-current-affairs':'World News','geopolitics':'Geopolitics','uk-news':'UK News','health':'Health','celebrity':'Celebrity'};
  var ORDER = ['book-summary','film-summaries','celebrity','true-crime','science','health','science-technology-1','history','news-current-affairs','geopolitics','uk-news'];
  var NEWS = {'news-current-affairs':1,'geopolitics':1,'uk-news':1};
  function sec(href){ try { return new URL(href, location.href).pathname.split('/')[1] || ''; } catch(e){ return ''; } }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

  function run(){
    var main = document.querySelector('main'); if (!main || main.getAttribute('data-tth')) return;
    var blocks = [].slice.call(main.querySelectorAll('.fe-block'));
    if (!blocks.length) return;
    main.setAttribute('data-tth', '1');
    var leadDone = false;
    blocks.forEach(function(b, i){
      var sum = b.querySelector('.summary-item-list'), n = b.querySelectorAll('.summary-item').length;
      var h2 = b.querySelector('h2'), txt = (b.textContent || '').replace(/\s+/g, ' ').trim();
      if (sum && !leadDone && n === 1) { b.classList.add('tt-h-lead'); leadDone = true; return; }
      var prev = blocks[i - 1] ? (blocks[i - 1].textContent || '').replace(/\s+/g, ' ').trim() : '';
      if (sum && (/sqs-gallery-design-list/.test(sum.className) || /^Latest news/i.test(prev))) { b.classList.add('tt-h-rail'); return; }
      if (sum && n === 1) { b.classList.add('tt-h-card'); return; }
      if (sum) { b.classList.add('tt-h-grid'); return; }
      if (b.querySelector('form') || b.querySelector('[data-sqsp-block="newsletter"], .sqs-block-newsletter')) { b.classList.add('tt-h-news-letter'); return; }
      if (h2 && /^From the author/i.test(txt)) { b.classList.add('tt-h-promo'); return; }
      if (h2) { b.classList.add('tt-h-head'); if (/^Latest news/i.test(txt)) { b.classList.add('tt-h-head--rail'); [h2].concat([].slice.call(h2.querySelectorAll('*'))).forEach(function(e){ e.style.setProperty('font-size','12px','important'); e.style.setProperty('line-height','1.3','important'); e.style.setProperty('letter-spacing','.08em','important'); e.style.setProperty('font-family','Inter,system-ui,sans-serif','important'); e.style.setProperty('font-weight','600','important'); e.style.setProperty('color','#8a6a1f','important'); }); } return; }
      if (/^More news/i.test(txt)) { b.classList.add('tt-h-more'); }
    });
    /* Labels: section name above each headline in the lead, rail and explainer cards; news gets the publication time. */
    [].forEach.call(main.querySelectorAll('.tt-h-lead .summary-item, .tt-h-rail .summary-item, .tt-h-card .summary-item'), function(it){
      var a = it.querySelector('.summary-title a, a.summary-title-link'); if (!a) return;
      var s = sec(a.getAttribute('href')), name = NAMES[s]; if (!name) return;
      var content = it.querySelector('.summary-content'); if (!content || content.querySelector('.tt-kicker')) return;
      var k = document.createElement('p'); k.className = 'tt-kicker'; k.textContent = name;
      content.insertBefore(k, content.firstChild);
    });
    /* Thumbnails that were hidden at load: give them a source. */
    [].forEach.call(main.querySelectorAll('.tt-h-rail img[data-src], .tt-h-grid img[data-src], .tt-h-card img[data-src]'), function(im){ if (!im.getAttribute('src')) { im.setAttribute('src', im.getAttribute('data-src') + '?format=500w'); im.style.opacity = '1'; } });
    /* Dateline and section links above the lead, mirroring the desks' browse row. */
    var first = main.querySelector('section'); if (!first) return;
    var host = first.querySelector('.content-wrapper') || first;
    var top = document.createElement('div'); top.className = 'tt-home-top';
    var d = '';
    try { d = new Intl.DateTimeFormat('en-GB', {weekday:'long', day:'numeric', month:'long', year:'numeric', timeZone:'Europe/London'}).format(new Date()); } catch(e){}
    top.innerHTML = '<div class="tt-wrap"><p class="tt-dateline">' + esc(d) + '<span aria-hidden="true"> · </span>News, science, history and culture, explained</p>' +
      '<nav class="tt-browse" aria-label="Sections"><ul class="tt-browse__list">' + ORDER.map(function(s){
        return '<li><a href="/' + s + '">' + esc(NAMES[s]) + '</a></li>';
      }).join('') + '</ul></nav></div>';
    host.insertBefore(top, host.firstChild);
    function align(){ var lb = main.querySelector('.tt-h-lead') || main.querySelector('.fe-block:not(:empty)'); var r1 = host.getBoundingClientRect(), fe = host.querySelector('.fluid-engine'); if (!fe) return; var r2 = fe.getBoundingClientRect(), cs = getComputedStyle(fe); var pl = parseFloat(cs.paddingLeft) || 0, pr = parseFloat(cs.paddingRight) || 0; var L = lb ? lb.getBoundingClientRect().left : r2.left + pl; var right = main.querySelector('.tt-h-rail') ? main.querySelector('.tt-h-rail').getBoundingClientRect().right : r2.right - pr; top.style.marginLeft = Math.max(0, L - r1.left) + 'px'; top.style.marginRight = '0px'; top.style.width = Math.max(0, right - L) + 'px'; }
    align(); window.addEventListener('resize', align); setTimeout(align, 600);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', run);
})();

}catch(e){try{console.error("[tt footer] script 8 failed",e)}catch(_){}}
/* ---- TT ARTICLE EXTRAS 2026-12-02 START ---- */
try{

(function(){
  /* TT ARTICLE EXTRAS (2 Dec 2026). Runs just before TT ARTICLE RETENTION, on article pages in the nine sections.
       - a gold "Section · Topic" line above the headline, linking to the desk and its topic archive
       - guides ("Part 2 of 14") for franchises with several articles: a box above Read next with previous,
         next and every part in reading order
       - desktops 1320 px and wider: a sticky right-hand rail with the guide, the latest in the section and its topics
     Stories it shows are put in window.TT_TAKEN, which TT ARTICLE RETENTION skips, so nothing appears twice. */
  var B = document.body;
  if (!B || B.getAttribute('data-tt-x') || !/\bview-item\b/.test(B.className)) return;
  var SEC = {
    '69208f26a7ff916fd6f6136b': {s:'book-summary', n:'Books', t:['Endings explained','Big ideas','Reading order']},
    '6920901ece455d0f85afa0db': {s:'film-summaries', n:'Film & TV', t:['Endings explained','Before you watch','True stories','Book vs screen']},
    '6998a20d5abaef65013f8bb5': {s:'true-crime', n:'True Crime', t:['Case timelines','Court decisions','Documentary fact checks']},
    '6920d1b8adba0c019eb1f107': {s:'science', n:'Science', t:['Space','Health','Mind','Natural world']},
    '69220476a6613464505e94bc': {s:'science-technology-1', n:'AI & Technology', t:['AI','Cybersecurity','Digital infrastructure','Platforms']},
    '69299afa7fea7834bee13e06': {s:'history', n:'History', t:['Disasters','World wars','Organised crime','Public inquiries']},
    '69207a7ff4ddf279c99d3578': {s:'news-current-affairs', n:'World News', t:['Europe','Americas','Middle East','Asia-Pacific','Africa']},
    '692b20199a33801497d15746': {s:'geopolitics', n:'Geopolitics', t:['Diplomacy','Trade','Energy','Conflict']},
    '69307a9ec42b8b141a00a2be': {s:'uk-news', n:'UK News', t:['Politics','Public services','Money','Society']}
  };
  var cm = B.className.match(/\bcollection-([0-9a-f]{24})\b/);
  var C = cm && SEC[cm[1]]; if (!C) return;
  var root = document.querySelector('.blog-item-content'); if (!root) return;
  B.setAttribute('data-tt-x', '1'); B.classList.add('tt-x');
  var BYS = {}; for (var id in SEC) BYS[SEC[id].s] = SEC[id];
  var TAKEN = window.TT_TAKEN = window.TT_TAKEN || {};
  var INTERNAL = /^(desk lead|desk pick|homepage lead|homepage explainer|trending|editor'?s pick)$/i;
  var GENERIC = /^(book summar(y|ies)|endings? explained|film summar(y|ies)|film and tv|tv|television|films?|movies?|cinema|true crime|news|uk news|world news|breaking( news)?|analysis|explainers?|explained|geopolitics|science|technology|tech|history|books?|book vs (film|screen|show|tv)|books in order|reading order|fiction|thrillers?|horror|romance|fantasy|sci-?fi|science fiction|non-?fiction|documentar(y|ies)|reviews?|summar(y|ies)|spoilers?|uk|us|usa|britain|england|ai|politics|true stor(y|ies)|based on a true story|ending|plot summary|novels?|tv series|series|drama|crime|mystery|podcast|young adult|ya|world|(season|series|part|episode|book) \d+|\d{4}|book endings|film endings|netflix|prime video|bbc|itvx?|channel 4|disney\+?|apple tv\+?|hbo|max|sky|paramount\+?)$/i;

  var GUIDES = [
    {n:'The Hunger Games', p:[
      ['/book-summary/the-hunger-games-books-in-order-all-five-novels-and-their-endings-explained', 'The Hunger Games books in order'],
      ['/book-summary/the-hunger-games-summary-and-ending-explained-the-berries-peeta-and-why-snow-wants-katniss-dead', 'The Hunger Games: summary and ending explained'],
      ['/film-summaries/why-was-katnisss-name-in-the-reaping-20-times-the-hunger-games-lottery-explained', 'Why was Katniss’s name in the reaping 20 times?'],
      ['/film-summaries/what-is-a-quarter-quell-all-three-hunger-games-twists-explained', 'What is a Quarter Quell?'],
      ['/book-summary/espy7vk3ah5ca0d7m8w8lql18x4f4p', 'How did Haymitch win the Hunger Games?'],
      ['/book-summary/sunrise-on-the-reaping-explained-haymitch-the-quarter-quell-and-the-ending', 'Sunrise on the Reaping explained'],
      ['/book-summary/the-hunger-games-sunrise-on-the-reaping-is-the-story-of-how-haymitch-was-broken-before-katniss-everdeen-was-even-born', 'Sunrise on the Reaping: Haymitch’s story'],
      ['/film-summaries/why-do-katniss-and-the-reader-remember-haymitchs-hunger-games-differently', 'Why Katniss remembers Haymitch’s Games differently'],
      ['/film-summaries/why-do-katniss-and-peeta-return-at-the-end-of-sunrise-on-the-reaping', 'Sunrise on the Reaping: the last scene explained'],
      ['/film-summaries/sunrise-on-the-reaping-what-to-remember-before-watching', 'Sunrise on the Reaping: what to remember before watching'],
      ['/film-summaries/sunrise-on-the-reaping-book-vs-film-changes-ending', 'Sunrise on the Reaping: book vs film'],
      ['/film-summaries/hunger-games-movies-in-order-sunrise-on-the-reaping', 'The Hunger Games movies in order'],
      ['/book-summary/was-there-ever-a-real-hunger-games', 'Was there ever a real Hunger Games?'],
      ['/film-summaries/could-the-hunger-games-ever-happen-history-makes-the-question-harder', 'Could the Hunger Games ever happen?']
    ]},
    {n:'Harry Potter', p:[
      ['/book-summary/harry-potter-books-in-order-all-seven-novels-and-the-ending-explained', 'Harry Potter books in order'],
      ['/book-summary/harry-potter-and-the-philosophers-stone-explained-the-mirror-of-erised-and-quirrells-secret', 'Harry Potter and the Philosopher’s Stone explained'],
      ['/book-summary/harry-potter-the-full-saga-summary', 'Harry Potter: the full saga summary'],
      ['/book-summary/6g7eu65baotn8bxzigvp9y7ykocqud', 'Harry Potter: the major plot holes ranked'],
      ['/film-summaries/harry-potter-films-in-order-release-chronological-hbo', 'Harry Potter films in order'],
      ['/film-summaries/harry-potter-hbo-series-release-time-how-to-watch-and-what-changes-from-the-books', 'The HBO Harry Potter series: what changes']
    ]},
    {n:'Middle-earth', p:[
      ['/book-summary/the-hobbit-ending-explained-how-bilbos-ring-leads-to-the-lord-of-the-rings', 'The Hobbit ending explained'],
      ['/book-summary/the-fellowship-of-the-ring-summary-ending-explained', 'The Fellowship of the Ring: summary and ending'],
      ['/book-summary/the-two-towers-summary-ending-explained', 'The Two Towers: summary and ending'],
      ['/book-summary/the-return-of-the-king-summary-ending-explained', 'The Return of the King: summary and ending'],
      ['/film-summaries/what-happened-during-the-five-year-jump-in-the-rings-of-power-season-3', 'The Rings of Power season 3: the five-year jump'],
      ['/film-summaries/fanors-hammer-mount-doom-and-the-one-ring-the-rings-of-power-explained', 'The Rings of Power: Fëanor’s hammer and the One Ring']
    ]},
    {n:'The Shining', p:[
      ['/book-summary/the-shining-summary', 'The Shining: the novel'],
      ['/film-summaries/the-shining-explained-jack-torrance-the-overlook-hotel-and-the-ending', 'The Shining: the film explained'],
      ['/film-summaries/zvye67ydxw0xp4ap87pto7zfjjsl3a', 'Is the Overlook Hotel real?'],
      ['/book-summary/doctor-sleep-explained-dan-torrance-abra-the-true-knot-and-the-books-ending', 'Doctor Sleep explained']
    ]},
    {n:'Dune', p:[
      ['/book-summary/dune-summary-and-ending-explained', 'Dune: summary and ending explained'],
      ['/book-summary/dune-messiah-summary-and-ending-explained-paul-atreides-wonand-that-was-the-disaster', 'Dune Messiah: summary and ending explained'],
      ['/film-summaries/dune-part-three-vs-dune-messiah-what-villeneuve-changes-from-herberts-novel', 'Dune: Part Three vs Dune Messiah']
    ]},
    {n:'The Housemaid', p:[
      ['/book-summary/the-housemaid-summary-what-really-happens-inside-the-winchester-house', 'The Housemaid: summary'],
      ['/book-summary/the-housemaids-secret-explained-the-rescue-that-became-a-trap', 'The Housemaid’s Secret explained'],
      ['/book-summary/the-housemaid-is-watching-explained-millie-the-neighbours-and-the-meaning-of-the-ending', 'The Housemaid Is Watching explained']
    ]},
    {n:'Wicked', p:[
      ['/film-summaries/wicked-explained-elphaba-glinda-and-the-2024-films-ending', 'Wicked (2024) explained'],
      ['/film-summaries/wicked-for-good-ending-explained-elphaba-glinda-fiyero', 'Wicked: For Good ending explained']
    ]},
    {n:'Rivals', p:[
      ['/film-summaries/where-did-rivals-leave-everyone-the-season-2-part-1-ending-explained-before-part-2', 'Rivals season 2, part 1: where it left everyone'],
      ['/film-summaries/rivals-season-2-finale-explained-what-to-know-before-episode-12', 'Rivals season 2 finale explained']
    ]}
  ];
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function lc(s){ return String(s || '').toLowerCase(); }
  var CANON = (document.querySelector('link[rel="canonical"]') || {}).href || location.href;
  function pathOf(u){
    try { var x = new URL(u, CANON); if (!/(^|\.)taylortailored\.co\.uk$/i.test(x.hostname) && x.hostname !== location.hostname) return ''; return x.pathname.replace(/\/+$/, '') || '/'; }
    catch(e){ return ''; }
  }
  var HERE = pathOf(CANON);
  function secOf(p){ return BYS[String(p).split('/')[1]] || null; }
  function isArticle(p){ return !!secOf(p) && String(p).split('/').length === 3; }
  function tagHref(sec, tag){ return '/' + sec + '/tag/' + encodeURIComponent(tag).replace(/%20/g, '+'); }
  function sget(k){ try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch(e){ return null; } }
  function sset(k, v){ try { sessionStorage.setItem(k, JSON.stringify(v)); } catch(e){} }

  var TAGS = [].map.call(document.querySelectorAll('.blog-meta-item--tags a.blog-item-tag'), function(a){ return a.textContent.trim(); });
  var TOPIC = null;
  C.t.forEach(function(t){ if (!TOPIC && TAGS.some(function(x){ return lc(x) === lc(t); })) TOPIC = t; });

  /* ---------- Guide ---------- */
  var GUIDE = null, GI = -1;
  GUIDES.forEach(function(g){ if (GUIDE) return; g.p.forEach(function(x, k){ if (GI < 0 && x[0] === HERE) { GUIDE = g; GI = k; } }); });
  var G_NEXT = GUIDE ? GUIDE.p[GI + 1] : null, G_PREV = GUIDE ? GUIDE.p[GI - 1] : null;
  [G_NEXT, G_PREV].forEach(function(x){ if (x) TAKEN[x[0]] = 1; });

  /* ---------- Label line above the headline ---------- */
  /* It hangs in the empty space Squarespace already leaves above the headline, so the headline and picture
     do not move. One line; a long label ends with an ellipsis. */
  var H1 = document.querySelector('h1.entry-title') || document.querySelector('.blog-item-title h1');
  if (H1 && H1.parentNode) {
    var lab = document.createElement('p');
    lab.className = 'tt-label';
    var dot = '<span class="tt-label__dot" aria-hidden="true">·</span>';
    if (GUIDE) lab.innerHTML = '<a href="#tt-guide" data-tt-m="label" data-tt-p="3">Part ' + (GI + 1) + ' of ' + GUIDE.p.length + dot + esc(GUIDE.n.split(' ').length > 2 ? GUIDE.n.replace(/^The /, '') : GUIDE.n) + ' guide</a>';
    else lab.innerHTML = '<a href="/' + C.s + '" data-tt-m="label" data-tt-p="1">' + esc(C.n) + '</a>' +
      (TOPIC ? dot + '<a href="' + esc(tagHref(C.s, TOPIC)) + '" data-tt-m="label" data-tt-p="2">' + esc(TOPIC) + '</a>' : '');
    if (!GUIDE) { try { var te = document.querySelector('time.dt-published'), dv = te && te.getAttribute('datetime'); var dd = dv ? new Date(dv) : null; if (dd && !isNaN(dd)) { var ds = dd.toLocaleDateString('en-GB', {day:'numeric', month:'short', year:'numeric', timeZone:'Europe/London'}); lab.insertAdjacentHTML('beforeend', dot + '<time datetime="' + dv + '">' + ds + '</time>'); } } catch (e) {} }
    var hd = document.getElementById('header'), hb = hd ? Math.max(0, hd.getBoundingClientRect().bottom) : 0;
    var t0 = H1.getBoundingClientRect().top, room = t0 - hb, G = room >= 60 ? 12 : 10;
    H1.parentNode.insertBefore(lab, H1);
    if (room >= 20 + G + 8) {
      lab.style.setProperty('margin', (-(20 + G)) + 'px 0 ' + G + 'px', 'important');
      var dy = Math.round(H1.getBoundingClientRect().top - t0);
      if (dy) lab.style.setProperty('margin-top', (-(20 + G) - dy) + 'px', 'important');
    } else {
      lab.style.setProperty('margin', '0 0 ' + G + 'px', 'important');
    }
  }

  /* ---------- After TT ARTICLE RETENTION has built Read next ---------- */
  function late(){
    var main = [].slice.call(root.querySelectorAll('.sqs-html-content')).sort(function(a, b){ return b.querySelectorAll('p').length - a.querySelectorAll('p').length; })[0] || root;

    /* Guide box, above Read next (or above the Sources, or at the end of the article) */
    if (GUIDE && !document.getElementById('tt-guide')) {
      var gl = GUIDE.p, total = gl.length;
      var gLink = function(x, kind){
        return '<a class="tt-guide__btn tt-guide__btn--' + kind + '" href="' + esc(x[0]) + '" data-tt-m="guide_' + kind + '" data-tt-p="' + (gl.indexOf(x) + 1) + '">' +
          '<span class="tt-guide__k">' + (kind === 'next' ? 'Next: part ' : 'Previous: part ') + (gl.indexOf(x) + 1) + '</span><span class="tt-guide__t">' + esc(x[1]) + '</span></a>';
      };
      var gb = document.createElement('aside');
      gb.className = 'tt-guide'; gb.id = 'tt-guide'; gb.setAttribute('aria-labelledby', 'tt-guide-h');
      gb.innerHTML = '<h2 class="tt-guide__h" id="tt-guide-h">' + esc(GUIDE.n) + ' guide</h2>' +
        '<p class="tt-guide__pos">You are reading part ' + (GI + 1) + ' of ' + total + (G_NEXT ? '' : ', the last part') + '</p>' +
        '<div class="tt-guide__nav">' + (G_PREV ? gLink(G_PREV, 'prev') : '') + (G_NEXT ? gLink(G_NEXT, 'next') : '') + '</div>' +
        '<details class="tt-guide__all"><summary>All ' + total + ' parts</summary><ol class="tt-guide__list">' +
        gl.map(function(x, k){
          return k === GI ? '<li aria-current="page"><span class="tt-guide__n">' + (k + 1) + '</span><span class="tt-guide__here">' + esc(x[1]) + ' <em>You are here</em></span></li>'
            : '<li><span class="tt-guide__n">' + (k + 1) + '</span><a href="' + esc(x[0]) + '" data-tt-m="guide_list" data-tt-p="' + (k + 1) + '">' + esc(x[1]) + '</a></li>';
        }).join('') + '</ol></details>';
      var rnEl = document.querySelector('.tt-rn'), srcEl = root.querySelector('.tt-sources');
      if (rnEl && rnEl.parentNode) rnEl.parentNode.insertBefore(gb, rnEl);
      else if (srcEl && srcEl.parentNode) srcEl.parentNode.insertBefore(gb, srcEl);
      else main.appendChild(gb);
      /* The guide does the job of "More on <franchise>" here. */
      var mo = new MutationObserver(function(){ var s = document.querySelector('.tt-series'); if (s) s.style.display = 'none'; });
      mo.observe(gb.parentNode, {childList: true}); setTimeout(function(){ mo.disconnect(); }, 60000);
    }

    /* Desktop rail */
    var endWrap = root.parentNode;
    var mq = window.matchMedia ? window.matchMedia('(min-width: 1260px)') : null;
    if (!mq || !endWrap) return;
    var rail = document.createElement('aside');
    rail.className = 'tt-rail'; rail.setAttribute('aria-label', 'More from ' + C.n); rail.hidden = true;
    var rg = '';
    if (GUIDE) {
      rg = '<div class="tt-rail__guide"><p class="tt-rail__gk">' + esc(GUIDE.n) + ' guide · part ' + (GI + 1) + ' of ' + GUIDE.p.length + '</p>' +
        (G_NEXT ? '<a class="tt-rail__gn" href="' + esc(G_NEXT[0]) + '" data-tt-m="rail_guide" data-tt-p="' + (GI + 2) + '"><span>Next</span>' + esc(G_NEXT[1]) + '</a>'
                : '<a class="tt-rail__gn" href="' + esc(GUIDE.p[0][0]) + '" data-tt-m="rail_guide" data-tt-p="1"><span>Start of the guide</span>' + esc(GUIDE.p[0][1]) + '</a>') +
        '<a class="tt-rail__gall" href="#tt-guide" data-tt-m="rail_guide" data-tt-p="0">All ' + GUIDE.p.length + ' parts</a></div>';
    }
    var skel = '<li><span class="tt-rail__a" aria-hidden="true"><span class="tt-rail__media"></span><span class="tt-rail__body"><span class="tt-rail__bar"></span><span class="tt-rail__bar tt-rail__bar--s"></span></span></span></li>';
    rail.innerHTML = '<div class="tt-rail__in">' + rg +
      '<p class="tt-rail__h">Latest in ' + esc(C.n) + '</p><ol class="tt-rail__list">' + [0, 1, 2, 3, 4].map(function(){ return skel; }).join('') + '</ol>' +
      '<p class="tt-rail__h tt-rail__h--sub">Browse ' + esc(C.n) + '</p><ul class="tt-rail__chips">' +
      C.t.map(function(t, k){ return '<li><a href="' + esc(tagHref(C.s, t)) + '" data-tt-m="rail_topic" data-tt-p="' + (k + 1) + '">' + esc(t) + '</a></li>'; }).join('') +
      '<li><a href="/' + C.s + '" data-tt-m="rail_topic" data-tt-p="0">All ' + esc(C.n) + '</a></li></ul></div>';
    endWrap.appendChild(rail);
    var railIn = rail.querySelector('.tt-rail__in'), railList = rail.querySelector('.tt-rail__list');

    /* Pictures wider than the text column would pass under the rail, so on these screens they take the text
       column's width. A wide picture the reader can already see keeps its size (nothing on screen moves);
       the rail then starts below it. */
    function place(){
      var col = main.getBoundingClientRect(), w = endWrap.getBoundingClientRect();
      if (!mq.matches || !col.width) { rail.hidden = true; return; }
      B.style.setProperty('--tt-col-w', Math.round(col.width) + 'px');
      var vh = window.innerHeight || 800, topAt = 0;
      [].forEach.call(root.querySelectorAll('figure, table, .sqs-video-wrapper, .embed-block-wrapper, .sqs-gallery-container, .sqs-gallery-block-grid'), function(e){
        if (e.contains(main)) return;
        var r2 = e.getBoundingClientRect();
        if (!(r2.width > col.width + 20 && r2.right > col.right + 20)) return;
        if (e.classList.contains('tt-keepwide') || (r2.bottom > 0 && r2.top < vh)) { e.classList.add('tt-keepwide'); topAt = Math.max(topAt, r2.bottom - w.top + 32); }
        else e.classList.add('tt-fit');
      });
      var vw = document.documentElement.clientWidth || window.innerWidth;
      /* TT RAIL 300 2026-12-31: the rail carries Journey's 300px sidebar ads, so it is 300px wide or not shown.
         Roomy screens keep the 40px gap and 28px edge margin; tighter ones (1366px laptops) close the gap to 20px at least.
         Was: any width from 220px, which clipped the 300px ad on screens under about 1420px. */
      var room = vw - col.right, roomy = room >= 368, gap = roomy ? 40 : Math.max(20, room - 310);
      var left = Math.round(col.right - w.left + gap), width = Math.min(300, Math.floor(room - gap - (roomy ? 28 : 10)));
      if (width < 300) { rail.hidden = true; return; }
      if (getComputedStyle(endWrap).position === 'static') endWrap.style.position = 'relative';
      /* TT CLS FIX 2026-12-05: move the rail while it is invisible, so the move is not a layout shift */
      var nt = Math.round(topAt) + 'px', nl = left + 'px', mv = !rail.hidden && (rail.style.top !== nt || rail.style.left !== nl);
      if (mv) railHide();
      rail.hidden = false; rail.style.left = nl; rail.style.width = width + 'px'; rail.style.top = nt;
      fit();
    }
    /* Never into the bottom adhesion ad or a sticky video: rows are dropped until the rail fits the screen. */
    function railHide(){ rail.style.visibility = 'hidden'; clearTimeout(railHide.t); railHide.t = setTimeout(function(){ requestAnimationFrame(function(){ requestAnimationFrame(function(){ rail.style.visibility = ''; }); }); }, 0); }
    function fit(){
      if (rail.hidden) return;
      var fitBefore = rail.className + '|' + railIn.scrollHeight;
      var avail = (window.innerHeight || 800) - 89 - 250; /* leaves room for the bottom adhesion ad and a sticky video player */
      var rows = railList ? railList.children : [];
      var chips = rail.querySelectorAll('.tt-rail__h--sub, .tt-rail__chips');
      [].forEach.call(rows, function(x){ x.hidden = false; }); [].forEach.call(chips, function(x){ x.hidden = false; });
      /* TT PERF 2026-12-10: measure once, then calculate, instead of re-measuring the page after every hidden row (forced layouts). */
      var hNow = railIn.scrollHeight;
      if (hNow > avail) { [].forEach.call(chips, function(x){ x.hidden = true; }); hNow = railIn.scrollHeight; }
      if (hNow > avail && rows.length > 3) {
        var bots = [].map.call(rows, function(x){ return x.offsetTop + x.offsetHeight; });
        for (var k = rows.length - 1; k >= 3 && hNow > avail; k--) { rows[k].hidden = true; hNow -= (bots[k] - bots[k - 1]); }
        hNow = railIn.scrollHeight;
        for (; k >= 3 && hNow > avail; k--) { rows[k].hidden = true; hNow = railIn.scrollHeight; }
      }
      rail.classList.toggle('tt-rail--static', hNow > avail);
      if (rail.className + '|' + railIn.scrollHeight !== fitBefore) railHide();
    }
    var KUSE = {};
    function kicker(it){
      var s = secOf(it.u); if (!s) return '';
      if (s !== C) return s.n;
      var g = it.g || [], topic = '', tl = lc(it.t), i;
      for (i = 0; i < s.t.length && !topic; i++) if (g.indexOf(s.t[i]) > -1) topic = s.t[i];
      var ents = g.map(function(t){ return String(t || '').trim(); }).filter(function(t){ return t && t.length <= 28 && !INTERNAL.test(t) && !GENERIC.test(t) && !/^genre\s*:/i.test(t) && !C.t.some(function(x){ return lc(x) === lc(t); }) && tl.indexOf(lc(t)) < 0; });
      var cands = [];
      if (topic && topic !== TOPIC) cands.push(topic);
      cands = cands.concat(ents);
      if (topic) cands.push(topic);
      cands.push(s.n);
      var k = cands[cands.length - 1];
      for (i = 0; i < cands.length; i++) if ((KUSE[cands[i]] || 0) < 2) { k = cands[i]; break; }
      KUSE[k] = (KUSE[k] || 0) + 1;
      return k;
    }
    function fill(){
      if (rail.getAttribute('data-filled') || rail.hidden) return;
      rail.setAttribute('data-filled', '1');
      var key = 'ttx1:/' + C.s, c = sget(key);
      var got = (c && c.ts && Date.now() - c.ts < 1800000) ? Promise.resolve(c.items) :
        fetch('/' + C.s + '?format=json', {credentials: 'same-origin'})
          .then(function(r){ if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(function(j){
            var items = (j.items || []).map(function(it){
              if (!it || !it.fullUrl || !it.title || !it.assetUrl || (it.contentType && !/^image\//i.test(it.contentType))) return null;
              var f = it.mediaFocalPoint;
              return {u: pathOf(it.fullUrl), t: it.title, i: it.assetUrl, f: f ? Math.round(f.x * 100) + '% ' + Math.round(f.y * 100) + '%' : '', g: it.tags || []};
            }).filter(Boolean);
            sset(key, {ts: Date.now(), items: items}); return items;
          });
      got.then(function(list){
        /* Nothing already on the page, already read in this tab, or kept for the guide. */
        var shown = {}; shown[HERE] = 1;
        (sget('ttread') || []).forEach(function(p){ shown[p] = 1; });
        [].forEach.call(document.querySelectorAll('.tt-rn a[href], .tt-inline a[href], #itemPagination a[href], .tt-series a[href], .tt-feed a[href], .tt-guide a[href], .blog-item-content a[href]'), function(a){ shown[pathOf(a.getAttribute('href'))] = 1; });
        var items = list.filter(function(it){ return it.u && isArticle(it.u) && !shown[it.u] && !TAKEN[it.u]; }).slice(0, 5);
        if (!items.length) { railList.parentNode.removeChild(railList.previousElementSibling); railList.parentNode.removeChild(railList); railList = null; fit(); return; }
        items.forEach(function(it){ TAKEN[it.u] = 1; });
        railList.innerHTML = items.map(function(it, k){
          var im = it.i + '?format=300w';
          return '<li><a class="tt-rail__a" href="' + esc(it.u) + '" data-tt-m="rail" data-tt-p="' + (k + 1) + '"><span class="tt-rail__media"><img src="' + esc(im) + '" alt="" loading="lazy" decoding="async"' + (it.f ? ' style="object-position:' + it.f + '"' : '') + '></span>' +
            '<span class="tt-rail__body"><span class="tt-rail__k">' + esc(kicker(it)) + '</span><span class="tt-rail__t">' + esc(it.t) + '</span></span></a></li>';
        }).join('');
        fit();
      }).catch(function(){ if (railList) { railList.parentNode.removeChild(railList.previousElementSibling); railList.parentNode.removeChild(railList); railList = null; } fit(); });
    }
    function go(){ place(); if (!rail.hidden) (window.requestIdleCallback || function(g){ return setTimeout(g, 600); })(fill, {timeout: 2500}); }
    place();
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
    setTimeout(go, 5000);
    var rt; window.addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(go, 150); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', late); else late();

  /* Clicks are measured with the same GA4 event as TT ARTICLE RETENTION (tt_reco_click), which listens for data-tt-m. */
})();

}catch(e){try{console.error("[tt footer] script 9 failed",e)}catch(_){}}
/* ---- TT ARTICLE RETENTION 2026-12-01 START ---- */
try{

(function(){
  /* TT ARTICLE RETENTION (1 Dec 2026). Article pages in the nine sections only.
     Keeps readers moving to their next story:
       - two in-body "Read next" cards (about a third and two thirds of the way through long articles)
       - a six-card "Read next" block where the Next Reads list was, above the Sources (now folded)
       - "More on <person / franchise / place>" when that tag has two or more other stories
       - topic chips (duplicates and internal tags hidden) and previous/next within the desk topic
       - a "Keep reading" feed after the article: loads more stories as the reader nears the end,
         three automatic loads, then a button, so the footer and Cookie Settings stay reachable
       - newsletter, podcast and author-book cards inside the feed
     Nothing is fixed to the screen: Mediavine's sticky ads use the top and bottom of the viewport.
     Editorial inputs: the article's Next Reads list (first cards), desk topic tags, entity tags,
     and the internal "Trending" tag (hidden on pages) for the feed.
     Data: Squarespace ?format=json for tag archives and sections, cached per tab in sessionStorage. */
  var B = document.body;
  if (!B || B.getAttribute('data-tt-art') || !/\bview-item\b/.test(B.className)) return;
  var X = (window.Static && Static.SQUARESPACE_CONTEXT) || {};
  var SEC = {
    '69208f26a7ff916fd6f6136b': {s:'book-summary', n:'Books', t:['Endings explained','Big ideas','Reading order'], r:['film-summaries','history'], sib:'film-summaries'},
    '6920901ece455d0f85afa0db': {s:'film-summaries', n:'Film & TV', t:['Endings explained','Before you watch','True stories','Book vs screen'], r:['book-summary','true-crime'], sib:'book-summary'},
    '6998a20d5abaef65013f8bb5': {s:'true-crime', n:'True Crime', t:['Case timelines','Court decisions','Documentary fact checks'], r:['film-summaries','history'], sib:'film-summaries'},
    '6920d1b8adba0c019eb1f107': {s:'science', n:'Science', t:['Space','Health','Mind','Natural world'], r:['science-technology-1','history'], sib:'science-technology-1'},
    '69220476a6613464505e94bc': {s:'science-technology-1', n:'AI & Technology', t:['AI','Cybersecurity','Digital infrastructure','Platforms'], r:['science','news-current-affairs'], sib:'science'},
    '69299afa7fea7834bee13e06': {s:'history', n:'History', t:['Disasters','World wars','Organised crime','Public inquiries'], r:['true-crime','science'], sib:'true-crime'},
    '69207a7ff4ddf279c99d3578': {s:'news-current-affairs', n:'World News', t:['Europe','Americas','Middle East','Asia-Pacific','Africa'], r:['geopolitics','uk-news'], sib:'geopolitics'},
    '692b20199a33801497d15746': {s:'geopolitics', n:'Geopolitics', t:['Diplomacy','Trade','Energy','Conflict'], r:['news-current-affairs','history'], sib:'news-current-affairs'},
    '69307a9ec42b8b141a00a2be': {s:'uk-news', n:'UK News', t:['Politics','Public services','Money','Society'], r:['news-current-affairs','true-crime'], sib:'news-current-affairs'}
  };
  var cm = B.className.match(/\bcollection-([0-9a-f]{24})\b/);
  var C = SEC[(cm && cm[1]) || X.collectionId]; if (!C) return;
  var root = document.querySelector('.blog-item-content'); if (!root) return;
  var BYS = {}; for (var id in SEC) BYS[SEC[id].s] = SEC[id];
  B.setAttribute('data-tt-art', '1'); B.classList.add('tt-art');

  var AMAZON = 'https://www.amazon.co.uk/dp/B0H6C58NX7/?tag=taylortailore-21';
  var BOOK_IMG = 'https://static1.squarespace.com/static/6914ae344119776708eb085a/t/6b0f39ab5587c0701b30e523/1796159915437/ai-power-james-taylor-book-cover.jpg';
  var SPOTIFY = 'https://open.spotify.com/show/6kFK32WAaIXrRrANMu5RmO';
  var INTERNAL = /^(desk lead|desk pick|homepage lead|homepage explainer|trending)$/i;
  var GENERIC = /^(book summar(y|ies)|endings? explained|film summar(y|ies)|film and tv|tv|television|films?|movies?|cinema|netflix|prime video|amazon prime( video)?|disney\+?|disney plus|bbc( one| two| iplayer)?|itvx?|channel 4|apple tv\+?|hbo( max)?|max|sky|sky atlantic|paramount\+?|peacock|hulu|true crime|news|uk news|world news|breaking( news)?|analysis|explainers?|explained|geopolitics|science|technology|tech|history|books?|book vs (film|screen|show|tv)|books in order|reading order|crime fiction|fiction|literary fiction|thrillers?|psychological thriller|horror|romance|romantasy|fantasy|sci-?fi|science fiction|non-?fiction|documentar(y|ies)|reviews?|summar(y|ies)|spoilers?|uk|us|usa|united states|britain|england|ai|politics|true stor(y|ies)|based on a true story|ending|plot summary|book club|bestsellers?|classics?|novels?|tv series|series|drama|crime|mystery|podcast|self improvement|business|psychology|philosophy|religion|young adult|ya|children'?s books|world|europe|americas|middle east|asia-pacific|africa)$/i;

  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function lc(s){ return String(s || '').toLowerCase(); }
  var CANON = (document.querySelector('link[rel="canonical"]') || {}).href || location.href;
  function pathOf(u){
    try { var x = new URL(u, CANON); if (!/(^|\.)taylortailored\.co\.uk$/i.test(x.hostname) && x.hostname !== location.hostname) return ''; return x.pathname.replace(/\/+$/, '') || '/'; }
    catch(e){ return ''; }
  }
  var HERE = pathOf(CANON);
  function secOf(p){ return BYS[String(p).split('/')[1]] || null; }
  function isArticle(p){ return !!secOf(p) && String(p).split('/').length === 3; }
  function sget(k){ try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch(e){ return null; } }
  function sset(k, v){
    try { sessionStorage.setItem(k, JSON.stringify(v)); }
    catch(e){ try { Object.keys(sessionStorage).forEach(function(x){ if (/^tt(c[12]|feed):/.test(x)) sessionStorage.removeItem(x); }); sessionStorage.setItem(k, JSON.stringify(v)); } catch(e2){} }
  }

  /* Stories already read in this tab are not recommended again. */
  var READ = sget('ttread') || [];
  if (READ.indexOf(HERE) < 0) { READ.push(HERE); READ = READ.slice(-80); sset('ttread', READ); }
  var SEEN = {}; READ.forEach(function(p){ SEEN[p] = 1; }); SEEN[HERE] = 1;
  function fresh(it){ return !!(it && it.u && !SEEN[it.u] && !(window.TT_TAKEN && window.TT_TAKEN[it.u]) && isArticle(it.u)); }
  function take(it){ SEEN[it.u] = 1; return it; }
  try { Object.keys(sessionStorage).forEach(function(x){ if (x.indexOf('ttc1:') === 0) sessionStorage.removeItem(x); }); } catch(e){}

  /* Back from a story: Read next and the feed come back exactly as the reader left them. */
  var NAVT = ''; try { var navE = performance.getEntriesByType('navigation')[0]; NAVT = navE ? navE.type : ''; } catch(e){}
  var FKEY = 'ttfeed:' + HERE, RESTORE = null;
  if (NAVT === 'back_forward') { var rs0 = sget(FKEY); if (rs0 && rs0.ts && Date.now() - rs0.ts < 1800000 && ((rs0.b && rs0.b.length) || (rs0.rn && rs0.rn.length))) RESTORE = rs0; }
  if (RESTORE) { try { history.scrollRestoration = 'manual'; } catch(e){} }

  /* ---------- Data ---------- */
  /* Squarespace gives a post with no featured image a placeholder address with no file name. */
  function realImg(u){ u = String(u || ''); return /\.(jpe?g|png|webp|gif|avif)$/i.test(u.split('?')[0]) ? u : ''; }
  function compact(it){
    if (!it || !it.fullUrl || !it.title) return null;
    var f = it.mediaFocalPoint;
    return {u: pathOf(it.fullUrl), t: it.title, i: realImg(it.assetUrl), f: f ? Math.round(f.x * 100) + '% ' + Math.round(f.y * 100) + '%' : '', g: it.tags || [], d: it.publishOn || 0};
  }
  var MEM = {}, ERR = 0;
  function getList(path){
    if (MEM[path]) return MEM[path];
    var key = 'ttc2:' + path, c = sget(key);
    if (c && c.ts && Date.now() - c.ts < 1800000) return (MEM[path] = Promise.resolve(c));
    return (MEM[path] = fetch(path + (path.indexOf('?') > -1 ? '&' : '?') + 'format=json', {credentials: 'same-origin'})
      .then(function(r){ if (r.status === 404) return {}; if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function(j){
        var out = {ts: Date.now(), items: (j.items || []).map(compact).filter(Boolean), next: (j.pagination && j.pagination.nextPage && j.pagination.nextPageUrl) || ''};
        if (j.item) out.item = compact(j.item);
        sset(key, out); return out;
      })
      .catch(function(){ ERR++; delete MEM[path]; return {ts: 0, items: [], next: '', err: 1}; }));
  }
  function tagPath(sec, tag){ return '/' + sec + '/tag/' + encodeURIComponent(tag); }

  /* ---------- Article facts ---------- */
  var tagEls = [].slice.call(document.querySelectorAll('.blog-meta-item--tags a.blog-item-tag'));
  var TAGS = tagEls.map(function(a){ return a.textContent.trim(); });
  var TOPIC = null;
  C.t.forEach(function(t){ if (!TOPIC && TAGS.some(function(x){ return lc(x) === lc(t); })) TOPIC = t; });
  var MYT = TAGS.filter(function(t){ return !INTERNAL.test(t) && !GENERIC.test(t); }).map(lc);
  var TITLE = ((document.querySelector('h1.entry-title') || document.querySelector('.blog-item-title h1') || {}).textContent || document.title).trim();

  /* The label above a headline: the story's desk topic, unless it is this article's own topic (then every card
     would repeat it). In that case the story's own subject: a place, person or theme not already in its headline. */
  function kicker(it){
    var s = secOf(it.u); if (!s) return '';
    if (s !== C) return s.n;
    var g = it.g || [], t = null, i;
    for (i = 0; i < s.t.length; i++) if (g.indexOf(s.t[i]) > -1) { t = s.t[i]; break; }
    if (t && t !== TOPIC) return t;
    var head = lc(it.t);
    for (i = 0; i < g.length; i++) {
      var x = String(g[i] || '').trim();
      if (x && x.length <= 26 && /[a-z]/i.test(x) && !INTERNAL.test(x) && !GENERIC.test(x) && !/^genre\s*:/i.test(x) && s.t.indexOf(x) < 0 && head.indexOf(lc(x)) < 0) return x;
    }
    return t || s.n;
  }
  function img(it, w){ return it.i ? it.i + '?format=' + w + 'w' : ''; }
  function pic(it, sizes){
    if (!it.i) return '';
    return '<img src="' + esc(img(it, 500)) + '" srcset="' + [300, 500, 750, 1000].map(function(w){ return esc(img(it, w)) + ' ' + w + 'w'; }).join(', ') +
      '" sizes="' + sizes + '" alt="" loading="lazy" decoding="async"' + (it.f ? ' style="object-position:' + it.f + '"' : '') + '>';
  }
  var SIZES_CARD = '(max-width: 767px) 96px, 330px', SIZES_LEAD = '(max-width: 767px) 92vw, 330px';
  var SIZES_FEED = '(max-width: 767px) 96px, (max-width: 1023px) 45vw, 340px', SIZES_FEED_LEAD = '(max-width: 767px) 92vw, (max-width: 1023px) 45vw, 340px';
  /* i === null: picture not known yet (a grey frame keeps its place); i === '': the story has no picture. */
  function cardInner(it, m, p, sizes){
    var noimg = it.i === '';
    return '<a class="tt-card__a' + (noimg ? ' tt-card__a--noimg' : '') + '" href="' + esc(it.u) + '" data-tt-m="' + m + '" data-tt-p="' + p + '">' +
      (noimg ? '' : '<span class="tt-card__media">' + pic(it, sizes) + '</span>') +
      '<span class="tt-card__body"><span class="tt-card__kicker" aria-hidden="true">' + esc(kicker(it)) + '</span><span class="tt-card__title">' + esc(it.t) + '</span></span></a>';
  }
  var SKEL = '<span class="tt-card__a tt-card__a--skel" aria-hidden="true"><span class="tt-card__media"></span><span class="tt-card__body"><span class="tt-card__kicker">&nbsp;</span><span class="tt-card__title"><span class="tt-bar"></span><span class="tt-bar tt-bar--s"></span></span></span></span>';

  /* ---------- Body landmarks ---------- */
  var H2S = [].slice.call(root.querySelectorAll('h2'));
  function hFind(re){ for (var i = 0; i < H2S.length; i++) if (re.test(H2S[i].textContent.replace(/\s+/g, ' ').trim())) return H2S[i]; return null; }
  var hNext = hFind(/^(next reads?|read next|further reading|related reading|you might also like|more to read)$/i);
  var SRC_RE = /^(sources?|references|further sources|sources and further reading|sources for .+)$/i;
  var hSrcAll = H2S.filter(function(h){ return SRC_RE.test(h.textContent.replace(/\s+/g, ' ').trim()); });
  var hSrc = hSrcAll[0] || null;
  var hFaq = hFind(/^(frequently asked questions|faqs?)$/i);
  /* Lists after the heading, plus paragraphs that are mostly links. Never ad slots or other blocks. */
  function linky(p){ var t = p.textContent.replace(/\s+/g, '').length, l = 0; [].forEach.call(p.querySelectorAll('a[href]'), function(a){ l += a.textContent.replace(/\s+/g, '').length; }); return t > 0 && l / t >= 0.5; }
  function after(h){ var out = [], e = h ? h.nextElementSibling : null; while (e && !/^H[12]$/.test(e.tagName)) { if (/^(UL|OL)$/.test(e.tagName) || (e.tagName === 'P' && linky(e))) out.push(e); e = e.nextElementSibling; } return out; }
  var nextEls = after(hNext);

  var EDIT = [];
  nextEls.forEach(function(el){
    [].forEach.call(el.querySelectorAll('a[href]'), function(a){
      var p = pathOf(a.getAttribute('href'));
      if (p && isArticle(p) && p !== HERE && !EDIT.some(function(x){ return x.u === p; })) EDIT.push({u: p, t: a.textContent.replace(/\s+/g, ' ').trim(), i: null, f: '', g: [], d: 0});
    });
  });
  /* Squarespace's own previous/next stories are already on the page, so they are not offered again. */
  var pgEl = document.getElementById('itemPagination');
  if (pgEl) [].forEach.call(pgEl.querySelectorAll('a[href]'), function(a){ var p = pathOf(a.getAttribute('href')); if (p) SEEN[p] = 1; });
  var PICKS = EDIT.filter(fresh).slice(0, 6);
  PICKS.forEach(take);

  /* ---------- Two in-body cards ---------- */
  var main = [].slice.call(root.querySelectorAll('.sqs-html-content')).sort(function(a, b){ return b.querySelectorAll('p').length - a.querySelectorAll('p').length; })[0];
  var INLINE = [];
  if (main) {
    var kids = [].slice.call(main.children).filter(function(e){ return /^(P|H2|H3|H4|UL|OL|BLOCKQUOTE|FIGURE|TABLE)$/.test(e.tagName); });
    var endAt = kids.length;
    [hFaq, hSrc, hNext].forEach(function(h){ var i = kids.indexOf(h); if (i > -1 && i < endAt) endAt = i; });
    var targets = endAt >= 30 ? [0.36, 0.7] : endAt >= 14 ? [0.5] : [];
    var inlineItems = PICKS.length > 1 ? PICKS.slice(1, 1 + targets.length) : PICKS.slice(0, 1);
    var usedAt = -99;
    targets.forEach(function(frac, n){
      var it = inlineItems[n]; if (!it) return;
      var ix = Math.round(endAt * frac), anchor = null, k, e;
      for (k = 0; k <= 6 && !anchor; k++) { e = kids[ix + k]; if (e && e.tagName === 'H2' && ix + k < endAt && ix + k > 5 && ix + k - usedAt > 6) anchor = e; }
      for (k = 0; k <= 4 && !anchor; k++) { e = kids[ix + k]; if (e && e.tagName === 'H3' && ix + k < endAt && ix + k > 5 && ix + k - usedAt > 6) anchor = e; }
      for (k = 0; k <= 4 && !anchor; k++) { e = kids[ix - k]; if (e && e.tagName === 'P' && kids[ix - k + 1] && ix - k + 1 < endAt && ix - k > 5 && ix - k - usedAt > 6) anchor = kids[ix - k + 1]; }
      if (!anchor) return;
      usedAt = kids.indexOf(anchor);
      var el = document.createElement('aside');
      el.className = 'tt-inline'; el.setAttribute('aria-label', 'Read next');
      el.innerHTML = '<a class="tt-inline__a" href="' + esc(it.u) + '" data-tt-m="inline" data-tt-p="' + (n + 1) + '">' +
        '<span class="tt-inline__media"></span><span class="tt-inline__body"><span class="tt-inline__kicker" aria-hidden="true">Read next</span><span class="tt-inline__title">' + esc(it.t) + '</span></span>' +
        '<span class="tt-inline__go" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16" focusable="false"><path d="M5 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></span></a>';
      anchor.parentNode.insertBefore(el, anchor);
      INLINE.push({el: el, it: it});
    });
  }

  /* ---------- Read next block (replaces Next Reads, sits above Sources) ---------- */
  /* Stories already offered inside the article are not offered again here. */
  var INL_U = {}; INLINE.forEach(function(x){ INL_U[x.it.u] = 1; });
  var RNP = PICKS.filter(function(p){ return !INL_U[p.u]; });
  var rnRestored = !!(RESTORE && RESTORE.rn && RESTORE.rn.length), RN_ITEMS = null;
  var rnSrc = rnRestored ? RESTORE.rn : RNP;
  if (rnRestored) { RESTORE.rn.forEach(take); RN_ITEMS = RESTORE.rn.slice(0, 6); }
  var rn = document.createElement('aside');
  rn.className = 'tt-rn'; rn.setAttribute('aria-labelledby', 'tt-rn-h');
  var rnLis = [];
  rn.innerHTML = '<h2 class="tt-h" id="tt-rn-h">Read next</h2><ol class="tt-grid tt-grid--rn"></ol>';
  var rnList = rn.querySelector('ol');
  for (var r = 0; r < 6; r++) {
    if (rnRestored && !rnSrc[r]) break;
    var li = document.createElement('li'); li.className = 'tt-card' + (r === 0 ? ' tt-card--lead' : '');
    li.innerHTML = rnSrc[r] ? cardInner(rnSrc[r], 'read_next', r + 1, r === 0 ? SIZES_LEAD : SIZES_CARD) : SKEL;
    rnList.appendChild(li); rnLis.push(li);
  }
  /* Update-style articles keep earlier coverage below their Sources and Next Reads: Read next then goes at the very end. */
  var endHs = [hNext, hSrc].filter(Boolean), lastEnd = null;
  endHs.forEach(function(h){ if (!lastEnd || (lastEnd.compareDocumentPosition(h) & 4)) lastEnd = h; });
  var moreAfter = !!lastEnd && H2S.some(function(h){ return (lastEnd.compareDocumentPosition(h) & 4) && h !== hNext && hSrcAll.indexOf(h) < 0; });
  var rnAnchor = moreAfter ? null : (hSrc || hNext);
  if (rnAnchor) rnAnchor.parentNode.insertBefore(rn, rnAnchor);
  else if (main) main.appendChild(rn);
  else root.appendChild(rn);
  if (hNext) { nextEls.forEach(function(e){ if (e.parentNode) e.parentNode.removeChild(e); }); hNext.parentNode.removeChild(hNext); }

  /* ---------- Sources, folded ---------- */
  hSrcAll.forEach(function(h){
    var srcEls = after(h); if (!srcEls.length) return;
    var label = h.textContent.replace(/\s+/g, ' ').trim();
    var nLinks = 0; srcEls.forEach(function(e){ nLinks += e.querySelectorAll('a[href]').length; });
    var det = document.createElement('details'); det.className = 'tt-sources';
    det.innerHTML = '<summary><span class="tt-sources__h">' + esc(label) + '</span><span class="tt-sources__n">' + (nLinks ? nLinks + (nLinks === 1 ? ' link' : ' links') : '') + '</span></summary>';
    h.parentNode.insertBefore(det, h);
    srcEls.forEach(function(e){ det.appendChild(e); });
    h.parentNode.removeChild(h);
  });

  /* ---------- Topic chips ---------- */
  var tagBox = document.querySelector('.blog-meta-item--tags');
  if (tagBox) {
    var groups = {};
    [].forEach.call(tagBox.querySelectorAll('.blog-item-tag-wrapper'), function(w){
      var a = w.querySelector('a'); if (!a) return;
      var t = a.textContent.trim();
      if (INTERNAL.test(t)) { w.classList.add('tt-tag-hide'); return; }
      var key = lc(t).replace(/[^a-z0-9]+/g, ' ').replace(/\b(\w+?)s\b/g, '$1').trim();
      (groups[key] = groups[key] || []).push({w: w, t: t});
    });
    Object.keys(groups).forEach(function(k){
      var g = groups[k]; if (g.length < 2) return;
      var keep = g.filter(function(x){ return C.t.some(function(t){ return lc(t) === lc(x.t); }); })[0] || g[0];
      g.forEach(function(x){ if (x !== keep) x.w.classList.add('tt-tag-hide'); });
    });
    var shown = [].filter.call(tagBox.querySelectorAll('.blog-item-tag-wrapper'), function(w){ return !w.classList.contains('tt-tag-hide'); });
    if (!shown.length) tagBox.classList.add('tt-tag-hide');
    else {
      var lab = document.createElement('span'); lab.className = 'tt-topics__l'; lab.textContent = 'Topics';
      tagBox.insertBefore(lab, tagBox.firstChild);
      tagBox.setAttribute('aria-label', 'Topics');
    }
  }

  /* Previous/next joins the article column, under the topics; both line up with the text at every width. */
  var endWrap = root.parentNode;
  if (pgEl && endWrap) {
    endWrap.appendChild(pgEl); pgEl.classList.add('tt-pg');
    var pgl = document.createElement('p'); pgl.className = 'tt-pg__l'; pgl.textContent = 'More from ' + C.n;
    pgEl.insertBefore(pgl, pgEl.firstChild);
    if (pgEl.querySelectorAll('.item-pagination-link').length < 2) pgEl.classList.add('tt-pg--single');
  }
  /* On phones the cards reach the same 18px edge as the Keep reading feed, which gives headlines more room;
     the topics row stays on the article's own text column. */
  function align(){
    if (!main || !endWrap) return;
    var c = main.getBoundingClientRect(), w = endWrap.getBoundingClientRect(), vw = document.documentElement.clientWidth || window.innerWidth;
    if (!c.width || !w.width) return;
    var l = Math.max(0, Math.round(c.left - w.left)), rr = Math.max(0, Math.round(w.right - c.right));
    var phone = window.matchMedia ? window.matchMedia('(max-width: 767px)').matches : vw < 768, bl = phone ? Math.max(0, Math.round(c.left - 18)) : 0, br = phone ? Math.max(0, Math.round(vw - c.right - 18)) : 0;
    main.style.setProperty('--tt-bleed-l', bl + 'px'); main.style.setProperty('--tt-bleed-r', br + 'px');
    if (tagBox && tagBox.parentNode === endWrap) { tagBox.style.marginLeft = l + 'px'; tagBox.style.marginRight = rr + 'px'; }
    if (pgEl && pgEl.parentNode === endWrap) { pgEl.style.marginLeft = (l - bl) + 'px'; pgEl.style.marginRight = (rr - br) + 'px'; }
  }
  align();
  document.addEventListener('DOMContentLoaded', align); window.addEventListener('load', align);
  var alignT; window.addEventListener('resize', function(){ clearTimeout(alignT); alignT = setTimeout(align, 150); });

  /* ---------- Keep reading feed (after the article) ---------- */
  /* The newsletter card is part of the first render, so nothing is inserted above content the reader can see. */
  var PROMO1 = '<div class="tt-promos tt-promos--1"><div class="tt-promo tt-promo--weekly"><div class="tt-promo__copy"><p class="tt-promo__k">Taylor Tailored Weekly</p><p class="tt-promo__t">Three stories worth understanding and one recommendation for your weekend, free every Friday.</p></div><a class="tt-btn" href="/newsletter" data-tt-m="promo" data-tt-p="1">Subscribe free</a></div></div>';
  var artSec = root.closest('section.page-section') || root.closest('section');
  var feed = null, batches = null, sentinel = null, moreBtn = null, status = null;
  if (artSec && artSec.parentNode) {
    feed = document.createElement('section');
    feed.className = 'tt-feed is-pending'; feed.setAttribute('aria-labelledby', 'tt-feed-h');
    feed.innerHTML = '<div class="tt-feed__wrap"><h2 class="tt-h" id="tt-feed-h">Keep reading</h2>' +
      '<div class="tt-feed__batches"><ol class="tt-grid tt-grid--feed">' + [0, 1, 2, 3, 4, 5].map(function(i){ return '<li class="tt-card' + (i === 0 ? ' tt-card--lead' : '') + '">' + SKEL + '</li>'; }).join('') + '</ol>' + PROMO1 + '</div>' +
      '<div class="tt-feed__sentinel" aria-hidden="true"></div><p class="tt-vh" role="status" aria-live="polite"></p>' +
      '<button type="button" class="tt-btn tt-feed__more">Show more stories</button>' +
      '<nav class="tt-feed__end" aria-label="All sections"><p class="tt-feed__end-l">Explore every section</p><ul>' +
      ['book-summary','film-summaries','true-crime','science','science-technology-1','history','news-current-affairs','geopolitics','uk-news'].map(function(s){ return '<li><a href="/' + s + '" data-tt-m="sections">' + esc(BYS[s].n) + '</a></li>'; }).join('') +
      '</ul></nav></div>';
    artSec.parentNode.insertBefore(feed, artSec.nextSibling);
    batches = feed.querySelector('.tt-feed__batches'); sentinel = feed.querySelector('.tt-feed__sentinel');
    moreBtn = feed.querySelector('.tt-feed__more'); status = feed.querySelector('[role="status"]');
  }

  /* ---------- Late fill (data) ---------- */
  function rank(list){
    var topics = C.t.map(lc);
    return list.map(function(it, idx){
      var s = 0;
      (it.g || []).forEach(function(t){ var l = lc(t); if (MYT.indexOf(l) > -1) s += topics.indexOf(l) > -1 ? 1 : 3; });
      return {it: it, s: s, idx: idx};
    }).sort(function(a, b){ return b.s - a.s || a.idx - b.idx; }).map(function(x){ return x.it; });
  }
  function belowFold(el){ return !el || !el.isConnected || el.getBoundingClientRect().top > (window.innerHeight || 800) + 40; }

  /* Site search finds the same person, franchise or place across every section (tags must match exactly). */
  function searchTag(tag){
    var key = 'ttc2:search:' + lc(tag), c = sget(key);
    if (c && c.ts && Date.now() - c.ts < 1800000) return Promise.resolve(c.items);
    return fetch('/api/search/GeneralSearch?q=' + encodeURIComponent(tag) + '&p=0&size=12', {credentials: 'same-origin'})
      .then(function(r){ if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function(j){
        var items = (j.items || []).filter(function(it){ return (it.tags || []).some(function(t){ return lc(t) === lc(tag); }); }).map(function(it){
          var f = it.mediaFocalPoint;
          return {u: pathOf(it.itemUrl || ''), t: it.title, i: realImg(it.imageUrl), f: f ? Math.round(f.x * 100) + '% ' + Math.round(f.y * 100) + '%' : '', g: it.tags || [], d: it.publishOn || 0};
        }).filter(function(it){ return it.u && it.t && isArticle(it.u); });
        sset(key, {ts: Date.now(), items: items}); return items;
      })
      .catch(function(){ return []; });
  }
  function entity(){
    var cands = tagEls.filter(function(a){
      var t = a.textContent.trim();
      return t && !INTERNAL.test(t) && !GENERIC.test(t) && !/^genre\s*:/i.test(t) && !C.t.some(function(x){ return lc(x) === lc(t); });
    }).slice(0, 2);
    return new Promise(function(resolve){
      var i = 0;
      (function next(){
        if (i >= cands.length) return resolve(null);
        var tag = cands[i++].textContent.trim();
        searchTag(tag).then(function(found){
          var all = [];
          found.forEach(function(it){ if (it.u !== HERE && !all.some(function(x){ return x.u === it.u; })) all.push(it); });
          var list = all.filter(fresh);
          if (list.length >= 2) resolve({tag: tag, href: '/search?q=' + encodeURIComponent(tag), items: list, more: all.length > 5});
          else next();
        });
      })();
    });
  }

  function placeSeries(S){
    if (!S || !rn.parentNode || !belowFold(rn) || document.querySelector('.tt-guide')) return;
    var items = S.items.slice().sort(function(a, b){ return b.d - a.d; }).slice(0, 5).map(take);
    var el = document.createElement('aside');
    el.className = 'tt-series'; el.setAttribute('aria-labelledby', 'tt-series-h');
    el.innerHTML = '<h2 class="tt-h" id="tt-series-h">More on ' + esc(S.tag) + '</h2><ol class="tt-series__list">' +
      items.map(function(it, i){ return '<li><a href="' + esc(it.u) + '" data-tt-m="series" data-tt-p="' + (i + 1) + '"><span class="tt-series__k">' + esc(kicker(it)) + '</span><span class="tt-series__t">' + esc(it.t) + '</span></a></li>'; }).join('') +
      '</ol>' + (S.more ? '<a class="tt-more-link" href="' + esc(S.href) + '" data-tt-m="series_all">All ' + esc(S.tag) + ' stories <span aria-hidden="true">→</span></a>' : '');
    rn.parentNode.insertBefore(el, rn);
  }

  function renderRN(pool){
    var byU = {}; pool.forEach(function(it){ byU[it.u] = it; });
    if (!rnRestored) {
      var picks = RNP.map(function(e){ var f = byU[e.u]; if (f) return f; var c = {}; for (var k in e) c[k] = e[k]; c.i = ''; return c; });
      var ranked = rank(pool).filter(function(it){ return fresh(it) && it.i; });
      while (picks.length < 6 && ranked.length) picks.push(take(ranked.shift()));
      rnLis.forEach(function(li, i){
        if (picks[i]) li.innerHTML = cardInner(picks[i], 'read_next', i + 1, i === 0 ? SIZES_LEAD : SIZES_CARD);
        else if (li.parentNode) li.parentNode.removeChild(li);
      });
      if (!picks.length && rn.parentNode) rn.parentNode.removeChild(rn);
      RN_ITEMS = picks.slice(0, 6);
    }
    INLINE.forEach(function(x){
      var full = byU[x.it.u] || x.it, m = x.el.querySelector('.tt-inline__media');
      if (!m) return;
      if (full.i) { if (!m.firstChild) m.innerHTML = pic(full, '(max-width: 767px) 88px, 120px'); }
      else { m.parentNode.removeChild(m); x.el.classList.add('tt-inline--noimg'); }
    });
  }

  /* Previous/next point to the neighbouring stories in the same desk topic where they exist;
     otherwise Squarespace's own neighbour in the section stays. Only links and titles change, never the layout. */
  function retargetPager(pool){
    var pg = document.getElementById('itemPagination'); if (!pg || !TOPIC) return;
    var list = pool.filter(function(it){ return (it.g || []).indexOf(TOPIC) > -1; }).sort(function(a, b){ return b.d - a.d; });
    var i = -1; list.forEach(function(it, k){ if (it.u === HERE) i = k; });
    if (i < 0) return;
    var onPage = {}; (RN_ITEMS || RNP).concat(INLINE.map(function(x){ return x.it; })).forEach(function(it){ if (it) onPage[it.u] = 1; });
    var set = function(cls, it){
      var a = pg.querySelector('.item-pagination-link--' + cls); if (!a || !it || onPage[it.u]) return;
      a.setAttribute('href', it.u); SEEN[it.u] = 1;
      var t = a.querySelector('.item-pagination-title'); if (t) t.textContent = it.t;
    };
    set('prev', list[i - 1]); set('next', list[i + 1]);
  }

  /* ---------- Feed batches ---------- */
  var QA = [], QB = [], SRC = [], srcI = 0, busy = false, auto = 3, nBatch = 0, done = false, latestNext = '/' + C.s, hold = false;
  function add(q, items){ items.forEach(function(it){ if (fresh(it) && it.i && !QA.concat(QB).some(function(x){ return x.u === it.u; })) q.push(it); }); }
  function poolSrc(){ return poolP.then(function(p){ return rank(p.items); }); }
  function trendSrc(s){ return function(){ return getList(tagPath(s, 'Trending')).then(function(r){ return r.items; }); }; }
  function latestSrc(){ if (!latestNext) return Promise.resolve([]); var u = latestNext; return getList(u).then(function(r){ latestNext = r.next || ''; return r.items; }); }
  function secSrc(s){ return function(){ return getList('/' + s).then(function(r){ return r.items; }); }; }
  SRC.push({q: QB, f: trendSrc(C.s)}, {q: QA, f: poolSrc}, {q: QA, f: latestSrc}, {q: QA, f: latestSrc});
  C.r.forEach(function(s){ SRC.push({q: QB, f: trendSrc(s)}, {q: QA, f: secSrc(s)}); });
  function fill(n){
    n = n || 6;
    if (QA.length + QB.length >= n || srcI >= SRC.length) return Promise.resolve();
    var s = SRC[srcI++];
    return s.f().then(function(items){ add(s.q, items || []); }, function(){}).then(function(){ return fill(n); });
  }
  function pickBatch(){
    var out = [], pattern = [QA, QA, QB, QA, QA, QB];
    for (var i = 0; i < 6; i++) {
      var q = pattern[i], alt = q === QA ? QB : QA, it = null;
      while (!it && (q.length || alt.length)) { var c = q.length ? q.shift() : alt.shift(); if (fresh(c)) it = c; }
      if (it) out.push(take(it));
    }
    return out;
  }
  /* Podcast and the author's book after the second block of stories (the newsletter sits after the first). */
  function promos(){
    var d = document.createElement('div'); d.className = 'tt-promos tt-promos--2';
    d.innerHTML =
      '<div class="tt-promo tt-promo--pod"><p class="tt-promo__k">Podcast</p><p class="tt-promo__t">Listen to Taylor Tailored stories as podcast episodes on Spotify.</p><a class="tt-btn tt-btn--ghost" href="' + SPOTIFY + '" target="_blank" rel="noopener" data-tt-m="promo" data-tt-p="2">Listen on Spotify</a></div>' +
      '<div class="tt-promo tt-promo--book"><img class="tt-promo__cover" src="' + BOOK_IMG + '?format=300w" width="72" height="108" alt="Cover of AI Power by James Taylor" loading="lazy" decoding="async"><div class="tt-promo__body"><p class="tt-promo__k">From the author</p><p class="tt-promo__t">AI Power: The Intelligence Shock That Is Rewriting the World</p><a class="tt-btn tt-btn--ghost" href="' + AMAZON + '" target="_blank" rel="sponsored noopener" data-tt-m="promo" data-tt-p="3">Read the new book</a></div></div>';
    return d;
  }
  /* The button keeps its place (no jump near the footer); when the stories run out it says so. */
  function finish(){ if (moreBtn) { moreBtn.disabled = true; moreBtn.textContent = 'You’re all caught up'; } }
  /* If stories cannot be loaded (offline, blocked), say so and offer another try: never a false "end". */
  var retry = false;
  function feedError(first){
    if (!feed || !moreBtn) return;
    if (first) { var sk = batches.querySelector('ol.tt-grid--feed'); if (sk && sk.querySelector('.tt-card__a--skel')) sk.parentNode.removeChild(sk); feed.classList.remove('is-pending'); }
    var p = feed.querySelector('.tt-feed__err');
    if (!p) { p = document.createElement('p'); p.className = 'tt-feed__err'; p.textContent = 'We couldn’t load more stories just now.'; moreBtn.parentNode.insertBefore(p, moreBtn); }
    moreBtn.disabled = false; moreBtn.textContent = 'Try again'; retry = true;
    if (status) status.textContent = 'More stories could not be loaded.';
  }
  var SHOWN_B = [];
  function renderBatch(items){
    var first = nBatch === 0;
    nBatch++;
    var base = (nBatch - 1) * 6, shell = batches.querySelector('ol.tt-grid--feed');
    if (first && shell && shell.querySelector('.tt-card__a--skel')) {
      var lis = shell.querySelectorAll('li');
      items.forEach(function(it, i){ lis[i].innerHTML = cardInner(it, 'feed', i + 1, i === 0 ? SIZES_FEED_LEAD : SIZES_FEED); });
      for (var k = items.length; k < lis.length; k++) if (lis[k].parentNode) lis[k].parentNode.removeChild(lis[k]);
    } else {
      var ol = document.createElement('ol'); ol.className = 'tt-grid tt-grid--feed';
      ol.innerHTML = items.map(function(it, i){ return '<li class="tt-card' + (i === 0 ? ' tt-card--lead' : '') + '">' + cardInner(it, 'feed', base + i + 1, i === 0 ? SIZES_FEED_LEAD : SIZES_FEED) + '</li>'; }).join('');
      var frag = document.createDocumentFragment(); frag.appendChild(ol);
      if (nBatch === 2) frag.appendChild(promos());
      if (first) batches.insertBefore(frag, batches.firstChild); else batches.appendChild(frag);
    }
    feed.classList.remove('is-pending');
    SHOWN_B.push(items);
  }
  function batch(isAuto){
    if (busy || done || !feed) return; busy = true;
    fill().then(function(){ (window.requestAnimationFrame || function(f){ f(); })(function(){
      /* Automatic loads only add stories well below the screen, checked in the frame that paints them.
         If the reader has caught up with the end, the button takes over: content added after a tap
         does not count as a layout shift. */
      if (isAuto && nBatch > 0 && sentinel.getBoundingClientRect().top <= (window.innerHeight || 800) + 300) {
        busy = false; auto = 0; return;
      }
      var items = pickBatch(), first = nBatch === 0;
      if (!items.length) {
        busy = false;
        if (first && feed.parentNode && belowFold(feed)) { feed.parentNode.removeChild(feed); done = true; return; }
        if (ERR && srcI >= SRC.length) { feedError(first); return; }
        done = true; finish();
        return;
      }
      renderBatch(items);
      if (!first) status.textContent = items.length + ' more stories loaded';
      if (isAuto) auto--;
      busy = false;
      if (typeof window.gtag === 'function' && !first) { try { gtag('event', 'tt_feed_batch', {tt_batch: nBatch, tt_auto: isAuto ? 1 : 0}); } catch(e){} }
      if (QA.length + QB.length === 0 && srcI >= SRC.length) { done = true; finish(); }
      else fill(12); /* keep two blocks in hand, so a tap on the button shows them at once */
      var st = sentinel ? sentinel.getBoundingClientRect().top : -1, vh = window.innerHeight || 800;
      if (auto > 0 && !done && st > vh + 300 && st < vh + 900) batch(true);
    }); }, function(){ busy = false; });
  }

  /* ---------- Start loading once the reader is engaged ---------- */
  var started = false, poolP = null, rnP = null, feedStarted = false;
  function feedGo(){ if (feedStarted || !feed) return; feedStarted = true; start(); rnP.then(function(){ batch(false); }); }
  function start(){
    if (started) return; started = true;
    window.removeEventListener('scroll', onScroll);
    poolP = TOPIC ? getList(tagPath(C.s, TOPIC)) : getList('/' + C.s);
    rnP = Promise.all([poolP, entity()]).then(function(r){
      var pool = r[0].items, S = r[1];
      if (S) placeSeries(S);
      var byU = {}; pool.forEach(function(it){ byU[it.u] = it; });
      var need = PICKS.filter(function(e){ return !byU[e.u]; });
      return Promise.all(need.map(function(e){ return getList(e.u).then(function(x){ if (x.item) { x.item.u = e.u; pool.push(x.item); } }); })).then(function(){
        retargetPager(pool); renderRN(pool);
      });
    }).catch(function(){});
  }
  /* ---------- Back from a story: the feed returns as it was, and the page returns to the card that was opened ---------- */
  var userMoved = false;
  function restoreScroll(){
    if (!RESTORE || userMoved) return;
    var target = null;
    if (RESTORE.at) [].some.call(document.querySelectorAll('.tt-rn a.tt-card__a, .tt-feed a.tt-card__a, a.tt-inline__a, .tt-series a'), function(a){ if (pathOf(a.getAttribute('href')) === RESTORE.at) { target = a; return true; } return false; });
    if (target) window.scrollTo(0, Math.max(0, Math.round(target.getBoundingClientRect().top + (window.pageYOffset || 0) - (RESTORE.off || 120))));
    else if (RESTORE.y) window.scrollTo(0, RESTORE.y);
  }
  if (RESTORE) {
    if (feed && RESTORE.b && RESTORE.b.length) {
      RESTORE.b.forEach(function(items){ items.forEach(take); renderBatch(items); });
      feedStarted = true; auto = 0;
    }
    start();
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function(ev){ window.addEventListener(ev, function(){ userMoved = true; }, {passive: true, once: true}); });
    restoreScroll();
    document.addEventListener('DOMContentLoaded', restoreScroll);
    window.addEventListener('load', function(){
      restoreScroll();
      [250, 800, 1600, 2600].forEach(function(t){ setTimeout(restoreScroll, t); });
      setTimeout(function(){ try { history.scrollRestoration = 'auto'; } catch(e){} }, 3200);
    });
  }
  function onScroll(){
    var h = (main || root).getBoundingClientRect();
    if (-h.top > h.height * 0.15) start();
  }
  window.addEventListener('scroll', onScroll, {passive: true});
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { start(); io.disconnect(); } }); }, {rootMargin: '0px 0px 1500px 0px'});
    io.observe(rn);
    if (feed) {
      var fo = new IntersectionObserver(function(es){
        es.forEach(function(e){
          if (!e.isIntersecting) return;
          start();
          if (e.target === feed) { fo.unobserve(feed); feedGo(); }
          else if (e.target === sentinel && nBatch > 0 && auto > 0 && !hold && e.boundingClientRect.top > (window.innerHeight || 800) + 300) batch(true);
        });
      }, {rootMargin: '0px 0px 900px 0px'});
      fo.observe(feed); fo.observe(sentinel);
    }
  } else { start(); feedGo(); }
  /* Readers who jump straight past the feed (End key, scrollbar drag, restored scroll) still get it. */
  function feedScroll(){
    if (feedStarted || !feed) { window.removeEventListener('scroll', feedScroll); return; }
    if (feed.getBoundingClientRect().top < (window.innerHeight || 800) + 900) feedGo();
  }
  window.addEventListener('scroll', feedScroll, {passive: true});
  if (moreBtn) moreBtn.addEventListener('click', function(){
    if (retry) {
      retry = false; ERR = 0; srcI = 0; latestNext = '/' + C.s; done = false;
      var p = feed && feed.querySelector('.tt-feed__err'); if (p) p.parentNode.removeChild(p);
      moreBtn.textContent = 'Show more stories';
      poolP = TOPIC ? getList(tagPath(C.s, TOPIC)) : getList('/' + C.s);
    }
    batch(false);
  });
  if (document.readyState !== 'loading') onScroll();

  /* ---------- Measurement: which module and position readers click ---------- */
  var LASTAT = '', LASTOFF = 0;
  function saveState(){
    var st = {ts: Date.now(), b: SHOWN_B, rn: RN_ITEMS || [], at: LASTAT, off: LASTOFF, y: Math.round(window.pageYOffset || 0)};
    if (st.b.length || st.rn.length) sset(FKEY, st);
  }
  window.addEventListener('pagehide', saveState);
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('[data-tt-m]') : null; if (!a) return;
    if (a.href) { LASTAT = pathOf(a.getAttribute('href')); LASTOFF = Math.round(a.getBoundingClientRect().top); saveState(); }
    if (typeof window.gtag === 'function') { try { gtag('event', 'tt_reco_click', {tt_module: a.getAttribute('data-tt-m'), tt_position: +(a.getAttribute('data-tt-p') || 0), link_url: a.href}); } catch(x){} }
  }, true);
})();

}catch(e){try{console.error("[tt footer] script 10 failed",e)}catch(_){}}
/* ---- TT DAILY FEATURES 2026-12-02 START (06:2x menu Listen placement fix) (16:0x whole-band OTD link + midnight swap) ---- */
try{

/* Taylor Tailored daily features: On this day (homepage + articles), In focus + Most read (homepage),
   header Listen / Get the Weekly. Owner: daily-features task. Data below is edited only by that task.
   Dates are Europe/London. The page picks today's entry itself, so a late scheduled run never shows a stale fact. */
window.TT_DAILY = {
 "updated": "2026-12-18T00:06",
 "listen": "https://open.spotify.com/show/6kFK32WAaIXrRrANMu5RmO",
 "otd": {
  "2026-12-17": {
   "y": 1903,
   "f": "In 1903, Orville Wright made the first powered, controlled aeroplane flight at Kitty Hawk, North Carolina, staying aloft for 12 seconds and covering about 120 feet.",
   "u": "",
   "l": ""
  },
  "2026-12-18": {
   "y": 1912,
   "f": "In 1912, Charles Dawson and Arthur Smith Woodward unveiled “Piltdown Man” at the Geological Society of London as a missing link, but it was exposed as a forgery in 1953.",
   "u": "",
   "l": ""
  },
  "2026-12-19": {
   "y": 1843,
   "f": "In 1843, Charles Dickens's A Christmas Carol was published by Chapman and Hall in London, and its first print run of 6,000 copies sold out within days.",
   "u": "",
   "l": ""
  },
  "2026-12-20": {
   "y": 1946,
   "f": "In 1946, Frank Capra's It's a Wonderful Life premiered at the Globe Theatre in New York, receiving mixed reviews before becoming one of the best-loved Christmas films.",
   "u": "",
   "l": ""
  },
  "2026-12-21": {
   "y": 1913,
   "f": "In 1913, the New York World printed Arthur Wynne's \"Word-Cross\" puzzle, a diamond-shaped grid with no black squares, widely recognised as the first crossword.",
   "u": "",
   "l": ""
  },
  "2026-12-22": {
   "y": 1938,
   "f": "In 1938, museum curator Marjorie Courtenay-Latimer spotted an unusual fish in a trawler's catch at East London, South Africa: a coelacanth, thought extinct for 66 million years.",
   "u": "",
   "l": ""
  },
  "2026-12-23": {
   "y": 1947,
   "f": "In 1947, John Bardeen and Walter Brattain demonstrated the point-contact transistor to Bell Labs officials, a germanium device that amplified signals up to 100 times.",
   "u": "",
   "l": ""
  },
  "2026-12-24": {
   "y": 1968,
   "f": "In 1968, Apollo 8 astronaut William Anders photographed Earth rising over the Moon's horizon from lunar orbit, creating the image known as Earthrise on Christmas Eve.",
   "u": "",
   "l": ""
  }
 },
 "focus": {
  "pin": null,
  "items": [
   {
    "u": "/uk-news/ben-wallace-burnham-russia-ukraine-nato-pledge",
    "k": "UK News",
    "h": "Ben Wallace challenges Burnham on Russia: what did Britain promise Ukraine?"
   },
   {
    "u": "/history/beyond-society-andes-plane-crash-survivors",
    "k": "History",
    "h": "Beyond Society: what happened to the 16 Andes survivors after the rescue?"
   },
   {
    "u": "/true-crime/fred-and-rose-west-a-british-horror-story-netflix-true-story",
    "k": "True Crime",
    "h": "Fred and Rose West: the true story behind Netflix’s A British Horror Story"
   }
  ]
 },
 "most": {
  "mode": "most",
  "weekEnding": "2026-12-06",
  "source": "GA4 Views, 30 Nov–6 Dec 2026",
  "items": [
   {
    "u": "/film-summaries/dead-water-bbc-four-lake-cast-surface-book",
    "h": "Dead Water on BBC Four: what's in the lake, and which book is it based on?"
   },
   {
    "u": "/film-summaries/the-child-el-nino-netflix-true-story-ortuella-school-explosion",
    "h": "The Child (El Niño) true story: the 1980 Ortuella school explosion"
   },
   {
    "u": "/news-current-affairs/ariana-grande-eternal-sunshine-tour-peacock-films-release-dates",
    "h": "Ariana Grande's two Peacock films: which one is the Eternal Sunshine concert?"
   }
  ]
 }
};
(function(){
  var D = window.TT_DAILY; if (!D || window.__ttDaily) return; window.__ttDaily = 1;
  var B = document.body; if (!B) return;
  var MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  function ukParts(){
    try {
      var p = {}; new Intl.DateTimeFormat('en-GB', {timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'})
        .formatToParts(new Date()).forEach(function(x){ p[x.type] = x.value; });
      return p;
    } catch (e) { return null; }
  }
  var P = ukParts(); if (!P) return;
  var TODAY = P.year + '-' + P.month + '-' + P.day, NOW = TODAY + 'T' + P.hour + ':' + P.minute;
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function longDate(iso){ var a = iso.split('-'); return (+a[2]) + ' ' + MONTHS[+a[1] - 1]; }
  function el(tag, cls, html){ var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var isHome = /(^|\s)tt-home(\s|$)/.test(B.className) || location.pathname === '/';
  var isArticle = /\bview-item\b/.test(B.className) && /collection-type-blog/.test(B.className);

  /* ---------- On this day ---------- */
  function otd(){
    if (document.querySelector('.tt-otd')) return;
    var e = D.otd && D.otd[TODAY]; if (!e || !e.f) return;      /* no verified fact for today: show nothing */
    var host, before;
    /* Homepage: above the dateline, inner aligned with the homepage's own .tt-wrap grid. Articles: top of the first section. */
    if (isHome) { before = document.querySelector('.tt-home-top'); host = before && before.parentNode; }
    else if (isArticle) { var s = document.querySelector('#sections > section, #sections .page-section'); host = s && s.querySelector('.content-wrapper > .content'); before = host && host.firstChild; }
    if (!host) return;
    var inner = '<p class="tt-otd__label"><span class="tt-otd__k">On this day</span><span class="tt-otd__sep" aria-hidden="true"> · </span><time datetime="' + TODAY + '">' + longDate(TODAY) + '</time></p>' +
      '<p class="tt-otd__fact">' + esc(e.f) + '</p>';
    /* Linked entry: label, date, fact and CTA form ONE real link (whole band clickable/tappable). No link: plain band. */
    var box = e.u ? el('aside', 'tt-otd tt-otd--linked', '<a class="tt-otd__in" href="' + esc(e.u) + '" data-tt-m="otd">' + inner +
      '<span class="tt-otd__link">Read the full story<span aria-hidden="true"> →</span></span></a>')
      : el('aside', 'tt-otd', '<div class="tt-otd__in">' + inner + '</div>');
    box.setAttribute('aria-label', 'On this day, ' + longDate(TODAY));
    host.insertBefore(box, before || null);
    /* Sit flush under the masthead: close any gap left by the section's own top spacing. */
    try { var hd = document.querySelector('#header'), gap = box.getBoundingClientRect().top - (hd ? hd.getBoundingClientRect().bottom : 0);
      if (gap > 0 && gap < 48) box.style.marginTop = (-gap) + 'px'; } catch (x) {}
    if (isHome && before) {
      /* Align the band's contents with the homepage column (the dateline and lead story). */
      var align = function(){ var r = before.getBoundingClientRect(), b = box.getBoundingClientRect(), inn = box.firstChild;
        if (!b.width || !r.width || !document.contains(before)) return;
        inn.style.paddingLeft = Math.max(0, Math.round(r.left - b.left)) + 'px'; inn.style.paddingRight = Math.max(0, Math.round(b.right - r.right)) + 'px'; };
      window.__ttOtdAlign = align; align(); var tm; window.addEventListener('resize', function(){ clearTimeout(tm); tm = setTimeout(align, 120); }); document.addEventListener('visibilitychange', function(){ if (!document.hidden) align(); });
    }
  }

  /* ---------- Homepage: In focus + Most read ---------- */
  function focusItems(){
    var items = (D.focus && D.focus.items || []).slice(), pin = D.focus && D.focus.pin;
    if (pin && pin.u && pin.h && (!pin.until || NOW < pin.until)) {
      items = [pin].concat(items.filter(function(x){ return x.u !== pin.u; }));
    }
    var lead = document.querySelector('.tt-h-lead a[href^="/"]'), leadU = lead && lead.getAttribute('href');
    var today = D.otd && D.otd[TODAY], otdU = today && today.u;
    return items.filter(function(x){ return x.u && x.u !== leadU && x.u !== otdU; }).slice(0, 3);
  }
  function mostHead(m){
    if (m.mode === 'picks') return 'Editor’s picks';
    if (m.mode === 'stale' && m.weekEnding) return 'Most read · week ending ' + longDate(m.weekEnding);
    return 'Most read this week';
  }
  function focusHtml(items, n){
    return '<section class="tt-if" aria-labelledby="tt-if-h' + n + '"><h2 class="tt-if__h" id="tt-if-h' + n + '">In focus</h2><ul class="tt-if__list">' +
      items.map(function(x){ return '<li class="tt-if__item"><a class="tt-if__a" href="' + esc(x.u) + '" data-tt-m="infocus">' + (x.k ? '<span class="tt-if__k">' + esc(x.k) + '</span>' : '') + '<span class="tt-if__t">' + esc(x.h) + '</span></a></li>'; }).join('') + '</ul></section>';
  }
  function mostHtml(m, n){
    var items = (m.items || []).slice(0, 3); if (items.length < 3) return '';
    return '<section class="tt-mr" aria-labelledby="tt-mr-h' + n + '"><h2 class="tt-mr__h" id="tt-mr-h' + n + '">' + esc(mostHead(m)) + '</h2><ol class="tt-mr__list">' +
      items.map(function(x, i){ return '<li class="tt-mr__item"><a class="tt-mr__a" href="' + esc(x.u) + '" data-tt-m="mostread"><span class="tt-mr__n" aria-hidden="true">' + (i + 1) + '</span><span class="tt-mr__t">' + esc(x.h) + '</span></a></li>'; }).join('') + '</ol></section>';
  }
  function home(){
    if (!isHome || document.querySelector('.tt-hx')) return;
    var lead = document.querySelector('.tt-h-lead'); if (!lead) return;
    var heads = [].slice.call(document.querySelectorAll('.tt-h-head')).filter(function(h){ return !/tt-h-head--rail/.test(h.className); });
    var next = heads[0]; if (!next) return;
    var items = focusItems(), m = D.most || {};
    if (!items.length && !(m.items && m.items.length)) return;
    /* Wide screens: full-width row after the lead/latest block. Narrow (one column): straight after the lead story. */
    var wide = el('div', 'tt-hx tt-hx--wide', (items.length ? focusHtml(items, 1) : '') + mostHtml(m, 1));
    var narrow = el('div', 'tt-hx tt-hx--narrow', (items.length ? focusHtml(items, 2) : '') + mostHtml(m, 2));
    next.parentNode.insertBefore(wide, next);
    lead.parentNode.insertBefore(narrow, lead.nextSibling);
  }

  /* ---------- Header: Get the Weekly + Listen ---------- */
  function header(){
    var L = D.listen; if (!L) return;
    [].forEach.call(document.querySelectorAll('#header a[href="/newsletter"]'), function(a){
      if (/^\s*Newsletter\s*$/.test(a.textContent)) a.textContent = 'Get the Weekly';
    });
    [].forEach.call(document.querySelectorAll('#header .header-actions--right'), function(box){
      if (box.querySelector('.tt-listen')) return;
      var cta = box.querySelector('.header-actions-action--cta');
      var a = el('a', 'tt-listen', 'Listen'); a.href = L; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('data-tt-m', 'listen');
      box.insertBefore(a, cta || null);
    });
    var menu = document.querySelector('#header .header-menu-nav-list');
    if (menu) {
      /* 2026-12-02 06:2x fix: the Listen row must sit inside the grouped menu, not beside the absolutely positioned folder (it overlapped Books on phones). Re-placed on every run because the grouped nav can build after the first run. */
      var g = menu.querySelector('.tt-listen-m');
      if (!g) {
        g = el('div', 'tt-listen-m', '<a href="' + esc(L) + '" target="_blank" rel="noopener" data-tt-m="listen">Listen<span class="tt-listen-m__s"> · the Taylor Tailored podcast</span></a>');
      }
      var mnav = menu.querySelector('.tt-mnav'); var after = mnav && mnav.querySelector('.tt-mnav__more');
      var host = after ? after.parentNode : menu.querySelector('.header-menu-nav-folder-content');
      if (after) { if (g.nextElementSibling !== after || g.parentNode !== after.parentNode) after.parentNode.insertBefore(g, after); }
      else if (host) { if (g.parentNode !== host) host.appendChild(g); }
      else if (!g.parentNode) menu.appendChild(g);
    }
  }

  function run(){ try { otd(); if (window.__ttOtdAlign) window.__ttOtdAlign(); } catch(e){} try { home(); } catch(e){} try { header(); } catch(e){} }
  run();
  /* Midnight changeover (UK): an open page swaps the band's text and link together when the UK date changes. */
  (function(){ function chk(){ try { var q = ukParts(); if (!q) return; var t = q.year + '-' + q.month + '-' + q.day; if (t === TODAY) return;
      TODAY = t; NOW = t + 'T' + q.hour + ':' + q.minute; var o = document.querySelector('.tt-otd'); if (o) o.parentNode.removeChild(o); otd(); if (window.__ttOtdAlign) window.__ttOtdAlign(); } catch(x){} }
    function arm(){ try { var q = ukParts(); var left = ((23 - +q.hour) * 3600 + (59 - +q.minute) * 60 + (60 - new Date().getSeconds())) * 1000 + 1500;
      setTimeout(function(){ chk(); arm(); }, Math.max(left, 20000)); } catch(x){} }
    arm(); document.addEventListener('visibilitychange', function(){ if (!document.hidden) chk(); }); })();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  window.addEventListener('load', run);
  setTimeout(run, 1500);
  setTimeout(run, 1500);
})();

}catch(e){try{console.error("[tt footer] script 11 failed",e)}catch(_){}}
/* ---- TT DAILY QUIZ 2026-12-03 START ---- */
try{

(function(){
if(window.__ttQuiz)return;window.__ttQuiz=1;
var MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
var STOP={};('The A An In On At He She They It His Her Their Its We You I This That These Those There When While After Before During Since Until Although However But And Or So As If For From With By To Of Not No Yes Some Many Most Each Every One Two Three Four Five Six Seven Eight Nine Ten What Why How Who Which Where Then Now Today Yesterday Monday Tuesday Wednesday Thursday Friday Saturday Sunday Mr Mrs Ms Dr Sir Lady Lord Read Next Sources Also Both Either Neither Still Yet Even Just Only Later Earlier Meanwhile Instead Perhaps Indeed Another Other Such Our Your My Whether Because Though Once Within Without Across Between Among Under Over Into Upon Despite Following According All Any Few Several Another Both Little Much More Less').split(' ').concat(MONTHS).forEach(function(w){STOP[w]=1;});
var ABBR=/\b(Mr|Mrs|Ms|Dr|St|Mt|Jr|Sr|No|vs|Inc|Ltd|Co|Gen|Col|Lt|Sgt|Capt|Rev|Prof|U\.S|U\.K|Fr|Hon|Rt)\.$/;
var SKIP_SEG={search:1,newsletter:1,about:1,contact:1,support:1,'work-with-us':1,shop:1,cart:1,podcast:1,listen:1,author:1,category:1,tag:1};
function ukDate(){try{return new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}catch(e){return new Date().toISOString().slice(0,10);}}
function longDate(d){try{return new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',day:'numeric',month:'long'}).format(new Date());}catch(e){return d;}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function shuffle(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function norm(t){return t.replace(/[ \s]+/g,' ').trim();}
function count(s,sub){var n=0,i=-1;while((i=s.indexOf(sub,i+1))>-1)n++;return n;}
function store(k,v){try{if(v===undefined){var x=localStorage.getItem(k);return x?JSON.parse(x):null;}localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}}

/* ---------- text extraction ---------- */
function splitSentences(t){
  var out=[],re=/([.!?]["”’)]*)\s+(?=[A-Z“"‘(])/g,last=0,m;
  while((m=re.exec(t))){var end=m.index+m[1].length;var piece=t.slice(last,end);if(ABBR.test(piece))continue;out.push(piece);last=re.lastIndex;}
  out.push(t.slice(last));return out;
}
function extract(nodes,scope){
  var sec='',sents=[],stop=false;
  for(var i=0;i<nodes.length&&!stop;i++){
    var n=nodes[i],tag=n.tagName;
    var tta=n.closest('[class^="tt-"],[class*=" tt-"]');if(n.closest('figure,figcaption,blockquote,nav,form')||(tta&&tta!==document.body&&scope.contains(tta)&&tag!=='H2'&&tag!=='H3'))continue;
    var txt=norm(n.textContent||'');
    if(tag==='H2'||tag==='H3'){
      if(/^(sources?|next reads?|read next|keep reading|further reading|references|related)\b/i.test(txt)){stop=true;break;}
      sec=txt;continue;
    }
    if(txt.length<50)continue;
    if(/^(spoiler|sources?:)/i.test(txt))continue;
    var parts=splitSentences(txt);
    for(var j=0;j<parts.length;j++){
      var s=parts[j].trim();
      if(s.length<50||s.length>260)continue;
      if(!/^[A-Z“"]/.test(s)||!/[.!?]["”’)]*$/.test(s))continue;
      if(count(s,'“')!==count(s,'”'))continue;
      if(/(https?:|www\.|@)/.test(s))continue;
      sents.push({t:s,sec:sec});
    }
  }
  return sents;
}
function namesIn(s){
  var re=/(?:^|[^A-Za-zÀ-ÿ'’-])([A-ZÀ-Ý][A-Za-zÀ-ÿ'’-]*(?:\s+(?:(?:of|de|del|van|von|du|la|le|bin)\s+)?[A-ZÀ-Ý][A-Za-zÀ-ÿ'’-]*){0,3})/g,m,out=[];
  while((m=re.exec(s))){
    var raw=m[1],start=m.index+m[0].length-raw.length;
    var toks=raw.replace(/['’]s\b/g,'').split(/\s+/);
    while(toks.length&&STOP[toks[0]]){start+=toks[0].length+1;toks.shift();}
    while(toks.length&&STOP[toks[toks.length-1]])toks.pop();
    if(!toks.length)continue;
    var name=toks.join(' ');
    var idx=s.indexOf(name,start>0?start-1:0);
    if(idx<3)continue;
    if(toks.length===1&&(name.length<4||STOP[name]))continue;
    if(/\d/.test(name))continue;
    out.push({n:name,i:idx,w:toks.length});
  }
  return out;
}

/* ---------- question building ---------- */
function fmtNum(v,dec,comma){var s=dec?v.toFixed(dec):String(Math.round(v));if(comma){var p=s.split('.');p[0]=p[0].replace(/\B(?=(\d{3})+(?!\d))/g,',');s=p.join('.');}return s;}
function build(sent,pool,r){
  var s=sent.t,qs=[],m;
  var yre=/(^|[^\d,.£$€])(1[0-9]{3}|20[0-3][0-9])(?![\d,]|\w|\.\d)/g,ys=[];
  while((m=yre.exec(s))){ys.push({v:m[2],i:m.index+m[1].length});}
  if(ys.length===1&&ys[0].i>0){
    var y=parseInt(ys[0].v,10),offs=shuffle([1,2,3,4,5,6,8,10,12,15,20,25],r),ds=[];
    for(var a=0;a<offs.length&&ds.length<3;a++){var c=y+(r()<.5?-1:1)*offs[a];if(c>=900&&c<=2030&&String(c)!==ys[0].v&&s.indexOf(String(c))<0&&ds.indexOf(String(c))<0)ds.push(String(c));}
    if(ds.length===3)qs.push({kind:'year',ans:ys[0].v,ds:ds,i:ys[0].i,len:4,lead:'Which year completes the line?'});
  }
  var mres=[];MONTHS.forEach(function(mn){var k=s.indexOf(mn);if(k<1||count(s,mn)!==1)return;if(mn==='May'&&!/\b(in|of|on|since|until|by|early|late|mid-?|from) May\b|\bMay \d|\d May\b/.test(s))return;mres.push({n:mn,i:k});});
  if(mres.length===1&&mres[0].i>0){var ms=shuffle(MONTHS.filter(function(x){return x!==mres[0].n;}),r).slice(0,3);qs.push({kind:'month',ans:mres[0].n,ds:ms,i:mres[0].i,len:mres[0].n.length,lead:'Which month completes the line?'});}
  var nre=/([£$€]?)(\d{1,3}(?:,\d{3})+|\d+(?:\.\d+)?)(%| per cent|\s?(?:million|billion|trillion|thousand)|bn\b|m\b)?(?![\w])/g,ns=[];
  while((m=nre.exec(s))){
    var raw=m[0],val=parseFloat(m[2].replace(/,/g,''));
    var before=s.slice(Math.max(0,m.index-12),m.index),after=s.slice(m.index+raw.length,m.index+raw.length+12);
    if(!m[1]&&!m[3]&&/^(1[0-9]{3}|20[0-3][0-9])$/.test(m[2]))continue;
    if(/\d[,.]$/.test(before)||/^[,.]\d/.test(after))continue;
    if(val<2)continue;
    if(MONTHS.some(function(mn){return after.indexOf(' '+mn)===0||new RegExp(mn+'\\s$').test(before);}))continue;
    ns.push({raw:raw,val:val,i:m.index,num:m[2],pre:m[1],suf:m[3]||''});
  }
  if(ns.length===1&&ns[0].i>0&&count(s,ns[0].raw)===1){
    var n=ns[0],dec=(n.num.split('.')[1]||'').length,comma=n.num.indexOf(',')>-1,cand=[];
    if(n.val<10&&dec===0)cand=[n.val-2,n.val-1,n.val+1,n.val+2,n.val+3];
    else cand=[.5,.6,.75,.8,1.2,1.25,1.5,2,3].map(function(f){var x=n.val*f;if(dec===0){var mag=Math.pow(10,Math.max(0,String(Math.round(x)).length-2));x=Math.round(x/mag)*mag;}return x;});
    var seen={},dd=[];shuffle(cand,r).forEach(function(x){if(x>=1&&x!==n.val){var t=n.pre+fmtNum(x,dec,comma)+n.suf;if(!seen[t]&&t!==n.raw&&s.indexOf(t)<0){seen[t]=1;dd.push(t);}}});
    if(dd.length>=3)qs.push({kind:'num',ans:n.raw,ds:dd.slice(0,3),i:n.i,len:n.raw.length,lead:'Which figure completes the line?'});
  }
  var nm=namesIn(s);
  if(nm.length){
    var pick=shuffle(nm,r)[0];
    if(count(s,pick.n)===1&&!(pick.w===1&&count(s,pick.n.slice(0,5))>1)){
      var low=pick.n.toLowerCase(),cand2=pool.filter(function(p){var pl=p.n.toLowerCase();return pl!==low&&pl.indexOf(low)<0&&low.indexOf(pl)<0&&s.indexOf(p.n)<0&&Math.abs(p.w-pick.w)<=1;});
      cand2=shuffle(cand2,r);var dn=[],sn={};
      cand2.forEach(function(p){if(dn.length<3&&!sn[p.n.toLowerCase()]){sn[p.n.toLowerCase()]=1;dn.push(p.n);}});
      if(dn.length===3)qs.push({kind:'name',ans:pick.n,ds:dn,i:pick.i,len:pick.n.length,lead:'Which name completes the line?'});
    }
  }
  return qs.map(function(q){
    var opts=shuffle([q.ans].concat(q.ds),r);
    return {kind:q.kind,lead:q.lead,sec:sent.sec,before:s.slice(0,q.i),after:s.slice(q.i+q.ans.length),full:s,ans:q.ans,opts:opts,a:opts.indexOf(q.ans)};
  });
}
function pickQuestions(articles,n,perArticleMax,r){
  var cands=[];
  articles.forEach(function(ar,ai){shuffle(ar.sents,r).forEach(function(se){build(se,ar.pool,r).forEach(function(q){q.src=ar.title?{title:ar.title,url:ar.url}:null;q.ai=ai;cands.push(q);});});});
  var chosen=[],secC={},kindC={},artC={},usedFull={};
  while(chosen.length<n&&cands.length){
    var best=-1,bs=1e9;
    for(var i=0;i<cands.length;i++){
      var q=cands[i];if(usedFull[q.full])continue;if(perArticleMax&&(artC[q.ai]||0)>=perArticleMax)continue;
      var sc=(artC[q.ai]||0)*3+(secC[q.ai+'|'+q.sec]||0)*4+(kindC[q.kind]||0)*2+r();
      if(sc<bs){bs=sc;best=i;}
    }
    if(best<0)break;
    var c=cands.splice(best,1)[0];chosen.push(c);usedFull[c.full]=1;
    artC[c.ai]=(artC[c.ai]||0)+1;secC[c.ai+'|'+c.sec]=(secC[c.ai+'|'+c.sec]||0)+1;kindC[c.kind]=(kindC[c.kind]||0)+1;
  }
  return chosen;
}
function poolFrom(sents){
  var map={};sents.forEach(function(se){namesIn(se.t).forEach(function(x){var k=x.n;if(!map[k])map[k]={n:k,w:x.w,c:0};map[k].c++;});});
  return Object.keys(map).map(function(k){return map[k];});
}

/* ---------- UI ---------- */
function render(host,cfg,questions,day){
  host.textContent='';
  var key='ttq:'+day+':'+cfg.key,st=store(key)||{i:0,ans:[],done:false};
  if(st.ans.length>questions.length){st={i:0,ans:[],done:false};}
  var card=el('section','ttq');card.setAttribute('aria-labelledby',cfg.id);
  var top=el('div','ttq__top');top.appendChild(el('span','ttq__kick',cfg.kicker));
  var h=el('h2','ttq__title',cfg.title);h.id=cfg.id;top.appendChild(h);
  top.appendChild(el('p','ttq__sub',questions.length+' questions · new every day · '+longDate(day)));
  var body=el('div','ttq__body');card.appendChild(top);card.appendChild(body);host.appendChild(card);
  function save(){store(key,st);}
  function question(){
    body.textContent='';
    var q=questions[st.i],pr=el('div','ttq__prog');
    pr.appendChild(el('span','',('Question '+(st.i+1)+' of '+questions.length)));
    var bar=el('span','ttq__bar'),fill=el('i');fill.style.width=(st.i/questions.length*100)+'%';bar.appendChild(fill);pr.appendChild(bar);body.appendChild(pr);
    body.appendChild(el('p','ttq__lead',q.lead));
    if(q.src)body.appendChild(el('p','ttq__sec','From: '+q.src.title));
    else if(q.sec)body.appendChild(el('p','ttq__sec','From the section: '+q.sec));
    var qt=el('p','ttq__q');qt.appendChild(document.createTextNode(q.before));qt.appendChild(el('span','ttq__gap','_____'));qt.appendChild(document.createTextNode(q.after));body.appendChild(qt);
    var ul=el('ul','ttq__opts'),fb=el('div','ttq__fb');fb.setAttribute('aria-live','polite');
    var btns=[];
    q.opts.forEach(function(o,idx){
      var li=el('li'),b=el('button','ttq__opt',o);b.type='button';btns.push(b);
      b.addEventListener('click',function(){answer(idx);});li.appendChild(b);ul.appendChild(li);
    });
    body.appendChild(ul);body.appendChild(fb);
    function answer(idx){
      if(st.ans.length>st.i)return;
      st.ans[st.i]=idx;save();
      btns.forEach(function(b,k){b.disabled=true;if(k===q.a)b.classList.add('is-right');else if(k===idx)b.classList.add('is-wrong');else b.classList.add('is-dim');});
      var ok=idx===q.a;
      var lab=el('b',ok?'ok':'no',ok?'Correct. ':'Not quite. ');fb.appendChild(lab);
      if(!ok){fb.appendChild(document.createTextNode('The answer is '));fb.appendChild(el('b','',q.ans));fb.appendChild(document.createTextNode('. '));}
      fb.appendChild(document.createTextNode(q.before));fb.appendChild(el('b','',q.ans));fb.appendChild(document.createTextNode(q.after+' '));
      if(q.src&&q.src.url){var a=el('a','','Read the article');a.href=q.src.url;fb.appendChild(a);}
      var row=el('div','ttq__row'),nb=el('button','ttq__btn',st.i+1<questions.length?'Next question':'See my score');nb.type='button';
      nb.addEventListener('click',function(){if(st.i+1<questions.length){st.i++;save();question();focusTop();}else{st.done=true;save();result(true);focusTop();}});
      row.appendChild(nb);body.appendChild(row);nb.focus({preventScroll:true});
    }
    if(st.ans.length>st.i){var pre=st.ans[st.i];st.ans.length=st.i;answer(pre);}
  }
  function focusTop(){try{card.scrollIntoView({block:'nearest',behavior:'smooth'});}catch(e){}}
  function streak(){
    var s=store('ttq:streak')||{last:'',n:0};if(s.last===day)return s.n;
    var y=new Date(day+'T12:00:00Z');y.setUTCDate(y.getUTCDate()-1);var yd=y.toISOString().slice(0,10);
    s={last:day,n:s.last===yd?s.n+1:1};store('ttq:streak',s);return s.n;
  }
  function result(fresh){
    body.textContent='';
    var right=0;questions.forEach(function(q,i){if(st.ans[i]===q.a)right++;});
    var n=questions.length,sc=streak();
    body.appendChild(el('p','ttq__score',right+' / '+n));
    body.appendChild(el('p','ttq__msg',right===n?'Perfect score. Nothing slipped past you.':right>=n*0.7?'Strong reading. You picked up most of it.':right>=n*0.4?'A solid start. The review below shows what to look at again.':'Tough round. The review below has every answer.'));
    if(sc>=2)body.appendChild(el('p','ttq__streak','Quiz streak: '+sc+' days in a row'));
    var yes=[],no=[];questions.forEach(function(q,i){(st.ans[i]===q.a?yes:no).push(i);});
    function item(i,cls,wrong){
      var q=questions[i],li=el('li',cls);
      li.appendChild(document.createTextNode(q.before));li.appendChild(el('b','',q.ans));li.appendChild(document.createTextNode(q.after));
      var sm=el('small');
      if(wrong)sm.appendChild(document.createTextNode('You answered '+q.opts[st.ans[i]]+'. '));
      if(q.src&&q.src.url){var a=el('a','',q.src.title);a.href=q.src.url;sm.appendChild(document.createTextNode('From '));sm.appendChild(a);}
      else if(q.sec)sm.appendChild(document.createTextNode('From the section: '+q.sec));
      if(sm.childNodes.length)li.appendChild(sm);return li;
    }
    if(yes.length){body.appendChild(el('h3','ttq__h3','What you got right ('+yes.length+')'));var u1=el('ul','ttq__list');yes.forEach(function(i){u1.appendChild(item(i,'y',false));});body.appendChild(u1);}
    if(no.length){body.appendChild(el('h3','ttq__h3','Worth another look ('+no.length+')'));var u2=el('ul','ttq__list');no.forEach(function(i){u2.appendChild(item(i,'n',true));});body.appendChild(u2);}
    var row=el('div','ttq__row'),cp=el('button','ttq__btn','Copy my result');cp.type='button';
    cp.addEventListener('click',function(){
      var marks=questions.map(function(q,i){return st.ans[i]===q.a?'✅':'❌';}).join('');
      var txt='Taylor Tailored daily quiz, '+longDate(day)+': '+right+'/'+n+' '+marks+' '+location.origin+location.pathname;
      function done(){cp.textContent='Copied';setTimeout(function(){cp.textContent='Copy my result';},2000);}
      try{navigator.clipboard.writeText(txt).then(done,function(){cp.textContent='Copy not available';});}catch(e){cp.textContent='Copy not available';}
    });
    var rt=el('button','ttq__btn ttq__btn--ghost','Play again');rt.type='button';
    rt.addEventListener('click',function(){st={i:0,ans:[],done:false};save();question();focusTop();});
    row.appendChild(cp);row.appendChild(rt);body.appendChild(row);
    body.appendChild(el('p','ttq__fresh','Fresh questions arrive every day at midnight UK time.'));
  }
  if(st.done)result(false);else question();
}

/* ---------- mounting ---------- */
var day=ukDate();
function mountArticle(){
  var root=document.querySelector('.blog-item-content');if(!root)return false;
  var lay=root.querySelector('.sqs-layout');if(!lay)return false;
  var nodes=[].slice.call(root.querySelectorAll('.sqs-html-content h2,.sqs-html-content h3,.sqs-html-content p,.sqs-html-content li'));
  if(nodes.length<6)return false;
  var sents=extract(nodes,root);if(sents.length<5)return false;
  var host=document.querySelector('.ttq-wrap');
  if(!host){host=el('div','ttq-wrap');lay.parentNode.insertBefore(host,lay.nextSibling);}
  var cfg={key:location.pathname,id:'ttq-h',kicker:'Daily quiz',title:'How well did you read it?'};
  var r=rng(hash(day+'|'+location.pathname)),pool=poolFrom(sents);
  var n=5+hash(day+location.pathname)%6;
  var qs=pickQuestions([{title:'',url:'',sents:sents,pool:pool}],n,0,r);
  if(qs.length<3){host.remove();return false;}
  var order={};sents.forEach(function(se,i){if(order[se.t]==null)order[se.t]=i;});
  qs.sort(function(a,b){return order[a.full]-order[b.full];});
  render(host,cfg,qs,day);return true;
}
function mountTopic(){
  var segs=location.pathname.replace(/\/+$/,'').split('/').filter(Boolean);
  if(!segs.length||SKIP_SEG[segs[0]]||/^item-/.test(document.body.id))return;
  if(/[?&](offset|month|author)=/.test(location.search))return;
  if(segs.length>1&&segs[1]!=='tag'&&segs[1]!=='category')return;
  if(document.querySelector('.ttq-wrap'))return;
  var main=document.querySelector('main#page, main');if(!main)return;
  var host=el('div','ttq-wrap');host.style.display='none';main.appendChild(host);
  var started=false;
  function go(){
    if(started)return;started=true;
    fetch(location.pathname+'?format=json',{credentials:'omit'}).then(function(r){return r.json();}).then(function(j){
      var items=(j.items||[]).filter(function(it){return it.body&&it.body.length>2500&&it.fullUrl;});
      if(items.length<2){host.remove();return;}
      var topic=(j.collection&&j.collection.title)||segs[0];
      var tagName=segs[1]==='tag'&&segs[2]?decodeURIComponent(segs[2].replace(/\+/g,' ')):'';
      var r=rng(hash(day+'|topic|'+location.pathname)),arts=[];
      shuffle(items,r).slice(0,6).forEach(function(it){
        var d=new DOMParser().parseFromString(it.body,'text/html');
        var nodes=[].slice.call(d.querySelectorAll('h2,h3,p,li')),sents=extract(nodes,d.body);
        if(sents.length>=5)arts.push({title:it.title,url:it.fullUrl,sents:sents,pool:poolFrom(sents)});
      });
      if(arts.length<2){host.remove();return;}
      var n=6+hash(day+location.pathname)%5;
      var qs=pickQuestions(arts,n,2,r);
      if(qs.length<5){host.remove();return;}
      qs=shuffle(qs,r);
      host.style.display='';
      render(host,{key:location.pathname,id:'ttq-h',kicker:'Daily quiz',title:tagName?topic+': '+tagName+' quiz':topic+' quiz'},qs,day);
    }).catch(function(){host.remove();});
  }
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){io.disconnect();go();}},{rootMargin:'900px'});var sen=el('div');sen.style.cssText='height:1px';host.parentNode.insertBefore(sen,host);io.observe(sen);}
  else go();
}
function init(){
  day=ukDate();
  if(/^item-/.test(document.body.id)){var tries=0,t=setInterval(function(){tries++;if(mountArticle()||tries>20)clearInterval(t);},400);}
  else mountTopic();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
setInterval(function(){var d=ukDate();if(d!==day&&!document.hidden)location.reload();},60000);
})();

}catch(e){try{console.error("[tt footer] script 12 failed",e)}catch(_){}}
/* ---- Notes: reading habit layer (top bar, Your reading drawer, drop boxes, quick checks, endless feeds). Kill switch: add ?tt ---- */
try{

/* TT ENGAGE 2026-12-03: reading habit layer. Kill switch: ?tte=0 or localStorage tte-off=1. Beta: localStorage tte-beta=1 while LIVE is false. */
(function () {
  'use strict';
  var LIVE = true;
  var W = window, D = document, H = D.documentElement;
  if (W.__tte) return;
  var L = null;
  try { L = W.localStorage; } catch (e) { L = null; }
  function lsg(k) { try { return L ? L.getItem(k) : null; } catch (e) { return null; } }
  if (lsg('tte-off') === '1' || /[?&]tte=0(&|$)/.test(W.location.search)) return;
  if (!LIVE && lsg('tte-beta') !== '1') return;
  var T = W.__tte = { v: '2026-12-03', err: [] };
  H.classList.add('tte-on');
  if (lsg('tte-nog') !== '1') H.classList.add('tte-g');

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function el(t, c, x, a) {
    var n = D.createElement(t);
    if (c) n.className = c;
    if (x != null && x !== '') n.textContent = x;
    if (a) { for (var k in a) { if (Object.prototype.hasOwnProperty.call(a, k)) n.setAttribute(k, a[k]); } }
    return n;
  }
  function log(e, w) { try { T.err.push(w + ': ' + (e && e.message ? e.message : e)); } catch (x) {} }
  /* TT RETENTION V2 2026-12-03: 50% test bucket (a = control, b = new drawer, end card, home strip, dot). Force with ?tteab=a|b */
  var AB = lsg('tte-ab'), abm = /[?&]tteab=([ab])(&|$)/.exec(W.location.search);
  if (abm) AB = abm[1];
  if (AB !== 'a' && AB !== 'b') AB = Math.random() < 0.5 ? 'a' : 'b';
  try { if (L) L.setItem('tte-ab', AB); } catch (e) {}
  var VB = AB === 'b';
  function ev(n, p) { try { if (typeof W.gtag === 'function') { var o = p || {}; o.tte_ab = AB; W.gtag('event', n, o); } } catch (e) {} }
  try { if (typeof W.gtag === 'function') W.gtag('set', 'user_properties', { tte_ab: AB }); } catch (e) {}
  var RM = false;
  try { RM = W.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function sm() { return RM ? 'auto' : 'smooth'; }
  function clean(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var s = seed || 1; return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
  function go(n) {
    try { n.scrollIntoView({ behavior: sm(), block: 'start' }); n.setAttribute('tabindex', '-1'); n.focus({ preventScroll: true }); }
    catch (e) { try { n.scrollIntoView(); } catch (x) {} }
  }
  function docTop(n) { return n.getBoundingClientRect().top + (W.pageYOffset || 0); }

  /* ---------- state ---------- */
  var KEY = 'tte:v1', S = {};
  try { S = JSON.parse(lsg(KEY) || '{}') || {}; } catch (e) { S = {}; }
  S.days = S.days || []; S.xp = S.xp || 0; S.read = S.read || {}; S.saved = S.saved || [];
  S.q = S.q || { a: 0, c: 0 }; S.b = S.b || {}; S.dk = S.dk || {}; S.qd = S.qd || {};
  function save() { try { if (L) L.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  var FMT = null;
  try { FMT = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }); } catch (e) {}
  function today() { try { return FMT.format(new Date()); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function dnum(s) { var p = String(s).split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]) / 864e5; }
  function hasDay(n) { for (var i = 0; i < S.days.length; i++) { if (dnum(S.days[i]) === n) return true; } return false; }
  function streak() {
    if (!S.days.length) return 0;
    var t = dnum(today()), k = hasDay(t) ? t : t - 1, n = 0;
    while (hasDay(k)) { n++; k--; }
    return n;
  }
  var LV = [['Newcomer', 0], ['Reader', 40], ['Regular', 120], ['Insider', 250], ['Analyst', 450], ['Editor', 800]];
  function level() {
    var x = S.xp || 0, i = 0;
    for (var j = 0; j < LV.length; j++) { if (x >= LV[j][1]) i = j; }
    var nx = LV[i + 1];
    return { name: LV[i][0], at: LV[i][1], next: nx ? nx[1] : null, nextName: nx ? nx[0] : null };
  }
  var BADGES = [
    ['first', 'First read', 'Read your first story'],
    ['d3', 'Three-day streak', 'Visit three days in a row'],
    ['d7', 'Seven-day streak', 'Visit seven days in a row'],
    ['r10', 'Ten stories', 'Read ten stories'],
    ['s3', 'Explorer', 'Read from three sections'],
    ['q3', 'Sharp', 'Get three quiz answers right']
  ];
  function nread() { return Object.keys(S.read).length; }
  function badgeCheck() {
    var st = streak(), t = {
      first: nread() >= 1, d3: st >= 3, d7: st >= 7, r10: nread() >= 10,
      s3: Object.keys(S.dk).length >= 3, q3: S.q.c >= 3
    };
    BADGES.forEach(function (b) {
      if (t[b[0]] && !S.b[b[0]]) { S.b[b[0]] = Date.now(); toast('Badge earned: ' + b[1]); }
    });
  }
  function xp(n) { S.xp = (S.xp || 0) + n; }
  function visit() {
    var t = today();
    if (S.days.indexOf(t) < 0) { S.days.push(t); S.days.sort(); if (S.days.length > 90) S.days = S.days.slice(-90); return true; }
    return false;
  }
  function prune() {
    var ks = Object.keys(S.read);
    if (ks.length > 400) { ks.sort(function (a, b) { return S.read[a] - S.read[b]; }).slice(0, ks.length - 400).forEach(function (k) { delete S.read[k]; }); }
    var qk = Object.keys(S.qd);
    if (qk.length > 300) { qk.slice(0, qk.length - 300).forEach(function (k) { delete S.qd[k]; }); }
  }

  /* ---------- page facts ---------- */
  var P = W.location.pathname.replace(/\/+$/, '') || '/';
  var DESKS = [
    ['UK', '/uk-news', 'UK News'], ['World', '/news-current-affairs', 'World News'], ['Geopolitics', '/geopolitics', 'Geopolitics'], ['Business', '/business-money', 'Business & Money'], ['Sport', '/sport', 'Sport'], ['Science', '/science', 'Science'], ['Health', '/health', 'Health'], ['AI & Tech', '/science-technology-1', 'AI & Technology'], ['History', '/history', 'History'], ['True Crime', '/true-crime', 'True Crime'], ['Books', '/book-summary', 'Books'], ['Film & TV', '/film-summaries', 'Film & TV'], ['Celebrity', '/celebrity', 'Celebrity']
  ];
  function deskOf(path) {
    for (var i = 0; i < DESKS.length; i++) { var d = DESKS[i][1]; if (path === d || path.indexOf(d + '/') === 0) return DESKS[i]; }
    return null;
  }
  var CUR = deskOf(P);
  var B = D.body, BC = B.classList;
  var isArt = BC.contains('view-item') && !!$('.blog-item-content');
  var isHome = BC.contains('tt-home') || P === '/';
  var isDesk = BC.contains('tt-desk');
  var is404 = B.id === 'not-found' || BC.contains('not-found-page');
  var NOFEED = /^\/(privacy-policy|cookies-policy|terms-of-use|search|cart|checkout|account|order)(\/|$)/.test(P);
  var isStd = !isArt && !isHome && !isDesk && !is404 && !NOFEED && BC.contains('collection-type-page') && !!$('main#page');
  T.page = { art: isArt, home: isHome, desk: isDesk, std: isStd, nf: is404 };

  function titleText() {
    var h = $('h1'), t = h && h.textContent ? clean(h.textContent) : '';
    if (!t) t = clean((D.title || '').replace(/\s*[\u2014\u2013|\-]\s*Taylor Tailored.*$/i, ''));
    return t.slice(0, 160);
  }
  function canon() { var c = $('link[rel="canonical"]'); return (c && c.href) || (W.location.origin + P); }

  /* ---------- icons ---------- */
  var SVG = {
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.85-4.2 4.1 1 5.8L12 16.9 6.8 19.65l1-5.8-4.2-4.1 5.8-.85z"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.8M7.8 7.8L12 3.6l4.2 4.2M5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12"/></svg>',
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c.6 3.2 4.9 5.2 4.9 10a4.9 4.9 0 0 1-9.8 0c0-1.9.9-3 1.8-3.9.2 1.6 1 2.3 1.8 2.5C10.4 8.4 10.7 5.3 12 3z"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  /* ---------- toast ---------- */
  var toastEl = null, toastT = 0;
  function toast(msg) {
    try {
      if (!toastEl) { toastEl = el('div', 'tte-toast', '', { role: 'status', 'aria-live': 'polite' }); B.appendChild(toastEl); }
      toastEl.textContent = msg; toastEl.classList.add('is-on');
      clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 3200);
    } catch (e) {}
  }

  /* ---------- top bar ---------- */
  var bar = null, flame = null, saveBtn = null, barOn = false, drawerOpen = false;
  function ib(cls, svg, label, extra) {
    var b = el('button', 'tte-ib ' + cls, '', { type: 'button', 'aria-label': label });
    b.innerHTML = svg;
    if (extra) { for (var k in extra) { if (Object.prototype.hasOwnProperty.call(extra, k)) b.setAttribute(k, extra[k]); } }
    return b;
  }
  function nativeBurger() {
    var a = $$('.header-burger-btn');
    for (var i = 0; i < a.length; i++) { if (a[i].offsetWidth > 0 && a[i].offsetHeight > 0) return a[i]; }
    return null;
  }
  function buildBar() {
    bar = el('div', 'tte-bar', '', { role: 'navigation', 'aria-label': 'Quick navigation', 'aria-hidden': 'true' });
    var r1 = el('div', 'tte-r1');
    var bm = ib('tte-menu', SVG.menu, 'Open menu', { 'data-tt-m': 'tte-bar', 'data-tt-p': 'menu' });
    bm.addEventListener('click', function () { var nb = nativeBurger(); if (nb) nb.click(); else openDrawer(bm); ev('tte_menu'); });
    var wm = el('a', 'tte-wm', '', { href: '/', 'data-tt-m': 'tte-bar', 'data-tt-p': 'home' });
    wm.appendChild(D.createTextNode('Taylor '));
    wm.appendChild(el('b', '', 'Tailored'));
    var sr = el('a', 'tte-ib tte-search', '', { href: '/search', 'aria-label': 'Search', 'data-tt-m': 'tte-bar', 'data-tt-p': 'search' });
    sr.innerHTML = SVG.search;
    r1.appendChild(bm); r1.appendChild(wm); r1.appendChild(sr);
    if (isArt) {
      saveBtn = ib('tte-save', SVG.star, 'Save this story', { 'aria-pressed': 'false', 'data-tt-m': 'tte-bar', 'data-tt-p': 'save' });
      saveBtn.addEventListener('click', toggleSave);
      var sh = ib('tte-share', SVG.share, 'Share this story', { 'data-tt-m': 'tte-bar', 'data-tt-p': 'share' });
      sh.addEventListener('click', share);
      r1.appendChild(saveBtn); r1.appendChild(sh);
    }
    flame = ib('tte-fl', SVG.flame, 'Your reading', { 'data-tt-m': 'tte-bar', 'data-tt-p': 'drawer' });
    flame.appendChild(el('span', 'tte-n', '0'));
    flame.addEventListener('click', function () { openDrawer(flame); });
    r1.appendChild(flame);
    var r2 = el('div', 'tte-r2');
    var home = el('a', 'tte-chip', 'Home', { href: '/', 'data-tt-m': 'tte-bar', 'data-tt-p': 'chip' });
    if (P === '/') home.setAttribute('aria-current', 'page');
    r2.appendChild(home);
    DESKS.forEach(function (d) {
      var a = el('a', 'tte-chip', d[0], { href: d[1], 'data-tt-m': 'tte-bar', 'data-tt-p': 'chip' });
      if (CUR && CUR[1] === d[1]) a.setAttribute('aria-current', 'page');
      r2.appendChild(a);
    });
    bar.appendChild(r1); bar.appendChild(r2);
    B.appendChild(bar);
    syncSave(); updateFlame();
  }
  function centerChip() {
    try { var r2 = $('.tte-r2', bar), c = $('.tte-chip[aria-current]', r2); if (c && r2.scrollWidth > r2.clientWidth) r2.scrollLeft = Math.max(0, c.offsetLeft - 56); } catch (e) {}
  }
  function setBar(on) {
    on = true; /* TT PINNED BAR 2026-12-03: bar always shown */
    if (!bar || on === barOn) return;
    barOn = on; bar.classList.toggle('is-on', on); bar.setAttribute('aria-hidden', on ? 'false' : 'true');
    if (on) { centerChip(); }
  }
  function updateFlame() {
    if (!flame) return;
    var n = $('.tte-n', flame), st = streak();
    if (n) { n.textContent = String(st); n.style.display = st ? '' : 'none'; }
    flame.classList.toggle('has-resume', !!(S.cont && S.cont.p !== P));
    flame.classList.toggle('has-dot', VB && S.dot !== today() && !quizDone());
  }
  var lastY = W.pageYOffset || 0, upAcc = 0;
  function onScroll() {
    var y = W.pageYOffset || 0, dy = y - lastY; lastY = y;
    if (BC.contains('header--menu-open') || drawerOpen) return;
    if (y < 90) { setBar(false); upAcc = 0; return; }
    if (dy < -1) { upAcc += -dy; if (upAcc > 28) setBar(true); }
    else if (dy > 1) { upAcc = 0; setBar(false); }
  }

  /* ---------- save, share, continue ---------- */
  function isSaved() { for (var i = 0; i < S.saved.length; i++) { if (S.saved[i].p === P) return true; } return false; }
  function syncSave() {
    if (!saveBtn) return;
    var on = isSaved();
    saveBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    saveBtn.setAttribute('aria-label', on ? 'Remove from saved' : 'Save this story');
    saveBtn.classList.toggle('is-on', on);
  }
  function toggleSave() {
    var at = -1;
    for (var i = 0; i < S.saved.length; i++) { if (S.saved[i].p === P) at = i; }
    if (at >= 0) { S.saved.splice(at, 1); toast('Removed from saved'); }
    else { S.saved.unshift({ p: P, t: titleText(), ts: Date.now() }); if (S.saved.length > 60) S.saved.length = 60; toast('Saved to Your reading'); }
    save(); syncSave(); ev('tte_save', { on: at < 0 });
  }
  function share() {
    var url = canon(), t = titleText();
    if (navigator.share) { navigator.share({ title: t, url: url }).catch(function () {}); }
    else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast('Link copied'); }, function () { toast('Copy the link from the address bar'); });
    } else { toast('Copy the link from the address bar'); }
    ev('tte_share');
  }
  var artEl = null, cT = 0;
  function trackCont() {
    if (!isArt) return;
    artEl = artEl || $('.blog-item-content'); if (!artEl) return;
    var r = artEl.getBoundingClientRect(), top = r.top + (W.pageYOffset || 0), h = r.height;
    if (h < 900) return;
    var ratio = ((W.pageYOffset || 0) + W.innerHeight * 0.3 - top) / h;
    if (ratio > 0.06 && ratio < 0.93) { S.cont = { p: P, t: titleText(), r: Math.round(ratio * 1000) / 1000, ts: Date.now() }; save(); }
    else if (ratio >= 0.93 && S.cont && S.cont.p === P) { S.cont = null; save(); updateFlame(); }
  }
  function onScrollSlow() { if (cT) return; cT = setTimeout(function () { cT = 0; try { trackCont(); } catch (e) {} }, 700); }
  var touched = false;
  function resumeApply() {
    if (!isArt) return;
    var raw = null;
    try { raw = W.sessionStorage.getItem('tte:resume'); } catch (e) {}
    if (!raw) return;
    try { W.sessionStorage.removeItem('tte:resume'); } catch (e) {}
    var o = null;
    try { o = JSON.parse(raw); } catch (e) { return; }
    if (!o || o.p !== P || !(o.r > 0)) return;
    ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach(function (n) { W.addEventListener(n, function () { touched = true; }, { passive: true, once: true }); });
    [500, 1700].forEach(function (ms) {
      setTimeout(function () {
        if (touched) return;
        var a = $('.blog-item-content'); if (!a) return;
        var r = a.getBoundingClientRect();
        W.scrollTo(0, Math.max(0, r.top + (W.pageYOffset || 0) + o.r * r.height - W.innerHeight * 0.3));
      }, ms);
    });
  }
  function markRead() {
    if (S.read[P]) return;
    S.read[P] = Date.now(); xp(10);
    var d = CUR ? CUR[1] : 'x'; S.dk[d] = (S.dk[d] || 0) + 1;
    prune(); badgeCheck(); save(); updateFlame(); ev('tte_read');
  }


  /* ---------- discover something new ---------- */
  var DISC = [['/history', 'History'], ['/science', 'Science'], ['/book-summary', 'Books'], ['/film-summaries', 'Film & TV'], ['/science-technology-1', 'AI & Tech'], ['/geopolitics', 'Geopolitics'], ['/true-crime', 'True Crime']];
  function surprise(btn, desk) {
    if (btn && btn.getAttribute('aria-busy') === 'true') return;
    var d = desk || DISC[Math.floor(Math.random() * DISC.length)][0], lab = btn ? btn.textContent : '';
    if (btn) { btn.setAttribute('aria-busy', 'true'); btn.textContent = 'Finding a story\u2026'; }
    var from = Date.UTC(2025, 10, 20), ts = Math.round(from + Math.random() * (Date.now() - from));
    ev('tte_surprise', { desk: d });
    fetch(d + '?offset=' + ts + '&format=json', { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (j) {
      var it = (j.items || []).filter(function (x) { return x.fullUrl && x.fullUrl !== P && !S.read[x.fullUrl.replace(/\/+$/, '')]; });
      if (!it.length) it = j.items || [];
      if (!it.length) throw new Error('empty');
      W.location.href = it[Math.floor(Math.random() * it.length)].fullUrl;
    }).catch(function () { W.location.href = d; }).then(function () { if (btn) { btn.removeAttribute('aria-busy'); btn.textContent = lab; } });
  }
  function discoverRow(where) {
    var w = el('div', 'tte-disc');
    var main = el('button', 'tte-more tte-disc__go', 'Surprise me', { type: 'button', 'data-tt-m': 'tte-discover', 'data-tt-p': where });
    main.addEventListener('click', function () { surprise(main); });
    w.appendChild(main);
    var c = el('div', 'tte-dchips');
    DISC.slice(0, 5).forEach(function (d) {
      var b = el('button', 'tte-dchip', d[1], { type: 'button', 'data-tt-m': 'tte-discover', 'data-tt-p': where });
      b.addEventListener('click', function () { surprise(b, d[0]); });
      c.appendChild(b);
    });
    w.appendChild(c);
    return w;
  }

  /* ---------- TT RETENTION V2 2026-12-03 ---------- */
  function dq() { var o = null; try { o = JSON.parse(lsg('ttdq:v2') || 'null'); } catch (e) {} return o && o.d === today() ? o : null; }
  function quizDone() { var o = dq(); return !!(o && o.done); }
  function quizCard(where) {
    var o = dq(), s = sec('Today’s quiz');
    var a = el('a', 'tte-resume tte-qz', '', { href: '/#tt-q', 'data-tt-m': 'tte-quizcard', 'data-tt-p': where });
    if (o && o.done) { a.appendChild(el('strong', '', 'You scored ' + o.score + ' out of ' + o.n)); a.appendChild(el('span', '', 'New questions at midnight. See the stories behind today’s answers.')); }
    else if (o && o.ans && o.ans.length) { a.appendChild(el('strong', '', 'Finish today’s quiz')); a.appendChild(el('span', '', o.ans.length + ' of ' + o.n + ' answered. Pick up where you stopped.')); }
    else { a.appendChild(el('strong', '', 'Five questions on this week’s stories')); a.appendChild(el('span', '', 'Takes about a minute. A new quiz every day at midnight.')); }
    a.addEventListener('click', function (e) {
      ev('tte_quizcard_click', { where: where });
      var t = isHome ? D.getElementById('tt-q') : null;
      if (t) { e.preventDefault(); if (drawerOpen) closeDrawer(); setTimeout(function () { go(t); }, 140); }
    });
    s.appendChild(a); return s;
  }
  function nlNudge(st) {
    if (st < 2 || lsg('tte-nl') === '1') return null;
    var w = el('p', 'tte-nl');
    w.appendChild(D.createTextNode('Keep the habit going: '));
    var a = el('a', '', 'get Taylor Tailored Weekly by email', { href: '/newsletter', 'data-tt-m': 'tte-nl', 'data-tt-p': 'drawer' });
    a.addEventListener('click', function () { try { if (L) L.setItem('tte-nl', '1'); } catch (e) {} ev('tte_nl_click', { where: 'drawer', streak: st }); });
    w.appendChild(a); w.appendChild(D.createTextNode('.'));
    return w;
  }
  function endCard() {
    if (!VB || !isArt) return;
    var tries = 0, fresh = !S.read[P];
    (function place() {
      var c = $('.blog-item-content'); if (!c || $('.tte-end', c)) return;
      var anc = $('.tt-rn', c) || $('details.tt-sources', c);
      if (!anc && tries++ < 12) { setTimeout(place, 500); return; }
      var body = bodyEl(); if (!anc && !body) return;
      var box = el('aside', 'tte-end', '', { 'aria-label': 'Story finished', 'data-tt-m': 'tte-endcard', 'data-tt-p': 'article' });
      var top = el('p', 'tte-end__t'); box.appendChild(top);
      var row = el('div', 'tte-end__r');
      if (!quizDone()) {
        var qa = el('a', 'tte-more tte-end__q', 'Play today’s quiz', { href: '/#tt-q', 'data-tt-m': 'tte-endcard', 'data-tt-p': 'quiz' });
        qa.addEventListener('click', function () { ev('tte_endcard_click', { to: 'quiz' }); });
        row.appendChild(qa);
      }
      var sp = el('button', 'tte-dchip', CUR ? 'Another ' + CUR[0] + ' story' : 'Surprise me', { type: 'button', 'data-tt-m': 'tte-endcard', 'data-tt-p': 'surprise' });
      sp.addEventListener('click', function () { ev('tte_endcard_click', { to: 'surprise' }); surprise(sp, CUR ? CUR[1] : null); });
      row.appendChild(sp); box.appendChild(row);
      function fill() {
        var st = streak(); top.textContent = '';
        top.appendChild(el('strong', '', 'Story finished'));
        top.appendChild(D.createTextNode((fresh ? ' · +10 XP' : '') + (st ? ' · ' + st + '-day streak' : '')));
      }
      fill();
      /* TT CLS FIX 2026-12-05: skip if the reader is already past the insertion point */
      if ((anc ? docTop(anc) : docTop(body) + body.offsetHeight) < ((W.pageYOffset || 0) + (W.innerHeight || 800) + 120)) return;
      if (anc) anc.parentNode.insertBefore(box, anc); else body.appendChild(box);
      if ('IntersectionObserver' in W) {
        var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); try { markRead(); } catch (e) {} fill(); ev('tte_endcard_view'); } }, { threshold: 0.5 });
        io.observe(box);
      }
    })();
  }
  function homeStrip() {
    if (!VB || !isHome) return;
    var t0 = today(), prev = S.days.filter(function (d) { return d !== t0; }).length;
    if (prev < 1) return;
    function place() {
      var h = D.getElementById('tt-home'); if (!h) return false;
      if ($('.tte-hs', h)) return true;
      var st = streak(), w = el('div', 'tte-hs', '', { role: 'region', 'aria-label': 'Welcome back' });
      var t = el('p', 'tte-hs__t'); t.appendChild(el('strong', '', 'Welcome back')); if (st) t.appendChild(D.createTextNode(' · ' + st + '-day streak'));
      w.appendChild(t);
      var r = el('div', 'tte-hs__r');
      if (S.cont && S.cont.p !== P && Date.now() - S.cont.ts < 12096e5) {
        var a = el('a', 'tte-hs__a', 'Continue: ' + (S.cont.t || 'your last story'), { href: S.cont.p, 'data-tt-m': 'tte-home', 'data-tt-p': 'resume' });
        a.addEventListener('click', function () { try { W.sessionStorage.setItem('tte:resume', JSON.stringify({ p: S.cont.p, r: S.cont.r })); } catch (e) {} ev('tte_home_strip_click', { to: 'resume' }); });
        r.appendChild(a);
      }
      if (!quizDone()) {
        var q = el('a', 'tte-hs__a', 'Today’s quiz →', { href: '#tt-q', 'data-tt-m': 'tte-home', 'data-tt-p': 'quiz' });
        q.addEventListener('click', function (e) { var tg = D.getElementById('tt-q'); ev('tte_home_strip_click', { to: 'quiz' }); if (tg) { e.preventDefault(); go(tg); } });
        r.appendChild(q);
      }
      if (r.children.length) w.appendChild(r);
      var first = $('section', h); h.insertBefore(w, first || h.firstChild);
      return true;
    }
    if (place()) return;
    var mo = new MutationObserver(function () { if (place()) mo.disconnect(); });
    mo.observe(B, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 15000);
  }

  /* ---------- drawer ---------- */
  var dr = null, ov = null, opener = null, resetArmed = 0, TOC_ITEMS = [];
  function focusables() { return $$('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])', dr).filter(function (n) { return n.offsetWidth > 0 || n.offsetHeight > 0; }); }
  function trapKey(e) {
    if (e.key !== 'Tab') return;
    var f = focusables(); if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && D.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && D.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function lock(on) {
    if (on) { var sw = W.innerWidth - H.clientWidth; H.classList.add('tte-lock'); if (sw > 0) H.style.paddingRight = sw + 'px'; }
    else { H.classList.remove('tte-lock'); H.style.paddingRight = ''; }
  }
  function buildDrawer() {
    ov = el('div', 'tte-ov'); ov.addEventListener('click', closeDrawer);
    dr = el('div', 'tte-dr', '', { role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Your reading', 'aria-hidden': 'true' });
    var h = el('div', 'tte-dr__h');
    h.appendChild(el('h2', 'tte-dr__t', 'Your reading'));
    var x = ib('tte-dr__x', SVG.close, 'Close');
    x.addEventListener('click', closeDrawer); h.appendChild(x);
    dr.appendChild(h); dr.appendChild(el('div', 'tte-dr__b'));
    dr.addEventListener('keydown', trapKey);
    B.appendChild(ov); B.appendChild(dr);
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawerOpen) closeDrawer(); });
  }
  function sec(title) { var s = el('section', 'tte-c'); if (title) s.appendChild(el('h3', 'tte-c__h', title)); return s; }
  function chipLink(href, label, cur) { var a = el('a', 'tte-dchip', label, { href: href, 'data-tt-m': 'tte-drawer', 'data-tt-p': 'section' }); if (cur) a.setAttribute('aria-current', 'page'); return a; }
  function renderDrawer() {
    var b = $('.tte-dr__b', dr); b.textContent = '';
    var st = streak(), lv = level();
    var c1 = sec('');
    var top = el('div', 'tte-sk');
    var fl = el('span', 'tte-sk__i'); fl.innerHTML = SVG.flame; top.appendChild(fl);
    var tx = el('div', 'tte-sk__t');
    tx.appendChild(el('strong', '', st + '-day streak'));
    tx.appendChild(el('span', '', st ? 'Visit tomorrow to keep it going' : 'Read something today to start one'));
    top.appendChild(tx); c1.appendChild(top);
    var t0 = dnum(today()), mon = t0 - ((new Date(t0 * 864e5).getUTCDay() + 6) % 7), seen = 0, i;
    for (i = 0; i < 7; i++) { if (hasDay(mon + i)) seen++; }
    var dots = el('div', 'tte-dots', '', { role: 'img', 'aria-label': 'This week, Monday to Sunday: visited on ' + seen + (seen === 1 ? ' day' : ' days') });
    for (i = 0; i < 7; i++) {
      var dn = mon + i;
      dots.appendChild(el('span', 'tte-dot' + (hasDay(dn) ? ' is-on' : '') + (dn === t0 ? ' is-today' : '') + (dn > t0 ? ' is-later' : ''), 'MTWTFSS'.charAt(i)));
    }
    c1.appendChild(dots);
    var lvl = el('div', 'tte-lv');
    lvl.appendChild(el('strong', '', lv.name));
    lvl.appendChild(el('span', '', S.xp + ' XP' + (lv.next ? ' \u00b7 ' + (lv.next - S.xp) + ' to ' + lv.nextName : '')));
    c1.appendChild(lvl);
    var xb = el('div', 'tte-xp', '', { role: 'presentation' }), xi = el('span');
    xi.style.width = (lv.next ? Math.max(4, Math.min(100, Math.round(((S.xp - lv.at) / (lv.next - lv.at)) * 100))) : 100) + '%';
    xb.appendChild(xi); c1.appendChild(xb);
    if (VB && S.days.length < 3) { lvl.style.display = 'none'; xb.style.display = 'none'; }
    if (VB) { var nl = nlNudge(st); if (nl) c1.appendChild(nl); }
    b.appendChild(c1);

    if (S.cont && S.cont.p !== P && Date.now() - S.cont.ts < 12096e5) {
      var c2 = sec('Continue reading');
      var a = el('a', 'tte-resume', '', { href: S.cont.p, 'data-tt-m': 'tte-drawer', 'data-tt-p': 'resume' });
      a.appendChild(el('strong', '', S.cont.t || 'Your last story'));
      a.appendChild(el('span', '', Math.round((S.cont.r || 0) * 100) + '% read. Pick up where you stopped.'));
      a.addEventListener('click', function () { try { W.sessionStorage.setItem('tte:resume', JSON.stringify({ p: S.cont.p, r: S.cont.r })); } catch (e) {} ev('tte_resume'); });
      c2.appendChild(a); b.appendChild(c2);
    }
    if (VB) {
      if (c2 && c2.parentNode === b) b.insertBefore(c2, c1);
      b.insertBefore(quizCard('drawer'), c1);
    }
    if (isArt && TOC_ITEMS.length) {
      var c3 = sec('In this article'), ol = el('ol', 'tte-dl');
      TOC_ITEMS.forEach(function (h) {
        var li = el('li'), a2 = el('a', '', clean(h.textContent), { href: '#' + h.id });
        a2.addEventListener('click', function (e) { e.preventDefault(); closeDrawer(); setTimeout(function () { go(h); }, 120); });
        li.appendChild(a2); ol.appendChild(li);
      });
      c3.appendChild(ol); b.appendChild(c3);
    }
    var c4 = sec('Saved stories');
    if (!S.saved.length) c4.appendChild(el('p', 'tte-empty', 'Tap the star on any story to keep it here.'));
    else {
      var ul = el('ul', 'tte-sv');
      S.saved.slice(0, 12).forEach(function (s) {
        var li = el('li'), a3 = el('a', '', s.t || s.p, { href: s.p, 'data-tt-m': 'tte-drawer', 'data-tt-p': 'saved' });
        var rm = ib('tte-sv__x', SVG.close, 'Remove ' + (s.t || 'story') + ' from saved');
        rm.addEventListener('click', function () {
          S.saved = S.saved.filter(function (z) { return z.p !== s.p; }); save(); syncSave(); renderDrawer();
          var nf = $('.tte-sv a', dr) || $('.tte-dr__x', dr); if (nf) nf.focus();
        });
        li.appendChild(a3); li.appendChild(rm); ul.appendChild(li);
      });
      c4.appendChild(ul);
    }
    b.appendChild(c4);
    var cd = sec('Discover something new'); cd.appendChild(el('p', 'tte-empty', 'A random story from the archive, or pick a subject.')); cd.appendChild(discoverRow('drawer')); b.appendChild(cd);
    var c5 = sec('Badges'), bl = el('ul', 'tte-bd');
    BADGES.forEach(function (g) {
      var on = !!S.b[g[0]], li = el('li', on ? 'is-on' : '');
      li.appendChild(el('strong', '', g[1])); li.appendChild(el('span', '', on ? 'Earned' : g[2]));
      bl.appendChild(li);
    });
    c5.appendChild(bl); b.appendChild(c5);
    var c6 = sec('Sections'), ch = el('div', 'tte-dchips');
    ch.appendChild(chipLink('/', 'Home', P === '/'));
    DESKS.forEach(function (dk) { ch.appendChild(chipLink(dk[1], dk[2], CUR && CUR[1] === dk[1])); });
    c6.appendChild(ch); if (!VB) b.appendChild(c6);
    var c7 = sec('More'), ml = el('ul', 'tte-ml');
    [['/about-1', 'About'], ['/newsletter', 'Weekly newsletter'], ['/support', 'Support Taylor Tailored'], ['/contact', 'Contact'],
     ['/privacy-policy', 'Privacy policy'], ['/cookies-policy', 'Cookies policy'], ['/terms-of-use', 'Terms of use']].forEach(function (l) {
      var li = el('li'); li.appendChild(el('a', '', l[1], { href: l[0], 'data-tt-m': 'tte-drawer', 'data-tt-p': 'link' })); ml.appendChild(li);
    });
    c7.appendChild(ml);
    var row = el('div', 'tte-acts');
    var ck = el('button', 'tte-link', 'Cookie settings', { type: 'button' });
    ck.addEventListener('click', cookieSettings);
    var sk = el('button', 'tte-link', 'Skip to footer', { type: 'button' });
    sk.addEventListener('click', function () { var f = $('footer#footer-sections') || $('footer'); closeDrawer(); if (f) setTimeout(function () { f.scrollIntoView({ behavior: sm(), block: 'start' }); }, 140); });
    var rs = el('button', 'tte-link', 'Reset my reading data', { type: 'button' });
    rs.addEventListener('click', function () {
      if (!resetArmed) { resetArmed = setTimeout(function () { resetArmed = 0; rs.textContent = 'Reset my reading data'; }, 4000); rs.textContent = 'Tap again to confirm'; return; }
      clearTimeout(resetArmed); resetArmed = 0;
      S = { days: [], xp: 0, read: {}, saved: [], q: { a: 0, c: 0 }, b: {}, dk: {}, qd: {} }; save(); syncSave(); updateFlame(); renderDrawer(); toast('Reading data cleared');
    });
    row.appendChild(ck); row.appendChild(sk); row.appendChild(rs); c7.appendChild(row);
    c7.appendChild(el('p', 'tte-note', 'Your streak, saved stories and badges are stored on this device only.'));
    b.appendChild(c7);
  }
  function cookieSettings() {
    var f = $$('a,button').filter(function (n) { return !n.closest('.tte-dr,.tte-bar') && /^(?:cookie|privacy)\s*(?:settings|preferences|choices)$|^manage\s+(?:cookie|consent|privacy)/i.test(clean(n.textContent)); })[0];
    if (f) { closeDrawer(); setTimeout(function () { f.click(); }, 160); } else { W.location.href = '/cookies-policy'; }
  }
  function openDrawer(from) {
    if (!dr || drawerOpen) return;
    try { renderDrawer(); } catch (e) { log(e, 'drawer'); }
    opener = from || null; drawerOpen = true; setBar(false);
    lock(true); ov.classList.add('is-on'); dr.classList.add('is-on'); dr.setAttribute('aria-hidden', 'false');
    $('.tte-dr__b', dr).scrollTop = 0;
    setTimeout(function () { var x = $('.tte-dr__x', dr); if (x) x.focus(); }, 60);
    if (S.dot !== today()) { S.dot = today(); save(); updateFlame(); }
    ev('tte_drawer_open');
  }
  function closeDrawer() {
    if (!dr || !drawerOpen) return;
    drawerOpen = false; ov.classList.remove('is-on'); dr.classList.remove('is-on'); dr.setAttribute('aria-hidden', 'true'); lock(false);
    try { if (opener && opener.focus) opener.focus(); } catch (e) {}
  }

  /* ---------- article features ---------- */
  var BAD = /\b(?:kill\w*|murder\w*|stab\w*|shooting\w*|gunm[ae]n|rape\w*|sexual\w*|abus\w*|assault\w*|suicid\w*|self-harm|massacre\w*|bomb\w*|terror\w*|hostage\w*|victim\w*|injur\w*|wound\w*|casualt\w*|tortur\w*|genocide|execution\w*|kidnap\w*|traffick\w*|paedo\w*|pedo\w*|overdos\w*|cancer\w*|tumou?r\w*|dead|death\w*|died|dies|dying|wars?|warfare|attack\w*|crash\w*|disaster\w*|prison\w*|jail\w*|sentenc\w*|convict\w*|charged|arrest\w*|strike\w*|missile\w*|drone\w*|troops?|soldier\w*)\b/i;
  var OPEN_BAD = /^(?:he|she|they|it|his|her|their|its|this|that|these|those|but|and|so|yet|however|also|then|meanwhile|still|while|although|because|since|for|nor|or|such|both|each|another|one|some|many|most|there|here|which|who|whose|when|where|why|what|how|if|as|in|on|at|by|with|after|before|during|despite|under|over|from|to|of|even|now|instead|indeed|overall|thus|therefore|again|later|earlier|the following)\b/i;
  var ATTR = /\b(?:said|says|say|told|tells|according to|claimed|claims|alleged|allegedly|reportedly|argued|argues|insisted|admitted|denied)\b/i;
  var MON = '(?:January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)';
  var RE_AFTER_MON = new RegExp('^\\s?' + MON + '\\b');
  var RE_BEFORE_MON = new RegExp('\\b' + MON + '\\.?\\s$');
  var RE_LABEL = /(?:Season|Series|Episode|Chapter|Part|Volume|Vol|Book|Phase|Round|Stage|Level|Number|No|Page|Day|Week|Game|Match|Act|Scene|Lot|Room|Flight|Route|Track|Disc|Step|Rule|Section|Article|Class|Grade|Group|Gen|Generation|Model|Mark|Mk|Tier|Zone|Terminal|Platform|Channel|Rank|Pick|Draft|Windows|iPhone|Galaxy|Boeing|Airbus|Apollo|Gemini|Mission)\s#?$/i;
  var TOK = /(?:[\u00a3$\u20ac]\s?)?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?(?:\s?(?:%|per cent|percent|million|billion|trillion|thousand|bn\b|m\b|k\b))?/g;

  function bodyEl() {
    var best = null, bn = 0;
    $$('.blog-item-content .sqs-html-content').forEach(function (x) {
      if (x.closest('.tt-faq,.tt-rn,.tt-sources,.ttq-wrap,.tt-feed,.tte-box,.tte-qc')) return;
      var n = x.querySelectorAll(':scope > p').length;
      if (n > bn) { bn = n; best = x; }
    });
    return best;
  }
  function paras(body) { return $$(':scope > p', body).filter(function (p) { return clean(p.textContent).length > 40; }); }
  function adNear(n, gap) {
    var r = n.getBoundingClientRect(), a = $$('.mv-ad-container,.mv-ad-box,.mv-video-target,[data-mv-ad]');
    for (var i = 0; i < a.length; i++) {
      var q = a[i].getBoundingClientRect();
      if (!q.height) continue;
      if (q.bottom > r.top - gap && q.top < r.bottom + gap) return true;
    }
    return false;
  }
  var placed = [];
  function placeAfter(box, ps, idx, minTop) {
    var i = Math.max(0, Math.min(idx, ps.length - 1)), n = ps.length, k, pick = -1;
    for (k = i; k < n; k++) { if (docTop(ps[k]) >= minTop && !adNear(ps[k], 140)) { pick = k; break; } }
    if (pick < 0) { for (k = i - 1; k >= 0; k--) { if (docTop(ps[k]) >= minTop && !adNear(ps[k], 140)) { pick = k; break; } } }
    /* TT CLS FIX 2026-12-05: only insert below what the reader can see (no layout shift) */
    var vb = ((W.pageYOffset || 0) + (W.innerHeight || 800) + 120);
    if (pick >= 0 && docTop(ps[pick]) < vb) pick = -1;
    if (pick < 0) { for (k = i; k < n; k++) { if (docTop(ps[k]) >= Math.max(minTop, vb) && !adNear(ps[k], 140)) { pick = k; break; } } }
    if (pick < 0) { for (k = 0; k < n; k++) { if (docTop(ps[k]) >= vb) { pick = k; break; } } }
    if (pick < 0) return;
    ps[pick].parentNode.insertBefore(box, ps[pick].nextSibling);
    placed.push({ box: box, ps: ps });
  }
  function settle() {
    [1200, 3000, 6000, 10000, 15000].forEach(function (ms) {
      setTimeout(function () {
        placed.forEach(function (it) {
          try {
            if (!it.box.isConnected || !adNear(it.box, 130)) return;
            var r = it.box.getBoundingClientRect();
            if (r.top < W.innerHeight * 1.3) return;
            var cur = it.box.previousElementSibling, k;
            var start = it.ps.indexOf(cur);
            for (k = (start < 0 ? 0 : start + 1); k < it.ps.length; k++) {
              var cand = it.ps[k];
              if (cand.getBoundingClientRect().top > W.innerHeight * 1.3 && !adNear(cand, 140)) { cand.parentNode.insertBefore(it.box, cand.nextSibling); break; }
            }
          } catch (e) { log(e, 'settle'); }
        });
      }, ms);
    });
  }
  var SKIP_H = /^(?:sources?|next reads?|further reading|related(?: reading)?|faqs?|frequently asked questions|quick answers|in this article|keep reading|comments?|references?)\b/i;
  function collectHeads(body, words) {
    var all = $$('h2,h3', body).filter(function (h) {
      var t = clean(h.textContent);
      return t && !SKIP_H.test(t) && !h.closest('.tt-faq,.tt-rn,.tt-sources,.tt-feed,.ttq-wrap,.tte-box,.tte-qc');
    });
    var fp = $('p', body);
    if (all.length && fp && (all[0].compareDocumentPosition(fp) & 4)) all.shift();
    var h2 = all.filter(function (h) { return h.tagName === 'H2'; });
    if (h2.length >= 4 && words >= 900) return h2;
    if (all.length >= 6 && words >= 1200) return all;
    return null;
  }
  function buildTOC(list, words) {
    var d = el('details', 'tte-box tte-toc', '', { 'data-tt-m': 'tte-toc', 'data-tt-p': 'article' });
    var s = el('summary');
    s.appendChild(el('span', 'tte-box__t', 'In this article'));
    s.appendChild(el('span', 'tte-box__m', list.length + ' sections \u00b7 ' + Math.max(1, Math.round(words / 230)) + ' min read'));
    d.appendChild(s);
    var ol = el('ol', 'tte-toc__l');
    list.forEach(function (h, i) {
      var li = el('li', h.tagName === 'H3' ? 'is-sub' : ''), a = el('a', '', clean(h.textContent), { href: '#' + h.id });
      a.addEventListener('click', function (e) { e.preventDefault(); d.open = false; go(h); ev('tte_toc_go', { i: i }); });
      li.appendChild(a); ol.appendChild(li);
    });
    d.appendChild(ol);
    d.addEventListener('toggle', function () { if (d.open) ev('tte_toc_open'); });
    return d;
  }
  function sentences(t) {
    t = clean(t);
    var parts = [], cur = 0, rx = /([.!?])\s+(?=[A-Z0-9\u00a3$\u20ac"'(])/g, m;
    while ((m = rx.exec(t))) {
      var end = m.index + 1, pre = t.slice(cur, end);
      if (/(?:\b(?:Mr|Mrs|Ms|Dr|St|No|Jr|Sr|Prof|vs|etc|Inc|Ltd|Co|Rev|Hon|Gen|Col|Sgt|Mt|Ft)|\b[A-Z])\.$/.test(pre)) continue;
      parts.push(clean(pre)); cur = rx.lastIndex;
    }
    parts.push(clean(t.slice(cur)));
    return parts.filter(Boolean);
  }
  function firstSentences(t, max) {
    var ss = sentences(t), out = '';
    for (var i = 0; i < ss.length && i < 2; i++) {
      if (out && (out + ' ' + ss[i]).length > max) break;
      out = out ? out + ' ' + ss[i] : ss[i];
    }
    if (out.length > max) out = out.slice(0, max - 1).replace(/\s+\S*$/, '') + '\u2026';
    return out;
  }
  function nextPara(h) {
    var n = h.nextElementSibling, g = 0;
    while (n && g++ < 6) {
      if (/^H[1-6]$/.test(n.tagName)) return null;
      if (n.tagName === 'P' && clean(n.textContent).length > 60) return n;
      n = n.nextElementSibling;
    }
    return null;
  }
  function buildQA(body) {
    if ($('.tt-faq')) return null;
    var qs = $$('h2,h3', body).filter(function (h) {
      var t = clean(h.textContent); return /\?$/.test(t) && t.length > 12 && !h.closest('.tt-rn,.tt-sources,.tte-box');
    }), items = [];
    qs.slice(0, 6).forEach(function (h) {
      var p = nextPara(h); if (!p) return;
      var a = firstSentences(p.textContent, 320); if (a.length < 50) return;
      if (!h.id) h.id = 'tte-q' + items.length;
      items.push({ h: h, q: clean(h.textContent), a: a });
    });
    if (items.length < 2) return null;
    var d = el('details', 'tte-box tte-qa', '', { 'data-tt-m': 'tte-qa', 'data-tt-p': 'article' });
    var s = el('summary');
    s.appendChild(el('span', 'tte-box__t', 'Quick answers'));
    s.appendChild(el('span', 'tte-box__m', items.length + ' questions'));
    d.appendChild(s);
    var wrap = el('div', 'tte-qa__l');
    items.forEach(function (it) {
      var q = el('details', 'tte-q'), qs2 = el('summary', '', it.q), a = el('div', 'tte-q__a');
      a.appendChild(el('p', '', it.a));
      var l = el('a', 'tte-q__go', 'Read the full section', { href: '#' + it.h.id });
      l.addEventListener('click', function (e) { e.preventDefault(); go(it.h); });
      a.appendChild(l); q.appendChild(qs2); q.appendChild(a); wrap.appendChild(q);
    });
    d.appendChild(wrap);
    d.addEventListener('toggle', function () { if (d.open) ev('tte_qa_open'); });
    return d;
  }

  /* quick checks: verbatim sentence from the article, one figure removed */
  function okSentence(s) {
    if (s.length < 60 || s.length > 220) return false;
    if (!/^[A-Z]/.test(s)) return false;
    if (/["\u201c\u201d?()\u2018]|https?:|@/.test(s)) return false;
    if (OPEN_BAD.test(s) || ATTR.test(s) || BAD.test(s)) return false;
    if (/\b(?:[A-Z]\.){2,}|\b(?:Mr|Mrs|Ms|Dr|St|Prof)\./.test(s)) return false;
    return true;
  }
  function numTokens(s) {
    var out = [], m;
    TOK.lastIndex = 0;
    while ((m = TOK.exec(s))) {
      var tok = m[0], i = m.index, end = i + tok.length;
      var before = s.slice(Math.max(0, i - 14), i), after = s.slice(end, end + 14);
      var cur = /^[\u00a3$\u20ac]/.test(tok), pct = /%|per ?cent/.test(tok), big = /million|billion|trillion|thousand|bn$|m$|k$/.test(tok);
      var raw = tok.replace(/^[\u00a3$\u20ac]\s?/, '').replace(/\s?(?:%|per cent|percent|million|billion|trillion|thousand|bn|m|k)$/, '');
      var num = parseFloat(raw.replace(/,/g, ''));
      var year = !cur && !pct && !big && /^\d{4}$/.test(raw) && num >= 1500 && num <= 2100;
      if (/[A-Za-z0-9\-\/.]$/.test(before) && !/\s$/.test(before)) continue;
      if (/^[A-Za-z]/.test(after) || /^-[A-Za-z]/.test(after)) continue;
      if (RE_AFTER_MON.test(after) || RE_BEFORE_MON.test(before) || RE_LABEL.test(before)) continue;
      if (!cur && !pct && !big && !year && num < 10) continue;
      if (/^\s?(?:st|nd|rd|th)\b/.test(after)) continue;
      out.push({ s: tok, i: i, w: cur ? 5 : (pct || big) ? 4 : year ? 3 : 2 });
    }
    return out;
  }
  function fmtNum(v, dec, comma) {
    var s = dec ? v.toFixed(dec) : String(Math.round(v));
    if (comma || v >= 10000) { var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = p.join('.'); }
    return s;
  }
  function perturb(tok) {
    var m = /^([\u00a3$\u20ac]\s?)?((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)(.*)$/.exec(tok);
    if (!m) return [];
    var pre = m[1] || '', raw = m[2], suf = m[3] || '', num = parseFloat(raw.replace(/,/g, ''));
    var dec = (raw.split('.')[1] || '').length, comma = raw.indexOf(',') > -1;
    var year = !pre && !suf && !comma && dec === 0 && raw.length === 4 && num >= 1500 && num <= 2100;
    var isPct = /%|per ?cent/.test(suf), out = [], seen = {}, cands = [];
    var ip = raw.split('.')[0].replace(/,/g, ''), z = 0;
    while (z < ip.length - 1 && ip.charAt(ip.length - 1 - z) === '0') z++;
    var unit = Math.pow(10, z);
    if (year) { [-3, -2, -1, 1, 2, 3].forEach(function (f) { cands.push(num + f); }); }
    else if (isPct && num <= 40) {
      (dec ? [0.5, 1, 1.5, 2, 3] : [1, 2, 3, 5]).forEach(function (f) { cands.push(num + f); cands.push(num - f); });
    } else {
      [0.5, 0.75, 0.8, 1.2, 1.25, 1.5, 2].forEach(function (f) {
        var v = num * f;
        if (dec === 0 && z > 0) v = Math.round(v / unit) * unit; else v = dec ? +v.toFixed(dec) : Math.round(v);
        cands.push(v);
      });
    }
    cands.forEach(function (v) {
      if (dec) v = +v.toFixed(dec);
      if (v <= 0 || v === num || (year && v > 2027) || (isPct && v > 100)) return;
      var str = pre + fmtNum(v, dec, comma) + suf;
      if (str !== tok && !seen[str]) { seen[str] = 1; out.push(str); }
    });
    return out;
  }
  function makeQuiz(p, rnd) {
    var ss = sentences(p.textContent), best = null;
    for (var k = 0; k < ss.length; k++) {
      var s = ss[k];
      if (!okSentence(s)) continue;
      var cs = numTokens(s);
      if (!cs.length) continue;
      cs.sort(function (a, b) { return b.w - a.w; });
      var c = cs[0], opts = perturb(c.s).filter(function (o) { return s.indexOf(o) < 0; });
      if (opts.length < 2) continue;
      var pick = [];
      while (pick.length < 2 && opts.length) { pick.push(opts.splice(Math.floor(rnd() * opts.length), 1)[0]); }
      var all = pick.concat([c.s]);
      for (var a = all.length - 1; a > 0; a--) { var b = Math.floor(rnd() * (a + 1)), t = all[a]; all[a] = all[b]; all[b] = t; }
      var q = { p: p, s: s, pre: s.slice(0, c.i), post: s.slice(c.i + c.s.length), ans: c.s, opts: all, w: c.w };
      if (!best || q.w > best.w) best = q;
    }
    return best;
  }
  function renderQuiz(qz, id) {
    var a = el('aside', 'tte-qc', '', { 'aria-label': 'Quick check', 'data-tt-m': 'tte-quiz', 'data-tt-p': 'article' });
    a.appendChild(el('p', 'tte-qc__l', 'Quick check'));
    a.appendChild(el('p', 'tte-qc__h', 'Which figure completes this line from the story?'));
    var q = el('p', 'tte-qc__q');
    q.appendChild(D.createTextNode(qz.pre));
    q.appendChild(el('span', 'tte-bl', '\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0', { role: 'img', 'aria-label': 'blank' }));
    q.appendChild(D.createTextNode(qz.post));
    a.appendChild(q);
    var box = el('div', 'tte-qc__os', '', { role: 'group', 'aria-label': 'Choices' }), fb = el('div', 'tte-qc__fb', '', { 'aria-live': 'polite' });
    var done = false;
    qz.opts.forEach(function (o) {
      var b = el('button', 'tte-qc__o', o, { type: 'button' });
      b.addEventListener('click', function () {
        if (done) return; done = true;
        var ok = o === qz.ans, key = P + '#' + id;
        $$('.tte-qc__o', box).forEach(function (x) { x.disabled = true; if (x.textContent === qz.ans) x.setAttribute('data-s', 'ok'); else if (x === b) x.setAttribute('data-s', 'no'); });
        fb.textContent = '';
        fb.appendChild(el('strong', '', ok ? 'Correct.' : 'Not quite.'));
        var line = el('span', 'tte-qc__src');
        line.appendChild(D.createTextNode(' The story says: ' + qz.pre));
        line.appendChild(el('b', '', qz.ans)); line.appendChild(D.createTextNode(qz.post));
        fb.appendChild(line);
        var j = el('button', 'tte-qc__go', 'Jump to that line', { type: 'button' });
        j.addEventListener('click', function () { go(qz.p); qz.p.classList.add('tte-flash'); setTimeout(function () { qz.p.classList.remove('tte-flash'); }, 2200); });
        fb.appendChild(j);
        if (!S.qd[key]) { S.qd[key] = 1; S.q.a++; xp(5); if (ok) { S.q.c++; xp(10); } prune(); badgeCheck(); save(); updateFlame(); }
        ev('tte_quiz', { ok: ok });
      });
      box.appendChild(b);
    });
    a.appendChild(box); a.appendChild(fb);
    return a;
  }
  function article() {
    var body = bodyEl(); if (!body) return;
    var words = clean(body.textContent).split(' ').length, ps = paras(body), title = titleText();
    T.art = { words: words, paras: ps.length };
    if (ps.length < 4) return;
    var vh = W.innerHeight || 800, minTop = Math.max(900, vh * 1.05);
    var heads = collectHeads(body, words);
    if (heads) {
      heads.forEach(function (h, i) { if (!h.id) h.id = 'tte-h' + i; });
      TOC_ITEMS = heads;
      placeAfter(buildTOC(heads, words), ps, 2, minTop);
    }
    var skipQuiz = (CUR && CUR[1] === '/true-crime') || BAD.test(title) || words < 700;
    if (!skipQuiz) {
      var rnd = rng(hash(P)), n = ps.length, regions = [[0.2, 0.55, 0.58]];
      if (words >= 1800 && n >= 12) regions.push([0.6, 0.85, 0.88]);
      regions.forEach(function (rg, ri) {
        var lo = Math.floor(n * rg[0]), hi = Math.max(lo + 1, Math.floor(n * rg[1])), best = null, k;
        for (k = lo; k < hi && k < n; k++) { var q = makeQuiz(ps[k], rnd); if (q && (!best || q.w > best.w)) best = q; }
        if (best) placeAfter(renderQuiz(best, 'q' + ri), ps, Math.floor(n * rg[2]), minTop);
      });
    }
    var qa = buildQA(body);
    if (qa) {
      var anchor = $('.blog-item-content .tt-rn') || $('.blog-item-content details.tt-sources');
      var qaRef = anchor && anchor.parentNode ? anchor : null; /* TT CLS FIX 2026-12-05 */
      if ((qaRef ? docTop(qaRef) : docTop(body) + body.offsetHeight) >= ((W.pageYOffset || 0) + (W.innerHeight || 800) + 120)) { if (qaRef) qaRef.parentNode.insertBefore(qa, qaRef); else body.appendChild(qa); }
    }
    settle();
  }

  /* ---------- feeds ---------- */
  function relTime(ms) {
    var d = (Date.now() - ms) / 36e5;
    if (d < 1) return 'Just now';
    if (d < 24) return Math.floor(d) + 'h ago';
    d /= 24;
    if (d < 7) return Math.floor(d) + 'd ago';
    if (d < 60) return Math.floor(d / 7) + 'w ago';
    try { return new Date(ms).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; }
  }
  function pathOf(h) {
    try { var u = new URL(h, W.location.href); return u.origin === W.location.origin ? u.pathname.replace(/\/+$/, '') : ''; } catch (e) { return ''; }
  }
  function linkSet() { var s = {}; $$('a[href]').forEach(function (a) { var p = pathOf(a.getAttribute('href')); if (p) s[p] = 1; }); return s; }
  function card(it) {
    var li = el('li', 'tte-card'), a = el('a', 'tte-card__a', '', { href: it.u, 'data-tt-m': 'tte-feed', 'data-tt-p': 'card' }), b = el('span', 'tte-card__b');
    if (it.k) b.appendChild(el('span', 'tte-card__k', it.k));
    b.appendChild(el('span', 'tte-card__t', it.t));
    if (it.m) b.appendChild(el('span', 'tte-card__m', relTime(it.m)));
    a.appendChild(b);
    if (it.i) a.appendChild(el('img', 'tte-card__i', '', { src: it.i, alt: '', loading: 'lazy', decoding: 'async', width: '300', height: '200' }));
    li.appendChild(a);
    return li;
  }
  function endNav() {
    var n = el('nav', 'tte-endnav', '', { 'aria-label': 'Sections' }), c = el('div', 'tte-dchips');
    DESKS.forEach(function (d) { c.appendChild(chipLink(d[1], d[2], CUR && CUR[1] === d[1])); });
    n.appendChild(el('p', 'tte-endnav__t', 'You have reached the end of this feed. Pick another section:'));
    n.appendChild(c);
    n.appendChild(el('p', 'tte-endnav__t tte-endnav__t2', 'Or discover something new:'));
    n.appendChild(discoverRow('feed-end'));
    return n;
  }
  function Feed(o) {
    var sec2 = el('section', 'tte-feed', '', { 'aria-labelledby': 'tte-fh', 'data-tt-m': 'tte-feed', 'data-tt-p': o.where || 'page' });
    var h = el('h2', 'tte-fh', o.title, { id: 'tte-fh' });
    var ol = el('ol', 'tte-grid'), st = el('p', 'tte-st', '', { role: 'status', 'aria-live': 'polite' });
    var sent = el('div', 'tte-sent', '', { 'aria-hidden': 'true' });
    var btn = el('button', 'tte-more', 'Show more stories', { type: 'button' });
    sec2.appendChild(h); sec2.appendChild(ol); sec2.appendChild(st); sec2.appendChild(sent); sec2.appendChild(btn);
    var busy = false, done = false, n = 0, total = 0, io = null, CAP = 30, held = null;
    // Layout-shift guard (18 Dec 2026): an auto-loaded batch is only appended while the end of the
    // feed is still below the screen. If the reader has already reached it, the batch is held until
    // they tap "Show more stories", so the blocks under the feed never jump while being read.
    function endInView() { try { return sent.getBoundingClientRect().top < (W.innerHeight || 0); } catch (e) { return false; } }
    function finish() {
      done = true; btn.style.display = 'none'; sec2.appendChild(endNav());
      if (io) io.disconnect();
    }
    function more(auto) {
      if (busy || done) return;
      if (auto && endInView()) return;
      busy = true; btn.disabled = true;
      var got = held; held = null;
      if (!(auto && got)) btn.textContent = 'Loading\u2026';
      Promise.resolve(got || o.source.more(12)).then(function (items) {
        if (auto && items.length && endInView()) { held = items; busy = false; btn.disabled = false; btn.textContent = 'Show more stories'; return; }
        var fr = D.createDocumentFragment();
        items.forEach(function (it) { fr.appendChild(card(it)); });
        ol.appendChild(fr); total += items.length; n++;
        st.textContent = total ? 'Showing ' + total + ' stories' : '';
        busy = false;
        if (!items.length || (o.source.done && o.source.done())) { finish(); return; }
        btn.disabled = false; btn.textContent = 'Show more stories';
        ev('tte_feed_more', { n: n, auto: !!auto });
        if (auto && n < CAP) rewatch();
      }, function (e) { log(e, 'feed'); busy = false; btn.disabled = false; btn.textContent = 'Try again'; });
    }
    function rewatch() { if (!io) return; try { io.unobserve(sent); } catch (e) {} setTimeout(function () { if (!done && io) io.observe(sent); }, 160); }
    btn.addEventListener('click', function () { more(false); });
    if ('IntersectionObserver' in W) {
      io = new IntersectionObserver(function (es) {
        for (var i = 0; i < es.length; i++) { if (es[i].isIntersecting && n < CAP) { more(true); break; } }
      }, { rootMargin: '0px 0px 1200px 0px' });
      io.observe(sent);
    }
    o.mount(sec2);
    return { sec: sec2, more: more };
  }
  function localSource(items) {
    var i = 0;
    return { more: function (n) { var o = items.slice(i, i + n); i += o.length; return o; }, done: function () { return i >= items.length; } };
  }
  function deskItemsFromPage() {
    var s = $('#tta-data'); if (!s) return null;
    var j = null;
    try { j = JSON.parse(s.textContent); } catch (e) { return null; }
    if (!j || !j.items || !j.cfg || !j.cfg.base) return null;
    var base = j.cfg.base, img = j.img || '', d = deskOf(base);
    return j.items.map(function (it) {
      return { u: base + '/' + it[0], t: it[1], i: it[2] ? img + it[2] + '?format=300w' : '', m: parseInt(it[3], 36) || 0, k: d ? d[2] : '' };
    });
  }
  function jget(path, kick) {
    var ck = 'tte:j:' + path;
    try {
      var c = W.sessionStorage.getItem(ck);
      if (c) { var o = JSON.parse(c); if (Date.now() - o.t < 18e5) return Promise.resolve(o.d); }
    } catch (e) {}
    return fetch(path + (path.indexOf('?') > -1 ? '&' : '?') + 'format=json', { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status); return r.json();
    }).then(function (j) {
      var d = (j.items || []).filter(function (x) { return x.fullUrl && x.title; }).map(function (x) {
        return { u: x.fullUrl, t: clean(x.title), i: x.assetUrl ? x.assetUrl + '?format=300w' : '', m: x.publishOn || x.addedOn || 0, k: kick || '' };
      });
      var res = { d: d, nx: j.pagination && j.pagination.nextPageUrl ? j.pagination.nextPageUrl : '' };
      try { W.sessionStorage.setItem(ck, JSON.stringify({ t: Date.now(), d: res })); } catch (e) {}
      return res;
    });
  }
  function mixedSource() {
    var order = DESKS.slice(), idx = 0, act = [], seen = linkSet();
    function open() {
      while (act.length < 3 && idx < order.length) { var d = order[idx++]; act.push({ d: d, items: [], next: d[1], done: false }); }
    }
    function fill(s) {
      if (s.done) return Promise.resolve();
      return jget(s.next, s.d[2]).then(function (o) { s.items = s.items.concat(o.d); if (o.nx) s.next = o.nx; else s.done = true; }, function () { s.done = true; });
    }
    function take(n) {
      var out = [], guard = 0;
      while (out.length < n && guard++ < 400) {
        var got = false;
        act.forEach(function (s) {
          if (out.length >= n) return;
          while (s.items.length) { var it = s.items.shift(), p = pathOf(it.u); if (p && !seen[p]) { seen[p] = 1; out.push(it); got = true; break; } }
        });
        if (!got) break;
      }
      return out;
    }
    var self = {
      finished: false,
      more: function (n) {
        open();
        var need = act.filter(function (s) { return !s.done && s.items.length < Math.ceil(n / 2); });
        return Promise.all(need.map(fill)).then(function () {
          var out = take(n);
          act = act.filter(function (s) { return s.items.length || !s.done; });
          if (out.length < n) {
            if (idx < order.length) { open(); return Promise.all(act.filter(function (s) { return !s.done && !s.items.length; }).map(fill)).then(function () { return out.concat(take(n - out.length)); }); }
          }
          if (!out.length && !act.length && idx >= order.length) self.finished = true;
          return out;
        });
      },
      done: function () { return self.finished; }
    };
    return self;
  }
  function deskFeed() {
    var host = $('article#sections') || $('main#page'); if (!host) return;
    var items = deskItemsFromPage(), seen = linkSet();
    var title = 'More from ' + (CUR ? CUR[2] : 'this section');
    if (items) {
      items = items.filter(function (it) { return !seen[pathOf(it.u)]; }).sort(function (a, b) { return b.m - a.m; });
      if (!items.length) return;
      Feed({ title: title, where: 'desk', source: localSource(items), mount: function (s) { host.appendChild(s); host.classList.add('tte-has-feed'); } });
    } else {
      var src = mixedSource();
      Feed({ title: 'Keep reading', where: 'desk', source: src, mount: function (s) { host.appendChild(s); } });
    }
  }
  function stdFeed() {
    var host = $('main#page'); if (!host) return;
    Feed({
      title: 'Keep reading', where: is404 ? '404' : 'page', source: mixedSource(),
      mount: function (s) { var a = $('.ttq-wrap', host); if (a && a.parentNode) a.parentNode.insertBefore(s, a.nextSibling); else host.appendChild(s); }
    });
  }
  function lostBlock() {
    var host = $('main#page'); if (!host) return;
    var s = el('section', 'tte-lost', '', { 'aria-labelledby': 'tte-lh' });
    s.appendChild(el('h2', 'tte-fh', 'While you are here', { id: 'tte-lh' }));
    s.appendChild(el('p', 'tte-lost__p', 'That page has moved or never existed. Start with a section, or search the site.'));
    var c = el('div', 'tte-dchips');
    DESKS.forEach(function (d) { c.appendChild(chipLink(d[1], d[2], false)); });
    s.appendChild(c);
    s.appendChild(el('a', 'tte-btn', 'Search the site', { href: '/search', 'data-tt-m': 'tte-404', 'data-tt-p': 'search' }));
    s.appendChild(el('p', 'tte-lost__p', 'Or let us pick something for you:'));
    s.appendChild(discoverRow('404'));
    var sp = $('.system-page', host);
    if (sp && sp.parentNode) sp.parentNode.insertBefore(s, sp.nextSibling); else host.appendChild(s);
  }
  function autoClick(sel, cap, label) {
    var n = 0, io = null, btn = null, busy = false, tries = 0;
    function find() { return $(sel); }
    function ok(b) { return b && b.offsetParent !== null && !b.disabled && !b.hidden; }
    function fire() {
      var b = find(); if (!ok(b)) return;
      busy = true; n++; ev('tte_autoload', { n: n, where: label });
      try { b.click(); } catch (e) {}
      setTimeout(function () { busy = false; var nb = find(); if (nb && io) { try { io.unobserve(btn); } catch (e) {} btn = nb; io.observe(btn); } }, 1100);
    }
    function arm() {
      btn = find();
      if (!btn) { if (++tries < 30) setTimeout(arm, 700); return; }
      if (!('IntersectionObserver' in W)) return;
      io = new IntersectionObserver(function (es) {
        if (busy || n >= cap) return;
        for (var i = 0; i < es.length; i++) { if (es[i].isIntersecting) { fire(); break; } }
      }, { rootMargin: '0px 0px 900px 0px' });
      io.observe(btn);
    }
    arm();
  }

  /* ---------- init ---------- */
  function init() {
    var steps = [
      ['bar', buildBar], ['drawer', buildDrawer],
      ['article', function () { if (isArt) article(); }],
      ['artfeed', function () { if (isArt) autoClick('.tt-feed__more', 25, 'article'); }],
      ['home', function () { if (isHome) autoClick('#tt-moreb', 25, 'home'); }],
      ['desk', function () { if (isDesk) deskFeed(); }],
      ['std', function () { if (isStd) stdFeed(); }],
      ['404', function () { if (is404) { lostBlock(); stdFeed(); } }],
      ['resume', resumeApply], ['endcard', endCard], ['homestrip', homeStrip]
    ];
    steps.forEach(function (s) { try { s[1](); } catch (e) { log(e, s[0]); } });
    W.addEventListener('scroll', function () { onScroll(); onScrollSlow(); }, { passive: true });
    W.addEventListener('ttdq:update', function () { try { updateFlame(); } catch (e) {} });
    var vis = 0, vt = setInterval(function () {
      if (D.visibilityState === 'hidden') return;
      vis++;
      if (vis === 4) { var nw = visit(); badgeCheck(); save(); updateFlame(); if (nw) { var st = streak(); if (st > 1) toast(st + '-day streak'); } }
      if (vis === 15 && isArt) markRead();
      if (vis > 16) clearInterval(vt);
    }, 1000);
    T.S = S; T.api = { markRead: markRead, openDrawer: openDrawer, closeDrawer: closeDrawer, streak: streak, level: level, setBar: setBar, sentences: sentences, numTokens: numTokens, perturb: perturb, makeQuiz: makeQuiz, bodyEl: bodyEl, paras: paras, collectHeads: collectHeads, adNear: adNear, toast: toast, surprise: surprise, award: function (n, ok) { S.q.a++; if (ok) S.q.c++; xp(n); badgeCheck(); save(); updateFlame(); } };
    T.ab = AB;
    T.ready = true;
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})();


}catch(e){try{console.error("[tt footer] script 13 failed",e)}catch(_){}}
/* ---- Notes: reading habit layer (top bar, Your reading drawer, drop boxes, quick checks, endless feeds). Kill switch: add ?tt ---- */
try{

/* TT PINNED BAR 2026-12-03: pins the top bar and measures it for the header spacer */
(function(){
  var D=document,R=D.documentElement,W=window,n=0,done=false;
  function fit(){
    var b=D.querySelector('.tte-bar');
    if(!b||!R.classList.contains('tte-on')) return false;
    var h=b.offsetHeight; if(h>0) R.style.setProperty('--tte-bh',h+'px');
    R.classList.add('tte-pin'); b.classList.add('is-on'); b.setAttribute('aria-hidden','false');
    return h>0;
  }
  function kick(){ try{ W.dispatchEvent(new Event('resize')); }catch(e){} }
  function go(){
    if(fit()){
      if(!done){ done=true; kick(); setTimeout(kick,600);
        try{ if(W.ResizeObserver){ var last=0; new ResizeObserver(function(){ var b=D.querySelector('.tte-bar'); if(b&&b.offsetHeight!==last){ last=b.offsetHeight; fit(); kick(); } }).observe(D.querySelector('.tte-bar')); } }catch(e){}
      }
    } else if(n++<60) setTimeout(go,250);
  }
  if(D.readyState==='loading') D.addEventListener('DOMContentLoaded',go); else go();
  W.addEventListener('load',function(){ fit(); kick(); });
})();

}catch(e){try{console.error("[tt footer] script 14 failed",e)}catch(_){}}
/* ---- TT DAILY QUIZ V2 2026-12-03 START ---- */
try{

/* TT DAILY QUIZ V2 2026-12-03: homepage daily quiz built from this week's published stories.
   Same questions for everyone each UK day; new quiz at midnight UK; every question links to its story.
   Kill switch: ?ttdq=0 (falls back to the old 46-question bank quiz). Falls back automatically if fewer than 4 questions can be built. */
(function(){
'use strict';
var W=window,D=document;
if(W.__ttdq2)return;W.__ttdq2=1;
if(/[?&]ttdq=0(&|$)/.test(W.location.search))return;
var P=W.location.pathname.replace(/\/+$/,'')||'/';
if(P!=='/')return;
var KEY='ttdq:v2',LEG='tt_quiz',N=5,MINQ=4;
var DESKS=[['/news-current-affairs','World News'],['/uk-news','UK News'],['/geopolitics','Geopolitics'],['/science-technology-1','AI & Tech'],['/science','Science'],['/history','History'],['/film-summaries','Film & TV'],['/book-summary','Books']];
var BAD=/\b(?:kill\w*|murder\w*|stab\w*|shooting\w*|gunm[ae]n|rape\w*|sexual\w*|abus\w*|assault\w*|suicid\w*|self-harm|massacre\w*|bomb\w*|terror\w*|hostage\w*|victim\w*|injur\w*|wound\w*|casualt\w*|tortur\w*|genocide|execution\w*|kidnap\w*|traffick\w*|paedo\w*|pedo\w*|overdos\w*|cancer\w*|tumou?r\w*|dead|death\w*|died|dies|dying|wars?|warfare|attack\w*|crash\w*|disaster\w*|prison\w*|jail\w*|sentenc\w*|convict\w*|charged|arrest\w*|strike\w*|missile\w*|drone\w*|troops?|soldier\w*|abortion\w*|miscarriage\w*)\b/i;
var STOPH=/^(?:sources?|next reads?|further reading|related(?: reading)?|faqs?|frequently asked questions|quick answers|keep reading|references?|read next)\b/i;
var OPEN=/^(?:he|she|they|it|his|her|their|its|this|that|these|those|here|but|and|so|yet|however|also|then|meanwhile|there)\b/i;
function lsg(k){try{return W.localStorage.getItem(k)}catch(e){return null}}
function lss(k,v){try{W.localStorage.setItem(k,v)}catch(e){}}
var FMT=null;try{FMT=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'})}catch(e){}
function fmt(t){try{return FMT.format(new Date(t))}catch(e){return new Date(t).toISOString().slice(0,10)}}
function today(){return fmt(Date.now())}
function addDay(d,n){var p=d.split('-');return new Date(Date.UTC(+p[0],+p[1]-1,+p[2]+n)).toISOString().slice(0,10)}
function ukMidnight(d){var p=d.split('-'),u=Date.UTC(+p[0],+p[1]-1,+p[2]);for(var h=-1;h<=1;h++){var t=u+h*36e5;if(fmt(t)===d&&fmt(t-1)!==d)return t}return u}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){var s=seed||1;return function(){s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
function shuffle(a,R){for(var i=a.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function ev(n,p){try{if(typeof W.gtag==='function'){p=p||{};var ab=lsg('tte-ab');if(ab)p.tte_ab=ab;W.gtag('event',n,p)}}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function clean(t){return String(t||'').replace(/\s+/g,' ').trim()}
var DP=null;try{DP=new DOMParser()}catch(e){}
function parse(html){return DP?DP.parseFromString('<body>'+(html||'')+'</body>','text/html').body:null}
function paras(html){
  var b=parse(html),out=[];if(!b)return out;
  var ns=b.querySelectorAll('h2,h3,h4,p');
  for(var i=0;i<ns.length;i++){
    var n=ns[i],t=clean(n.textContent);
    if(/^H/.test(n.tagName)){if(STOPH.test(t))break;continue}
    if(n.closest('.tt-faq,.tt-rn,.tt-sources,details,aside,blockquote'))continue;
    if(t.length>60)out.push(t);
    if(out.length>=45)break;
  }
  return out;
}
function sents(t){
  var api=W.__tte&&W.__tte.api;
  if(api&&api.sentences)return api.sentences(t);
  return clean(t).replace(/([.!?])\s+(?=[A-Z])/g,'$1\n').split('\n');
}
function digits(s){return String(s).replace(/[^\d.]/g,'').replace(/\.$/,'')}
function inTitle(ans,title){var d=digits(ans);return !!d&&clean(title).replace(/,/g,'').indexOf(d.replace(/,/g,''))>-1}
function fam(x){return /^\/(?:history|film-summaries|book-summary)$/.test(x.d[0])?'c':'n'}
function img(u){return u?u+(u.indexOf('?')>-1?'&':'?')+'format=300w':''}

/* ---------- build today's quiz from the archive ---------- */
function load(){
  return Promise.all(DESKS.map(function(d){
    return fetch(d[0]+'?format=json',{credentials:'same-origin'}).then(function(r){return r.ok?r.json():{items:[]}}).then(function(j){
      return (j.items||[]).map(function(it){return{d:d,it:it}});
    }).catch(function(){return[]});
  })).then(function(a){return [].concat.apply([],a)});
}
function build(all,d){
  var api=W.__tte&&W.__tte.api,end=ukMidnight(d),R=rng(hash('ttdq2:'+d)),seen={},pool=[];
  all.sort(function(a,b){return (b.it.publishOn||0)-(a.it.publishOn||0)});
  [8,21,60].some(function(days){
    pool=[];seen={};
    all.forEach(function(x){
      var it=x.it,t=it.publishOn||0;
      if(!it.fullUrl||seen[it.fullUrl]||t>=end||t<end-days*864e5)return;
      if(BAD.test(it.title||''))return;
      seen[it.fullUrl]=1;pool.push(x);
    });
    return pool.length>=12;
  });
  if(pool.length<6)return null;
  shuffle(pool,R);
  function meta(x){return{u:x.it.fullUrl,ti:clean(x.it.title),k:x.d[1],img:img(x.it.assetUrl)}}
  var qs=[],used={},desk={};
  /* figure questions: a verbatim line from the story with one figure blanked */
  if(api&&api.makeQuiz){
    for(var pass=1;pass<=2&&qs.length<MINQ;pass++){
      for(var i=0;i<pool.length&&qs.length<MINQ;i++){
        var x=pool[i];if(used[x.it.fullUrl]||(desk[x.d[0]]||0)>=pass)continue;
        var ps=paras(x.it.body),best=null;
        for(var k=0;k<ps.length;k++){
          var q=null;try{q=api.makeQuiz({textContent:ps[k]},R)}catch(e){}
          if(q&&!inTitle(q.ans,x.it.title)&&(!best||q.w>best.w))best=q;
        }
        if(!best)continue;
        var m=meta(x);m.t='f';m.pre=best.pre;m.post=best.post;m.ans=best.ans;m.opts=best.opts.slice();
        qs.push(m);used[x.it.fullUrl]=1;desk[x.d[0]]=(desk[x.d[0]]||0)+1;
      }
    }
  }
  /* headline questions: a line from the summary, pick the story it belongs to */
  for(var h=0;h<pool.length&&qs.length<N;h++){
    var y=pool[h];if(used[y.it.fullUrl])continue;
    var line=null,ss=sents(clean(parse(y.it.excerpt||'')?parse(y.it.excerpt).textContent:''));
    for(var s=0;s<ss.length;s++){var c=clean(ss[s]);if(c.length>=60&&c.length<=230&&!OPEN.test(c)&&!BAD.test(c)){line=c;break}}
    if(!line)continue;
    var others=pool.filter(function(z){return z!==y&&z.d[0]!==y.d[0]&&fam(z)===fam(y)&&clean(z.it.title)!==clean(y.it.title)});
    if(others.length<3)others=pool.filter(function(z){return z!==y});
    if(others.length<3)continue;
    others=shuffle(others.slice(),R).slice(0,3).map(function(z){return clean(z.it.title)});
    var n=meta(y);n.t='h';n.s=line;n.ans=n.ti;n.opts=shuffle(others.concat([n.ti]),R);
    qs.push(n);used[y.it.fullUrl]=1;
  }
  if(qs.length<MINQ)return null;
  qs=shuffle(qs.slice(0,N),R);
  return{v:2,d:d,qs:qs,n:qs.length,at:0,ans:[],score:0,done:false};
}
function getQuiz(d){
  var o=null;try{o=JSON.parse(lsg(KEY)||'null')}catch(e){}
  if(o&&o.v===2&&o.d===d&&o.qs&&o.qs.length>=MINQ)return Promise.resolve(o);
  return load().then(function(all){return build(all,d)});
}

/* ---------- render ---------- */
function mount(box,Q){
  function saveQ(){lss(KEY,JSON.stringify(Q));try{W.dispatchEvent(new Event('ttdq:update'))}catch(e){}}
  function card(q,where,note){
    return '<a class="ttdq__card" href="'+esc(q.u)+'" data-tt-m="ttdq" data-tt-p="'+where+'">'+
      (q.img?'<img src="'+esc(q.img)+'" alt="" loading="lazy" width="88" height="66">':'<span class="ph"></span>')+
      '<span><span class="k">'+esc(q.k)+(note?' · '+esc(note):'')+'</span><span class="t">'+esc(q.ti)+'</span></span></a>';
  }
  function head(){
    return '<p class="ttdq__m">Today’s quiz · Question '+(Q.at+1)+' of '+Q.n+'</p><div class="ttdq__p" aria-hidden="true"><span style="width:'+Math.round(Q.at/Q.n*100)+'%"></span></div>';
  }
  function show(){
    var q=Q.qs[Q.at],h=head();
    if(q.t==='f'){
      h+='<h3 id="tq" tabindex="-1">Which figure completes this line from a '+esc(q.k)+' story this week?</h3>'+
        '<p class="ttdq__q">'+esc(q.pre)+'<span class="ttdq__bl" aria-label="blank"> </span>'+esc(q.post)+'</p>';
    }else{
      h+='<h3 id="tq" tabindex="-1">Which of this week’s stories is this line from?</h3><p class="ttdq__q">“'+esc(q.s)+'”</p>';
    }
    h+='<div role="group" aria-labelledby="tq">'+q.opts.map(function(o,k){return'<button type="button" class="ttdq__o" data-k="'+k+'">'+esc(o)+'</button>'}).join('')+'</div><div class="ttdq__fb" role="status" aria-live="polite"></div>';
    box.innerHTML=h;
  }
  function feedback(k){
    var q=Q.qs[Q.at],ok=q.opts[k]===q.ans;
    [].slice.call(box.querySelectorAll('[data-k]')).forEach(function(x){
      x.disabled=true;var o=q.opts[+x.dataset.k];
      if(o===q.ans){x.className='ttdq__o ok';x.textContent=o+' (correct answer)'}
      else if(+x.dataset.k===k){x.className='ttdq__o no';x.textContent=o+' (your answer)'}
    });
    var f=ok?'<strong>Correct.</strong> ':'<strong>Not quite.</strong> ';
    f+=q.t==='f'?'The story says: '+esc(q.pre)+'<b>'+esc(q.ans)+'</b>'+esc(q.post):'It comes from this story:';
    box.querySelector('.ttdq__fb').innerHTML='<p>'+f+'</p>'+card(q,'answer','Read the story')+
      '<button type="button" class="ttdq__act" data-next="1">'+(Q.at<Q.n-1?'Next question':'See my result')+'</button>';
  }
  function legacyStreak(){
    var st={};try{st=JSON.parse(lsg(LEG)||'{}')||{}}catch(e){}
    if(st.last!==Q.d){st.streak=st.last===addDay(Q.d,-1)?(st.streak||0)+1:1;st.last=Q.d}
    st.score=Q.score;st.marks=marks();lss(LEG,JSON.stringify(st));
    return st.streak||1;
  }
  function marks(){return Q.ans.map(function(a){return a.ok?'🟩':'🟥'}).join('')}
  function until(){var ms=ukMidnight(addDay(Q.d,1))-Date.now(),h=Math.floor(ms/36e5),m=Math.max(0,Math.floor(ms%36e5/6e4));return ms>0?(h?h+'h ':'')+m+'m':'a moment'}
  function end(fresh){
    var sk=legacyStreak();
    var h='<p class="ttdq__m">Today’s quiz</p><h3 id="tq" tabindex="-1">You scored '+Q.score+' out of '+Q.n+'</h3>'+
      '<p class="ttdq__marks" aria-label="Your answers: '+Q.score+' right, '+(Q.n-Q.score)+' wrong">'+marks()+'</p>'+
      '<p>Quiz streak: '+sk+(sk===1?' day':' days')+'. Tomorrow’s questions arrive in '+until()+' (midnight UK time).</p>'+
      '<button type="button" class="ttdq__act" data-share="1">Copy my result</button>'+
      (lsg('tte-nl')==='1'?'':'<a class="ttdq__act alt" href="/newsletter" data-tt-m="ttdq" data-tt-p="newsletter">Get the weekly email</a>')+
      '<p class="ttdq__note" role="status" aria-live="polite"></p>'+
      '<h4 class="ttdq__h4">The stories behind today’s questions</h4><ul class="ttdq__list">'+
      Q.qs.map(function(q,i){var a=Q.ans[i];return'<li>'+card(q,'end',a?(a.ok?'You got this right':'Worth a read'):'')+'</li>'}).join('')+'</ul>';
    box.innerHTML=h;
    if(fresh){var t=D.getElementById('tq');if(t)t.focus()}
  }
  box.addEventListener('click',function(e){
    var b=e.target.closest('button,a');if(!b||!box.contains(b))return;
    if(b.tagName==='A'){ev('ttdq_read_click',{where:b.getAttribute('data-tt-p')||'',url:b.getAttribute('href')});return}
    if(b.dataset.share){
      var t='Taylor Tailored daily quiz '+Q.d+': '+Q.score+'/'+Q.n+' '+marks()+' https://www.taylortailored.co.uk/#tt-q',nt=box.querySelector('.ttdq__note');
      try{navigator.clipboard.writeText(t).then(function(){nt.textContent='Result copied.'},function(){nt.textContent=t})}catch(x){nt.textContent=t}
      ev('ttdq_share');return;
    }
    if(b.dataset.next){
      Q.at++;saveQ();
      if(Q.at>=Q.n){Q.done=true;saveQ();ev('ttdq_complete',{score:Q.score,n:Q.n});end(true)}
      else{show();var tq=D.getElementById('tq');if(tq)tq.focus()}
      return;
    }
    if(b.dataset.k===undefined||Q.ans.length>Q.at)return;
    var k=+b.dataset.k,q=Q.qs[Q.at],ok=q.opts[k]===q.ans;
    if(!Q.ans.length)ev('ttdq_start',{n:Q.n});
    Q.ans.push({k:k,ok:ok});if(ok)Q.score++;saveQ();
    try{var api=W.__tte&&W.__tte.api;if(api&&api.award)api.award(ok?15:5,ok)}catch(x){}
    ev('ttdq_answer',{ok:ok,i:Q.at,type:q.t});
    feedback(k);var nb=box.querySelector('[data-next]');if(nb)nb.focus();
  });
  function paint(){
    if(Q.done||Q.at>=Q.n){Q.done=true;end(false)}
    else if(Q.ans.length>Q.at){show();feedback(Q.ans[Q.at].k)}
    else show();
  }
  paint();saveQ();
  return{Q:Q};
}

/* ---------- boot: replace the old bank quiz, refresh at midnight ---------- */
var cur=null,box=null,busy=false;
function start(old){
  if(busy)return;busy=true;
  var d=today();
  getQuiz(d).then(function(Q){
    busy=false;
    if(!Q){ev('ttdq_fallback');return}
    var nb=D.createElement('div');nb.className='ttdq';nb.id='tt-quiz';
    (box||old).replaceWith(nb);box=nb;cur=mount(nb,Q);
    if(W.location.hash==='#tt-q'&&!start.scrolled){start.scrolled=1;var t=D.getElementById('tt-q');if(t)setTimeout(function(){t.scrollIntoView({block:'start'})},150)}
  }).catch(function(){busy=false;ev('ttdq_fallback')});
}
function tick(){
  if(!cur||D.visibilityState==='hidden'||busy)return;
  var Q=cur.Q;
  if(Q.d===today())return;
  if(Q.done||!Q.ans.length)start(box);
}
function find(){
  var old=D.getElementById('tt-quiz');
  if(old&&!old.classList.contains('ttdq')){start(old);return true}
  return false;
}
function boot(){
  if(find())return;
  var mo=new MutationObserver(function(){if(find())mo.disconnect()});
  mo.observe(D.body,{childList:true,subtree:true});
  W.addEventListener('load',function(){if(find())mo.disconnect()});
  setTimeout(function(){mo.disconnect()},120000);
}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',boot);else boot();
setInterval(tick,60000);
D.addEventListener('visibilitychange',tick);
})();

}catch(e){try{console.error("[tt footer] script 15 failed",e)}catch(_){}}
/* ---- TT SEO 2026-12-03 START: complete article/breadcrumb structured data, organisation author, listing image alt text. Rollb ---- */
try{

(function(){
  if (window.__ttSeo) return; window.__ttSeo = 1;
  var SITE = 'https://www.taylortailored.co.uk';
  var LOGO = 'https://images.squarespace-cdn.com/content/v1/6914ae344119776708eb085a/68a140b7-f70c-46fc-82df-77eaac8fe17f/Taylor+Tailored.png';
  var SEC = {'news-current-affairs':'World News','geopolitics':'Geopolitics','uk-news':'UK News','science':'Science','science-technology-1':'AI & Technology','book-summary':'Books','film-summaries':'Film & TV','true-crime':'True Crime','history':'History','health':'Health','celebrity':'Celebrity'};
  var NEWS = {'news-current-affairs':1,'geopolitics':1,'uk-news':1};
  var PUB = {'@type':'NewsMediaOrganization','@id':SITE + '/#organization','name':'Taylor Tailored','url':SITE + '/','logo':{'@type':'ImageObject','url':LOGO}};
  function iso(s){ return s ? String(s).replace(/([+-]\d\d)(\d\d)$/, '$1:$2') : undefined; }
  function https(u){ return u ? String(u).replace(/^http:\/\//, 'https://') : u; }
  function meta(sel){ var m = document.querySelector(sel); return m ? m.getAttribute('content') : ''; }
  function add(o){ var s = document.createElement('script'); s.type = 'application/ld+json'; s.setAttribute('data-tt-seo', '1'); s.textContent = JSON.stringify(o); document.head.appendChild(s); }
  function run(){
    var parts = location.pathname.split('/').filter(Boolean), sec = SEC[parts[0]];
    var canon = (document.querySelector('link[rel="canonical"]') || {}).href || (SITE + location.pathname);
    var crumbs = [{'@type':'ListItem','position':1,'name':'Home','item':SITE + '/'}];
    if (sec) crumbs.push({'@type':'ListItem','position':2,'name':sec,'item':SITE + '/' + parts[0]});
    /* Article pages: replace the built-in Article markup (empty publisher logo, personal author name) */
    var art = null;
    [].slice.call(document.querySelectorAll('script[type="application/ld+json"]')).forEach(function(s){
      if (s.hasAttribute('data-tt-seo')) return;
      try { var j = JSON.parse(s.textContent); if (j && j['@type'] === 'Article') { art = j; s.parentNode.removeChild(s); } } catch (e) {}
    });
    if (art && sec && parts.length === 2) {
      var h1 = document.querySelector('h1');
      var head = (art.headline || (h1 && h1.textContent) || '').trim();
      var img = https(meta('meta[property="og:image"]') || art.image);
      var o = {
        '@context':'https://schema.org',
        '@type': NEWS[parts[0]] ? 'NewsArticle' : 'Article',
        '@id': canon + '#article',
        'headline': head.length > 110 ? head.slice(0, 107).replace(/\s+\S*$/, '') + '…' : head,
        'description': meta('meta[name="description"]') || undefined,
        'url': canon,
        'mainEntityOfPage': {'@type':'WebPage','@id':canon},
        'datePublished': iso(art.datePublished),
        'dateModified': iso(art.dateModified || art.datePublished),
        'image': img ? [img] : undefined,
        'author': {'@type':'Organization','name':'Taylor Tailored','url':SITE + '/'},
        'publisher': PUB,
        'articleSection': sec,
        'inLanguage': 'en-GB',
        'isAccessibleForFree': true
      };
      add(o);
      crumbs.push({'@type':'ListItem','position':3,'name':head,'item':canon});
    }
    /* Publication credit, not a personal name, in the article meta */
    [].forEach.call(document.querySelectorAll('meta[itemprop="author"]'), function(m){ m.setAttribute('content', 'Taylor Tailored'); });
    [].forEach.call(document.querySelectorAll('.blog-author-name, .author-name'), function(a){ a.textContent = 'Taylor Tailored'; if (a.tagName === 'A') a.setAttribute('href', '/'); });
    if (crumbs.length > 1) add({'@context':'https://schema.org','@type':'BreadcrumbList','itemListElement':crumbs});
    /* Listing thumbnails without alt text get the story title */
    function alts(){
      [].forEach.call(document.querySelectorAll('.blog-item img:not([alt]), .blog-item img[alt=""], .summary-item img:not([alt]), .summary-item img[alt=""], article.blog-basic-grid--container img[alt=""]'), function(im){
        if (im.closest('[aria-hidden="true"]') && im.closest('#tt-home')) return;
        var box = im.closest('.blog-item, .summary-item, article');
        var t = box && box.querySelector('h1, h2, h3, .blog-title, .summary-title');
        var txt = t && t.textContent.replace(/\s+/g, ' ').trim();
        if (txt) im.setAttribute('alt', txt.slice(0, 125));
      });
    }
    alts(); setTimeout(alts, 2500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

}catch(e){try{console.error("[tt footer] script 16 failed",e)}catch(_){}}
/* ---- TT MEASURE 2026-12-05 START: GA4 key events newsletter_signup, read_next_click, book_click. Rollback: delete START to EN ---- */
try{

(function(){'use strict';var W=window,D=document;if(W.__ttm)return;W.__ttm=1;
function ev(n,p){try{if(typeof W.gtag==='function'){p=p||{};var ab=null;try{ab=W.localStorage.getItem('tte-ab')}catch(e){}if(ab)p.tte_ab=ab;W.gtag('event',n,p)}}catch(e){}}
var BOOK=/(^|\.)(amazon\.[a-z.]+|amzn\.(to|eu)|bookshop\.org|uk\.bookshop\.org|waterstones\.com|blackwells\.co\.uk|hive\.co\.uk|wordery\.com|kobo\.com|audible\.[a-z.]+|books\.apple\.com|play\.google\.com|go\.skimresources\.com)$/i;
D.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var u;try{u=new URL(a.getAttribute('href'),location.href)}catch(x){return}
if(u.origin!==location.origin){if(BOOK.test(u.hostname))ev('book_click',{link_url:u.href,link_domain:u.hostname,page_path:location.pathname});return}
var m=a.closest('[data-tt-m]');if(!m)return;var p=u.pathname.replace(/\/+$/,'');if(!p||p===location.pathname.replace(/\/+$/,''))return;
if(!/^\/(film-summaries|book-summary|news-current-affairs|uk-news|geopolitics|science|science-technology-1|true-crime|history|health|celebrity)\/./.test(p))return;
ev('read_next_click',{tt_module:m.getAttribute('data-tt-m')||'',tt_position:+(m.getAttribute('data-tt-p')||0),link_url:u.href,page_path:location.pathname})},true);
D.addEventListener('submit',function(e){var f=e.target;if(!f||!f.classList||!f.classList.contains('newsletter-form'))return;var blk=f.closest('.sqs-block')||f.parentNode,t0=Date.now(),done=false;ev('newsletter_submit',{page_path:location.pathname});
var iv=setInterval(function(){if(done)return;var ok=blk.querySelector('.newsletter-form-submission-message,.form-submission-text,[class*="submission-message"]');var vis=ok&&ok.offsetParent!==null&&(ok.textContent||'').trim().length>0;var gone=!f.isConnected||f.offsetParent===null;var err=blk.querySelector('.newsletter-form-field-error,.field-error,.form-submission-error,[class*="error-message"]');var errVis=err&&err.offsetParent!==null&&(err.textContent||'').trim().length>0;
if((vis||gone)&&!errVis){done=true;clearInterval(iv);ev('newsletter_signup',{method:'newsletter',page_path:location.pathname})}else if(Date.now()-t0>20000){clearInterval(iv)}},400)},true);
})();

}catch(e){try{console.error("[tt footer] script 17 failed",e)}catch(_){}}
/* ---- TT NEWS DATELINE 2026-12-05 START ---- */
try{

(function(){
  /* Taylor Tailored article dateline: authorised byline linked to the editorial page,
     full publication date and UK time, and an "Updated" time when the body carries a dated
     "Update," or "Correction" block (substantive changes only; tag/SEO saves never show). */
  var wrap = document.querySelector('.blog-item-meta-wrapper');
  if (!wrap || wrap.classList.contains('tt-dl-done')) return;
  var BYLINE = 'Taylor Tailored', BYLINK = '/about-1';
  function fmt(d){
    try {
      var day = new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/London'}).format(d);
      var p = new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Europe/London',timeZoneName:'short'}).formatToParts(d);
      var hh='',mm='',tz='';
      p.forEach(function(x){ if(x.type==='hour')hh=x.value; if(x.type==='minute')mm=x.value; if(x.type==='timeZoneName')tz=x.value; });
      if (tz !== 'GMT' && tz !== 'BST') tz = (tz === 'GMT+1') ? 'BST' : 'GMT';
      return day + ', ' + hh + ':' + mm + ' ' + tz;
    } catch(e){ return d.toUTCString(); }
  }
  function iso(d){ try { return d.toISOString(); } catch(e){ return ''; } }
  function fromLd(){
    var s = document.querySelectorAll('script[type="application/ld+json"]');
    for (var i=0;i<s.length;i++){
      try {
        var j = JSON.parse(s[i].textContent), a = [].concat(j);
        for (var k=0;k<a.length;k++){ if (a[k] && /Article/.test(a[k]['@type']) && a[k].datePublished) return new Date(a[k].datePublished); }
      } catch(e){}
    }
    return null;
  }
  function updatedText(){
    var body = document.querySelector('.blog-item-content') || document.querySelector('article');
    if (!body) return '';
    var nodes = body.querySelectorAll('p, h2, h3, h4, strong, em'), best = '';
    var rx = /^\s*(Update[d]?|Correction)\s*[,:–—-]\s*(\d{1,2}\s+[A-Z][a-z]+(?:\s+\d{4})?,?\s+\d{1,2}[:.]\d{2}\s*(?:GMT|BST))/;
    for (var i=0;i<nodes.length;i++){
      var m = (nodes[i].textContent || '').match(rx);
      if (m) best = { kind: /^Correct/i.test(m[1]) ? 'Corrected' : 'Updated', when: m[2].replace('.',':') };
    }
    return best;
  }
  function render(pub){
    if (!pub || isNaN(pub)) return;
    var upd = updatedText();
    var el = document.createElement('div');
    el.className = 'tt-dateline';
    el.innerHTML = '<span class="tt-dl-by">By <a href="' + BYLINK + '" rel="author">' + BYLINE + '</a></span>' +
      '<span class="tt-dl-sep" aria-hidden="true">·</span>' +
      '<span>Published <time datetime="' + iso(pub) + '">' + fmt(pub) + '</time></span>' +
      (upd ? '<span class="tt-dl-sep" aria-hidden="true">·</span><span class="tt-dl-upd">' + upd.kind + ' ' + upd.when + '</span>' : '');
    var h1 = document.querySelector('.blog-item-title h1') || document.querySelector('article h1') || document.querySelector('h1');
    if (h1 && h1.parentNode) h1.parentNode.insertBefore(el, h1.nextSibling); else wrap.appendChild(el);
    wrap.classList.add('tt-dl-done');
  }
  var tries = 0;
  (function wait(){
    var d = fromLd();
    if (d) return render(d);
    if (++tries < 12) return setTimeout(wait, 250);
    fetch(location.pathname + '?format=json', {credentials:'same-origin'})
      .then(function(r){ return r.json(); })
      .then(function(j){ if (j && j.item && j.item.publishOn) render(new Date(j.item.publishOn)); })
      .catch(function(){});
  })();
})();

}catch(e){try{console.error("[tt footer] script 18 failed",e)}catch(_){}}
/* ---- TT BOOKSHELF 2026-12-05 START (v4 14:2x: + Audible / Prime Video trial lines) ---- */
try{

/* TT BOOKSHELF 2026-12-05. Owner: bookshelf session (James, 5 Dec 13:10: "promote all my books ... at the end of my most popular pages").
   End-of-article block on every article page: one topic-matched featured book + 3 more + "See all 7 books".
   Skips sensitive coverage. Placement: after the article's Amazon box, else before Sources / Next Reads / Read next, else at the end.
   Rollback: delete this block (no other module depends on it). Data: window.TT_BOOKS. */
(function(){
  if (window.__ttBooks) return; window.__ttBooks = 1;
  var TAG = 'taylortailore-21';
  function amz(asin){ return 'https://www.amazon.co.uk/dp/' + asin + '/?tag=' + TAG; }
  var KU = 'https://www.amazon.co.uk/kindle-dbs/hz/signup?tag=' + TAG;
  var SVC = {'book-summary':['https://www.amazon.co.uk/dp/B00OPA2XFG/?tag=' + TAG, 'Prefer audiobooks? Listen free with an Audible trial', 'audible'], 'film-summaries':['https://www.amazon.co.uk/gp/video/primesignup?tag=' + TAG, 'Watch films and TV free for 30 days with a Prime Video trial', 'primevideo']};
  function cov(id){ return 'https://m.media-amazon.com/images/I/' + id + '._SY400_.jpg'; }
  var BOOKS = window.TT_BOOKS = [
    {k:'worlds', t:'Worlds That Almost Happened', s:'Alternate histories', h:'The turning points that nearly sent humanity, empire and the modern world down a different road.', e:'B0GXGBNSRK', p:'B0H6G3WHQ8', c:cov('913KpLeGoKL')},
    {k:'aryan', t:'The Aryan Gene', s:'Dystopian thriller', h:'Nazi-occupied Britain has rewritten its past. One archive clerk knows the truth, and his son is starting to ask.', e:'B0H6C67DGK', p:'B0H6HG8VRZ', c:cov('81v04emrDbL')},
    {k:'tomorrow', t:'The Last Tomorrow', s:'Literary science fiction', h:'A woman hunted by a future she created, and a state that corrects the past before it happens.', e:'B0H6NDZRGX', p:'B0H6QD1Z1M', c:cov('91qPY3gfLxL')},
    {k:'ai', t:'AI Power', s:'Non-fiction', h:'The intelligence shock rewriting work, power and everyday life, explained without the hype.', e:'B0H6859P91', p:'B0H6C58NX7', c:'https://static1.squarespace.com/static/6914ae344119776708eb085a/t/6b0f39ab5587c0701b30e523/1796159915437/ai-power-james-taylor-book-cover.jpg?format=300w'},
    {k:'ninth', t:'The Ninth Citizen', s:'Techno-thriller', h:'In a future Britain where synthetic evidence can convict, a detective has to decide what is real.', e:'B0HFGP1QB4', p:'B0HFKDCYP2', c:cov('81BUdjlu1CL')},
    {k:'coverup', t:'The Cover-Up Was Real', s:'Non-fiction', h:'Conspiracies that were mocked, buried and denied, then quietly admitted.', e:'B0H6Y4GH1Z', p:'B0H8C8CCP6', c:cov('81%2Byy5FRWvL')},
    {k:'evolution', t:'Evolution: The Strange Logic of Life', s:'Popular science', h:'How natural selection, chance and deep time built bodies, intelligence and us.', e:'B0H6HT9MTY', p:'B0H6K5PTYW', c:cov('91GxB7rijgL')}
  ];
  var BY = {}; BOOKS.forEach(function(b){ BY[b.k] = b; });

  var RULES = [
    ['aryan', /\b(nazis?|hitler|third reich|reich|holocaust|ww2|wwii|world war (ii|two|2)|second world war|fascis[mt]|dystop\w*|1984|orwell\w*|propaganda|totalitarian\w*|brave new world|handmaid|fahrenheit 451|occupied britain|eugenic\w*)\b/],
    ['ninth', /\b(deepfakes?|synthetic evidence|surveillance|facial recognition|detectives?|police procedural|whodunnit|techno-?thriller|cyber ?crime|digital evidence)\b/],
    ['ai', /\b(ai|a\.i\.|artificial intelligence|chatgpt|openai|gemini|anthropic|claude|robots?|robotics|automation|algorithms?|machine learning|nvidia|deepmind|data cent(re|er)s?|chatbots?|tech giants?|silicon valley)\b/],
    ['evolution', /\b(evolution\w*|darwin\w*|species|dinosaurs?|fossils?|biology|dna|genes?|genetic\w*|neanderthals?|hunter-?gatherers?|early humans?|extinct\w*|animals?|wildlife|palaeontolog\w*|natural selection)\b/],
    ['coverup', /\b(conspirac\w*|cover-?ups?|scandals?|inquir(y|ies)|whistle-?blow\w*|mi5|mi6|cia|fbi|jfk|kennedy|epstein|secret files?|leaked|leaks?|corruption|post office|declassified|hush money)\b/],
    ['worlds', /\b(what if|alternate|alternative history|empires?|revolutions?|medieval|roman|romans|vikings?|tudors?|victorian|napoleon\w*|treat(y|ies)|battles?|kings?|queens?|centur(y|ies)|ancient|cold war|world war (i|one|1)|first world war)\b/],
    ['tomorrow', /\b(time travel|time loop|time-?travel|parallel worlds?|the future|sci-?fi|science fiction|speculative fiction|grief|literary fiction)\b/],
    ['ninth', /\b(thrillers?|murders?|killers?|mystery|crime fiction|psychological thriller)\b/]
  ];
  var SECTION = {'book-summary':'tomorrow','film-summaries':'ninth','true-crime':'ninth','history':'worlds','geopolitics':'worlds','science':'evolution','science-technology-1':'ai','news-current-affairs':'coverup','uk-news':'coverup','business-money':'ai','sport':'ai','health':'evolution','celebrity':'coverup'};
  var ORDER = ['worlds','aryan','tomorrow','ai','ninth','coverup','evolution'];
  var COURT = /\b(trials?|accusers?|accused|charged|charges|convict\w*|sentenc\w*|jury|verdicts?|remanded|prison|jail\w*|custody|allegations?)\b/i;
  var FICTION = {'book-summary':1,'film-summaries':1};
  var FICTION_SENS = /\b(rape|raped|rapist|sexual abuse|child abuse|abused|paedophil\w*|grooming|suicide|self-harm)\b/i;
  var SENSITIVE = /\b(rape|raped|rapist|sexual|sex offen\w*|abuse[ds]?|paedophil\w*|grooming|indecent|suicide|self-harm|killed|murdered|stabbed|stabbing|shooting|shot dead|massacre|terror\w*|bomb(ing|ed)?|explosion|funeral|tribute|dies|died|death of|dead at|obituary|victims?|missing child|kidnap\w*|war crimes?|genocide|famine|earthquake|tsunami|crash kills|fire kills)\b/i;

  function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function lnk(href, txt, cls, p){ return '<a class="' + cls + '" href="' + href + '" target="_blank" rel="sponsored noopener" data-tt-m="books" data-tt-p="' + p + '">' + txt + '</a>'; }
  function mini(b, p){ return '<a class="tt-bks__mini" href="' + amz(b.e) + '" target="_blank" rel="sponsored noopener" data-tt-m="books" data-tt-p="' + p + '"><img src="' + b.c + '" alt="Cover of ' + esc(b.t) + '" width="120" height="180" loading="lazy" decoding="async"><span class="tt-bks__mt">' + esc(b.t) + '</span><span class="tt-bks__ms">' + esc(b.s) + '</span></a>'; }
  function choose(text, sec){
    for (var i = 0; i < RULES.length; i++) if (RULES[i][1].test(text)) return RULES[i][0];
    return SECTION[sec] || null;
  }
  function daily(){ var d = new Date(); return ORDER[(d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()) % ORDER.length]; }
  /* Full box: featured book + 3 more + all 7. Used at the end of articles and on non-article pages. */
  function bigBox(feat, where){
    var more = ORDER.filter(function(k){ return k !== feat.k; }).slice(0, 3).map(function(k){ return BY[k]; });
    var all = BOOKS.map(function(b){ return '<li>' + lnk(amz(b.e), '<strong>' + esc(b.t) + '</strong>', 'tt-bks__al', where + '-all-' + b.k) + ' <span>' + esc(b.s) + '. ' + esc(b.h) + '</span> ' + lnk(amz(b.p), 'Paperback', 'tt-bks__pb', where + '-allpb-' + b.k) + '</li>'; }).join('');
    var box = document.createElement('aside');
    box.className = 'tt-bks'; box.setAttribute('aria-label', 'Books from Taylor Tailored');
    box.innerHTML =
      '<p class="tt-bks__eyebrow">From the Taylor Tailored bookshelf</p>' +
      '<div class="tt-bks__feat">' +
        '<a class="tt-bks__cover" href="' + amz(feat.e) + '" target="_blank" rel="sponsored noopener" data-tt-m="books" data-tt-p="feat-cover-' + feat.k + '"><img src="' + feat.c + '" alt="Cover of ' + esc(feat.t) + '" width="140" height="210" loading="lazy" decoding="async"></a>' +
        '<div class="tt-bks__body"><p class="tt-bks__kind">' + esc(feat.s) + '</p><p class="tt-bks__title">' + esc(feat.t) + '</p><p class="tt-bks__hook">' + esc(feat.h) + '</p>' +
        '<p class="tt-bks__ku">Free to read with Kindle Unlimited. ' + lnk(KU, 'Not a member? Start a 30-day free trial', 'tt-bks__kul', 'feat-kutrial') + '</p>' +
        '<div class="tt-bks__btns">' + lnk(amz(feat.e), 'Read it on Kindle', 'tt-bks__btn tt-bks__btn--main', 'feat-' + feat.k) + lnk(amz(feat.p), 'Buy the paperback', 'tt-bks__btn', 'featpb-' + feat.k) + '</div></div>' +
      '</div>' +
      '<p class="tt-bks__sub">More from the bookshelf</p><div class="tt-bks__row">' + more.map(function(b, n){ return mini(b, 'more' + (n + 1) + '-' + b.k); }).join('') + '</div>' +
      '<details class="tt-bks__all"><summary>See all 7 books</summary><ul>' + all + '</ul></details>' +
      (SVC[location.pathname.split('/')[1]] ? '<p class="tt-bks__svc">' + lnk(SVC[location.pathname.split('/')[1]][0], SVC[location.pathname.split('/')[1]][1], 'tt-bks__svl', 'svc-' + SVC[location.pathname.split('/')[1]][2]) + '</p>' : '') +
      '<p class="tt-bks__note">Books published by Taylor Tailored. Amazon links are affiliate links: as an Amazon Associate, Taylor Tailored earns from qualifying purchases, at no extra cost to you.</p>';
    box.querySelectorAll('[data-tt-p]').forEach(function(a){ var p = a.getAttribute('data-tt-p'); if (p.indexOf(where + '-') !== 0) a.setAttribute('data-tt-p', where + '-' + p); });
    return box;
  }
  /* Compact card for the middle of long articles. */
  function inlineCard(feat){
    var c = document.createElement('aside');
    c.className = 'tt-bks-in'; c.setAttribute('aria-label', 'Book from Taylor Tailored');
    c.innerHTML = '<a class="tt-bks-in__cover" href="' + amz(feat.e) + '" target="_blank" rel="sponsored noopener" data-tt-m="books" data-tt-p="mid-cover-' + feat.k + '"><img src="' + feat.c + '" alt="Cover of ' + esc(feat.t) + '" width="72" height="108" loading="lazy" decoding="async"></a>' +
      '<div class="tt-bks-in__body"><p class="tt-bks-in__eyebrow">From the Taylor Tailored bookshelf · ' + esc(feat.s) + '</p>' +
      '<p class="tt-bks-in__title">' + esc(feat.t) + '</p><p class="tt-bks-in__hook">' + esc(feat.h) + '</p>' +
      lnk(amz(feat.e), 'Read free with Kindle Unlimited', 'tt-bks-in__btn', 'mid-' + feat.k) +
      '<span class="tt-bks-in__note">' + lnk(KU, 'Kindle Unlimited free trial', 'tt-bks-in__kul', 'mid-kutrial') + ' · Affiliate links</span></div>';
    return c;
  }

  function runArticle(){
    var root = document.querySelector('.blog-item-content'); if (!root || root.querySelector('.tt-bks')) return;
    var h1 = document.querySelector('.blog-item-title h1, h1.entry-title') || document.querySelector('h1'); var title = (h1 ? h1.textContent : document.title) || '';
    var path = location.pathname.toLowerCase(); var sec = path.split('/')[1] || '';
    var tags = [].map.call(document.querySelectorAll('.blog-item-tag, a[href*="/tag/"]'), function(a){ return a.textContent; }).join(' ');
    var text = (title + ' ' + tags + ' ' + path.replace(/[-\/]/g, ' ')).toLowerCase();
    var tp = title + ' ' + path.replace(/-/g, ' ');
    var fiction = FICTION[sec] && !/\b(true stor(y|ies)|real case|real people|real-life)\b/i.test(tp);
    if (fiction ? FICTION_SENS.test(tp) : (SENSITIVE.test(tp) || COURT.test(tp))) return;
    var feat = BY[choose(text, sec) || 'ai'];
    /* Mid-article card: long pieces only, before the section heading nearest 45% of the way through. */
    var flow = [].slice.call(root.querySelectorAll('.sqs-html-content > p, .sqs-html-content > h2'));
    var paras = flow.filter(function(e){ return e.tagName === 'P' && e.textContent.trim().length > 40; }).length;
    if (paras >= 10) {
      var target = Math.round(flow.length * 0.45), best = null, dist = 1e9;
      flow.forEach(function(e, i){ if (e.tagName === 'H2' && i >= 6 && i <= flow.length - 6 && !/^\s*(sources|next reads|read next)/i.test(e.textContent) && Math.abs(i - target) < dist) { best = e; dist = Math.abs(i - target); } });
      if (!best) { var ps = flow.filter(function(e){ return e.tagName === 'P'; }); best = ps[Math.round(ps.length * 0.45)]; best = best && best.nextElementSibling; }
      if (best && best.parentNode) best.parentNode.insertBefore(inlineCard(feat), best);
    }
    /* End-of-article box: after the article's own Amazon box; else before Sources / Next Reads / Read next; else at the end. */
    var box = bigBox(feat, 'end');
    var affs = root.querySelectorAll('.tt-aff, .tt-aff-cs'); var aff = affs.length ? affs[affs.length - 1] : null;
    var anchor = null;
    if (!aff) [].some.call(root.querySelectorAll('h2, aside.tt-rn'), function(h){ if (/^\s*(sources|next reads|read next|further reading|sources and further reading)\b/i.test(h.textContent)) { anchor = h; return true; } return false; });
    if (aff && aff.parentNode) aff.parentNode.insertBefore(box, aff.nextSibling);
    else if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor);
    else root.appendChild(box);
  }

  /* Every other page (homepage, sections, hubs, tags, About, etc.): a banner at the end of the main content, matched to the section. */
  function runPage(){
    var main = document.querySelector('main#page') || document.querySelector('main'); if (!main || main.querySelector('.tt-bks')) return;
    var path = location.pathname.toLowerCase(); var sec = path.split('/')[1] || '';
    if (/^\/(cart|checkout|account|commerce|config|privacy|terms|cookie|legal|search)/.test(path)) return;
    var text = (document.title + ' ' + path.replace(/[-\/]/g, ' ')).toLowerCase();
    var k = (sec && SECTION[sec]) || (sec && choose(text, sec)) || daily();
    var wrap = document.createElement('div'); wrap.className = 'tt-bks-wrap';
    wrap.appendChild(bigBox(BY[k], 'page'));
    main.appendChild(wrap);
  }

  function run(){
    var B = document.body; if (!B) return;
    if (/\bview-item\b/.test(B.className) && document.querySelector('.blog-item-content')) runArticle(); else runPage();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(run, 400); }); else setTimeout(run, 400);
})();

}catch(e){try{console.error("[tt footer] script 19 failed",e)}catch(_){}}
/* ---- TT KOFI 2026-12-05 START (footer tip link + /support box; owner James 5 Dec 14:4x; rollback: delete block) ---- */
try{

(function(){
  if (window.__ttKofi) return; window.__ttKofi = 1;
  var U = 'https://ko-fi.com/taylortailored';
  function run(){
    var p = location.pathname.replace(/\/+$/, '');
    if (p === '/support') {
      var main = document.querySelector('main#page') || document.querySelector('main');
      if (main && !main.querySelector('.tt-kofi-box')) {
        var b = document.createElement('div'); b.className = 'tt-kofi-box';
        b.innerHTML = '<p class="tt-kofi-box__t">Support Taylor Tailored</p><p>Taylor Tailored is independent and free to read, with no paywall. If our journalism, explainers or podcast helped you, you can leave a one-off tip on Ko-fi. It takes a minute and keeps the site free for everyone.</p><a class="tt-kofi-btn" href="' + U + '" target="_blank" rel="noopener" data-tt-m="kofi" data-tt-p="support-page">\u2615 Leave a tip on Ko-fi</a>';
        var first = main.querySelector('section');
        if (first && first.parentNode === main) main.insertBefore(b, first.nextSibling); else main.insertBefore(b, main.firstChild);
      }
    }
    var foot = document.querySelector('footer');
    if (foot && !document.querySelector('.tt-kofi-foot')) {
      var d = document.createElement('p'); d.className = 'tt-kofi-foot';
      d.innerHTML = '<a href="' + U + '" target="_blank" rel="noopener" data-tt-m="kofi" data-tt-p="footer">\u2615 Enjoy Taylor Tailored? Support us on Ko-fi</a>';
      foot.insertBefore(d, foot.firstChild);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(run, 300); }); else setTimeout(run, 300);
})();

}catch(e){try{console.error("[tt footer] script 20 failed",e)}catch(_){}}
/* ---- TT GYG 2026-12-05 START (GetYourGuide tours box on /history/ articles; partner 8K67YPL; rollback: delete block) ---- */
try{

(function(){
  if (window.__ttGyg) return; window.__ttGyg = 1;
  var PID = '8K67YPL';
  var PLACES = [
    [/\b(great fire of london|tower of london|westminster|tudor london|victorian london|blitz|london)\b/i, 'London', 'London'],
    [/\b(edinburgh|holyrood|mary,? queen of scots)\b/i, 'Edinburgh', 'Edinburgh'],
    [/\b(york|jorvik|vikings? in england)\b/i, 'York', 'York'],
    [/\b(stonehenge|avebury)\b/i, 'Stonehenge', 'Stonehenge'],
    [/\b(roman bath|bath\b)/i, 'Bath', 'Bath'],
    [/\b(hadrian'?s wall)\b/i, "Hadrian's Wall", 'Hadrian%27s Wall'],
    [/\b(pompeii|herculaneum|vesuvius)\b/i, 'Pompeii', 'Pompeii'],
    [/\b(colosseum|ancient rome|roman empire|julius caesar|rome)\b/i, 'Rome', 'Rome'],
    [/\b(normandy|d-day|omaha beach)\b/i, 'Normandy', 'Normandy D-Day'],
    [/\b(versailles|french revolution|napoleon|paris)\b/i, 'Paris', 'Paris'],
    [/\b(berlin wall|berlin|cold war germany)\b/i, 'Berlin', 'Berlin'],
    [/\b(titanic)\b/i, 'Belfast (Titanic Quarter)', 'Titanic Belfast'],
    [/\b(easter rising|anglo-irish|dublin)\b/i, 'Dublin', 'Dublin'],
    [/\b(acropolis|ancient greece|athens|sparta)\b/i, 'Athens', 'Athens'],
    [/\b(pyramids?|pharaohs?|tutankhamun|ancient egypt)\b/i, 'Egypt', 'Cairo pyramids'],
    [/\b(new york|ellis island)\b/i, 'New York', 'New York'],
    [/\b(chicago)\b/i, 'Chicago', 'Chicago'],
    [/\b(salem)\b/i, 'Salem', 'Salem Massachusetts'],
    [/\b(alcatraz|san francisco)\b/i, 'San Francisco', 'Alcatraz'],
    [/\b(kyoto|samurai|edo japan|tokyo)\b/i, 'Japan', 'Tokyo'],
    [/\b(suffolk|sutton hoo)\b/i, 'Suffolk', 'Sutton Hoo']
  ];
  var SENS = /\b(massacre|genocide|holocaust|auschwitz|terror\w*|bomb(ing|ed)?|murder\w*|killed|kills|dead|death|victims?|abuse|rape|suicide|famine|war crimes?|shooting|stabbing)\b/i;
  function run(){
    var B = document.body; if (!B || !/\bview-item\b/.test(B.className)) return;
    var sec = location.pathname.toLowerCase().split('/')[1] || '';
    if (sec !== 'history') return;
    var root = document.querySelector('.blog-item-content'); if (!root || root.querySelector('.tt-gyg')) return;
    var h1 = document.querySelector('.blog-item-title h1, h1.entry-title') || document.querySelector('h1');
    var title = (h1 ? h1.textContent : document.title) || '';
    var tp = title + ' ' + location.pathname.replace(/[-\/]/g, ' ');
    if (SENS.test(tp)) return;
    var hit = null; for (var i = 0; i < PLACES.length; i++) if (PLACES[i][0].test(tp)) { hit = PLACES[i]; break; }
    if (!hit) return;
    var url = 'https://www.getyourguide.co.uk/s/?q=' + hit[2].replace(/ /g, '+') + '&partner_id=' + PID + '&cmp=tt-history';
    var box = document.createElement('aside'); box.className = 'tt-gyg'; box.setAttribute('aria-label', 'Visit the history');
    box.innerHTML = '<p class="tt-gyg__eyebrow">See the history for yourself</p><p class="tt-gyg__t">Tours and tickets in ' + hit[1] + '</p><p>Walking tours, museum tickets and guided visits connected to this story.</p><a class="tt-gyg__btn" href="' + url + '" target="_blank" rel="sponsored noopener" data-tt-m="gyg" data-tt-p="history-' + hit[2].toLowerCase().replace(/[^a-z]+/g, '-') + '">Browse ' + hit[1] + ' tours on GetYourGuide</a><p class="tt-gyg__note">Affiliate link: Taylor Tailored may earn a commission on bookings, at no extra cost to you.</p>';
    var bks = root.querySelector('.tt-bks');
    var anchor = null;
    if (!bks) [].some.call(root.querySelectorAll('h2, aside.tt-rn'), function(h){ if (/^\s*(sources|next reads|read next|further reading)/i.test(h.textContent)) { anchor = h; return true; } return false; });
    if (bks && bks.parentNode) bks.parentNode.insertBefore(box, bks);
    else if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor);
    else root.appendChild(box);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(run, 700); }); else setTimeout(run, 700);
})();

}catch(e){try{console.error("[tt footer] script 21 failed",e)}catch(_){}}
/* ---- TT PARTNERS 2026-12-05 START (fills gaps: Curiosity Stream on history/science pages without it, wider GetYourGuide place ---- */
try{

(function(){
  if (window.__ttPartners) return; window.__ttPartners = 1;
  var CS = 'https://curiositystream.sjv.io/c/8390099/3866458/51616', PER = 'https://perlego.pxf.io/c/8390099/1102144/14034', PID = '8K67YPL';
  var SENS = /\b(massacre|genocide|holocaust|auschwitz|terror\w*|bomb(ing|ed)?|murder\w*|killed|kills|dead|dies|died|death|victims?|abuse[ds]?|rape[ds]?|sexual|suicide|famine|war crimes?|shooting|stabb\w*|trial|accused|charged|convict\w*|sentenc\w*|funeral|obituary)\b/i;
  var MORE = [
    [/\b(tudors?|henry viii|anne boleyn|elizabeth i)\b/i, 'Tudor London', 'Tower of London'],
    [/\b(vikings?|norse)\b/i, 'York', 'York Jorvik'],
    [/\b(castles?|norman conquest|1066|hastings|medieval england)\b/i, 'English castles', 'castle England'],
    [/\b(british museum|museums?)\b/i, 'London museums', 'London museum'],
    [/\b(oxford)\b/i, 'Oxford', 'Oxford'], [/\b(cambridge)\b/i, 'Cambridge', 'Cambridge'],
    [/\b(liverpool|beatles)\b/i, 'Liverpool', 'Liverpool'], [/\b(belfast)\b/i, 'Belfast', 'Belfast'],
    [/\b(scotland|scottish|jacobites?|culloden|highlands)\b/i, 'Scotland', 'Edinburgh'],
    [/\b(ireland|irish)\b/i, 'Dublin', 'Dublin'],
    [/\b(somme|ypres|western front|first world war|world war (i|one))\b/i, 'the Western Front', 'Ypres battlefield'],
    [/\b(florence|medici|renaissance)\b/i, 'Florence', 'Florence'], [/\b(venice|venetian)\b/i, 'Venice', 'Venice'],
    [/\b(romans?|italy|italian)\b/i, 'Rome', 'Rome'],
    [/\b(germany|german|prussian?|weimar)\b/i, 'Berlin', 'Berlin'],
    [/\b(vienna|habsburgs?|austrian?)\b/i, 'Vienna', 'Vienna'], [/\b(prague|bohemia)\b/i, 'Prague', 'Prague'],
    [/\b(istanbul|constantinople|ottomans?|byzantine|byzantium)\b/i, 'Istanbul', 'Istanbul'],
    [/\b(egypt\w*|cairo|luxor|nile)\b/i, 'Egypt', 'Cairo pyramids'], [/\b(greece|greek)\b/i, 'Athens', 'Athens'],
    [/\b(spain|spanish|alhambra|granada|barcelona|madrid)\b/i, 'Spain', 'Spain'],
    [/\b(lisbon|portugal|portuguese)\b/i, 'Lisbon', 'Lisbon'], [/\b(amsterdam|dutch golden age)\b/i, 'Amsterdam', 'Amsterdam'],
    [/\b(france|french)\b/i, 'Paris', 'Paris'],
    [/\b(washington|white house|lincoln|american revolution)\b/i, 'Washington DC', 'Washington DC'], [/\b(boston)\b/i, 'Boston', 'Boston'],
    [/\b(taj mahal|mughals?|delhi|india)\b/i, 'India', 'Delhi'], [/\b(great wall|forbidden city|beijing|china|chinese)\b/i, 'China', 'Beijing'],
    [/\b(japan|japanese)\b/i, 'Japan', 'Tokyo']
  ];
  function place(root, el){
    var bks = root.querySelector('.tt-bks'), anchor = null;
    if (!bks) [].some.call(root.querySelectorAll('h2, aside.tt-rn'), function(h){ if (/^\s*(sources|next reads|read next|further reading)/i.test(h.textContent)) { anchor = h; return true; } return false; });
    if (bks && bks.parentNode) bks.parentNode.insertBefore(el, bks);
    else if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(el, anchor);
    else root.appendChild(el);
  }
  function line(cls, html){ var p = document.createElement('p'); p.className = 'tt-pl ' + cls; p.innerHTML = html + ' <span class="tt-pl__n">Affiliate link</span>'; return p; }
  function run(){
    var B = document.body; if (!B || !/\bview-item\b/.test(B.className)) return;
    var root = document.querySelector('.blog-item-content'); if (!root || root.querySelector('.tt-pl')) return;
    var sec = location.pathname.toLowerCase().split('/')[1] || '';
    var h1 = document.querySelector('.blog-item-title h1, h1.entry-title') || document.querySelector('h1');
    var title = (h1 ? h1.textContent : document.title) || '';
    var tp = title + ' ' + location.pathname.replace(/[-\/]/g, ' ');
    if (SENS.test(tp)) return;
    if (sec === 'history' && !root.querySelector('.tt-gyg')) {
      var hit = null; for (var i = 0; i < MORE.length; i++) if (MORE[i][0].test(tp)) { hit = MORE[i]; break; }
      if (hit) {
        var url = 'https://www.getyourguide.co.uk/s/?q=' + hit[2].replace(/ /g, '+') + '&partner_id=' + PID + '&cmp=tt-history';
        var box = document.createElement('aside'); box.className = 'tt-gyg'; box.setAttribute('aria-label', 'Visit the history');
        box.innerHTML = '<p class="tt-gyg__eyebrow">See the history for yourself</p><p class="tt-gyg__t">Tours and tickets: ' + hit[1] + '</p><p>Walking tours, museum tickets and guided visits connected to this story.</p><a class="tt-gyg__btn" href="' + url + '" target="_blank" rel="sponsored noopener" data-tt-m="gyg" data-tt-p="history2-' + hit[2].toLowerCase().replace(/[^a-z]+/g, '-') + '">Browse tours on GetYourGuide</a><p class="tt-gyg__note">Affiliate link: Taylor Tailored may earn a commission on bookings, at no extra cost to you.</p>';
        place(root, box);
      }
    }
    if ((sec === 'history' || sec === 'science' || sec === 'science-technology-1') && !root.querySelector('.tt-aff-cs, a[href*="curiositystream"]')) {
      place(root, line('tt-pl--cs', '<strong>Want to go deeper?</strong> Watch thousands of ' + (sec === 'history' ? 'history' : 'science') + ' documentaries on <a href="' + CS + '" target="_blank" rel="sponsored noopener" data-tt-m="cs" data-tt-p="line-' + sec + '">Curiosity Stream</a>.'));
    }
    if (sec === 'book-summary' && !root.querySelector('a[href*="perlego"]')) {
      var tags = [].map.call(document.querySelectorAll('.blog-item-tag, a[href*="/tag/"]'), function(a){ return a.textContent; }).join(' ');
      if (/\b(non-?fiction|memoir|biograph\w*|history|science|business|psychology|politics|economics|philosophy)\b/i.test(tags)) {
        place(root, line('tt-pl--per', '<strong>Reading for study or work?</strong> Get unlimited non-fiction and academic ebooks with <a href="' + PER + '" target="_blank" rel="sponsored noopener" data-tt-m="perlego" data-tt-p="line-nonfiction">Perlego</a>.'));
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(run, 1300); }); else setTimeout(run, 1300);
})();

}catch(e){try{console.error("[tt footer] script 22 failed",e)}catch(_){}}
/* ---- TT PARTNERS2 2026-12-05 START (news gap-fill: Curiosity Stream line on non-sensitive geopolitics / uk-news / news-curren ---- */
try{

(function(){
  if (window.__ttPartners2) return; window.__ttPartners2 = 1;
  var CS = 'https://curiositystream.sjv.io/c/8390099/3866458/51616';
  var AUD = 'https://www.amazon.co.uk/dp/B00OPA2XFG/?tag=taylortailore-21';
  var SENS = /\b(massacre|genocide|holocaust|auschwitz|terror\w*|bomb(ing|ed)?|murder\w*|killed|kills|dead|dies|died|death|deaths|victims?|abuse[ds]?|rape[ds]?|sexual|suicide|famine|war crimes?|shooting|stabb\w*|trial|accused|charged|convict\w*|sentenc\w*|funeral|obituary|missing|hostages?|injured|crash\w*|disaster)\b/i;
  var TOPIC = {
    'geopolitics': 'world affairs, war and politics',
    'uk-news': 'British history and current affairs',
    'news-current-affairs': 'current affairs, history and science',
    'film-summaries': 'film history and behind-the-scenes',
    'book-summary': 'history, literature and science'
  };
  function run(){
    var B = document.body; if (!B || !/\bview-item\b/.test(B.className)) return;
    var root = document.querySelector('.blog-item-content'); if (!root) return;
    var sec = location.pathname.toLowerCase().split('/')[1] || '';
    if (!TOPIC[sec]) return;
    var h1 = document.querySelector('.blog-item-title h1, h1.entry-title') || document.querySelector('h1');
    var tp = ((h1 ? h1.textContent : document.title) || '') + ' ' + location.pathname.replace(/[-\/]/g, ' ');
    if (SENS.test(tp)) return;
    var add = [];
    if (!root.querySelector('.tt-pl--cs, .tt-aff-cs, a[href*="curiositystream"]'))
      add.push(['tt-pl--cs2', '<strong>Want the full story?</strong> Watch thousands of documentaries on ' + TOPIC[sec] + ' with <a href="' + CS + '" target="_blank" rel="sponsored noopener" data-tt-m="cs" data-tt-p="line2-' + sec + '">Curiosity Stream</a>.']);
    if (sec === 'film-summaries' && !root.querySelector('a[href*="B00OPA2XFG"], .tt-pl--aud'))
      add.push(['tt-pl--aud', '<strong>Prefer to listen?</strong> Many of the books behind these films are on Audible. <a href="' + AUD + '" target="_blank" rel="sponsored noopener" data-tt-m="audible" data-tt-p="line-film">Try Audible free</a>.']);
    if (!add.length) return;
    var bks = root.querySelector('.tt-bks'), anchor = null;
    if (!bks) [].some.call(root.querySelectorAll('h2, aside.tt-rn'), function(h){ if (/^\s*(sources|next reads|read next|further reading)/i.test(h.textContent)) { anchor = h; return true; } return false; });
    add.forEach(function(x){
      var p = document.createElement('p'); p.className = 'tt-pl ' + x[0];
      p.innerHTML = x[1] + ' <span class="tt-pl__n">Affiliate link</span>';
      if (bks && bks.parentNode) bks.parentNode.insertBefore(p, bks);
      else if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(p, anchor);
      else root.appendChild(p);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(run, 1600); }); else setTimeout(run, 1600);
})();

}catch(e){try{console.error("[tt footer] script 23 failed",e)}catch(_){}}
/* ---- TT EBAY 2026-12-05 START (v3 17:0x: eBay Partner Network line on book, film, sport, tech, science, history pages + produ ---- */
try{

(function(){
  if (window.__ttEbay) return; window.__ttEbay = 1;
  var CAMP = '5339272163';
  var SENS = /\b(massacre|genocide|holocaust|auschwitz|terror\w*|bomb(ing|ed)?|murder\w*|killed|kills|dead|dies|died|death|victims?|abuse[ds]?|rape[ds]?|sexual|suicide|famine|war crimes?|shooting|stabb\w*|trial|accused|charged|convict\w*|sentenc\w*|funeral|obituary)\b/i;
  var TECH = [
    [/\b(game ?boy|nintendo 64|n64|super nintendo|snes|nes|mega drive|sega|dreamcast|atari|commodore|amiga|zx spectrum|retro gam\w*)\b/i, 'retro consoles and games', 'retro games console'],
    [/\b(nintendo|switch 2|zelda|mario kart|super mario|pok[eé]mon)\b/i, 'Nintendo consoles and games', 'nintendo switch'],
    [/\b(playstation|ps5|ps4)\b/i, 'PlayStation consoles and games', 'playstation 5'],
    [/\b(xbox)\b/i, 'Xbox consoles and games', 'xbox series x'],
    [/\b(steam deck)\b/i, 'Steam Deck handhelds', 'steam deck'],
    [/\b(iphone)\b/i, 'refurbished iPhones', 'iphone refurbished'],
    [/\b(macbook|imac|mac mini)\b/i, 'refurbished Macs', 'macbook refurbished'],
    [/\b(ipad)\b/i, 'refurbished iPads', 'ipad refurbished'],
    [/\b(samsung|galaxy s\d+|galaxy z \w+)\b/i, 'refurbished Samsung phones', 'samsung galaxy refurbished'],
    [/\b(google pixel|pixel \d+)\b/i, 'refurbished Pixel phones', 'google pixel refurbished'],
    [/\b(lego)\b/i, 'LEGO sets', 'lego set'],
    [/\b(telescopes?)\b/i, 'telescopes', 'telescope'],
    [/\b(vinyl|turntables?)\b/i, 'vinyl records', 'vinyl records']
  ];
  var SPORT = [
    [/\b(man(chester)? utd|manchester united)\b/i, 'Manchester United shirts and memorabilia', 'manchester united shirt'],
    [/\b(man(chester)? city)\b/i, 'Manchester City shirts and memorabilia', 'manchester city shirt'],
    [/\b(liverpool)\b/i, 'Liverpool shirts and memorabilia', 'liverpool fc shirt'],
    [/\b(arsenal)\b/i, 'Arsenal shirts and memorabilia', 'arsenal shirt'],
    [/\b(chelsea)\b/i, 'Chelsea shirts and memorabilia', 'chelsea fc shirt'],
    [/\b(tottenham|spurs)\b/i, 'Tottenham shirts and memorabilia', 'tottenham shirt'],
    [/\b(newcastle)\b/i, 'Newcastle United shirts and memorabilia', 'newcastle united shirt'],
    [/\b(coventry)\b/i, 'Coventry City shirts and memorabilia', 'coventry city shirt'],
    [/\b(england|three lions|world cup)\b/i, 'England shirts and memorabilia', 'england football shirt'],
    [/\b(f1|formula (1|one)|grand prix)\b/i, 'Formula 1 merchandise and memorabilia', 'formula 1 memorabilia'],
    [/\b(ashes|cricket)\b/i, 'cricket shirts and memorabilia', 'england cricket shirt'],
    [/\b(rugby|six nations)\b/i, 'rugby shirts and memorabilia', 'rugby shirt'],
    [/\b(boxing|heavyweight)\b/i, 'boxing memorabilia', 'boxing memorabilia signed']
  ];
  var NSENS = /\b(war|wars|cancer|hospital\w*|ill|illness|crash\w*|attack\w*|disaster|flood\w*|earthquake|missiles?|invasion|strikes?|riots?|arrest\w*|police|fire)\b/i;
  var SCI = [
    [/\b(nasa|space|moon|lunar|mars|apollo|artemis|astronaut\w*|rocket\w*|spacex|iss|planet\w*|comet|eclipse|galax\w*|telescope\w*|james webb|hubble|stars?|solstice|aurora|meteor\w*)\b/i, 'telescopes and space memorabilia', 'telescope'],
    [/\b(dinosaurs?|fossils?|t\.? ?rex|jurassic|palaeontolog\w*|paleontolog\w*|ammonites?)\b/i, 'real fossils and dinosaur collectables', 'fossil'],
    [/\b(meteorites?|minerals?|crystals?|gems?|geolog\w*|volcan\w*)\b/i, 'minerals, crystals and meteorites', 'mineral specimen'],
    [/\b(microscop\w*|cells?|bacteria|dna|genetic\w*|biolog\w*)\b/i, 'microscopes and science kits', 'microscope'],
    [/\b(birds?|wildlife|animals?|whales?|nature)\b/i, 'binoculars and wildlife guides', 'binoculars']
  ];
  var HIST = [
    [/\b(titanic|lusitania)\b/i, 'Titanic books and memorabilia', 'titanic memorabilia'],
    [/\b(romans?|roman empire|caesar|pompeii|hadrian)\b/i, 'Roman coins and antiquities', 'roman coin'],
    [/\b(greek|greece|athens|sparta)\b/i, 'ancient Greek coins and antiquities', 'ancient greek coin'],
    [/\b(egypt\w*|pharaoh\w*|tutankhamun|pyramids?)\b/i, 'Egyptology books and collectables', 'egyptology book'],
    [/\b(vikings?|norse|anglo-saxons?)\b/i, 'Viking and Anglo-Saxon coins and replicas', 'viking coin'],
    [/\b(tudors?|henry viii|elizabeth i|anne boleyn|medieval|middle ages|plantagenets?|normans?|1066)\b/i, 'hammered coins and history books', 'hammered coin'],
    [/\b(victorian|queen victoria|edwardian)\b/i, 'Victorian antiques and collectables', 'victorian antique'],
    [/\b(royal|queen|king|coronation|jubilee|monarch\w*|windsor)\b/i, 'royal commemorative collectables', 'royal commemorative'],
    [/\b(maps?|explor\w*|columbus|cook|magellan)\b/i, 'antique maps and atlases', 'antique map'],
    [/\b(railways?|trains?|steam)\b/i, 'railwayana and model trains', 'railwayana'],
    [/\b(ww2|world war (ii|two|2)|second world war|churchill|blitz|d-day|1940s)\b/i, 'Second World War books and home-front collectables', 'ww2 home front collectables'],
    [/\b(ww1|world war (i|one|1)|first world war|great war)\b/i, 'First World War books and postcards', 'ww1 postcard'],
    [/\b(cold war|soviet|ussr|berlin wall)\b/i, 'Cold War collectables', 'cold war memorabilia'],
    [/\b(coins?|currency|money)\b/i, 'old coins and banknotes', 'old coins']
  ];
  function link(q, sec){
    var us = false; try { us = /^America\//.test(Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch (e) {}
    return 'https://www.ebay.' + (us ? 'com' : 'co.uk') + '/sch/i.html?_nkw=' + encodeURIComponent(q).replace(/%20/g, '+') +
      '&mkcid=1&mkrid=' + (us ? '711-53200-19255-0' : '710-53481-19255-0') + '&siteid=' + (us ? '0' : '3') +
      '&campid=' + CAMP + '&customid=tt' + sec.replace(/[^a-z0-9]/g, '') + '&toolid=10001&mkevt=1';
  }
  function work(title){
    var raw = title.replace(/[\u2018\u2019]/g, "'");
    if (/^\s*(why|how|what|which|who|when|where|is|are|does|do|did|can|could|should|will|would|inside|every|from|the rise|the real|the truth|the story|\d)/i.test(raw)) return '';
    var parts = raw.split(/\s+(?:summary|ending|endings|explained|review|true story|recap|book vs)\b|[:|\u2013\u2014]| - /i);
    if (parts.length < 2) return '';
    var t = parts[0].trim();
    return (t.length >= 2 && t.length <= 60 && !/[?!]/.test(t) && t.split(' ').length <= 9) ? t : '';
  }
  function hit(list, s){ for (var i = 0; i < list.length; i++) if (list[i][0].test(s)) return list[i]; return null; }
  function esc(s){ return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function run(){
    var B = document.body; if (!B || !/\bview-item\b/.test(B.className)) return;
    var root = document.querySelector('.blog-item-content'); if (!root || root.querySelector('.tt-pl--ebay')) return;
    var sec = location.pathname.toLowerCase().split('/')[1] || '';
    var h1 = document.querySelector('.blog-item-title h1, h1.entry-title') || document.querySelector('h1');
    var title = ((h1 ? h1.textContent : document.title) || '').trim();
    var tp = title + ' ' + location.pathname.replace(/[-\/]/g, ' ');
    if (SENS.test(tp)) return;
    var lead, text, q, m, w, tm, sm;
    if (sec === 'true-crime') return;
    if (sec === 'book-summary') {
      w = work(title); lead = 'Prefer a physical copy?';
      if (w) { text = 'Find second-hand, first-edition and collectable copies of <em>' + esc(w) + '</em> on '; q = w + ' book'; }
      else { text = 'Find second-hand, rare and first-edition books on '; q = 'first edition books'; }
    } else if (sec === 'film-summaries') {
      w = work(title); lead = 'Own it for good.';
      if (w) { text = 'Find DVDs, Blu-rays, posters and collectables for <em>' + esc(w) + '</em> on '; q = w + ' dvd blu-ray'; }
      else { text = 'Find DVDs, Blu-rays and film memorabilia on '; q = 'film memorabilia'; }
    } else if (sec === 'sport') {
      m = hit(SPORT, tp); lead = 'For the fans.';
      if (m) { text = 'Find ' + m[1] + ' on '; q = m[2]; } else { text = 'Find classic shirts and signed sports memorabilia on '; q = 'signed sports memorabilia'; }
    } else if (sec === 'science-technology-1') {
      m = hit(TECH, title) || hit(SCI, title); lead = 'Looking for a deal?';
      if (m) text = 'Find ' + (/^(refurbished|retro)/.test(m[1]) ? '' : 'new and used ') + m[1] + ' on ';
      else { text = 'Find refurbished phones, laptops and gadgets on '; }
      q = m ? m[2] : 'refurbished laptop';
    } else if (sec === 'science') {
      m = hit(SCI, title) || hit(TECH, title); lead = 'Bring it home.';
      if (m) { text = 'Find ' + m[1] + ' on '; q = m[2]; } else { text = 'Find telescopes, microscopes and science kits on '; q = 'science kit'; }
    } else if (sec === 'history') {
      m = hit(HIST, tp); lead = 'Own a piece of history.';
      if (m) { text = 'Find ' + m[1] + ' on '; q = m[2]; } else { text = 'Find antiques, old coins and history books on '; q = 'antique collectables'; }
    } else if (sec === 'geopolitics' || sec === 'uk-news' || sec === 'news-current-affairs') {
      if (NSENS.test(tp)) return;
      tm = hit(TECH, title); sm = /\b(fc|goals?|match|league|cup|transfer|manager|striker|season|grand prix|premier league|championship|signs?|beat|draw)\b/i.test(title) ? hit(SPORT, title) : null;
      if (tm) { lead = 'Looking for a deal?'; text = 'Find ' + (/^(refurbished|retro)/.test(tm[1]) ? '' : 'new and used ') + tm[1] + ' on '; q = tm[2]; }
      else if (sm && !/\b(england)\b/i.test(sm[0].source) ) { lead = 'For the fans.'; text = 'Find ' + sm[1] + ' on '; q = sm[2]; }
      else if (/\b(coronation|jubilee|royal mint|commemorative|coins?|banknotes?|titanic)\b/i.test(title) && (m = hit(HIST, title))) { lead = 'For collectors.'; text = 'Find ' + m[1] + ' on '; q = m[2]; }
      else return;
    } else return;
    var p = document.createElement('p'); p.className = 'tt-pl tt-pl--ebay';
    p.innerHTML = '<strong>' + lead + '</strong> ' + text + '<a href="' + link(q, sec) + '" target="_blank" rel="sponsored noopener" data-tt-m="ebay" data-tt-p="line-' + sec + '">eBay</a>. <span class="tt-pl__n">Affiliate link</span>';
    var bks = root.querySelector('.tt-bks'), anchor = null;
    if (!bks) [].some.call(root.querySelectorAll('h2, aside.tt-rn'), function(h){ if (/^\s*(sources|next reads|read next|further reading)/i.test(h.textContent)) { anchor = h; return true; } return false; });
    if (bks && bks.parentNode) bks.parentNode.insertBefore(p, bks);
    else if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(p, anchor);
    else root.appendChild(p);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(run, 1900); }); else setTimeout(run, 1900);
})();

}catch(e){try{console.error("[tt footer] script 24 failed",e)}catch(_){}}
/* ---- TT SUBJECT BOOK 2026-12-31 START (book guides with no shop link to the book they cover get one "Get the book" box: Amazon UK search + Bookshop.org search; kill switch ?ttsb=0; rollback: git revert) ---- */
try{

(function(){
  if (window.__ttSubj) return; window.__ttSubj = 1;
  if (/[?&]ttsb=0\b/.test(location.search)) return;
  var TAG = 'taylortailore-21', AWIN = 'https://www.awin1.com/cread.php?awinmid=62675&awinaffid=3177457&ued=';
  /* Same title rule as TT EBAY: only titles that clearly name one work. */
  function work(title){
    var raw = title.replace(/[\u2018\u2019]/g, "'");
    if (/^\s*(why|how|what|which|who|when|where|is|are|does|do|did|can|could|should|will|would|inside|every|from|the rise|the real|the truth|the story|\d)/i.test(raw)) return '';
    var parts = raw.split(/\s+(?:summary|ending|endings|explained|review|true story|recap|book vs)\b|[:|\u2013\u2014]| - /i);
    if (parts.length < 2) return '';
    var t = parts[0].trim();
    if (/\b(in order|reading order|ranked|best books?|books like)\b/i.test(t)) return '';
    return (t.length >= 2 && t.length <= 60 && !/[?!]/.test(t) && t.split(' ').length <= 9) ? t : '';
  }
  function esc(s){ return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  /* True when the article already links to the book it covers (own-book promos do not count). */
  function covered(root){
    if (root.querySelector('.tt-sb, .ttr-buy, p.tt-aff-top')) return true;
    return [].some.call(root.querySelectorAll('a[href*="amazon."], a[href*="bookshop.org/a/"], a[href*="bookshop.org%2Fa%2F"]'), function(a){
      if (a.closest('.tt-bks, .tt-bks-wrap, .tt-rb, .tt-pl, .tt-plbox, [class*="tt-bks"]') || a.hasAttribute('data-tt-p')) return false;
      var h = a.getAttribute('href') || '';
      if (/^\s*go deeper/i.test(a.textContent || '')) return false;
      /* [?&]k= also matches book-search links after TT AMAZON US has rewritten them for US visitors. */
      return /bookshop\.org/.test(h) || /stripbooks|\/dp\/|\/gp\/product\/|[?&]k=/.test(h);
    });
  }
  function below(el){ try { return el.getBoundingClientRect().top > (window.innerHeight || 800) + 120; } catch (e) { return false; } }
  function run(){
    var B = document.body; if (!B || !/\bview-item\b/.test(B.className)) return;
    if (location.pathname.toLowerCase().split('/')[1] !== 'book-summary') return;
    var root = document.querySelector('.blog-item-content'); if (!root || covered(root)) return;
    var h1 = document.querySelector('.blog-item-title h1, h1.entry-title') || document.querySelector('h1');
    var w = work(((h1 ? h1.textContent : document.title) || '').trim()); if (!w) return;
    var us = false; try { us = /^America\//.test(Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch (e) {}
    var q = encodeURIComponent(w).replace(/%20/g, '+');
    var amz = 'https://www.amazon.co.uk/s?k=' + q + '&i=stripbooks&tag=' + TAG;
    var bk = AWIN + encodeURIComponent('https://uk.bookshop.org/search?keywords=' + encodeURIComponent(w));
    /* Layout-shift rule: only insert below what the reader can see. First choice: before the second section heading. */
    var hs = [].filter.call(root.querySelectorAll('h2'), function(h){ return !h.closest('aside, .tt-bks, .tt-plbox, .tt-aff, .tt-rn'); });
    var anchor = null, i;
    for (i = 1; i < hs.length; i++) {
      if (/^\s*(sources|next reads|read next|further reading)/i.test(hs[i].textContent)) break;
      if (window.__ttSubjTest || below(hs[i])) { anchor = hs[i]; break; }
    }
    if (!anchor) {
      var end = root.querySelector('.tt-plbox, p.tt-pl, .tt-bks');
      if (!end) [].some.call(hs, function(h){ if (/^\s*(sources|next reads|read next|further reading)/i.test(h.textContent)) { end = h; return true; } return false; });
      if (end && (window.__ttSubjTest || below(end))) anchor = end;
    }
    if (!anchor || !anchor.parentNode) return;
    var box = document.createElement('aside'); box.className = 'tt-sb'; box.setAttribute('aria-label', 'Get the book'); box.setAttribute('data-tt-m', 'subject');
    box.innerHTML = '<p class="tt-sb__e">Ad \u00b7 affiliate links</p><p class="tt-sb__t">Read <em>' + esc(w) + '</em> for yourself</p>' +
      '<p class="tt-sb__b"><a class="tt-sb__btn" href="' + amz + '" target="_blank" rel="sponsored noopener" data-tt-p="book-amazon">Find it on Amazon UK</a>' +
      (us ? '' : '<a class="tt-sb__btn tt-sb__btn--alt" href="' + bk + '" target="_blank" rel="sponsored noopener" data-tt-p="book-bookshop">Find it at Bookshop.org</a>') + '</p>' +
      '<p class="tt-sb__n">As an Amazon Associate, Taylor Tailored earns from qualifying purchases.' + (us ? '' : ' We may also earn a commission from Bookshop.org.') + ' It costs you nothing extra.</p>';
    anchor.parentNode.insertBefore(box, anchor);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(run, 1200); }); else setTimeout(run, 1200);
})();

}catch(e){try{console.error("[tt footer] script subject-book failed",e)}catch(_){}}
/* ---- TT AMAZON US 2026-12-05 START (US-time-zone visitors: every amazon.co.uk link rewritten to amazon.com with the US Associ ---- */
try{

(function(){
  if (window.__ttAmzUs) return; window.__ttAmzUs = 1;
  var US_TAG = 'taylortailore-20';
  var us = false; try { us = /^America\/(?!Sao_Paulo|Argentina|Buenos_Aires|Bogota|Lima|Santiago|Caracas|Mexico_City|Montevideo|La_Paz|Asuncion|Guayaquil)/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch (e) {}
  if (!us || /__USTAG__/.test(US_TAG)) return;
  function conv(href){
    var u; try { u = new URL(href, location.href); } catch (e) { return null; }
    if (!/(^|\.)amazon\.co\.uk$/i.test(u.hostname)) return null;
    var p = u.pathname, out;
    var m = p.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
    if (m) out = 'https://www.amazon.com/dp/' + m[1] + '/';
    else if (/^\/kindle-dbs\/hz\/signup/i.test(p)) out = 'https://www.amazon.com/kindle-dbs/hz/signup';
    else if (/^\/gp\/video\/primesignup/i.test(p)) out = 'https://www.amazon.com/amazonprime';
    else if (/^\/stores\/author\//i.test(p)) out = 'https://www.amazon.com' + p;
    else if (/^\/s$|^\/s\//i.test(p)) { var k = u.searchParams.get('k'); out = 'https://www.amazon.com/s' + (k ? '?k=' + encodeURIComponent(k) : ''); }
    else out = 'https://www.amazon.com' + p;
    if (m && m[1].toUpperCase() === 'B00OPA2XFG') out = 'https://www.amazon.com/hz/audible/mlp';
    return out + (out.indexOf('?') > -1 ? '&' : '?') + 'tag=' + US_TAG;
  }
  function fix(root){
    var a = (root || document).querySelectorAll('a[href*="amazon.co.uk"]');
    for (var i = 0; i < a.length; i++) {
      if (a[i].getAttribute('data-tt-us')) continue;
      var n = conv(a[i].href); if (!n) continue;
      a[i].href = n; a[i].setAttribute('data-tt-us', '1');
      var t = a[i].textContent;
      if (!a[i].children.length && /amazon\.co\.uk|amazon uk/i.test(t)) a[i].textContent = t.replace(/amazon\.co\.uk/ig, 'Amazon').replace(/amazon uk/ig, 'Amazon');
    }
  }
  function run(){ fix(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  [1500, 3000, 6000].forEach(function(t){ setTimeout(run, t); });
  document.addEventListener('click', function(e){ var a = e.target.closest && e.target.closest('a[href*="amazon.co.uk"]'); if (a) { var n = conv(a.href); if (n) { a.href = n; a.setAttribute('data-tt-us', '1'); } } }, true);
})();

}catch(e){try{console.error("[tt footer] script 25 failed",e)}catch(_){}}
/* ---- TT AMAZON TAG FIX 2026-12-31 START (The Past Beneath Your Feet builds its Amazon links with the mistyped tag taylortailored-21; the account's tracking ID is taylortailore-21. Corrects any such link on any page before it is followed. Remove once the page's own code block is corrected. Rollback: git revert) ---- */
try{

(function(){
  if (window.__ttAmzTag) return; window.__ttAmzTag = 1;
  var BAD = /([?&]tag=)taylortailored-21\b/;
  function fixOne(a){ var h = a.getAttribute('href') || ''; if (BAD.test(h)) a.setAttribute('href', h.replace(BAD, '$1taylortailore-21')); }
  function sweep(){ var a = document.querySelectorAll('a[href*="tag=taylortailored-21"]'); for (var i = 0; i < a.length; i++) fixOne(a[i]); }
  /* Capture phase on every way a link can be followed or copied, so links drawn later are corrected too. */
  ['pointerdown', 'mousedown', 'touchstart', 'click', 'auxclick', 'contextmenu', 'focusin'].forEach(function(t){
    document.addEventListener(t, function(e){ var a = e.target && e.target.closest ? e.target.closest('a[href*="tag=taylortailored-21"]') : null; if (a) fixOne(a); }, true);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sweep); else sweep();
  [1000, 3000, 7000, 15000].forEach(function(t){ setTimeout(sweep, t); });
})();

}catch(e){try{console.error("[tt footer] script amazon-tag-fix failed",e)}catch(_){}}
/* ---- TT TIDY 2026-12-05 START (v2: groups partner lines into one "Go further" box; puts Read next cards ahead of partner and  ---- */
try{

(function(){
  if (window.__ttTidy) return; window.__ttTidy = 1;
  function group(){
    var root = document.querySelector('.blog-item-content'); if (!root) return;
    var lines = [].slice.call(root.querySelectorAll('p.tt-pl')).filter(function(p){ return !p.closest('.tt-plbox'); });
    var box = root.querySelector('.tt-plbox');
    if (lines.length < 2 && !(box && lines.length)) return;
    if (!box) {
      box = document.createElement('aside'); box.className = 'tt-plbox'; box.setAttribute('aria-label', 'Go further');
      box.innerHTML = '<p class="tt-plbox__h">Go further</p>';
      lines[0].parentNode.insertBefore(box, lines[0]);
    }
    lines.forEach(function(p){ box.appendChild(p); });
  }
  function readNextFirst(){
    var rn = document.querySelector('.blog-item-content aside.tt-rn'); if (!rn) return;
    var h = rn.querySelector(':scope > h2, :scope > .tt-h'); if (!h) return;
    var early = [], n = rn.firstElementChild;
    while (n && n !== h) { early.push(n); n = n.nextElementSibling; }
    early.forEach(function(e){ rn.appendChild(e); });
  }
  function oneH1(){
    if ((location.pathname.replace(/\/+$/, '') || '/') !== '/') return;
    var hs = document.querySelectorAll('h1'); if (hs.length < 2) return;
    var sr = document.querySelector('h1.tt-sr'); if (sr) sr.parentNode.removeChild(sr);
  }
  function run(){ try { group(); readNextFirst(); oneH1(); } catch (e) {} }
  function go(){ [2300, 4000, 6500, 10000, 16000].forEach(function(t){ setTimeout(run, t); }); var once = function(){ window.removeEventListener('scroll', once); setTimeout(run, 400); }; window.addEventListener('scroll', once, { passive: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

}catch(e){try{console.error("[tt footer] script 26 failed",e)}catch(_){}}
/* ---- TT UPNEXT 2026-12-06 START (phones: "Up next" bar after 70% of an article, links to the first Read next story; dismissib ---- */
try{

(function(){
  if (window.__ttUpNext) return; window.__ttUpNext = 1;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  if (P === '/') {
    var fixH1 = function(){
      var hs = [].slice.call(document.querySelectorAll('h1'));
      if (hs.length < 2) return;
      var keep = document.querySelector('#tt-home h1') || hs[0];
      hs.forEach(function(h){ if (h === keep) return; var d = document.createElement('div'); d.className = h.className; d.setAttribute('style', h.getAttribute('style') || ''); d.innerHTML = h.innerHTML; h.parentNode.replaceChild(d, h); });
    };
    try { var mo = new MutationObserver(fixH1); mo.observe(document.documentElement, { childList: true, subtree: true }); setTimeout(function(){ mo.disconnect(); fixH1(); }, 25000); } catch (e) {}
    return;
  }
  var B = document.body; if (!B || !/\bview-item\b/.test(B.className)) return;
  if (!window.matchMedia || !matchMedia('(max-width: 768px)').matches) return;
  try { if (sessionStorage.getItem('tt_upnext_x')) return; } catch (e) {}
  var bar = null, shown = false, closed = false;
  function target(){
    var a = document.querySelector('.tt-grid--rn a[href]:not([aria-hidden="true"])') || document.querySelector('.item-pagination-link--next');
    if (!a) return null;
    var t = (a.querySelector('h3, .tt-c__t') || a).textContent.replace(/\s+/g, ' ').trim().replace(/^Next\s+Next\s+/i, '');
    return t ? { href: a.href, t: t } : null;
  }
  function bottomAd(){
    var m = 0, els = document.querySelectorAll('[id*="adhesion"], [class*="adhesion"], [id*="mv-sticky"], [class*="mv-sticky"]');
    for (var i = 0; i < els.length; i++) { var cs = getComputedStyle(els[i]); if (cs.position === 'fixed' && els[i].offsetHeight > 0) { var r = els[i].getBoundingClientRect(); if (r.bottom >= innerHeight - 2) m = Math.max(m, innerHeight - r.top); } }
    return Math.min(m, 160);
  }
  function build(x){
    bar = document.createElement('div'); bar.className = 'tt-upnext'; bar.setAttribute('role', 'complementary'); bar.setAttribute('aria-label', 'Up next');
    bar.innerHTML = '<a class="tt-upnext__a" href="' + x.href + '" data-tt-m="upnext" data-tt-p="bar"><span class="tt-upnext__k">Up next</span><span class="tt-upnext__t"></span><span class="tt-upnext__go" aria-hidden="true">→</span></a><button type="button" class="tt-upnext__x" aria-label="Close">×</button>';
    bar.querySelector('.tt-upnext__t').textContent = x.t;
    bar.querySelector('.tt-upnext__x').addEventListener('click', function(){ bar.classList.remove('is-on'); try { sessionStorage.setItem('tt_upnext_x', '1'); } catch (e) {} closed = true; });
    document.body.appendChild(bar);
  }
  function onScroll(){
    if (closed) return;
    var c = document.querySelector('.blog-item-content'); if (!c) return;
    var r = c.getBoundingClientRect(), prog = (innerHeight - r.top) / Math.max(1, r.height);
    var rn = document.querySelector('.tt-grid--rn'), rnVis = false;
    if (rn) { var q = rn.getBoundingClientRect(); rnVis = q.top < innerHeight && q.bottom > 0; }
    var want = prog > 0.7 && !rnVis;
    if (want && !bar) { var x = target(); if (!x) return; build(x); }
    if (!bar) return;
    if (want) bar.style.bottom = bottomAd() + 'px';
    if (want !== shown) { shown = want; bar.classList.toggle('is-on', want); }
  }
  var tick = false;
  window.addEventListener('scroll', function(){ if (tick) return; tick = true; requestAnimationFrame(function(){ tick = false; onScroll(); }); }, { passive: true });
})();

}catch(e){try{console.error("[tt footer] script 27 failed",e)}catch(_){}}
/* ---- TT FOR YOU 2026-12-18 START (owner: For You thread; installed by site-navigation thread) ---- */
try{

(function(){
if(window.TT_FY||/[?&]ttfy=off/.test(location.search))return;
var CFG={ttl:3*36e5,ver:2,home:['news-current-affairs','geopolitics','science-technology-1','film-summaries','history','true-crime']};
var SEC={'news-current-affairs':'News','uk-news':'UK News','geopolitics':'Geopolitics','business-money':'Business','sport':'Sport','celebrity':'Celebrity','health':'Health','science':'Science','science-technology-1':'AI & Tech','history':'History','true-crime':'True Crime','book-summary':'Books','film-summaries':'Film & TV'};
var NEWS={'news-current-affairs':1,'uk-news':1,'geopolitics':1,'business-money':1,'sport':1,'celebrity':1};
var store=null,persist=true;
try{localStorage.setItem('tt_fy_t','1');localStorage.removeItem('tt_fy_t');store=localStorage}catch(e){persist=false}
var mem={};
function get(k,d){try{var v=store?store.getItem(k):mem[k];return v?JSON.parse(v):d}catch(e){return d}}
function set(k,v){try{if(store)store.setItem(k,JSON.stringify(v));else mem[k]=JSON.stringify(v)}catch(e){persist=false;mem[k]=JSON.stringify(v)}}
function prefs(){var p=get('tt_fy_p',null)||{};p.follow=p.follow||[];p.hide=p.hide||[];p.off=!!p.off;p.hist=!!p.hist;return p}
function save(p){set('tt_fy_p',p)}
function path(u){try{return new URL(u,location.href).pathname.replace(/\/+$/,'')}catch(e){return u}}
var here=path(location.href);
function ga(n,o){try{if(window.gtag)gtag('event',n,o)}catch(e){}}
/* catalogue source: live Squarespace collection JSON (published items, canonical URLs, thumbnails), 20 newest per desk. Cached 3 h per desk. At most 2 network fetches per page view, strictly serial; any 429 starts a 15 min cool-down in which only cached copies are used. Last good copy is kept on failure. */
function mapItems(c,j){return (j.items||[]).filter(function(i){return i.fullUrl&&i.assetUrl&&i.title}).map(function(i){return{id:i.id,c:c,u:i.fullUrl,t:i.title,x:(i.excerpt||'').replace(/<[^>]+>/g,'').slice(0,100),g:(i.tags||[]).slice(0,5),p:i.publishOn,m:i.updatedOn,i:i.assetUrl}})}
function loadPool(secs,cap){var out=[],n=0;
 function one(k){if(k>=secs.length)return Promise.resolve(out);var c=secs[k],key='tt_fy_c_'+c,ch=get(key,null),fresh=ch&&ch.v===CFG.ver&&Date.now()-ch.t<CFG.ttl,cool=Date.now()<get('tt_fy_429',0);
  if(fresh||cool||n>=cap){if(ch&&ch.d)out=out.concat(ch.d);return one(k+1)}
  n++;return fetch('/'+c+'?format=json',{credentials:'omit'}).then(function(r){if(r.status===429){set('tt_fy_429',Date.now()+9e5);throw 0}if(!r.ok)throw 0;return r.json()}).then(function(j){var d=mapItems(c,j);set(key,{t:Date.now(),v:CFG.ver,d:d});out=out.concat(d)}).catch(function(){if(ch&&ch.d)out=out.concat(ch.d)}).then(function(){return one(k+1)})}
 return one(0)}
function days(ts){return Math.max(0,(Date.now()-ts)/864e5)}
function words(s){return (s||'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(function(w){return w.length>3})}
function sim(a,b){var A=words(a),B=words(b);if(!A.length||!B.length)return 0;var s={},n=0;A.forEach(function(w){s[w]=1});B.forEach(function(w){if(s[w])n++});return n/Math.min(A.length,B.length)}
/* 100-point model: topic 35, relation 25, timing 15, usefulness 15, variety 10; missing inputs are dropped and the rest renormalised */
var W={topic:35,rel:25,time:15,use:15,variety:10};
function score(it,ctx){var s=0,w=0,why='';
 if(ctx.hasFollow){var tf=0;if(ctx.fsec[it.c]){tf=1;why='Because you follow '+SEC[it.c]}else{(it.g||[]).some(function(t){if(ctx.ftag[t.toLowerCase()]){tf=1;why='Because you follow '+t;return true}})}s+=W.topic*tf;w+=W.topic}
 if(ctx.cur){var sh=0;(it.g||[]).forEach(function(t){if(ctx.curTags[t.toLowerCase()])sh++});var r=Math.min(1,sh/3)*0.7+(it.c===ctx.cur.c?0.3:0);s+=W.rel*r;w+=W.rel;if(!why&&r>0)why=sh?'Related to what you are reading':'More from '+SEC[it.c]}
 var age=days(it.p||0);s+=W.time*(NEWS[it.c]?Math.exp(-age/4):0.55);w+=W.time;
 s+=W.use*(0.4+(it.i?0.35:0)+((it.x||'').length>60?0.25:0));w+=W.use;
 s+=W.variety*(1-0.5*(ctx.cnt[it.c]||0));w+=W.variety;
 if(!why)why=NEWS[it.c]?'Latest in '+SEC[it.c]:'Worth reading in '+SEC[it.c];
 return{s:100*s/w,why:why}}
function pick(pool,ctx,n){var out=[],prefs_=ctx;ctx.cnt={};
 pool=pool.filter(function(it){var p=path(it.u);return p!==here&&!ctx.hide[it.id]&&!ctx.taken[p]&&!ctx.seen[p]&&it.i&&it.t});
 while(out.length<n&&pool.length){var best=null,bs=-1;var capped=pool.some(function(x){return(ctx.cnt[x.c]||0)<2});for(var k=0;k<pool.length;k++){if(capped&&(ctx.cnt[pool[k].c]||0)>=2)continue;var sc=score(pool[k],ctx);if(sc.s>bs){bs=sc.s;best={it:pool[k],why:sc.why,i:k}}}
  if(!best)break;pool.splice(best.i,1);
  if(out.some(function(o){return sim(o.it.t,best.it.t)>0.6}))continue; /* group multiple reports of one event */
  out.push(best);ctx.cnt[best.it.c]=(ctx.cnt[best.it.c]||0)+1}
 return out}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function render(host,picks,mode,p){
 var h='<h2>'+(mode==='article'?'Keep reading':'For you')+'</h2><div class="ttfy-grid" role="list">';
 picks.forEach(function(o,i){var it=o.it;h+='<div class="ttfy-card" role="listitem"><a class="ttfy-l" href="'+esc(it.u)+'" data-tt-m="foryou-'+mode+'" data-tt-p="'+(i+1)+'"><img loading="lazy" decoding="async" width="640" height="360" src="'+esc(it.i)+'?format=500w" alt=""><div class="ttfy-b"><p class="ttfy-r">'+esc(o.why)+'</p><p class="ttfy-t">'+esc(it.t)+'</p></div></a><button type="button" class="ttfy-x" data-hide="'+esc(it.id)+'" aria-label="Hide this story: '+esc(it.t)+'">×</button></div>'});
 h+='</div><div class="ttfy-ctl" role="group" aria-label="For You controls"><span>Follow:</span>';
 ['news-current-affairs','uk-news','geopolitics','business-money','science','science-technology-1','history','true-crime','book-summary','film-summaries'].forEach(function(c){h+='<button type="button" class="ttfy-chip" data-follow="'+c+'" aria-pressed="'+(p.follow.indexOf(c)>-1)+'">'+SEC[c]+'</button>'});
 h+='</div><div class="ttfy-ctl"><button type="button" data-act="reset">Reset</button><button type="button" data-act="off">Turn off For You</button><button type="button" data-act="hist" aria-pressed="'+p.hist+'">'+(p.hist?'Stop using my reading history':'Use my reading history on this device')+'</button></div>';
 h+='<p class="ttfy-note">'+(persist?'Your choices are saved on this device only. No account needed.':'Your browser blocks storage, so choices will not be remembered after you leave. Suggestions still follow the page you are on.')+'</p>';
 host.innerHTML=h}
function build(host,mode){
 var p=prefs();
 if(p.off){host.innerHTML='<h2>For you</h2><p class="ttfy-note">For You is off. <button type="button" data-act="on" class="ttfy-chip">Turn it back on</button></p>';wire(host,mode);return}
 var curSec=location.pathname.split('/')[1]||'',secs=(mode==='home'?CFG.home.slice():['news-current-affairs']);if(SEC[curSec])secs.unshift(curSec);p.follow.forEach(function(c){if(SEC[c])secs.push(c)});secs=secs.filter(function(c,i){return secs.indexOf(c)===i});
 loadPool(secs,2).then(function(rows){
  var seenId={},pool=[];rows.forEach(function(it){if(!seenId[it.id]){seenId[it.id]=1;pool.push(it)}});
  var cur=null,curTags={};if(mode==='article'){pool.some(function(it){if(path(it.u)===here){cur=it;return true}});
   if(!cur){var m=document.querySelector('meta[property="article:section"]')||null;cur={c:(location.pathname.split('/')[1]||''),g:[]}}
   (cur.g||[]).forEach(function(t){curTags[t.toLowerCase()]=1});
   [].forEach.call(document.querySelectorAll('.blog-item-tags a,a[rel=tag]'),function(a){curTags[a.textContent.trim().toLowerCase()]=1})}
  var taken={};(window.TT_TAKEN?[].concat(Array.isArray(window.TT_TAKEN)?window.TT_TAKEN:Object.keys(window.TT_TAKEN)):[]).forEach(function(u){taken[path(u)]=1});
  var seen={};if(p.hist){get('tt_fy_h',[]).forEach(function(h){if(Date.now()-h.t<864e5)seen[h.p]=1})}
  var fsec={},ftag={};p.follow.forEach(function(f){if(SEC[f])fsec[f]=1;else ftag[f.toLowerCase()]=1});
  var hide={};p.hide.forEach(function(i){hide[i]=1});
  var ctx={hasFollow:p.follow.length>0,fsec:fsec,ftag:ftag,cur:cur,curTags:curTags,taken:taken,seen:seen,hide:hide};
  var picks=pick(pool,ctx,mode==='article'?3:6);
  if(!picks.length){host.innerHTML='<h2>For you</h2><p class="ttfy-note">Nothing new to suggest right now. <a href="/explore">Explore all sections</a>.</p>';return}
  render(host,picks,mode,p);wire(host,mode);
  picks.forEach(function(o){(window.TT_TAKEN&&Array.isArray(window.TT_TAKEN))&&window.TT_TAKEN.push(o.it.u)});
  ga('tt_fy_impression',{mode:mode,items:picks.length})
 })}
function wire(host,mode){
 host.onclick=function(e){var t=e.target.closest?e.target.closest('button,a'):null;if(!t)return;var p=prefs();
  if(t.tagName==='A'&&t.getAttribute('data-tt-m')){ga('tt_reco_click',{module:t.getAttribute('data-tt-m'),position:t.getAttribute('data-tt-p')});return}
  if(t.dataset.hide){p.hide.push(t.dataset.hide);save(p);build(host,mode)}
  else if(t.dataset.follow){var i=p.follow.indexOf(t.dataset.follow);if(i>-1)p.follow.splice(i,1);else p.follow.push(t.dataset.follow);save(p);build(host,mode)}
  else if(t.dataset.act==='reset'){set('tt_fy_p',{});set('tt_fy_h',[]);build(host,mode)}
  else if(t.dataset.act==='off'){p.off=true;save(p);build(host,mode)}
  else if(t.dataset.act==='on'){p.off=false;save(p);build(host,mode)}
  else if(t.dataset.act==='hist'){p.hist=!p.hist;if(!p.hist)set('tt_fy_h',[]);save(p);build(host,mode)}}}
function mount(){var mode=(here===''||here==='/home')?'home':(document.querySelector('.blog-item-wrapper,.blog-item,article')&&here.split('/').length>2?'article':null);if(!mode)return;
 if(document.querySelector('[data-tt-foryou]'))return;
 var host=document.createElement('section');host.className='ttfy';host.setAttribute('data-tt-foryou',mode);host.setAttribute('aria-label','For You');
 var anchor=document.querySelector('.blog-item-wrapper,article');
 if(mode==='article'&&anchor&&anchor.parentNode){anchor.parentNode.insertBefore(host,anchor.nextSibling)}
 else{var m=document.querySelector('main,#page,#siteWrapper');if(!m)return;m.appendChild(host)}
 /* record reading history only with consent, after 20 s on the page */
 var p=prefs();if(p.hist&&mode==='article'){setTimeout(function(){var h=get('tt_fy_h',[]);h.push({p:here,t:Date.now()});set('tt_fy_h',h.slice(-50))},2e4)}
 var go=function(){build(host,mode)};
 if('IntersectionObserver' in window){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();go()}},{rootMargin:'2000px 0px'}).observe(host)}else go()} /* 18 Dec 2026: was 600px; start ~2 screens earlier so the block is built before the reader reaches it (avoids pushing the footer, CLS) */
window.TT_FY={build:build,mount:mount,score:score,pick:pick,version:'2026-12-18'};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();

}catch(e){try{console.error("[tt footer] script 28 failed",e)}catch(_){}}
