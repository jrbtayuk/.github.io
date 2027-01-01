/* Taylor Tailored desk picks 2026-12-31a.
   Adds Editor's Picks, From the Archive and Continue Exploring to section pages.
   Reuses the section catalogue already embedded as #tta-data (no extra requests for ranking).
   Manual overrides: edit OVERRIDES below (slugs). Unavailable slugs are skipped automatically.
   Kill switch: add ?tt=off to the URL, or localStorage tt-desk-off=1. */
(function(){
if(window.__ttDesk)return;window.__ttDesk=1;
try{if(/[?&]tt=off/.test(location.search)||localStorage.getItem('tt-desk-off'))return}catch(e){}
var OVERRIDES={};            // e.g. {science:['slug-1','slug-2']}
var DESKS={
 'uk-news':['UK News','#b3261e'],'news-current-affairs':['World News','#0b5cab'],'geopolitics':['Geopolitics','#4b3a7a'],
 'business-money':['Business & Money','#2f6b3f'],'sport':['Sport','#c2410c'],'science':['Science','#0e7490'],'health':['Health','#0f766e'],
 'science-technology-1':['AI & Technology','#334155'],'history':['History','#8a5a12'],'true-crime':['True Crime','#7f1d1d'],
 'book-summary':['Books','#6b3f1d'],'film-summaries':['Film & TV','#9a1b4b'],'celebrity':['Celebrity','#a21caf']};
var path=location.pathname.replace(/^\/|\/$/g,'');
if(!DESKS[path]||location.search.indexOf('offset=')>-1&&0)return;
var data=null;try{data=JSON.parse(document.getElementById('tta-data').textContent)}catch(e){}
if(data)run(data);else fallback();
function fallback(){
 var ck='ttd-'+path,c;try{c=JSON.parse(sessionStorage.getItem(ck)||'null')}catch(e){}
 if(c&&Date.now()-c.t<36e5)return run(c.d);
 var acc=[],url='/'+path+'?format=json',n=0;
 (function next(){fetch(url,{credentials:'same-origin'}).then(function(r){return r.ok?r.json():Promise.reject()}).then(function(j){
  (j.items||[]).forEach(function(i){if(i.assetUrl&&i.title)acc.push([i.urlId,i.title,i.assetUrl,Number(i.addedOn).toString(36),'',(i.tags||[]).join('|')])});
  var pg=j.pagination;if(++n<3&&pg&&pg.nextPageUrl){url=pg.nextPageUrl.split('?')[0]+'?format=json&offset='+pg.nextPageOffset;setTimeout(next,450)}else{var d={cfg:{base:'/'+path},img:'',items:acc};try{sessionStorage.setItem(ck,JSON.stringify({t:Date.now(),d:d}))}catch(e){}run(d)}
 }).catch(function(){if(acc.length>11)run({cfg:{base:'/'+path},img:'',items:acc})})})()}
function run(data){
var items=data.items||[];if(items.length<12)return;
var base=data.cfg.base,img=data.img,now=Date.now(),DAY=864e5;
function ts(it){return parseInt(it[3],36)}
function href(it){return base+'/'+it[0]}
function pic(it){return it[2]?(it[2].indexOf('http')===0?it[2]:img+it[2])+'?format=750w':''}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var used={};
var EVER=/\b(explained|how|why|what|history|ending|truth|guide|science of|story of|who|inside)\b/i;
function score(it){var a=(now-ts(it))/DAY,s=0,t=it[1]||'';
 if(it[2])s+=2;if(EVER.test(t))s+=3;
 s+=Math.min((it[5]||'').split('|').length,5)*.4;
 if(a>=7&&a<=500)s+=2;if(a<2)s-=3;
 if(t.length>45&&t.length<110)s+=1;
 return s}
var byUrl={};items.forEach(function(i){byUrl[i[0]]=i});
function pick(n,filter,pool){var out=[];
 (OVERRIDES[path]||[]).forEach(function(s){var i=byUrl[s];if(i&&!used[href(i)]&&out.length<n){out.push(i);used[href(i)]=1}});
 var day=Math.floor(now/DAY);
 var c=(pool||items).filter(function(i){return i[2]&&!used[href(i)]&&filter(i)}).sort(function(a,b){return score(b)-score(a)}).slice(0,n*3);
 // daily rotation inside the strongest candidates so the block stays fresh
 var k=c.length;for(var j=0;j<n&&k;j++){var idx=(day+j*7)%c.length;var it=c.splice(idx,1)[0];if(!it)break;out.push(it);used[href(it)]=1;k--}
 return out.slice(0,n)}
var picks,arch,html;
function build(){
 used={};document.querySelectorAll('.tt-feature a[href], .tt-lead a[href]').forEach(function(a){used[a.getAttribute('href').replace(/[?#].*$/,'')]=1});
picks=pick(4,function(i){var a=(now-ts(i))/DAY;return a>=3});
arch=pick(4,function(i){return(now-ts(i))/DAY>=45});
if(picks.length<4)return false;
function card(it,big,kick){return '<a class="ttd__card'+(big?' ttd__card--big':'')+'" href="'+esc(href(it))+'"><img class="ttd__img" loading="lazy" decoding="async" width="750" height="'+(big?516:469)+'" src="'+esc(pic(it))+'" alt=""><p class="ttd__k">'+esc(kick)+'</p><h3 class="ttd__t">'+esc(it[1])+'</h3><p class="ttd__m">'+new Date(ts(it)).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})+'</p></a>'}
var d=DESKS[path];
html='<section class="ttd" style="--ttd-accent:'+d[1]+'" aria-labelledby="ttd-h1"><div class="ttd__wrap"><div class="ttd__head"><h2 class="ttd__h" id="ttd-h1">Editor\u2019s picks</h2><span class="ttd__note">Chosen for lasting value, not just date</span></div><div class="ttd__grid">'+
 picks.map(function(p,i){return card(p,i===0,d[0])}).slice(0,3).join('')+'</div></div></section>';
if(arch.length>=3)html+='<section class="ttd ttd--arch" style="--ttd-accent:'+d[1]+'" aria-labelledby="ttd-h2"><div class="ttd__wrap"><div class="ttd__head"><h2 class="ttd__h" id="ttd-h2">From the archive</h2><span class="ttd__note">Older reporting, still worth reading</span></div><div class="ttd__grid">'+arch.map(function(p){return card(p,0,d[0])}).join('')+'</div></div></section>';
var others=Object.keys(DESKS).filter(function(k){return k!==path}).sort(function(a,b){return (a.charCodeAt(0)+now/DAY|0)%7-(b.charCodeAt(0)+now/DAY|0)%7}).slice(0,8);
html+='<section class="ttd" style="--ttd-accent:'+d[1]+'" aria-labelledby="ttd-h3"><div class="ttd__wrap"><div class="ttd__head"><h2 class="ttd__h" id="ttd-h3">Continue exploring</h2></div><div class="ttd__more">'+others.map(function(k){return '<a class="ttd__chip" href="/'+k+'">'+esc(DESKS[k][0])+'<span aria-hidden="true">\u2192</span></a>'}).join('')+'</div></div></section>';
return true}
function mount(){
 if(!build())return false;
 var anchor=document.querySelector('.tt-feature');var host=document.createElement('div');host.id='ttd-root';host.innerHTML=html;
 if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(host,anchor.nextSibling);return true}
 var list=document.querySelector('.blog-list,.blog-basic-grid');if(list){var sec=list.closest('section')||list;sec.parentNode.insertBefore(host,sec);return true}
 return false}
function mountSoon(){var n=0,t=setInterval(function(){n++;if((document.querySelector('.tt-feature a[href], .tt-lead a[href]')&&n>2)||n>14){clearInterval(t);mount()}},300)}
if(document.getElementById('ttd-root'))return;mountSoon();
}
})();
