/* FION Quiz: свои викторины, игра по PIN и соло */
(function(){
var D=document,el,F,uns=[],tm,S={};
var E=function(s){return String(s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})};
var SAMPLE={title:'Основы веба',qs:[{t:'Что такое HTML?',o:['Язык разметки','База данных','Браузер','Сервер'],c:0,s:20},{t:'Чем задают цвет текста?',o:['HTML','CSS','SQL','Git'],c:1,s:20},{t:'typeof [] вернёт…',o:['array','list','object','null'],c:2,s:20}]};
function load(){try{return JSON.parse(localStorage.getItem('fion_quizzes'))||[]}catch(e){return[]}}
function store(a){try{localStorage.setItem('fion_quizzes',JSON.stringify(a))}catch(e){alert('Не удалось сохранить')}}
async function fb(){if(F)return F;if(window.KQF)return F=window.KQF;var u='https://www.gstatic.com/firebasejs/10.12.2/firebase-',A=await import(u+'app.js'),M=await import(u+'firestore.js'),U=await import(u+'auth.js'),db=M.getFirestore(A.getApp()),au=U.getAuth(A.getApp());
 var R=function(p){return M.doc(db,p)};
 return F={me:function(){return au.currentUser},now:M.serverTimestamp,set:function(p,v){return M.setDoc(R(p),v)},upd:function(p,v){return M.updateDoc(R(p),v)},get:async function(p){var d=await M.getDoc(R(p));return d.exists()?d.data():null},
 sub:function(p,cb){return M.onSnapshot(R(p),function(d){cb(d.data())},err)},all:function(p,cb){return M.onSnapshot(M.collection(db,p),function(q){var o={};q.forEach(function(d){o[d.id]=d.data()});cb(o)},err)}}}
function err(e){alert('Нет доступа к игре. Проверьте интернет и правила Firebase. '+(e&&e.code||''))}
function stop(){clearInterval(tm);uns.forEach(function(f){f()});uns=[]}
function close(){stop();el.remove();el=null}
function view(h,back){el.innerHTML='<div class="q-w"><button class="q-x">'+(back?'‹ Назад':'✕ Выйти')+'</button>'+h+'</div>';el.querySelector('.q-x').onclick=back||close}
function on(s,f){el.querySelectorAll(s).forEach(function(b){b.onclick=function(){f(b)}})}
var btn=function(id,t,c){return'<button class="q-b '+(c||'')+'" id="'+id+'">'+t+'</button>'};
function home(){stop();var a=[SAMPLE].concat(load());
 view('<h1>FION Quiz</h1><input id="pin" inputmode="numeric" maxlength="6" placeholder="PIN-код комнаты">'+btn('join','Войти в игру','o')+btn('new','+ Создать викторину')+'<h3>Викторины</h3>'+a.map(function(z,i){return'<div class="q-c"><b>'+E(z.title)+'</b><small>Вопросов: '+z.qs.length+'</small><div><button class="q-b o" data-h="'+i+'">С друзьями</button><button class="q-b" data-s="'+i+'">Одному</button>'+(i?'<button class="q-b" data-d="'+i+'">🗑</button>':'')+'</div></div>'}).join(''));
 on('[data-h]',function(b){host(a[b.dataset.h])});on('[data-s]',function(b){solo(a[b.dataset.s],0,0)});
 on('[data-d]',function(b){if(confirm('Удалить викторину?')){var l=load();l.splice(b.dataset.d-1,1);store(l);home()}});
 on('#new',function(){edit({title:'',qs:[]})});on('#join',function(){join(el.querySelector('#pin').value.trim())})}
function edit(z){var n=z.qs.length;
 view('<h2>Новая викторина</h2><input id="tt" maxlength="60" placeholder="Название" value="'+E(z.title)+'"><p>Добавлено вопросов: '+n+'</p><div class="q-c"><input id="qt" maxlength="160" placeholder="Вопрос '+(n+1)+'">'+[0,1,2,3].map(function(i){return'<label><input type="radio" name="c" value="'+i+'"'+(i?'':' checked')+'><input class="op" maxlength="80" placeholder="Ответ '+(i+1)+(i>1?' (можно пусто)':'')+'"></label>'}).join('')+'<small>Отметьте кружком правильный ответ</small><select id="sec"><option>10</option><option selected>20</option><option>30</option><option>60</option></select><small>секунд на ответ</small></div>'+btn('add','Добавить вопрос')+btn('save','Сохранить викторину','o'),home);
 function add(){var t=el.querySelector('#qt').value.trim(),all=[].map.call(el.querySelectorAll('.op'),function(i){return i.value.trim()}),c=+el.querySelector('[name=c]:checked').value,o=all.filter(Boolean);
  if(!t||o.length<2||!all[c]){alert('Нужен вопрос, минимум 2 ответа, и правильный не должен быть пустым');return false}
  z.qs.push({t:t,o:o,c:all.slice(0,c).filter(Boolean).length,s:+el.querySelector('#sec').value});return true}
 function title(){z.title=el.querySelector('#tt').value.trim()}
 on('#add',function(){title();if(add())edit(z)});
 on('#save',function(){title();if(el.querySelector('#qt').value.trim()&&!add())return;if(!z.title||!z.qs.length)return alert('Нужно название и хотя бы один вопрос');var l=load();l.push(z);store(l);home()})}
function ask(q,head,pick){var left=q.s;
 view('<p>'+head+' · <b id="t">'+left+'</b> c</p><h2>'+E(q.t)+'</h2><div class="q-g">'+q.o.map(function(o,i){return'<button class="q-a a'+i+'" data-a="'+i+'">'+'▲◆●■'[i]+' '+E(o)+'</button>'}).join('')+'</div><p id="msg"></p>');
 on('[data-a]',function(b){if(pick)pick(+b.dataset.a,b)})}
function timer(sec,end){var t0=Date.now();clearInterval(tm);tm=setInterval(function(){var l=sec-(Date.now()-t0)/1000,x=el&&el.querySelector('#t');if(x)x.textContent=Math.max(0,Math.ceil(l));if(l<=0){clearInterval(tm);end()}},200)}
var pts=function(ms,s){return Math.round(1000-500*Math.min(1,Math.max(0,ms/(s*1000))))};
function solo(z,i,score){var q=z.qs[i];if(!q){view('<h1>🏆 '+score+'</h1><p>Ваш результат</p>'+btn('h','К викторинам','o'));return on('#h',home)}
 var t0=Date.now();function end(a){clearInterval(tm);var ok=a===q.c,p=ok?pts(Date.now()-t0,q.s):0;view('<h1>'+(ok?'Верно! +'+p:'Неверно')+'</h1><p>Правильный ответ: '+E(q.o[q.c])+'</p><h3>Всего: '+(score+p)+'</h3>'+btn('n','Дальше','o'),home);on('#n',function(){solo(z,i+1,score+p)})}
 ask(q,'Вопрос '+(i+1)+'/'+z.qs.length,end);timer(q.s,end)}
function table(sc,max){var a=Object.keys(sc).map(function(k){return sc[k]}).sort(function(x,y){return y.s-x.s});return a.slice(0,max).map(function(p,i){return'<div class="q-r"><span>'+(['🥇','🥈','🥉'][i]||i+1)+' '+E(p.n)+'</span><b>'+p.s+'</b></div>'}).join('')||'<p>Пока никого</p>'}
async function host(z){await fb();var me=F.me();if(!me)return alert('Сначала войдите в аккаунт');
 var pin,path,k=Math.random().toString(36).slice(2),ok=false;
 for(var n=0;n<5&&!ok;n++){pin=String(100000+Math.random()*900000|0);path='rooms/'+pin;try{if(await F.get(path))continue;await F.set(path,{host:me.uid,k:k,st:'lobby',i:-1,sc:{}});ok=true}catch(e){return err(e)}}
 if(!ok)return alert('Не удалось создать комнату, попробуйте ещё раз');
 var P={},sc={},i=-1,st='lobby',at=null;
 function lobby(){var a=Object.keys(P);view('<p>PIN комнаты</p><h1 class="q-pin">'+pin+'</h1><h3>Игроков: '+a.length+'</h3>'+a.map(function(u){return'<span class="q-n">'+E(P[u].n)+'</span>'}).join('')+btn('go','Начать игру','o'),home);on('#go',function(){if(!Object.keys(P).length)return alert('Подождите хотя бы одного игрока');next()})}
 function next(){i++;var q=z.qs[i];if(!q)return finish();st='q';at=null;F.upd(path,{st:'q',i:i,q:{t:q.t,o:q.o,s:q.s},at:F.now()}).catch(err);
  ask(q,'PIN '+pin+' · вопрос '+(i+1)+'/'+z.qs.length);timer(q.s+1,reveal)}
 function reveal(){if(st!=='q')return;st='board';clearInterval(tm);var q=z.qs[i];
  Object.keys(P).forEach(function(u){var p=P[u],x=sc[u]||(sc[u]={n:p.n,s:0});x.g=0;if(p.i===i&&p.a===q.c&&p.at&&at){var ms=p.at.toMillis()-at.toMillis();if(ms<=(q.s+2)*1000)x.g=pts(ms,q.s)}x.s+=x.g});
  F.upd(path,{st:'board',c:q.c,sc:sc}).catch(err);
  view('<h2>Таблица лидеров</h2><p>Правильный ответ: '+E(q.o[q.c])+'</p>'+table(sc,5)+btn('n',i+1<z.qs.length?'Следующий вопрос':'Итоги','o'),home);on('#n',next)}
 function finish(){st='end';F.upd(path,{st:'end',sc:sc}).catch(err);view('<h1>🏆 Финал</h1>'+table(sc,99)+btn('h','К викторинам','o'));on('#h',home)}
 function all(){var u=Object.keys(P);if(st==='q'&&at&&u.length&&u.every(function(x){return P[x].i===i}))reveal()}
 uns.push(F.sub(path,function(r){if(r&&r.st==='q'&&r.i===i&&r.at){at=r.at;all()}}));
 uns.push(F.all(path+'/p',function(o){P={};Object.keys(o).forEach(function(u){if(o[u].k===k)P[u]=o[u]});if(st==='lobby')lobby();else all()}));
 lobby()}
async function join(pin){if(!/^\d{6}$/.test(pin))return alert('Введите 6 цифр PIN');await fb();var me=F.me();if(!me)return alert('Сначала войдите в аккаунт');
 var path='rooms/'+pin,r;try{r=await F.get(path)}catch(e){return err(e)}if(!r||r.st==='end')return alert('Комната не найдена или игра окончена');
 var mine=path+'/p/'+me.uid,k=r.k,name=(me.displayName||'Игрок').slice(0,24),seen='',done=-1;
 try{await F.set(mine,{n:name,k:k,i:-1,a:-1,at:F.now()})}catch(e){return err(e)}
 uns.push(F.sub(path,function(r){if(!r||r.k!==k){stop();view('<h2>Игра закрыта</h2>',home);return}var key=r.st+r.i;if(key===seen)return;seen=key;clearInterval(tm);
  if(r.st==='lobby')view('<h2>Вы в игре!</h2><p>'+E(name)+', ждём начала…</p>',home);
  else if(r.st==='q'){if(done===r.i)return;ask(r.q,'Вопрос '+(r.i+1),function(a){if(done===r.i)return;done=r.i;F.set(mine,{n:name,k:k,i:r.i,a:a,at:F.now()}).catch(err);el.querySelectorAll('[data-a]').forEach(function(b){b.disabled=true;if(+b.dataset.a!==a)b.style.opacity=.3});el.querySelector('#msg').textContent='Ответ принят'});timer(r.q.s,function(){el.querySelectorAll('[data-a]').forEach(function(b){b.disabled=true})})}
  else{var x=r.sc[me.uid]||{s:0,g:0};view('<h1>'+(r.st==='end'?'🏆 Финал':x.g?'Верно! +'+x.g:'Мимо')+'</h1><h3>Ваши очки: '+x.s+'</h3>'+table(r.sc,r.st==='end'?99:5),home)}}))}
window.kdKahoot=function(){if(el)close();if(!D.getElementById('q-css'))D.head.insertAdjacentHTML('beforeend','<style id="q-css">#fq{position:fixed;inset:0;z-index:2000;overflow:auto;background:#26262a;color:#fff;text-align:center;font-family:Inter,system-ui,sans-serif}#fq *{box-sizing:border-box}.q-w{max-width:520px;margin:auto;padding:16px 16px 48px}.q-x{display:block;background:none;border:0;color:#bbb;padding:8px 0;font-size:15px}#fq input:not([type=radio]),#fq select{width:100%;padding:14px;margin:6px 0;border-radius:14px;border:2px solid #45454d;background:#17171a;color:#fff;font-size:16px}#fq label{display:flex;gap:8px;align-items:center}#fq input[type=radio]{width:22px;height:22px;flex:none;accent-color:#ff5a0f}.q-b,.q-a{border:0;border-radius:16px;padding:14px 18px;color:#fff;font:700 16px Inter,system-ui,sans-serif;background:#45454d;box-shadow:0 5px 0 #17171a;margin:6px 4px 10px;cursor:pointer}.q-b:active,.q-a:active{transform:translateY(4px);box-shadow:none}.q-w>.q-b{width:100%}.q-b.o{background:linear-gradient(100deg,#e51d14,#ff5a0f 55%,#ffa91f);box-shadow:0 5px 0 #98170c}.q-c{background:#303036;border-radius:20px;padding:14px;margin:12px 0}.q-c b,.q-c small{display:block}.q-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}.q-a{min-height:110px;overflow-wrap:anywhere}.a0{background:#e0323c}.a1{background:#1f6fd6}.a2{background:#b97f00}.a3{background:#23873a}.q-r{display:flex;justify-content:space-between;background:#303036;padding:14px;border-radius:14px;margin:8px 0}.q-pin{font-size:56px;letter-spacing:8px;margin:0;color:#ffa91f}.q-n{display:inline-block;background:#45454d;border-radius:99px;padding:8px 14px;margin:4px}</style>');el=D.createElement('div');el.id='fq';D.body.append(el);home()};
})();
