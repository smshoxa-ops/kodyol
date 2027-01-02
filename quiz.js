/* FION Quiz: свои викторины, игра по PIN и соло */
(function(){
var D=document,el,F,uns=[],tm,S={};
var E=function(s){return String(s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})};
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
/* вопрос|правильный|неверные… ; уровни разделены пустой строкой */
var BANK=[
['🌐','Full Stack',`Что такое HTML?|Язык разметки|База данных|Браузер|Сервер
Чем задают цвет текста на странице?|CSS|HTML|SQL|Git
Что делает JavaScript на сайте?|Оживляет страницу|Хранит домен|Охлаждает сервер|Рисует только шрифты
Что такое браузер?|Программа для открытия сайтов|Язык кода|Антивирус|Хостинг
Какой тег создаёт ссылку?|<a>|<p>|<div>|<img>

Где выполняется код backend?|На сервере|В мониторе|В CSS|В картинке
Что такое API?|Способ общения программ|Тип файла|Вид монитора|Шрифт
Зачем нужен Git?|Хранить историю изменений|Рисовать дизайн|Чистить вирусы|Ускорять интернет
Какой метод HTTP обычно создаёт данные?|POST|GET|DELETE|HEAD
Что значит статус 404?|Не найдено|Успех|Ошибка сервера|Нет интернета

Чем PUT отличается от PATCH?|PUT заменяет ресурс целиком|PUT только читает|PATCH удаляет ресурс|Ничем
Что такое CORS?|Правила запросов между сайтами|Язык стилей|Тип базы|Сжатие видео
Что такое SSR?|Рендеринг на сервере|Шифрование диска|Вид тестов|Протокол почты
Зачем нужен индекс в базе?|Быстрее искать|Занимать меньше места|Шифровать данные|Удалять дубли
Что такое JWT?|Подписанный токен|Зашифрованный диск|Фреймворк CSS|Сервер картинок`],
['🛡️','Cybersecurity',`Какой пароль надёжнее?|T7!kp#Rz92qL|12345678|password|qwerty
Что такое фишинг?|Обман ради паролей и денег|Ремонт сети|Вид антивируса|Быстрый интернет
Что означает 2FA?|Двойная проверка входа|Два пароля подряд|Два браузера|Копия файла
Кому можно сказать код из SMS?|Никому|Сотруднику банка|Другу в чате|Тех. поддержке
Замок в адресной строке значит, что…|Соединение зашифровано|Сайт точно честный|Нет рекламы|Вирусов не бывает

Что делает VPN?|Шифрует трафик до VPN-сервера|Удаляет вирусы|Ускоряет процессор|Создаёт пароли
Что такое ransomware?|Вирус-вымогатель|Антивирус|Вид роутера|Резервная копия
Как хранить пароли на сервере?|Хэш с солью|Открытым текстом|В названии файла|В cookie
Что такое брандмауэр?|Фильтр сетевого трафика|Вид кабеля|Поисковик|Редактор кода
Что такое социальная инженерия?|Манипуляция людьми|Стройка серверов|Сеть друзей|Язык программирования

Как защититься от SQL-инъекций?|Параметризованные запросы|Длинный домен|Тёмная тема|Сжатие ответа
Что такое XSS?|Внедрение скрипта в страницу|Перегрузка диска|Вид шифра|Кража кабеля
Какой алгоритм асимметричный?|RSA|AES|ChaCha20|DES
Что такое атака man-in-the-middle?|Перехват связи между сторонами|Подбор пароля по словарю|Перегрузка сайта|Кража телефона
Что такое уязвимость zero-day?|Ещё без исправления|Старая и исправленная|Ошибка в полночь|Пустой пароль`],
['🎨','Frontend',`Что такое CSS?|Язык стилей|Язык запросов|Сервер|База данных
Какой тег вставляет картинку?|<img>|<pic>|<a>|<ul>
Какой тег главный заголовок?|<h1>|<h6>|<head>|<title>
Что меняет свойство font-size?|Размер шрифта|Цвет фона|Отступ|Ширину экрана
Где пишут интерактивную логику?|JavaScript|HTML|PNG|CSV

Для чего нужен Flexbox?|Располагать элементы|Хранить пароли|Сжимать видео|Писать запросы
Что такое адаптивный дизайн?|Подстройка под экран|Смена языка|Тёмный цвет|Быстрый сервер
Что такое DOM?|Дерево элементов страницы|Домен сайта|Тип памяти|Стиль кнопки
Что такое компонент в React?|Часть интерфейса|Сервер|Таблица базы|Кабель
Что вернёт typeof []?|object|array|list|null

Что такое замыкание?|Функция помнит внешние переменные|Закрытие вкладки|Конец цикла|Ошибка синтаксиса
Что даёт async/await?|Удобную работу с промисами|Новый поток|Сжатие кода|Шифрование
У какого селектора выше приоритет?|#id|.class|div|*
Зачем key в списках React?|Различать элементы|Шифровать список|Задавать цвет|Сортировать массив
Какое свойство анимировать дешевле?|transform|width|margin|top`],
['⚙️','Backend',`Что такое сервер?|Компьютер, отвечающий на запросы|Монитор|Браузер|Мышь
Где хранят данные пользователей?|В базе данных|В CSS|В фавиконе|В шрифте
Что такое Node.js?|Среда для JavaScript вне браузера|Редактор фото|База данных|Язык стилей
Что такое JSON?|Текстовый формат данных|Вирус|Операционная система|Кабель
Какой язык для запросов к базе?|SQL|HTML|CSS|SVG

Что такое Express?|Фреймворк для Node.js|Почта|Антивирус|Браузер
Что такое REST?|Стиль построения API|Перерыв сервера|Язык разметки|Вид диска
Что значит статус 500?|Ошибка сервера|Успех|Не найдено|Перенаправление
Что делает JOIN в SQL?|Объединяет таблицы|Удаляет базу|Создаёт пароль|Сжимает строки
Где хранить секретные ключи?|В переменных окружения|В коде на GitHub|В HTML|В названии домена

Что такое транзакция?|Всё выполняется или ничего|Копия сервера|Вид запроса GET|Сжатие таблицы
Что такое идемпотентность?|Повтор не меняет результат|Очень быстрый ответ|Шифрование базы|Два сервера
Зачем нужен Docker?|Запуск в контейнерах|Дизайн кнопок|Поиск багов в CSS|Хранение паролей
Что такое кэш?|Быстрая копия данных|Вид оплаты|Ошибка памяти|Тип пароля
Что такое rate limiting?|Ограничение частоты запросов|Оценка сайта|Скорость диска|Длина пароля`],
['📊','Data Science',`Какой язык популярен в Data Science?|Python|HTML|CSS|Bash
Что такое датасет?|Набор данных|Вид монитора|Пароль|Сервер
Как найти среднее?|Сумма делить на количество|Самое большое число|Середина списка|Самое частое число
Чем удобно показать изменение по времени?|Линейный график|Пароль|Круглая кнопка|Список файлов
Какая библиотека для таблиц в Python?|pandas|React|Express|Flask

Что такое медиана?|Середина отсортированных данных|Сумма чисел|Самое частое число|Разброс
Для чего NumPy?|Расчёты с массивами|Дизайн сайтов|Отправка писем|Защита сети
Что делают при очистке данных?|Убирают ошибки и дубли|Удаляют всё|Красят таблицу|Шифруют диск
Что такое машинное обучение?|Модель учится на данных|Ремонт станков|Ручной ввод|Печать отчётов
Корреляция означает…|Связь между величинами|Обязательно причину|Ошибку в данных|Среднее значение

Что такое переобучение?|Модель заучила обучающие данные|Долгое обучение|Мало признаков|Поломка сервера
Зачем тестовая выборка?|Проверить на новых данных|Обучить быстрее|Хранить пароли|Чистить пропуски
Какая задача предсказывает число?|Регрессия|Классификация|Кластеризация|Сортировка
Что такое кластеризация?|Группировка без меток|Предсказание цены|Удаление дублей|Рисование графика
Что показывает recall?|Долю найденных положительных|Скорость модели|Размер данных|Число признаков`]];
var LV=[['🌱','Лёгкий','Для новичков',20],['🔥','Нормальный','Уже кое-что знаешь',20],['💀','Сложный','Настоящий вызов',30]];
function mix(a){for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function make(c,l){var lines=BANK[c][2].split('\n\n')[l].split('\n');return{title:BANK[c][1],qs:mix(lines).map(function(s){var p=s.split('|'),right=p[1],o=mix(p.slice(1));return{t:p[0],o:o,c:o.indexOf(right),s:LV[l][3]}})}}
function card(i,icon,name,sub){return'<button class="q-pick p'+i+'" data-i="'+i+'" style="animation-delay:'+i*90+'ms"><em>'+icon+'</em><span><b>'+name+'</b><small>'+sub+'</small></span></button>'}
var ART=['<rect x="6" y="12" width="52" height="40" rx="7"/><path d="M6 23h52M25 31l-7 7 7 7M39 31l7 7-7 7M35 29l-6 18"/>',
'<path d="M32 6l22 8v15c0 15-10 24-22 29C20 53 10 44 10 29V14z"/><rect x="22" y="29" width="20" height="16" rx="3"/><path d="M26 29v-4a6 6 0 0 1 12 0v4"/>',
'<path d="M32 8l25 13-25 13L7 21zM7 33l25 13 25-13M7 44l25 13 25-13"/>',
'<rect x="10" y="9" width="44" height="19" rx="6"/><rect x="10" y="36" width="44" height="19" rx="6"/><path d="M19 18h2M19 45h2M31 18h14M31 45h14"/>',
'<path d="M9 8v48h48M19 45V33M31 45V22M43 45V29M19 22l12-11 12 8 12-11"/>'];
var svg=function(p){return'<svg viewBox="0 0 64 64" aria-hidden="true">'+p+'</svg>'};
var DESC=['Создавай веб-приложения целиком','Открой мир кибербезопасности','Делай красивые интерфейсы','Разберись, как работает сервер','Учись понимать данные'];
function home(){stop();view('<h1>FION Quiz</h1><p>Играй и проверяй свои знания</p>'+
 '<button class="q-ban p1" id="join"><i>ПО PIN-КОДУ</i><b>Войти в игру</b><small>Подключись к комнате друга</small><u>Войти →</u>'+svg('<path d="M26 12h22v40H26M10 32h26M27 22l10 10-10 10"/>')+'</button>'+
 '<button class="q-ban p0" id="new" style="animation-delay:.1s"><i>5 КУРСОВ</i><b>Создать игру</b><small>Выбери курс и позови друзей</small><u>Создать →</u>'+svg('<circle cx="32" cy="32" r="24"/><path d="M32 20v24M20 32h24"/>')+'</button>');
 on('#new',courses);on('#join',pinScreen)}
function pinScreen(){view('<h2>Войти в игру</h2><p>Введи 6 цифр, которые показывает друг</p><input id="pin" inputmode="numeric" maxlength="6" placeholder="PIN-код">'+btn('go','Войти','o'),home);
 on('#go',function(){join(el.querySelector('#pin').value.trim())})}
function courses(){view('<h2>Выбери курс</h2><div class="q-grid">'+BANK.map(function(b,i){return'<button class="q-ban p'+i+'" data-i="'+i+'" style="animation-delay:'+i*.09+'s"><i>'+b[1].toUpperCase()+' · 15</i><b>'+b[1]+'</b><small>'+DESC[i]+'</small><u>Играть →</u>'+svg(ART[i])+'</button>'}).join('')+'</div>',home);
 el.querySelector('.q-w').classList.add('wide');on('[data-i]',function(b){level(+b.dataset.i)})}
function level(c){view('<h2>'+BANK[c][0]+' '+BANK[c][1]+'</h2><p>Выбери сложность</p>'+LV.map(function(l,i){return card(i,l[0],l[1],l[2])}).join(''),courses);
 on('[data-i]',function(b){mode(c,+b.dataset.i)})}
function mode(c,l){view('<h2>'+BANK[c][1]+' · '+LV[l][1]+'</h2><p>Как играем?</p>'+card(0,'👤','Один','Проверь себя')+card(1,'👥','С друзьями','Комната с PIN-кодом'),function(){level(c)});
 on('[data-i]',function(b){var z=make(c,l);+b.dataset.i?host(z):solo(z,0,0)})}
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
window.kdKahoot=function(){if(el)close();if(!D.getElementById('q-css'))D.head.insertAdjacentHTML('beforeend','<style id="q-css">#fq{position:fixed;inset:0;z-index:2000;overflow:auto;background:#26262a;color:#fff;text-align:center;font-family:Inter,system-ui,sans-serif}#fq *{box-sizing:border-box}.q-w{max-width:520px;margin:auto;padding:16px 16px 48px}.q-x{display:block;background:none;border:0;color:#bbb;padding:8px 0;font-size:15px}#fq input:not([type=radio]),#fq select{width:100%;padding:14px;margin:6px 0;border-radius:14px;border:2px solid #45454d;background:#17171a;color:#fff;font-size:16px}#fq label{display:flex;gap:8px;align-items:center}#fq input[type=radio]{width:22px;height:22px;flex:none;accent-color:#ff5a0f}.q-b,.q-a{border:0;border-radius:16px;padding:14px 18px;color:#fff;font:700 16px Inter,system-ui,sans-serif;background:#45454d;box-shadow:0 5px 0 #17171a;margin:6px 4px 10px;cursor:pointer}.q-b:active,.q-a:active{transform:translateY(4px);box-shadow:none}.q-w>.q-b{width:100%;margin-left:0;margin-right:0}.q-b.o{background:linear-gradient(100deg,#e51d14,#ff5a0f 55%,#ffa91f);box-shadow:0 5px 0 #98170c}.q-c{background:#303036;border-radius:20px;padding:14px;margin:12px 0}.q-c b,.q-c small{display:block}.q-g{display:grid;grid-template-columns:1fr 1fr;gap:8px}.q-a{min-height:110px;overflow-wrap:anywhere}.a0{background:#e0323c}.a1{background:#1f6fd6}.a2{background:#b97f00}.a3{background:#23873a}.q-r{display:flex;justify-content:space-between;background:#303036;padding:14px;border-radius:14px;margin:8px 0}.q-pin{font-size:56px;letter-spacing:8px;margin:0;color:#ffa91f}.q-n{display:inline-block;background:#45454d;border-radius:99px;padding:8px 14px;margin:4px}.q-pick{display:flex;align-items:center;gap:16px;width:100%;text-align:left;border:0;border-radius:22px;padding:16px 20px;margin:0 0 14px;color:#fff;font-family:inherit;cursor:pointer;box-shadow:0 6px 0 #0007;animation:qin .5s cubic-bezier(.2,1.4,.4,1) backwards}.q-pick:active{transform:translateY(5px);box-shadow:none}.q-pick em{font-size:36px;font-style:normal;animation:qbob 2.4s ease-in-out infinite}.q-pick b{display:block;font-size:20px}.q-pick small{opacity:.85}.p0{background:#1f6fd6}.p1{background:#e0323c}.p2{background:#8a3fc7}.p3{background:#23873a}.p4{background:#b97f00}.q-w h1,.q-w h2{animation:qin .5s cubic-bezier(.2,1.6,.4,1) backwards}.q-a,.q-r{animation:qin .45s cubic-bezier(.2,1.4,.4,1) backwards}.q-a:nth-child(2),.q-r:nth-of-type(2){animation-delay:.08s}.q-a:nth-child(3),.q-r:nth-of-type(3){animation-delay:.16s}.q-a:nth-child(4),.q-r:nth-of-type(4){animation-delay:.24s}@keyframes qin{from{opacity:0;transform:translateY(30px) scale(.85)}}@keyframes qbob{50%{transform:translateY(-5px) rotate(6deg)}}@media (prefers-reduced-motion:reduce){#fq *{animation:none!important}}.q-w.wide{max-width:960px}.q-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:16px}.q-ban{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:flex-start;gap:8px;width:100%;min-height:200px;margin:0 0 16px;padding:20px 22px;border:1px solid #ffffff40;border-radius:36px;text-align:left;color:#fff;font-family:inherit;cursor:pointer;animation:qin .55s cubic-bezier(.2,1.3,.4,1) backwards;transition:transform .2s}.q-grid .q-ban{margin:0}.q-ban:hover{transform:translateY(-4px)}.q-ban:active{transform:scale(.97)}.q-ban.p0{background:linear-gradient(120deg,#2c0a5e,#8a2be2 65%,#c566ff)}.q-ban.p1{background:linear-gradient(120deg,#03291f,#037a55 65%,#79c81c)}.q-ban.p2{background:linear-gradient(120deg,#06264a,#0a74c6 65%,#1ab0d8)}.q-ban.p3{background:linear-gradient(120deg,#4a0c12,#c4222f 65%,#ff7a1a)}.q-ban.p4{background:linear-gradient(120deg,#3b2a00,#a87400 65%,#f0b90b)}.q-ban i{font:700 12px Inter,system-ui,sans-serif;background:#ffffff2e;padding:6px 12px;border-radius:99px}.q-ban b{font-size:24px;line-height:1.15;max-width:68%}.q-ban small{max-width:64%;opacity:.9;font-size:14px}.q-ban u{margin-top:auto;text-decoration:none;background:#fff;color:#111;font-weight:800;border-radius:99px;padding:10px 20px}.q-ban svg{position:absolute;right:-6px;bottom:-4px;width:130px;height:130px;padding:24px;border-radius:50%;background:#ffffff1f;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;animation:qbob 3s ease-in-out infinite}</style>');el=D.createElement('div');el.id='fq';D.body.append(el);home()};
})();
