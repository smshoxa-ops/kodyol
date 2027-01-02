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
let step=0,q=0,right=0,o,user=null,seen=false;
const p=(n,i)=>X[l][n].split("|")[i],el=(t,c,x)=>{const e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},btn=(c,x,f)=>{const b=el("button",c,x);b.type="button";b.onclick=f;return b};
function route(){const tr=TR[a.i[0]??7],ls=W.CR?.[tr]?.ls||[1];let skip=0;if(a.score===3)skip=Math.floor(ls.length/2);else if(a.score===2)skip=Math.min(2,ls.length-1);return{tr,ls:ls.slice(skip)}}
const title=n=>{try{return W.LL[n-1]||n}catch(e){return n}};
function close(){put("kd_onb","1");const x=o;o=null;if(!x)return;x.classList.add("out");const g=D.getElementById("gate");if(g){g.classList.remove("in");void g.offsetWidth;g.classList.add("in")}setTimeout(()=>x.remove(),460)}
function done(){seen=true;close();if(user){put("kd_ans",JSON.stringify(a));save();myway()}}
async function save(){const id=user.uid;put("kd_owner",id);put("kd_seen_"+id,"1");try{const K=W.KG;await K.setDoc(K.doc(K.db,"onboard",id),{a:JSON.stringify(a)})}catch(e){console.warn("onboard",e.code||e)}}
function myway(){D.getElementById("myway")?.remove();const w=btn("",p(8,6),()=>W.openLesson?.(route().ls[0]));w.id="myway";D.body.append(w)}
function open(){o?.remove();o=el("div");o.id="wc";D.body.append(o);W.setLang?.(l);draw()}
const mascot=m=>FionMascot().replace("<svg ",`<svg data-m="${m||"idle"}" `),still=matchMedia("(prefers-reduced-motion:reduce)").matches;
let last=0;
const say=(n,t)=>{clearInterval(n.t);if(still){n.textContent=t;return}let i=0;n.textContent="";n.t=setInterval(()=>{n.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(n.t)},22)},mood=m=>{const c=o?.querySelector(".fm");if(c)c.dataset.m=m};
const R={ru:"Отличный выбор!|Сильная цель!|Понял, учту это!|Такой темп тебе по силам!",uz:"Ajoyib tanlov!|Zo‘r maqsad!|Tushundim, hisobga olaman!|Bu sur’at qo‘lingizdan keladi!",en:"Great choice!|That’s a strong goal!|Got it, noted!|You can keep that pace!",zh:"好选择！|目标很棒！|明白了！|这个节奏没问题！",es:"¡Gran elección!|¡Buena meta!|¡Entendido!|¡Puedes con ese ritmo!",de:"Tolle Wahl!|Starkes Ziel!|Alles klar!|Das Tempo schaffst du!"};
const Y={ru:["Привет! Я Фион!","Всего 4 вопроса перед твоим первым уроком!","Создаём твой курс…"],
uz:["Salom! Men Fionman!","Birinchi darsdan oldin atigi 4 ta savol!","Kursingiz tayyorlanmoqda…"],
en:["Hi there! I’m Fion!","Just 4 quick questions before your first lesson!","Building your course…"],
zh:["你好！我是 Fion！","开始第一课之前，只有 4 个问题！","正在生成你的课程…"],
es:["¡Hola! ¡Soy Fion!","¡Solo 4 preguntas antes de tu primera lección!","Creando tu curso…"],
de:["Hallo! Ich bin Fion!","Nur 4 kurze Fragen vor deiner ersten Lektion!","Dein Kurs wird erstellt…"]};
const IC=[["🌐","📱","🤖","🎮","🛡️","⚙️","🎨","✨"],["💻","💼","🚀","📚","🔄"],["▁","▂","▃","▅","▇"],["☕","🙂","💪","🔥","🏆"]];
const backBtn=to=>{const b=btn("bk","←",()=>{step=to;draw()});b.setAttribute("aria-label",p(8,2));return b};
const bubble=t=>{const n=el("div","bub");n.setAttribute("aria-live","polite");say(n,t);return n};
function draw(){o.innerHTML="";const b=el("div","wb s"+String(step).replace(".","_")+(step<last?" rev":""));const prev=last;last=step;o.append(b);
 const main=el("div","wm"),foot=el("div","ft");
 if(step===0){const lg=el("div","lg");LG.forEach(k=>lg.append(btn(k===l?"on":"",k.toUpperCase(),()=>{l=k;put("kl",k);W.setLang?.(k);draw()})));
  b.append(lg);b.insertAdjacentHTML("beforeend",mascot("wave"));main.append(el("h1",0,"FION"),el("p",0,X[l][0]));
  foot.append(btn("go",X[l][2],()=>{step=.3;draw()}),btn("alt",user?p(8,1):X[l][3],done));b.append(main,foot);return}
 if(step===.3||step===.6){const first=step===.3;b.append(backBtn(first?0:.3));main.append(bubble(Y[l][first?0:1]));main.insertAdjacentHTML("beforeend",mascot(first?"wave":"wow"));
  foot.append(btn("go",p(8,0),()=>{step=first?.6:1;draw()}));b.append(main,foot);return}
 if(step===4.5){b.insertAdjacentHTML("beforeend",mascot("load"));main.append(el("h2",0,Y[l][2]),el("div","load"));main.lastChild.append(el("i"));const pc=el("p",0,"0%");main.append(pc);b.append(main);let v=0;const tm=setInterval(()=>{v+=5;pc.textContent=v+"%";if(v>=100)clearInterval(tm)},110);
  const box=o;setTimeout(()=>{if(o===box&&step===4.5){step=5;draw()}},2600);return}
 const n=step,key=["i","g","lv","t"][n-1],count=[8,5,5,5][n-1],label=i=>n===4?MIN[i]+" min":p(4+n,i);
 const top=el("div","top"),bar=el("div","bar"),fill=el("i");fill.style.width=(prev>=1&&prev<=4?prev:n-1)*25+"%";setTimeout(()=>fill.style.width=n*25+"%",60);bar.append(fill);top.append(backBtn(n===1?.6:n-1),bar);
 const ask=el("div","ask");ask.insertAdjacentHTML("beforeend",mascot("write"));const bub=bubble(p(4,n-1));ask.append(bub);
 const g=el("div","op"+(key==="i"?" multi":""));
 const next=()=>{if(n===3&&a.lv>1&&a.score==null){step=3.5;q=right=0}else step=n===4?4.5:n+1;draw()};
 for(let i=0;i<count;i++){const on=key==="i"?a.i.includes(i):a[key]===i,c=btn(on?"on":"","",()=>{if(key==="i"){const k=a.i.indexOf(i);k<0?a.i.push(i):a.i.splice(k,1)}else{a[key]=i;if(key==="lv")a.score=null}put("kd_ans",JSON.stringify(a));
  [...g.children].forEach((x,k)=>{const v=key==="i"?a.i.includes(k):a[key]===k;x.classList.toggle("on",v);x.setAttribute("aria-pressed",v)});
  const any=key!=="i"||a.i.length>0;go.disabled=!any;mood(any?"happy":"write");say(bub,any?R[l].split("|")[n-1]:p(4,n-1));navigator.vibrate?.(12)});
  c.style.animationDelay=.15+i*.06+"s";c.setAttribute("aria-pressed",on);c.append(el("em",0,IC[n-1][i]),el("span",0,label(i)));g.append(c)}
 const go=btn("go",p(8,0),next);go.disabled=key==="i"?!a.i.length:a[key]==null;
 foot.append(go,btn("ln",p(8,1),()=>{if(key==="i")a.i=[];else a[key]=null;step=n===4?4.5:n+1;draw()}));
 main.append(ask,g);b.append(top,main,foot)}
function quiz(){o.innerHTML="";const b=el("div","wb");o.append(b);const m=el("div","wm"),[text,ok,...bad]=Q[route().tr][q],g=el("div","op");
 [ok,...bad].sort(()=>Math.random()-.5).forEach(v=>g.append(btn("",v,e=>{const yes=v===ok,x=e.currentTarget;[...g.children].forEach(k=>{k.disabled=true;if(k.textContent===ok)k.classList.add("good")});if(!yes)x.classList.add("bad");mood(yes?"happy":"sad");navigator.vibrate?.(yes?15:[40,40,40]);right+=yes;const box=o;setTimeout(()=>{if(o!==box||step!==3.5)return;if(++q<3)return quiz();a.score=right;put("kd_ans",JSON.stringify(a));step=4;draw()},1100)})));b.insertAdjacentHTML("beforeend",mascot("think"));
 m.append(el("h2",0,p(8,3)+" "+(q+1)+"/3"),el("code",0,text),g,btn("ln",p(8,1),()=>{step=4;draw()}));b.append(m)}
function result(){o.innerHTML="";const b=el("div","wb");o.append(b);b.insertAdjacentHTML("beforeend",mascot("party"));for(let k=0;k<28;k++){const c=el("u");c.style.cssText=`left:${Math.random()*100}%;background:${["#ff9f1c","#a3e635","#fff","#c084fc"][k%4]};animation-delay:${Math.random()*.6}s`;b.append(c)}const m=el("div","wm"),r=route(),ul=el("ol");b.append(m);
 m.append(el("h2",0,p(8,4)),el("p",0,[W.CR?.[r.tr]?.n,a.lv!=null?p(7,a.lv):null,a.g!=null?p(6,a.g):null,a.t!=null?MIN[a.t]+" min":null].filter(Boolean).join(", ")));
 if([1,3,6].includes(a.i[0]))m.append(el("p",0,p(8,9)));
 if(a.i.length>1)m.append(el("p",0,"+ "+a.i.slice(1).map(i=>p(5,i)).join(", ")));
 r.ls.forEach((n,i)=>{const li=el("li",0,title(n));li.style.animationDelay=i*70+"ms";ul.append(li)});
 const days=a.t!=null?Math.ceil(r.ls.length*20/MIN[a.t]):null;
 m.append(ul,el("p",0,days?days+" "+p(8,8):""),el("p",0,user?"":X[l][9]),btn("go",user?p(8,6):p(8,5),()=>{const n=route().ls[0],in_=!!user;done();if(in_)W.openLesson?.(n)}),btn("ln",p(8,2),()=>{step=4;draw()}))}
const base=draw;draw=()=>step===3.5?quiz():step===5?result():base();
const css=el("style");css.textContent=`#wc{position:fixed;inset:0;z-index:2147483646;overflow:auto;background:#2b0a4d;color:#fff;font-family:system-ui,sans-serif;visibility:visible!important}
#wc *{box-sizing:border-box}.wb{min-height:100%;max-width:460px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:14px;padding:calc(14px + env(safe-area-inset-top)) 20px 0}
.wb .m{width:150px;flex:none;animation:bob 4s ease-in-out infinite}.s0 .m{width:min(66vw,260px);margin-top:auto}.s4_5 .m{width:200px;margin-top:auto}.s0_3 .m,.s0_6 .m{width:210px}.m .e{transition:transform .2s}
.wm{width:100%;display:flex;flex-direction:column;gap:14px;text-align:center}.s0_3 .wm,.s0_6 .wm{margin:auto 0;align-items:center}.s4_5 .wm{margin-bottom:auto}
.ft{position:sticky;bottom:0;width:100%;margin-top:auto;display:flex;flex-direction:column;gap:10px;background:#2b0a4d;padding:12px 0 calc(16px + env(safe-area-inset-bottom))}
#wc h1{font-size:52px;letter-spacing:2px;color:#ff9f1c;margin:0}#wc h2{font-size:24px;margin:0}#wc p{margin:0;color:#d8c7ee}#wc code{color:#ffc46b;white-space:pre-wrap}
#wc button{border:2px solid #6b3a9e;border-bottom-width:4px;cursor:pointer;color:#fff;background:#3b1264;border-radius:16px;font:700 16px system-ui;min-height:52px;padding:8px 14px}#wc button:active{transform:translateY(2px);border-bottom-width:2px}
#wc button:focus-visible{outline:3px solid #fff}#wc .go{background:#ff9f1c;border-color:#ff9f1c #ff9f1c #c46a00;color:#2b0a4d}#wc .go:disabled{background:#4a2a6e;border-color:#4a2a6e;color:#9d84bd;cursor:default}#wc .alt{color:#ffb74d}
#wc .ln,#wc .bk{background:none;border:0;min-height:36px;color:#c7b0e4}#wc .bk{align-self:flex-start;font-size:26px;padding:0 6px}
.top{width:100%;display:flex;align-items:center;gap:12px}.bar,.load{flex:1;height:14px;border-radius:9px;background:#4a2a6e;overflow:hidden}.bar i,.load i{display:block;height:100%;border-radius:9px;background:#ff9f1c}.load{flex:none;width:100%}.load i{animation:fill 1.8s ease-out both}
.bub{position:relative;border:2px solid #6b3a9e;border-radius:16px;padding:12px 16px;font-size:18px;line-height:1.35}.bub:after{content:"";position:absolute;width:12px;height:12px;background:#2b0a4d;border:solid #6b3a9e;border-width:0 2px 2px 0;left:calc(50% - 6px);bottom:-8px;transform:rotate(45deg)}
.ask{display:flex;align-items:center;gap:16px;text-align:left}.ask .m{width:96px}.ask .bub:after{left:-8px;bottom:calc(50% - 6px);border-width:0 0 2px 2px}
.op{display:flex;flex-direction:column;gap:10px}#wc .op button{display:flex;align-items:center;gap:14px;text-align:left}.op em{font-style:normal;font-size:22px;width:30px;text-align:center;color:#ff9f1c}.op span{flex:1}
#wc .op .on,#wc .lg .on{background:#5a2a12;border-color:#ff9f1c;color:#ffc46b}.multi button:after{content:"";width:24px;height:24px;border:2px solid #6b3a9e;border-radius:7px}.multi button.on:after{content:"✓";background:#ff9f1c;border-color:#ff9f1c;color:#2b0a4d;text-align:center;line-height:20px}
.lg{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}#wc .lg button{min-height:32px;font-size:12px;padding:4px 9px;border-radius:10px}#wc ol{text-align:left;margin:0;display:grid;gap:8px}.s5,.wb:not([class*=s]){padding-bottom:20px}
#myway{position:fixed;right:14px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:40;border:0;border-radius:99px;padding:12px 16px;background:#ff9f1c;color:#2b0a4d;font-weight:700}.nonav #myway,.nothome #myway{display:none}
@keyframes bob{50%{transform:translateY(-8px)}}@keyframes fill{from{width:0}}@media(prefers-reduced-motion:reduce){#wc *{animation:none!important}}`;
css.textContent+=`.wb{position:relative;overflow:hidden;animation:slide .35s ease-out}.wb.rev{animation-name:back}.wb:has(.ft){overflow:visible}
.op button{animation:pop .4s cubic-bezier(.3,1.5,.5,1) both}#wc button{position:relative;transition:transform .12s,background .2s,border-color .2s}#wc button:active{transform:scale(.96)}#wc .on em{animation:pop .35s cubic-bezier(.3,2,.5,1)}
#wc .go:not(:disabled){animation:glow 2s ease-in-out infinite}.bar i{transition:width .6s cubic-bezier(.3,1.4,.5,1)}.load i{animation-duration:2.4s}.bub{min-height:52px;animation:pop .4s both}
#wc .good{background:#365314;border-color:#a3e635}#wc .bad{background:#7f1d1d;border-color:#fb7185;animation:shake .4s}
.wb u{position:absolute;top:-14px;width:9px;height:14px;pointer-events:none;animation:fall 2.4s ease-in forwards}
@keyframes slide{from{opacity:0;transform:translateX(40px)}}@keyframes back{from{opacity:0;transform:translateX(-40px)}}@keyframes pop{from{opacity:0;transform:scale(.7)}}@keyframes glow{50%{box-shadow:0 0 22px #ff9f1c88}}@keyframes shake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}@keyframes fall{to{transform:translateY(100vh) rotate(540deg);opacity:0}}`;
css.textContent+=`#wc .fm{width:116px;height:116px;flex:none}#wc .s0 .fm{width:132px;height:132px;margin-top:auto}#wc .s0 .wm{margin-bottom:auto}#wc .s0 h1{font-size:40px}
#wc .s4_5 .fm{margin-top:auto}#wc .ask{align-self:flex-start}#wc .ask .fm{width:92px;height:92px}#wc .wm .bub{max-width:280px}#wc .s0_3 .wm,#wc .s0_6 .wm{gap:10px}`;
D.head.append(css);
addEventListener("pointermove",e=>o?.querySelectorAll(".m .e").forEach(g=>g.style.transform=`translate(${(e.clientX/innerWidth-.5)*10}px,${(e.clientY/innerHeight-.5)*10}px)`));
if(!get("kd_onb"))open();
/* после входа: новые и старые пользователи проходят опрос один раз */
W.KD_onAuth=async u=>{D.getElementById("myway")?.remove();const was=user;user=u;if(!u){if(was){try{localStorage.removeItem("kd_owner");localStorage.removeItem("kd_ans")}catch(e){}a={i:[],g:null,lv:null,t:null,score:null};seen=false;step=0}if(!o&&!seen){step=0;open()}return}W.kdPickLang=()=>Promise.resolve();
 const pre=!get("kd_owner")&&get("kd_ans");close();l=LG.includes(get("kl"))?get("kl"):l;
 if(pre){save();myway();return}
 let remote=null;try{const K=W.KG,d=await K.getDoc(K.doc(K.db,"onboard",u.uid));if(d.exists())remote=d.data().a}catch(e){console.warn("onboard",e.code||e)}
 if(user!==u)return;
 if(remote){a=JSON.parse(remote);put("kd_ans",remote);put("kd_owner",u.uid);myway();return}
 if(get("kd_seen_"+u.uid)){if(get("kd_owner")===u.uid)myway();return}
 a={i:[],g:null,lv:null,t:null,score:null};step=0;open()};
})();
