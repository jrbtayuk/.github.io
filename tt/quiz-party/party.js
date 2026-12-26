(function(){
'use strict';
var D=window.__ttQuizData;if(!D||window.__ttParty)return;window.__ttParty=1;
var old=document.getElementById('tt-xmas-quiz');if(!old)return;
var mount=document.createElement('div');mount.id='tt-party';old.parentNode.insertBefore(mount,old);
var root=mount.attachShadow({mode:'open'});
var PAGE=location.origin+location.pathname;
var BROKERS=window.TT_BROKERS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081'];
var QDUR=25000,PDUR=20000;
var ICON=['\uD83C\uDF84','\uD83C\uDFAC','\uD83C\uDFB6','\uD83C\uDF7E','\uD83D\uDCF0','\uD83D\uDD1E'];
var SHAPE=['\u25B2','\u25C6','\u25CF','\u25A0'];
var OK_LINES=['Correct. Smug about it, too.','Right! Somebody has been paying attention.','Yes! Quietly impressive.','Correct. Do not let it go to your head.','Boom. Festive genius.','Right answer. Suspiciously quick.','Correct. Mince pies for you.'];
var NO_LINES=['Wrong. Bold choice, though.','Nope. Confidently incorrect, the best kind.','Not even close. Lovely try.','Wrong. This will be remembered.','Ouch. Blame the sherry.','Incorrect. Your family is watching.','Nope. Have another drink and forget it.'];
var NONE_LINES=['Too slow. Santa is disappointed.','You did not answer. Asleep already?'];
var LAST=['Last place. Bring back the mince pies.','Bottom of the table. Christmas is cancelled.','Dead last. The dog knew more.'];
var PTS=[];
function $(s){return root.querySelector(s)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function uid(){return Math.random().toString(36).slice(2,10)}
function ord(n){var s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])}
var CODEC='ABCDEFGHJKLMNPQRSTUVWXYZ';
function newCode(){var c='';for(var i=0;i<4;i++)c+=CODEC.charAt(Math.floor(Math.random()*CODEC.length));return c}

/* ---------- minimal MQTT 3.1.1 over WebSocket, several public brokers at once ---------- */
var TE=new TextEncoder(),TD=new TextDecoder();
function cat(a){var n=0,i;for(i=0;i<a.length;i++)n+=a[i].length;var o=new Uint8Array(n),p=0;for(i=0;i<a.length;i++){o.set(a[i],p);p+=a[i].length}return o}
function mstr(s){var b=TE.encode(s);return cat([new Uint8Array([b.length>>8,b.length&255]),b])}
function rl(n){var a=[];do{var d=n%128;n=Math.floor(n/128);if(n>0)d|=128;a.push(d)}while(n>0);return new Uint8Array(a)}
function pkt(h,body){return cat([new Uint8Array([h]),rl(body.length),body])}
function Bus(base,onMsg,onStat){
 var conns=[],seen={},seenN=0,dead=false,self=this;
 function stat(){var n=0;conns.forEach(function(c){if(c.open)n++});onStat&&onStat(n)}
 function mk(url){
  var c={url:url,open:false,buf:new Uint8Array(0),back:0};conns.push(c);
  function go(){
   if(dead)return;var ws;
   try{ws=new WebSocket(url,'mqtt')}catch(e){return retry()}
   c.ws=ws;ws.binaryType='arraybuffer';c.buf=new Uint8Array(0);
   ws.onopen=function(){ws.send(pkt(0x10,cat([mstr('MQTT'),new Uint8Array([4,2,0,30]),mstr('tt'+uid()+uid())])))};
   ws.onmessage=function(e){c.buf=cat([c.buf,new Uint8Array(e.data)]);parse(c)};
   ws.onclose=ws.onerror=function(){if(c.ws!==ws)return;c.ws=null;c.open=false;clearInterval(c.ping);stat();retry()};
  }
  function retry(){if(dead)return;c.back=Math.min(c.back+1,6);setTimeout(go,1000*c.back)}
  c.go=go;go();
 }
 function parse(c){
  for(;;){
   var b=c.buf;if(b.length<2)return;
   var m=1,rem=0,k=0,d;
   do{if(m>=b.length)return;d=b[m++];rem+=(d&127)*Math.pow(128,k++)}while(d&128&&k<4);
   if(b.length<m+rem)return;
   var h=b[0],body=b.subarray(m,m+rem);c.buf=b.slice(m+rem);
   var t=h>>4;
   if(t===2){if(body[1]===0){c.open=true;c.back=0;c.ws.send(pkt(0x82,cat([new Uint8Array([0,1]),mstr(base+'/#'),new Uint8Array([0])])));clearInterval(c.ping);c.ping=setInterval(function(){try{c.ws.send(new Uint8Array([0xC0,0]))}catch(e){}},20000);stat()}}
   else if(t===3){
    var qos=(h>>1)&3,tl=(body[0]<<8)|body[1],off=2+tl+(qos?2:0),o;
    try{o=JSON.parse(TD.decode(body.subarray(off)))}catch(e){continue}
    if(!o||!o.i||seen[o.i])continue;seen[o.i]=1;if(++seenN>600){seen={};seenN=0}
    onMsg(o);
   }
  }
 }
 BROKERS.forEach(mk);
 this.pub=function(sub,o){o.i=uid();seen[o.i]=1;var p=pkt(0x30,cat([mstr(base+'/'+sub),TE.encode(JSON.stringify(o))]));conns.forEach(function(c){if(c.open){try{c.ws.send(p)}catch(e){}}})};
 this.close=function(){dead=true;conns.forEach(function(c){clearInterval(c.ping);try{c.ws&&c.ws.close()}catch(e){}})};
 this.count=function(){var n=0;conns.forEach(function(c){if(c.open)n++});return n};
}

/* ---------- styling ---------- */
var CSS=':host{all:initial;display:block;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1b2420;font-size:16px;line-height:1.4;-webkit-text-size-adjust:100%}*{box-sizing:border-box}'+
'.w{max-width:980px;margin:0 auto;padding:16px 16px 8px}.panel{border-radius:22px;padding:clamp(18px,4vw,36px);display:flex;flex-direction:column;gap:16px;background:#0b3d2e;color:#fff;position:relative;overflow:hidden}'+
'.panel.red{background:#b80f2a}.panel.pine{background:#0b3d2e}.panel.ink{background:#1b2420}.panel.light{background:#f6f9f7;color:#1b2420}'+
'h1,h2,h3,p{margin:0}h1{font-size:clamp(1.9em,6vw,3em);line-height:1.08;font-weight:800}h2{font-size:clamp(1.4em,4.5vw,2.2em);line-height:1.18;font-weight:800}h3{font-size:1.1em;font-weight:800}'+
'.eb{font-size:.78em;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#ffd978}.sub{color:#e6efe9;font-size:1.05em}.light .sub{color:#52635b}.mute{opacity:.8}'+
'button{font:inherit;cursor:pointer;border:0;-webkit-tap-highlight-color:transparent;color:inherit}button:focus-visible,input:focus-visible{outline:3px solid #f2b632;outline-offset:2px}'+
'.btn{min-height:60px;padding:14px 22px;border-radius:16px;background:#b80f2a;color:#fff;font-weight:800;font-size:1.15em;width:100%;transition:transform .08s}.btn:active{transform:scale(.98)}.btn[disabled]{opacity:.45;cursor:not-allowed}.btn.gold{background:#f2b632;color:#1b2420}.btn.ghost{background:transparent;border:2px solid currentColor}.btn.sm{width:auto;min-height:44px;padding:8px 16px;font-size:.95em}'+
'input[type=text]{font:inherit;font-size:1.25em;min-height:60px;padding:12px 16px;border-radius:16px;border:3px solid #c9d6cf;background:#fff;color:#1b2420;width:100%;min-width:0}input.code{text-transform:uppercase;letter-spacing:.35em;text-align:center;font-weight:800;font-size:1.8em}'+
'.row{display:flex;gap:12px;flex-wrap:wrap;align-items:center}.col{display:flex;flex-direction:column;gap:12px}.grow{flex:1}.c{text-align:center;align-items:center}.two{display:grid;grid-template-columns:1fr;gap:12px}@media(min-width:700px){.two{grid-template-columns:1fr 1fr}}'+
'.card{background:rgba(255,255,255,.12);border-radius:16px;padding:16px}.light .card{background:#fff;border:2px solid #dce6e0}.ent{background:#fff;border:3px solid #b80f2a;color:#1b2420;border-radius:22px;padding:clamp(18px,4vw,28px);display:flex;flex-direction:column;gap:14px}.ent h2{color:#b80f2a}.ent .sub{color:#52635b}'+
'.step{display:flex;gap:12px;align-items:flex-start}.step b{flex:none;width:32px;height:32px;border-radius:50%;background:#0b3d2e;color:#fff;display:grid;place-items:center}'+
'.code4{font-size:clamp(3.4em,16vw,7em);font-weight:900;letter-spacing:.12em;line-height:1;color:#ffd978;font-variant-numeric:tabular-nums}'+
'.qr{background:#fff;border-radius:14px;padding:10px;width:200px;height:200px;display:block}'+
'.pl{display:flex;flex-wrap:wrap;gap:10px}.chip{background:#fff;color:#1b2420;border-radius:999px;padding:8px 16px;font-weight:800;display:inline-flex;gap:8px;align-items:center;font-size:1.05em}.chip button{background:none;opacity:.5;font-size:1.1em;padding:0 2px}'+
'.tog{display:flex;gap:12px;align-items:flex-start;background:rgba(255,255,255,.12);border-radius:14px;padding:12px;cursor:pointer}.tog input{width:24px;height:24px;flex:none;accent-color:#f2b632;margin-top:2px}'+
'.q{font-size:clamp(1.5em,5vw,2.6em);font-weight:800;line-height:1.18}'+
'.opts{display:grid;grid-template-columns:1fr;gap:12px}@media(min-width:700px){.opts.host{grid-template-columns:1fr 1fr}}'+
'.o{display:flex;align-items:center;gap:14px;text-align:left;min-height:76px;padding:14px 16px;border-radius:16px;font-weight:800;font-size:1.2em;width:100%;color:#fff;border:0}.o .s{flex:none;font-size:1.4em;width:34px;text-align:center}'+
'.o0{background:#c1272d}.o1{background:#1f6fd1}.o2{background:#b8860b}.o3{background:#1c7c46}.o.dim{opacity:.28}.o.win{outline:5px solid #fff;box-shadow:0 0 0 9px #f2b632}.o.mine{outline:4px solid #fff}'+
'.o .n{margin-left:auto;font-size:1.1em;background:rgba(0,0,0,.28);border-radius:999px;padding:2px 12px}'+
'.tm{height:12px;border-radius:99px;background:rgba(255,255,255,.2);overflow:hidden}.tm i{display:block;height:100%;background:#f2b632;transform-origin:left;animation:shr linear both}@keyframes shr{to{transform:scaleX(0)}}'+
'.board{list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px}.board li{display:grid;grid-template-columns:40px 1fr auto;gap:10px;align-items:center;background:#fff;color:#1b2420;border-radius:14px;padding:10px 14px}.board li.me{box-shadow:inset 0 0 0 4px #f2b632}.board li:first-child .pos{color:#b80f2a}.board .pos{font-weight:900;font-size:1.2em}.board .nm{font-weight:800;overflow-wrap:anywhere}.board .sc{font-weight:900;font-size:1.25em}.board .d{font-size:.7em;color:#1c7c46;margin-left:6px}'+
'.big{font-size:clamp(2.2em,9vw,4.4em);font-weight:900;line-height:1.05}.emoji{font-size:clamp(3.4em,14vw,6em);line-height:1}'+
'.quip{background:rgba(255,255,255,.14);border-radius:14px;padding:12px 16px;font-style:italic}.fact{background:#fff;color:#1b2420;border-radius:14px;padding:12px 16px}.fact b{color:#b80f2a}'+
'.bar{height:34px;border-radius:10px;background:rgba(255,255,255,.18);overflow:hidden;position:relative}.bar i{display:block;height:100%;background:#f2b632}.bar span{position:absolute;inset:0;display:flex;align-items:center;padding:0 12px;font-weight:800;color:#1b2420}.bar.w2 span{color:#fff}'+
'.pod{display:flex;align-items:flex-end;justify-content:center;gap:10px;min-height:230px}.pod div{flex:1;max-width:210px;text-align:center;border-radius:14px 14px 0 0;padding:10px 6px;font-weight:900;overflow-wrap:anywhere}.pod .p1{background:#f2b632;color:#1b2420;height:210px}.pod .p2{background:#c9d6cf;color:#1b2420;height:160px}.pod .p3{background:#cd8a54;color:#1b2420;height:120px}'+
'.status{font-size:.85em;opacity:.8}.link{background:none;text-decoration:underline;padding:10px;min-height:44px;font-size:.95em;opacity:.85}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}'+
'.pop{animation:pop .35s ease-out both}@keyframes pop{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}'+
'.conf{position:absolute;inset:0;pointer-events:none;overflow:hidden}.conf i{position:absolute;top:-20px;width:10px;height:16px;border-radius:2px;animation:fall 3.2s linear infinite}@keyframes fall{to{transform:translateY(900px) rotate(540deg)}}'+
'@media(prefers-reduced-motion:reduce){.conf{display:none}.pop{animation:none}.tm i{animation-duration:.01s!important}}';

/* ---------- shared state ---------- */
var mode=null,bus=null,G=null,V=null,ME=null,tick=null,hb=null,hostTimer=null,joinTimer=null,dl=0,lastSig='',lastN=-1,busN=0,qrFail=false;
var R=D.ROUNDS,AUTH=[];
function paint(html,cls){root.innerHTML='<style>'+CSS+'</style><div class="w"><div class="panel '+(cls||'pine')+'">'+html+'</div></div>'}
function setMode(m){mode=m;old.style.display=m?'none':'';}

/* ---------- entry card ---------- */
function entry(){
 setMode(null);clearTimers();
 var saved=null;try{saved=JSON.parse(localStorage.getItem('tt_party_host')||'null')}catch(e){}
 if(saved&&Date.now()-saved.at>6*3600*1000)saved=null;
 var qs=new URLSearchParams(location.search),rc=(qs.get('room')||'').toUpperCase().replace(/[^A-Z]/g,'').slice(0,4);
 var meS=null;try{meS=JSON.parse(sessionStorage.getItem('tt_party_me')||'null')}catch(e){}
 root.innerHTML='<style>'+CSS+'</style><div class="w"><div class="ent" id="entry"><p class="eb" style="color:#b80f2a">New: group mode</p><h2>Everyone plays together, on their own phone</h2>'+
 '<p class="sub">One screen shows the questions. Everyone else answers on their phone, fastest correct answer scores the most, and the leaderboard gets nasty. No app, no sign-up.</p>'+
 '<div class="two"><div class="col"><button class="btn" data-a="host">Host a game on this screen</button><p class="sub" style="font-size:.9em">Use the telly, a laptop or a tablet. You get a code and a QR code for everyone to join.</p>'+(saved?'<button class="btn gold" data-a="resume">Resume game '+esc(saved.code)+'</button>':'')+'</div>'+
 '<div class="col"><label class="sr" for="jc">Game code</label><input id="jc" class="code" type="text" maxlength="4" placeholder="CODE" autocomplete="off" autocapitalize="characters" spellcheck="false" value="'+esc(rc)+'"><label class="sr" for="jn">Your name</label><input id="jn" type="text" maxlength="14" placeholder="Your name" autocomplete="nickname" enterkeyhint="go" value="'+esc((meS&&meS.name)||localStorage.getItem('tt_party_name')||'')+'"><button class="btn gold" data-a="join">Join the game</button></div></div>'+
 '<p class="sub" style="font-size:.9em">Prefer passing one phone around? The original quiz is just below.</p></div></div>';
 if(rc&&$('#jn')){setTimeout(function(){try{($('#jn').value?$('#jn'):$('#jn')).focus();mount.scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}},300)}
 if(meS&&meS.code&&rc===''&&Date.now()-meS.at<4*3600*1000){/* offer silent rejoin */var b=document.createElement('button');b.className='btn';b.setAttribute('data-a','rejoin');b.textContent='Rejoin game '+meS.code+' as '+meS.name;$('#entry').insertBefore(b,$('#entry').children[2])}
}

/* ---------- click handling ---------- */
root.addEventListener('click',function(e){
 var t=e.target.closest('[data-a]');if(!t)return;var a=t.getAttribute('data-a');
 if(a==='host')hostStart();
 else if(a==='resume')hostResume();
 else if(a==='join')joinFromForm();
 else if(a==='rejoin'){var m=JSON.parse(sessionStorage.getItem('tt_party_me'));playStart(m.code,m.name,m.id)}
 else if(a==='exit')exitAll();
 else if(a==='start')hostStartGame();
 else if(a==='next')hostNext();
 else if(a==='kick')hostKick(t.getAttribute('data-id'));
 else if(a==='ans')playAnswer(+t.getAttribute('data-c'));
 else if(a==='again')hostAgain();
});
root.addEventListener('change',function(e){var t=e.target;if(!G||mode!=='host'||!t.getAttribute)return;var c=t.getAttribute('data-c');if(c==='unc'){G.unc=t.checked;hostSave();hostDraw()}else if(c==='quick'){G.quick=t.checked;hostSave();hostDraw()}});
document.addEventListener('keydown',function(e){if(mode==='host'&&(e.key===' '||e.key==='Enter')&&!/INPUT|BUTTON/.test((e.target&&e.target.tagName)||'')){e.preventDefault();hostNext()}});
root.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target&&e.target.id&&/^j[cn]$/.test(e.target.id))joinFromForm()});
root.addEventListener('input',function(e){if(e.target&&e.target.id==='jc'){e.target.value=e.target.value.toUpperCase().replace(/[^A-Z]/g,'')}});

function clearTimers(){clearInterval(tick);clearInterval(hb);clearTimeout(hostTimer);clearInterval(joinTimer);if(bus){bus.close();bus=null}}
function exitAll(){if(mode==='host'&&G){try{localStorage.removeItem('tt_party_host')}catch(e){}}if(mode==='play'){try{sessionStorage.removeItem('tt_party_me')}catch(e){}}G=null;V=null;ME=null;entry();try{mount.scrollIntoView({block:'start'})}catch(e){}}

/* =====================================================  HOST  ===================================================== */
function buildSteps(){
 var idx=[],all=R.map(function(r,i){return i}).filter(function(i){return G.unc||!R[i].u});
 idx=G.quick?[all[0],all[1],all[all.length-1]]:all;
 var st=[];
 idx.forEach(function(ri,pos){
  st.push({t:'intro',r:ri});R[ri].q.forEach(function(_,qi){st.push({t:'q',r:ri,q:qi})});st.push({t:'board',r:ri});
  if(G.unc){
   if(ri===0||ri===2||ri===4)st.push({t:'forfeit',k:ri/2});
   if(ri===1)D.POINTS.forEach(function(p,k){if(k<1)st.push({t:'point',k:k})});
   if(ri===3)D.NHIE.forEach(function(_,k){if(k<3)st.push({t:'poll',kind:'nhie',k:k})});
  }
 });
 if(G.unc)D.TAKES.forEach(function(_,k){st.push({t:'poll',kind:'take',k:k})});
 st.push({t:'final'});return st;
}
function hostStart(){
 setMode('host');G={code:newCode(),id:'host',unc:true,quick:false,players:[],ph:'lobby',n:0,i:-1,steps:[],at:Date.now(),ans:{}};
 hostBoot();
}
function hostResume(){
 var s=null;try{s=JSON.parse(localStorage.getItem('tt_party_host')||'null')}catch(e){}
 if(!s)return hostStart();
 setMode('host');G=s;G.ans={};if(G.ph==='q'||G.ph==='poll'){G.t0=Date.now();G.dl=Date.now()+(G.dur||QDUR);armTimer()}hostBoot(true);
}
function hostBoot(resumed){
 busN=0;bus=new Bus('ttxq1/'+G.code,hostMsg,function(n){busN=n;if(mode==='host'&&G.ph==='lobby')hostDraw()});
 clearInterval(hb);hb=setInterval(bc,3000);clearInterval(tick);tick=setInterval(secs,250);
 hostSave();hostDraw();bc();
}
function hostSave(){try{var c={};for(var k in G)if(k!=='ans')c[k]=G[k];c.at=Date.now();localStorage.setItem('tt_party_host',JSON.stringify(c))}catch(e){}}
function find(id){for(var i=0;i<G.players.length;i++)if(G.players[i].id===id)return G.players[i]}
function hostMsg(m){
 if(!G||mode!=='host'||m.f===G.id)return;
 if(m.t==='j'){
  var p=find(m.f),nm=String(m.name||'Player').replace(/[<>]/g,'').slice(0,14).trim()||'Player';
  if(!p){
   if(G.players.length>=30)return;
   var base=nm,k=2;while(G.players.some(function(x){return x.name.toLowerCase()===nm.toLowerCase()}))nm=base+' '+k++;
   G.players.push({id:m.f,name:nm,score:0,streak:0,best:0,right:0,ms:0,dlt:0,ok:null});hostSave();hostDraw();
  }
  bc();
 }else if(m.t==='a'){
  var pl=find(m.f);if(!pl||m.s!==G.n||(G.ph!=='q'&&G.ph!=='poll')||G.ans[m.f])return;
  G.ans[m.f]={c:m.c,ms:Date.now()-G.t0};hostDraw();bc();
  if(G.players.every(function(x){return G.ans[x.id]})){clearTimeout(hostTimer);hostTimer=setTimeout(hostReveal,900)}
 }else if(m.t==='h'){bc()}
}
function armTimer(){clearTimeout(hostTimer);hostTimer=setTimeout(hostReveal,Math.max(0,G.dl-Date.now())+200)}
function sorted(){return G.players.slice().sort(function(a,b){return b.score-a.score})}
function snap(){
 var s={t:'s',n:G.n,ph:G.ph,code:G.code,unc:G.unc,pl:G.players.map(function(p){return[p.id,p.name,p.score,p.dlt,p.ok,p.streak]})};
 if(G.ph==='q'||G.ph==='poll'||G.ph==='rev'||G.ph==='pollrev'||G.ph==='intro'||G.ph==='board'||G.ph==='forfeit'){s.ri=G.cur&&G.cur.r;}
 if(G.ph==='intro'){s.rn=R[G.cur.r].n;s.rt=R[G.cur.r].t;s.ico=ICON[G.cur.r]||ICON[0];s.tot=R[G.cur.r].q.length}
 if(G.ph==='q'||G.ph==='rev'){var q=R[G.cur.r].q[G.cur.q];s.q=q.q;s.o=q.o;s.qi=G.cur.q+1;s.qt=R[G.cur.r].q.length;s.rn=R[G.cur.r].n}
 if(G.ph==='q'||G.ph==='poll'){s.left=Math.max(0,G.dl-Date.now());s.dur=G.dur;s.got=Object.keys(G.ans)}
 if(G.ph==='poll'||G.ph==='pollrev'){s.pp=G.poll.p;s.pc=G.poll.c;s.kind=G.poll.kind}
 if(G.ph==='rev'){s.a=q.a;s.f=q.f;s.k=q.k;s.cnt=G.cnt;s.fast=G.fast||null}
 if(G.ph==='pollrev'){s.cnt=G.cnt;s.win=G.win}
 if(G.ph==='forfeit'){s.fw=G.fo.who;s.ft=G.fo.task}
 if(G.ph==='final'){s.aw=G.aw}
 return s;
}
function bc(){if(bus&&G)bus.pub('s',snap())}
function setPh(ph){G.ph=ph;G.n++;bc();hostSave();hostDraw()}
function hostStartGame(){if(!G.players.length)return;G.steps=buildSteps();go(0)}
function hostNext(){
 if(!G)return;
 if(G.ph==='q'||G.ph==='poll'){clearTimeout(hostTimer);return hostReveal()}
 if(G.ph==='lobby')return hostStartGame();
 if(G.ph==='final')return;
 go(G.i+1);
}
function go(i){
 G.i=i;var s=G.steps[i];G.cur=s;G.ans={};G.fast=null;G.cnt=null;G.win=null;
 if(s.t==='intro')return setPh('intro');
 if(s.t==='q'){G.dur=QDUR;G.t0=Date.now();G.dl=G.t0+QDUR;armTimer();return setPh('q')}
 if(s.t==='board'){G.players.forEach(function(p){p.dlt=0});return setPh('board')}
 if(s.t==='forfeit'){var lo=Math.min.apply(null,G.players.map(function(p){return p.score})),c=G.players.filter(function(p){return p.score===lo}),w=pick(c),f=D.FORFEITS[s.k%D.FORFEITS.length];G.fo={who:w.name,task:f[0]};return setPh('forfeit')}
 if(s.t==='point'||s.t==='poll'){
  if(s.t==='point')G.poll={p:D.POINTS[s.k],c:G.players.map(function(p){return p.name}),kind:'point'};
  else if(s.kind==='nhie')G.poll={p:'Never have I ever: '+D.NHIE[s.k],c:['I have \uD83D\uDE48','Never \uD83D\uDE07'],kind:'nhie'};
  else G.poll={p:D.TAKES[s.k],c:['Agree \uD83D\uDC4D','Disagree \uD83D\uDC4E'],kind:'take'};
  G.dur=PDUR;G.t0=Date.now();G.dl=G.t0+PDUR;armTimer();return setPh('poll');
 }
 if(s.t==='final'){finalAwards();return setPh('final')}
}
function hostReveal(){
 if(!G||(G.ph!=='q'&&G.ph!=='poll'))return;clearTimeout(hostTimer);
 if(G.ph==='q'){
  var q=R[G.cur.r].q[G.cur.q],cnt=[0,0,0,0],best=null;
  G.players.forEach(function(p){
   var a=G.ans[p.id];p.dlt=0;
   if(!a){p.ok=null;p.streak=0;return}
   cnt[a.c]++;
   if(a.c===q.a){
    var sp=Math.max(0,1-a.ms/G.dur),pts=500+Math.round(500*sp);p.streak++;if(p.streak>=3)pts+=100;p.best=Math.max(p.best,p.streak);p.dlt=pts;p.score+=pts;p.ok=true;p.right++;p.ms+=a.ms;
    if(!best||a.ms<best.ms)best={name:p.name,ms:a.ms};
   }else{p.ok=false;p.streak=0}
  });
  G.cnt=cnt;G.fast=best?{n:best.name,s:(best.ms/1000).toFixed(1)}:null;setPh('rev');
 }else{
  var c=G.poll.c.map(function(){return 0});
  G.players.forEach(function(p){var a=G.ans[p.id];if(a&&a.c<c.length)c[a.c]++});
  var mx=Math.max.apply(null,c),w=[];c.forEach(function(v,i){if(v===mx&&mx>0)w.push(G.poll.c[i])});
  G.cnt=c;G.win=w;setPh('pollrev');
 }
}
function finalAwards(){
 var ps=G.players,aw=[];
 function top(f,min){var b=null;ps.forEach(function(p){var v=f(p);if(v>min&&(!b||v>b.v))b={p:p,v:v}});return b}
 var fa=null;ps.forEach(function(p){if(p.right>0){var a=p.ms/p.right;if(!fa||a<fa.v)fa={p:p,v:a}}});
 if(fa)aw.push(['\u26A1 Fastest finger',fa.p.name,(fa.v/1000).toFixed(1)+'s average']);
 var st=top(function(p){return p.best},2);if(st)aw.push(['\uD83D\uDD25 On fire',st.p.name,st.v+' right in a row']);
 var lo=sorted();if(lo.length>1){var l=lo[lo.length-1];aw.push(['\uD83E\uDD54 Participation medal',l.name,pick(LAST)])}
 G.aw=aw;
}
function hostKick(id){G.players=G.players.filter(function(p){return p.id!==id});hostSave();hostDraw();bc()}
function hostAgain(){G.players.forEach(function(p){p.score=0;p.streak=0;p.best=0;p.right=0;p.ms=0;p.dlt=0;p.ok=null});G.ph='lobby';G.n++;G.i=-1;hostSave();hostDraw();bc()}

/* ---------- host screens ---------- */
function lb(list,me,max){return '<ol class="board">'+list.slice(0,max||8).map(function(p,i){return '<li'+(me&&p.id===me?' class="me"':'')+'><span class="pos">'+(i+1)+'</span><span class="nm">'+esc(p.name)+'</span><span class="sc">'+p.score+(p.dlt?'<span class="d">+'+p.dlt+'</span>':'')+'</span></li>'}).join('')+'</ol>'}
function barSet(opts,cnt,ans){var mx=Math.max.apply(null,cnt.concat([1]));return opts.map(function(o,i){var w=Math.round(cnt[i]/mx*100);return '<div class="bar'+(ans===i?'':' ')+'"><i style="width:'+w+'%;'+(ans===i?'background:#7ddc9a':'')+'"></i><span>'+esc(o)+' \u00B7 '+cnt[i]+'</span></div>'}).join('')}
function timerBar(){var left=Math.max(0,dl-Date.now()),dur=G&&mode==='host'?G.dur:V.dur;return '<div class="tm" aria-hidden="true"><i style="animation-duration:'+dur+'ms;animation-delay:-'+(dur-left)+'ms"></i></div>'}
function joinUrl(){return PAGE+'?room='+G.code}
function hostDraw(){
 if(!G||mode!=='host')return;
 var h='',ph=G.ph,cls='pine',nextLbl='Next \u25B6',showNext=true;
 var top='<div class="row" style="justify-content:space-between"><span class="eb">Code '+G.code+' \u00B7 '+G.players.length+' playing</span><button class="link" data-a="exit">End game</button></div>';
 if(ph==='lobby'){
  var u=joinUrl(),qr='https://api.qrserver.com/v1/create-qr-code/?size=400x400&margin=0&data='+encodeURIComponent(u);
  h='<div class="row" style="justify-content:space-between"><span class="eb">The Uncensored Christmas Quiz</span><button class="link" data-a="exit">Cancel</button></div>'+
  '<div class="two"><div class="col"><h2>Everyone join on their phone</h2><div class="step"><b>1</b><p>Scan the QR code, or go to <strong>taylortailored.co.uk/film-summaries/uncensored-christmas-quiz</strong></p></div><div class="step"><b>2</b><p>Type this code and your name:</p></div><div class="code4" aria-label="Game code '+G.code.split('').join(' ')+'">'+G.code+'</div></div>'+
  '<div class="col c">'+(qrFail?'<p class="sub">Scan not working? Use the code.</p>':'<img class="qr" src="'+qr+'" alt="QR code to join the game" onerror="this.style.display=\'none\'">')+'<span class="status">'+(busN?'Online and ready \u2713':'Connecting\u2026 check your internet')+'</span></div></div>'+
  '<div class="card"><h3>Who is in ('+G.players.length+')</h3><div class="pl" style="margin-top:10px">'+(G.players.length?G.players.map(function(p){return '<span class="chip pop">'+esc(p.name)+' <button data-a="kick" data-id="'+p.id+'" aria-label="Remove '+esc(p.name)+'">\u2715</button></span>'}).join(''):'<span class="sub">Waiting for the first brave soul\u2026</span>')+'</div></div>'+
  '<div class="two"><label class="tog"><input type="checkbox" data-c="unc"'+(G.unc?' checked':'')+'><span><b>Uncensored mode</b><br><span class="sub" style="font-size:.9em">Rude round, forfeits and party games. Off if kids or grandparents are about.</span></span></label><label class="tog"><input type="checkbox" data-c="quick"'+(G.quick?' checked':'')+'><span><b>Quick game</b><br><span class="sub" style="font-size:.9em">Three rounds instead of six.</span></span></label></div>'+
  '<button class="btn gold" data-a="start"'+(G.players.length?'':' disabled')+'>'+(G.players.length?'Start the quiz ('+G.players.length+' '+(G.players.length===1?'player':'players')+')':'Waiting for players\u2026')+'</button>';
 }else if(ph==='intro'){
  var r=R[G.cur.r];cls=G.cur.r===R.length-1&&R[G.cur.r].u?'red':'pine';
  h=top+'<div class="col c" style="flex:1;justify-content:center"><div class="emoji pop">'+(ICON[G.cur.r]||'')+'</div><p class="eb">Round '+(G.steps.filter(function(s,j){return s.t==='intro'&&j<=G.i}).length)+'</p><h1>'+esc(r.n)+'</h1><p class="sub" style="max-width:34em">'+esc(r.t)+'</p></div>';
  nextLbl='Start the round \u25B6';
 }else if(ph==='q'||ph==='rev'){
  var q=R[G.cur.r].q[G.cur.q],rev=ph==='rev';
  h=top+'<p class="eb">'+esc(R[G.cur.r].n)+' \u00B7 Question '+(G.cur.q+1)+' of '+R[G.cur.r].q.length+'</p><p class="q">'+esc(q.q)+'</p>';
  if(!rev){h+=timerBar()+'<div class="row" style="justify-content:space-between"><span class="status" data-got>'+Object.keys(G.ans).length+' of '+G.players.length+' locked in</span><span class="status" data-sec></span></div>'}
  h+='<div class="opts host">'+q.o.map(function(o,i){return '<div class="o o'+i+(rev?(i===q.a?' win':' dim'):'')+'"><span class="s">'+SHAPE[i]+'</span><span>'+esc(o)+'</span>'+(rev?'<span class="n">'+G.cnt[i]+'</span>':'')+'</div>'}).join('')+'</div>';
  if(rev){h+='<div class="fact"><b>'+esc(q.o[q.a])+'.</b> '+esc(q.f)+'</div>'+(q.k?'<div class="quip">'+esc(q.k)+'</div>':'');
   if(G.fast)h+='<p class="sub">\u26A1 Fastest right answer: <strong>'+esc(G.fast.n)+'</strong> ('+G.fast.s+'s)</p>';
   h+='<div class="card" style="color:#1b2420;background:#f6f9f7">'+lb(sorted(),null,5)+'</div>'}
  nextLbl=rev?'Next \u25B6':'Reveal now';
 }else if(ph==='board'){
  h=top+'<p class="eb">Standings after '+esc(R[G.cur.r].n)+'</p><h2>The leaderboard of shame</h2>'+lb(sorted(),null,10);
 }else if(ph==='forfeit'){
  cls='red';h=top+'<div class="col c" style="flex:1;justify-content:center"><div class="emoji pop">\uD83D\uDE08</div><p class="eb">Forfeit for last place</p><h1>'+esc(G.fo.who)+'</h1><p class="q">'+esc(G.fo.task)+'</p><p class="sub">Everyone watches. Phones away, filming allowed.</p></div>';
 }else if(ph==='poll'||ph==='pollrev'){
  var rv=ph==='pollrev';cls=G.poll.kind==='point'?'red':'ink';
  h=top+'<p class="eb">'+(G.poll.kind==='point'?'Point at someone':G.poll.kind==='nhie'?'Never have I ever':'Hot take')+'</p><p class="q">'+esc(G.poll.p)+'</p>';
  if(!rv)h+=timerBar()+'<div class="row" style="justify-content:space-between"><span class="status" data-got>'+Object.keys(G.ans).length+' of '+G.players.length+' voted</span><span class="status" data-sec></span></div>'+'<p class="sub">Vote on your phone.</p>';
  else{h+=barSet(G.poll.c,G.cnt,-1).replace(/class="bar"/g,'class="bar"');h+='<div class="quip">'+(G.win.length?(G.poll.kind==='point'?'Guilty as charged: <strong>'+esc(G.win.join(' and '))+'</strong>. Everyone has spoken.':'The room says: <strong>'+esc(G.win.join(' and '))+'</strong>.'):'Nobody voted. Cowards.')+'</div>'}
  nextLbl=rv?'Next \u25B6':'Show results';
 }else if(ph==='final'){
  var s=sorted();cls='red';nextLbl='';showNext=false;
  h=top+'<div class="col c"><div class="emoji pop">\uD83C\uDFC6</div><p class="eb">Final scores</p><h1>'+esc(s[0].name)+' wins!</h1></div>'+
  '<div class="pod">'+(s[1]?'<div class="p2">2<br>'+esc(s[1].name)+'<br>'+s[1].score+'</div>':'')+'<div class="p1">1<br>'+esc(s[0].name)+'<br>'+s[0].score+'</div>'+(s[2]?'<div class="p3">3<br>'+esc(s[2].name)+'<br>'+s[2].score+'</div>':'')+'</div>'+
  '<div class="card" style="color:#1b2420;background:#f6f9f7">'+lb(s,null,12)+'</div>'+
  (G.aw&&G.aw.length?'<div class="two">'+G.aw.map(function(a){return '<div class="card"><p class="eb">'+esc(a[0])+'</p><h3>'+esc(a[1])+'</h3><p class="sub">'+esc(a[2])+'</p></div>'}).join('')+'</div>':'')+
  '<div class="row"><button class="btn gold" style="flex:1" data-a="again">Play again, same players</button><button class="btn ghost" style="flex:1" data-a="exit">Finish</button></div>'+
  '<div class="conf" aria-hidden="true">'+confetti()+'</div>';
 }
 if(showNext&&ph!=='lobby')h+='<div class="grow"></div><button class="btn gold" data-a="next">'+nextLbl+'</button>';
 var keep=$('#ph-wrap');paint(h,cls);
 if(ph==='q'||ph==='poll')secs();
}
function confetti(){var o='',c=['#f2b632','#fff','#7ddc9a','#ff6b81'];for(var i=0;i<40;i++)o+='<i style="left:'+Math.round(Math.random()*100)+'%;background:'+c[i%4]+';animation-delay:-'+(Math.random()*3).toFixed(2)+'s"></i>';return o}
function secs(){
 var el=root.querySelector('[data-sec]');if(!el)return;
 var l=Math.max(0,Math.ceil((dl-Date.now())/1000));el.textContent=l+'s';
 var g=root.querySelector('[data-got]');if(g&&mode==='host'&&G){var n=Object.keys(G.ans).length;g.textContent=n+' of '+G.players.length+(G.ph==='poll'?' voted':' locked in')}
}

/* =====================================================  PLAYER  ===================================================== */
function joinFromForm(){
 var c=($('#jc').value||'').toUpperCase().replace(/[^A-Z]/g,''),n=($('#jn').value||'').trim();
 if(c.length!==4){$('#jc').focus();return}
 if(!n){$('#jn').focus();return}
 try{localStorage.setItem('tt_party_name',n)}catch(e){}
 var old2=null;try{old2=JSON.parse(sessionStorage.getItem('tt_party_me')||'null')}catch(e){}
 playStart(c,n,old2&&old2.code===c?old2.id:'p'+uid());
}
function playStart(code,name,id){
 setMode('play');clearTimers();V=null;busN=0;lastSig='';lastN=-1;
 ME={code:code,name:name,id:id,ans:{},at:Date.now()};
 try{sessionStorage.setItem('tt_party_me',JSON.stringify(ME))}catch(e){}
 bus=new Bus('ttxq1/'+code,playMsg,function(n){busN=n;if(!V)playDraw()});
 var tries=0;
 function hello(){if(!bus)return;tries++;var seen=V&&V.pl.some(function(p){return p[0]===ME.id});if(!seen){bus.pub('p',{t:'j',f:ME.id,name:ME.name})}if(!V&&tries>6)playDraw()}
 clearInterval(joinTimer);joinTimer=setInterval(hello,1800);setTimeout(hello,700);
 clearInterval(tick);tick=setInterval(secsP,250);
 playDraw();
}
function playMsg(m){
 if(m.t!=='s'||mode!=='play'||m.code!==ME.code)return;
 var sig=JSON.stringify(m,function(k,v){return k==='i'||k==='left'?undefined:v});
 var newStep=m.n!==lastN;if(newStep){lastN=m.n;if(m.left!=null)dl=Date.now()+m.left;ME.ans[m.n]=ME.ans[m.n]}
 V=m;
 if(sig===lastSig)return;lastSig=sig;playDraw();
}
function playAnswer(c){
 if(!V||(V.ph!=='q'&&V.ph!=='poll')||ME.ans[V.n]!=null)return;
 ME.ans[V.n]=c;var n=V.n;
 function send(){if(!bus||!V||V.n!==n)return;var got=V.got||[];if(got.indexOf(ME.id)<0){bus.pub('p',{t:'a',f:ME.id,s:n,c:c});setTimeout(send,1500)}}
 send();playDraw();
 try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}
}
function me(){return V&&V.pl.filter(function(p){return p[0]===ME.id})[0]}
function secsP(){var el=root.querySelector('[data-sec]');if(el)el.textContent=Math.max(0,Math.ceil((dl-Date.now())/1000))+'s'}
function rankOf(){var s=V.pl.slice().sort(function(a,b){return b[2]-a[2]}),r=0;s.forEach(function(p,i){if(p[0]===ME.id)r=i+1});return{r:r,n:s.length,s:s}}
function playDraw(){
 if(mode!=='play')return;
 var top='<div class="row" style="justify-content:space-between"><span class="eb">'+esc(ME.name)+' \u00B7 '+ME.code+'</span><button class="link" data-a="exit">Leave</button></div>';
 if(!V){
  var fail=busN===0?'Connecting\u2026 if this sticks, check your signal':'Looking for game '+ME.code+'\u2026';
  paint(top+'<div class="col c" style="flex:1;justify-content:center"><div class="emoji">\uD83C\uDF84</div><h2>'+fail+'</h2><p class="sub">Check the code on the big screen. Still stuck? Tap Leave and try again.</p></div>');return;
 }
 var mp=me();
 if(!mp&&V.ph!=='final'){
  paint(top+'<div class="col c" style="flex:1;justify-content:center"><div class="emoji">\uD83D\uDC4B</div><h2>Joining as '+esc(ME.name)+'\u2026</h2><p class="sub">If nothing happens, the host may have removed you. Tap Leave to rejoin.</p></div>');return;
 }
 var ph=V.ph,h=top,cls='pine';
 if(ph==='lobby'){h+='<div class="col c" style="flex:1;justify-content:center"><div class="emoji pop">\uD83C\uDF89</div><h1>You are in, '+esc(ME.name)+'!</h1><p class="sub">'+V.pl.length+' '+(V.pl.length===1?'player':'players')+' so far. Look at the big screen. The host starts when everyone is here.</p></div>'}
 else if(ph==='intro'){h+='<div class="col c" style="flex:1;justify-content:center"><div class="emoji pop">'+(V.ico||'')+'</div><h1>'+esc(V.rn)+'</h1><p class="sub">'+esc(V.rt)+'</p></div>'}
 else if(ph==='q'){
  var a=ME.ans[V.n];
  h+='<p class="eb">'+esc(V.rn)+' \u00B7 '+V.qi+'/'+V.qt+'</p><p class="q" style="font-size:1.35em">'+esc(V.q)+'</p>'+timerBar()+'<div class="row" style="justify-content:flex-end"><span class="status" data-sec></span></div>';
  if(a==null)h+='<div class="opts">'+V.o.map(function(o,i){return '<button class="o o'+i+'" data-a="ans" data-c="'+i+'"><span class="s">'+SHAPE[i]+'</span><span>'+esc(o)+'</span></button>'}).join('')+'</div>';
  else h+='<div class="opts">'+V.o.map(function(o,i){return '<div class="o o'+i+(i===a?' mine':' dim')+'"><span class="s">'+SHAPE[i]+'</span><span>'+esc(o)+'</span></div>'}).join('')+'</div><div class="quip pop">Locked in. No take-backs. Wait for the big screen\u2026</div>';
 }else if(ph==='rev'){
  var a2=ME.ans[V.n-1],ok=mp[4]===true,none=a2==null;cls=ok?'pine':'red';
  h+='<div class="col c" style="flex:1;justify-content:center"><div class="emoji pop">'+(ok?'\u2705':none?'\uD83D\uDE34':'\u274C')+'</div><h1>'+(ok?'+'+mp[3]:none?'No answer':'Wrong')+'</h1><p class="sub">'+(ok?pick(OK_LINES):none?pick(NONE_LINES):pick(NO_LINES))+'</p>'+
  (!ok?'<p class="sub">It was <strong>'+esc(V.o[V.a])+'</strong>.</p>':'')+(mp[5]>=3?'<p class="eb">\uD83D\uDD25 '+mp[5]+' in a row</p>':'')+'</div>'+rankLine();
 }else if(ph==='board'){h+='<p class="eb">Standings</p><h2>Where you stand</h2>'+rankLine()+'<div class="card" style="color:#1b2420;background:#f6f9f7"><ol class="board">'+rankOf().s.slice(0,8).map(function(p,i){return '<li'+(p[0]===ME.id?' class="me"':'')+'><span class="pos">'+(i+1)+'</span><span class="nm">'+esc(p[1])+'</span><span class="sc">'+p[2]+'</span></li>'}).join('')+'</ol></div>'}
 else if(ph==='forfeit'){var mine=V.fw===ME.name;cls='red';h+='<div class="col c" style="flex:1;justify-content:center"><div class="emoji pop">'+(mine?'\uD83D\uDE31':'\uD83D\uDE08')+'</div><h1>'+(mine?'This one is YOU':esc(V.fw)+' has a forfeit')+'</h1><p class="q" style="font-size:1.3em">'+esc(V.ft)+'</p></div>'}
 else if(ph==='poll'){
  var a3=ME.ans[V.n];cls=V.kind==='point'?'red':'ink';
  h+='<p class="eb">'+(V.kind==='point'?'Point at someone':V.kind==='nhie'?'Never have I ever':'Hot take')+'</p><p class="q" style="font-size:1.35em">'+esc(V.pp)+'</p>'+timerBar()+'<div class="row" style="justify-content:flex-end"><span class="status" data-sec></span></div>';
  if(a3==null)h+='<div class="opts">'+V.pc.map(function(o,i){return '<button class="o o'+(i%4)+'" data-a="ans" data-c="'+i+'"><span class="s">'+SHAPE[i%4]+'</span><span>'+esc(o)+'</span></button>'}).join('')+'</div>';
  else h+='<div class="quip pop">Vote cast: <strong>'+esc(V.pc[a3])+'</strong>. Waiting for the others\u2026</div>';
 }else if(ph==='pollrev'){cls=V.kind==='point'?'red':'ink';h+='<div class="col c" style="flex:1;justify-content:center"><div class="emoji pop">\uD83D\uDCE3</div><h2>The results are on the big screen</h2><p class="sub">'+(V.win&&V.win.length?'Winner: <strong>'+esc(V.win.join(' and '))+'</strong>':'')+'</p></div>'}
 else if(ph==='final'){var rk=rankOf(),win=rk.r===1;cls='red';h+='<div class="col c" style="flex:1;justify-content:center"><div class="emoji pop">'+(win?'\uD83C\uDFC6':rk.r===rk.n&&rk.n>1?'\uD83E\uDD54':'\uD83C\uDF84')+'</div><h1>'+(win?'You won!':ord(rk.r)+' place')+'</h1><p class="sub">'+(mp?mp[2]+' points. ':'')+(win?'Gloat responsibly.':rk.r===rk.n&&rk.n>1?pick(LAST):'Respectable. Mostly.')+'</p></div><div class="conf" aria-hidden="true">'+(win?confetti():'')+'</div>'}
 paint(h,cls);secsP();
}
function rankLine(){var r=rankOf();return '<div class="card c" style="text-align:center"><p class="eb">Your position</p><h2>'+ord(r.r)+' of '+r.n+'</h2><p class="sub">'+(me()?me()[2]:0)+' points</p></div>'}

/* ---------- boot ---------- */
if(!document.querySelector('#tt-party-style')){}
entry();
var qs0=new URLSearchParams(location.search);if(qs0.get('room')){try{mount.scrollIntoView({block:'start'})}catch(e){}}
})();
