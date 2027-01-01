import{getApp}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import{getAuth,onAuthStateChanged,signInWithPopup,signInWithCustomToken,GoogleAuthProvider,FacebookAuthProvider,GithubAuthProvider,OAuthProvider,createUserWithEmailAndPassword,signInWithEmailAndPassword,updateProfile,sendPasswordResetEmail}from"https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
const auth=getAuth(getApp()),G=document.getElementById("gate"),$=s=>G.querySelector(s);
/* Адрес сервера входа через VK (должен вернуть на сайт #vk_token=<Firebase custom token>). Пока пусто, VK не работает. */
const VK_URL="";
const L={
uz:{t:"Ro'yxatdan o'tish",s:"FION'dan foydalanish uchun hisob yarating",li:"Kirish",lis:"Hisobingizga kiring",g:"Google bilan davom etish",m:"Email bilan davom etish",n:"Ismingiz",p:"Parol (kamida 6 belgi)",ok:"Men <a href='terms.html' target='_blank'>shartlar</a> va <a href='privacy.html' target='_blank'>maxfiylik siyosati</a>ga roziman",ha:"Hisobingiz bormi? Kirish",na:"Hisob yo'qmi? Ro'yxatdan o'tish",fp:"Parolni unutdingizmi?",sent:"Tiklash xati yuborildi",eT:"Shartlarga rozilik bering",eF:"Maydonlarni to'ldiring",eC:"Email yoki parol noto'g'ri",eU:"Bu email band. Kiring",eX:"Bu email boshqa usul bilan ro'yxatdan o'tgan. O'sha usulda kiring",eP:"Oyna bloklandi. Brauzerda oching yoki email bilan kiring",eO:"Bu usul hali yoqilmagan",e:"Xatolik"},
ru:{t:"Регистрация",s:"Создайте аккаунт, чтобы пользоваться FION",li:"Войти",lis:"Войдите в свой аккаунт",g:"Продолжить через Google",m:"Продолжить с email",n:"Ваше имя",p:"Пароль (от 6 символов)",ok:"Я принимаю <a href='terms.html' target='_blank'>условия</a> и <a href='privacy.html' target='_blank'>политику конфиденциальности</a>",ha:"Уже есть аккаунт? Войти",na:"Нет аккаунта? Регистрация",fp:"Забыли пароль?",sent:"Письмо для сброса отправлено",eT:"Примите условия",eF:"Заполните все поля",eC:"Неверный email или пароль",eU:"Этот email уже занят. Войдите",eX:"Этот email зарегистрирован другим способом. Войдите им",eP:"Окно заблокировано. Откройте в браузере или войдите по email",eO:"Этот способ пока не подключён",e:"Ошибка"},
en:{t:"Sign up",s:"Create an account to use FION",li:"Sign in",lis:"Sign in to your account",g:"Continue with Google",m:"Continue with email",n:"Your name",p:"Password (6+ characters)",ok:"I agree to the <a href='terms.html' target='_blank'>Terms</a> and <a href='privacy.html' target='_blank'>Privacy Policy</a>",ha:"Have an account? Sign in",na:"No account? Sign up",fp:"Forgot password?",sent:"Reset email sent",eT:"Accept the terms",eF:"Fill in all fields",eC:"Wrong email or password",eU:"Email already in use. Sign in",eX:"This email uses another sign-in method. Use that one",eP:"Popup blocked. Open in a browser or use email",eO:"This method is not enabled yet",e:"Error"}};
let lang=(document.documentElement.lang||"uz").slice(0,2);if(!L[lang])lang="uz";
let up=true,mail=false;
const T=()=>L[lang];
function draw(){const t=T();
 $("h1").textContent=up?t.t:t.li;$(".gs").textContent=up?t.s:t.lis;
 $("[data-p=google]").textContent=t.g;$(".gm").textContent=t.m;
 $("#gn").placeholder=t.n;$("#gp").placeholder=t.p;$(".gc span").innerHTML=t.ok;
 $(".go").textContent=up?t.t:t.li;$(".gw").textContent=up?t.ha:t.na;$(".gf").textContent=t.fp;
 $("#gn").hidden=!mail||!up;$("form").hidden=!mail;$(".gm").hidden=mail;$(".gf").hidden=!mail||up;$(".gc").hidden=!up;
 $(".ge").textContent="";}
const say=m=>$(".ge").textContent=m;
const fail=x=>{const c=x.code||"",t=T();if(/popup-closed|cancelled-popup/.test(c))return;
 say(/account-exists/.test(c)?t.eX:/email-already/.test(c)?t.eU:/invalid-(credential|email)|wrong-password|user-not-found/.test(c)?t.eC:/popup-blocked|not-supported/.test(c)?t.eP:/operation-not-allowed/.test(c)?t.eO:t.e+": "+c)};
const agreed=()=>{if(!up||$("#gk").checked)return true;say(T().eT);return false};
const P={google:()=>new GoogleAuthProvider(),facebook:()=>new FacebookAuthProvider(),github:()=>new GithubAuthProvider(),microsoft:()=>new OAuthProvider("microsoft.com")};
G.onclick=e=>{const b=e.target.closest("button");if(!b||b.type=="submit")return;
 if(b.dataset.l){lang=b.dataset.l;draw()}
 else if(b.className=="gm"){mail=true;draw()}
 else if(b.className=="gw"){up=!up;draw()}
 else if(b.className=="gf"){const a=$("#ge").value.trim();a?sendPasswordResetEmail(auth,a).then(()=>say(T().sent),fail):say(T().eF)}
 else if(b.dataset.p&&agreed()){const p=b.dataset.p;
  if(p=="vk"){VK_URL?location.assign(VK_URL):say(T().eO);return}
  signInWithPopup(auth,P[p]()).catch(fail)}};
$("form").onsubmit=e=>{e.preventDefault();const n=$("#gn").value.trim(),a=$("#ge").value.trim(),w=$("#gp").value;
 if(!a||w.length<6||(up&&!n))return say(T().eF);if(!agreed())return;
 const b=$(".go");b.disabled=true;window.KD_nm=up?n.slice(0,30):"";
 (up?createUserWithEmailAndPassword(auth,a,w).then(c=>updateProfile(c.user,{displayName:window.KD_nm})):signInWithEmailAndPassword(auth,a,w)).catch(fail).finally(()=>b.disabled=false)};
const vk=location.hash.match(/vk_token=([^&]+)/);
if(vk){history.replaceState(null,"",location.pathname);signInWithCustomToken(auth,decodeURIComponent(vk[1])).catch(fail)}
draw();
onAuthStateChanged(auth,u=>{document.documentElement.classList.toggle("authed",!!u);G.classList.remove("wait");if(u){$("form").reset()}});
