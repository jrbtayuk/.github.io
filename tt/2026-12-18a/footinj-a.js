/* Taylor Tailored footinj-a, moved from Squarespace sitewide footer code injection on 2026-12-18a. Edit here (repo jrbtayuk/.github.io), not in Squarespace. */
/* ---- TT Guide revenue 2026-12-14 start ---- */
try{

(function(){'use strict';
if(window.top!==window.self||! /^(www\.)?taylortailored\.co\.uk$/.test(location.hostname))return;
const doc=document,path=location.pathname.replace(/\/$/,''),kind=path.split('/')[1];
const make=(tag,cls,text)=>{const el=doc.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el};
function link(url,text,action){const a=make('a','',text);a.href=url;a.dataset.ttr=action;return a}
function nav(){for(const list of doc.querySelectorAll('.tt-gnav__menu,.tt-mnav__group ul')){
if(!list.querySelector('a[href="/explore"]'))continue;
for(const [url,label,key] of [['/recommended','Books & services','recommended'],['/work-with-us','Writing & AI training','commissions'],['/support','Support Taylor Tailored','support']]){
if(list.querySelector('a[href="'+url+'"]'))continue;
const li=make('li');li.append(link(url,label,'menu_'+key));list.append(li)}}}
const isGuide=/^\/(book-summary|film-summaries)\/[^/]+$/.test(path);
const paths=["/film-summaries/dead-water-bbc-four-lake-cast-surface-book","/film-summaries/dead-water-ending-explained-what-happened-to-the-missing-children-of-avalone","/film-summaries/8-months-channel-4-book-nina-weden-doktrinen","/book-summary/the-sixth-faction-summary-and-ending-explained","/book-summary/the-poison-daughter-summary-and-analysis-what-really-happens-to-harlow-and-henry","/book-summary/mad-mabel-summary-and-ending-explained-who-is-daphne-who-is-peter-and-what-happens-to-elsie","/book-summary/the-end-of-everything-by-m-john-harrison-what-happens-when-reality-begins-to-collapse","/book-summary/yesteryear-explained-the-tradwife-nightmare-that-turns-a-perfect-online-life-into-a-prison","/book-summary/the-end-of-everything-by-m-john-harrison-explained-what-washes-ashore-and-what-the-ending-means","/film-summaries/the-child-el-nino-netflix-true-story-ortuella-school-explosion","/book-summary/the-titans-curse-summary-and-ending-explained-what-happens-in-percy-jackson-season-3s-book","/book-summary/yesteryear-ending-explained-who-built-natalies-world-and-who-gets-the-last-word","/book-summary/partita-explained-barbara-kingsolvers-story-of-music-lost-love-and-second-chances","/film-summaries/rivals-season-2-ending-explained-finale-episode-12-tony-helen","/book-summary/the-last-king-of-faerie-what-to-remember-before-reading","/book-summary/american-hagwon-by-min-jin-lee-full-plot-summary-characters-themes-and-ending-explained","/book-summary/in-a-holidaze-summary-ending-and-what-netflix-changes","","/book-summary/the-bodyguard-by-katherine-center-summary-ending-explained-and-what-netflixs-guarding-stars-changes","/book-summary/the-calamity-club-explained-the-orphan-the-outcasts-and-the-southern-lie-that-had-to-burn","/book-summary/a-court-of-splintered-harmony-summary-and-ending-explained-what-happens-in-acotar-6","/book-summary/the-names-by-florence-knapp-full-plot-summary-characters-themes-and-meaning","","/book-summary/my-husbands-wife-summary-and-ending-explained-alice-feeneys-twisted-marriage-thriller","/book-summary/kin-summary-tayari-joness-devastating-novel-about-motherhood-friendship-and-the-family-blood-cannot-guarantee","/film-summaries/rivals-season-3-release-date-cast-and-what-the-books-reveal","/film-summaries/the-law-of-beasts-true-story-were-anna-and-agnieszka-real-people","/film-summaries/strike-the-running-grave-bbc-air-dates-cast-ending","/book-summary/do-elain-and-azriel-end-up-together-in-a-court-of-splintered-harmony","/book-summary/the-sixth-faction-summary-and-ending-explained-1","/book-summary/is-the-poison-daughter-a-standalone-sheila-masterson-books-in-order","/film-summaries/rivals-season-2-finale-explained-what-to-know-before-episode-12","/book-summary/do-you-need-to-read-divergent-before-the-sixth-faction","/book-summary/in-a-holidaze-netflix-book-ending-time-loop","/book-summary/the-good-daughter-explained-karin-slaughters-sisters-secrets-and-ending","/film-summaries/where-did-rivals-leave-everyone-the-season-2-part-1-ending-explained-before-part-2"],titles={"0":"Dead Water on BBC Four — the lake, the cast and the novel behind Avalone","1":"Finished Dead Water? What happened to the missing children of Avalone (spoilers)","2":"Which novel inspired Channel 4’s Swedish thriller 8 Months?","3":"The Sixth Faction — Tris’s choice and the ending explained (spoilers)","4":"The Poison Daughter — what really happens to Harlow and Henry (spoilers)","5":"Mad Mabel — what became of Elsie, Daphne and Peter? (spoilers)","6":"The End of Everything — the story behind M. John Harrison’s shifting coastline","7":"Yesteryear — Natalie’s full story, from the first cracks to the final twist (spoilers)","8":"The End of Everything — what washes ashore and what the ending means (spoilers)","9":"The real events in Ortuella behind Netflix’s The Child","11":"Yesteryear — who built Natalie’s world and who gets the last word? (spoilers)","12":"Partita — how Barbara Kingsolver brings music and lost love together","13":"Rivals series two — the exposé, the proposal and the finale explained (spoilers)","14":"The Last King of Faerie — which Holly Black books should you read first?","15":"American Hagwon — the family at the heart of Min Jin Lee’s novel","16":"In a Holidaze — how the novel ends and what Netflix changes (spoilers)","18":"The Bodyguard — what Netflix changed for Guarding Stars (spoilers)","19":"The Calamity Club — the girls at the heart of a Southern secret","20":"A Court of Splintered Harmony — the complete story and ending (spoilers)","21":"The Names — how choosing one name creates three different lives","23":"My Husband’s Wife — how Alice Feeney built the mystery at Spyglass (spoilers)","24":"Kin — the two girls who became each other’s family","25":"Rivals series three — what Disney+ has confirmed and what the books suggest","26":"The Law of Beasts — were Anna and Agnieszka real people?","27":"Strike on BBC One — the book behind The Running Grave","28":"Do Elain and Azriel end up together in A Court of Splintered Harmony? (spoilers)","30":"Is The Poison Daughter a standalone? The editions and reading order explained","32":"Should you read Divergent before The Sixth Faction?","33":"In a Holidaze — the Christmas wish behind the time loop (spoilers)","34":"The Good Daughter — the secrets that divide Karin Slaughter’s sisters (spoilers)"},to={"0":1,"1":0,"2":0,"3":32,"4":30,"5":23,"6":8,"7":11,"8":6,"9":26,"10":14,"11":7,"12":21,"13":25,"15":24,"16":33,"18":16,"19":24,"20":28,"21":12,"23":5,"24":19,"25":13,"26":9,"27":0,"28":20,"29":32,"30":4,"31":13,"32":3,"33":16,"34":23,"35":13},i=paths.indexOf(path),j=to[i];
function offer(root){if(root.querySelector('.ttr-buy'))return;
let top=root.querySelector('p.tt-aff-top');const source=root.querySelector('div.tt-aff');
const amazon='a[rel~="sponsored"][href^="https://www.amazon.co.uk/"]';
if(!top&&source&&!source.querySelector('iframe,img,button,form')&&source.querySelector(amazon+' em')&&/^Read the book/i.test(source.textContent.trim())){
const first=source.querySelector(amazon),title=first.querySelector('em');
if(!title||!first.href.includes('tag=taylortailore-21')||!/^Find |^Get /i.test(first.textContent.trim()))return;
const hh=Array.from(root.querySelectorAll(':scope > h2'));const h=hh.find(x=>/which book|based on|which novel|book behind|what book/i.test(x.textContent));
const place=h&&h.nextElementSibling&&h.nextElementSibling.matches('p')?h.nextElementSibling: null;
if(place&&kind==='film-summaries'&&source.querySelectorAll('a').length===1){place.after(source);first.dataset.ttr='adaptation_book';source.classList.add('ttr-buy');source.prepend(make('span','ttr-disclose','Ad · Amazon affiliate link'));first.classList.add('ttr-store');first.style.display='inline-block';return}}
if(!top&&i===1&&!root.querySelector(amazon)){
const target=root.querySelectorAll(':scope > h2')[5];if(!target)return;
const box=make('div','ttr-buy'),a=link('https://www.amazon.co.uk/s?k=Surface+Olivier+Norek&i=stripbooks&tag=taylortailore-21','Find Surface on Amazon UK','adaptation_book');a.className='ttr-store';a.rel='sponsored noopener';a.target='_blank';box.append(make('span','ttr-disclose','Ad · As an Amazon Associate, Taylor Tailored earns from qualifying purchases.'),make('span','ttr-book','The novel behind Dead Water — Surface by Olivier Norek'),a);target.before(box);return}
if(!top||top.querySelector('iframe,button,img,form'))return;
const primary=top.querySelector(amazon),alt=top.querySelector('a[rel~="sponsored"][href^="https://uk.bookshop.org/a/"]');
if(!primary||!primary.href.includes('tag=taylortailore-21')||!primary.querySelector('em')||top.querySelectorAll('a').length!==(alt?2:1)||!/^Get .+ on Amazon UK$/i.test(primary.textContent.trim())||!top.textContent.toLowerCase().includes('affiliate'))return;
const title=primary.textContent.trim().replace(/^Get /i,'').replace(/ on Amazon UK$/i,'');
if(!title||title.length>155)return;
const ad=make('span','ttr-disclose','Ad · Affiliate links. As an Amazon Associate, Taylor Tailored earns from qualifying purchases.');
primary.textContent='Find on Amazon UK';primary.classList.add('ttr-store');primary.dataset.ttr='amazon_uk';primary.setAttribute('aria-label','Find '+title+' on Amazon UK');top.classList.add('ttr-buy');top.replaceChildren(ad,make('span','ttr-book',title),primary);
if(alt){alt.textContent='Bookshop.org UK';alt.classList.add('ttr-store','ttr-alt');alt.dataset.ttr='bookshop_uk';alt.setAttribute('aria-label','Find '+title+' on Bookshop.org UK');top.append(alt)}}
function pair(root){if(!paths[j]||!titles[j]||root.querySelector('.ttr-pair'))return;
const target=paths[j];const direct=[...root.querySelectorAll(':scope > p a')].find(a=>a.origin===location.origin&&a.pathname===target);
if(direct){direct.dataset.ttr='companion';if(direct.parentElement.tagName==='P'&&/^Related:\s*$/i.test(direct.parentElement.textContent.replace(direct.textContent,'').trim())&&direct.parentElement.querySelectorAll('a').length===1){direct.parentElement.classList.add('ttr-pair');direct.parentElement.replaceChildren(direct);direct.textContent=titles[j];direct.prepend(make('small','','Read next →'))}return}
const slot=root.querySelector(':scope > .tt-inline');if(!slot&&doc.readyState!=='complete')return;const heading=root.querySelectorAll(':scope > h2')[2];if(!slot&&!heading)return;
if(slot&&slot.querySelector('iframe,form,button'))return;
const box=make('aside','ttr-pair'),a=link(target,titles[j],'companion');a.prepend(make('small','','Read next →'));box.append(a);if(slot)slot.replaceWith(box);else heading.before(box)}
function support(root){if(root.querySelector('.ttr-give,a[href="/support"]'))return;
const after=root.querySelector(':scope > .tt-sources')||root.querySelector(':scope > .tt-rn');if(!after)return;
const box=make('div','ttr-give');box.append('Did this guide help? ',link('/support','Support independent writing →','guide_support'));after.after(box)}
function hub(){const bar=doc.querySelector('.tte-bar .tte-r2');
if(bar&&bar.querySelector('a[href="/book-summary"]')){
for(const [url,title,key] of [['/work-with-us','Work with us','commissions'],['/support','Support','support']]){if(!bar.querySelector('a[href="'+url+'"]')){const a=link(url,title,'bar_'+key);a.className='tte-chip';if(path===url)a.setAttribute('aria-current','page');bar.append(a)}}}
if(path!=='/book-summary'&&path!=='/film-summaries')return;
const list=doc.querySelector('main .tt-browse__list');if(list&&!list.querySelector('a[href="/recommended"]')){const el=make('li');el.append(link('/recommended',path==='/book-summary'?'Book recommendations':'Viewing recommendations','archive_picks'));const last=list.querySelector('.tt-browse__all');if(last)last.before(el);else list.append(el)}}
function refresh(){nav();hub();if(!isGuide)return;const root=doc.querySelector('article .sqs-html-content');if(!root||!root.querySelector('h2'))return;offer(root);pair(root);support(root)}
function boot(){refresh();[650,2200,5200].forEach(ms=>setTimeout(refresh,ms));doc.addEventListener('click',function(e){const a=e.target.closest&&e.target.closest('a[data-ttr]');if(!a||!e.isTrusted||typeof window.gtag!=='function'||!/(?:^|;\s*)ss_performanceCookiesAllowed=true(?:;|$)/.test(doc.cookie))return;window.gtag('event','tt_reader_click',{tt_action:a.dataset.ttr,tt_section:isGuide?kind:'site',transport_type:'beacon'})},true)}
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();

}catch(e){try{console.error("[tt footinj-a] script 1 failed",e)}catch(_){}}
/* ---- Temporary cleanup for the exact broken text output ---- */
try{

(() => {
  'use strict';

  if (window.__ttBrokenTextCleanupInstalled) return;
  window.__ttBrokenTextCleanupInstalled = true;

  const unwantedText = '[object HTMLDivElement]';
  const contentSelector =
    '.blog-item-wrapper, article, .sqs-html-content';

  const excludedSelector =
    'script, style, noscript, textarea, input, select, ' +
    'pre, code, [contenteditable]';

  function cleanTextNode(node) {
    if (!node.isConnected) return;
    if ((node.nodeValue || '').trim() !== unwantedText) return;

    const parent = node.parentElement;

    if (!parent) return;
    if (!parent.closest(contentSelector)) return;
    if (parent.closest(excludedSelector)) return;

    // Preserve the parent element and any attached functionality.
    node.remove();
  }

  function scan(root) {
    if (!root || !root.isConnected) return;

    if (root.nodeType === Node.TEXT_NODE) {
      cleanTextNode(root);
      return;
    }

    if (root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.closest(excludedSelector)) return;

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          return (node.nodeValue || '').trim() === unwantedText
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT;
        }
      }
    );

    const matches = [];

    while (walker.nextNode()) {
      matches.push(walker.currentNode);
    }

    matches.forEach(cleanTextNode);
  }

  function start() {
    if (!document.body) return;

    scan(document.body);

    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'characterData') {
          cleanTextNode(record.target);
        } else {
          record.addedNodes.forEach(scan);
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, {
      once: true
    });
  } else {
    start();
  }
})();

}catch(e){try{console.error("[tt footinj-a] script 2 failed",e)}catch(_){}}
/* ---- TT ARTICLE SIDEKICK (2 Dec 2026). Extends the TT ARTICLE EXTRAS rail on article pages in the nine sections.
     Rollbac ---- */
try{

(function(){
  var B=document.body;
  if(!B||B.getAttribute('data-tt-sk')||!/\bview-item\b/.test(B.className)) return;
  var SEC={'book-summary':'Books','film-summaries':'Film & TV','true-crime':'True Crime','science':'Science','science-technology-1':'AI & Technology','history':'History','news-current-affairs':'World News','geopolitics':'Geopolitics','uk-news':'UK News'};
  var REL={'book-summary':['film-summaries','history'],'film-summaries':['book-summary','true-crime'],'true-crime':['history','news-current-affairs'],'science':['science-technology-1','history'],'science-technology-1':['science','geopolitics'],'history':['true-crime','geopolitics'],'news-current-affairs':['geopolitics','uk-news'],'geopolitics':['news-current-affairs','history'],'uk-news':['news-current-affairs','geopolitics']};
  var slug=location.pathname.split('/')[1], root=document.querySelector('.blog-item-content');
  if(!SEC[slug]||!root) return;
  B.setAttribute('data-tt-sk','1');
  var INTERNAL=/^(desk lead|desk pick|homepage lead|homepage explainer|trending|editor'?s pick)$/i;
  var GENERIC=/^(book summar(y|ies)|endings? explained|film summar(y|ies)|film and tv|tv|television|films?|movies?|cinema|true crime|news|uk news|world news|breaking( news)?|analysis|explainers?|explained|geopolitics|science|technology|tech|history|books?|book vs (film|screen|show|tv)|books in order|reading order|fiction|thrillers?|horror|romance|fantasy|sci-?fi|science fiction|non-?fiction|documentar(y|ies)|reviews?|summar(y|ies)|spoilers?|uk|us|usa|britain|england|ai|politics|true stor(y|ies)|based on a true story|ending|plot summary|novels?|tv series|series|drama|crime|mystery|podcast|young adult|ya|world|(season|series|part|episode|book) \d+|\d{4}|book endings|film endings|netflix|prime video|bbc|itvx?|channel 4|disney\+?|apple tv\+?|hbo|max|sky|paramount\+?)$/i;
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function lc(s){return String(s||'').toLowerCase()}
  function sget(k){try{return JSON.parse(sessionStorage.getItem(k)||'null')}catch(e){return null}}
  function sset(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  function pathOf(u){try{var x=new URL(u,location.href);if(!/(^|\.)taylortailored\.co\.uk$/i.test(x.hostname)&&x.hostname!==location.hostname)return '';return x.pathname.replace(/\/+$/,'')||'/'}catch(e){return ''}}
  function isArticle(p){return !!SEC[String(p).split('/')[1]]&&String(p).split('/').length===3}
  var HERE=pathOf((document.querySelector('link[rel="canonical"]')||{}).href||location.href);
  var REDUCE=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EXCL='.tt-rn,.tt-sources,.tt-guide,.tt-feed,.tt-series,.tt-inline,.tt-rail,.tt-toc';
  var words=0;
  [].forEach.call(root.querySelectorAll('p'),function(p){if(p.closest(EXCL)||p.closest('figure'))return;var n=(p.textContent||'').trim().split(/\s+/).length;if(n>3)words+=n});
  var heads=[];
  function collectHeads(){
    heads=[].filter.call(root.querySelectorAll('h2'),function(h){return !h.closest(EXCL)&&!/^(sources|read next|next reads?|keep reading)$/i.test((h.textContent||'').trim())});
    heads.forEach(function(h,i){if(!h.id)h.id='tt-s'+(i+1)});
  }
  collectHeads();
  var bar=document.createElement('div');bar.className='tt-prog';bar.setAttribute('aria-hidden','true');bar.hidden=true;bar.innerHTML='<span></span>';B.appendChild(bar);
  var pfill=bar.firstChild,tpct=null,tleft=null,ttrack=null,tlinks=[],active=-1,tick=false,lastP=-1;
  function span(){var rn=document.querySelector('.tt-rn'),y=window.pageYOffset,a=root.getBoundingClientRect().top+y,b=(rn?rn.getBoundingClientRect().top:root.getBoundingClientRect().bottom)+y;return [a,b]}
  function frame(){
    tick=false;
    var s=span(),vh=window.innerHeight||800,y=window.pageYOffset,len=s[1]-s[0];
    if(len<vh*2){bar.hidden=true}else bar.hidden=false;
    var p=Math.max(0,Math.min(1,(y+vh*0.6-s[0])/Math.max(1,len)));
    pfill.style.transform='scaleX('+p.toFixed(4)+')';
    if(tpct&&Math.abs(p-lastP)>0.004){
      lastP=p;tpct.textContent=Math.round(p*100)+'% read';
      var m=Math.max(0,Math.ceil(words*(1-p)/230));tleft.textContent=p>=0.98?'· finished':'· '+(m<1?'<1':m)+' min left';
      ttrack.firstChild.style.transform='scaleX('+p.toFixed(4)+')';
    }
    if(tlinks.length){
      var cur=-1;
      for(var i=0;i<heads.length;i++){if(heads[i].getBoundingClientRect().top<=vh*0.35)cur=i;else break}
      if(cur!==active){
        active=cur;
        tlinks.forEach(function(a,k){var on=k===cur;if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');a.parentNode.classList.toggle('is-on',on)});
        var a=tlinks[cur],ul=a&&a.parentNode.parentNode;
        if(a&&ul&&ul.scrollHeight>ul.clientHeight){ul.scrollTop=Math.max(0,a.parentNode.offsetTop-ul.clientHeight/3)}
      }
    }
  }
  function onScroll(){
    if(tick)return;tick=true;
    var done=false;function run(){if(done)return;done=true;frame()}
    if(window.requestAnimationFrame)window.requestAnimationFrame(run);
    setTimeout(run,120);
  }
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll);
  frame();
  function compact(it){
    if(!it||!it.fullUrl||!it.title||!it.assetUrl||(it.contentType&&!/^image\//i.test(it.contentType)))return null;
    var f=it.mediaFocalPoint;
    return {u:pathOf(it.fullUrl),t:it.title,i:it.assetUrl,f:f?Math.round(f.x*100)+'% '+Math.round(f.y*100)+'%':'',g:it.tags||[],d:it.publishOn||0};
  }
  var MEM={};
  function list(path){
    if(MEM[path])return MEM[path];
    var key='ttsk1:'+path,c=sget(key);
    if(c&&c.ts&&Date.now()-c.ts<1800000)return (MEM[path]=Promise.resolve(c.items));
    return (MEM[path]=fetch(path+'?format=json',{credentials:'same-origin'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()}).then(function(j){var items=(j.items||[]).map(compact).filter(Boolean);sset(key,{ts:Date.now(),items:items});return items}).catch(function(){return []}));
  }
  function shownSet(){
    var s={};s[HERE]=1;
    (sget('ttread')||[]).forEach(function(p){s[p]=1});
    [].forEach.call(document.querySelectorAll('.tt-rn a[href],.tt-inline a[href],#itemPagination a[href],.tt-series a[href],.tt-guide a[href],.tt-rail a[href],.blog-item-content a[href]'),function(a){s[pathOf(a.getAttribute('href'))]=1});
    var T=window.TT_TAKEN||{};for(var k in T)s[k]=1;
    return s;
  }
  function when(ms){try{var d=new Date(ms);if(!ms||isNaN(d))return '';return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Europe/London'})}catch(e){return ''}}
  function row(it,k,key,kick){
    return '<li><a class="tt-rail__a" href="'+esc(it.u)+'" data-tt-m="'+key+'" data-tt-p="'+(k+1)+'"><span class="tt-rail__media"><img src="'+esc(it.i)+'?format=300w" alt="" loading="lazy" decoding="async"'+(it.f?' style="object-position:'+it.f+'"':'')+'></span><span class="tt-rail__body"><span class="tt-rail__k">'+esc(kick)+'</span><span class="tt-rail__t">'+esc(it.t)+'</span></span></a></li>';
  }
  function mod(title,items,key,kickFn,prio){
    var s=document.createElement('section');s.className='tt-sk-mod';s.setAttribute('data-prio',prio);s.setAttribute('aria-label',title);
    s.innerHTML='<p class="tt-rail__h tt-rail__h--sub">'+esc(title)+'</p><ol class="tt-rail__list">'+items.map(function(it,k){return row(it,k,key,kickFn(it))}).join('')+'</ol>';
    window.TT_TAKEN=window.TT_TAKEN||{};items.forEach(function(it){window.TT_TAKEN[it.u]=1});
    return s;
  }
  function enhance(rail){
    if(rail.getAttribute('data-tt-sk'))return;
    rail.setAttribute('data-tt-sk','1');rail.classList.add('tt-side');
    var inn=rail.querySelector('.tt-rail__in'),sub=inn&&inn.querySelector('.tt-rail__h--sub');
    if(!inn)return;
    var mods=document.createElement('div');mods.className='tt-sk-mods';
    inn.appendChild(mods); /* 18 Dec 2026: was inserted before the sub list; appending at the end means modules that arrive late never push the rail list down (CLS) */
    var tagEls=[].map.call(document.querySelectorAll('.blog-meta-item--tags a.blog-item-tag'),function(a){return a.textContent.trim()});
    var skip={};[].forEach.call(rail.querySelectorAll('.tt-rail__chips a'),function(a){skip[lc(a.textContent)]=1});
    var ents=tagEls.filter(function(t){return t&&t.length<=40&&!/^[a-z ]{3,12}:/i.test(t)&&!INTERNAL.test(t)&&!GENERIC.test(t)&&!skip[lc(t)]});
    var mine={};ents.forEach(function(t){mine[lc(t)]=1});
    function entityMod(){
      var tags=ents.slice(0,3),i=0;
      function next(){
        if(i>=tags.length)return Promise.resolve(null);
        var t=tags[i++];
        return list('/'+slug+'/tag/'+encodeURIComponent(t).replace(/%20/g,'+')).then(function(items){
          var sh=shownSet(),pick=items.filter(function(it){return it.u&&isArticle(it.u)&&!sh[it.u]}).slice(0,3);
          if(!pick.length)return next();
          return mod('More on '+t,pick,'rail_more',function(it){return when(it.d)||SEC[slug]},2);
        });
      }
      return next();
    }
    function crossMod(){
      return Promise.all(REL[slug].map(function(d){return list('/'+d)})).then(function(res){
        var sh=shownSet(),picks=[];
        res.forEach(function(items){
          var best=null,bs=-1e9;
          items.forEach(function(it,idx){
            if(!it.u||!isArticle(it.u)||sh[it.u])return;
            var sc=-idx*0.05;(it.g||[]).forEach(function(t){if(mine[lc(t)])sc+=10});
            if(sc>bs){bs=sc;best=it}
          });
          if(best){picks.push(best);sh[best.u]=1}
        });
        return picks.length?mod('Across Taylor Tailored',picks,'rail_cross',function(it){return SEC[it.u.split('/')[1]]},1):null;
      });
    }
    function promo(){
      var L=document.querySelector('.tt-listen'),lh=L&&L.getAttribute('href'),s=document.createElement('section');
      s.className='tt-sk-mod';s.setAttribute('data-prio','3');s.setAttribute('aria-label','Taylor Tailored Weekly');
      s.innerHTML='<p class="tt-rail__h tt-rail__h--sub">Taylor Tailored Weekly</p><p class="tt-sk-t">Three stories worth understanding and one recommendation for your weekend, free every Friday.</p><a class="tt-sk-btn" href="/newsletter" data-tt-m="rail_weekly" data-tt-p="1">Subscribe free</a>'+(lh?'<a class="tt-sk-l" href="'+esc(lh)+'" target="_blank" rel="noopener" data-tt-m="rail_listen" data-tt-p="1">Listen to the podcast</a>':'');
      return s;
    }
    var trail=null;
    if(heads.length>=4){
      trail=document.createElement('div');trail.className='tt-trail';
      var nav=document.createElement('nav');nav.className='tt-toc';nav.setAttribute('aria-label','In this article');
      nav.innerHTML='<p class="tt-rail__h">In this article</p><div class="tt-toc__meter"><span class="tt-toc__pct">0% read</span> <span class="tt-toc__left"></span><i class="tt-toc__track"><b></b></i></div><ol class="tt-toc__list">'+heads.map(function(h,k){return '<li><a href="#'+esc(h.id)+'" data-tt-m="rail_toc" data-tt-p="'+(k+1)+'">'+esc((h.textContent||'').trim())+'</a></li>'}).join('')+'</ol>'+(document.querySelector('.tt-rn')?'<a class="tt-toc__go" href="#tt-rn-h" data-tt-m="rail_toc" data-tt-p="0">Jump to Read next</a>':'');
      trail.appendChild(nav);rail.appendChild(trail);
      tpct=nav.querySelector('.tt-toc__pct');tleft=nav.querySelector('.tt-toc__left');ttrack=nav.querySelector('.tt-toc__track');
      tlinks=[].slice.call(nav.querySelectorAll('.tt-toc__list a'));
      nav.addEventListener('click',function(e){
        var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
        var t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;
        e.preventDefault();t.scrollIntoView({behavior:REDUCE?'auto':'smooth',block:'start'});
        try{history.replaceState(null,'',a.getAttribute('href'))}catch(x){}
        if(!t.hasAttribute('tabindex'))t.setAttribute('tabindex','-1');t.focus({preventScroll:true});
      });
      lastP=-1;active=-2;frame();
    }
    function layout(){
      if(rail.hidden)return;
      var sigB=[].map.call(mods.children,function(m){return m.hidden?1:0}).join('')+(trail&&trail.hidden?1:0); /* TT CLS FIX 2026-12-05 */
      var wrap=rail.parentNode,room=wrap.getBoundingClientRect().height-(parseFloat(rail.style.top)||0);
      var ms=[].slice.call(mods.children);ms.forEach(function(m){m.hidden=false});
      var order=ms.slice().sort(function(a,b){return (+a.getAttribute('data-prio'))-(+b.getAttribute('data-prio'))});
      /* TT PERF 2026-12-10: measure once, then calculate (was one forced layout per hidden module) */
      var hNow=inn.getBoundingClientRect().height;
      if(hNow>room-8){var gap=parseFloat(getComputedStyle(inn).rowGap)||0;var hs=order.map(function(m){var cs=getComputedStyle(m);return m.getBoundingClientRect().height+(parseFloat(cs.marginTop)||0)+(parseFloat(cs.marginBottom)||0)+gap});
        for(var i=0;i<order.length&&hNow>room-8;i++){order[i].hidden=true;hNow-=hs[i];}
        hNow=inn.getBoundingClientRect().height;
        for(;i<order.length&&hNow>room-8;i++){order[i].hidden=true;hNow=inn.getBoundingClientRect().height;}}
      if(trail)trail.hidden=(room-hNow)<300;
      var sigA=[].map.call(mods.children,function(m){return m.hidden?1:0}).join('')+(trail&&trail.hidden?1:0);
      if(sigA!==sigB){rail.style.visibility='hidden';setTimeout(function(){requestAnimationFrame(function(){requestAnimationFrame(function(){rail.style.visibility=''})})},0)}
    }
    var lt;function relayout(){clearTimeout(lt);lt=setTimeout(layout,320)}
    new MutationObserver(function(){if(!rail.hidden)relayout()}).observe(rail,{attributes:true,attributeFilter:['hidden','style']});
    window.addEventListener('resize',relayout);window.addEventListener('load',relayout);setTimeout(relayout,4000);
    entityMod().then(function(m1){return crossMod().then(function(m2){return [m1,m2,promo()]})}).then(function(ms){
      ms.forEach(function(m){if(m)mods.appendChild(m)});layout();
    });
  }
  var tries=0,iv=setInterval(function(){
    var rail=document.querySelector('aside.tt-rail');
    if(++tries>80){clearInterval(iv);return}
    if(!rail||rail.hidden||!rail.getAttribute('data-filled'))return;
    var l=rail.querySelector('.tt-rail__list');
    if(l&&!l.querySelector('a.tt-rail__a')&&tries<32)return;
    clearInterval(iv);enhance(rail);
  },250);
})();

}catch(e){try{console.error("[tt footinj-a] script 3 failed",e)}catch(_){}}
