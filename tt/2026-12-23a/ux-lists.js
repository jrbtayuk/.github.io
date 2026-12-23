(function(){try{
/* Section/list pages: one H1 per page, alt text on story thumbnails (accessibility + SEO) */
if(document.querySelector('article.blog-item,article.BlogItem'))return;
function fix(){
var h1=[].slice.call(document.querySelectorAll('h1'));
h1.forEach(function(h,i){if(i>0&&!h.hasAttribute('data-tt-h')){h.setAttribute('role','heading');h.setAttribute('aria-level','2');h.setAttribute('data-tt-h','1')}});
[].forEach.call(document.images,function(img){
if(img.hasAttribute('alt')&&img.alt.trim())return;
var it=img.closest('article,.blog-basic-grid--container,.summary-item,.list-item,li,a');
var h=it&&it.querySelector('h1,h2,h3,h4,.summary-title,.blog-title');
var t=(h&&h.textContent.trim())||(img.closest('a')&&img.closest('a').getAttribute('aria-label'));
if(t)img.alt=t.slice(0,125)});
}
fix();var n=0,mo=new MutationObserver(function(){if(n++<40)fix()});mo.observe(document.body,{childList:true,subtree:true});setTimeout(function(){mo.disconnect()},15000);
}catch(e){}})();
