(function(){try{
var ot=document.querySelector('meta[property="og:type"]');if(!/^item-/.test(document.body.id||'')||!ot||ot.content!=='article')return;
var a=document.querySelector('article.blog-item,article.BlogItem,article');if(!a)return;
/* alt text fallback */
var t=(document.querySelector('h1')||{}).textContent||'';
[].forEach.call(document.images,function(i){if(!i.hasAttribute('alt')||!i.alt.trim()){var c=i.closest('figure');var cap=c&&c.querySelector('figcaption');i.alt=(cap&&cap.textContent.trim())||t.trim()}});
/* first article image loads eagerly */
var f=a.querySelector('img');if(f){f.loading='eager';f.fetchPriority='high'}
/* external links */
[].forEach.call(a.querySelectorAll('a[href^="http"]'),function(l){if(l.hostname.indexOf('taylortailored.co.uk')<0&&!/noopener/.test(l.rel))l.rel=(l.rel+' noopener').trim()});
/* reading progress */
var p=document.createElement('div');p.className='tt-progress';p.setAttribute('aria-hidden','true');document.body.appendChild(p);
/* next-story prompt: first internal link under a Next Reads heading */
var nx=null,endEl=null;[].some.call(a.querySelectorAll('h2,h3'),function(h){if(/next reads|more on|read next/i.test(h.textContent)){endEl=h;var n=h.nextElementSibling;for(var k=0;n&&k<4&&!nx;k++,n=n.nextElementSibling){nx=n.querySelector&&n.querySelector('a[href*="taylortailored.co.uk"],a[href^="/"]')||(n.tagName==='A'?n:null)}return !!nx}});
var box=null,dis=false;
if(nx&&innerWidth>=1024){box=document.createElement('div');box.className='tt-next';box.setAttribute('role','complementary');box.setAttribute('aria-label','Next story');
box.innerHTML='<small>Read next</small>';var l=document.createElement('a');l.href=nx.href;var hh=nx.querySelector('h1,h2,h3,h4,strong');l.textContent=(hh?hh.textContent:(nx.innerText||nx.textContent).split('\n').sort(function(x,y){return y.length-x.length})[0]).trim().slice(0,110);box.appendChild(l);
var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Dismiss');b.textContent='\u00d7';b.onclick=function(){dis=true;box.classList.remove('on')};box.appendChild(b);document.body.appendChild(box)}
var tk=0;function up(){var r=a.getBoundingClientRect(),end=endEl?endEl.getBoundingClientRect().top-r.top:r.height,h=end-innerHeight,s=Math.min(1,Math.max(0,-r.top/(h>0?h:1)));p.style.width=(s*100)+'%';if(box&&!dis)box.classList.toggle('on',s>.6&&s<.97);tk=0}
addEventListener('scroll',function(){if(!tk)tk=setTimeout(up,80)},{passive:true});up();
}catch(e){}})();
