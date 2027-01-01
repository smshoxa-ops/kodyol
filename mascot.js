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
<path class="sk" d="M70 206q-18 0-16 14h38q2-14-22-14zm120 0q24 0 22 14h-38q-4-14 16-14z"/></g></svg>`};
const s=document.createElement("style");s.textContent=`
.cham{--sk:#a3e635;--dk:#65a30d;--be:#ecfccb;overflow:visible}.cham .sk,.cham .lid{fill:var(--sk);transition:fill .45s}.cham .belly{fill:var(--be);transition:fill .45s}
.cham .rim{stroke:var(--dk);stroke-width:4}.cham .tail{fill:none;stroke:var(--sk);stroke-width:17;stroke-linecap:round;transition:stroke .45s}.cham .mouth{fill:none;stroke:#16072b;stroke-width:5;stroke-linecap:round}
.cham.teal{--sk:#2dd4bf;--dk:#0f766e;--be:#ccfbf1}.cham.sun{--sk:#fbbf24;--dk:#b45309;--be:#fef3c7}
.cham .pu{transition:transform .28s cubic-bezier(.3,1.6,.5,1)}.cham .lid{transition:transform .13s,fill .45s}.cham .shut .lid{transform:translateY(52px)}.cham .half .lid{transform:translateY(25px)}
.cham .tongue{fill:none;stroke:#fb7185;stroke-width:9;stroke-linecap:round;stroke-dasharray:100 200;stroke-dashoffset:100;opacity:0}
.cham .body{transform-origin:130px 220px;animation:breath 3.2s ease-in-out infinite}
.cham.idle .l .lid{animation:blink 4.2s infinite}.cham.idle .r .lid{animation:blink 4.2s .12s infinite}.cham.idle .l .pu{animation:look 6s infinite}.cham.idle .r .pu{animation:look 7s 1s infinite reverse}
@keyframes breath{50%{transform:scale(1.015,.982)}}@keyframes blink{0%,93%,100%{transform:none}96%{transform:translateY(52px)}}@keyframes look{0%,30%,100%{transform:none}35%,55%{transform:translate(9px,-3px)}65%,85%{transform:translate(-8px,4px)}}
@media(prefers-reduced-motion:reduce){.cham,.cham *{animation:none!important}}`;
document.head.append(s)})();
