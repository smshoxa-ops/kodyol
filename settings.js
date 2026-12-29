import{getApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getAuth,onAuthStateChanged,updatePassword,sendPasswordResetEmail,reauthenticateWithCredential,EmailAuthProvider}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import{getFirestore,doc,getDoc,getDocs,collection,query,where,setDoc,deleteDoc,serverTimestamp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const auth=getAuth(getApp()),db=getFirestore(getApp()),R=document.documentElement;
const L=(ru,uz,en)=>window.lang=="ru"?ru:window.lang=="uz"?uz:en;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const P={user:"M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6",lock:"M6 11h12v10H6zM8 11V7a4 4 0 018 0v4",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",sun:"M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2",db:"M4 6c0-4 16-4 16 0s-16 4-16 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0",globe:"M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",help:"M12 3a9 9 0 100 18 9 9 0 000-18zM9.5 9a2.5 2.5 0 114 2c-1 .7-1.5 1-1.5 2.5M12 17h.01",search:"M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4"};
const icon=n=>{const s=document.createElement("span");s.className="st-ic";s.innerHTML=`<svg viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;return s};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const css=el("style");css.textContent=`
#v-set .wrap>:not(#st){display:none!important}
#st{max-width:620px;margin:0 auto;padding-bottom:110px;color:var(--tx)}
#st h2{margin:8px 0 14px;font-size:1.6rem}
.st-s{display:flex;gap:8px;align-items:center;background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:0 12px;margin-bottom:14px}
.st-s input{flex:1;background:none;border:0;outline:0;color:inherit;font-size:16px;height:46px;min-width:0}
.st-g{background:var(--card);border:1px solid var(--bd);border-radius:18px;overflow:hidden;margin-bottom:14px}
.st-r{display:flex;gap:12px;align-items:center;width:100%;min-height:58px;padding:10px 14px;background:none;border:0;color:inherit;text-align:left;font:inherit;cursor:pointer;text-decoration:none}
.st-r+.st-r{border-top:1px solid var(--bd)}
.st-r div{flex:1;min-width:0;overflow-wrap:anywhere}.st-r small{display:block;color:var(--mu);margin-top:2px}
.st-r.dg{color:#e5484d}.st-r.on::after{content:"✓";color:#8b3dff;font-weight:700}
.st-ic{display:grid;place-items:center;width:36px;height:36px;border-radius:11px;background:#8b3dff22;color:#8b3dff;flex:none}
.st-ic svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.st-i{display:block;width:100%;box-sizing:border-box;margin-bottom:10px;height:46px;padding:0 12px;border-radius:12px;border:1px solid var(--bd);background:var(--card);color:var(--tx);font-size:16px}
.st-b{width:100%;height:46px;border:0;border-radius:12px;background:#7c2ee8;color:#fff;font-weight:700;cursor:pointer}.st-b:disabled{opacity:.5}
.st-m{color:var(--mu);min-height:1.4em}
html.st-calm *,html.st-calm *::before,html.st-calm *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
html[data-msg] body #c-chat #th #cm .m{font-size:var(--msg)!important}`;
document.head.append(css);
function apply(){R.classList.toggle("st-calm",get("st_calm")=="1");const s=get("st_msg");if(s){R.dataset.msg=1;R.style.setProperty("--msg",s+"px")}else delete R.dataset.msg}
apply();
let page="",q="",pv={};
const cache=id=>{put("kd_on_"+id,pv.online===false?"0":null);put("kd_rdoff_"+id,pv.read===false?"1":null)};
async function save(k,v){const id=auth.currentUser.uid;try{await setDoc(doc(db,"privacy",id),{[k]:v},{merge:true});pv[k]=v;cache(id);
if(k=="online")await(v?setDoc(doc(db,"presence",id),{t:serverTimestamp()}):deleteDoc(doc(db,"presence",id))).catch(()=>{});draw()}
catch(e){alert(L("Не сохранилось. Проверьте интернет и правила Firestore.","Saqlanmadi. Internet va Firestore qoidalarini tekshiring.","Not saved. Check your connection and Firestore rules."))}}
const go=p=>{page=p;q="";draw();window.scrollTo(0,0)};
function row(box,title,sub,fn,o={}){const b=el("button","st-r"+(o.cls?" "+o.cls:""));b.type="button";if(o.ic)b.append(icon(o.ic));const d=el("div",null,title);if(sub)d.append(el("small",null,sub));b.append(d);b.onclick=fn;box.append(b);return b}
const group=w=>{const g=el("div","st-g");w.append(g);return g};
const cats=()=>[
["account","user",L("Аккаунт","Akkaunt","Account"),L("Профиль, почта, экспорт, удаление","Profil, email, eksport, o‘chirish","Profile, email, export, deletion"),"аккаунт профиль почта экспорт удалить akkaunt email o'chirish account delete export"],
["security","lock",L("Безопасность","Xavfsizlik","Security"),L("Смена и восстановление пароля","Parolni o‘zgartirish va tiklash","Change or reset password"),"пароль изменить восстановить parol tiklash password reset"],
["privacy","eye",L("Конфиденциальность","Maxfiylik","Privacy"),L("Онлайн, прочтение, кто пишет, блокировки","Onlayn, o‘qilganlik, kim yozadi, bloklar","Online, receipts, who can write, blocks"),"онлайн прочитано писать onlayn o'qilgan online read message приватность блокировка maxfiylik blok privacy block"],
["look","sun",L("Внешний вид и чат","Ko‘rinish va chat","Appearance and chat"),L("Тема, анимации, размер сообщений","Mavzu, animatsiya, xabar o‘lchami","Theme, motion, message size"),"тема тёмная светлая анимации текст чат mavzu tungi theme dark light motion text chat"],
["lang","globe",L("Язык","Til","Language"),"","язык til language"],
["data","db",L("Память и кэш","Xotira va kesh","Storage and cache"),L("Размер и очистка","Hajmi va tozalash","Size and cleanup"),"память кэш xotira kesh storage cache"],
["help","help",L("Помощь и о приложении","Yordam va ilova haqida","Help and about"),L("Поддержка и документы","Qo‘llab-quvvatlash va hujjatlar","Support and documents"),"помощь поддержка ошибка политика условия yordam help support bug privacy terms"]];
function form(w,fields,label,run){const ins=fields.map(([ph,type,ac])=>{const i=el("input","st-i");i.placeholder=ph;i.type=type;i.autocomplete=ac;w.append(i);return i}),b=el("button","st-b",label),m=el("p","st-m");m.setAttribute("role","status");b.type="button";w.append(b,m);
b.onclick=async()=>{b.disabled=true;m.textContent="…";try{m.textContent=await run(ins.map(i=>i.value))}catch(e){const c=e.code||"";m.textContent=/wrong-password|invalid-credential/.test(c)?L("Неверный текущий пароль","Joriy parol noto‘g‘ri","Wrong current password"):/weak-password/.test(c)?L("Пароль слишком простой","Parol juda oddiy","Password is too weak"):/too-many/.test(c)?L("Слишком много попыток, подождите","Juda ko‘p urinish, kuting","Too many attempts, wait a bit"):e.message}b.disabled=false}}
async function exportData(){const u=auth.currentUser,out={email:u.email,date:new Date().toISOString()};
for(const c of["users","progress","privacy"]){const s=await getDoc(doc(db,c,u.uid));out[c]=s.data()||null}
for(const[n,c,f]of[["posts","posts","uid"],["reels","reels","uid"],["following","follows","a"],["blocked","blocks","a"]])out[n]=(await getDocs(query(collection(db,c),where(f,"==",u.uid)))).docs.map(d=>d.data());
const a=el("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(out,null,2)],{type:"application/json"}));a.download="fion-data.json";document.body.append(a);a.click();a.remove()}
const need=w=>w.append(el("p","st-m",L("Сначала войдите в аккаунт.","Avval akkauntga kiring.","Sign in first.")));
const pages={
account(w){const u=auth.currentUser;if(!u)return need(w);const g=group(w);row(g,L("Электронная почта","Elektron pochta","Email"),u.email,null);row(g,L("Изменить профиль","Profilni tahrirlash","Edit profile"),"",()=>window.show("edit"));
const x=row(g,L("Скачать мои данные","Ma’lumotlarimni yuklab olish","Download my data"),L("Профиль, прогресс, публикации, подписки. Без переписки.","Profil, natijalar, postlar, obunalar. Yozishmalarsiz.","Profile, progress, posts, follows. No chats."),async()=>{x.disabled=true;try{await exportData()}catch(e){alert(e.message)}x.disabled=false});
row(group(w),L("Удалить аккаунт","Akkauntni o‘chirish","Delete account"),L("Навсегда, с подтверждением","Butunlay, tasdiqlash bilan","Permanent, with confirmation"),()=>window.KDSET.del(),{cls:"dg"})},
security(w){const u=auth.currentUser;if(u&&u.providerData.some(p=>p.providerId=="password")){w.append(el("h3",null,L("Смена пароля","Parolni o‘zgartirish","Change password")));
form(w,[[L("Текущий пароль","Joriy parol","Current password"),"password","current-password"],[L("Новый пароль","Yangi parol","New password"),"password","new-password"],[L("Повторите новый","Yangisini takrorlang","Repeat new password"),"password","new-password"]],L("Сохранить пароль","Parolni saqlash","Save password"),async([o,n,r])=>{if(n.length<8)return L("Минимум 8 символов","Kamida 8 ta belgi","At least 8 characters");if(n!==r)return L("Пароли не совпадают","Parollar mos emas","Passwords do not match");await reauthenticateWithCredential(u,EmailAuthProvider.credential(u.email,o));await updatePassword(u,n);return L("Пароль изменён","Parol o‘zgartirildi","Password changed")})}
else if(u)w.append(el("p","st-m",L("Вы входите через Google, пароль меняется в аккаунте Google.","Google orqali kirasiz, parol Google akkauntida o‘zgartiriladi.","You sign in with Google; change the password in your Google account.")));
w.append(el("h3",null,L("Забыли пароль?","Parolni unutdingizmi?","Forgot password?")));
form(w,[["Email","email","email"]],L("Отправить ссылку","Havola yuborish","Send reset link"),async([m])=>{auth.languageCode=window.lang;await sendPasswordResetEmail(auth,m.trim());return L("Если такой аккаунт есть, письмо отправлено. Проверьте и спам.","Akkaunt mavjud bo‘lsa, xat yuborildi. Spamni ham tekshiring.","If the account exists, the email was sent. Check spam too.")})},
privacy(w){if(!auth.currentUser)return need(w);let g=group(w);
for(const[k,n,d]of[["online",L("Показывать, что я в сети","Onlayn ekanimni ko‘rsatish","Show when I am online"),""],["read",L("Отметки о прочтении","O‘qilganlik belgisi","Read receipts"),L("Собеседник видит, что вы прочитали","Suhbatdosh o‘qiganingizni ko‘radi","Others see that you read messages")]]){const on=pv[k]!==false;row(g,n,d,()=>save(k,!on),{cls:on?"on":""})}
w.append(el("h3",null,L("Кто может мне писать и звонить","Kim menga yozishi va qo‘ng‘iroq qilishi mumkin","Who can message and call me")));g=group(w);
for(const[v,n]of[["all",L("Все","Hamma","Everyone")],["follow",L("Только те, на кого я подписан","Faqat men obuna bo‘lganlar","Only people I follow")],["none",L("Никто","Hech kim","Nobody")]])row(g,n,"",()=>save("dm",v),{cls:(pv.dm||"all")==v?"on":""});row(group(w),L("Заблокированные","Bloklanganlar","Blocked users"),"",()=>window.KDSET.blocked())},
look(w){let g=group(w);const cur=get("kt");for(const[v,n]of[["light",L("Светлая","Yorug‘","Light")],["dark",L("Тёмная","Tungi","Dark")],[null,L("Как в системе","Tizimdagidek","System")]])row(g,n,"",()=>{window.setTheme(v||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"));if(!v)put("kt",null);draw()},{cls:cur==v?"on":""});
g=group(w);const calm=get("st_calm")=="1";row(g,L("Уменьшить анимации","Animatsiyani kamaytirish","Reduce motion"),"",()=>{put("st_calm",calm?null:"1");apply();draw()},{cls:calm?"on":""});
w.append(el("h3",null,L("Размер сообщений в чате","Chatdagi xabar o‘lchami","Chat message size")));g=group(w);for(const[v,n]of[["13",L("Мелкий","Kichik","Small")],[null,L("Обычный","Oddiy","Default")],["18",L("Крупный","Katta","Large")]])row(g,n,"",()=>{put("st_msg",v);apply();draw()},{cls:get("st_msg")==v?"on":""})},
lang(w){const g=group(w);for(const[k,n]of[["uz","O‘zbekcha"],["ru","Русский"],["en","English"],["zh","中文"],["es","Español"],["de","Deutsch"]])row(g,n,"",()=>{window.setLang(k);draw()},{cls:window.lang==k?"on":""})},
data(w){const m=el("p","st-m","…");w.append(m);navigator.storage?.estimate().then(e=>m.textContent=L("Занято примерно: ","Taxminan band: ","Used, approximately: ")+(e.usage/1048576).toFixed(1)+" MB");
if(!navigator.storage)m.textContent="";row(group(w),L("Очистить кэш","Keshni tozalash","Clear cache"),L("Аккаунт и прогресс не удаляются. Нужен интернет.","Akkaunt va natijalar o‘chmaydi. Internet kerak.","Account and progress stay. Needs internet."),async()=>{if(!navigator.onLine)return;for(const k of await caches.keys())await caches.delete(k);location.reload()})},
help(w){const g=group(w);row(g,L("Написать в поддержку","Qo‘llab-quvvatlashga yozish","Contact support"),L("Ошибки и отзывы","Xato va takliflar","Bugs and feedback"),()=>window.show("support"));
for(const[h,n]of[["privacy.html",L("Политика конфиденциальности","Maxfiylik siyosati","Privacy policy")],["terms.html",L("Условия использования","Foydalanish shartlari","Terms of use")],["community.html",L("Правила сообщества","Hamjamiyat qoidalari","Community rules")]]){const a=el("a","st-r",n);a.href=h;a.target="_blank";a.rel="noopener";g.append(a)}
w.append(el("p","st-m","FION 185"))}};
function draw(){const host=document.querySelector("#v-set .wrap");if(!host)return;let w=document.getElementById("st");if(!w){w=el("div");w.id="st";host.append(w)}w.textContent="";
const C=cats(),c=C.find(x=>x[0]==page);
if(c){row(group(w),L("Назад","Orqaga","Back"),"",()=>go(""));w.append(el("h2",null,c[2]));return pages[page](w)}
w.append(el("h2",null,L("Настройки","Sozlamalar","Settings")));const s=el("div","st-s"),i=el("input"),list=el("div");i.placeholder=L("Поиск настроек","Sozlamalarni qidirish","Search settings");i.type="search";i.value=q;s.append(icon("search"),i);w.append(s,list);
const fill=()=>{list.textContent="";const k=q.trim().toLowerCase().replace(/ё/g,"е"),f=C.filter(x=>(x[2]+" "+x[3]+" "+x[4]).toLowerCase().replace(/ё/g,"е").includes(k)||k.split(/\s+/).some(t=>t.length>3&&x[4].replace(/ё/g,"е").includes(t)));
if(!f.length)return list.append(el("p","st-m",L("Ничего не найдено. Попробуйте другое слово.","Hech narsa topilmadi. Boshqa so‘z yozing.","Nothing found. Try another word.")));
const g=group(list);for(const x of f)row(g,x[2],x[3],()=>go(x[0]),{ic:x[1]})};
i.oninput=()=>{q=i.value;fill()};fill()}
const prev=window.show;window.show=function(v){prev(v);if(v=="set"){page="";q="";draw()}};
onAuthStateChanged(auth,async u=>{pv={};draw();if(!u)return;try{pv=(await getDoc(doc(db,"privacy",u.uid))).data()||{};cache(u.uid)}catch(e){}draw()});
