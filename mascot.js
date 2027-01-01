/* Маскот FION: сиреневый огонёк (силуэт и глаза с вырезом — как на значке приложения).
   FionMascot(cls) возвращает SVG с прозрачным фоном.
   Эмоция:  data-m="idle|wave|happy|wow|party|sad|write|read|think|type|load|sleep|love|dizzy"
   Лицо вручную: FionMascot.set(svg,{mood,eyes,mouth}); eyes/mouth = null возвращает лицо по эмоции.
   Глаза: pie joy closed big half star heart dizzy wink
   Рты:   smile grin oh frown wavy tongue cat flat talk teeth */
(()=>{
const INK="#36096b";
const pie=(x,r=1)=>{const a=18*r,b=26*r,dx=a*.94,dy=b*.34;return `<path class="fm-ink" d="M${x-dx} ${142-dy}A${a} ${b} 0 1 1 ${x-dx} ${142+dy}L${x-a*.15} 142Z"/><circle class="fm-w" cx="${x+a*.35}" cy="${142-b*.5}" r="${4.5*r}"/>`};
const ln=d=>`<path class="fm-line" d="${d}"/>`,both=f=>f(116)+f(184);
const EYES={
 pie:both(x=>pie(x)),
 joy:both(x=>ln(`M${x-20} 150Q${x} 118 ${x+20} 150`)),
 closed:both(x=>ln(`M${x-19} 140Q${x} 158 ${x+19} 140`)),
 big:both(x=>`<ellipse class="fm-w fm-st" cx="${x}" cy="140" rx="27" ry="33"/><circle class="fm-ink" cx="${x}" cy="144" r="14"/><circle class="fm-w" cx="${x+5}" cy="138" r="4.5"/>`),
 half:both(x=>`<path class="fm-ink" d="M${x-20} 140H${x+20}C${x+20} 176 ${x-20} 176 ${x-20} 140Z"/>`+ln(`M${x-23} 139H${x+23}`)),
 star:both(x=>`<path class="fm-gold fm-st" d="M${x} 112l9 19 21 3-15 15 4 21-19-10-19 10 4-21-15-15 21-3z"/>`),
 heart:both(x=>`<path class="fm-pink" d="M${x} 170C${x-45} 142 ${x-18} 104 ${x} 128C${x+18} 104 ${x+45} 142 ${x} 170Z"/>`),
 dizzy:both(x=>ln(`M${x-15} 127l30 30M${x+15} 127l-30 30`)),
 wink:pie(116)+ln("M164 148Q184 124 204 148")
};
const MOUTHS={
 smile:ln("M127 188Q150 208 173 188"),
 grin:`<path class="fm-ink fm-st" d="M116 184Q150 196 184 184C182 232 118 232 116 184Z"/><path class="fm-pink" d="M130 213C140 198 160 198 170 213C160 224 140 224 130 213Z"/><path class="fm-w" d="M136 189h28v7q-14 5-28 0z"/>`,
 oh:`<ellipse class="fm-ink" cx="150" cy="200" rx="13" ry="17"/><ellipse class="fm-pink" cx="150" cy="209" rx="7" ry="5"/>`,
 frown:ln("M128 205Q150 184 172 205"),
 wavy:ln("M122 198q9-11 19 0t19 0t19 0"),
 tongue:`<path class="fm-pink fm-st" d="M148 195v12c0 17 25 17 25 0v-15"/>`+ln("M122 188Q150 204 180 186"),
 cat:ln("M126 188q12 17 24 0q12 17 24 0"),
 flat:ln("M134 197Q150 193 170 192"),
 talk:`<g class="fm-chat"><ellipse class="fm-ink" cx="150" cy="198" rx="17" ry="13"/><ellipse class="fm-pink" cx="150" cy="205" rx="9" ry="4.5"/></g>`,
 teeth:`<rect class="fm-w fm-st" x="118" y="184" width="64" height="28" rx="13"/><path class="fm-thin" d="M119 198h62M139 185v26M161 185v26"/>`
};
const MOODS={idle:["pie","smile"],wave:["wink","grin"],happy:["joy","grin"],wow:["big","oh"],party:["star","grin"],sad:["pie","frown"],write:["pie","tongue"],read:["pie","flat"],think:["half","flat"],type:["pie","talk"],load:["pie","cat"],sleep:["closed","oh"],love:["heart","cat"],dizzy:["dizzy","wavy"]};
const layers=(o,c,p)=>Object.entries(o).map(([k,v])=>`<g class="fm-${c} fm-${p}-${k}">${v}</g>`).join("");
const BODY="M48 88C46 74 58 70 68 80L88 100C98 108 106 102 109 90L124 34C128 18 144 16 152 30L182 78C188 88 198 86 200 76L204 50C206 34 220 32 230 46C252 76 266 112 266 146C266 204 216 234 150 234S36 204 36 146C36 122 46 108 48 88Z";
let n=0;
const make=(cls="")=>{const id="fmg"+(++n),d=(-Math.random()*8).toFixed(2);
return `<svg class="fm ${cls}" style="--d:${d}s" viewBox="0 0 300 260" aria-hidden="true"><defs>
<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef0ff"/><stop offset=".55" stop-color="#cfd0ff"/><stop offset="1" stop-color="#989cf6"/></linearGradient>
<radialGradient id="${id}a"><stop offset=".35" stop-color="#b65cff" stop-opacity=".55"/><stop offset="1" stop-color="#b65cff" stop-opacity="0"/></radialGradient></defs>
<ellipse class="fm-base" cx="150" cy="248" rx="80" ry="9"/><circle class="fm-aura" cx="150" cy="140" r="142" fill="url(#${id}a)"/>
<g class="fm-all"><g class="fm-body">
<path class="fm-skin" fill="url(#${id})" d="${BODY}"/><path class="fm-shine" d="M62 150C62 128 70 116 78 108"/>
<g class="fm-face"><g class="fm-look"><g class="fm-drift">
<g class="fm-brows">${ln("M94 108L132 96")+ln("M168 96L206 108")}</g>
<g class="fm-lid">${layers(EYES,"E","e")}</g></g></g>
<g class="fm-cheek"><ellipse cx="80" cy="180" rx="15" ry="9"/><ellipse cx="220" cy="180" rx="15" ry="9"/></g>
<g class="fm-mouth">${layers(MOUTHS,"M","m")}</g>
<path class="fm-tear" d="M96 168q-15 23 0 28t0-28z"/></g></g>
<g class="fm-hand fm-hl"><ellipse class="fm-skin" fill="url(#${id})" cx="34" cy="186" rx="17" ry="20"/></g>
<g class="fm-hand fm-hr"><ellipse class="fm-skin" fill="url(#${id})" cx="266" cy="186" rx="17" ry="20"/></g></g>
<g class="fm-dots"><circle cx="246" cy="34" r="6"/><circle cx="264" cy="23" r="8"/><circle cx="286" cy="10" r="10"/></g>
<g class="fm-zzz"><text x="236" y="56" font-size="30">z</text><text x="256" y="36" font-size="36">z</text><text x="278" y="14" font-size="42">z</text></g>
<g class="fm-spark"><path d="M22 42l6 15 15 6-15 6-6 15-6-15-15-6 15-6z"/><path d="M276 74l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/><path d="M92 0l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/></g></svg>`};

/* Смена лица и эмоции из кода */
make.set=(el,{mood,eyes,mouth}={})=>{if(!el)return;if(mood)el.setAttribute("data-m",mood);
 for(const [a,v] of [["data-eyes",eyes],["data-mouth",mouth]])if(v!==undefined)v?el.setAttribute(a,v):el.removeAttribute(a)};
window.FionMascot=make;

/* Реакции на действия пользователя */
const all=()=>document.querySelectorAll("svg.fm"),calm=matchMedia("(prefers-reduced-motion:reduce)");
const resting=c=>{const m=c.getAttribute("data-m");return !m||m==="idle"};
const react=(c,mood,ms)=>{clearTimeout(c.tm);if(!c.busy)c.old=c.getAttribute("data-m")||"idle";c.busy=mood;c.setAttribute("data-m",mood);
 c.tm=setTimeout(()=>{if(c.getAttribute("data-m")===mood)c.setAttribute("data-m",c.old);c.busy=0},ms)};
let last=Date.now(),px=0,py=0,wait=0,lookTm;
const look=()=>{wait=0;all().forEach(c=>{const r=c.getBoundingClientRect();if(!r.width)return;
 const dx=px-(r.left+r.width/2),dy=py-(r.top+r.height/2),h=Math.hypot(dx,dy)||1,k=Math.min(1,h/140);
 c.classList.add("fm-seek");c.style.setProperty("--lx",(dx/h*k*11).toFixed(1)+"px");c.style.setProperty("--ly",(dy/h*k*8).toFixed(1)+"px")});
 clearTimeout(lookTm);lookTm=setTimeout(()=>all().forEach(c=>{c.classList.remove("fm-seek");c.style.removeProperty("--lx");c.style.removeProperty("--ly")}),2500)};
const wake=()=>{last=Date.now();all().forEach(c=>{if(c.asleep){c.asleep=0;if(c.getAttribute("data-m")==="sleep"){c.setAttribute("data-m","idle");react(c,"wow",900)}}})};
const point=e=>{wake();px=e.clientX;py=e.clientY;if(!wait&&!calm.matches)wait=requestAnimationFrame(look)};
document.addEventListener("pointermove",point,{passive:true});document.addEventListener("pointerdown",point,{passive:true});
document.addEventListener("keydown",wake);document.addEventListener("scroll",wake,{passive:true,capture:true});
/* печатаете в поле — маскот смотрит туда */
document.addEventListener("input",e=>{const r=e.target.getBoundingClientRect?.();if(!r)return;px=r.left+r.width/2;py=r.top+r.height/2;if(!wait&&!calm.matches)wait=requestAnimationFrame(look)},true);
/* нажатие: прыжок и новая эмоция; 5 быстрых нажатий — кружится голова */
document.addEventListener("click",e=>{const c=e.target.closest?.("svg.fm");if(!c||c.closest("#splash"))return;
 const now=Date.now();c.taps=now-(c.tapAt||0)<600?(c.taps||0)+1:1;c.tapAt=now;
 if(!calm.matches)c.querySelector(".fm-body").animate([{transform:"scale(1)"},{transform:"scale(1.16,.8)",offset:.18},{transform:"translateY(-26px) scale(.9,1.12)",offset:.42},{transform:"scale(1.1,.9)",offset:.66},{transform:"scale(1)"}],{duration:650,easing:"ease-in-out",composite:"add"});
 if(c.closest(".kd-mas"))return; /* там эмоцией управляет само приложение */
 react(c,c.taps>=5?"dizzy":["happy","wow","wave","love","party"][Math.random()*5|0],1600)});
/* живая мимика в покое и сон после 40 секунд без действий */
setInterval(()=>{if(document.hidden)return;const idle=Date.now()-last>40000;
 all().forEach(c=>{if(!resting(c)||c.closest("#splash"))return;
  if(idle){c.asleep=1;c.setAttribute("data-m","sleep")}
  else if(!c.dataset.fx&&Math.random()<.5){c.dataset.fx=["wink","joy","tongue","cat","oh"][Math.random()*5|0];setTimeout(()=>delete c.dataset.fx,1300)}})},4000);

const on=(s,e,m)=>`${s} .fm-e-${e},${s} .fm-m-${m}{opacity:1;transform:none}`;
const face=Object.entries(MOODS).map(([k,[e,m]])=>on(`.fm[data-m=${k}]`,e,m)).join("")+on(".fm:not([data-m])","pie","smile");
const REST=":is(:not([data-m]),[data-m=idle])";
const fx=(k,part,show)=>`.fm[data-fx=${k}]${REST} .fm-${part}{opacity:0}.fm[data-fx=${k}]${REST} .fm-${show}{opacity:1;transform:none}`;
const manual=(attr,cls,p,o)=>`.fm[${attr}] .fm-${cls}.fm-${cls}{opacity:0}`+Object.keys(o).map(k=>`.fm[${attr}=${k}] .fm-${p}-${k}.fm-${cls}{opacity:1;transform:none}`).join("");
const is=(...m)=>`.fm:is(${m.map(x=>`[data-m=${x}]`)})`;
const s=document.createElement("style");s.textContent=`
.fm{overflow:visible;cursor:pointer;-webkit-tap-highlight-color:transparent}
.fm .fm-skin{stroke:#4c1d95;stroke-width:6;stroke-linejoin:round}.fm .fm-shine{fill:none;stroke:#fff;stroke-width:10;stroke-linecap:round;opacity:.75}
.fm .fm-ink{fill:${INK}}.fm .fm-w{fill:#fff}.fm .fm-pink{fill:#ff6fa5}.fm .fm-gold{fill:#ffd43b}.fm .fm-st{stroke:${INK};stroke-width:6;stroke-linejoin:round}
.fm .fm-line{fill:none;stroke:${INK};stroke-width:8;stroke-linecap:round;stroke-linejoin:round}.fm .fm-thin{fill:none;stroke:${INK};stroke-width:3.5}
.fm .fm-cheek{fill:#f472b6;opacity:.45;transition:opacity .3s}.fm .fm-tear{fill:#60c8ff}.fm .fm-spark{fill:#ffd43b}.fm .fm-dots,.fm .fm-zzz{fill:#c4a6ff;font-family:system-ui,sans-serif;font-weight:900}.fm .fm-base{fill:#000;opacity:.2;transform-origin:150px 248px}
.fm :is(.fm-E,.fm-M){opacity:0;transform:scale(.55);transform-box:fill-box;transform-origin:center;transition:opacity .2s,transform .4s cubic-bezier(.3,1.8,.5,1)}
.fm :is(.fm-brows,.fm-tear,.fm-spark,.fm-dots,.fm-zzz,.fm-hand){opacity:0;transition:opacity .3s}
${face}
${fx("wink","e-pie","e-wink")}${fx("joy","e-pie","e-joy")}${fx("tongue","m-smile","m-tongue")}${fx("cat","m-smile","m-cat")}${fx("oh","m-smile","m-oh")}
${manual("data-eyes","E","e",EYES)}${manual("data-mouth","M","m",MOUTHS)}
.fm .fm-look{transform:translate(var(--lx,0px),var(--ly,0px));transition:transform .18s ease-out}
.fm .fm-drift{animation:fmLook 9s ease-in-out var(--d) infinite}.fm.fm-seek .fm-drift,.fm[data-m=sleep] .fm-drift{animation:none}
.fm .fm-lid{transform-box:fill-box;transform-origin:center;animation:fmBlink 4.6s var(--d) infinite}
.fm .fm-all{transform-origin:150px 240px;animation:fmIn .8s cubic-bezier(.3,1.3,.5,1) backwards}
.fm .fm-body{transform-origin:150px 234px;animation:fmFlame 3s ease-in-out var(--d) infinite}
.fm .fm-aura{transform-origin:150px 140px;animation:fmAura 3s ease-in-out var(--d) infinite}
.fm .fm-face{transition:transform .5s cubic-bezier(.3,1.6,.5,1)}.fm .fm-hand{transform-box:fill-box;transform-origin:center}
.fm .fm-chat{transform-box:fill-box;transform-origin:center;animation:fmTalk .42s ease-in-out infinite alternate}
${is("happy","party","love")} .fm-cheek{opacity:.85}${is("happy","party","love")} .fm-spark{opacity:1}
${is("happy","party")} .fm-all{animation:fmJump 1.1s ease-in-out infinite}${is("happy","party")} .fm-base{animation:fmShade 1.1s ease-in-out infinite}
${is("happy","party","wave")} .fm-hand{opacity:1}${is("happy","party")} .fm-hand{animation:fmCheer .55s ease-in-out infinite alternate}
.fm[data-m=wave] .fm-hr{transform-origin:50% 100%;animation:fmWave .6s ease-in-out infinite alternate}.fm[data-m=wave] .fm-all{animation:fmSway 1.3s ease-in-out infinite}
.fm[data-m=love] .fm-all{animation:fmBeat .9s ease-in-out infinite}.fm[data-m=love] .fm-spark{fill:#ff6fa5}
.fm .fm-spark path{transform-box:fill-box;transform-origin:center;animation:fmStar 1.1s ease-in-out infinite}.fm .fm-spark path+path{animation-delay:.35s}.fm .fm-spark path:last-child{animation-delay:.7s}
.fm[data-m=wow] .fm-all{animation:fmPop .7s cubic-bezier(.3,1.7,.5,1) both}.fm[data-m=wow] .fm-spark{opacity:1}
.fm[data-m=sad] :is(.fm-brows,.fm-tear){opacity:1}.fm[data-m=sad] .fm-face{transform:translateY(7px)}.fm[data-m=sad] .fm-body{animation:fmSad 2.8s ease-in-out infinite}.fm[data-m=sad] .fm-tear{animation:fmTear 1.9s ease-in infinite}
${is("type","write","read","load")} .fm-drift{animation:fmRead 1.8s ease-in-out infinite alternate}
.fm[data-m=think] .fm-drift{animation:none;transform:translate(9px,-10px)}.fm[data-m=think] .fm-face{transform:translate(6px,-3px)}
${is("think","load")} .fm-dots{opacity:1}.fm .fm-dots circle{animation:fmDot 1.1s infinite}.fm .fm-dots circle+circle{animation-delay:.18s}.fm .fm-dots circle:last-child{animation-delay:.36s}
.fm[data-m=sleep] .fm-zzz{opacity:1}.fm .fm-zzz text{animation:fmZ 2.4s ease-in-out infinite}.fm .fm-zzz text+text{animation-delay:.5s}.fm .fm-zzz text:last-child{animation-delay:1s}
.fm[data-m=sleep] .fm-body{animation-duration:4.5s}.fm[data-m=dizzy] .fm-all{animation:fmSway .7s ease-in-out infinite}
@keyframes fmIn{0%{opacity:0;transform:translateY(70px) scale(.5,.7)}55%{opacity:1;transform:translateY(-16px) scale(.94,1.08)}78%{transform:scale(1.07,.93)}}
@keyframes fmFlame{25%{transform:scale(.985,1.025) skewX(1.2deg)}50%{transform:scale(1.02,.975)}75%{transform:scale(.99,1.02) skewX(-1.2deg)}}
@keyframes fmAura{50%{transform:scale(1.08);opacity:.65}}
@keyframes fmBlink{0%,91%,97%,100%{transform:none}94%{transform:scaleY(.08)}}
@keyframes fmLook{0%,35%,100%{transform:none}40%,56%{transform:translate(8px,-3px)}66%,82%{transform:translate(-8px,2px)}}
@keyframes fmTalk{from{transform:scaleY(.3)}to{transform:scaleY(1.1)}}
@keyframes fmJump{0%,100%{transform:none}16%{transform:scale(1.12,.84)}42%,55%{transform:translateY(-36px) scale(.93,1.08)}76%{transform:scale(1.1,.88)}}
@keyframes fmShade{42%,55%{transform:scale(.65)}}@keyframes fmStar{0%,100%{transform:scale(.3) rotate(0)}50%{transform:scale(1.15) rotate(45deg)}}
@keyframes fmCheer{to{transform:translateY(-22px)}}@keyframes fmWave{from{transform:translate(2px,-46px) rotate(-22deg)}to{transform:translate(12px,-52px) rotate(28deg)}}
@keyframes fmSway{25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}@keyframes fmBeat{30%{transform:scale(1.08)}60%{transform:scale(.98)}}
@keyframes fmPop{25%{transform:scale(1.14,.84)}55%{transform:translateY(-22px) scale(.92,1.12)}}
@keyframes fmSad{0%,100%{transform:scale(1.03,.93)}50%{transform:scale(1.05,.9)}}
@keyframes fmTear{0%{opacity:0;transform:none}25%{opacity:1}100%{opacity:0;transform:translateY(48px)}}
@keyframes fmRead{from{transform:translate(-9px,8px)}to{transform:translate(9px,8px)}}@keyframes fmDot{50%{opacity:.2;transform:translateY(5px)}}
@keyframes fmZ{0%,100%{opacity:.15;transform:translateY(6px)}50%{opacity:1;transform:translateY(-4px)}}
@media(prefers-reduced-motion:reduce){.fm,.fm *{animation:none!important;transition:none!important}}`;
document.head.append(s)})();
