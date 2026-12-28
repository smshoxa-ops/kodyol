import{getApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getAuth,onAuthStateChanged}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import{getFirestore,collection,doc,addDoc,setDoc,getDoc,getDocs,deleteDoc,query,orderBy,limit,serverTimestamp,getCountFromServer}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const db=getFirestore(getApp()),auth=getAuth(getApp()),box=document.getElementById("c-projects"),U={};
const L={ru:{h:"Проекты",add:"Добавить проект",t:"Название",d:"Что это и какой отзыв нужен?",u:"Ссылка (https://…)",pic:"Картинка",send:"Опубликовать",em:"Проектов пока нет. Добавьте первый.",in:"Войдите, чтобы смотреть и добавлять проекты",login:"Войти",open:"Открыть",cm:"Отзывы",ph:"Что хорошо и что улучшить?",ok:"Отправить",del:"Удалить",q:"Удалить?",bad:"Заполните название, описание и ссылку с https://",err:"Не получилось. Проверьте интернет."},
uz:{h:"Loyihalar",add:"Loyiha qo‘shish",t:"Nomi",d:"Bu nima va qanday fikr kerak?",u:"Havola (https://…)",pic:"Rasm",send:"Joylash",em:"Hali loyiha yo‘q. Birinchisini qo‘shing.",in:"Loyihalarni ko‘rish uchun kiring",login:"Kirish",open:"Ochish",cm:"Fikrlar",ph:"Nima yaxshi, nimani yaxshilash kerak?",ok:"Yuborish",del:"O‘chirish",q:"O‘chirilsinmi?",bad:"Nom, tavsif va https:// havolani yozing",err:"Bo‘lmadi. Internetni tekshiring."},
en:{h:"Projects",add:"Add project",t:"Title",d:"What is it and what feedback do you want?",u:"Link (https://…)",pic:"Picture",send:"Publish",em:"No projects yet. Add the first one.",in:"Sign in to see and add projects",login:"Sign in",open:"Open",cm:"Feedback",ph:"What works and what to improve?",ok:"Send",del:"Delete",q:"Delete?",bad:"Add a title, description and https:// link",err:"Failed. Check your connection."}};
const T=()=>L[document.documentElement.lang]||L[localStorage.getItem("kl")]||L.uz;
const el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(x,f,c)=>{const b=el("button",c||"pj-b",x);b.type="button";b.onclick=f;return b};
const field=(n,ph,max)=>{const i=el(n,"pj-i");i.placeholder=ph;i.maxLength=max;i.setAttribute("aria-label",ph);return i};
const css=el("style");css.textContent=`#c-projects{max-width:640px;margin:0 auto;padding-bottom:110px}.pj{border-bottom:1px solid #ffffff1f;padding:18px 0;overflow-wrap:anywhere}.pj img{width:100%;border-radius:14px;margin:8px 0}.pj p{white-space:pre-wrap;margin:6px 0 12px}.pj-i{width:100%;box-sizing:border-box;margin:5px 0;padding:12px;border-radius:12px;border:1px solid #8b5cf666;background:transparent;color:inherit;font:inherit}.pj-b,.pj-s{border:0;border-radius:99px;padding:10px 18px;margin:4px 8px 4px 0;font:inherit;font-weight:600;cursor:pointer;color:#fff;background:#d6197a;text-decoration:none;display:inline-block}.pj-s{background:#8b5cf633;color:inherit}.pj small{opacity:.65}`;
document.head.append(css);
async function user(id){if(!U[id]){try{U[id]=(await getDoc(doc(db,"users",id))).data()||{}}catch(e){U[id]={}}}return U[id].username||U[id].name||"user"}
const hidden=id=>{const k=window.KDF&&window.KDF.KB;return !!k&&(k.mine.has(id)||k.by.has(id))};
function shrink(file){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const s=Math.min(1,900/i.width),c=el("canvas");c.width=i.width*s;c.height=i.height*s;c.getContext("2d").drawImage(i,0,0,c.width,c.height);ok(c.toDataURL("image/jpeg",.7));URL.revokeObjectURL(i.src)};i.onerror=no;i.src=URL.createObjectURL(file)})}
function form(){const t=T(),f=el("div"),a=field("input",t.t,60),d=field("textarea",t.d,500),u=field("input",t.u,200),p=el("input","pj-i"),m=el("p");
 p.type="file";p.accept="image/*";p.setAttribute("aria-label",t.pic);f.hidden=true;
 const s=btn(t.send,async()=>{const url=u.value.trim();if(!a.value.trim()||!d.value.trim()||!/^https:\/\/\S+\.\S+$/.test(url)){m.textContent=t.bad;return}s.disabled=true;
  try{const img=p.files[0]?await shrink(p.files[0]):"";await addDoc(collection(db,"projects"),{uid:auth.currentUser.uid,title:a.value.trim(),desc:d.value.trim(),url,img,ts:serverTimestamp()});render()}catch(e){m.textContent=t.err;s.disabled=false}});
 f.append(a,d,u,p,s,m);return f}
async function comments(id,owner,z){const t=T(),me=auth.currentUser.uid;z.textContent="";
 const q=await getDocs(query(collection(db,"projects",id,"cm"),orderBy("ts"),limit(100)));
 for(const c of q.docs){const x=c.data();if(hidden(x.uid))continue;const r=el("p");r.append(el("small",0,"@"+await user(x.uid)+"  "),document.createTextNode(x.text));
  if(x.uid==me||owner==me)r.append(btn(t.del,async()=>{await deleteDoc(c.ref);r.remove()},"pj-s"));
  else r.append(btn("⋯",()=>window.KDF.menu(x.uid),"pj-s"));z.append(r)}
 const i=field("textarea",t.ph,300),s=btn(t.ok,async()=>{const text=i.value.trim();if(!text)return;s.disabled=true;try{await addDoc(collection(db,"projects",id,"cm"),{uid:me,text,ts:serverTimestamp()});await comments(id,owner,z)}catch(e){alert(t.err);s.disabled=false}});z.append(i,s)}
async function card(s){const x=s.data(),t=T(),me=auth.currentUser.uid,c=el("article","pj"),z=el("div");
 c.append(el("h3",0,x.title),el("small",0,"@"+await user(x.uid)));
 if(/^data:image\/jpeg;base64,/.test(x.img)){const i=el("img");i.src=x.img;i.alt=x.title;i.loading="lazy";c.append(i)}
 c.append(el("p",0,x.desc));
 if(/^https:\/\//.test(x.url)){const a=el("a","pj-b",t.open);a.href=x.url;a.target="_blank";a.rel="noopener noreferrer nofollow";c.append(a)}
 const lr=doc(db,"projects",s.id,"likes",me),lc=collection(db,"projects",s.id,"likes"),lb=btn("♥",async()=>{try{(await getDoc(lr)).exists()?await deleteDoc(lr):await setDoc(lr,{ts:serverTimestamp()});count()}catch(e){}},"pj-s");
 const count=async()=>{try{lb.textContent="♥ "+(await getCountFromServer(lc)).data().count}catch(e){}};count();
 c.append(lb,btn(t.cm,()=>comments(s.id,x.uid,z).catch(()=>{z.textContent=t.err}),"pj-s"));
 if(x.uid==me||me=="bzZme2xA34ciRWWo7xxwsY98IF63")c.append(btn(t.del,async()=>{if(confirm(t.q)){await deleteDoc(s.ref);c.remove()}},"pj-s"));
 else c.append(btn("⋯",()=>window.KDF.menu(x.uid,s.id,x.title),"pj-s"));
 c.append(z);return c}
let run=0;
async function render(){const t=T(),n=++run;box.textContent="";box.append(el("h2",0,t.h));
 if(!auth.currentUser){box.append(el("p",0,t.in),btn(t.login,()=>window.show("me")));return}
 const f=form(),list=el("div");box.append(btn(t.add,()=>{f.hidden=!f.hidden}),f,list);
 try{const q=await getDocs(query(collection(db,"projects"),orderBy("ts","desc"),limit(30)));
  for(const s of q.docs){if(hidden(s.data().uid))continue;const c=await card(s);if(n!=run)return;list.append(c)}
  if(!list.children.length)list.append(el("p",0,t.em))}catch(e){list.append(el("p",0,t.err))}}
const prev=window.show;window.show=v=>{prev(v);if(v=="projects")render()};
onAuthStateChanged(auth,()=>{if(window.curV=="projects")render()});
