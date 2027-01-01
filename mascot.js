/* Лягушонок FION (только голова). FionMascot(cls) возвращает SVG.
   Состояния (data-m): idle wave happy wow party sad write read think type load. */
(()=>{
window.FionMascot=(cls="")=>{
const d=(-Math.random()*8).toFixed(2);
const eye=(c,x,i)=>`<g class="${c} eye"><circle class="skin ln" cx="${x}" cy="82" r="52"/><g class="lid"><g class="open"><circle class="w ln" cx="${x}" cy="80" r="37"/><g class="pu"><circle class="ink" cx="${x+i}" cy="84" r="21"/><circle class="w" cx="${x+i+8}" cy="75" r="8"/><circle class="w" cx="${x+i-7}" cy="93" r="3.5"/></g></g></g><path class="joy line" d="M${x-27} 90q27-34 54 0"/><path class="brow line" d="M${x-26} ${i>0?56:38}L${x+26} ${i>0?38:56}"/></g>`;
return `<svg class="cham ${cls}" style="--d:${d}s" viewBox="0 0 300 260" aria-hidden="true">
<ellipse class="base" cx="150" cy="238" rx="105" ry="14"/><g class="all"><g class="body">
<path class="skin ln" d="M150 70C240 70 282 112 282 158C282 210 226 232 150 232S18 210 18 158C18 112 60 70 150 70Z"/>
<path class="chin" d="M34 178C60 196 100 200 150 200S240 196 266 178C252 214 208 226 150 226S48 214 34 178Z"/>
<g class="eyes">${eye("l",88,5)}${eye("r",212,-5)}</g>
<g class="face"><circle class="ink" cx="138" cy="126" r="4"/><circle class="ink" cx="162" cy="126" r="4"/>
<g class="ck"><ellipse cx="60" cy="162" rx="22" ry="13"/><ellipse cx="240" cy="162" rx="22" ry="13"/></g>
<path class="smile line" d="M98 158Q150 194 202 158"/>
<g class="big"><path class="ink ln" d="M96 154Q150 166 204 154Q196 212 150 212T96 154Z"/><path class="tg" d="M120 198Q150 174 180 198Q167 209 150 209T120 198Z"/></g>
<ellipse class="oh ink" cx="150" cy="176" rx="17" ry="21"/><path class="frown line" d="M112 188Q150 158 188 188"/>
<path class="tear" d="M62 128q-17 27 0 32t0-32z"/></g></g></g>
<g class="dots"><circle cx="246" cy="22" r="7"/><circle cx="266" cy="14" r="8"/><circle cx="288" cy="6" r="9"/></g>
<g class="spark"><path d="M20 30l7 17 17 7-17 7-7 17-7-17-17-7 17-7z"/><path d="M272 54l5 13 13 5-13 5-5 13-5-13-13-5 13-5z"/><path d="M150 0l5 12 12 5-12 5-5 12-5-12-12-5 12-5z"/></g></svg>`};
document.addEventListener("click",e=>{const c=e.target.closest?.(".cham");if(!c||c.busy||c.closest("#splash"))return;c.busy=1;
const old=c.getAttribute("data-m")||"idle",set=["happy","wow","wave"][Math.random()*3|0];
c.querySelector(".body").animate([{transform:"scale(1)"},{transform:"scale(1.18,.78)",offset:.18},{transform:"translateY(-26px) scale(.9,1.12)",offset:.42},{transform:"scale(1.1,.88)",offset:.65},{transform:"scale(.97,1.03)",offset:.82},{transform:"scale(1)"}],{duration:720,easing:"ease-in-out",composite:"add"});
c.setAttribute("data-m",set);setTimeout(()=>{if(c.getAttribute("data-m")===set)c.setAttribute("data-m",old);c.busy=0},1600)});
const s=document.createElement("style");s.textContent=`
.cham{overflow:visible;cursor:pointer;-webkit-tap-highlight-color:transparent}
.cham .skin{fill:#6fd35a}.cham .chin{fill:#d9f7a6}.cham .ln{stroke:#173d22;stroke-width:7;stroke-linejoin:round}.cham .line{fill:none;stroke:#173d22;stroke-width:9;stroke-linecap:round}
.cham .w{fill:#fff}.cham .ink{fill:#14261a}.cham .ck{fill:#ff8fa3;opacity:.65}.cham .tg{fill:#ff6b81}.cham .tear{fill:#7dd3fc}.cham .spark{fill:#facc15}.cham .dots{fill:#c4b5fd}.cham .base{fill:#000;opacity:.18}
.cham :is(.joy,.brow,.big,.oh,.frown,.tear,.spark,.dots){opacity:0}
.cham :is(.open,.joy,.brow,.big,.oh,.frown,.smile){transition:opacity .22s,transform .35s cubic-bezier(.3,1.8,.5,1)}
.cham :is(.big,.oh){transform:scale(.4);transform-box:fill-box;transform-origin:50% 0}
.cham .base{transform-origin:150px 238px}
.cham .all{transform-origin:150px 232px;animation:fgIn .8s cubic-bezier(.3,1.3,.5,1) backwards}
.cham .body{transform-origin:150px 232px;animation:fgBreath 2.8s ease-in-out var(--d) infinite}
.cham .eyes{animation:fgLag 2.8s ease-in-out var(--d) infinite}.cham .face{transition:transform .5s cubic-bezier(.3,1.6,.5,1);animation:fgHead 8s ease-in-out var(--d) infinite}
.cham .lid{transform-box:fill-box;transform-origin:center;animation:fgBlink 4.4s var(--d) infinite}.cham .r .lid{animation-delay:calc(var(--d) + .05s)}.cham .pu{animation:fgLook 7s var(--d) infinite}
.cham:is([data-m=happy],[data-m=party]) :is(.joy,.big,.spark){opacity:1}.cham:is([data-m=happy],[data-m=party]) :is(.open,.smile){opacity:0}.cham:is([data-m=happy],[data-m=party]) .big{transform:none}
.cham:is([data-m=happy],[data-m=party]) .all{animation:fgJump 1.1s ease-in-out infinite}.cham:is([data-m=happy],[data-m=party]) .base{animation:fgShade 1.1s ease-in-out infinite}
.cham:is([data-m=happy],[data-m=party]) .eyes{animation:fgLag 1.1s .08s ease-in-out infinite}
.cham .spark path{transform-box:fill-box;transform-origin:center;animation:fgStar 1s ease-in-out infinite}.cham .spark path+path{animation-delay:.3s}.cham .spark path:last-child{animation-delay:.6s}
.cham[data-m=wave] .all{animation:fgHello 1.3s ease-in-out infinite}.cham[data-m=wave] .big{opacity:1;transform:scale(.8)}.cham[data-m=wave] .smile{opacity:0}.cham[data-m=wave] .r .lid{animation:fgWink 1.3s infinite}
.cham[data-m=wow] .oh{opacity:1;transform:none}.cham[data-m=wow] .smile{opacity:0}.cham[data-m=wow] .spark{opacity:1}.cham[data-m=wow] .all{animation:fgPop .7s cubic-bezier(.3,1.7,.5,1) both}
.cham[data-m=sad] :is(.brow,.frown){opacity:1}.cham[data-m=sad] .smile{opacity:0}.cham[data-m=sad] .face{animation:none;transform:translateY(6px)}.cham[data-m=sad] .all{animation:fgSad 2.6s ease-in-out infinite}.cham[data-m=sad] .tear{animation:fgTear 1.9s ease-in infinite}
.cham:is([data-m=type],[data-m=write],[data-m=read],[data-m=load]) .pu{animation:fgRead 1.8s ease-in-out infinite alternate}
.cham:is([data-m=type],[data-m=write],[data-m=load]) .body{animation:fgBreath .9s ease-in-out infinite}
.cham[data-m=think] .pu{animation:none;transform:translate(9px,-10px)}.cham[data-m=think] .face{animation:none;transform:translate(8px,-4px) rotate(3deg);transform-origin:150px 160px}
.cham:is([data-m=think],[data-m=load]) .dots{opacity:1}.cham .dots circle{animation:fgDot 1.1s infinite}.cham .dots circle+circle{animation-delay:.18s}.cham .dots circle:last-child{animation-delay:.36s}
@keyframes fgIn{0%{opacity:0;transform:translateY(70px) scale(.5,.7)}55%{opacity:1;transform:translateY(-16px) scale(.94,1.08)}78%{transform:scale(1.07,.93)}}
@keyframes fgBreath{50%{transform:scale(1.025,.965)}}@keyframes fgLag{0%,100%{transform:none}62%{transform:translateY(5px)}}
@keyframes fgHead{0%,38%,100%{transform:none}45%,56%{transform:translateX(9px)}66%,80%{transform:translateX(-9px)}}
@keyframes fgBlink{0%,92%,100%{transform:none}95%{transform:scaleY(.06)}}@keyframes fgWink{0%,35%,75%,100%{transform:none}48%,62%{transform:scaleY(.06)}}
@keyframes fgLook{0%,35%,100%{transform:none}40%,56%{transform:translate(9px,-3px)}66%,82%{transform:translate(-9px,2px)}}
@keyframes fgJump{0%,100%{transform:none}16%{transform:scale(1.14,.82)}42%{transform:translateY(-48px) scale(.9,1.13)}55%{transform:translateY(-52px)}76%{transform:scale(1.12,.86)}88%{transform:scale(.97,1.04)}}
@keyframes fgShade{42%,55%{transform:scale(.65)}}@keyframes fgStar{0%,100%{transform:scale(.3) rotate(0)}50%{transform:scale(1.15) rotate(45deg)}}
@keyframes fgHello{0%,100%{transform:none}25%{transform:rotate(-9deg) scale(1.03,.97)}65%{transform:rotate(9deg) scale(.97,1.03)}}
@keyframes fgPop{25%{transform:scale(1.15,.83)}55%{transform:translateY(-22px) scale(.9,1.14)}}
@keyframes fgSad{0%,100%{transform:scale(1.04,.95)}50%{transform:scale(1.06,.92) rotate(-2deg)}}
@keyframes fgTear{0%{opacity:0;transform:none}25%{opacity:1}100%{opacity:0;transform:translateY(66px)}}
@keyframes fgRead{from{transform:translate(-10px,9px)}to{transform:translate(10px,9px)}}@keyframes fgDot{50%{opacity:.2;transform:translateY(5px)}}
@media(prefers-reduced-motion:reduce){.cham,.cham *{animation:none!important;transition:none!important}}`;
document.head.append(s)})();
