import{getApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getAuth,onAuthStateChanged,signInWithPopup,signInWithCustomToken,GoogleAuthProvider,FacebookAuthProvider,GithubAuthProvider,OAuthProvider,createUserWithEmailAndPassword,signInWithEmailAndPassword,updateProfile,sendPasswordResetEmail}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
const auth=getAuth(getApp()),G=document.getElementById("gate"),$=s=>G.querySelector(s);
/* Адрес сервера входа через VK (должен вернуть на сайт #vk_token=<Firebase custom token>). Пока пусто, VK не работает. */
const VK_URL="";
const L={
uz:{t:"Ro'yxatdan o'tish",s:"FION'dan foydalanish uchun hisob yarating",li:"Kirish",lis:"Hisobingizga kiring",g:"Google bilan davom etish",m:"Email bilan davom etish",n:"Ismingiz",p:"Parol (kamida 6 belgi)",ok:"Men <a href='terms.html' target='_blank'>shartlar</a> va <a href='privacy.html' target='_blank'>maxfiylik siyosati</a>ga roziman",ha:"Hisobingiz bormi? Kirish",na:"Hisob yo'qmi? Ro'yxatdan o'tish",fp:"Parolni unutdingizmi?",sent:"Tiklash xati yuborildi",eT:"Shartlarga rozilik bering",eF:"Maydonlarni to'ldiring",eC:"Email yoki parol noto'g'ri",eU:"Bu email band. Kiring",eX:"Bu email boshqa usul bilan ro'yxatdan o'tgan. O'sha usulda kiring",eP:"Oyna bloklandi. Brauzerda oching yoki email bilan kiring",eO:"Bu usul hali yoqilmagan",e:"Xatolik"},
ru:{t:"Регистрация",s:"Создайте аккаунт, чтобы пользоваться FION",li:"Войти",lis:"Войдите в свой аккаунт",g:"Продолжить через Google",m:"Продолжить с email",n:"Ваше имя",p:"Пароль (от 6 символов)",ok:"Я принимаю <a href='terms.html' target='_blank'>условия</a> и <a href='privacy.html' target='_blank'>политику конфиденциальности</a>",ha:"Уже есть аккаунт? Войти",na:"Нет аккаунта? Регистрация",fp:"Забыли пароль?",sent:"Письмо для сброса отправлено",eT:"Примите условия",eF:"Заполните все поля",eC:"Неверный email или пароль",eU:"Этот email уже занят. Войдите",eX:"Этот email зарегистрирован другим способом. Войдите им",eP:"Окно заблокировано. Откройте в браузере или войдите по email",eO:"Этот способ пока не подключён",e:"Ошибка"},
en:{t:"Sign up",s:"Create an account to use FION",li:"Sign in",lis:"Sign in to your account",g:"Continue with Google",m:"Continue with email",n:"Your name",p:"Password (6+ characters)",ok:"I agree to the <a href='terms.html' target='_blank'>Terms</a> and <a href='privacy.html' target='_blank'>Privacy Policy</a>",ha:"Have an account? Sign in",na:"No account? Sign up",fp:"Forgot password?",sent:"Reset email sent",eT:"Accept the terms",eF:"Fill in all fields",eC:"Wrong email or password",eU:"Email already in use. Sign in",eX:"This email uses another sign-in method. Use that one",eP:"Popup blocked. Open in a browser or use email",eO:"This method is not enabled yet",e:"Error"}};
const more={zh:["注册","创建账号以使用 FION","登录","登录你的账号","使用 Google 继续","使用邮箱继续","你的名字","密码（至少 6 位）","我同意<a href='terms.html' target='_blank'>条款</a>和<a href='privacy.html' target='_blank'>隐私政策</a>","已有账号？登录","没有账号？注册","忘记密码？","重置邮件已发送","请同意条款","请填写所有字段","邮箱或密码错误","该邮箱已被使用","该邮箱使用其他登录方式","弹窗被拦截，请用浏览器或邮箱登录","该方式尚未启用","错误"],
es:["Registro","Crea una cuenta para usar FION","Entrar","Entra en tu cuenta","Continuar con Google","Continuar con email","Tu nombre","Contraseña (mín. 6)","Acepto los <a href='terms.html' target='_blank'>Términos</a> y la <a href='privacy.html' target='_blank'>Privacidad</a>","¿Ya tienes cuenta? Entra","¿Sin cuenta? Regístrate","¿Olvidaste la contraseña?","Correo enviado","Acepta los términos","Completa los campos","Email o contraseña incorrectos","Email ya en uso","Este email usa otro método","Ventana bloqueada. Usa el navegador o email","Método aún no activado","Error"],
de:["Registrieren","Erstelle ein Konto für FION","Anmelden","Melde dich an","Weiter mit Google","Weiter mit E-Mail","Dein Name","Passwort (min. 6)","Ich akzeptiere <a href='terms.html' target='_blank'>AGB</a> und <a href='privacy.html' target='_blank'>Datenschutz</a>","Schon ein Konto? Anmelden","Kein Konto? Registrieren","Passwort vergessen?","E-Mail gesendet","Bitte zustimmen","Alle Felder ausfüllen","E-Mail oder Passwort falsch","E-Mail bereits vergeben","Diese E-Mail nutzt eine andere Methode","Popup blockiert. Browser oder E-Mail nutzen","Methode noch nicht aktiv","Fehler"]};
for(const k in more)L[k]=Object.fromEntries(Object.keys(L.en).map((n,i)=>[n,more[k][i]]));
let lang=(document.documentElement.lang||"uz").slice(0,2);if(!L[lang])lang="uz";
let up=true,mail=false,rs=false,until=0,timer;
/* Восстановление пароля: заголовок, подсказка, кнопка, письмо отправлено, повтор, неверный email */
const R={uz:["Parolni tiklash","Emailingizni yozing, yangi parol o'rnatish havolasini yuboramiz","Havolani yuborish","Agar bu email ro'yxatdan o'tgan bo'lsa, xat yuborildi. Spam papkasini ham tekshiring","Qayta yuborish","Email noto'g'ri"],
ru:["Восстановление пароля","Введите email, и мы пришлём ссылку для нового пароля","Отправить ссылку","Если этот email зарегистрирован, письмо отправлено. Проверьте и папку «Спам»","Отправить ещё раз","Проверьте email"],
en:["Reset password","Enter your email and we'll send a link to set a new password","Send link","If this email is registered, we sent a message. Check spam too","Send again","Check the email"],
zh:["重置密码","输入邮箱，我们会发送设置新密码的链接","发送链接","如果该邮箱已注册，邮件已发送。请同时查看垃圾邮件","重新发送","请检查邮箱"],
es:["Recuperar contraseña","Escribe tu email y te enviaremos un enlace","Enviar enlace","Si el email está registrado, te enviamos un mensaje. Revisa el spam","Enviar de nuevo","Revisa el email"],
de:["Passwort zurücksetzen","Gib deine E-Mail ein, wir senden dir einen Link","Link senden","Falls die E-Mail registriert ist, wurde eine Nachricht gesendet. Prüfe auch den Spam","Erneut senden","E-Mail prüfen"]};
function tick(){const s=Math.ceil((until-Date.now())/1000),b=$(".go");if(!rs)return;
 b.disabled=s>0;b.textContent=s>0?R[lang][4]+" ("+s+")":R[lang][until?4:2];if(s<=0)clearInterval(timer)}
function reset(){const a=$("#ge").value.trim(),b=$(".go");if(!a)return say(R[lang][5]);
 if(Date.now()<until)return;b.disabled=true;auth.languageCode=lang;
 const ok=()=>{until=Date.now()+60000;clearInterval(timer);timer=setInterval(tick,1000);tick();say(R[lang][3])};
 sendPasswordResetEmail(auth,a).then(ok,x=>{if(/user-not-found/.test(x.code))return ok();b.disabled=false;/invalid-email/.test(x.code)?say(R[lang][5]):fail(x)})}
const T=()=>L[lang];
function draw(){const t=T();G.classList.toggle("mail",mail);$(".gb").hidden=!mail;
 $("h1").textContent=up?t.t:t.li;$(".gs").textContent=up?t.s:t.lis;
 $("[data-p=google]").textContent=t.g;$(".gm").textContent=t.m;
 $("#gn").placeholder=t.n;$("#gp").placeholder=t.p;$(".gc span").innerHTML=t.ok;
 $(".go").textContent=up?t.t:t.li;$(".gw").textContent=up?t.ha:t.na;$(".gf").textContent=t.fp;
 $("#gn").hidden=!mail||!up;$("form").hidden=!mail;$(".gm").hidden=mail;$(".gf").hidden=up;$(".gc").hidden=!up;
 $("[data-p=github]").textContent=t.g.replace("Google","GitHub");
 $("[data-p=google]").hidden=$(".gg").hidden=rs;$("#gp").hidden=rs;$(".gw").hidden=rs;$(".go").disabled=false;
 if(rs){$("h1").textContent=R[lang][0];$(".gs").textContent=R[lang][1];$(".gm").hidden=$(".gf").hidden=$(".gc").hidden=true;tick()}
 $(".ge").textContent="";}
const say=m=>$(".ge").textContent=m;
const fail=x=>{const c=x.code||"",t=T();if(/popup-closed|cancelled-popup/.test(c))return;
 say(/account-exists/.test(c)?t.eX:/email-already/.test(c)?t.eU:/invalid-(credential|email)|wrong-password|user-not-found/.test(c)?t.eC:/popup-blocked|not-supported/.test(c)?t.eP:/operation-not-allowed/.test(c)?t.eO:t.e+": "+c)};
const agreed=()=>{if(!up||$("#gk").checked)return true;say(T().eT);return false};
const P={google:()=>new GoogleAuthProvider(),facebook:()=>new FacebookAuthProvider(),github:()=>new GithubAuthProvider(),microsoft:()=>new OAuthProvider("microsoft.com")};
G.onclick=e=>{const b=e.target.closest("button");if(!b||b.type=="submit")return;
 if(b.dataset.l){lang=b.dataset.l;window.setLang?.(lang);try{localStorage.setItem("kl",lang)}catch(e){}draw()}
 else if(b.className=="gm"){mail=true;draw();G.scrollTop=0}
 else if(b.className=="gb"){if(rs)rs=false;else mail=false;draw()}
 else if(b.className=="gw"){up=!up;draw()}
 else if(b.className=="gf"){rs=mail=true;draw();G.scrollTop=0}
 else if(b.dataset.p&&agreed()){const p=b.dataset.p;
  if(p=="vk"){VK_URL?location.assign(VK_URL):say(T().eO);return}
  signInWithPopup(auth,P[p]()).catch(fail)}};
$("form").onsubmit=e=>{e.preventDefault();if(rs)return reset();const n=$("#gn").value.trim(),a=$("#ge").value.trim(),w=$("#gp").value;
 if(!a||w.length<6||(up&&!n))return say(T().eF);if(!agreed())return;
 const b=$(".go");b.disabled=true;window.KD_nm=up?n.slice(0,30):"";
 (up?createUserWithEmailAndPassword(auth,a,w).then(c=>updateProfile(c.user,{displayName:window.KD_nm})):signInWithEmailAndPassword(auth,a,w)).catch(fail).finally(()=>b.disabled=false)};
const vk=location.hash.match(/vk_token=([^&]+)/);
if(vk){history.replaceState(null,"",location.pathname);signInWithCustomToken(auth,decodeURIComponent(vk[1])).catch(fail)}
draw();
onAuthStateChanged(auth,u=>{document.documentElement.classList.toggle("authed",!!u);G.classList.remove("wait");window.KD_onAuth?.(u);if(u){$("form").reset()}});
