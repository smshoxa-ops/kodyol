/* Заставка при запуске: один раз за сессию, тап пропускает */
(()=>{const D=document,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
try{if(sessionStorage.getItem("kd_splash"))return;sessionStorage.setItem("kd_splash","1")}catch(e){}
const o=D.createElement("div");o.id="splash";o.innerHTML='<div class="st">'+FionMascot("in")+'<i>{ }</i></div><b>'+[..."FION"].map((c,i)=>`<span style="animation-delay:${.35+i*.07}s">${c}</span>`).join("")+'</b>';
const css=D.createElement("style");css.textContent=`#splash#splash{position:fixed;inset:0;z-index:2147483647;visibility:visible!important;background:radial-gradient(circle at 50% 42%,#7c22b5,#3b0764 70%);overflow:hidden}
#splash .st{position:absolute;left:50%;top:45%;width:min(68vw,300px);transform:translate(-50%,-50%)}#splash svg{width:100%;display:block}
#splash svg.in{animation:pop .75s cubic-bezier(.3,1.5,.5,1) both}#splash.hop svg{animation:hop .55s ease}
#splash i{position:absolute;right:-2%;top:2%;font:800 26px monospace;color:#d4ff3f;opacity:0;transition:all .18s}
#splash b{position:absolute;bottom:calc(48px + env(safe-area-inset-bottom));width:100%;text-align:center;font:900 40px system-ui;letter-spacing:3px;color:#fff}#splash b span{display:inline-block;animation:up .5s cubic-bezier(.3,1.5,.5,1) both}
@keyframes pop{from{opacity:0;transform:translateY(90px) scale(.4)}}@keyframes hop{30%{transform:scale(1.08,.9)}60%{transform:translateY(-22px) scale(.95,1.06)}}@keyframes up{from{opacity:0;transform:translateY(28px)}}`;
D.head.append(css);D.body.append(o);
const m=o.querySelector("svg"),$=s=>m.querySelector(s),l=$(".l"),r=$(".r"),bug=o.querySelector("i"),T=[];
const at=(t,f)=>T.push(setTimeout(f,t));
const look=(a,b)=>{[[l,a],[r,b]].forEach(([g,[x,y]])=>g.querySelector(".pu").style.transform=`translate(${x}px,${y}px)`)};
const lids=(c,...g)=>(g.length?g:[l,r]).forEach(e=>{e.classList.remove("shut","half");c&&e.classList.add(c)});
let gone=false;
function reveal(){if(gone)return;gone=true;T.forEach(clearTimeout);
 if(calm){o.remove();return}
 const t0=performance.now(),max=Math.hypot(innerWidth,innerHeight);
 (function f(t){const k=Math.min(1,Math.max(0,t-t0)/650),R=max*k*k*k;const g=`radial-gradient(circle at 50% 45%,transparent ${R}px,#000 ${R+1}px)`;o.style.webkitMaskImage=o.style.maskImage=g;k<1?requestAnimationFrame(f):o.remove()})(t0)}
o.onclick=reveal;
if(calm){at(600,reveal);return}
lids("shut");
at(600,()=>lids("",l));at(780,()=>lids("",r));                 /* глаза открываются по очереди */
at(950,()=>look([-9,-2],[9,3]));at(1250,()=>look([8,5],[-7,-5])); /* смотрят в разные стороны */
at(1550,()=>{look([0,0],[0,0]);lids("shut")});at(1680,()=>lids(""));
at(1850,()=>{m.classList.add("teal");bug.style.opacity=1;look([9,-8],[9,-8])});
at(2150,()=>{$(".tongue").animate([{strokeDashoffset:100,opacity:1},{strokeDashoffset:0,opacity:1,offset:.45},{strokeDashoffset:100,opacity:1}],{duration:420,easing:"ease-out"});
 at(190,()=>{bug.style.transform="translate(-90px,120px) scale(.2)";bug.style.opacity=0})});
at(2600,()=>{m.classList.remove("teal","in");o.classList.add("hop");lids("half");look([0,0],[0,0])}); /* довольный прищур */
at(3150,reveal)})();
