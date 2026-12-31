(function(){
var N=["Unranked","Bronze","Silver","Gold","Platinum","Diamond","Champion","Grand Champion"];
var COL=[["#777","#333"],["#ffc08a","#8a4a1c"],["#fff","#7d879c"],["#fff09a","#b87700"],["#bffcff","#1b8fa6"],["#9fd0ff","#2338d6"],["#e9b8ff","#6a12b8"],["#ff9ad5","#7a00ff"]];
var SH=["M50 8a42 42 0 1 1-.1 0Z","M50 6a44 44 0 1 1-.1 0Z","M50 4 90 27V73L50 96 10 73V27Z","M50 4 95 36 81 92H19L5 36Z","M50 2 63 22 94 18 82 50 94 82 63 78 50 98 37 78 6 82 18 50 6 18 37 22Z","M22 10H78L98 38 50 98 2 38Z","M50 2 66 18 98 8 88 52 72 82 50 98 28 82 12 52 2 8 34 18Z","M50 0 62 16 80 4 79 24 100 20 88 44 98 62 78 66 74 88 60 82 50 100 40 82 26 88 22 66 2 62 12 44 0 20 21 24 20 4 38 16Z"];
var LOGO="M27 62C23 46 28 36 31 27Q38 31 41 37Q46 27 52 22Q56 31 59 37Q64 32 70 29C76 40 78 52 73 63C68 75 32 76 27 62Z";
var uid=0;
var PER=25; /* ELO за каждый пройденный урок, один раз */
function idx(e){return Math.min(7,1+Math.max(0,Math.floor((e||0)/200)))}
function low(i){return (i-1)*200}
function badge(i,s){var id="el"+(++uid),c=COL[i];return'<svg viewBox="-4 -4 108 112" width="'+s+'" height="'+s+'" role="img" aria-label="'+N[i]+'"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+c[0]+'"/><stop offset=".55" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[0]+'"/></linearGradient></defs><path d="'+SH[i]+'" fill="#000" opacity=".45" transform="translate(0 5)"/><path d="'+SH[i]+'" fill="url(#'+id+')" stroke="'+c[0]+'" stroke-width="2" stroke-linejoin="round"/><path d="'+SH[i]+'" fill="#140a22" stroke="'+c[0]+'" stroke-width="1.5" transform="translate(13 13) scale(.74)"/><path d="'+LOGO+'" fill="url(#'+id+')" stroke="#fff" stroke-opacity=".6"/><ellipse cx="43" cy="55" rx="4" ry="6.5" fill="#140a22"/><ellipse cx="57" cy="55" rx="4" ry="6.5" fill="#140a22"/>'+Array.from({length:Math.min(i,4)},function(_,k){return'<circle cx="'+(50+(k-(Math.min(i,4)-1)/2)*9)+'" cy="81" r="2.8" fill="'+c[0]+'"/>'}).join("")+(i>5?'<path d="M50 6l5 8-5 8-5-8Z" fill="#fff"/>':'')+'</svg>'}
var css=`#elo{--b:#000;--c:#17171d;--t:#fff;position:fixed;inset:0;z-index:210;overflow:auto;background:var(--b);color:var(--t);font-family:system-ui;padding:calc(env(safe-area-inset-top,0px) + 14px) 14px 40px}
:root[data-theme=light] #elo{--b:#fff;--c:#f2eef7;--t:#1a0a24}@media(prefers-color-scheme:light){:root:not([data-theme=dark]) #elo{--b:#fff;--c:#f2eef7;--t:#1a0a24}}
#elo>div{max-width:440px;margin:auto}#elo button,.elc button{border:0;font:inherit;color:inherit;cursor:pointer}
.elh{display:flex;gap:12px;align-items:center;font-weight:900;font-size:22px}.elh button{width:44px;height:44px;border-radius:14px;background:var(--c)}
.elt{position:relative;display:grid;grid-template-columns:1fr 1fr;margin:18px 0 0;padding:4px;border-radius:30px;background:var(--c)}.elt i{position:absolute;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:26px;background:linear-gradient(90deg,#8b3dff,#ff5fc8)}.elt.r i{left:50%;animation:elr .3s}.elt:not(.r) i{animation:ell .3s}#elo .elt button{position:relative;background:none;padding:11px;font-weight:800}
@keyframes elr{from{left:4px}}@keyframes ell{from{left:50%}}
.elp{display:grid;grid-template-columns:1fr 1.15fr 1fr;align-items:end;gap:6px;margin:34px 0 18px;background:radial-gradient(ellipse at 50% 30%,#8b3dff55,transparent 70%)}#elo .elp button{background:none;padding:0;min-width:0;text-align:center}.elp b,.elr b{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.elw{display:block;position:relative;animation:elin .5s .35s backwards}.crown{display:block;font-size:30px;animation:elcr 2s ease-in-out infinite}@keyframes elcr{50%{translate:0 -6px}}
.elpts{display:inline-block;margin:5px 0 9px;padding:3px 10px;border-radius:14px;background:#ffd23f;color:#2a1600;font-size:13px;font-weight:800}
.eld{display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:20px 20px 6px 6px;background:linear-gradient(#a855f7,#8b3dff22);color:#fff;transform-origin:bottom;animation:elup .6s cubic-bezier(.2,.9,.3,1.2) backwards}.eld em{font:900 italic 60px system-ui;text-shadow:0 4px 0 #0004}.p1 .eld{height:170px;background:linear-gradient(#ff5fc8,#8b3dff33)}.p2 .eld{height:128px;animation-delay:.12s}.p3 .eld{height:104px;animation-delay:.22s}@keyframes elup{from{transform:scaleY(0)}}
.elr{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;margin-top:9px;padding:10px 12px;border-radius:20px;background:var(--c);text-align:left;animation:elin .35s backwards}.elr .elav{width:42px;height:42px;border:0;flex:none}.elr b{flex:1;min-width:0}.elr small{display:block;opacity:.65;font-weight:500}.elgo{background:#6d5dfc;color:#fff;border-radius:16px;padding:6px 12px;font-size:12px;font-weight:800}
.elav{display:inline-grid;place-items:center;width:64px;height:64px;border-radius:50%;background:#7b2fd0 center/cover;color:#fff;font-weight:900;border:3px solid #fff}.p1 .elav{width:88px;height:88px;border-color:#ffd23f;box-shadow:0 0 24px #ffd23f}
.elr{display:flex;align-items:center;gap:10px;width:100%;margin-top:9px;padding:10px 12px;border-radius:20px;background:var(--c);text-align:left;animation:elin .35s backwards}.elr .elav{width:42px;height:42px;border:0;flex:none}.elr b{flex:1}
.elbtn{display:block;width:100%;margin-top:14px;padding:15px;border-radius:18px;background:#8b3dff!important;color:#fff!important;font-weight:900!important}
.elc{margin:14px;padding:18px;border-radius:24px;background:linear-gradient(135deg,#2a0b4a,#14101f);color:#fff;text-align:center}.elc h3{margin:4px 0;font-size:24px}
.elbar{height:12px;border-radius:9px;background:#ffffff22;overflow:hidden;margin:10px 0}.elbar i{display:block;height:100%;background:linear-gradient(90deg,#8b3dff,#ff5fc8);transform-origin:left;animation:elbar 1s cubic-bezier(.2,.8,.2,1) backwards}
@keyframes elin{from{opacity:0;translate:0 20px}}@keyframes elbar{from{transform:scaleX(0)}}
#elx{position:fixed;inset:0;z-index:400;background:#05010cf5;color:#fff;font-family:system-ui;text-align:center;overflow:hidden;animation:elfade .6s}@keyframes elfade{from{opacity:0}}
#elx canvas,#elx .f{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}#elx .f{background:#fff;opacity:0}#elx .m{position:absolute;left:0;right:0;top:22%}#elx h1{font:900 italic 46px system-ui;margin:16px 0;color:#ffd23f;text-shadow:0 0 24px #ff8a00}#elx button{position:absolute;right:16px;top:calc(env(safe-area-inset-top,0px) + 16px);z-index:2;border:1px solid #fff6;background:#0008;color:#fff;border-radius:20px;padding:10px 20px}
#elo.lb{padding:0;background:var(--b)}#elo.lb>div{min-height:100%;background:linear-gradient(#9b5cff,#c654f5 300px,#ee6fd8 520px,var(--b) 521px);position:relative}
#elo.lb .elh{position:sticky;top:0;z-index:4;justify-content:center;color:#fff;background:#9b5cff;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 8px;font-size:18px;font-weight:700}#elo.lb .elh button{position:absolute;left:10px;bottom:6px;background:none;font-size:24px}
#elo.lb .elt{position:sticky;top:calc(env(safe-area-inset-top,0px) + 62px);z-index:4;margin:0 22px;padding:0;background:#ff7fd0;color:#fff;box-shadow:0 6px 18px #7a1fa055}#elo.lb .elt i{top:0;bottom:0;left:0;width:50%;background:#ff4fb8;border-radius:30px}#elo.lb .elt.r i{left:50%}#elo.lb .elt button+button{border-left:1px solid #ffffff55;border-radius:0}
#elo.lb .elp{margin:14px 0 0;gap:0;padding:0 14px;color:#fff;background:repeating-conic-gradient(from 0deg at 50% 24%,#ffffff1f 0 9deg,transparent 0 22deg);height:430px;overflow:hidden}
#elo.lb .elp button{display:flex;flex-direction:column;align-items:center;align-self:end;height:100%;justify-content:flex-end}
#elo.lb .elp .elav{width:78px;height:78px;border:3px solid #ffffffaa;box-shadow:0 8px 20px #4a107055}#elo.lb .elp .p1 .elav{width:104px;height:104px;border-color:#fff}
#elo.lb .elw u{position:absolute;bottom:-4px;width:26px;height:26px;line-height:26px;border-radius:50%;background:#ffc93c;color:#fff;text-decoration:none;box-shadow:0 0 0 3px #fff7}.p2 .elw u{left:-2px}.p3 .elw u{right:-2px}
#elo.lb .crown{position:absolute;right:-10px;top:-18px;rotate:22deg;z-index:2;animation:elcr 2s ease-in-out infinite}
#elo.lb .elp b{width:100%;margin:8px 0 14px;font-size:15px}
#elo.lb .eld{position:relative;width:100%;justify-content:flex-start;padding-top:8px;box-sizing:border-box;border-radius:0;background:linear-gradient(#ffd9f6ee,#ffb6ee88 55%,#ff9be011)}
#elo.lb .eld:before{content:"";position:absolute;left:0;right:0;bottom:100%;height:13px;background:#fff1fc;clip-path:polygon(12% 0,88% 0,100% 100%,0 100%)}
#elo.lb .p1 .eld{height:218px;z-index:1;box-shadow:0 0 22px #7a1fa044}#elo.lb .p2 .eld{height:168px}#elo.lb .p3 .eld{height:154px}
#elo.lb .elpts{margin:0;padding:3px 14px;background:#ffd76a;color:#fff;font-size:12px;box-shadow:0 3px 8px #c2569955}.eld small{font-weight:800;color:#f0a51e;font-size:14px;margin-top:3px}#elo.lb .eld em{color:#fff;font-size:68px;font-style:normal;line-height:1.1;text-shadow:0 4px 14px #d453b877}
.sheet{position:relative;z-index:3;margin-top:-22px;padding:18px 18px 40px;border-radius:30px 30px 0 0;background:var(--b);color:var(--t);min-height:240px;animation:elin .5s .25s backwards}
#elo .aim{position:absolute;right:18px;top:-24px;width:46px;height:46px;border-radius:16px;background:#ff7f9f;color:#fff;font-size:28px;box-shadow:0 6px 16px #ff4f8f66}
#elo.lb .sheet .elr{margin:0;padding:12px 2px;border-radius:0;background:none;border-bottom:1px solid #8884}#elo.lb .elgo{background:#5b7cfa;padding:8px 14px}
#elo.rk .elt button{color:var(--t)}
.rs{display:flex;gap:4px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:14px -14px 0;padding:14px calc(50% - 40px);position:relative}
#elo .rt{flex:0 0 96px;scroll-snap-align:center;position:relative;background:none;padding:6px 0;opacity:.65;scale:.85;transition:.3s}#elo .rt.on{opacity:1;scale:1.12}.rt span{display:block;font-size:12px;font-weight:800}
.rt.on svg{filter:drop-shadow(0 0 14px var(--rc))}.rt.me svg{animation:rkp 2s ease-in-out infinite}@keyframes rkp{50%{filter:drop-shadow(0 0 22px var(--rc));translate:0 -4px}}.rt.lk svg{filter:grayscale(.7)}.rt u{position:absolute;right:14px;top:58px;font-size:15px;text-decoration:none}
.rbody{text-align:center;animation:elin .4s}.rbody h2{margin:6px 0 0}.rr{margin:2px 0;opacity:.65;font-size:13px}.ri{font-weight:800}
.need{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.need span{border:1px solid var(--rc);border-radius:20px;padding:4px 10px;font-size:12px}
.pods{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:8px;align-items:end;margin:18px 0 6px;padding-top:12px;background:radial-gradient(ellipse at 50% 35%,color-mix(in srgb,var(--rc) 40%,transparent),transparent 70%)}
#elo .pd{--m:#c9d1e0;display:flex;flex-direction:column;align-items:center;min-width:0;padding:0;background:none;animation:elin .45s backwards}#elo .pd.d1{--m:#ffd23f}#elo .pd.d3{--m:#d98a4e}
.pd .elav{border-color:var(--m);box-shadow:0 0 16px var(--m)}.d1 .elav{width:86px;height:86px}.pd em{font-style:normal;font-size:24px}.pd b{max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;margin-top:6px;font-size:13px}.pd small{color:var(--m);font-weight:800}
.pd i{width:100%;height:56px;margin-top:6px;border-radius:14px 14px 4px 4px;border-top:3px solid var(--m);background:linear-gradient(color-mix(in srgb,var(--m) 35%,transparent),transparent);font:900 30px system-ui;line-height:56px;color:var(--m)}.d1 i{height:92px;line-height:92px}.d2 i{height:70px;line-height:70px}
.elr strong{margin-left:auto}.elr.you{outline:2px solid #b44cff}
.pelo{position:relative;display:inline-flex;align-items:center;align-self:flex-start;gap:9px;max-width:100%;margin-top:10px;padding:4px 15px 4px 4px;border-radius:40px;background:#08070a!important;color:#fff!important;box-shadow:0 0 0 1px #ffffff1f}
.pelo:after{content:"";position:absolute;left:10px;right:45%;bottom:-7px;height:9px;border-radius:50%;background:var(--r1);filter:blur(9px);opacity:.7;animation:pgl 3s ease-in-out infinite}@keyframes pgl{50%{opacity:.25}}
.pid .pelo .pk{display:flex;align-items:center;gap:6px;overflow:visible;padding:3px;border-radius:30px;background:linear-gradient(135deg,var(--r1),var(--rc));color:#fff}
.pk em{font:900 15px system-ui;font-style:normal;padding-left:8px;text-shadow:0 1px 3px #000a}.pk em:empty{display:none}
.pk i{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#08070a}.pelo>b{font:900 20px/1 system-ui;color:#fff;overflow:visible}
.pid .pelo>b{display:block;font-size:20px}
.pid b{white-space:normal}
.est{max-width:560px;margin:14px auto;animation:elin .4s}.est .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.est .g>div,.gc{padding:14px;border-radius:18px;border:1px solid #8b3dff44;background:linear-gradient(135deg,#8b3dff1f,#8b3dff08)}.est b{display:block;font-size:22px}.est span{font-size:12px;opacity:.65}.est em{font-style:normal;color:#35d07f}.est s{text-decoration:none;color:#ff5c7a}
.gc{margin-top:8px}.gc>b{color:var(--t,inherit)}.gc>b.dn{color:#ff5c7a}.ch{display:block;width:100%;height:150px;margin-top:8px}.ch .ln{fill:none;stroke:#ff6a1f;stroke-width:3;stroke-linejoin:round;vector-effect:non-scaling-stroke;filter:drop-shadow(0 0 6px #ff6a1f)}@keyframes chd{from{opacity:0}}
@media(prefers-reduced-motion:reduce){.pelo:after,.est,.est *{animation:none!important}}
@media(prefers-reduced-motion:reduce){#elo *,.elc *{animation:none!important}}.est .gc{position:relative;overflow:hidden;width:100%;max-width:100%;height:160px;box-sizing:border-box;margin:0 0 8px;padding:16px 18px;border-radius:12px;border:1px solid #ffffff26;background:linear-gradient(160deg,#0b0d11 30%,#1b1f27);color:#fff}.est .gc>b,.est .gc>span{position:relative;z-index:1;display:block;text-align:left}.est .gc>b{color:#fff;font-size:30px;line-height:1.1}.est .gc>span{color:#a9adb6;opacity:1;font-size:13px;margin-top:2px}.est .gc>.ch{position:absolute;left:0;bottom:0;width:100%;height:100%;margin:0}.est .g>div{border-radius:12px;border:1px solid #ffffff26;background:linear-gradient(160deg,#0b0d11 30%,#1b1f27);color:#fff}.est .g>div b{color:#fff}.est .g>div span{color:#a9adb6;opacity:1}
.pid .pelo{gap:0;height:48px;box-sizing:border-box;padding:3px 18px 3px 3px;border-radius:30px;background:#0d0e11!important;box-shadow:0 0 0 1px #ffffff14,0 4px 14px #0008;transition:scale .35s ease;animation:pin .7s cubic-bezier(.2,.8,.2,1) backwards}.pid .pelo:after{display:none}.pid .pelo:hover{scale:1.05}.pid .pelo:active{scale:.97}.pid .pelo .pk{height:42px;box-sizing:border-box;gap:7px;padding:2px 2px 2px 11px;border-radius:24px;background:#ffd138;animation:pglow 3.2s ease-in-out infinite}.pid .pelo .pk em{padding:0;color:#0d0e11;font:900 17px/1 system-ui;text-shadow:none}.pid .pelo .pk em:empty{display:block}.pid .pelo .pk em:empty:before{content:"#—"}.pid .pelo .pk i{width:38px;height:38px}.pid .pelo .pk i svg{animation:psw 4.5s ease-in-out infinite}.pid .pelo>b{padding-left:13px;font:900 22px/1 system-ui;font-variant-numeric:tabular-nums;white-space:nowrap}@keyframes pin{from{opacity:0;translate:-18px 0}}@keyframes pglow{0%,100%{box-shadow:0 0 6px #ffd13855}50%{box-shadow:0 0 14px #ffd138aa}}@keyframes psw{0%,100%{translate:0 0;rotate:-3deg}50%{translate:0 -1px;rotate:3deg}}@media(prefers-reduced-motion:reduce){.pid .pelo,.pid .pelo *{animation:none!important}}
`;
document.head.insertAdjacentHTML("beforeend","<style>"+css+"</style>");
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return"&#"+c.charCodeAt(0)+";"})}
function G(){return window.KG}
function me(){return G()&&G().auth.currentUser}
function ref(id){return G().doc(G().db,"elo",id)}
function tx(fn){return import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js").then(function(f){return f.runTransaction(G().db,fn)})}
var box,page=0;
function screen(t,h,back){page++;if(!box){box=document.createElement("div");box.id="elo";document.body.appendChild(box)}box.className="";box.innerHTML='<div><div class="elh"><button aria-label="Назад">←</button>'+t+'</div>'+h+'</div>';box.scrollTop=0;box.querySelector("button").onclick=back||close}
function close(){page++;if(box)box.remove();box=null}
function av(u){var p=/^(https:|data:image\/)[^'"()\s\\]+$/.test(u.photo||"")?u.photo:"";return'<span class="elav"'+(p?' style="background-image:url(\''+p+'\')">':'>'+esc((u.name||"?")[0]))+'</span>'}
function board(tab){if(tab!=="rp")return ranks();tab="rp";var rp=tab==="rp",unit=rp?" очков":" ELO";
 var head='<div class="elt'+(rp?'':' r')+'"><i></i><button data-t="rp">Очки</button><button data-t="elo">ELO</button></div>';
 function show(h){screen("Таблица лидеров",head+h);box.className="lb";box.querySelectorAll("[data-t]").forEach(function(b){b.onclick=function(){if(b.dataset.t!==tab)board(b.dataset.t)}})}
 if(!me())return show('<p>Войдите в аккаунт, чтобы видеть рейтинг.</p>');
 show('<p>Загружаю…</p>');var at=page,g=G(),col=rp?"games":"elo",key=rp?"rp":"elo";
 var hist=rp?g.getDoc(g.doc(g.db,"games",me().uid)).then(function(s){return(s.data()||{}).hist||[]}).catch(function(){return[]}):Promise.resolve([]);
 Promise.all([g.getDocs(g.query(g.collection(g.db,col),g.orderBy(key,"desc"),g.limit(100))).catch(function(){return{docs:[]}}),g.getDocs(g.query(g.collection(g.db,"users"),g.limit(100)))]).then(function(res){
  var m={};res[1].docs.forEach(function(d){m[d.id]=Object.assign({},d.data(),{id:d.id,games:0,rp:0,elo:1000})});
  var extra=res[0].docs.filter(function(d){var x=d.data();if(m[d.id]){Object.assign(m[d.id],rp?{rp:x.rp||0}:{elo:x.elo,games:x.games});return false}return true});
  extra.forEach(function(d){m[d.id]=Object.assign({},d.data(),{id:d.id})});
  function val(x){return rp?x.rp:x.games>=5?x.elo:x.games-5}
  var l=Object.keys(m).map(function(k){return m[k]}).sort(function(a,b){return val(b)-val(a)}).slice(0,50);
  return Promise.all([l,hist])}).then(function(r){
  if(at!=page)return;var l=r[0];
  function who(x){return esc(x.name||x.username||"Игрок")+(x.id===me().uid?" (вы)":"")}
  function pts(x){return rp?x.rp+" очков":x.games>=5?x.elo+" ELO":"Калибровка "+(x.games||0)+"/5"}
  function rank(x,s){return rp?'':badge(idx(x.elo,x.games),s)}
  var top=[1,0,2].map(function(n){var x=l[n],v=!x?'—':rp?x.rp:x.games>=5?x.elo:x.games+"/5",lb=rp?"Очки":x&&x.games>=5?"ELO":"Калибровка";return'<button class="p'+(n+1)+'"'+(x?' data-u="'+esc(x.id)+'"':' disabled')+'><span class="elw">'+(n?'':'<svg class="crown" viewBox="0 0 40 30" width="44"><path d="M3 27L1 6l11 9L20 1l8 14 11-9-2 21Z" fill="#ffd23f" stroke="#f29d00" stroke-width="2" stroke-linejoin="round"/></svg>')+(x?av(x):'<span class="elav">?</span>')+(n&&x?'<u>★</u>':'')+'</span><b>'+(x?who(x):'Свободно')+'</b><span class="eld"><span class="elpts">'+lb+'</span><small>'+v+'</small><em>'+(n+1)+'</em></span></button>'}).join("");
  var rows=l.slice(3).map(function(x,n){return'<button class="elr" data-u="'+esc(x.id)+'" style="animation-delay:'+(.3+Math.min(n,8)*.06)+'s"><span>'+(n+4)+'</span>'+av(x)+'<b>'+who(x)+'<small>'+pts(x)+'</small></b>'+rank(x,32)+'<span class="elgo">Профиль</span></button>'}).join("");
  show('<div class="elp">'+top+'</div><div class="sheet"><button class="aim" aria-label="Найти меня">◎</button>'+rows+(rp?'<h3>Моя история</h3>'+(r[1].length?r[1].map(function(h){return'<div class="elr">'+esc(h)+'</div>'}).join(""):'<p>Пока пусто.</p>'):'<button class="elbtn">⚔ Матч-викторина</button>')+'</div>');
  box.querySelector(".aim").onclick=function(){var i=l.findIndex(function(x){return x.id===me().uid}),el=i<3?box:box.querySelectorAll(".sheet [data-u]")[i-3];if(i<3)box.scrollTo({top:0,behavior:"smooth"});else if(el){el.scrollIntoView({block:"center",behavior:"smooth"});el.animate([{background:"#8b3dff55"},{background:"transparent"}],1500)}};
  var m=box.querySelector(".elbtn");if(m)m.onclick=play;
  box.querySelectorAll("[data-u]").forEach(function(b){b.onclick=function(){close();var k=document.getElementById("kgB");if(k)k.click();window.kdOpenU&&window.kdOpenU(b.dataset.u)}})
 }).catch(function(){if(at==page)show('<p>Не удалось загрузить. Проверьте интернет'+(rp?'.':' и правила базы.')+'</p>')})}
function num(n){return Number(n).toLocaleString("ru-RU")}
function ranks(){
 var head='<div class="elt r"><i></i><button data-t="rp">Очки</button><button data-t="elo">ELO</button></div>';
 function show(h){screen("Ранги",head+h);box.className="rk";box.querySelector("[data-t=rp]").onclick=function(){board("rp")}}
 if(!me())return show('<p>Войдите в аккаунт, чтобы видеть рейтинг.</p>');
 show('<p>Загружаю…</p>');var at=page,g=G(),uid=me().uid;
 g.getDocs(g.query(g.collection(g.db,"users"),g.limit(1000))).then(function(r){
  var m={};r.docs.forEach(function(d){var x=d.data();m[d.id]=Object.assign({},x,{id:d.id,elo:(x.lessons||0)*PER})});
  var my=window.kdApi.stats().n*PER;if(m[uid])m[uid].elo=my;
   var all=Object.keys(m).map(function(k){return m[k]}).sort(function(a,b){return b.elo-a.elo}),mine=idx(my),sel=mine;
   var tiles=N.slice(1).map(function(n,k){var i=k+1;return'<button class="rt'+(i===mine?' me':'')+(i>mine?' lk':'')+'" data-i="'+i+'" style="--rc:'+COL[i][1]+'">'+badge(i,78)+(i>mine?'<u>🔒</u>':'')+'<span>'+n+'</span></button>'}).join("");
   show('<div class="rs">'+tiles+'</div><div class="rbody"></div><button class="elbtn">⚔ Рейтинговый матч</button>');
   var strip=box.querySelector(".rs"),body=box.querySelector(".rbody");
   box.querySelector(".elbtn").onclick=play;
   function pick(i,smooth){sel=i;var lo=low(i),list=all.filter(function(x){return idx(x.elo)===i});
    strip.querySelectorAll(".rt").forEach(function(b){var on=+b.dataset.i===i;b.classList.toggle("on",on);if(on)strip.scrollTo({left:b.offsetLeft-(strip.clientWidth-b.offsetWidth)/2,behavior:smooth?"smooth":"auto"})});
    var info=i<mine?"Ранг пройден":i===mine?(i<7?"Ваш ранг. До "+N[i+1]+" нужно набрать "+(low(i+1)-my)+" ELO":"Ваш ранг, высший"):"Осталось "+(lo-my)+" ELO до открытия";
    var need=N.map(function(n,j){return j>mine?'<span style="--rc:'+COL[j][1]+'">'+n+' +'+(low(j)-my)+'</span>':''}).join("");
    var pod=[1,0,2].map(function(k){var x=list[k];return'<button class="pd d'+(k+1)+'"'+(x?' data-u="'+esc(x.id)+'"':' disabled')+'>'+(k?'':'<em>👑</em>')+(x?av(x):'<span class="elav">?</span>')+'<b>'+(x?esc(x.name||x.username||"Игрок"):"Свободно")+'</b><small>'+(x?num(x.elo)+" ELO":"—")+'</small><i>'+(k+1)+'</i></button>'}).join("");
    var rows=list.slice(3).map(function(x,n){return'<button class="elr'+(x.id===uid?' you':'')+'" data-u="'+esc(x.id)+'"><span>'+(n+4)+'</span>'+av(x)+'<b>'+esc(x.name||x.username||"Игрок")+(x.id===uid?" (вы)":"")+'</b><strong>'+num(x.elo)+'</strong></button>'}).join("");
    body.style.setProperty("--rc",COL[i][1]);
    body.innerHTML='<h2>'+N[i]+'</h2><p class="rr">'+(i<7?lo+"–"+(lo+199):"от "+lo)+' ELO, игроков: '+list.length+'</p><p class="ri">'+info+'</p><div class="need">'+need+'</div><div class="pods">'+pod+'</div>'+rows;
    body.querySelectorAll("[data-u]").forEach(function(b){b.onclick=function(){close();var k=document.getElementById("kgB");if(k)k.click();window.kdOpenU&&window.kdOpenU(b.dataset.u)}})}
   strip.querySelectorAll(".rt").forEach(function(b){b.onclick=function(){pick(+b.dataset.i,true)}});pick(mine)
 }).catch(function(){if(at==page)show('<p>Не удалось загрузить. Проверьте интернет и правила базы.</p>')})}
/* матч: при старте сразу записывается поражение, результат заменяет его один раз */
/* если новые правила ещё не опубликованы, матч сохраняется без истории */
function save(f){return f(true).catch(function(e){if(e&&e.code==="permission-denied")return f(false);throw e})}
function play(){if(!me())return screen("Матч",'<p>Войдите в аккаунт, чтобы играть на рейтинг.</p>');
 screen("Матч",'<p>10 вопросов. Если выйти до конца, засчитается поражение. Между матчами 1 минута.</p><button class="elbtn">Начать матч</button>');
 var b=box.querySelector(".elbtn");b.onclick=function(){b.disabled=true;var r=ref(me().uid),base,games;
  save(function(withH){return tx(function(t){return t.get(r).then(function(s){var d=s.data();base=d?d.elo:1000;games=d?d.games:0;var n={elo:Math.max(1000,base-16),base:base,games:games+1,open:true,st:G().serverTimestamp()};if(withH)n.h=((d&&d.h)||[]).slice(-49).concat({e:n.elo,d:n.elo-base,c:0});if(d)t.update(r,n);else t.set(r,n)})})}).then(function(){ask(r,base,games)}).catch(function(){b.disabled=false;b.textContent="Не вышло. Подождите минуту и нажмите ещё раз"})}}
function ask(r,base,games){var A=window.kdQA,l=A.Q.map(function(x){return[x[0],x[1],x[1][x[2]]]}).concat(A.TF.map(function(x){return[x[0],["Правда","Ложь"],x[1]?"Правда":"Ложь"]})).sort(function(){return Math.random()-.5}).slice(0,10),n=0,ok=0;
 (function next(){var x=l[n];screen("Вопрос "+(n+1)+"/10",'<h3>'+x[0]+'</h3>'+x[1].map(function(o){return'<button class="elbtn">'+o+'</button>'}).join(""));var lock,at=page;
  box.querySelectorAll(".elbtn").forEach(function(b){b.onclick=function(){if(lock)return;lock=1;var good=b.textContent===new DOMParser().parseFromString(x[2],"text/html").body.textContent;ok+=good;b.style.setProperty("background",good?"#2f9e44":"#c92a4b","important");setTimeout(function(){if(at!=page)return;++n<l.length?next():finish(r,base,games,ok)},600)}})})()}
function finish(r,base,games,ok){screen("Матч",'<p>Сохраняю результат…</p>');
 var par=.5+Math.min(.4,Math.max(0,base-1000)/3000),nw=Math.max(1000,base+Math.round(32*(ok/l10-par)));
 save(function(withH){return tx(function(t){return t.get(r).then(function(s){var d=s.data();if(!d.open)throw 0;var n={elo:nw,open:false};if(withH)n.h=(d.h||[]).slice(0,-1).concat({e:nw,d:nw-base,c:ok});t.update(r,n)})})}).then(function(){
  screen("Итог",'<div class="elc">'+'<h3>'+ok+'/10</h3><p>'+nw+' очков матча ('+(nw>=base?'+':'')+(nw-base)+')'+'</p></div><button class="elbtn">К рейтингу</button>');
  box.querySelector(".elbtn").onclick=ranks
 }).catch(function(){screen("Матч",'<p>Результат не сохранён.</p><button class="elbtn">Повторить</button>');box.querySelector(".elbtn").onclick=function(){finish(r,base,games,ok)}})}
var l10=10;
function chart(n){
 var v=[0];for(var k=1;k<=n;k++)v.push(k*PER);if(!n)v.push(0);
 var mx=Math.max(PER,n*PER),d="M"+v.map(function(y,i){return(i*300/(v.length-1)).toFixed(1)+","+(n?82-y/mx*44:66).toFixed(1)}).join("L"),id="cg"+(++uid);
 return'<svg class="ch" viewBox="0 0 300 120" preserveAspectRatio="none" role="img" aria-label="График ELO"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff6a1f" stop-opacity=".38"/><stop offset="1" stop-color="#ff6a1f" stop-opacity="0"/></linearGradient></defs><path d="'+d+'L300,120L0,120Z" fill="url(#'+id+')"/><path class="ln" d="'+d+'"/></svg>'}
function card(host,id,own){if(!G()||!me()||!window.kdApi)return;G().getDoc(G().doc(G().db,"users",id)).then(function(s){if(!host.isConnected)return;
 var st=own?window.kdApi.stats():{n:(s.data()||{}).lessons||0},elo=st.n*PER,i=idx(elo);
 var pid=host.querySelector(".pid");if(pid){var o=pid.querySelector(".pelo");if(o)o.remove();var c=document.createElement("button");c.className="pelo";c.style.setProperty("--rc",COL[i][1]);c.style.setProperty("--r1",COL[i][0]);c.setAttribute("aria-label",N[i]+", "+elo+" ELO");c.innerHTML='<span class="pk"><em></em><i>'+badge(i,32)+'</i></span><b>0</b>';c.onclick=ranks;pid.append(c);
  /* плавный счётчик ELO */
  var b=c.querySelector("b"),t0=0,still=matchMedia("(prefers-reduced-motion:reduce)").matches;
  (function step(t){t0=t0||t||0;var p=still?1:t?Math.min(1,(t-t0)/1100):0;b.textContent=Math.round(elo*(1-Math.pow(1-p,3))).toLocaleString("en-US");if(p<1)requestAnimationFrame(step)})();
  /* место в рейтинге */
  if(st.n>0)G().getDocs(G().query(G().collection(G().db,"users"),G().orderBy("lessons","desc"),G().limit(1000))).then(function(q){var place=q.docs.filter(function(x){return x.id!==id&&x.data().lessons>st.n}).length+1;c.querySelector("em").textContent="#"+place}).catch(function(){})}
 function tile(v,t){return'<div><b>'+v+'</b><span>'+t+'</span></div>'}
 var tiles=tile(st.n,"Пройдено уроков")+tile(N[i],"Ранг")+(own?tile(num(st.xp),"Всего XP")+tile(st.stars,"Звёзд за уроки"):'');
 var el=document.createElement("div");el.className="est";
 el.innerHTML='<div class="gc"><b>'+(elo?'+':'')+elo+'</b><span>Изменение ELO'+(i<7?', до '+N[i+1]+': '+(low(i+1)-elo):'')+'</span>'+chart(st.n)+'</div><div class="g">'+tiles+'</div>'+(own?'<button class="elbtn">Ранги и рейтинг</button>':'');
 var old=host.querySelector(".est");if(old)old.remove();var pc=host.querySelector(".pcard");pc?pc.after(el):host.append(el);if(own)el.querySelector(".elbtn").onclick=ranks}).catch(function(){})}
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
