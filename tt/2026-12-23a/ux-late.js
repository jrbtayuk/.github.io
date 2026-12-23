(function(){try{
/* Phones: hold the "now on Android" bar until the reader has scrolled, so it never covers the first headline. */
if(innerWidth>=768)return;
var d=document.documentElement,H='tt-ux-hold';
var st=document.createElement('style');
st.textContent='html.'+H+' #ttp-bar{display:none!important}';
document.head.appendChild(st);
d.classList.add(H);
var t;function chk(){if((window.scrollY||d.scrollTop)>600){d.classList.remove(H);removeEventListener('scroll',on)}}
function on(){clearTimeout(t);t=setTimeout(chk,80)}
addEventListener('scroll',on,{passive:true});chk();
}catch(e){}})();
