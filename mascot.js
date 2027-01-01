/* Крокодильчик KodYol с ноутбуком. FionMascot(cls) возвращает SVG.
   Состояния (data-m): idle wave happy wow party sad write read think type load.
   Анимируются только transform и opacity, чтобы не тормозить на слабых телефонах. */
(()=>{let N=0;
window.FionMascot=(cls="")=>{const id="cr"+(++N);
const eye=(x,s)=>`<g class="${s}"><circle cx="${x}" cy="48" r="29" class="sk ln"/><clipPath id="${id+s}"><circle cx="${x}" cy="48" r="20"/></clipPath><g clip-path="url(#${id+s})"><circle cx="${x}" cy="48" r="20" fill="#fff"/><g class="e"><g class="pu"><circle cx="${x}" cy="50" r="10" fill="#14261a"/><circle cx="${x+3}" cy="46" r="3.5" fill="#fff"/></g></g><rect x="${x-22}" y="-14" width="44" height="42" class="lid sk"/></g></g>`;
const hand=(x,c)=>`<g class="${c}"><ellipse cx="${x}" cy="201" rx="17" ry="12" class="sk ln"/><path d="M${x-6} 205v7M${x+5} 205v7" class="ln" fill="none"/></g>`;
return `<svg class="cham ${cls}" viewBox="0 0 260 230" aria-hidden="true"><g class="all">
<path class="tail sk ln" d="M178 165q52 30 70-12 4 58-70 55z"/>
<g class="body">
<path class="sk ln" d="M80 130q-18 45-4 82h108q14-37-4-82z"/><ellipse class="be" cx="130" cy="172" rx="36" ry="34"/>
<g class="head">
<path class="spk" d="M108 30l10-20 12 17 12-17 10 20z"/>
<path class="sk ln" d="M62 66q8-36 68-36t68 36q8 20 4 34 22 8 20 28-5 30-92 30t-92-30q-2-20 20-28-4-14 4-34z"/>
${eye(94,"l")}${eye(166,"r")}
<circle cx="113" cy="96" r="4" fill="#14532d"/><circle cx="147" cy="96" r="4" fill="#14532d"/>
<path class="m0 mouth" d="M60 122q70 28 140 0"/>
<path class="m1" d="M64 120q66 56 132 0z" fill="#3f0f1f"/>
<path class="m2 mouth" d="M88 140q42-24 84 0"/>
<path class="th" d="M76 127l6 12 7-9zM171 130l7 9 6-12zM104 134l5 10 7-8zM144 136l7 8 5-10z" fill="#fff"/>
<path class="tongue" pathLength="100" d="M130 140C142 178 205 140 232 45"/>
<g class="ck" fill="#fb7185"><ellipse cx="62" cy="108" rx="12" ry="7"/><ellipse cx="198" cy="108" rx="12" ry="7"/></g>
<g class="tear" fill="#7dd3fc"><circle cx="78" cy="76" r="6"/><circle cx="182" cy="76" r="6"/></g>
</g></g>
<g class="lap"><rect x="80" y="156" width="100" height="52" rx="8" fill="#94a3b8" stroke="#334155" stroke-width="4"/><text x="130" y="190" text-anchor="middle" font="900 24px monospace" font-size="24" font-weight="900" fill="#fff">{ }</text><path d="M54 208h152l-8 12H62z" fill="#cbd5e1" stroke="#334155" stroke-width="4" stroke-linejoin="round"/></g>
<g class="down">${hand(68,"h1")}${hand(192,"h2")}</g>
<g class="up"><g class="a1"><path class="arm" d="M84 162q-42-2-46-42"/><circle class="sk ln" cx="38" cy="116" r="15"/></g><g class="a2"><path class="arm" d="M176 162q42-2 46-42"/><circle class="sk ln" cx="222" cy="116" r="15"/></g></g>
<g class="dots" fill="#a3e635"><circle cx="214" cy="30" r="6"/><circle cx="232" cy="30" r="6"/><circle cx="250" cy="30" r="6"/></g>
<g class="spark" fill="#facc15"><path d="M30 30l5 12 12 5-12 5-5 12-5-12-12-5 12-5zM226 52l4 9 9 4-9 4-4 9-4-9-9-4 9-4z"/></g>
</g></svg>`};
document.addEventListener("click",e=>{const c=e.target.closest?.(".cham");if(!c||c.busy)return;c.busy=1;const old=c.dataset.m||"idle",set=["happy","wow","wave","party"][Math.random()*4|0];c.dataset.m=set;setTimeout(()=>{if(c.dataset.m===set)c.dataset.m=old;c.busy=0},1300)});
const s=document.createElement("style");s.textContent=`
.cham{overflow:visible;cursor:pointer;--sk:#65c94b}.cham.teal{--sk:#2dd4bf}
.cham .sk{fill:var(--sk)}.cham .ln{stroke:#1f6b2a;stroke-width:4;stroke-linejoin:round}.cham .be{fill:#eaf7a8}.cham .spk{fill:#2f8f3a}
.cham .mouth{fill:none;stroke:#14261a;stroke-width:5;stroke-linecap:round}.cham .arm{fill:none;stroke:var(--sk);stroke-width:18;stroke-linecap:round}
.cham .tongue{fill:none;stroke:#fb7185;stroke-width:9;stroke-linecap:round;stroke-dasharray:100 200;stroke-dashoffset:100;opacity:0}
.cham .all{transform-origin:130px 220px;animation:crIn .45s cubic-bezier(.3,1.4,.5,1) backwards}
.cham .body{transform-origin:130px 215px;transition:transform .35s;animation:crBreath 3s ease-in-out infinite}
.cham .head{transform-origin:130px 150px;transition:transform .35s}.cham .tail{transform-origin:180px 190px;animation:crTail 2.4s ease-in-out infinite alternate}
.cham .lid{transition:transform .15s}.cham .shut .lid{transform:translateY(42px)}.cham .half .lid{transform:translateY(20px)}.cham .pu{transition:transform .3s}
.cham :is(.m1,.m2,.ck,.tear,.up,.dots,.spark){opacity:0;transition:opacity .35s}.cham :is(.m0,.th,.down){transition:opacity .35s}
.cham:is([data-m=happy],[data-m=party],[data-m=wow]) .m1{opacity:1}.cham:is([data-m=happy],[data-m=party],[data-m=wow],[data-m=sad]) .m0{opacity:0}
.cham:is([data-m=happy],[data-m=party]) :is(.ck,.up,.spark){opacity:1}.cham:is([data-m=happy],[data-m=party],[data-m=wave]) .down .h2{opacity:0}.cham:is([data-m=happy],[data-m=party]) .down{opacity:0}
.cham[data-m=wave] .up,.cham[data-m=wave] .ck{opacity:1}.cham[data-m=wave] .a1{opacity:0}.cham .a2{transform-origin:176px 162px}.cham[data-m=wave] .a2,.cham[data-m=party] .a2{animation:crWave .5s ease-in-out infinite alternate}
.cham[data-m=sad] :is(.m2,.tear){opacity:1}.cham[data-m=sad] .th{opacity:0}.cham[data-m=sad] .head{transform:translateY(12px) rotate(-5deg)}.cham[data-m=sad] .lid{transform:translateY(17px)}.cham[data-m=sad] .tear{animation:crTear 1.3s ease-in infinite}
.cham[data-m=idle] .lid,.cham[data-m=wave] .lid{animation:crBlink 4s infinite}.cham[data-m=idle] .pu{animation:crLook 6s infinite}
.cham:is([data-m=type],[data-m=write],[data-m=read],[data-m=load]) .pu{transform:translateY(7px);animation:crRead 1.8s ease-in-out infinite alternate}
.cham:is([data-m=type],[data-m=write],[data-m=read],[data-m=load]) .head{transform:translateY(5px)}
.cham:is([data-m=type],[data-m=write],[data-m=load]) .h1{animation:crTap .36s ease-in-out infinite}.cham:is([data-m=type],[data-m=write],[data-m=load]) .h2{animation:crTap .36s .18s ease-in-out infinite}
.cham[data-m=think] .pu{transform:translate(7px,-8px)}.cham[data-m=think] .head{transform:rotate(7deg)}.cham:is([data-m=think],[data-m=load]) .dots{opacity:1}.cham .dots circle{animation:crDot 1s infinite}.cham .dots circle+circle{animation-delay:.15s}.cham .dots circle:last-child{animation-delay:.3s}
.cham[data-m=wow] .pu{transform:translateY(-3px)}
.cham:is([data-m=happy],[data-m=party]) .all{animation:crJump .7s ease-in-out 3}.cham:is([data-m=happy],[data-m=party]) .spark{animation:crDot .8s infinite}
@keyframes crIn{from{opacity:0;transform:translateY(30px) scale(.7)}}@keyframes crBreath{50%{transform:scale(1.012,.985)}}@keyframes crTail{from{transform:rotate(-5deg)}to{transform:rotate(7deg)}}
@keyframes crBlink{0%,93%,100%{transform:none}96%{transform:translateY(42px)}}@keyframes crLook{0%,30%,100%{transform:none}40%,55%{transform:translate(7px,-2px)}70%,85%{transform:translate(-7px,3px)}}
@keyframes crRead{from{transform:translate(-6px,7px)}to{transform:translate(6px,7px)}}@keyframes crTap{50%{transform:translate(5px,-9px)}}
@keyframes crWave{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}@keyframes crJump{40%{transform:translateY(-22px) scale(.96,1.05)}75%{transform:scale(1.05,.94)}}
@keyframes crTear{from{transform:none;opacity:1}to{transform:translateY(55px);opacity:0}}@keyframes crDot{50%{opacity:.2}}
@media(prefers-reduced-motion:reduce){.cham,.cham *{animation:none!important;transition:none!important}}`;
document.head.append(s)})();
