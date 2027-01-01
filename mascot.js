/* Хамелеон FION. FionMascot() возвращает SVG, его можно вставлять в любой раздел. Стили общие, ниже. */
(()=>{let N=0;
window.FionMascot=(cls="")=>{const id="ch"+(++N);
const eye=(x,s)=>`<g class="eye ${s}"><circle cx="${x}" cy="92" r="37" class="sk"/><circle cx="${x}" cy="92" r="37" fill="none" class="rim"/><clipPath id="${id+s}"><circle cx="${x}" cy="92" r="25"/></clipPath><g clip-path="url(#${id+s})"><circle cx="${x}" cy="92" r="25" fill="#fff"/><g class="e"><g class="pu"><circle cx="${x}" cy="94" r="12" fill="#16072b"/><circle cx="${x+4}" cy="89" r="4" fill="#fff"/></g></g><rect x="${x-27}" y="15" width="54" height="52" class="lid"/></g></g>`;
return `<svg class="m cham ${cls}" viewBox="0 0 260 230" aria-hidden="true">
<path class="tail" d="M185 178c45 5 62-32 40-49-18-13-40 3-29 18 7 9 21 4 18-6"/>
<g class="body"><path class="sk" d="M66 150c-12 34-6 58 10 64h108c20-8 22-40 8-66z"/><ellipse class="belly" cx="130" cy="190" rx="38" ry="25"/>
<path class="sk" d="M52 112C48 62 88 48 106 34c14-12 24-30 34-26 8 4 2 20 14 30 30 16 58 32 54 76-3 40-36 58-78 58s-76-20-78-60z"/>
<g class="belly"><circle cx="130" cy="44" r="7"/><circle cx="148" cy="60" r="5"/><circle cx="112" cy="60" r="4"/></g>
${eye(78,"l")}${eye(182,"r")}
<circle cx="121" cy="122" r="3" fill="#16072b"/><circle cx="139" cy="122" r="3" fill="#16072b"/>
<path class="mouth" d="M86 139q44 27 88 0"/><path class="tongue" pathLength="100" d="M130 151C140 190 200 150 232 45"/>
<path class="sk" d="M70 206q-18 0-16 14h38q2-14-22-14zm120 0q24 0 22 14h-38q-4-14 16-14z"/><path class="x open" d="M98 136q32 46 64 0z" fill="#16072b"/><g class="x cheek" fill="#fb7185" opacity=".7"><ellipse cx="70" cy="136" rx="13" ry="8"/><ellipse cx="190" cy="136" rx="13" ry="8"/></g>
<g class="x brow"><path d="M52 54l42-16M208 54l-42-16" stroke="#16072b" stroke-width="7" stroke-linecap="round"/><circle class="tear" cx="62" cy="128" r="7" fill="#7dd3fc"/></g>
<g class="x paw"><path d="M196 168q40-6 42-48" fill="none" stroke="#65a30d" stroke-width="17" stroke-linecap="round"/><circle class="sk" cx="239" cy="114" r="17"/></g>
<g class="x pad"><rect x="48" y="162" width="48" height="56" rx="7" fill="#ff9f1c"/><path d="M58 178h28M58 192h22" stroke="#fff" stroke-width="5"/><path class="pen" d="M198 162l-32 36" stroke="#ffd35a" stroke-width="12" stroke-linecap="round"/></g>
<path class="x book" d="M62 170q35-14 68 8 33-22 68-8v44q-35-10-68 8-33-18-68-8z" fill="#ff9f1c" stroke="#fff" stroke-width="5"/>
<g class="x hat"><path d="M108 38L134-18l22 56z" fill="#ff9f1c"/><circle cx="134" cy="-18" r="9" fill="#fff"/></g></g></svg>`};
document.addEventListener("click",e=>{const c=e.target.closest?.(".cham");if(!c||c.busy)return;c.busy=1;const old=c.dataset.m||"idle";c.dataset.m=["happy","wow","wave","party"][Math.random()*4|0];setTimeout(()=>{c.dataset.m=old;c.busy=0},1300)});
const s=document.createElement("style");s.textContent=`
.cham{--sk:#a3e635;--dk:#65a30d;--be:#ecfccb;overflow:visible}.cham .sk,.cham .lid{fill:var(--sk);transition:fill .45s}.cham .belly{fill:var(--be);transition:fill .45s}
.cham .rim{stroke:var(--dk);stroke-width:4}.cham .tail{fill:none;stroke:var(--sk);stroke-width:17;stroke-linecap:round;transition:stroke .45s}.cham .mouth{fill:none;stroke:#16072b;stroke-width:5;stroke-linecap:round}
.cham.teal{--sk:#2dd4bf;--dk:#0f766e;--be:#ccfbf1}.cham.sun{--sk:#fbbf24;--dk:#b45309;--be:#fef3c7}
.cham .pu{transition:transform .28s cubic-bezier(.3,1.6,.5,1)}.cham .lid{transition:transform .13s,fill .45s}.cham .shut .lid{transform:translateY(52px)}.cham .half .lid{transform:translateY(25px)}
.cham .tongue{fill:none;stroke:#fb7185;stroke-width:9;stroke-linecap:round;stroke-dasharray:100 200;stroke-dashoffset:100;opacity:0}
.cham .body{transform-origin:130px 220px;animation:breath 3.2s ease-in-out infinite}
.cham.idle .l .lid{animation:blink 4.2s infinite}.cham.idle .r .lid{animation:blink 4.2s .12s infinite}.cham.idle .l .pu{animation:look 6s infinite}.cham.idle .r .pu{animation:look 7s 1s infinite reverse}
@keyframes breath{50%{transform:scale(1.015,.982)}}@keyframes blink{0%,93%,100%{transform:none}96%{transform:translateY(52px)}}@keyframes look{0%,30%,100%{transform:none}35%,55%{transform:translate(9px,-3px)}65%,85%{transform:translate(-8px,4px)}}
.cham{cursor:pointer}.cham .x{display:none}
.cham[data-m] .lid{transition:transform .2s}.cham[data-m] .l .lid,.cham[data-m] .r .lid{animation:blink 4s infinite}.cham[data-m] .pu{animation:look 6s infinite}
.cham[data-m=wave] .paw,.cham[data-m=happy] .cheek,.cham[data-m=happy] .open,.cham[data-m=wow] .open,.cham[data-m=party] .open,.cham[data-m=party] .hat,.cham[data-m=party] .cheek,.cham[data-m=party] .paw,.cham[data-m=sad] .brow,.cham[data-m=write] .pad,.cham[data-m=read] .book{display:inline}
.cham:is([data-m=happy],[data-m=wow],[data-m=party]) .mouth{display:none}.cham .paw{transform-origin:196px 168px;animation:wave .7s ease-in-out infinite alternate}.cham .pen{animation:scrib .35s ease-in-out infinite alternate}
.cham:is([data-m=happy],[data-m=party]) .body{animation:jump .7s cubic-bezier(.3,1.6,.5,1) 2}.cham[data-m=wow] .pu{animation:none;transform:scale(1.25);transform-box:fill-box;transform-origin:center}
.cham[data-m=sad]{--sk:#5eead4;--be:#ccfbf1}.cham[data-m=sad] .mouth{transform:translateY(12px) scaleY(-1);transform-origin:130px 148px}.cham[data-m=sad] .body{transform:translateY(10px) scale(1.03,.94);animation:none}.cham .tear{animation:tear 1.4s infinite}
.cham[data-m=think] .pu{animation:none;transform:translate(8px,-9px)}.cham[data-m=read] .pu{animation:readl 1.6s infinite alternate}
@keyframes wave{from{transform:rotate(-14deg)}to{transform:rotate(12deg)}}@keyframes scrib{to{transform:translate(-9px,3px)}}@keyframes jump{40%{transform:translateY(-22px) scale(.96,1.05)}75%{transform:scale(1.06,.93)}}@keyframes tear{to{transform:translateY(40px);opacity:0}}@keyframes readl{from{transform:translate(-8px,6px)}to{transform:translate(8px,6px)}}
@media(prefers-reduced-motion:reduce){.cham,.cham *{animation:none!important}}`;
document.head.append(s)})();
