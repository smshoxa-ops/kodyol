(function(){
var N=["Unranked","Bronze","Silver","Gold","Platinum","Diamond","Champion","Grand Champion"];
var COL=[["#777","#333"],["#ffc08a","#8a4a1c"],["#fff","#7d879c"],["#fff09a","#b87700"],["#bffcff","#1b8fa6"],["#9fd0ff","#2338d6"],["#e9b8ff","#6a12b8"],["#ff9ad5","#7a00ff"]];
var SH=["M50 8a42 42 0 1 1-.1 0Z","M50 6a44 44 0 1 1-.1 0Z","M50 4 90 27V73L50 96 10 73V27Z","M50 4 95 36 81 92H19L5 36Z","M50 2 63 22 94 18 82 50 94 82 63 78 50 98 37 78 6 82 18 50 6 18 37 22Z","M22 10H78L98 38 50 98 2 38Z","M50 2 66 18 98 8 88 52 72 82 50 98 28 82 12 52 2 8 34 18Z","M50 0 62 16 80 4 79 24 100 20 88 44 98 62 78 66 74 88 60 82 50 100 40 82 26 88 22 66 2 62 12 44 0 20 21 24 20 4 38 16Z"];
var LOGO="M27 62C23 46 28 36 31 27Q38 31 41 37Q46 27 52 22Q56 31 59 37Q64 32 70 29C76 40 78 52 73 63C68 75 32 76 27 62Z";
var uid=0;
function idx(e,g){return g<5?0:Math.min(7,1+Math.max(0,Math.floor((e-1000)/200)))}
function badge(i,s){var id="el"+(++uid),c=COL[i];return'<svg viewBox="-4 -4 108 112" width="'+s+'" height="'+s+'" role="img" aria-label="'+N[i]+'"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+c[0]+'"/><stop offset=".55" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[0]+'"/></linearGradient></defs><path d="'+SH[i]+'" fill="#000" opacity=".45" transform="translate(0 5)"/><path d="'+SH[i]+'" fill="url(#'+id+')" stroke="'+c[0]+'" stroke-width="2" stroke-linejoin="round"/><path d="'+SH[i]+'" fill="#140a22" stroke="'+c[0]+'" stroke-width="1.5" transform="translate(13 13) scale(.74)"/><path d="'+LOGO+'" fill="url(#'+id+')" stroke="#fff" stroke-opacity=".6"/><ellipse cx="43" cy="55" rx="4" ry="6.5" fill="#140a22"/><ellipse cx="57" cy="55" rx="4" ry="6.5" fill="#140a22"/>'+(i>5?'<path d="M50 6l5 8-5 8-5-8Z" fill="#fff"/>':'')+'</svg>'}
var css=`#elo{--b:#000;--c:#17171d;--t:#fff;position:fixed;inset:0;z-index:210;overflow:auto;background:var(--b);color:var(--t);font-family:system-ui;padding:calc(env(safe-area-inset-top,0px) + 14px) 14px 40px}
:root[data-theme=light] #elo{--b:#fff;--c:#f2eef7;--t:#1a0a24}@media(prefers-color-scheme:light){:root:not([data-theme=dark]) #elo{--b:#fff;--c:#f2eef7;--t:#1a0a24}}
#elo>div{max-width:440px;margin:auto}#elo button,.elc button{border:0;font:inherit;color:inherit;cursor:pointer}
.elh{display:flex;gap:12px;align-items:center;font-weight:900;font-size:22px}.elh button{width:44px;height:44px;border-radius:14px;background:var(--c)}
.elp{display:grid;grid-template-columns:1fr 1.15fr 1fr;align-items:end;gap:8px;margin:22px 0}.elp button{background:linear-gradient(var(--m),var(--c) 85%);border-radius:24px;padding:12px 4px;min-width:0;text-align:center;animation:elin .45s backwards}.elp b,.elr b{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.elp .p1{--m:#c99a00;min-height:235px}.elp .p2{--m:#7d879c;min-height:200px;animation-delay:.1s}.elp .p3{--m:#9a5524;min-height:180px;animation-delay:.18s}
.elav{display:inline-grid;place-items:center;width:64px;height:64px;border-radius:50%;background:#7b2fd0 center/cover;color:#fff;font-weight:900;border:3px solid #fff}.p1 .elav{width:88px;height:88px;border-color:#ffd23f;box-shadow:0 0 24px #ffd23f}
.elr{display:flex;align-items:center;gap:10px;width:100%;margin-top:9px;padding:10px 12px;border-radius:20px;background:var(--c);text-align:left;animation:elin .35s backwards}.elr .elav{width:42px;height:42px;border:0;flex:none}.elr b{flex:1}
.elbtn{display:block;width:100%;margin-top:14px;padding:15px;border-radius:18px;background:#8b3dff!important;color:#fff!important;font-weight:900!important}
.elc{margin:14px;padding:18px;border-radius:24px;background:linear-gradient(135deg,#2a0b4a,#14101f);color:#fff;text-align:center}.elc h3{margin:4px 0;font-size:24px}
.elbar{height:12px;border-radius:9px;background:#ffffff22;overflow:hidden;margin:10px 0}.elbar i{display:block;height:100%;background:linear-gradient(90deg,#8b3dff,#ff5fc8);transform-origin:left;animation:elbar 1s cubic-bezier(.2,.8,.2,1) backwards}
@keyframes elin{from{opacity:0;translate:0 20px}}@keyframes elbar{from{transform:scaleX(0)}}
#elx{position:fixed;inset:0;z-index:400;background:#05010cf5;color:#fff;font-family:system-ui;text-align:center;overflow:hidden;animation:elfade .6s}@keyframes elfade{from{opacity:0}}
#elx canvas,#elx .f{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}#elx .f{background:#fff;opacity:0}#elx .m{position:absolute;left:0;right:0;top:22%}#elx h1{font:900 italic 46px system-ui;margin:16px 0;color:#ffd23f;text-shadow:0 0 24px #ff8a00}#elx button{position:absolute;right:16px;top:calc(env(safe-area-inset-top,0px) + 16px);z-index:2;border:1px solid #fff6;background:#0008;color:#fff;border-radius:20px;padding:10px 20px}
@media(prefers-reduced-motion:reduce){#elo *,.elc *{animation:none!important}}`;
document.head.insertAdjacentHTML("beforeend","<style>"+css+"</style>");
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return"&#"+c.charCodeAt(0)+";"})}
function G(){return window.KG}
function me(){return G()&&G().auth.currentUser}
function ref(id){return G().doc(G().db,"elo",id)}
function tx(fn){return import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js").then(function(f){return f.runTransaction(G().db,fn)})}
var box,page=0;
function screen(t,h,back){page++;if(!box){box=document.createElement("div");box.id="elo";document.body.appendChild(box)}box.innerHTML='<div><div class="elh"><button aria-label="Назад">←</button>'+t+'</div>'+h+'</div>';box.scrollTop=0;box.querySelector("button").onclick=back||close}
function close(){page++;if(box)box.remove();box=null}
function av(u){var p=/^(https:|data:image\/)[^'"()\s\\]+$/.test(u.photo||"")?u.photo:"";return'<span class="elav"'+(p?' style="background-image:url(\''+p+'\')">':'>'+esc((u.name||"?")[0]))+'</span>'}
function board(){screen("Рейтинг ELO",'<p>Загружаю…</p>');var at=page,g=G();
 g.getDocs(g.query(g.collection(g.db,"elo"),g.orderBy("elo","desc"),g.limit(100))).then(function(q){
  var l=q.docs.map(function(d){return Object.assign({id:d.id},d.data())}).filter(function(x){return x.games>=5}).slice(0,50);
  return Promise.all(l.map(function(x){return g.getDoc(g.doc(g.db,"users",x.id)).then(function(s){return Object.assign(x,s.data()||{})}).catch(function(){return x})}))}).then(function(l){
  if(at!=page)return;
  function who(x){return esc(x.name||x.username||"Игрок")}
  var top=[1,0,2].map(function(n){var x=l[n];return x?'<button class="p'+(n+1)+'" data-u="'+esc(x.id)+'">'+(n?'':'👑<br>')+av(x)+'<b>'+who(x)+'</b>'+badge(idx(x.elo,x.games),44)+'<b>'+x.elo+' ELO</b><small>'+(n+1)+' место</small></button>':'<span></span>'}).join("");
  screen("Рейтинг ELO",(l.length?'<div class="elp">'+top+'</div>':'<p>Пока никто не прошёл калибровку. Сыграйте 5 матчей.</p>')+l.slice(3).map(function(x,n){return'<button class="elr" data-u="'+esc(x.id)+'" style="animation-delay:'+Math.min(n,8)*.05+'s"><span>'+(n+4)+'</span>'+av(x)+'<b>'+who(x)+'</b>'+badge(idx(x.elo,x.games),34)+'<span>'+x.elo+'</span></button>'}).join("")+'<button class="elbtn">⚔ Рейтинговый матч</button>');
  box.querySelector(".elbtn").onclick=play;
  box.querySelectorAll("[data-u]").forEach(function(b){b.onclick=function(){close();var k=document.getElementById("kgB");if(k)k.click();window.kdOpenU&&window.kdOpenU(b.dataset.u)}})
 }).catch(function(){if(at==page)screen("Рейтинг ELO",'<p>Не удалось загрузить. Проверьте интернет и правила базы.</p>')})}
/* матч: при старте сразу записывается поражение, результат заменяет его один раз */
function play(){if(!me())return screen("Матч",'<p>Войдите в аккаунт, чтобы играть на рейтинг.</p>');
 screen("Матч",'<p>10 вопросов. Если выйти до конца, засчитается поражение. Между матчами 1 минута.</p><button class="elbtn">Начать матч</button>');
 var b=box.querySelector(".elbtn");b.onclick=function(){b.disabled=true;var r=ref(me().uid),base,games;
  tx(function(t){return t.get(r).then(function(s){var d=s.data();base=d?d.elo:1000;games=d?d.games:0;var n={elo:Math.max(1000,base-16),base:base,games:games+1,open:true,st:G().serverTimestamp()};if(d)t.update(r,n);else t.set(r,n)})}).then(function(){ask(r,base,games)}).catch(function(){b.disabled=false;b.textContent="Не вышло. Подождите минуту и нажмите ещё раз"})}}
function ask(r,base,games){var A=window.kdQA,l=A.Q.map(function(x){return[x[0],x[1],x[1][x[2]]]}).concat(A.TF.map(function(x){return[x[0],["Правда","Ложь"],x[1]?"Правда":"Ложь"]})).sort(function(){return Math.random()-.5}).slice(0,10),n=0,ok=0;
 (function next(){var x=l[n];screen("Вопрос "+(n+1)+"/10",'<h3>'+x[0]+'</h3>'+x[1].map(function(o){return'<button class="elbtn">'+o+'</button>'}).join(""));var lock,at=page;
  box.querySelectorAll(".elbtn").forEach(function(b){b.onclick=function(){if(lock)return;lock=1;var good=b.textContent===new DOMParser().parseFromString(x[2],"text/html").body.textContent;ok+=good;b.style.setProperty("background",good?"#2f9e44":"#c92a4b","important");setTimeout(function(){if(at!=page)return;++n<l.length?next():finish(r,base,games,ok)},600)}})})()}
function finish(r,base,games,ok){screen("Матч",'<p>Сохраняю результат…</p>');
 var par=.5+Math.min(.4,Math.max(0,base-1000)/3000),nw=Math.max(1000,base+Math.round(32*(ok/l10-par)));
 tx(function(t){return t.get(r).then(function(s){var d=s.data();if(!d.open)throw 0;t.update(r,{elo:nw,open:false})})}).then(function(){
  var a=idx(base,games),z=idx(nw,games+1);
  screen("Итог",'<div class="elc">'+badge(z,120)+'<h3>'+ok+'/10</h3><p>'+(z?nw+' ELO ('+(nw>=base?'+':'')+(nw-base)+')':'Калибровка: '+(games+1)+'/5')+'</p></div><button class="elbtn">К рейтингу</button>');
  box.querySelector(".elbtn").onclick=board;if(z>a)rankUp(a,z,nw)
 }).catch(function(){screen("Матч",'<p>Результат не сохранён.</p><button class="elbtn">Повторить</button>');box.querySelector(".elbtn").onclick=function(){finish(r,base,games,ok)}})}
var l10=10;
function card(host,id,own){if(!G()||!me())return;G().getDoc(ref(id)).then(function(s){if(!host.isConnected)return;var d=s.data()||{elo:1000,games:0},i=idx(d.elo,d.games),el=document.createElement("div");el.className="elc";
 var lo=1000+(i-1)*200,h=badge(i,96)+'<h3>'+N[i].toUpperCase()+'</h3>';
 if(!i)h+='<p>Калибровка: '+d.games+'/5 матчей</p><div class="elbar"><i style="width:'+d.games*20+'%"></i></div>';
 else h+='<b>'+d.elo+' ELO</b><div class="elbar"><i style="width:'+(i<7?(d.elo-lo)/2:100)+'%"></i></div><p>'+(i<7?'До '+N[i+1]+' осталось '+(lo+200-d.elo)+' ELO.':'Высший ранг')+'</p>';
 el.innerHTML=h+(own?'<button class="elbtn">Рейтинг и матчи</button>':'');var old=host.querySelector(".elc");if(old)old.remove();var p=host.querySelector(".pcard");p?p.after(el):host.append(el);if(own)el.querySelector("button").onclick=board}).catch(function(){})}
function sound(big){try{var C=new(window.AudioContext||window.webkitAudioContext)();
 function tone(f,to,at,d,type,v){var o=C.createOscillator(),g=C.createGain(),t=C.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+.04);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(C.destination);o.start(t);o.stop(t+d)}
 tone(80,700,0,1.6,"sawtooth",.08);tone(160,30,1.7,1,"sine",.5);[523,659,784,1047].concat(big?[1319,1568,2093]:[]).forEach(function(f,i){tone(f,f,2.1+i*.12,.9,"triangle",.12)});return C}catch(e){}}
function rankUp(a,z,elo){var big=z==7,still=matchMedia("(prefers-reduced-motion:reduce)").matches,x=document.createElement("div");x.id="elx";
 x.innerHTML='<canvas></canvas><div class="f"></div><button>Skip</button><div class="m"><div class="o">'+badge(a,170)+'</div></div>';document.body.appendChild(x);
 var C=sound(big),T=[],raf,P=[],W=[],cv=x.querySelector("canvas"),c=cv.getContext("2d"),m=x.querySelector(".m"),o=x.querySelector(".o");cv.width=innerWidth;cv.height=innerHeight;
 function end(){T.forEach(clearTimeout);cancelAnimationFrame(raf);if(C)C.close();x.remove()}x.querySelector("button").onclick=end;
 function later(ms,f){T.push(setTimeout(f,still?0:ms))}
 function burst(n,col,v){var mid=cv.height*.34;W.push(10);for(var i=0;i<n;i++){var g=Math.random()*6.283,s=2+Math.random()*v;P.push([cv.width/2,mid,Math.cos(g)*s,Math.sin(g)*s,1,big?"hsl("+Math.random()*360+" 100% 70%)":col])}}
 function draw(){c.clearRect(0,0,cv.width,cv.height);c.globalCompositeOperation="lighter";P=P.filter(function(p){return p[4]>0});P.forEach(function(p){c.globalAlpha=p[4];c.strokeStyle=p[5];c.lineWidth=3;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[0]-p[2]*3,p[1]-p[3]*3);c.stroke();p[0]+=p[2];p[1]+=p[3];p[3]+=.08;p[4]-=.015});W=W.filter(function(r){return r<cv.width});W=W.map(function(r){c.globalAlpha=1-r/cv.width;c.strokeStyle=COL[z][0];c.lineWidth=7;c.beginPath();c.arc(cv.width/2,cv.height*.34,r,0,7);c.stroke();return r+12});raf=requestAnimationFrame(draw)}
 if(!still){draw();o.animate([{transform:"scale(.6)",filter:"brightness(1)"},{transform:"scale(1.35)",filter:"brightness(3) blur(2px)"}],{duration:1700,fill:"forwards",easing:"ease-in"})}
 function flash(){x.querySelector(".f").animate([{opacity:.9},{opacity:0}],600)}
 later(300,flash);
 later(1700,function(){flash();if(!still)burst(big?150:80,COL[a][0],11);m.innerHTML=badge(z,big?220:190)+'<h1>RANK UP!</h1><h2>'+N[z]+'</h2><h2>'+elo+' ELO</h2>';if(!still){m.firstChild.animate([{transform:"scale(0) rotateY(-540deg)",filter:"blur(12px)"},{transform:"scale(1.15) rotateY(0)",filter:"blur(0)",offset:.8},{transform:"scale(1)"}],{duration:900,easing:"ease-out"});burst(big?180:90,COL[z][0],14)}});
 if(big&&!still)[2600,3300,4000].forEach(function(t){later(t,function(){flash();burst(120,COL[z][0],16)})});
 T.push(setTimeout(function(){if(!still)m.animate([{},{transform:"translateY(-18vh) scale(.35)",opacity:0}],{duration:600,fill:"forwards"});T.push(setTimeout(end,600))},big?6500:4800))}
window.kdElo={board:board,card:card};
})();
