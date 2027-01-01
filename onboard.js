(()=>{
const W=window,D=document,LG=["ru","uz","en","zh","es","de"],get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const X={
ru:["Твоё будущее в IT начинается здесь","Изучай программирование с нуля, создавай проекты и становись разработчиком шаг за шагом.","Начать путешествие","У меня уже есть аккаунт","Что тебе интересно?|Какая у тебя цель?|Какой у тебя уровень?|Сколько времени в день?","Сайты|Приложения|Искусственный интеллект|Игры|Кибербезопасность|Backend|Дизайн интерфейсов|Другое","Стать программистом|Найти работу в IT|Создавать свои проекты|Учиться для себя|Освоить новую профессию","Абсолютный новичок|Немного знаком|Знаю основы|Есть опыт разработки|Опытный разработчик","Дальше|Пропустить|Назад|Проверим знания|Твой персональный путь в IT готов!|Создать аккаунт и сохранить|Мой маршрут|Начни с урока|примерно дней (20 мин на урок)|Отдельного курса по этой теме пока нет, начнём с близкого","Аккаунт сохранит прогресс и маршрут, откроет достижения и позволит учиться с любого устройства."],
uz:["IT’dagi kelajagingiz shu yerdan boshlanadi","Dasturlashni noldan o‘rganing, loyihalar yarating va qadam-baqadam dasturchi bo‘ling.","Sayohatni boshlash","Hisobim bor","Sizni nima qiziqtiradi?|Maqsadingiz nima?|Darajangiz qanday?|Kuniga qancha vaqt?","Saytlar|Ilovalar|Sun’iy intellekt|O‘yinlar|Kiberxavfsizlik|Backend|Interfeys dizayni|Boshqa","Dasturchi bo‘lish|IT’da ish topish|O‘z loyihalarimni yaratish|O‘zim uchun o‘rganish|Yangi kasb egallash","Mutlaqo yangiman|Biroz tanishman|Asoslarni bilaman|Tajribam bor|Tajribali dasturchiman","Keyingi|O‘tkazib yuborish|Orqaga|Bilimni tekshiramiz|IT’dagi shaxsiy yo‘lingiz tayyor!|Hisob ochib saqlash|Mening yo‘lim|Shu darsdan boshlang|taxminan kun (darsga 20 daqiqa)|Bu mavzuda alohida kurs hali yo‘q, yaqinidan boshlaymiz","Hisob progress va yo‘lni saqlaydi, yutuqlar beradi va istalgan qurilmada o‘qishga imkon beradi."],
en:["Your future in IT starts here","Learn programming from zero, build projects and become a developer step by step.","Start the journey","I already have an account","What interests you?|What is your goal?|What is your level?|How much time a day?","Websites|Apps|Artificial intelligence|Games|Cybersecurity|Backend|UI design|Other","Become a programmer|Get an IT job|Build my own projects|Learn for myself|Switch profession","Complete beginner|Know a little|Know the basics|Have dev experience|Experienced developer","Next|Skip|Back|Quick check|Your personal IT path is ready!|Create account and save|My path|Start with lesson|days approx. (20 min per lesson)|No dedicated course yet, so we start with the closest one","An account saves progress and your path, unlocks achievements and works on any device."],
zh:["你的 IT 未来从这里开始","从零学习编程，做项目，一步步成为开发者。","开始旅程","我已有账号","你对什么感兴趣？|你的目标是什么？|你的水平如何？|每天学多久？","网站|应用|人工智能|游戏|网络安全|后端|界面设计|其他","成为程序员|找 IT 工作|做自己的项目|为自己学习|转行","完全零基础|略知一二|掌握基础|有开发经验|资深开发者","下一步|跳过|返回|小测验|你的专属 IT 路线已就绪！|创建账号并保存|我的路线|从这一课开始|天左右（每课 20 分钟）|暂无专门课程，先从相近课程开始","账号可保存进度和路线、解锁成就，并在任何设备上学习。"],
es:["Tu futuro en IT empieza aquí","Aprende a programar desde cero, crea proyectos y hazte desarrollador paso a paso.","Empezar el viaje","Ya tengo cuenta","¿Qué te interesa?|¿Cuál es tu meta?|¿Cuál es tu nivel?|¿Cuánto tiempo al día?","Webs|Apps|Inteligencia artificial|Juegos|Ciberseguridad|Backend|Diseño UI|Otro","Ser programador|Trabajar en IT|Crear mis proyectos|Aprender para mí|Cambiar de profesión","Principiante total|Sé un poco|Sé lo básico|Tengo experiencia|Desarrollador experto","Siguiente|Saltar|Atrás|Prueba rápida|¡Tu ruta personal en IT está lista!|Crear cuenta y guardar|Mi ruta|Empieza por la lección|días aprox. (20 min por lección)|Aún no hay curso propio; empezamos por el más cercano","La cuenta guarda tu progreso y tu ruta, da logros y funciona en cualquier dispositivo."],
de:["Deine IT-Zukunft beginnt hier","Lerne Programmieren von null, baue Projekte und werde Schritt für Schritt Entwickler.","Reise starten","Ich habe schon ein Konto","Was interessiert dich?|Was ist dein Ziel?|Wie ist dein Niveau?|Wie viel Zeit pro Tag?","Websites|Apps|Künstliche Intelligenz|Spiele|Cybersicherheit|Backend|UI-Design|Anderes","Programmierer werden|IT-Job finden|Eigene Projekte bauen|Für mich lernen|Beruf wechseln","Totaler Anfänger|Etwas Erfahrung|Grundlagen bekannt|Entwicklungserfahrung|Profi","Weiter|Überspringen|Zurück|Kurzer Test|Dein persönlicher IT-Weg ist fertig!|Konto erstellen und speichern|Mein Weg|Starte mit Lektion|Tage ca. (20 Min. pro Lektion)|Noch kein eigener Kurs, wir starten mit dem nächsten","Das Konto speichert Fortschritt und Weg, bringt Erfolge und funktioniert auf jedem Gerät."]};
const TR=["fe","fs","ds","fe","cy","be","fe","fs"],MIN=[5,10,20,30,60],
Q={fe:[["<a> href","URL","CSS","ID"],["CSS: .box","class","id","tag"],["typeof []","object","array","list"]],fs:[["<a> href","URL","CSS","ID"],["typeof []","object","array","list"],["HTTP 404","Not Found","OK","Server Error"]],be:[["HTTP 201","Created","Deleted","Redirect"],["SQL: A + B","JOIN","WHERE","ORDER"],["JWT","token","database","protocol"]],ds:[["len([1,2,3])","3","2","4"],["Pandas: table","DataFrame","Tensor","Dict"],["mean(2,4,9)","5","4","9"]],cy:[["HTTPS port","443","80","21"],["2FA","2 factors","2 passwords","2 files"],["SQL ' OR 1=1","injection","phishing","DDoS"]]};
let l=get("kl");if(!LG.includes(l))l=(navigator.language||"uz").slice(0,2);if(!LG.includes(l))l="uz";
let a={i:[],g:null,lv:null,t:null,score:null};try{a=JSON.parse(get("kd_ans"))||a}catch(e){}
let step=0,q=0,right=0,o,user=null;
const p=(n,i)=>X[l][n].split("|")[i],el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},btn=(c,x,f)=>{const b=el("button",c,x);b.type="button";b.onclick=f;return b};
function route(){const tr=TR[a.i[0]??7],ls=W.CR?.[tr]?.ls||[1];let skip=0;if(a.score===3)skip=Math.floor(ls.length/2);else if(a.score===2)skip=Math.min(2,ls.length-1);return{tr,ls:ls.slice(skip)}}
const title=n=>{try{return W.LL[n-1]||n}catch(e){return n}};
function close(){put("kd_onb","1");o?.remove();o=null}
function done(){close();if(user){put("kd_ans",JSON.stringify(a));save();myway()}}
async function save(){const id=user.uid;put("kd_owner",id);put("kd_seen_"+id,"1");try{const K=W.KG;await K.setDoc(K.doc(K.db,"onboard",id),{a:JSON.stringify(a)})}catch(e){console.warn("onboard",e.code||e)}}
function myway(){D.getElementById("myway")?.remove();const w=btn("",p(8,6),()=>W.openLesson?.(route().ls[0]));w.id="myway";D.body.append(w)}
function open(){o?.remove();o=el("div");o.id="wc";D.body.append(o);W.setLang?.(l);draw()}
function mascot(){return '<svg class="m" viewBox="0 0 200 170" aria-hidden="true"><path fill="#a21caf" d="M12 110C8 70 35 62 40 22L70 52 100 6l24 46 34-30c0 40 34 46 30 90-4 40-42 58-88 58S15 150 12 110z"/><g fill="#fff"><ellipse cx="70" cy="105" rx="22" ry="30"/><ellipse cx="130" cy="105" rx="22" ry="30"/></g><g class="e" fill="#14061f"><circle cx="74" cy="108" r="12"/><circle cx="134" cy="108" r="12"/></g></svg>'}
function draw(){o.innerHTML="";const b=el("div","wb s"+step);o.append(b);b.insertAdjacentHTML("beforeend",mascot());
 const main=el("div","wm");b.append(main);
 if(step===0){const lg=el("div","lg");LG.forEach(k=>lg.append(btn(k===l?"on":"",k.toUpperCase(),()=>{l=k;put("kl",k);W.setLang?.(k);draw()})));
  const h=el("h1");X[l][0].split(" ").forEach((w,i)=>{const s=el("span",0,w+(l==="zh"?"":" "));s.style.animationDelay=i*90+"ms";h.append(s)});
  main.append(lg,h,el("p",0,X[l][1]),el("code",0,"<dev/>  { }  git push"),btn("go",X[l][2],()=>{step=1;draw()}),btn("ln",user?p(8,1):X[l][3],done));return}
 if(step<=4){const bar=el("div","bar");for(let i=1;i<=4;i++)bar.append(el("i",i<=step?"on":""));main.append(bar,el("h2",0,p(4,step-1)));
  const key=["i","g","lv","t"][step-1],list=step<4?p.bind(0,4+step):i=>MIN[i]+" min",n=[8,5,5,5][step-1],g=el("div","op");
  for(let i=0;i<n;i++){const on=key==="i"?a.i.includes(i):a[key]===i,c=btn(on?"on":"",list(i),()=>{if(key==="i"){on?a.i.splice(a.i.indexOf(i),1):a.i.push(i)}else a[key]=i;if(key==="lv")a.score=null;put("kd_ans",JSON.stringify(a));const y=o.scrollTop;draw();o.scrollTop=y;o.firstChild.classList.add("same")});c.style.animationDelay=i*50+"ms";g.append(c)}
  const next=()=>{if(step===3&&a.lv>1&&a.score==null){step=3.5;q=right=0}else step++;draw()};
  main.append(g,btn("go",p(8,0),next),btn("ln",p(8,1),()=>{if(key==="i")a.i=[];else a[key]=null;step++;draw()}),btn("ln",p(8,2),()=>{step--;draw()}));return}
}
function quiz(){o.innerHTML="";const b=el("div","wb");o.append(b);const m=el("div","wm"),[text,ok,...bad]=Q[route().tr][q],g=el("div","op");
 [ok,...bad].sort(()=>Math.random()-.5).forEach(v=>g.append(btn("",v,()=>{right+=v===ok;if(++q<3)return quiz();a.score=right;put("kd_ans",JSON.stringify(a));step=4;draw()})));
 m.append(el("h2",0,p(8,3)+" "+(q+1)+"/3"),el("code",0,text),g,btn("ln",p(8,1),()=>{step=4;draw()}));b.append(m)}
function result(){o.innerHTML="";const b=el("div","wb");o.append(b);b.insertAdjacentHTML("beforeend",mascot());const m=el("div","wm"),r=route(),ul=el("ol");b.append(m);
 m.append(el("h2",0,p(8,4)),el("p",0,[W.CR?.[r.tr]?.n,a.lv!=null?p(7,a.lv):null,a.g!=null?p(6,a.g):null,a.t!=null?MIN[a.t]+" min":null].filter(Boolean).join(", ")));
 if([1,3,6].includes(a.i[0]))m.append(el("p",0,p(8,9)));
 if(a.i.length>1)m.append(el("p",0,"+ "+a.i.slice(1).map(i=>p(5,i)).join(", ")));
 r.ls.forEach((n,i)=>{const li=el("li",0,title(n));li.style.animationDelay=i*70+"ms";ul.append(li)});
 const days=a.t!=null?Math.ceil(r.ls.length*20/MIN[a.t]):null;
 m.append(ul,el("p",0,days?days+" "+p(8,8):""),el("p",0,user?"":X[l][9]),btn("go",user?p(8,6):p(8,5),()=>{const n=route().ls[0],in_=!!user;done();if(in_)W.openLesson?.(n)}),btn("ln",p(8,2),()=>{step=4;draw()}))}
const base=draw;draw=()=>step===3.5?quiz():step===5?result():base();
const css=el("style");css.textContent=`#wc{position:fixed;inset:0;z-index:2147483647;overflow:auto;background:#07040c;color:#fff;font-family:system-ui,sans-serif;visibility:visible!important}
#wc *{box-sizing:border-box}.wb{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:calc(16px + env(safe-area-inset-top)) 22px calc(16px + env(safe-area-inset-bottom))}
.wb .m{width:min(82vw,340px);animation:bob 4s ease-in-out infinite}.wb:not(.s0) .m{width:130px}.m .e{transition:transform .2s}
.wm{width:100%;max-width:420px;display:flex;flex-direction:column;gap:12px;text-align:center;animation:in .45s both}.same,.same *{animation:none!important}
#wc h1{font-size:clamp(34px,8vw,52px);line-height:1.08;margin:0}#wc h1 span{display:inline-block;white-space:pre;animation:in .5s both}#wc h2{font-size:28px;margin:0}#wc p{margin:0;color:#c9bdd6}#wc code{color:#d4ff3f;white-space:pre-wrap}
#wc button{border:0;cursor:pointer;color:#fff;background:#ffffff14;border-radius:18px;font:600 15px system-ui;min-height:48px;padding:8px 12px;transition:transform .15s,background .2s}#wc button:active{transform:scale(.95)}
#wc button:focus-visible{outline:2px solid #d4ff3f}#wc .go{background:#d4ff3f;color:#12041c;border-radius:99px;min-height:56px}#wc .ln{background:none;min-height:34px;color:#c9bdd6}
.op{display:grid;grid-template-columns:1fr 1fr;gap:10px}.op button{animation:in .35s both}#wc .op .on,#wc .lg .on{background:#a21caf;box-shadow:0 0 0 2px #d4ff3f}.lg{display:flex;justify-content:center;gap:6px}#wc .lg button{min-height:32px;font-size:12px;padding:4px 9px}
.bar{display:flex;gap:6px}.bar i{flex:1;height:7px;border-radius:9px;background:#ffffff1f}.bar .on{background:#d4ff3f}#wc ol{text-align:left;margin:0;display:grid;gap:8px}#wc li{animation:in .4s both}
#myway{position:fixed;right:14px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:40;border:0;border-radius:99px;padding:12px 16px;background:#d4ff3f;color:#12041c;font-weight:700}.nonav #myway,.nothome #myway{display:none}
@media(min-width:860px){.wb.s0{flex-direction:row;gap:64px}}@keyframes in{from{opacity:0;transform:translateY(22px)}}@keyframes bob{50%{transform:translateY(-12px)}}@media(prefers-reduced-motion:reduce){#wc *{animation:none!important}}`;
D.head.append(css);
addEventListener("pointermove",e=>o?.querySelectorAll(".m .e").forEach(g=>g.style.transform=`translate(${(e.clientX/innerWidth-.5)*10}px,${(e.clientY/innerHeight-.5)*10}px)`));
if(!get("kd_onb"))open();
/* после входа: новые и старые пользователи проходят опрос один раз */
W.KD_onAuth=async u=>{D.getElementById("myway")?.remove();user=u;if(!u)return;W.kdPickLang=()=>Promise.resolve();
 const pre=!get("kd_owner")&&get("kd_ans");close();l=LG.includes(get("kl"))?get("kl"):l;
 if(pre){save();myway();return}
 let remote=null;try{const K=W.KG,d=await K.getDoc(K.doc(K.db,"onboard",u.uid));if(d.exists())remote=d.data().a}catch(e){console.warn("onboard",e.code||e)}
 if(user!==u)return;
 if(remote){a=JSON.parse(remote);put("kd_ans",remote);put("kd_owner",u.uid);myway();return}
 if(get("kd_seen_"+u.uid)){if(get("kd_owner")===u.uid)myway();return}
 a={i:[],g:null,lv:null,t:null,score:null};step=0;open()};
})();
