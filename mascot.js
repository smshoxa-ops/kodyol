/* Пингвин FION. FionMascot(cls) возвращает SVG.
   Состояния (data-m): idle wave happy wow party sad write read think type load. */
(()=>{
window.FionMascot=(cls="")=>{
const eye=(c,x,y,i)=>`<g class="${c}"><g class="lid"><g class="dot"><ellipse class="white" cx="${x}" cy="${y}" rx="57" ry="66"/><g class="pu"><circle class="iris" cx="${x+i}" cy="${y+6}" r="31"/><circle class="white" cx="${x+i+11}" cy="${y-6}" r="11"/><circle class="white" cx="${x+i-10}" cy="${y+17}" r="5"/></g></g></g><path class="joy" d="M${x-34} ${y+14}q34-46 68 0"/></g>`;
const d=(-Math.random()*8).toFixed(2);
return `<svg class="cham ${cls}" style="--d:${d}s" viewBox="400 105 550 545" aria-hidden="true"><g class="base"><ellipse cx="672" cy="606" rx="215" ry="34"/></g><g class="all">
<g class="feet o"><path d="M530 565C505 570 495 595 514 597Q527 597 531 595C530 614 552 618 566 608C572 626 600 630 612 616Q622 602 606 596Z"/><path d="M822 555C850 550 866 578 846 581Q834 581 830 579C836 601 819 611 801 603C793 621 764 627 750 613Q738 600 752 596Z"/></g>
<g class="body">
<path class="g a2" d="M852 318C890 342 925 405 926 432C927 462 900 462 868 437Z"/>
<path class="g" d="M668 131C558 131 500 220 483 327C474 375 470 440 478 490C488 552 538 590 606 603H748C826 590 866 535 868 462C870 400 866 340 857 295C835 196 768 131 668 131Z"/>
<ellipse class="belly" cx="686" cy="486" rx="160" ry="119"/>
<path class="g a1" d="M482 328C455 345 421 405 418 438C416 475 445 483 475 466C500 452 520 432 524 411Q505 428 493 420"/>
<g class="face">
${eye("l",596,250,7)}${eye("r",768,246,-7)}
<g class="ck"><ellipse cx="548" cy="318" rx="27" ry="15"/><ellipse cx="814" cy="310" rx="25" ry="15"/></g>
<path class="jaw" d="M628 316Q688 385 748 309Z"/>
<g class="o"><ellipse cx="688" cy="307" rx="75" ry="33" transform="rotate(-3 688 307)"/><path fill="none" d="M616 313Q690 310 761 301"/></g>
<path class="tear" d="M570 300q-18 28 0 34t0-34z"/>
</g></g>
<g class="dots"><circle cx="840" cy="160" r="13"/><circle cx="880" cy="160" r="13"/><circle cx="920" cy="160" r="13"/></g>
<path class="spark" d="M450 160l12 30 30 12-30 12-12 30-12-30-30-12 30-12zM890 190l9 22 22 9-22 9-9 22-9-22-22-9 22-9zM440 540l8 19 19 8-19 8-8 19-8-19-19-8 19-8z"/>
</g></svg>`};
document.addEventListener("click",e=>{const c=e.target.closest?.(".cham");if(!c||c.busy||c.closest("#splash"))return;c.busy=1;
const old=c.getAttribute("data-m")||"idle",set=["happy","wow","wave"][Math.random()*3|0];c.setAttribute("data-m",set);
c.querySelector(".body").animate([{transform:"scale(1)"},{transform:"scale(1.07,.92)"},{transform:"scale(.97,1.04)"},{transform:"scale(1)"}],{duration:420,easing:"ease-out"});
setTimeout(()=>{if(c.getAttribute("data-m")===set)c.setAttribute("data-m",old);c.busy=0},1500)});
const s=document.createElement("style");s.textContent=`
.cham{overflow:visible;cursor:pointer;-webkit-tap-highlight-color:transparent}
.cham .g,.cham .o,.cham .belly{stroke:#0b0b0b;stroke-width:9;stroke-linejoin:round;stroke-linecap:round}
.cham .g{fill:#5e5e5e}.cham .o{fill:#fba538}.cham .belly{fill:#fff}.cham .white{fill:#fff}.cham .iris,.cham .dots{fill:#1d1d1f}.cham .base{fill:#fff;opacity:.1}.cham .dots{fill:#c4b5fd}
.cham .joy{fill:none;stroke:#0b0b0b;stroke-width:11;stroke-linecap:round}.cham .jaw{fill:#b4533a;stroke:#0b0b0b;stroke-width:8;stroke-linejoin:round}
.cham .ck{fill:#fb7185}.cham .tear{fill:#7dd3fc}.cham .spark{fill:#facc15}
.cham :is(.joy,.jaw,.ck,.tear,.dots,.spark){opacity:0;transition:opacity .3s}
.cham .all{transform-origin:672px 610px;animation:pgIn .5s cubic-bezier(.3,1.4,.5,1) backwards}
.cham .body{transform-origin:672px 605px;animation:pgBreath 3.2s ease-in-out var(--d) infinite}
.cham .face{transform-origin:682px 330px;transition:transform .45s;animation:pgHead 9s ease-in-out var(--d) infinite}
.cham .lid{transform-box:fill-box;transform-origin:center;animation:pgBlink 4.6s var(--d) infinite}.cham .pu{animation:pgLook 7s var(--d) infinite}
.cham .a1{transform-origin:490px 335px;animation:pgIdleL 7s var(--d) infinite}.cham .a2{transform-origin:860px 325px;animation:pgIdleR 7s var(--d) infinite}
.cham[data-m=wave] .a1{animation:pgWave .45s ease-in-out infinite alternate}.cham[data-m=wave] .ck{opacity:.7}
.cham:is([data-m=happy],[data-m=party]) :is(.joy,.jaw,.spark){opacity:1}.cham:is([data-m=happy],[data-m=party]) .ck{opacity:.75}.cham:is([data-m=happy],[data-m=party]) .dot{opacity:0}
.cham:is([data-m=happy],[data-m=party]) .all{animation:pgJump .75s ease-in-out infinite}
.cham:is([data-m=happy],[data-m=party]) .a1{animation:pgWave .28s ease-in-out infinite alternate}.cham:is([data-m=happy],[data-m=party]) .a2{animation:pgWaveR .28s ease-in-out infinite alternate}
.cham .spark{animation:pgDot .9s infinite}
.cham[data-m=wow] .dot{transform-box:fill-box;transform-origin:center;transform:scale(1.12)}.cham[data-m=wow] :is(.jaw,.spark){opacity:1}
.cham[data-m=sad] .face{animation:none;transform:translateY(24px) rotate(-6deg)}.cham[data-m=sad] .a1{animation:none;transform:rotate(-8deg)}
.cham[data-m=sad] .tear{animation:pgTear 1.8s ease-in infinite}.cham[data-m=sad] .a2{animation:pgPat 1.6s ease-in-out infinite}
.cham:is([data-m=type],[data-m=write],[data-m=read],[data-m=load]) .face{animation:pgRead 2s ease-in-out infinite alternate}
.cham:is([data-m=type],[data-m=write],[data-m=load]) .a1{animation:pgTap .4s ease-in-out infinite}.cham:is([data-m=type],[data-m=write],[data-m=load]) .a2{animation:pgTap .4s .2s ease-in-out infinite}
.cham[data-m=think] .face{animation:none;transform:translate(14px,-12px) rotate(7deg)}
.cham:is([data-m=think],[data-m=load]) .dots{opacity:1}.cham .dots circle{animation:pgDot 1s infinite}.cham .dots circle+circle{animation-delay:.15s}.cham .dots circle:last-child{animation-delay:.3s}
@keyframes pgIn{from{opacity:0;transform:translateY(60px) scale(.75)}}
@keyframes pgBreath{50%{transform:scale(1.015,.982)}}
@keyframes pgHead{0%,40%,100%{transform:none}46%,56%{transform:translate(16px,0) rotate(4deg)}66%,80%{transform:translate(-14px,3px) rotate(-3deg)}88%{transform:none}}
@keyframes pgBlink{0%,93%,100%{transform:none}96%{transform:scaleY(.08)}}
@keyframes pgIdleL{0%,70%,82%,100%{transform:none}73%,79%{transform:rotate(16deg)}76%{transform:rotate(4deg)}}
@keyframes pgIdleR{0%,70%,82%,100%{transform:none}73%,79%{transform:rotate(-16deg)}76%{transform:rotate(-4deg)}}
@keyframes pgWave{from{transform:rotate(45deg)}to{transform:rotate(95deg)}}
@keyframes pgWaveR{from{transform:rotate(-35deg)}to{transform:rotate(-80deg)}}
@keyframes pgJump{40%{transform:translateY(-42px) scale(.97,1.04)}75%{transform:scale(1.05,.95)}}
@keyframes pgTear{0%{opacity:0;transform:none}30%{opacity:1}100%{opacity:0;transform:translateY(80px)}}
@keyframes pgPat{50%{transform:rotate(-22deg)}}
@keyframes pgRead{from{transform:translate(-14px,18px)}to{transform:translate(14px,18px)}}
@keyframes pgTap{50%{transform:rotate(14deg)}}
@keyframes pgLook{0%,35%,100%{transform:none}42%,55%{transform:translate(13px,-3px)}68%,82%{transform:translate(-13px,4px)}}
@keyframes pgDot{50%{opacity:.25}}
@media(prefers-reduced-motion:reduce){.cham,.cham *{animation:none!important;transition:none!important}}`;
document.head.append(s)})();
