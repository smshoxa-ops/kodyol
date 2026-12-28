import{getApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getFirestore,collection,doc,addDoc,setDoc,deleteDoc,updateDoc,arrayUnion,serverTimestamp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const db=getFirestore(getApp()),OWNER="bzZme2xA34ciRWWo7xxwsY98IF63";
const L={ru:{rp:"Ответить",cp:"Копировать",fw:"Переслать",pin:"Закрепить",un:"Открепить",ed:"Изменить",del:"Удалить",sel:"Выбрать",rep:"Пожаловаться",me:"Удалить у меня",all:"Удалить у всех",no:"Отмена",save:"Сохранить",from:"Переслано от ",edited:"изменено",ok:"Готово",err:"Не получилось",n:"Выбрано "},
uz:{rp:"Javob berish",cp:"Nusxa olish",fw:"Uzatish",pin:"Qadash",un:"Qadashni bekor qilish",ed:"Tahrirlash",del:"O‘chirish",sel:"Tanlash",rep:"Shikoyat",me:"Menda o‘chirish",all:"Hammada o‘chirish",no:"Bekor qilish",save:"Saqlash",from:"Uzatilgan: ",edited:"tahrirlangan",ok:"Tayyor",err:"Bo‘lmadi",n:"Tanlandi: "},
en:{rp:"Reply",cp:"Copy",fw:"Forward",pin:"Pin",un:"Unpin",ed:"Edit",del:"Delete",sel:"Select",rep:"Report",me:"Delete for me",all:"Delete for everyone",no:"Cancel",save:"Save",from:"Forwarded from ",edited:"edited",ok:"Done",err:"Failed",n:"Selected "}};
const T=()=>L[document.documentElement.lang]||L.uz;
const el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const vib=()=>{try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}};
const bg=encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" fill="none" stroke="#a855f7" stroke-opacity=".17" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M30 20c14 12 18 24 8 34s-28 4-26-12c6 4 8 4 8-2 0-8 4-14 10-20zM96 30l-14 14 14 14M118 30l14 14-14 14M176 22l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1zM40 108c-8-14-30-2-14 12l14 12 14-12c16-14-6-26-14-12M96 104h40v26h-20l-12 10v-10h-8zM182 96l-18 28h14l-6 24 22-32h-14zM24 176h36M24 188h22M108 168a18 18 0 1 0 .1 0M102 182l5 5 9-10M164 182l34-14-12 34-7-13z"/></svg>');
const s=el("style");s.textContent=`#cm:not(:empty)::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:url("data:image/svg+xml,${bg}"),linear-gradient(160deg,#1a0b2e,#070508 55%,#22061a)}
#cm .m{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:pan-y;transition:transform .2s,filter .15s}#cm>*{content-visibility:auto;contain-intrinsic-size:auto 56px}#cm .m.kc-on{filter:brightness(1.45);outline:2px solid #e879f9}
.kc-q{display:block;border-left:3px solid #e879f9;background:#ffffff1a;border-radius:6px;padding:3px 8px;margin-bottom:4px;font-size:13px;max-width:240px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.kc-f{display:block;font-size:12px;opacity:.75}
.kc-ov{position:fixed;inset:0;z-index:9999;background:#0008;display:flex;align-items:center;justify-content:center}.kc-mn{background:#1d1426;color:#fff;border-radius:16px;padding:6px;width:min(280px,86vw);max-height:80vh;overflow:auto;animation:kcp .16s ease-out}@keyframes kcp{from{transform:scale(.85);opacity:0}}
.kc-mn button,.kc-bar button{border:0;background:none;color:inherit;font:inherit;padding:12px 14px;cursor:pointer}.kc-mn button{display:block;width:100%;text-align:left}.kc-mn textarea{width:100%;box-sizing:border-box;min-height:100px;font:inherit;background:#0006;color:#fff;border:0;border-radius:10px;padding:10px}
.kc-bar{position:fixed;left:8px;right:8px;z-index:999;background:#1d1426f2;color:#fff;border-radius:14px;display:flex;align-items:center;justify-content:space-between;padding:0 6px;font-size:14px}.kc-bar span{padding:8px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;flex:1;cursor:pointer}`;
document.head.append(s);
let ctx,reply=null,rbar,sbar,pbar;const sel=new Map(),rows=new Map();
const raw=d=>d.text.startsWith("§")?(d.text.startsWith("§stk|")?"🙂":"📞"):d.text;
const bar=(pos)=>{const b=el("div","kc-bar");b.style.cssText=pos;document.body.append(b);return b};
const btn=(x,f)=>{const b=el("button",0,x);b.type="button";b.onclick=f;return b};
function sheet(items,extra){const o=el("div","kc-ov"),m=el("div","kc-mn");if(extra)m.append(extra);o.onclick=e=>{if(e.target==o)o.remove()};items.forEach(([t,f])=>m.append(btn(t,async()=>{o.remove();try{await f()}catch(e){alert(T().err)}})));o.append(m);document.body.append(o)}
function setReply(m){rbar&&rbar.remove();rbar=null;reply=m;if(!m)return;const i=document.getElementById("ci");rbar=bar("bottom:"+(innerHeight-i.getBoundingClientRect().top+14)+"px");rbar.append(el("span",0,"↩ "+m.d.name+": "+raw(m.d)),btn("✕",()=>setReply(null)));i.focus()}
const copy=l=>navigator.clipboard.writeText(l.map(m=>raw(m.d)).join("\n"));
function forward(l){const c=ctx;sheet(c.targets().map(([id,name])=>[name,async()=>{for(const m of l){if(m.d.att||m.d.text.startsWith("§call"))continue;await addDoc(collection(db,"chats",id,"msgs"),{...c.who(),text:m.d.text,fw:String(m.d.fw||m.d.name).slice(0,30),ts:serverTimestamp()});if(id!="general")await setDoc(doc(db,"chats",id),{last:raw(m.d).slice(0,80),lu:c.me,ts:serverTimestamp()},{merge:true})}clearSel()}]))}
function remove(l){const c=ctx,ref=m=>doc(db,"chats",m.room,"msgs",m.id),items=[[T().me,async()=>{for(const m of l)await updateDoc(ref(m),{hid:arrayUnion(c.me)});clearSel()}]];
 if(l.every(m=>m.d.uid==c.me||(m.room=="general"&&c.me==OWNER)))items.push([T().all,async()=>{for(const m of l)await deleteDoc(ref(m));clearSel()}]);items.push([T().no,()=>{}]);sheet(items)}
function edit(m){const a=el("textarea");a.value=m.d.text;a.maxLength=500;sheet([[T().save,async()=>{const text=a.value.trim();if(text)await updateDoc(doc(db,"chats",m.room,"msgs",m.id),{text,ed:true})}],[T().no,()=>{}]],a)}
const pinKey=r=>"kc_pin_"+ctx.me+"_"+r;
function pin(m){const k=pinKey(m.room);localStorage.getItem(k)&&JSON.parse(localStorage.getItem(k)).id==m.id?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify({id:m.id,t:raw(m.d).slice(0,80)}));showPin()}
const jump=id=>{const b=rows.get(id);if(b&&b.isConnected){b.scrollIntoView({block:"center",behavior:"smooth"});b.classList.add("kc-on");setTimeout(()=>sel.has(id)||b.classList.remove("kc-on"),900)}};
function showPin(){pbar&&pbar.remove();pbar=null;let p;try{p=JSON.parse(localStorage.getItem(pinKey(ctx.room)))}catch(e){}if(!p)return;pbar=bar("top:76px");pbar.append(el("span",0,"📌 "+p.t),btn("✕",()=>{localStorage.removeItem(pinKey(ctx.room));showPin()}));pbar.firstChild.onclick=()=>jump(p.id)}
function clearSel(){sel.forEach((m,id)=>rows.get(id)?.classList.remove("kc-on"));sel.clear();drawSel()}
function toggle(m,b){sel.has(m.id)?sel.delete(m.id):sel.set(m.id,m);b.classList.toggle("kc-on",sel.has(m.id));drawSel()}
function drawSel(){sbar&&sbar.remove();sbar=null;if(!sel.size)return;const l=()=>[...sel.values()];sbar=bar("top:8px");sbar.append(btn("✕",clearSel),el("span",0,T().n+sel.size),btn("⧉",async()=>{await copy(l());clearSel()}),btn("➦",()=>forward(l())),btn("🗑",()=>remove(l())))}
function menu(m,b){const t=T(),mine=m.d.uid==ctx.me,plain=!m.d.att&&!m.d.text.startsWith("§");let p;try{p=JSON.parse(localStorage.getItem(pinKey(m.room)))}catch(e){}
 const a=[[t.rp,()=>setReply(m)],[t.cp,()=>copy([m])]];if(!m.d.att&&!m.d.text.startsWith("§call"))a.push([t.fw,()=>forward([m])]);a.push([p&&p.id==m.id?t.un:t.pin,()=>pin(m)]);if(mine&&plain)a.push([t.ed,()=>edit(m)]);a.push([t.del,()=>remove([m])],[t.sel,()=>toggle(m,b)]);
 if(!mine)a.push([t.rep,async()=>{await addDoc(collection(db,"reports"),{chat:m.room,msg:m.id,by:ctx.me,txt:m.d.text.slice(0,500),from:m.d.uid,fn:String(m.d.name||"").slice(0,30),ts:serverTimestamp()});alert(t.ok)}]);sheet(a)}
function bind(b,id,d,c){
 if(!ctx||ctx.room!=c.room){ctx=c;clearSel();setReply(null);showPin()}ctx=c;
 const m={id,d,room:c.room};rows.set(id,b);if(sel.has(id)){sel.set(id,m);b.classList.add("kc-on")}
 if(d.ed)b.append(el("small","kc-f",T().edited));
 if(d.re){const q=el("span","kc-q",d.re.n+": "+d.re.t);q.onclick=e=>{e.stopPropagation();jump(d.re.id)};b.prepend(q)}
 if(d.fw)b.prepend(el("span","kc-f",T().from+d.fw));
 let x=0,y=0,dx=0,timer,held=false,down=false;
 const end=()=>{clearTimeout(timer);down=false;b.style.transform="";if(dx<-60){held=true;vib();setReply(m)}dx=0};
 b.addEventListener("pointerdown",e=>{x=e.clientX;y=e.clientY;held=false;down=true;timer=setTimeout(()=>{held=true;down=false;vib();sel.size?toggle(m,b):menu(m,b)},450)});
 b.addEventListener("pointermove",e=>{if(!down)return;const mx=e.clientX-x,my=e.clientY-y;if(Math.hypot(mx,my)>10)clearTimeout(timer);if(mx<-10&&Math.abs(mx)>Math.abs(my)){dx=Math.max(mx,-90);b.style.transform=`translateX(${dx}px)`}});
 b.addEventListener("pointerup",end);b.addEventListener("pointercancel",()=>{dx=0;end()});
 b.addEventListener("contextmenu",e=>{e.preventDefault();if(!held){clearTimeout(timer);down=false;held=true;menu(m,b)}});
 b.addEventListener("click",e=>{if(held||sel.size){e.preventDefault();e.stopPropagation();if(!held)toggle(m,b);held=false}},true)}
const prev=window.show;window.show=v=>{prev(v);if(v!="chat")leave()};
function leave(){clearSel();setReply(null);pbar&&pbar.remove();pbar=null;ctx=null}
window.KDC={bind,leave,take(){const m=reply;if(!m)return{};setReply(null);return{re:{id:m.id,n:String(m.d.name||"").slice(0,30),t:raw(m.d).slice(0,80)}}}};
