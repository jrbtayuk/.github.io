(function(){try{
/* Phones: on section pages, show the first stories before the promo card */
if(innerWidth>=768||!/^collection-/.test(document.body.id||''))return;
function go(){
var card=document.querySelector('.tth-card');if(!card||card.getAttribute('data-ttm'))return false;
var sec=card.closest('section');if(!sec)return false;
var secs=[].filter.call(document.querySelectorAll('main section'),function(s){return!sec.contains(s)&&!s.contains(sec)&&s.getBoundingClientRect().height>200});
var target=secs.filter(function(s){return /^(featured|latest)/i.test((s.querySelector('h2,h3')||{}).textContent||'')})[0];
if(!target||target.compareDocumentPosition(sec)&Node.DOCUMENT_POSITION_FOLLOWING)return false;
card.setAttribute('data-ttm','1');target.insertAdjacentElement('afterend',sec);return true}
var n=0;(function t(){try{if(!go()&&n++<8)setTimeout(t,1000)}catch(e){}})();
/* Phones: move the book promo (aside.tt-rb) below the featured stories */
function rb(){var a=document.querySelector('aside.tt-rb');if(!a||a.getAttribute('data-ttm'))return false;
var f=document.querySelector('.tt-feature');if(!f)return false;
if(f.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_FOLLOWING)return false;
a.setAttribute('data-ttm','1');f.insertAdjacentElement('afterend',a);return true}
var m=0;(function t2(){try{if(!rb()&&m++<8)setTimeout(t2,1000)}catch(e){}})();
}catch(e){}})();
