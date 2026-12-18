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
/* catalogue source: the live Squarespace collection JSON (published items only, canonical URLs, thumbnails); 20 newest per desk, cached 3 h per desk, last good copy kept on failure */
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
 if('IntersectionObserver' in window){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){o.disconnect();go()}},{rootMargin:'600px'}).observe(host)}else go()}
window.TT_FY={build:build,mount:mount,score:score,pick:pick,version:'2026-12-18'};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
