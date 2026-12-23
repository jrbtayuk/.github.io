(function(){
var ot=document.querySelector('meta[property="og:type"]');
if(!/^item-/.test(document.body.id||'')||!ot||ot.content!=='article')return;
var a=document.querySelector('article.blog-item,article.BlogItem,article');if(!a)return;
try{
var t=(document.querySelector('h1')||{}).textContent||'';
[].forEach.call(document.images,function(i){if(!i.hasAttribute('alt')||!i.alt.trim()){var c=i.closest('figure');var cap=c&&c.querySelector('figcaption');i.alt=(cap&&cap.textContent.trim())||t.trim()}});
var f=a.querySelector('img');if(f){f.loading='eager';f.fetchPriority='high'}
[].forEach.call(a.querySelectorAll('a[href^="http"]'),function(l){if(l.hostname.indexOf('taylortailored.co.uk')<0&&!/noopener/.test(l.rel))l.rel=(l.rel+' noopener').trim()});
}catch(e){}
var p=document.createElement('div');p.className='tt-progress';p.setAttribute('aria-hidden','true');document.body.appendChild(p);
var nx=null,endEl=null,box=null,dis=false,tk=0;
function label(n){var hh=n.querySelector('h1,h2,h3,h4,strong');return(hh?hh.textContent:(n.innerText||n.textContent).split('\n').sort(function(x,y){return y.length-x.length})[0]).trim().slice(0,110)}
function readTime(){try{var body=a.querySelector('.sqs-html-content,.blog-item-content,.entry-content')||a;var ps=[].filter.call(body.querySelectorAll('p'),function(x){return x.textContent.trim().length>80&&!x.closest('.tt-next,.tt-ux-nx')});var w=ps.reduce(function(n,x){return n+x.textContent.trim().split(/\s+/).length},0);var h1=document.querySelector('h1');
if(h1&&w>200&&!document.querySelector('.tt-ux-rt')){var r=document.createElement('p');r.className='tt-ux-rt';r.textContent=Math.max(1,Math.round(w/230))+' min read';h1.insertAdjacentElement('afterend',r)}return ps}catch(e){return[]}}
function findNext(){nx=null;[].some.call(a.querySelectorAll('h2,h3'),function(h){if(/next reads|more on|read next/i.test(h.textContent)){endEl=h;var n=h.nextElementSibling;for(var k=0;n&&k<4&&!nx;k++,n=n.nextElementSibling){nx=[].filter.call(n.tagName==='A'?[n]:(n.querySelectorAll?n.querySelectorAll('a[href]'):[]),function(x){return x.hostname===location.hostname.replace(/^/,'')&&x.pathname.split('/').filter(Boolean).length>=2&&x.pathname!==location.pathname})[0]||null}return!!nx}});return nx}
function build(){
var ps=readTime();if(!findNext()||box||document.querySelector('.tt-ux-nx'))return!!nx;
if(innerWidth>=1024){box=document.createElement('div');box.className='tt-next';box.setAttribute('role','complementary');box.setAttribute('aria-label','Next story');box.innerHTML='<small>Read next</small>';var l=document.createElement('a');l.href=nx.href;l.textContent=label(nx);box.appendChild(l);var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Dismiss');b.textContent='\u00d7';b.onclick=function(){dis=true;box.classList.remove('on')};box.appendChild(b);document.body.appendChild(box)}
else if(ps.length>8){var at=ps[Math.floor(ps.length*0.55)];var c=document.createElement('aside');c.className='tt-ux-nx';c.setAttribute('aria-label','Next story');var lb=document.createElement('small');lb.textContent='Keep reading';var la=document.createElement('a');la.href=nx.href;la.textContent=label(nx);c.appendChild(lb);c.appendChild(la);at.insertAdjacentElement('afterend',c)}
return true}
function up(){var r=a.getBoundingClientRect(),end=endEl?endEl.getBoundingClientRect().top-r.top:r.height,h=end-innerHeight,s=Math.min(1,Math.max(0,-r.top/(h>0?h:1)));p.style.width=(s*100)+'%';if(box&&!dis)box.classList.toggle('on',s>.6&&s<.97);tk=0}
addEventListener('scroll',function(){if(!tk)tk=setTimeout(up,80)},{passive:true});
var tries=0;(function go(){try{var ok=build();up();if(!ok&&tries++<15)setTimeout(go,1500)}catch(e){}})();

/* drop our read-time line if the site already shows one */
setTimeout(function(){try{var m=document.querySelector('.tt-ux-rt');if(!m)return;var dup=[].some.call(document.querySelectorAll('article *'),function(e){return e!==m&&!e.children.length&&/^\s*\d+ min read\s*$/i.test(e.textContent)});if(dup)m.remove()}catch(e){}},3500);
})();
