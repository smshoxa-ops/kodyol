import{getApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getAuth}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import{getFirestore,doc,getDocFromServer}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const $=id=>document.getElementById(id),L=(ru,uz,en)=>window.lang=="ru"?ru:window.lang=="uz"?uz:en;
const css=document.createElement("style");css.textContent=`
body{overscroll-behavior-y:contain}
.kn-pill{position:fixed;z-index:2000;left:50%;top:calc(10px + env(safe-area-inset-top,0px));transform:translateX(-50%);display:flex;gap:8px;align-items:center;white-space:nowrap;padding:9px 16px;border:0;border-radius:30px;background:#211b2a;color:#fff;font:600 14px system-ui;box-shadow:0 6px 20px #0005}
.kn-pill i,#kn-ptr{width:16px;height:16px;border-radius:50%;border:2px solid #b584f5;border-top-color:transparent}
.kn-pill i,#kn-ptr.go{animation:kn-r .8s linear infinite}
#kn-ptr{position:fixed;z-index:1999;left:calc(50% - 14px);top:calc(env(safe-area-inset-top,0px) - 44px);width:22px;height:22px;background:#fff;box-shadow:0 2px 12px #0005;border-width:3px;transition:translate .25s,opacity .25s;opacity:0;pointer-events:none}
@keyframes kn-r{to{rotate:360deg}}@keyframes kn-in{from{opacity:0;translate:24px 0}}
.kn-in>.wrap{animation:kn-in .22s ease-out}`;document.head.append(css);
/* статус сети */
let pill,hide;
function status(text,spin,retry){clearTimeout(hide);pill?.remove();pill=null;if(!text)return;pill=document.createElement("button");pill.className="kn-pill";pill.setAttribute("role","status");if(spin)pill.append(document.createElement("i"));pill.append(text+(retry?" · "+L("Повторить","Qayta urinish","Retry"):""));pill.onclick=retry?connect:null;document.body.append(pill)}
const timeout=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error("timeout")),ms))]);
async function connect(){if(!navigator.onLine)return status(L("Нет подключения к интернету","Internet yo‘q","No internet connection"),false,true);
status(L("Повторное подключение…","Qayta ulanmoqda…","Reconnecting…"),true);const u=getAuth(getApp()).currentUser;
try{if(u)await timeout(getDocFromServer(doc(getFirestore(getApp()),"users",u.uid)),8000);status(L("Соединение установлено","Ulanish tiklandi","Connected"));hide=setTimeout(()=>status(),1800)}
catch(e){status(L("Сервер не отвечает","Server javob bermayapti","Server is not responding"),false,true)}}
addEventListener("offline",connect);addEventListener("online",connect);if(!navigator.onLine)connect();
/* история экранов */
const stack=[];let cur=window.curV||"home",backing=false,exitAt=0;
const show=window.show;window.show=function(v){show(v);const now=window.curV||v;if(now!=cur){if(!backing){const i=stack.indexOf(now);if(i>=0)stack.length=i;else stack.push(cur)}cur=now;const m=$("v-"+now);if(m){m.classList.remove("kn-in");void m.offsetWidth;m.classList.add("kn-in")}}};
const press=(el)=>{el.click();return true};
function closeTop(){
const k=$("kdp");if(k&&!k.hidden&&$("kpX"))return press($("kpX"));
const all=[...document.querySelectorAll(".kp-ov,.rl-ov,.kd-mod,#rlcm,#rlup,#sview,#crp,#spv,#atsh")].filter(e=>e.getClientRects().length);
const o=all.pop();if(o){if(o.querySelector(".kp-go:disabled"))return true;
if(["rlup","sview","crp","spv"].includes(o.id)){const b=o.querySelector('[aria-label*="close" i],button');if(b)b.click()}else o.click();
if(o.isConnected&&!["sview","crp","spv","rlup"].includes(o.id))setTimeout(()=>o.isConnected&&o.remove(),350);return true}
if($("dlm")?.classList.contains("o"))return press($("dlm"));
if($("stp")?.classList.contains("on")&&$("ce"))return press($("ce"));
if($("dr")?.classList.contains("o"))return press($("ov"));
return false}
function back(){
if(closeTop())return true;
if($("un-ov"))return false;
if(cur=="set"&&window.kdSetBack?.())return true;
const th=$("th");if(cur=="chat"&&th&&!th.hidden){const b=th.querySelector(".kdh-bk");if(b)return press(b)}
if(cur!="home"){backing=true;try{window.show(stack.pop()||"home")}finally{backing=false}return true}
return false}
/* системная кнопка «Назад»: одна «сторожевая» запись в истории */
const arm=()=>{if(!history.state?.knG&&!history.state?.fionRl&&!history.state?.kcPv){history.replaceState({knBase:1},"");history.pushState({knG:1},"")}};
addEventListener("pointerdown",arm,true);
addEventListener("popstate",e=>{if(!e.state?.knBase)return;
if(back()){history.pushState({knG:1},"");return}
if(Date.now()-exitAt<2000){history.back();return}
exitAt=Date.now();status(L("Нажмите «Назад» ещё раз, чтобы выйти","Chiqish uchun yana bir marta bosing","Press back again to exit"));hide=setTimeout(()=>{status();arm()},2000)});
/* свайп вниз */
const ptr=document.createElement("div");ptr.id="kn-ptr";document.body.append(ptr);
let y0=null,x0=0,dy=0,busy=false;
const pos=(y,o)=>{ptr.style.translate="0 "+y+"px";ptr.style.opacity=o};
const scrolled=t=>{for(;t&&t!=document.body;t=t.parentElement)if(t.scrollTop>0)return true;return scrollY>0};
addEventListener("touchstart",e=>{y0=null;dy=0;const t=e.target,th=$("th");if(busy||e.touches.length>1||!["chat","me","user","find"].includes(cur)||(cur=="chat"&&th&&!th.hidden)||t.closest(".kp-ov,.rl-ov,.kd-mod,#sview,#crp,#spv,#rlup,#atsh,input")||scrolled(t))return;y0=e.touches[0].clientY;x0=e.touches[0].clientX},{passive:true});
addEventListener("touchmove",e=>{if(y0==null)return;const y=e.touches[0].clientY-y0;if(y<0||Math.abs(e.touches[0].clientX-x0)>y){y0=null;pos(0,0);return}dy=Math.min(y*.45,90);pos(dy,dy/70);ptr.style.rotate=dy*4+"deg"},{passive:true});
async function end(){if(y0==null)return;y0=null;if(dy<64)return pos(0,0);busy=true;ptr.style.rotate="";ptr.classList.add("go");pos(70,1);
try{if(!navigator.onLine)throw 0;await timeout(window.KDREFRESH(),10000)}catch(e){connect();if(navigator.onLine)status(L("Не удалось обновить","Yangilanmadi","Could not refresh"),false,true)}
busy=false;ptr.classList.remove("go");pos(0,0)}
addEventListener("touchend",end);addEventListener("touchcancel",()=>{y0=null;pos(0,0)});
