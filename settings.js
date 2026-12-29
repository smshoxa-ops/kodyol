import{getApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getAuth,onAuthStateChanged,updatePassword,sendPasswordResetEmail,reauthenticateWithCredential,EmailAuthProvider}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import{getFirestore,doc,getDoc,getDocs,collection,query,where,setDoc,deleteDoc,serverTimestamp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const auth=getAuth(getApp()),db=getFirestore(getApp()),R=document.documentElement;
const L=(ru,uz,en)=>window.lang=="ru"?ru:window.lang=="uz"?uz:en;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const P={bell:"M6 16V10a6 6 0 0112 0v6l2 2H4zM10 21h4",chat:"M4 5h16v11H9l-5 4z",user:"M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6",lock:"M6 11h12v10H6zM8 11V7a4 4 0 018 0v4",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",sun:"M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",db:"M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0",globe:"M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",help:"M12 3a9 9 0 100 18 9 9 0 000-18zM9.5 9a2.5 2.5 0 114 2c-1 .7-1.5 1-1.5 2.5M12 17h.01",search:"M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4"};
const icon=n=>{const s=document.createElement("span");s.className="st-ic";s.innerHTML=`<svg viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;return s};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const cache=id=>{put("kd_on_"+id,pv.online===false?"0":null);put("kd_rdoff_"+id,pv.read===false?"1":null)};
const css=el("style");css.textContent=`
#v-set .wrap>:not(#st){display:none!important}
#st{--c:#fff;--ln:#e8e3ee;--t:#1c1424;--s:#756a80;--a:#7c2ee8;max-width:600px;margin:0 auto;padding-bottom:200px;color:var(--t)}
html[data-theme=dark] #st{--c:#211b2a;--ln:#342b40;--t:#f3eef8;--s:#a296af;--a:#b584f5}
#st h2{margin:4px 0 16px;font-size:1.55rem}#st h3{margin:0;padding:16px 16px 6px;font-size:.95rem;color:var(--a)}
.st-g,.st-s{background:var(--c);border:1px solid var(--ln);border-radius:22px;margin-bottom:14px;overflow:hidden}
.st-s{display:flex;align-items:center;gap:8px;padding:0 12px;border-radius:16px}
.st-s input{flex:1;min-width:0;height:46px;border:0;outline:0;background:none;color:inherit;font-size:16px}
.st-r{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;min-height:60px;padding:11px 16px;background:none;border:0;color:inherit;font:inherit;text-align:left;text-decoration:none;cursor:pointer;transition:background .2s,transform .15s}
.st-r:active{transform:scale(.98);background:#8b3dff18}.st-r+.st-r{border-top:1px solid var(--ln)}
.st-r div{flex:1;min-width:0;overflow-wrap:anywhere}.st-r small{display:block;margin-top:3px;color:var(--s)}.st-r.dg{color:#e5484d}
.st-ic{display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:13px;color:#fff;background:var(--h,#7c2ee8)}
.st-ic svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.st-sw{flex:none;width:46px;height:28px;border-radius:20px;background:#8886;position:relative;transition:background .25s}
.st-sw::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
[aria-checked=true] .st-sw{background:var(--a)}[aria-checked=true] .st-sw::after{transform:translateX(18px)}
.st-dot{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid var(--s);transition:border .2s}[aria-checked=true] .st-dot{border:7px solid var(--a)}
.st-sl{display:flex;gap:12px;align-items:center;padding:6px 16px 14px}.st-sl input{flex:1;accent-color:var(--a)}
.st-sel,.st-i{display:block;width:calc(100% - 32px);box-sizing:border-box;margin:6px 16px 14px;height:46px;padding:0 12px;border-radius:13px;border:1px solid var(--ln);background:var(--c);color:var(--t);font-size:16px}
.st-pal{display:flex;gap:14px;padding:8px 16px 16px;flex-wrap:wrap}
.st-pal button{width:40px;height:40px;border-radius:50%;border:3px solid var(--c);cursor:pointer;transition:transform .2s}
.st-pal button[aria-checked=true]{box-shadow:0 0 0 2px var(--a);transform:scale(1.12)}
.st-pv{padding:18px 14px;display:flex;flex-direction:column;gap:8px;transition:background .3s}
.st-pv p{margin:0;padding:9px 14px;max-width:80%;transition:all .2s}
.st-b{display:block;width:calc(100% - 32px);margin:6px 16px 14px;height:46px;border:0;border-radius:13px;background:#7c2ee8;color:#fff;font-weight:700;cursor:pointer}.st-b:disabled{opacity:.5}
.st-m{color:var(--s);margin:6px 16px 14px}
.st-bar{position:fixed;z-index:460;left:12px;right:12px;bottom:calc(96px + env(safe-area-inset-bottom,0px));max-width:576px;margin:auto;animation:st-up .35s}
.st-bar .st-b{width:100%;margin:0;box-shadow:0 8px 24px #0006}
.st-toast{position:fixed;z-index:1700;left:50%;top:calc(16px + env(safe-area-inset-top,0px));transform:translateX(-50%);padding:12px 20px;border-radius:30px;background:#17874a;color:#fff;font-weight:600;animation:st-up .3s}
.st-in{animation:st-up .32s ease-out}@keyframes st-up{from{opacity:0;translate:0 14px}}
html.st-calm *,html.st-calm *::before,html.st-calm *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
@media(prefers-reduced-motion:reduce){.st-in,.st-bar,.st-toast{animation:none}}
html[data-msg] body #c-chat #th #cm .m{font-size:var(--msg)!important}
html[data-rad] body #c-chat #th #cm .m:not(.stk){border-radius:var(--rad)!important}
html[data-mine] body #c-chat #th #cm .m.u:not(.stk){background:var(--mine)!important}
html[data-wall] body #c-chat #th,html[data-wall] body #c-chat #th::before{background:var(--wall)!important}`;
document.head.append(css);
const WALLS={"":["#efeaf5","#000"],violet:["linear-gradient(160deg,#eadcff,#d9e4ff)","linear-gradient(160deg,#1d0f38,#0b1030)"],mint:["linear-gradient(160deg,#d8f5e8,#d7eefa)","linear-gradient(160deg,#06251c,#071c2b)"],peach:["linear-gradient(160deg,#ffe8d9,#ffe0ec)","linear-gradient(160deg,#2b160c,#2a0d1b)"]};
const MINE={"":"linear-gradient(180deg,#a905ee,#4f5bff)",blue:"#1877d9",green:"#16805a",pink:"#c42b72",orange:"#b8560f"};
const isDark=t=>t=="dark"||(t==""&&matchMedia("(prefers-color-scheme:dark)").matches);
const attr=(k,v,css)=>{if(v){R.dataset[k]=1;R.style.setProperty("--"+k,css)}else delete R.dataset[k]};
function apply(){R.classList.toggle("st-calm",get("st_calm")=="1");const m=get("st_msg"),r=get("st_rad"),c=get("st_mine"),w=get("st_wall");attr("msg",m,m+"px");attr("rad",r,r+"px");attr("mine",c,MINE[c]);attr("wall",w,w&&WALLS[w][isDark(R.dataset.theme)?1:0])}
apply();new MutationObserver(()=>{const w=get("st_wall");if(w)attr("wall",w,WALLS[w][isDark(R.dataset.theme)?1:0])}).observe(R,{attributeFilter:["data-theme"]});
let page="",q="",pv=null,base={},d={};
const changed=()=>Object.keys(d).some(k=>d[k]!==base[k]);
const current=()=>({
look:{kt:get("kt")||"",msg:get("st_msg")||"15",rad:get("st_rad")||"22",mine:get("st_mine")||"",wall:get("st_wall")||"",calm:get("st_calm")=="1"},
privacy:{online:pv?.online!==false,read:pv?.read!==false,dm:pv?.dm||"all"},
notify:{sound:get("kssnd")!="0",vib:get("kd_vib")!="0"},
lang:{lang:window.lang}});
function toast(t){const x=el("div","st-toast",t);x.setAttribute("role","status");document.body.append(x);setTimeout(()=>x.remove(),2200)}
function bar(){document.querySelector(".st-bar")?.remove();if(!changed()||window.curV!="set")return;const w=el("div","st-bar"),b=el("button","st-b",L("Сохранить изменения","O‘zgarishlarni saqlash","Save changes"));b.type="button";b.onclick=async()=>{b.disabled=true;try{await commit();base={...d};bar();toast(L("Сохранено","Saqlandi","Saved"));draw()}catch(e){b.disabled=false;alert(L("Не сохранилось. Проверьте интернет и правила Firestore.","Saqlanmadi. Internet va Firestore qoidalarini tekshiring.","Not saved. Check your connection and Firestore rules."))}};w.append(b);document.getElementById("v-set").append(w)}
async function commit(){
if(page=="look"){put("st_msg",d.msg=="15"?null:d.msg);put("st_rad",d.rad=="22"?null:d.rad);put("st_mine",d.mine||null);put("st_wall",d.wall||null);put("st_calm",d.calm?"1":null);window.setTheme(isDark(d.kt)?"dark":"light");if(!d.kt)put("kt",null);apply()}
if(page=="notify"){window.KS?.set(d.sound);put("kssnd",d.sound?"1":"0");put("kd_vib",d.vib?"1":"0")}
if(page=="lang")window.setLang(d.lang);
if(page=="privacy"){const id=auth.currentUser.uid;await setDoc(doc(db,"privacy",id),{...d},{merge:true});pv={...d};cache(id);await(d.online?setDoc(doc(db,"presence",id),{t:serverTimestamp()}):deleteDoc(doc(db,"presence",id))).catch(()=>{})}}
function go(p){if(changed()&&!confirm(L("Выйти без сохранения?","Saqlamasdan chiqasizmi?","Leave without saving?")))return;page=p;q="";base=current()[p]||{};d={...base};draw(true);window.scrollTo(0,0)}
function row(box,title,sub,fn,o={}){const b=el(fn?"button":"div","st-r"+(o.cls?" "+o.cls:""));if(fn){b.type="button";b.onclick=fn}if(o.ic){const i=icon(o.ic);i.style.setProperty("--h",o.h);b.append(i)}const x=el("div",null,title);if(sub)x.append(el("small",null,sub));b.append(x);box.append(b);return b}
const group=(w,title)=>{const g=el("div","st-g");if(title)g.append(el("h3",null,title));w.append(g);return g};
let paint=()=>{};
const set=(k,v)=>{d[k]=v;bar();paint()};
function toggle(g,k,title,sub){const b=row(g,title,sub,()=>{set(k,!d[k]);b.setAttribute("aria-checked",d[k])});b.setAttribute("role","switch");b.setAttribute("aria-checked",d[k]);b.append(el("span","st-sw"))}
function radios(g,k,list){const all=list.map(([v,n])=>{const b=row(g,n,"",()=>{set(k,v);all.forEach(([x,y])=>x.setAttribute("aria-checked",y===v))});b.setAttribute("role","radio");b.setAttribute("aria-checked",d[k]===v);b.append(el("span","st-dot"));return[b,v]})}
function slider(g,k,min,max,title){const w=el("div","st-sl"),i=el("input"),n=el("b",null,d[k]);i.type="range";i.min=min;i.max=max;i.value=d[k];i.setAttribute("aria-label",title);i.oninput=()=>{n.textContent=i.value;set(k,i.value)};g.append(el("h3",null,title),w);w.append(i,n)}
function palette(g,k,map,title){const w=el("div","st-pal");g.append(el("h3",null,title),w);for(const v in map){const b=el("button");b.type="button";b.style.background=Array.isArray(map[v])?map[v][isDark(d.kt)?1:0]:map[v];if(Array.isArray(map[v])&&!v)b.style.outline="1px solid var(--s)";b.setAttribute("aria-label",title+" "+(v||"default"));b.setAttribute("aria-checked",d[k]===v);b.onclick=()=>{set(k,v);[...w.children].forEach(x=>x.setAttribute("aria-checked",x===b))};w.append(b)}}
const cats=()=>[
["account","user","#1e8fe1",L("Аккаунт","Akkaunt","Account"),L("Почта, экспорт, удаление","Email, eksport, o‘chirish","Email, export, deletion"),"аккаунт почта экспорт удалить akkaunt email o'chirish account delete export"],
["look","chat","#e8930c",L("Настройки чатов","Chat sozlamalari","Chat settings"),L("Обои, тема, цвета, анимации","Fon, mavzu, rang, animatsiya","Wallpaper, theme, colors, motion"),"тема тёмная светлая обои цвет анимации размер текст чат mavzu fon rang theme dark light wallpaper color"],
["privacy","eye","#2faf3c",L("Конфиденциальность","Maxfiylik","Privacy"),L("Онлайн, прочтение, блокировки","Onlayn, o‘qilganlik, bloklar","Online, receipts, blocks"),"приватность онлайн прочитано писать блокировка maxfiylik onlayn blok privacy online read block"],
["security","lock","#7c2ee8",L("Безопасность","Xavfsizlik","Security"),L("Пароль, 2FA, устройства","Parol, 2FA, qurilmalar","Password, 2FA, devices"),"пароль изменить восстановить 2fa сеансы устройства parol qurilma password sessions devices"],
["notify","bell","#e0414f",L("Уведомления","Bildirishnomalar","Notifications"),L("Звуки, вибрация, push","Ovoz, tebranish, push","Sounds, vibration, push"),"уведомления звук вибрация push bildirishnoma ovoz notifications sound vibration"],
["data","db","#3b6fe0",L("Данные и память","Xotira","Data and storage"),L("Размер и очистка кэша","Kesh hajmi va tozalash","Cache size and cleanup"),"память кэш xotira kesh storage cache"],
["lang","globe","#9b55d6",L("Язык","Til","Language"),"","язык til language"],
["help","help","#159aa8",L("Помощь и о приложении","Yordam va ilova haqida","Help and about"),L("Поддержка и документы","Qo‘llab-quvvatlash va hujjatlar","Support and documents"),"помощь поддержка ошибка политика yordam help support bug privacy terms"]];
function form(w,fields,label,run){const ins=fields.map(([ph,type,ac])=>{const i=el("input","st-i");i.placeholder=ph;i.type=type;i.autocomplete=ac;w.append(i);return i}),b=el("button","st-b",label),m=el("p","st-m");m.setAttribute("role","status");b.type="button";w.append(b,m);
b.onclick=async()=>{b.disabled=true;m.textContent="…";try{m.textContent=await run(ins.map(i=>i.value))}catch(e){const c=e.code||"";m.textContent=/wrong-password|invalid-credential/.test(c)?L("Неверный текущий пароль","Joriy parol noto‘g‘ri","Wrong current password"):/weak-password/.test(c)?L("Пароль слишком простой","Parol juda oddiy","Password is too weak"):/too-many/.test(c)?L("Слишком много попыток, подождите","Juda ko‘p urinish, kuting","Too many attempts, wait a bit"):e.message}b.disabled=false}}
async function exportData(){const u=auth.currentUser,out={email:u.email,date:new Date().toISOString()};
for(const c of["users","progress","privacy"]){const s=await getDoc(doc(db,c,u.uid));out[c]=s.data()||null}
for(const[n,c,f]of[["posts","posts","uid"],["reels","reels","uid"],["following","follows","a"],["blocked","blocks","a"]])out[n]=(await getDocs(query(collection(db,c),where(f,"==",u.uid)))).docs.map(d=>d.data());
const a=el("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)],{type:"application/json"}));a.download="fion-data.json";document.body.append(a);a.click();a.remove()}
const need=w=>w.append(el("p","st-m",L("Сначала войдите в аккаунт.","Avval akkauntga kiring.","Sign in first.")));
const pages={
account(w){const u=auth.currentUser;if(!u)return need(w);let g=group(w);row(g,L("Электронная почта","Elektron pochta","Email"),u.email);
const x=row(g,L("Скачать мои данные","Ma’lumotlarimni yuklab olish","Download my data"),L("Без переписки","Yozishmalarsiz","Chats not included"),async()=>{x.disabled=true;try{await exportData();toast(L("Файл готов","Fayl tayyor","File ready"))}catch(e){alert(e.message)}x.disabled=false});
row(group(w),L("Удалить аккаунт","Akkauntni o‘chirish","Delete account"),L("Навсегда, с подтверждением","Butunlay, tasdiqlash bilan","Permanent, with confirmation"),()=>window.KDSET.del(),{cls:"dg"})},
look(w){let g=group(w,L("Предпросмотр","Ko‘rib chiqish","Preview"));const p=el("div","st-pv"),a=el("p",null,L("Привет! Как дела?","Salom! Qalaysan?","Hi! How are you?")),b=el("p",null,L("Отлично, учу JavaScript","Zo‘r, JavaScript o‘rganyapman","Great, learning JavaScript"));b.style.cssText="align-self:flex-end;color:#fff";p.append(a,b);g.append(p);
paint=()=>{const dk=isDark(d.kt);p.style.background=WALLS[d.wall][dk?1:0];a.style.cssText=`background:${dk?"#262626":"#fff"};color:${dk?"#fafafa":"#111"}`;b.style.background=MINE[d.mine];for(const m of[a,b]){m.style.fontSize=d.msg+"px";m.style.borderRadius=d.rad+"px"}b.style.alignSelf="flex-end";b.style.color="#fff"};paint();
slider(g,"msg",12,22,L("Размер текста сообщений","Xabar matni o‘lchami","Message text size"));
g=group(w);palette(g,"mine",MINE,L("Цвет моих сообщений","Xabarlarim rangi","My bubble color"));palette(g,"wall",WALLS,L("Обои чата","Chat foni","Chat wallpaper"));slider(g,"rad",4,24,L("Углы сообщений","Xabar burchaklari","Bubble corners"));
g=group(w,L("Тема приложения","Ilova mavzusi","App theme"));radios(g,"kt",[["light",L("Светлая","Yorug‘","Light")],["dark",L("Тёмная","Tungi","Dark")],["",L("Как в системе","Tizimdagidek","System")]]);toggle(group(w),"calm",L("Уменьшить анимации","Animatsiyani kamaytirish","Reduce motion"))},
privacy(w){if(!auth.currentUser)return need(w);if(!pv)return group(w).append(el("p","st-m",L("Не удалось загрузить. Проверьте интернет и правила Firestore.","Yuklanmadi. Internet va Firestore qoidalarini tekshiring.","Could not load. Check your connection and Firestore rules.")));let g=group(w);toggle(g,"online",L("Показывать, что я в сети","Onlayn ekanimni ko‘rsatish","Show when I am online"));toggle(g,"read",L("Отметки о прочтении","O‘qilganlik belgisi","Read receipts"));
radios(group(w,L("Кто может писать и звонить мне","Kim yozishi va qo‘ng‘iroq qilishi mumkin","Who can message and call me")),"dm",[["all",L("Все","Hamma","Everyone")],["follow",L("Те, на кого я подписан","Men obuna bo‘lganlar","People I follow")],["none",L("Никто","Hech kim","Nobody")]]);row(group(w),L("Заблокированные пользователи","Bloklanganlar","Blocked users"),"",()=>window.KDSET.blocked())},
security(w){const u=auth.currentUser,pass=u?.providerData.some(p=>p.providerId=="password");if(pass){const g=group(w,L("Смена пароля","Parolni o‘zgartirish","Change password"));
form(g,[[L("Текущий пароль","Joriy parol","Current password"),"password","current-password"],[L("Новый пароль","Yangi parol","New password"),"password","new-password"],[L("Повторите новый","Takrorlang","Repeat new password"),"password","new-password"]],L("Сохранить пароль","Parolni saqlash","Save password"),async([o,n,r])=>{if(n.length<8)return L("Минимум 8 символов","Kamida 8 ta belgi","At least 8 characters");if(n!==r)return L("Пароли не совпадают","Parollar mos emas","Passwords do not match");await reauthenticateWithCredential(u,EmailAuthProvider.credential(u.email,o));await updatePassword(u,n);return L("Пароль изменён","Parol o‘zgartirildi","Password changed")})}
form(group(w,L("Восстановить пароль по почте","Parolni email orqali tiklash","Reset password by email")),[["Email","email","email"]],L("Отправить ссылку","Havola yuborish","Send reset link"),async([m])=>{auth.languageCode=window.lang;await sendPasswordResetEmail(auth,m.trim());return L("Если аккаунт есть, письмо отправлено.","Akkaunt bo‘lsa, xat yuborildi.","If the account exists, the email was sent.")});
const g=group(w),no=L("Пока не подключено","Hali ulanmagan","Not connected yet");row(g,L("Двухфакторная защита","Ikki bosqichli himoya","Two-factor authentication"),no);row(g,L("Активные сеансы","Faol seanslar","Active sessions"),no)},
notify(w){const g=group(w);toggle(g,"sound",L("Звуки","Ovozlar","Sounds"));toggle(g,"vib",L("Вибрация","Tebranish","Vibration"),L("Для сообщений в открытом приложении","Ilova ochiqligidagi xabarlar uchun","For messages while the app is open"));
if(!("Notification" in window))return;const s=Notification.permission;row(group(w),"Push",s=="granted"?L("Разрешены","Ruxsat berilgan","Allowed"):s=="denied"?L("Запрещены в настройках телефона","Telefon sozlamalarida taqiqlangan","Blocked in phone settings"):L("Нажмите, чтобы разрешить","Ruxsat berish uchun bosing","Tap to allow"),s=="default"?async()=>{if(await Notification.requestPermission()=="granted")location.reload();else draw()}:null)},
data(w){const g=group(w),m=el("p","st-m","…");g.append(m);if(navigator.storage)navigator.storage.estimate().then(e=>m.textContent=L("Занято примерно: ","Taxminan band: ","Used, about: ")+(e.usage/1048576).toFixed(1)+" MB");else m.remove();
row(g,L("Очистить кэш","Keshni tozalash","Clear cache"),L("Аккаунт и прогресс останутся","Akkaunt va natijalar qoladi","Account and progress stay"),async()=>{if(!navigator.onLine||!confirm(L("Очистить кэш?","Kesh tozalansinmi?","Clear cache?")))return;for(const k of await caches.keys())await caches.delete(k);location.reload()})},
lang(w){const g=group(w,L("Язык приложения","Ilova tili","App language")),s=el("select","st-sel");for(const[k,n]of[["uz","O‘zbekcha"],["ru","Русский"],["en","English"],["zh","中文"],["es","Español"],["de","Deutsch"]]){const o=el("option",null,n);o.value=k;s.append(o)}s.value=d.lang;s.onchange=()=>set("lang",s.value);g.append(s)},
help(w){const g=group(w);row(g,L("Написать в поддержку","Yordamga yozish","Contact support"),L("Ошибки и отзывы","Xato va takliflar","Bugs and feedback"),()=>window.show("support"));
for(const[h,n]of[["privacy.html",L("Политика конфиденциальности","Maxfiylik siyosati","Privacy policy")],["terms.html",L("Условия использования","Foydalanish shartlari","Terms of use")],["community.html",L("Правила сообщества","Hamjamiyat qoidalari","Community rules")]]){const a=el("a","st-r",n);a.href=h;a.target="_blank";a.rel="noopener";g.append(a)}g.append(el("p","st-m","FION 186"))}};
function draw(anim){const host=document.querySelector("#v-set .wrap");if(!host)return;let w=document.getElementById("st");if(!w){w=el("div");w.id="st";host.append(w)}w.textContent="";paint=()=>{};w.className="";if(anim){void w.offsetWidth;w.className="st-in"}
const C=cats(),c=C.find(x=>x[0]==page);bar();
if(c){row(group(w),"‹ "+L("Назад","Orqaga","Back"),"",()=>go(""));w.append(el("h2",null,c[3]));return pages[page](w)}
w.append(el("h2",null,L("Настройки","Sozlamalar","Settings")));const s=el("div","st-s"),i=el("input"),list=el("div");i.type="search";i.placeholder=L("Поиск настроек","Sozlamalarni qidirish","Search settings");i.value=q;s.append(i);w.append(s,list);
const norm=t=>t.toLowerCase().replace(/ё/g,"е");
const fill=()=>{list.textContent="";const k=norm(q.trim()),f=C.filter(x=>norm(x[3]+" "+x[4]+" "+x[5]).includes(k)||k.split(/\s+/).some(t=>t.length>3&&norm(x[5]).includes(t)));
if(!f.length)return list.append(el("p","st-m",L("Ничего не найдено. Попробуйте другое слово.","Hech narsa topilmadi.","Nothing found. Try another word.")));
const g=group(list);for(const x of f)row(g,x[3],x[4],()=>go(x[0]),{ic:x[1],h:x[2]})};
i.oninput=()=>{q=i.value;fill()};fill()}
window.kdSetBack=()=>{if(!page)return false;go("");return true};
const prev=window.show;window.show=function(v){prev(v);if(v=="set"){page="";q="";base=d={};draw(true)}else document.querySelector(".st-bar")?.remove()};
onAuthStateChanged(auth,async u=>{pv=null;draw();if(!u)return;try{pv=(await getDoc(doc(db,"privacy",u.uid))).data()||{};cache(u.uid)}catch(e){}if(page=="privacy"){base=current().privacy;d={...base}}draw()});
