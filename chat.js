import{getApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getFirestore,collection,doc,addDoc,setDoc,deleteDoc,updateDoc,arrayUnion,deleteField,serverTimestamp,onSnapshot}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const db=getFirestore(getApp()),OWNER="bzZme2xA34ciRWWo7xxwsY98IF63";
const L={ru:{rp:"Ответить",cp:"Копировать",fw:"Переслать",pin:"Закрепить",un:"Открепить",ed:"Изменить",del:"Удалить",sel:"Выбрать",rep:"Пожаловаться",me:"Удалить у меня",all:"Удалить у всех",no:"Отмена",save:"Сохранить",from:"Переслано от ",edited:"изменено",ok:"Готово",err:"Не получилось",n:"Выбрано "},
uz:{rp:"Javob berish",cp:"Nusxa olish",fw:"Uzatish",pin:"Qadash",un:"Qadashni bekor qilish",ed:"Tahrirlash",del:"O‘chirish",sel:"Tanlash",rep:"Shikoyat",me:"Menda o‘chirish",all:"Hammada o‘chirish",no:"Bekor qilish",save:"Saqlash",from:"Uzatilgan: ",edited:"tahrirlangan",ok:"Tayyor",err:"Bo‘lmadi",n:"Tanlandi: "},
en:{rp:"Reply",cp:"Copy",fw:"Forward",pin:"Pin",un:"Unpin",ed:"Edit",del:"Delete",sel:"Select",rep:"Report",me:"Delete for me",all:"Delete for everyone",no:"Cancel",save:"Save",from:"Forwarded from ",edited:"edited",ok:"Done",err:"Failed",n:"Selected "}};
const T=()=>L[document.documentElement.lang]||L.uz;
const el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const vib=()=>{try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}};
const bg=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220" fill="none" stroke="#8b5cf6" stroke-opacity=".24" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M30 20c14 12 18 24 8 34s-28 4-26-12c6 4 8 4 8-2 0-8 4-14 10-20zM96 30l-14 14 14 14M118 30l14 14-14 14M176 22l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1zM40 108c-8-14-30-2-14 12l14 12 14-12c16-14-6-26-14-12M96 104h40v26h-20l-12 10v-10h-8zM182 96l-18 28h14l-6 24 22-32h-14zM24 176h36M24 188h22M108 168a18 18 0 1 0 .1 0M102 182l5 5 9-10M164 182l34-14-12 34-7-13z"/></svg>');
const s=el("style");s.textContent=`#cm:not(:empty)::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:url("data:image/svg+xml,${bg}") 0 0/170px 170px,#0b0910}
#th::before{background:#0b0910!important}
#cm .m{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:pan-y;transition:transform .2s,filter .15s}#cm>*{content-visibility:auto;contain-intrinsic-size:auto 56px}#cm .m.kc-on{filter:brightness(1.45);outline:2px solid #e879f9}
.kc-q{display:block;border-left:3px solid #e879f9;background:#ffffff1a;border-radius:6px;padding:3px 8px;margin-bottom:4px;font-size:13px;max-width:240px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.kc-f{display:block;font-size:12px;opacity:.75}
.kc-ov{position:fixed;inset:0;z-index:9999;background:#0008;display:flex;align-items:center;justify-content:center}.kc-mn{background:#1d1426;color:#fff;border-radius:16px;padding:6px;width:min(280px,86vw);max-height:80vh;overflow:auto;animation:kcp .16s ease-out}@keyframes kcp{from{transform:scale(.85);opacity:0}}
.kc-mn button,.kc-bar button{border:0;background:none;color:inherit;font:inherit;padding:12px 14px;cursor:pointer}.kc-mn button{display:block;width:100%;text-align:left}.kc-mn textarea{width:100%;box-sizing:border-box;min-height:100px;font:inherit;background:#0006;color:#fff;border:0;border-radius:10px;padding:10px}
.kc-bar{position:fixed;left:8px;right:8px;z-index:999;background:#1d1426f2;color:#fff;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:0 6px;font-size:14px}.kc-bar span{padding:8px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;flex:1;cursor:pointer}`;
document.head.append(s);
let pt=null,ctx,reply=null,rbar,sbar,pbar;const sel=new Map(),rows=new Map();
const raw=d=>d.text.startsWith("§")?(d.text.startsWith("§stk|")?"🙂":"📞"):d.text;
const bar=(pos)=>{const b=el("div","kc-bar");b.style.cssText=pos;document.body.append(b);return b};
const btn=(x,f)=>{const b=el("button",0,x);b.type="button";b.onclick=f;return b};
/* ===== Анимации как в Telegram ===== */
const EASE="cubic-bezier(.23,1,.32,1)",calm=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const st=el("style");st.textContent=`#cm .m{animation:none!important}#cm .m{transition:transform .35s cubic-bezier(.34,1.56,.64,1),filter .15s!important}
#cm .m.pend{animation:kcin .25s ${EASE}!important}@keyframes kcin{from{opacity:0;transform:translateY(24px) scale(.9)}}
.kc-ov{animation:kcf .18s ease-out;transition:opacity .15s}.kc-ov.kc-out{opacity:0;pointer-events:none}.kc-ov.kc-out .kc-mn{transform:scale(.9);transition:transform .15s ease-in}
.kc-ov.kc-at{display:block;background:#0003}.kc-at .kc-mn{position:fixed;width:230px;box-sizing:border-box;background:#1d1426e8;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);box-shadow:0 8px 30px #0008;animation:kcp .18s ${EASE}}
@keyframes kcf{from{opacity:0}}.kc-bar{animation:kcb .22s ${EASE}}@keyframes kcb{from{opacity:0;transform:translateY(12px)}}`;
document.head.append(st);
const born=new Map();
const rowsOf=m=>[...m.children].map(r=>{const b=r.dataset.mid?r:r.querySelector("[data-mid]");return b&&{r,id:b.dataset.mid,mine:b.classList.contains("u")}}).filter(Boolean);
function snap(m,room){if(m.dataset.kr!==room)return null;const list=rowsOf(m).map(o=>({...o,box:o.r.getBoundingClientRect()}));list.up=m.scrollHeight-m.clientHeight-m.scrollTop>150;return list}
function play(old,m,room){m.dataset.kr=room;setTimeout(upd,0);if(!old)return;
 const now=Date.now(),was=new Map(old.map(o=>[o.id,o])),cur=rowsOf(m),have=new Set(cur.map(o=>o.id)),last=cur[cur.length-1];
 /* читаете старые сообщения: не прыгаем вниз */
 if(old.up&&!(last&&last.mine&&!was.has(last.id))){const a=old.find(o=>o.box.top>=0&&have.has(o.id));if(a)m.scrollBy(0,cur.find(o=>o.id==a.id).r.getBoundingClientRect().top-a.box.top)}
 if(calm())return;
 for(let i=cur.length-1;i>=0&&!was.has(cur[i].id);i--)born.set(cur[i].id,now);
 cur.forEach(o=>{const t=born.get(o.id),age=now-t;
  if(t!=null&&age<300){o.r.style.transformOrigin=o.mine?"100% 100%":"0 100%";
   o.r.animate([{opacity:0,transform:"translateY(30px) scale(.8)"},{opacity:1,transform:"none"}],{duration:300,easing:EASE}).currentTime=age;return}
  born.delete(o.id);const p=was.get(o.id);if(!p)return;const dy=p.box.top-o.r.getBoundingClientRect().top;
  if(Math.abs(dy)>1&&Math.abs(dy)<innerHeight)o.r.animate([{transform:`translateY(${dy}px)`},{transform:"none"}],{duration:280,easing:EASE})});
 old.filter(o=>!have.has(o.id)&&o.box.bottom>0&&o.box.top<innerHeight).slice(-8).forEach(o=>dust(o,m))}
/* удалённое сообщение рассыпается на частицы слева направо */
function dust(o,m){const g=o.r,box=o.box,base=m.getBoundingClientRect(),bub=g.dataset.mid?g:g.querySelector("[data-mid]"),ms=600;
 m.style.position="relative";delete bub.dataset.mid;g.getAnimations().forEach(a=>a.cancel());
 g.style.cssText+=`;position:absolute!important;left:${box.left-base.left}px;top:${box.top-base.top+m.scrollTop}px;width:${box.width}px;height:${box.height}px;margin:0!important;pointer-events:none`;
 m.append(g);const r=bub.getBoundingClientRect(),W=innerWidth,H=innerHeight,k=Math.min(devicePixelRatio||1,2),cv=el("canvas");
 cv.width=W*k;cv.height=H*k;cv.style.cssText=`position:fixed;left:0;top:0;width:${W}px;height:${H}px;pointer-events:none;z-index:9998`;document.body.append(cv);
 const x=cv.getContext("2d");x.scale(k,k);const colors=["#a78bfa","#7c5cd6","#c4b5fd","#ffffff"],ps=[];
 const n=Math.min(900,Math.round(r.width*r.height/14));
 for(let i=0;i<n;i++){const px=Math.random()*r.width;ps.push({x:r.left+px,y:r.top+Math.random()*r.height,d:px/r.width*.5*ms,vx:10+Math.random()*60,vy:-60+Math.random()*80,s:1+Math.random()*1.8,c:colors[i%4]})}
 g.animate([{clipPath:"inset(0 0 0 0)"},{clipPath:"inset(0 0 0 100%)"}],{duration:ms*.5,fill:"forwards"});
 let t0;const step=t=>{t0??=t;const e=t-t0;x.clearRect(0,0,W,H);
  for(const p of ps){const a=(e-p.d)/ms;if(a<0||a>1)continue;x.globalAlpha=1-a;x.fillStyle=p.c;x.fillRect(p.x+p.vx*a,p.y+p.vy*a,p.s,p.s)}
  if(e<ms*1.5)requestAnimationFrame(step);else{cv.remove();g.remove()}};requestAnimationFrame(step)}
let at=null;
const svg=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const IC={rp:"M10 6 4 12l6 6M4 12h9c4 0 7 2 7 7",cp:"M9 9h11v11H9zM5 15H4V4h11v1",fw:"M14 6l6 6-6 6M20 12h-9c-4 0-7 2-7 7",pin:"M9 3h7l-1 6 3 4H6l3-4zM11 13l-1 8",ed:"M4 20h4L19 9l-4-4L4 16zM13 7l4 4",del:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",sel:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12l3 3 5-6",rep:"M5 21V4h13l-2 4 2 4H5",down:"M6 9l6 6 6-6"};
function sheet(items,emo){const o=el("div","kc-ov"),w=el("div","kc-wrap"),m=el("div","kc-mn"),p=at;at=null;
 const close=()=>{o.classList.add("kc-out");setTimeout(()=>o.remove(),150)};
 o.onclick=e=>{if(e.target==o||e.target==w)close()};
 items.forEach(([t,f,ic,red])=>{if(t==null){m.append(f);return}const b=btn("",async()=>{close();try{await f()}catch(e){alert(T().err)}});if(ic)b.innerHTML=svg(IC[ic]);b.append(el("span",0,t));if(red)b.className="red";m.append(b)});
 if(emo)w.append(emo(close,m));w.append(m);o.append(w);document.body.append(o);
 if(p){o.classList.add("kc-at");const W=w.offsetWidth,h=w.offsetHeight,x=Math.max(8,Math.min(innerWidth-W-8,p.mine?p.x-W:p.x-20)),y=Math.max(8,Math.min(innerHeight-h-8,p.y-60));
  if(p.mine)w.classList.add("mine");w.style.left=x+"px";w.style.top=y+"px";w.style.transformOrigin=`${p.x-x}px ${p.y-y}px`}}
/* реакции */
const EMO=["❤️","🍓","👍","💋","🔥","⚡","🤝"],MORE=["😂","😮","😢","🎉","👎","🥰","😡","🤔","👏","🙏","💯","😁","🤯","😎"],ALL=[...EMO,...MORE],seenR=new Map();
const rs=el("style");rs.textContent=`html{touch-action:pan-x pan-y;-webkit-text-size-adjust:100%}body,body *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none}input,textarea,[contenteditable="true"]{-webkit-user-select:text!important;user-select:text!important}img,a{-webkit-user-drag:none}
.kc-ov{background:#0006}.kc-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.kc-at .kc-wrap{position:fixed;align-items:flex-start;width:min(336px,calc(100vw - 16px));animation:kcp .2s cubic-bezier(.23,1,.32,1)}.kc-at .kc-wrap.mine{align-items:flex-end}.kc-ov.kc-out .kc-wrap{transform:scale(.9);transition:transform .15s ease-in}
.kc-mn,.kc-er,.kc-bar{background:#1c1826b3!important;-webkit-backdrop-filter:blur(24px) saturate(1.7);backdrop-filter:blur(24px) saturate(1.7);border:1px solid #ffffff14;box-shadow:0 10px 34px #0009;color:#fff}
.kc-mn,.kc-at .kc-mn{position:static;animation:none;width:230px;max-height:calc(100vh - 90px);overflow:auto;box-sizing:border-box;padding:6px;border-radius:18px;transform:none}
.kc-mn button{display:flex;align-items:center;gap:16px;padding:11px 12px;border-radius:11px;font:600 15px/1.3 system-ui,sans-serif}.kc-mn button:hover,.kc-mn button:active{background:#ffffff17}.kc-mn svg{width:21px;height:21px;flex:none}.kc-mn button.red{color:#ff5a5f}
.kc-er{display:flex;align-items:center;justify-content:space-between;width:100%;box-sizing:border-box;padding:5px 8px;border-radius:26px}.kc-er.open{flex-wrap:wrap;justify-content:flex-start;border-radius:22px}
.kc-er button{border:0;background:none;padding:3px;width:40px;height:40px;font-size:27px;line-height:1;cursor:pointer;color:#fff;animation:kce .32s cubic-bezier(.34,1.8,.64,1) backwards;transition:transform .15s}.kc-er button:hover{transform:scale(1.25)}.kc-er button.x{width:30px;height:30px;border-radius:50%;background:#ffffff1f;padding:5px}.kc-er button.x svg{width:20px;height:20px}
.kc-r{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}.kc-r button{border:0;border-radius:999px;padding:3px 9px;background:#ffffff26;color:#fff;font:600 14px/1.4 sans-serif;cursor:pointer;transition:transform .15s}.kc-r button:active{transform:scale(.85)}.kc-r button.me{background:#a855f7}@keyframes kce{from{opacity:0;transform:scale(0)}}
.kc-down{position:fixed;right:14px;bottom:calc(150px + env(safe-area-inset-bottom,0px));width:44px;height:44px;border-radius:50%;border:1px solid #ffffff1f;background:#1c1826b3;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);color:#fff;z-index:20;display:grid;place-items:center;cursor:pointer;opacity:0;pointer-events:none;transform:scale(.6);transition:.2s}.kc-down.on{opacity:1;pointer-events:auto;transform:none}.kc-down svg{width:24px;height:24px}`;
document.head.append(rs);
/* без копирования и приближения: копируем только кнопкой */
const typing=t=>t&&t.closest&&t.closest('input,textarea,[contenteditable="true"]'),stop=e=>{if(!typing(e.target))e.preventDefault()};
["contextmenu","dragstart","selectstart"].forEach(n=>document.addEventListener(n,stop));
["gesturestart","gesturechange"].forEach(n=>document.addEventListener(n,e=>e.preventDefault()));
addEventListener("wheel",e=>{if(e.ctrlKey)e.preventDefault()},{passive:false});
addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&["+","-","=","0"].includes(e.key))e.preventDefault()});
/* кнопка «вниз» */
const down=el("button","kc-down");down.type="button";down.setAttribute("aria-label","down");down.innerHTML=svg(IC.down);document.body.append(down);
const far=()=>{const m=document.getElementById("cm");return !!m&&m.scrollHeight-m.clientHeight-m.scrollTop>300},upd=()=>down.classList.toggle("on",!!ctx&&far());
down.onclick=()=>{const m=document.getElementById("cm");m&&m.scrollTo({top:m.scrollHeight,behavior:"smooth"})};addEventListener("scroll",upd,{passive:true,capture:true});
async function react(m,e){const me=ctx.me;try{await updateDoc(doc(db,"chats",m.room,"msgs",m.id),{["r."+me]:m.d.r&&m.d.r[me]==e?deleteField():e})}catch(x){alert(T().err)}}
const emojiRow=m=>(close,menuBox)=>{const w=el("div","kc-er");
 const add=(e,i)=>{const b=btn(e,()=>{close();react(m,e)});b.style.animationDelay=(40+i*30)+"ms";w.append(b)};EMO.forEach(add);
 const x=btn("",()=>{x.remove();w.classList.add("open");menuBox.style.display="none";MORE.forEach(add);const r=w.getBoundingClientRect(),box=w.parentNode;if(r.bottom>innerHeight-8)box.style.top=Math.max(8,innerHeight-8-r.height)+"px"});
 x.className="x";x.innerHTML=svg(IC.down);w.append(x);return w};
function chips(m,b){const n={};Object.values(m.d.r||{}).forEach(e=>{if(ALL.includes(e))n[e]=(n[e]||0)+1});
 const old=seenR.get(m.id),keys=Object.keys(n);seenR.set(m.id,keys);if(!keys.length)return;
 const w=el("div","kc-r");w.onpointerdown=e=>e.stopPropagation();
 keys.forEach(e=>{const c=btn(n[e]>1?e+" "+n[e]:e,()=>react(m,e));if(m.d.r[ctx.me]==e)c.className="me";
  if(old&&!old.includes(e))c.style.animation="kce .4s cubic-bezier(.34,1.8,.64,1)";w.append(c)});b.append(w)}
function setReply(m){rbar&&rbar.remove();rbar=null;reply=m;if(!m)return;const i=document.getElementById("ci"),comp=i.closest(".bar");
 rbar=el("div","kc-rp");const ic=el("i"),tx=el("div");ic.innerHTML=svg(IC.rp);tx.append(el("b",0,m.d.name),el("span",0,raw(m.d)));tx.onclick=()=>jump(m.id);
 const x=btn("✕",()=>setReply(null));x.onpointerdown=e=>e.preventDefault();rbar.append(ic,tx,x);comp.before(rbar);i.focus({preventScroll:true})}
const copy=l=>navigator.clipboard.writeText(l.map(m=>raw(m.d)).join("\n"));
function forward(l){const c=ctx;sheet(c.targets().map(([id,name])=>[name,async()=>{for(const m of l){if(m.d.att||m.d.text.startsWith("§call"))continue;await addDoc(collection(db,"chats",id,"msgs"),{...c.who(),text:m.d.text,fw:String(m.d.fw||m.d.name).slice(0,30),ts:serverTimestamp()});if(id!="general")await setDoc(doc(db,"chats",id),{last:raw(m.d).slice(0,80),lu:c.me,ts:serverTimestamp()},{merge:true})}clearSel()}]))}
function remove(l){const c=ctx,ref=m=>doc(db,"chats",m.room,"msgs",m.id),items=[[T().me,async()=>{for(const m of l)await updateDoc(ref(m),{hid:arrayUnion(c.me)});clearSel()}]];
 if(l.every(m=>m.d.uid==c.me||(m.room=="general"&&c.me==OWNER)))items.push([T().all,async()=>{for(const m of l)await deleteDoc(ref(m));clearSel()}]);items.push([T().no,()=>{}]);sheet(items)}
function edit(m){const a=el("textarea");a.value=m.d.text;a.maxLength=500;sheet([[null,a],[T().save,async()=>{const text=a.value.trim();if(text)await updateDoc(doc(db,"chats",m.room,"msgs",m.id),{text,ed:true})}],[T().no,()=>{}]])}
const pinKey=r=>"kc_pin_"+ctx.me+"_"+r;
function pin(m){const k=pinKey(m.room);localStorage.getItem(k)&&JSON.parse(localStorage.getItem(k)).id==m.id?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify({id:m.id,t:raw(m.d).slice(0,80)}));showPin()}
const jump=id=>{const b=rows.get(id);if(b&&b.isConnected){b.scrollIntoView({block:"center",behavior:"smooth"});b.classList.add("kc-on");setTimeout(()=>sel.has(id)||b.classList.remove("kc-on"),900)}};
function showPin(){pbar&&pbar.remove();pbar=null;let p;try{p=JSON.parse(localStorage.getItem(pinKey(ctx.room)))}catch(e){}if(!p)return;pbar=bar("top:76px");pbar.append(el("span",0,"📌 "+p.t),btn("✕",()=>{localStorage.removeItem(pinKey(ctx.room));showPin()}));pbar.firstChild.onclick=()=>jump(p.id)}
function clearSel(){sel.forEach((m,id)=>rows.get(id)?.classList.remove("kc-on"));sel.clear();drawSel()}
function toggle(m,b){sel.has(m.id)?sel.delete(m.id):sel.set(m.id,m);b.classList.toggle("kc-on",sel.has(m.id));drawSel()}
function drawSel(){sbar&&sbar.remove();sbar=null;if(!sel.size)return;const l=()=>[...sel.values()];sbar=bar("top:8px");sbar.append(btn("✕",clearSel),el("span",0,T().n+sel.size),btn("⧉",async()=>{await copy(l());clearSel()}),btn("➦",()=>forward(l())),btn("🗑",()=>remove(l())))}
function menu(m,b){const t=T(),mine=m.d.uid==ctx.me,plain=!m.d.att&&!m.d.text.startsWith("§");let p;try{p=JSON.parse(localStorage.getItem(pinKey(m.room)))}catch(e){}
 const a=[[t.rp,()=>setReply(m),"rp"],[t.cp,()=>copy([m]),"cp"]];if(!m.d.att&&!m.d.text.startsWith("§call"))a.push([t.fw,()=>forward([m]),"fw"]);a.push([p&&p.id==m.id?t.un:t.pin,()=>pin(m),"pin"]);if(mine&&plain)a.push([t.ed,()=>edit(m),"ed"]);a.push([t.sel,()=>toggle(m,b),"sel"],[t.del,()=>remove([m]),"del",true]);
 if(!mine)a.push([t.rep,async()=>{await addDoc(collection(db,"reports"),{chat:m.room,msg:m.id,by:ctx.me,txt:m.d.text.slice(0,500),from:m.d.uid,fn:String(m.d.name||"").slice(0,30),ts:serverTimestamp()});alert(t.ok)},"rep"]);const r=b.getBoundingClientRect();at={x:pt?pt.x:r.left+20,y:pt?pt.y:r.top,mine};sheet(a,emojiRow(m))}
function bind(b,id,d,c){
 if(!ctx||ctx.room!=c.room){ctx=c;clearSel();setReply(null);showPin()}ctx=c;
 b.dataset.mid=id;const m={id,d,room:c.room};rows.set(id,b);if(sel.has(id)){sel.set(id,m);b.classList.add("kc-on")}
 if(d.ed)b.append(el("small","kc-f",T().edited));
 if(d.re){const q=el("span","kc-q",d.re.n+": "+d.re.t);q.onclick=e=>{e.stopPropagation();jump(d.re.id)};b.prepend(q)}
 if(d.fw)b.prepend(el("span","kc-f",T().from+d.fw));
 chips(m,b);
 b.kcMsg=m;let x=0,y=0,timer,held=false,down=false,moved=false;
 const end=()=>{clearTimeout(timer);down=false};
 b.addEventListener("pointerdown",e=>{x=e.clientX;y=e.clientY;pt={x,y};held=false;moved=false;down=true;timer=setTimeout(()=>{held=true;down=false;vib();sel.size?toggle(m,b):menu(m,b)},450)});
 b.addEventListener("pointermove",e=>{if(!down)return;const mx=e.clientX-x,my=e.clientY-y;if(Math.hypot(mx,my)>10){moved=true;clearTimeout(timer)}});
 b.addEventListener("pointerup",end);b.addEventListener("pointercancel",end);
 b.addEventListener("contextmenu",e=>{e.preventDefault();pt={x:e.clientX,y:e.clientY};if(!held){clearTimeout(timer);down=false;held=true;menu(m,b)}});
 b.addEventListener("click",e=>{if(!sel.size&&e.target.closest(".kc-r"))return;if(held||sel.size){e.preventDefault();e.stopPropagation();if(!held)toggle(m,b);held=false;return}
  if(moved||b.classList.contains("att")||e.target.closest("button,a,b,input,.kc-q"))return;
  const tray=document.getElementById("stp");if(tray&&tray.classList.contains("on"))return;pt={x:e.clientX,y:e.clientY};menu(m,b)},true)}
const prev=window.show;window.show=v=>{prev(v);if(v!="chat")leave()};
function leave(){if(rec)rec.stop(false);unwatch();if(pl){pl.a.pause();pl=null}down.classList.remove("on");clearSel();setReply(null);pbar&&pbar.remove();pbar=null;ctx=null}
/* ===== Голосовые сообщения ===== */
const VI={mic:"M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3",play:"M8 5v14l11-7z",pause:"M8 5v14M16 5v14",send:"M4 12l17-8-6 17-3-7z",trash:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"};
const vsvg=(n,fill)=>`<svg viewBox="0 0 24 24" fill="${fill?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${VI[n]}"/></svg>`;
const vt=document.createElement("style");vt.textContent=`html body #c-chat .bar:has(#ci:placeholder-shown) #cs,html body #c-chat .bar:has(#ci:not(:placeholder-shown)) #cvm{display:none}#c-chat .bar #cvm svg{width:24px;height:24px}
html body #c-chat .bar #cvm{width:64px;height:50px;border-radius:999px;background:rgba(255,255,255,.16);color:var(--tx)}
.kc-rec{position:fixed;z-index:30;display:flex;align-items:center;gap:8px;padding:8px 10px;box-sizing:border-box;background:#0b0910;color:#fff;animation:kcb .22s cubic-bezier(.23,1,.32,1)}
.kc-rec button{flex:none;width:44px;height:44px;border:0;border-radius:50%;display:grid;place-items:center;background:#ffffff14;color:#fff;cursor:pointer;padding:0}.kc-rec button svg{width:22px;height:22px}.kc-rec button.del{color:#ff5a5f}.kc-rec button.go{background:linear-gradient(135deg,#a456f7,#6a22c9);width:52px;height:52px}
.kc-mid{flex:1;min-width:0;display:flex;align-items:center;gap:8px;height:46px;padding:0 14px;border-radius:999px;background:#1c1826}.kc-mid i{flex:none;width:9px;height:9px;border-radius:50%;background:#ff4d52;animation:kcbl 1s infinite alternate}.kc-rec.paused i{animation:none;opacity:.4}@keyframes kcbl{to{opacity:.2}}.kc-mid canvas{flex:1;min-width:0;height:28px}.kc-mid span{font:600 13px system-ui,sans-serif;font-variant-numeric:tabular-nums}
.kc-v{display:flex;align-items:center;gap:10px;width:min(240px,62vw)}.kc-v button{border:0;cursor:pointer;flex:none}.kc-v .pl{width:44px;height:44px;border-radius:50%;background:#fff;color:#6f08aa;display:grid;place-items:center;padding:0}.kc-v .pl svg{width:22px;height:22px}.kc-v .bd{flex:1;min-width:0}
.kc-w{display:flex;align-items:center;gap:1.5px;height:26px;cursor:pointer}.kc-w b{flex:1;min-width:1px;border-radius:2px;background:#ffffff55}.kc-w b.on{background:#fff}.kc-v small{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;opacity:.85}.kc-v small button{background:#ffffff26;color:#fff;border-radius:9px;padding:1px 7px;font:700 11px system-ui,sans-serif}`;
vt.textContent+=`
html body #cm:not(:empty)::before{inset:auto;top:0;left:0;width:100%;height:100vh;height:100lvh;background:linear-gradient(#0004,#0004),url(chat-bg.jpg) center top/cover no-repeat,#0e0e10}
html body #c-chat #cm .m.bt:not(.stk){background:rgba(38,32,48,.9)}
@media(min-width:700px){html body #cm:not(:empty)::before{background:url(chat-bg.jpg) 0 0/460px auto repeat,#0e0e10}}
html body #th::before{background:#0e0e10!important}`;
document.head.append(vt);
const mmss=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
let rec=null,pl=null,rate=1,asking=false;
function recBtn(b){b.innerHTML=vsvg("mic");b.setAttribute("aria-label","voice")}
async function record(send){if(rec||asking)return;const bar=document.querySelector("#c-chat .bar");asking=true;let stream;
 try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){alert("Разрешите доступ к микрофону");return}finally{asking=false}
 if(!bar.getClientRects().length){stream.getTracks().forEach(t=>t.stop());return}
 if(pl)pl.a.pause();
 const mime=["audio/webm;codecs=opus","audio/mp4","audio/webm"].find(t=>MediaRecorder.isTypeSupported(t))||"";
 const mr=new MediaRecorder(stream,{mimeType:mime,audioBitsPerSecond:24000}),chunks=[],levels=[];let size=0,done=0,since=Date.now(),ok=false;
 const ac=new (window.AudioContext||window.webkitAudioContext)(),an=ac.createAnalyser();an.fftSize=512;ac.createMediaStreamSource(stream).connect(an);ac.resume();const buf=new Uint8Array(an.fftSize);
 const o=el("div","kc-rec"),mid=el("div","kc-mid"),cv=el("canvas"),time=el("span",0,"0:00,0");
 const mk_=(cls,ic,f)=>{const b=btn("",f);b.className=cls;b.innerHTML=vsvg(ic,ic=="play"||ic=="send");return b};
 const secs=()=>done+(mr.state=="recording"?(Date.now()-since)/1000:0);
 const stopRec=keep=>{if(!rec)return;ok=keep;ok&&(done=secs());since=Date.now();rec=null;clearInterval(timer);mr.stop()};
 const pause=mk_("pz","pause",()=>{if(mr.state=="recording"){done=secs();mr.pause();o.classList.add("paused");pause.innerHTML=vsvg("mic")}else{since=Date.now();mr.resume();o.classList.remove("paused");pause.innerHTML=vsvg("pause")}});
 mid.append(el("i"),cv,time);o.append(mk_("del","trash",()=>stopRec(false)),mid,pause,mk_("go","send",()=>stopRec(true)));
 const r=bar.getBoundingClientRect();o.style.cssText=`left:${r.left}px;width:${r.width}px;bottom:${innerHeight-r.bottom}px;min-height:${r.height}px`;document.body.append(o);
 mr.ondataavailable=e=>{if(e.data.size){chunks.push(e.data);size+=e.data.size}if(size>620000)stopRec(true)};
 let total=0;mr.onstop=()=>{stopAct();o.remove();stream.getTracks().forEach(t=>t.stop());ac.close();const dur=total||done;if(!ok||dur<.7)return;
  const max=Math.max(.02,...levels),wave=Array.from({length:40},(_,i)=>{const part=levels.slice(Math.floor(i*levels.length/40),Math.floor((i+1)*levels.length/40)+1);return Math.round(Math.max(0,...part)/max*35).toString(36)}).join("");
  send(new Blob(chunks,{type:(mr.mimeType||mime).split(";")[0]}),Math.max(1,Math.round(dur)),wave)};
 const timer=setInterval(()=>{if(!bar.getClientRects().length){stopRec(false);return}const s=secs();time.textContent=mmss(s)+","+Math.floor(s*10%10);
  if(mr.state!="recording"){stopAct();return}act("v");total=s;an.getByteTimeDomainData(buf);let q=0;buf.forEach(v=>q+=((v-128)/128)**2);levels.push(Math.sqrt(q/buf.length));
  const w=cv.width=cv.clientWidth,h=cv.height=28,x=cv.getContext("2d");x.fillStyle="#a78bfa";for(let i=levels.length-1,px=w-3;i>=0&&px>=0;i--,px-=5){const bh=Math.max(3,Math.min(h,levels[i]*140));x.fillRect(px,(h-bh)/2,3,bh)}
  if(s>=180)stopRec(true)},70);
 rec={stop:stopRec};mr.start(500)}
function paint(card){const on=pl&&pl.id==card.dataset.fid,dur=+card.dataset.dur,pos=on?pl.a.currentTime:0,playing=on&&!pl.a.paused;
 const b=card.querySelector(".pl"),state=playing?"pause":"play";if(b.dataset.s!=state){b.dataset.s=state;b.innerHTML=vsvg(state,state=="play")}
 const bars=card.querySelectorAll(".kc-w b");bars.forEach((e,i)=>e.classList.toggle("on",on&&i<pos/dur*bars.length));
 card.querySelector("small span").textContent=mmss(on&&pos>0?pos:dur);card.querySelector("small button").textContent=rate+"×"}
const paintAll=()=>document.querySelectorAll(".kc-v").forEach(paint);
(function loop(){if(pl&&!pl.a.paused)paintAll();requestAnimationFrame(loop)})();
async function toggleVoice(id,load,at){if(rec)return;
 if(!pl||pl.id!=id){if(pl)pl.a.pause();const a=new Audio(),me_={id,a};pl=me_;a.onpause=a.onplay=paintAll;a.onended=()=>{pl=null;paintAll()};
  try{const f=await load();if(pl!=me_)return;const bin=atob(f.data),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);a.src=URL.createObjectURL(new Blob([u],{type:f.type}))}catch(e){pl=null;alert(T().err);return}}
 else if(at==null&&!pl.a.paused){pl.a.pause();return}
 const a=pl.a;a.playbackRate=rate;if(at!=null){const d=+document.querySelector(`.kc-v[data-fid="${id}"]`).dataset.dur;a.currentTime=at*d}try{await a.play()}catch(e){}paintAll()}
function voiceCard(a,tm,load){const m=/^voice-(\d+)-([0-9a-z]+)\./.exec(a.n||"");if(!m)return null;
 const c=el("div","kc-v"),bd=el("div","bd"),w=el("div","kc-w"),sm=el("small"),play=btn("",()=>toggleVoice(a.fid,load));play.className="pl";c.dataset.fid=a.fid;c.dataset.dur=m[1];
 [...m[2].slice(0,40)].forEach(ch=>{const i=el("b");i.style.height=Math.max(3,parseInt(ch,36)/35*26)+"px";w.append(i)});
 w.onclick=e=>{if(!pl||pl.id!=a.fid)return toggleVoice(a.fid,load);const r=w.getBoundingClientRect();toggleVoice(a.fid,load,Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)))};
 const sp=btn("1×",e=>{rate=rate==1?1.5:rate==1.5?2:1;if(pl)pl.a.playbackRate=rate;paintAll()});
 sm.append(el("span"),sp,el("span2",0,tm));bd.append(w,sm);c.append(play,bd);paint(c);return c}
window.KDC={record,recBtn,voiceCard,bind,leave,snap,play,watch,sending,take(){stopAct();const m=reply;if(!m)return{};setReply(null);return{re:{id:m.id,n:String(m.d.name||"").slice(0,30),t:raw(m.d).slice(0,80)}}}};

/* ===== Свайп влево по всей строке сообщения = ответить (как в Telegram) ===== */
const sw=el("style");sw.textContent=`html body #c-chat #th #cm{touch-action:pan-y}#cm>.kc-drag,#cm .m.kc-drag{transition:none!important}
.kc-si{position:fixed;width:34px;height:34px;margin:-17px 0 0;border-radius:50%;background:#1c1826d9;color:#fff;display:grid;place-items:center;pointer-events:none;z-index:25;opacity:0}.kc-si svg{width:19px;height:19px}.kc-si.on{background:#a855f7}
.kc-rp{display:flex;align-items:center;gap:10px;flex:none;padding:6px max(14px,calc((100vw - 980px)/2 + 14px));background:#14101c;color:#fff;font:14px/1.35 system-ui,sans-serif;animation:kcb .2s ${EASE}}
.kc-rp i{display:grid;color:#c084fc}.kc-rp svg{width:22px;height:22px}.kc-rp div{flex:1;min-width:0;border-left:3px solid #c084fc;padding-left:9px;cursor:pointer}.kc-rp b,.kc-rp span{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.kc-rp b{color:#c084fc}
html body:has(#c-chat #th .kc-rp) .kc-down{margin-bottom:56px}
.kc-rp button{flex:none;width:38px;height:38px;border:0;background:none;color:inherit;font-size:17px;cursor:pointer}`;
document.head.append(sw);
const TRIG=56,MAXX=90,SLOP=10;let g=null,eat=0;
/* строку ищем по высоте касания, поэтому попадать в пузырь не нужно */
const rowAt=(cm,y)=>[...cm.children].find(r=>{const b=r.getBoundingClientRect();return y>=b.top-3&&y<=b.bottom+3&&(r.matches("[data-mid]")||r.querySelector("[data-mid]"))});
function gStart(x,y,target){const cm=target.closest&&target.closest("#cm");if(!cm||!ctx||sel.size||target.closest("input,textarea,.kc-r"))return;
 const row=rowAt(cm,y);if(!row)return;const b=row.matches("[data-mid]")?row:row.querySelector("[data-mid]");if(!b.kcMsg)return;
 g={x,y,cm,row,msg:b.kcMsg,lock:0,d:0,armed:false,ic:null}}
/* true = жест наш, прокрутку надо отменить */
function gMove(x,y){if(!g)return false;const mx=x-g.x,my=y-g.y;
 if(!g.lock){if(Math.abs(mx)<SLOP&&Math.abs(my)<SLOP)return false;
  if(!(mx<0&&-mx>Math.abs(my)*1.6)){g=null;return false}
  g.lock=1;g.x-=SLOP;g.row.getAnimations().forEach(a=>a.cancel());g.row.classList.add("kc-drag");
  g.ic=el("div","kc-si");g.ic.innerHTML=svg(IC.rp);document.body.append(g.ic)}
 const raw_=Math.max(0,g.x-x),d=raw_<=TRIG?raw_:Math.min(MAXX,TRIG+(raw_-TRIG)*.35);g.d=d;
 g.row.style.transform=`translate3d(${-d}px,0,0)`;
 const r=g.row.getBoundingClientRect(),c=g.cm.getBoundingClientRect(),p=Math.min(1,d/TRIG);
 g.ic.style.left=(c.right-42)+"px";g.ic.style.top=Math.max(c.top+18,Math.min(c.bottom-18,r.top+r.height/2))+"px";
 g.ic.style.opacity=p;g.ic.style.transform=`scale(${.4+.6*p})`;
 const armed=d>=TRIG;if(armed!=g.armed){g.armed=armed;g.ic.classList.toggle("on",armed);if(armed){vib();g.ic.animate([{transform:"scale(1.3)"},{transform:"scale(1)"}],{duration:180,easing:EASE})}}
 return true}
function gEnd(cancel){const s=g;g=null;if(!s||!s.lock)return;eat=Date.now()+350;
 const {row,ic}=s;row.classList.remove("kc-drag");row.style.transform="";
 if(!calm())row.animate([{transform:`translate3d(${-s.d}px,0,0)`},{transform:"none"}],{duration:260,easing:EASE});
 ic.animate([{opacity:ic.style.opacity},{opacity:0,transform:"scale(.4)"}],{duration:180,fill:"forwards"}).onfinish=()=>ic.remove();
 /* фокус ставим прямо в обработчике касания, иначе iPhone не откроет клавиатуру */
 if(s.armed&&!cancel&&ctx)setReply(s.msg)}
document.addEventListener("touchstart",e=>{if(e.touches.length!=1){gEnd(true);return}const t=e.touches[0];gStart(t.clientX,t.clientY,e.target)},{passive:true});
document.addEventListener("touchmove",e=>{if(g&&gMove(e.touches[0].clientX,e.touches[0].clientY)&&e.cancelable)e.preventDefault()},{passive:false});
document.addEventListener("touchend",e=>{if(g&&g.lock&&e.cancelable)e.preventDefault();gEnd(false)},{passive:false});
document.addEventListener("touchcancel",()=>gEnd(true));
/* мышь на компьютере */
document.addEventListener("pointerdown",e=>{if(e.pointerType=="mouse"&&e.button==0)gStart(e.clientX,e.clientY,e.target)},true);
document.addEventListener("pointermove",e=>{if(e.pointerType=="mouse"&&g)e.buttons&1?gMove(e.clientX,e.clientY):gEnd(true)});
document.addEventListener("pointerup",e=>{if(e.pointerType=="mouse")gEnd(false)});
/* после свайпа клик не должен открывать меню или фото */
document.addEventListener("click",e=>{if(Date.now()<eat&&e.target.closest("#cm")){e.preventDefault();e.stopPropagation()}},true);

/* ===== «печатает…» и «записывает голосовое…» как в Telegram ===== */
const TW={ru:{t:"печатает",v:"записывает голосовое",s:"отправляет голосовое",tt:"печатают",n:n=>n+" чел. "},
uz:{t:"yozmoqda",v:"ovozli xabar yozmoqda",s:"ovozli xabar yubormoqda",tt:"yozishmoqda",n:n=>n+" kishi "},
en:{t:"typing",v:"recording voice",s:"sending voice",tt:"are typing",n:n=>n+" people "}};
const tw=()=>TW[document.documentElement.lang]||TW.uz;
const ty=el("style");ty.textContent=`.kc-tp{display:flex;align-items:center;gap:5px;min-width:0;font:600 12px/1.3 Poppins,system-ui,sans-serif;color:#d8b4fe;animation:kcf .2s}.kc-tp span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#thh.kc-typing #pst{display:none!important}
#thh.kc-typing .kdh-mid>.kdh-n{display:flex!important;flex-direction:row!important;flex-wrap:wrap;column-gap:5px;line-height:1.25}#thh .kdh-mid>.kdh-n>.kc-tp{flex-basis:100%}
.kc-tp i{display:flex;align-items:center;gap:2px;flex:none;height:12px}.kc-tp i b{width:4px;height:4px;border-radius:50%;background:currentColor;animation:kcd 1.2s infinite ease-in-out}.kc-tp i b:nth-child(2){animation-delay:.15s}.kc-tp i b:nth-child(3){animation-delay:.3s}
.kc-tp.v i b{width:3px;height:12px;border-radius:2px;animation:kcw .9s infinite ease-in-out}.kc-tp.v i b:nth-child(2){animation-delay:.15s}.kc-tp.v i b:nth-child(3){animation-delay:.3s}
@keyframes kcd{0%,60%,100%{opacity:.35;transform:none}30%{opacity:1;transform:translateY(-3px)}}@keyframes kcw{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}`;
document.head.append(ty);
let W=null; /* открытый чат: {room,me,name,un,list,timer,sig} */
let mine=null,idle=0; /* мой статус: {ref,a,at} */
const tref=(room,uid)=>doc(db,"chats",room,"typing",uid);
const put=(ref,a,name)=>setDoc(ref,{a,n:name,ts:serverTimestamp()}).catch(()=>{});
function stopAct(){clearTimeout(idle);if(!mine)return;deleteDoc(mine.ref).catch(()=>{});mine=null}
/* не чаще раза в 3,5 с, чтобы не тратить лимит записей Firebase */
function act(a){if(!W)return;const now=Date.now();if(mine&&mine.a==a&&now-mine.at<3500)return;mine={ref:tref(W.room,W.me),a,at:now};put(mine.ref,a,W.name)}
function sending(room){if(!W||W.room!=room)return()=>{};const ref=tref(room,W.me),name=W.name,go=()=>put(ref,"s",name),t=setInterval(go,3500);go();return()=>{clearInterval(t);deleteDoc(ref).catch(()=>{})}}
document.addEventListener("input",e=>{if(e.target.id!="ci")return;if(!e.target.value.trim())return stopAct();act("t");clearTimeout(idle);idle=setTimeout(stopAct,5000)});
document.addEventListener("visibilitychange",()=>{if(document.hidden&&!rec)stopAct()});
function unwatch(){stopAct();if(!W)return;W.un&&W.un();clearInterval(W.timer);W.list=[];paintTyping();W=null}
function watch(room,me,name){unwatch();const w=W={room,me,name:String(name||"User").slice(0,30),list:[],sig:""};
 w.un=onSnapshot(collection(db,"chats",room,"typing"),s=>{const now=Date.now()+(window.KD_off?window.KD_off():0),old=new Map(w.list.map(x=>[x.id,x]));
  w.list=s.docs.filter(d=>d.id!=me).map(d=>{const x=d.data({serverTimestamps:"estimate"}),ts=x.ts&&x.ts.toMillis?x.ts.toMillis():0;const p=old.get(d.id);
   /* статус живёт 7 с после последнего сигнала: не зависнет, если человек закрыл приложение */
   return{id:d.id,a:x.a,n:x.n,ts,until:p&&p.ts==ts?p.until:Date.now()+Math.min(7000,ts+7000-now)}});paintTyping()},()=>{});
 w.timer=setInterval(paintTyping,1000)}
function paintTyping(){const h=document.getElementById("thh");if(!h||!W)return;
 const l=W.list.filter(x=>x.until>Date.now()&&tw()[x.a]),t=tw(),group=W.room=="general";let text="",voice=false;
 if(l.length){const x=l.find(y=>y.a!="t")||l[0];voice=x.a!="t";
  text=!group?t[x.a]:l.length>1&&!voice?t.n(l.length)+t.tt:x.n+" "+t[x.a]}
 let e=h.querySelector(".kc-tp");const sig=text+voice;
 h.classList.toggle("kc-typing",!!text);
 if(!text){e&&e.remove();return}
 if(e&&e.dataset.sig==sig)return;e&&e.remove();
 const box=h.querySelector(".kdh-w")||h.querySelector(".kdh-n");if(!box)return;
 e=el("div","kc-tp"+(voice?" v":""));e.dataset.sig=sig;const i=el("i");i.append(el("b"),el("b"),el("b"));e.append(i,el("span",0,text));box.append(e)}
