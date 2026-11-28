/* Robot art shared with Robot Memory Quest */
/* ============ ART ============ */
function eyes(x,y,s,gap){
  const e=[x-gap,x+gap];
  return `<g class="eo">${e.map(ex=>`<ellipse cx="${ex}" cy="${y}" rx="${4*s}" ry="${5.5*s}" fill="#1b1340"/><circle cx="${ex+1.4*s}" cy="${y-2.3*s}" r="${1.7*s}" fill="#fff"/><circle cx="${ex-1.5*s}" cy="${y+2.2*s}" r="${.8*s}" fill="#fff"/>`).join('')}</g>
  <g class="ec">${e.map(ex=>`<path d="M${ex-4*s} ${y} q${4*s} ${3.2*s} ${8*s} 0" stroke="#1b1340" stroke-width="${1.6*s}" fill="none" stroke-linecap="round"/>`).join('')}<text x="${x+gap+8*s}" y="${y-6*s}" font-size="${8*s}" fill="#9be7ff" font-family="Mochiy Pop One">z</text></g>
  ${e.map(ex=>`<ellipse cx="${ex}" cy="${y+7*s}" rx="${3.5*s}" ry="${1.6*s}" fill="#ff8fb1" opacity=".6"/>`).join('')}`;
}
const ART={
eagle:()=>{const u='g'+(UID++);return `<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="gd${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset=".5" stop-color="#f2b31b"/><stop offset="1" stop-color="#b9780a"/></linearGradient></defs>
<g stroke="#9aa0b8" stroke-width="5" stroke-linecap="round"><line x1="58" y1="95" x2="25" y2="148"/><line x1="142" y1="95" x2="175" y2="148"/><line x1="82" y1="110" x2="72" y2="152"/><line x1="118" y1="110" x2="128" y2="152"/></g>
<g fill="#c9cde0"><ellipse cx="25" cy="150" rx="13" ry="4"/><ellipse cx="175" cy="150" rx="13" ry="4"/><ellipse cx="72" cy="154" rx="11" ry="3.5"/><ellipse cx="128" cy="154" rx="11" ry="3.5"/></g>
<g stroke="#d6d9ea" stroke-width="2"><line x1="40" y1="118" x2="50" y2="124"/><line x1="36" y1="126" x2="46" y2="132"/><line x1="32" y1="134" x2="42" y2="140"/></g>
<rect x="62" y="40" width="76" height="10" rx="3" fill="#8b90a8"/>
<polygon points="55,50 145,50 162,66 162,102 145,118 55,118 38,102 38,66" fill="url(#gd${u})" stroke="#a36c05" stroke-width="3"/>
<path d="M48 70 l20 10 M120 60 l25 14 M60 105 l30 -6 M130 100 l20 -8" stroke="#fff4b8" stroke-width="2" opacity=".7"/>
<rect x="146" y="104" width="16" height="10" rx="2" fill="#e8ebf5" stroke="#8b90a8"/>
${eyes(100,82,1.7,18)}
<path d="M93 98 q7 6 14 0" stroke="#1b1340" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<g transform="translate(176 128) rotate(-12)"><rect x="-10" y="-7" width="20" height="13" fill="#c0c6dc" stroke="#6a7090"/><g fill="#6a7090"><circle cx="-5" cy="-2" r="2"/><circle cx="0" cy="-2" r="2"/><circle cx="5" cy="-2" r="2"/><circle cx="-5" cy="3" r="2"/><circle cx="0" cy="3" r="2"/><circle cx="5" cy="3" r="2"/></g></g></svg>`},
lrv:()=>`<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
<line x1="42" y1="80" x2="42" y2="34" stroke="#9aa0b8" stroke-width="3"/>
<path d="M18 36 Q42 14 66 36 Z" fill="#e8ebf5" stroke="#8b90a8" stroke-width="2"/>
<rect x="72" y="52" width="22" height="30" rx="5" fill="#5b6fa8"/><rect x="104" y="52" width="22" height="30" rx="5" fill="#5b6fa8"/>
<rect x="26" y="80" width="150" height="20" rx="7" fill="#d4d7e3" stroke="#8b90a8" stroke-width="2"/>
<rect x="134" y="56" width="34" height="26" rx="6" fill="#eef0f8" stroke="#8b90a8" stroke-width="2"/>
${eyes(151,68,1.2,8)}
<path d="M22 108 q26 -30 52 0" fill="none" stroke="#f2b31b" stroke-width="7" stroke-linecap="round"/>
<path d="M126 108 q26 -30 52 0" fill="none" stroke="#f2b31b" stroke-width="7" stroke-linecap="round"/>
${[48,152].map(cx=>`<circle cx="${cx}" cy="116" r="22" fill="#5d6075"/><circle cx="${cx}" cy="116" r="19" fill="none" stroke="#b9bccc" stroke-width="2" stroke-dasharray="3 3"/><circle cx="${cx}" cy="116" r="12" fill="none" stroke="#b9bccc" stroke-width="1.5" stroke-dasharray="2 3"/><circle cx="${cx}" cy="116" r="5" fill="#c9cde0"/>`).join('')}
</svg>`,
sojourner:()=>`<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
<line x1="134" y1="58" x2="134" y2="30" stroke="#9aa0b8" stroke-width="3"/><circle cx="134" cy="28" r="5" fill="#ff5fa2"/>
<rect x="48" y="54" width="104" height="16" rx="3" fill="#2b3b8f" stroke="#1a2460" stroke-width="2"/>
<g stroke="#6f86ff" stroke-width="1">${[62,76,90,104,118,132].map(x=>`<line x1="${x}" y1="55" x2="${x}" y2="69"/>`).join('')}<line x1="49" y1="62" x2="151" y2="62"/></g>
<rect x="56" y="70" width="88" height="34" rx="6" fill="#e3e5ee" stroke="#8b90a8" stroke-width="2"/>
${eyes(100,86,1.4,15)}
<path d="M94 97 q6 5 12 0" stroke="#1b1340" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<g stroke="#8b90a8" stroke-width="4" fill="none" stroke-linecap="round"><path d="M60 100 L52 120 M60 100 L100 120 M140 100 L148 120 M140 100 L100 120"/></g>
${[52,100,148].map(cx=>`<circle cx="${cx}" cy="126" r="13" fill="#4f5266"/><circle cx="${cx}" cy="126" r="6" fill="#b9bccc"/><g stroke="#2e3040" stroke-width="2">${[0,60,120].map(a=>`<line x1="${cx+13*Math.cos(a*Math.PI/180)}" y1="${126+13*Math.sin(a*Math.PI/180)}" x2="${cx-13*Math.cos(a*Math.PI/180)}" y2="${126-13*Math.sin(a*Math.PI/180)}" opacity=".35"/>`).join('')}</g>`).join('')}
</svg>`,
oppy:()=>`<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
<line x1="120" y1="78" x2="120" y2="32" stroke="#c9cde0" stroke-width="5"/>
<rect x="98" y="8" width="44" height="26" rx="7" fill="#eef0f8" stroke="#8b90a8" stroke-width="2"/>
${eyes(120,20,1.3,10)}
<path d="M10 76 L60 64 L140 64 L190 76 L140 86 L60 86 Z" fill="#2b3b8f" stroke="#1a2460" stroke-width="2"/>
<g stroke="#6f86ff" stroke-width="1">${[30,50,70,90,110,130,150,170].map(x=>`<line x1="${x}" y1="66" x2="${x}" y2="85"/>`).join('')}</g>
<rect x="62" y="86" width="76" height="22" rx="5" fill="#e3e5ee" stroke="#8b90a8" stroke-width="2"/>
<ellipse cx="75" cy="60" rx="10" ry="4" fill="#d4d7e3" stroke="#8b90a8"/><line x1="75" y1="60" x2="75" y2="66" stroke="#8b90a8" stroke-width="2"/>
<g stroke="#8b90a8" stroke-width="4" fill="none" stroke-linecap="round"><path d="M66 104 L50 128 M66 104 L100 128 M134 104 L150 128 M134 104 L100 128"/></g>
${[50,100,150].map(cx=>`<circle cx="${cx}" cy="134" r="12" fill="#4f5266"/><circle cx="${cx}" cy="134" r="5" fill="#b9bccc"/>`).join('')}
</svg>`,
voyager:()=>`<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
<line x1="118" y1="112" x2="198" y2="158" stroke="#c9cde0" stroke-width="2"/>
<line x1="84" y1="114" x2="22" y2="146" stroke="#9aa0b8" stroke-width="4"/>
<g fill="#7a7f99">${[0,1,2].map(i=>`<rect x="${26+i*13}" y="${136-i*7}" width="10" height="9" rx="2" transform="rotate(-27 ${31+i*13} ${140-i*7})"/>`).join('')}</g>
<line x1="80" y1="108" x2="40" y2="92" stroke="#9aa0b8" stroke-width="3"/><rect x="26" y="84" width="18" height="12" rx="3" fill="#d4d7e3" stroke="#8b90a8"/>
<polygon points="84,100 116,100 124,110 116,122 84,122 76,110" fill="#8b90a8" stroke="#5d6075" stroke-width="2"/>
<circle cx="100" cy="111" r="8" fill="#f2b31b" stroke="#a36c05" stroke-width="1.5"/><circle cx="100" cy="111" r="2" fill="#a36c05"/>
<circle cx="100" cy="54" r="50" fill="#fbfbff" stroke="#b9bccc" stroke-width="3"/>
<circle cx="100" cy="54" r="36" fill="none" stroke="#e3e5ee" stroke-width="2"/>
${eyes(100,52,1.9,19)}
<path d="M92 70 q8 7 16 0" stroke="#1b1340" stroke-width="2.6" fill="none" stroke-linecap="round"/>
</svg>`,
pioneer:()=>`<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg">
<line x1="110" y1="110" x2="196" y2="80" stroke="#c9cde0" stroke-width="2"/><circle cx="196" cy="80" r="3" fill="#c9cde0"/>
<line x1="88" y1="112" x2="30" y2="150" stroke="#9aa0b8" stroke-width="4"/><line x1="112" y1="112" x2="170" y2="150" stroke="#9aa0b8" stroke-width="4"/>
<rect x="18" y="146" width="22" height="10" rx="4" fill="#7a7f99" transform="rotate(-33 29 151)"/><rect x="160" y="146" width="22" height="10" rx="4" fill="#7a7f99" transform="rotate(33 171 151)"/>
<polygon points="86,96 114,96 122,108 114,120 86,120 78,108" fill="#8b90a8" stroke="#5d6075" stroke-width="2"/>
<rect x="88" y="102" width="12" height="9" fill="#f2b31b" stroke="#a36c05"/>
<circle cx="100" cy="52" r="44" fill="#fbfbff" stroke="#b9bccc" stroke-width="3"/>
<line x1="100" y1="10" x2="100" y2="2" stroke="#9aa0b8" stroke-width="3"/>
${eyes(100,50,1.7,16)}
<path d="M93 66 q7 6 14 0" stroke="#1b1340" stroke-width="2.4" fill="none" stroke-linecap="round"/>
</svg>`,
bip:()=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
<line x1="50" y1="18" x2="50" y2="6" stroke="#b9acf0" stroke-width="3"/><path d="M50 9 c-4 -6 -10 0 0 6 c10 -6 4 -12 0 -6z" fill="#ff5fa2"/>
<ellipse cx="14" cy="52" rx="6" ry="12" fill="#5ee7ff"/><ellipse cx="86" cy="52" rx="6" ry="12" fill="#5ee7ff"/>
<circle cx="50" cy="54" r="36" fill="#fff" stroke="#c9c2ff" stroke-width="3"/>
<rect x="24" y="36" width="52" height="34" rx="15" fill="#241a7a"/>
<path d="M33 56 l6 -7 l6 7 M55 56 l6 -7 l6 7" stroke="#5ee7ff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<ellipse cx="34" cy="80" rx="5" ry="2.5" fill="#ff8fb1" opacity=".7"/><ellipse cx="66" cy="80" rx="5" ry="2.5" fill="#ff8fb1" opacity=".7"/>
<ellipse cx="50" cy="92" rx="14" ry="3" fill="#5ee7ff" opacity=".5"/></svg>`
};
let UID=0;
function miraSVG(mood='happy'){const u='m'+(UID++);
  const eye=(cx,cy)=>`<ellipse cx="${cx}" cy="${cy}" rx="16" ry="20" fill="#fff"/>
   <ellipse cx="${cx}" cy="${cy+2}" rx="13" ry="18" fill="url(#iris${u})"/>
   <ellipse cx="${cx}" cy="${cy+4}" rx="5.5" ry="7.5" fill="#1a1050"/>
   <circle cx="${cx+5}" cy="${cy-7}" r="${mood==='wow'?6.5:5}" fill="#fff"/><circle cx="${cx-5}" cy="${cy+9}" r="2.5" fill="#fff"/>
   ${mood==='wow'?`<path d="M${cx-6} ${cy-2} l2 4 l4 1 l-4 1 l-2 4 l-2 -4 l-4 -1 l4 -1z" fill="#fff"/>`:''}
   <path d="M${cx-19} ${cy-9} Q${cx} ${cy-28} ${cx+19} ${cy-11}" stroke="#2a1a5e" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const brows = mood==='sad'
    ? `<path d="M72 92 L96 98 M148 92 L124 98" stroke="#4b2fc9" stroke-width="3" stroke-linecap="round"/>`
    : `<path d="M70 94 Q84 86 98 92 M122 92 Q136 86 150 94" stroke="#4b2fc9" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const mouth = mood==='wow' ? `<ellipse cx="110" cy="162" rx="7" ry="9" fill="#c43e5a"/><ellipse cx="110" cy="166" rx="4" ry="3" fill="#ff8fa8"/>`
    : mood==='sad' ? `<path d="M100 165 Q110 157 120 165" stroke="#c43e5a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M74 140 q-4 8 0 12 q4 -4 0 -12z" fill="#7fd6ff"/>`
    : `<path d="M98 157 Q110 172 122 157 Q110 162 98 157Z" fill="#e0566f" stroke="#c43e5a" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 220 300" xmlns="http://www.w3.org/2000/svg">
  <defs><radialGradient id="iris${u}" cx=".5" cy=".65" r=".7"><stop offset="0" stop-color="#b8f1ff"/><stop offset=".45" stop-color="#3a8cff"/><stop offset="1" stop-color="#241a7a"/></radialGradient>
  <linearGradient id="hair${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a48bff"/><stop offset="1" stop-color="#4b2fc9"/></linearGradient></defs>
  <path d="M30 120 C18 40 70 8 110 10 C160 8 208 45 192 125 C202 175 194 230 176 262 L44 262 C24 225 20 170 30 120Z" fill="url(#hair${u})"/>
  <path d="M45 300 C45 240 75 222 110 222 C145 222 175 240 175 300Z" fill="#fff" stroke="#c9c2ff" stroke-width="3"/>
  <path d="M60 262 C70 250 85 246 95 246 L95 300 L58 300Z" fill="#5ee7ff" opacity=".5"/>
  <rect x="98" y="178" width="24" height="46" fill="#ffd9c7"/>
  <path d="M82 226 L110 246 L138 226" stroke="#ff5fa2" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M110 262 l4 9 l10 1 l-8 6 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -6 l10 -1z" fill="#ffd447"/>
  <path d="M50 105 C50 60 80 45 110 45 C140 45 170 60 170 105 C170 152 140 186 110 189 C80 186 50 152 50 105Z" fill="#ffe4d6"/>
  ${eye(84,124)}${eye(136,124)}
  ${brows}
  <ellipse cx="70" cy="150" rx="11" ry="5" fill="#ff8fb1" opacity=".55"/><ellipse cx="150" cy="150" rx="11" ry="5" fill="#ff8fb1" opacity=".55"/>
  <path d="M64 148 l4 -4 M70 149 l4 -4 M146 148 l4 -4 M152 149 l4 -4" stroke="#ff6f9a" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M108 142 l2 3" stroke="#e7a58f" stroke-width="2" stroke-linecap="round"/>
  ${mouth}
  <path d="M44 112 C38 55 74 24 110 24 C150 24 184 55 176 114 L164 80 L152 102 L141 70 L126 98 L112 62 L98 98 L84 68 L72 102 L60 80Z" fill="url(#hair${u})"/>
  <path d="M50 98 C38 140 44 180 56 214 C64 180 64 140 62 108Z" fill="url(#hair${u})"/>
  <path d="M170 98 C182 140 176 180 164 214 C156 180 156 140 158 108Z" fill="url(#hair${u})"/>
  <path d="M110 26 C102 2 128 -4 134 8 C122 5 115 14 110 26Z" fill="url(#hair${u})"/>
  <path d="M90 40 Q110 30 130 40" stroke="#d7cbff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/>
  <path d="M152 52 l5 10 l11 1 l-8 7 l3 11 l-11 -6 l-10 6 l3 -11 l-8 -7 l11 -1z" fill="#ffd447" stroke="#e0a800" stroke-width="1.5"/>
  </svg>`;
}


/* =========================================================
   SPACE ARCHIVE — Kid-friendly features
   ========================================================= */
(function(){
const $=id=>document.getElementById(id);
const BASE=location.pathname.includes('/pages/')?'':'pages/';
let actx=null, readAloud=false;
function beep(f=660,d=.1,type='triangle',vol=.06){
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.value=f;
    g.gain.setValueAtTime(vol,actx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+d);
    o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+d);}catch(e){}
}
function chime(){[784,988,1319].forEach((f,i)=>setTimeout(()=>beep(f,.16),i*90))}
function speak(t){if(!readAloud)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/[✦✧★☆]/g,''));u.rate=.95;u.pitch=1.15;speechSynthesis.speak(u)}catch(e){}}
function confetti(n=40){const em=['✦','✧','⭐','💖','🚀','✨'];for(let i=0;i<n;i++){const s=document.createElement('span');s.className='sa-confetti';s.textContent=em[i%em.length];
  s.style.left=Math.random()*100+'vw';s.style.animationDuration=(2+Math.random()*2)+'s';s.style.animationDelay=Math.random()*.5+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),5000)}}
function typeInto(el,text,speed=24){clearInterval(el._t);let n=0;el.textContent='';el._t=setInterval(()=>{n+=2;el.textContent=text.slice(0,n);if(n>=text.length)clearInterval(el._t)},speed)}
function setReadBtns(){document.querySelectorAll('[data-sa-read]').forEach(b=>b.textContent=`🔊 Read to me: ${readAloud?'ON':'OFF'}`)}
document.querySelectorAll('[data-sa-read]').forEach(b=>b.addEventListener('click',()=>{readAloud=!readAloud;setReadBtns();beep(readAloud?880:440);if(readAloud)speak('Okay! I will read to you.');else try{speechSynthesis.cancel()}catch(e){}}));

/* ---------- 1. Space guides greeting ---------- */
const GREET=[
  "Hi, Little Space Explorer! I'm Captain Mira, and this is my robot buddy, Bip!",
  "Since the 1960s, NASA has sent amazing machines to the Moon, to Mars, and far into deep space.",
  "Some machines stopped working. Some are still travelling. Every one has a story worth telling!",
  "Scroll down to Story Time to read their adventures, then play Robot Memory Quest to wake them up!",
  "Remember: abandoned... but not forgotten. Keep looking up! ✦"
];
let gi=0;
if($('sa-guide-art')){
  $('sa-guide-art').innerHTML=`<div class="sa-mira">${miraSVG('happy')}</div><div class="sa-bip">${ART.bip()}</div>`;
  const nextGreet=()=>{typeInto($('sa-guide-text'),GREET[gi]);speak(GREET[gi]);beep(880,.05,'square',.02)};
  nextGreet();
  $('sa-guide-bubble').addEventListener('click',()=>{gi=(gi+1)%GREET.length;nextGreet()});
  $('sa-guide-bubble').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();gi=(gi+1)%GREET.length;nextGreet()}});
}

/* ---------- 2. Story Time ---------- */
const STORIES={
 moon:{tab:'🌕 Eagle\'s Big Day',sub:'The Moon · 1969',scene:'moon',robot:'eagle',name:'Eagle',
  props:[['🌍','right:8%;top:8%;font-size:2.6rem']],
  pages:[
   {n:'July 20, 1969. A shiny gold lunar lander named Eagle floated down toward the Moon.',r:'Hold on, astronauts! We\'re almost there!',sfx:'WHOOSH!',fact:'Eagle carried astronauts Neil Armstrong and Buzz Aldrin, part of the Apollo 11 mission.'},
   {n:'Eagle touched down softly in a flat, dusty place called the Sea of Tranquility.',m:'They landed! The first people ever to visit the Moon!',mm:'wow',sfx:'TOUCHDOWN!',fact:'Neil Armstrong radioed Earth: "The Eagle has landed."'},
   {n:'The astronauts set up a special mirror panel next to Eagle, called a retroreflector.',m:'A mirror on the Moon? What is it for?',mm:'wow',fact:'Scientists on Earth still bounce lasers off it. That\'s how we know the Moon drifts away about 3.8 cm every year!'},
   {n:'When it was time to go home, Eagle\'s top half blasted off. It used the bottom half as its launch pad.',r:'Go on without me! I\'ll guard our landing spot.',sfx:'BLAST OFF!',fact:'The bottom part of a lunar lander is called the descent stage. It stayed on the Moon.'},
   {n:'Today, Eagle\'s bottom half still sits on the Moon, with a plaque saying the astronauts came in peace for all mankind.',m:'Thank you, Eagle. We will never forget you!',mm:'happy',fact:'Six Apollo missions landed on the Moon, and each left its descent stage behind.'}
  ]},
 mars:{tab:'🔴 Little Sojourner\'s Big Bounce',sub:'Mars · 1997',scene:'mars',robot:'sojourner',name:'Sojourner',
  props:[['☀️','right:10%;top:6%;font-size:2rem;opacity:.8'],['🪨','left:62%;bottom:14%;font-size:2.4rem']],
  pages:[
   {n:'Long ago, in 1997, a tiny robot about the size of a microwave oven travelled all the way to Mars.',r:'I\'m small... but I\'m ready for a big adventure!',fact:'Sojourner rode to Mars with a lander called Mars Pathfinder.'},
   {n:'Giant airbags puffed up around the lander. It hit the ground and bounced across Mars like a beach ball!',r:'Wheeee! Boing, boing, boing!',sfx:'BOING!',fact:'Sojourner landed on Mars on July 4, 1997, in a place called Ares Vallis.'},
   {n:'The airbags shrank away, and Sojourner rolled down a ramp. She became the first rover ever to drive on Mars!',m:'Go, Sojourner, go!',mm:'wow',fact:'Her name was picked by a 12-year-old girl, after Sojourner Truth, a hero who fought for freedom and equal rights.'},
   {n:'Sojourner visited rocks the team nicknamed Barnacle Bill and Yogi, and used a special tool to find out what they were made of.',r:'Hello, Yogi! What are you made of?',fact:'Rounded rocks and pebbles there showed that huge floods of water once rushed across Mars.'},
   {n:'Sojourner was built to work for just 7 days. But she kept exploring for about 83 days!',m:'You were tiny, but super brave!',mm:'happy',fact:'Every bigger Mars rover after her, like Spirit and Opportunity, followed in her tracks.'}
  ]},
 deep:{tab:'🌌 Voyager\'s Postcard Home',sub:'Deep Space · 1977–today',scene:'deep',robot:'voyager',name:'Voyager 1',
  props:[['🪐','right:12%;top:10%;font-size:3rem'],['✨','left:52%;top:12%']],
  pages:[
   {n:'In 1977, a spacecraft named Voyager 1 launched on a giant journey across the solar system.',r:'Jupiter and Saturn, here I come!',sfx:'LIFT OFF!',fact:'Voyager 1 has a twin named Voyager 2, which launched the same year.'},
   {n:'Voyager zoomed past Jupiter and Saturn, snapping pictures of swirling storms, shining rings and strange moons.',m:'Look at all those colors!',mm:'wow',fact:'Jupiter\'s Great Red Spot is a giant storm bigger than the whole Earth.'},
   {n:'In 1990, very far away, Voyager turned its camera around for one last look at home.',r:'Say cheese, Earth!',sfx:'CLICK!',fact:'That photo is called the Pale Blue Dot. Earth looks like a tiny speck floating in a beam of sunlight.'},
   {n:'In 2012, Voyager 1 sailed out of the Sun\'s giant bubble and entered interstellar space, the space between the stars.',m:'The first machine ever to go that far!',mm:'wow',fact:'Voyager 1 is the farthest object humans have ever built.'},
   {n:'Voyager carries a Golden Record of Earth\'s sounds: music, laughter, whale songs and hellos in 55 languages. And it still sends faint messages home!',m:'Keep going, Voyager! We\'re listening!',mm:'happy',fact:'Its radio messages travel for almost a whole day to reach Earth.'}
  ]}
};
let cur='moon',pg=0;
function renderTabs(){
  $('sa-tabs').innerHTML=Object.entries(STORIES).map(([k,s])=>`<button class="sa-tab ${k===cur?'on':''}" data-k="${k}">${s.tab}<small>${s.sub}</small></button>`).join('');
  document.querySelectorAll('.sa-tab').forEach(b=>b.addEventListener('click',()=>{cur=b.dataset.k;pg=0;beep(660);renderTabs();renderPage(true)}));
}
function renderPage(enter){
  const s=STORIES[cur],total=s.pages.length,end=pg>=total;
  const page=$('sa-page');
  if(end){
    page.innerHTML=`<div class="sa-scene ${s.scene}"><div class="sa-dots"></div></div>
     <div class="sa-the-end"><h3>✦ The End ✦</h3><div style="width:min(220px,40%)">${ART[s.robot]()}</div>
     <p>${s.name}'s mission is over, but its story lives on with you! Want to wake ${s.name} up and earn its Hero Card?</p>
     <div class="sa-row"><a class="sa-btn sa-yellow" href="${BASE}robot-memory-quest.html">🎮 Play Robot Memory Quest</a><button class="sa-btn sa-ghost" id="sa-again">↻ Read again</button></div></div>`;
    $('sa-narration').style.display='none';
    $('sa-again').addEventListener('click',()=>{pg=0;renderPage(true)});
    confetti(30);chime();speak(`The end! ${s.name}'s mission is over, but its story lives on with you!`);
  }else{
    const p=s.pages[pg];
    page.innerHTML=`<div class="sa-scene ${s.scene}"><div class="sa-dots"></div>${s.props.map(([e,st])=>`<span class="sa-prop" style="${st}">${e}</span>`).join('')}</div>
     <div class="sa-speed" id="sa-speed"></div>
     <div class="sa-hero-art ${enter?'sa-enter':''}">${ART[s.robot]()}</div>
     <div class="sa-mira-art" style="${p.m?'':'filter:brightness(.6) saturate(.6)'}">${miraSVG(p.mm||'happy')}</div>
     ${p.r?`<div class="sa-say robot"><span class="sa-who">${s.name.toUpperCase()}</span>${p.r}</div>`:''}
     ${p.m?`<div class="sa-say mira"><span class="sa-who">CAPTAIN MIRA</span>${p.m}</div>`:''}
     ${p.sfx?`<div class="sa-sfx">${p.sfx}</div>`:''}`;
    $('sa-narration').style.display='';
    typeInto($('sa-narr-text'),p.n);
    $('sa-fact').innerHTML=`<b>✦ Real fact:</b> ${p.fact}`;
    if(p.sfx||p.mm==='wow')requestAnimationFrame(()=>$('sa-speed')&&$('sa-speed').classList.add('on'));
    speak(`${p.n} ${p.r?s.name+' says: '+p.r:''} ${p.m?'Mira says: '+p.m:''}`);
  }
  $('sa-pagedots').innerHTML=Array.from({length:total+1},(_,i)=>`<i class="${i===pg?'on':''}"></i>`).join('');
  $('sa-prev').disabled=pg===0;
  $('sa-next').disabled=end;
  $('sa-next').textContent=pg===total-1?'The End ✦':'Next page ▶';
}
if($('sa-page')){
  renderTabs();renderPage(true);
  $('sa-prev').addEventListener('click',()=>{if(pg>0){pg--;beep(520);renderPage(false)}});
  $('sa-next').addEventListener('click',()=>{const t=STORIES[cur].pages.length;if(pg<t){pg++;beep(780);renderPage(false)}});
  $('sa-book').addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('sa-next').click();if(e.key==='ArrowLeft')$('sa-prev').click()});
}

/* ---------- 3. Game preview art ---------- */
if($('sa-screen-bot'))$('sa-screen-bot').innerHTML=ART.sojourner();

/* ---------- 4. Robot Match ---------- */
const BOTS=[
 {id:'eagle',name:'Eagle',fact:'Apollo 11\'s lander, Eagle, carried the first humans to the Moon in 1969.'},
 {id:'lrv',name:'Moon Buggy',fact:'The Moon Buggy rode to the Moon folded up like a beach chair, and had wire-mesh tires!'},
 {id:'sojourner',name:'Sojourner',fact:'Sojourner was the first rover to explore Mars, in 1997. It was about the size of a microwave oven.'},
 {id:'oppy',name:'Opportunity',fact:'Opportunity was built for 90 Mars days but explored for almost 15 years!'},
 {id:'voyager',name:'Voyager 1',fact:'Voyager 1 is the farthest human-made object and still sends messages home.'},
 {id:'pioneer',name:'Pioneer 10',fact:'Pioneer 10 was the first spacecraft to fly through the asteroid belt and past Jupiter.'}
];
let first=null,lock=false,moves=0,pairs=0,mt=0,mtimer=0;
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function newMatch(){
  first=null;lock=false;moves=0;pairs=0;mt=0;clearInterval(mtimer);mtimer=0;
  const deck=shuffle([...BOTS,...BOTS]);
  $('sa-board').innerHTML=deck.map((b,i)=>`<button class="sa-card" data-id="${b.id}" aria-label="Hidden card ${i+1}">
    <span class="sa-face sa-back">✦<small>SPACE ARCHIVE</small></span>
    <span class="sa-face sa-front">${ART[b.id]()}<b>${b.name}</b></span></button>`).join('');
  document.querySelectorAll('.sa-card').forEach(c=>c.addEventListener('click',()=>flip(c)));
  updStats();
  $('sa-factbox').innerHTML='<span class="sa-who">BIP SAYS</span>Beep boop! Flip two cards. Find matching robots to learn a real space fact! ✦';
  $('sa-win').innerHTML='';
}
function updStats(){$('sa-moves').textContent=moves;$('sa-pairs').textContent=`${pairs}/6`;$('sa-time').textContent=mt+'s'}
function flip(c){
  if(lock||c.classList.contains('flip')||c.classList.contains('done'))return;
  if(!mtimer)mtimer=setInterval(()=>{mt++;updStats()},1000);
  c.classList.add('flip');beep(600,.06);
  const b=BOTS.find(x=>x.id===c.dataset.id);c.setAttribute('aria-label',b.name);
  if(!first){first=c;return}
  moves++;updStats();
  if(first.dataset.id===c.dataset.id){
    [first,c].forEach(x=>{x.classList.remove('flip');x.classList.add('done')});first=null;pairs++;updStats();chime();
    $('sa-factbox').innerHTML=`<span class="sa-who">✦ MATCH! ${b.name.toUpperCase()}</span>${b.fact}`;speak(b.fact);
    if(pairs===6){clearInterval(mtimer);const stars=moves<=9?3:moves<=13?2:1;
      $('sa-win').innerHTML=`<div class="sa-stars">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</div><p style="font-weight:900;margin:6px 0 12px">You matched all 6 robots in ${moves} moves!</p>`;
      confetti(50);speak(`Amazing! You matched all six robots in ${moves} moves!`)}
  }else{
    lock=true;const a=first;first=null;
    setTimeout(()=>{a.classList.remove('flip');c.classList.remove('flip');lock=false},850);
  }
}
if($('sa-board')){newMatch();$('sa-restart').addEventListener('click',()=>{beep();newMatch()})}

/* ---------- 5. Did you know? ---------- */
const FACTS=[
 'There is no air on the Moon, so there is no wind. The astronauts\' footprints could last for millions of years!',
 'Mars looks red because its dust and rocks contain a lot of iron oxide, which is rust!',
 'A day on Mars is called a "sol". It is about 40 minutes longer than a day on Earth.',
 'Three Moon Buggies are still parked on the Moon, left by Apollo 15, 16 and 17.',
 'Opportunity found tiny mineral balls nicknamed "blueberries" that formed in water long ago.',
 'Pioneer 10 carries a golden plaque with a map showing where Earth is.',
 'Voyager 1\'s Golden Record has hellos in 55 different languages.',
 'Opportunity drove more than 45 kilometers on Mars, which is longer than a marathon!'
];
let fi=Math.floor(Math.random()*FACTS.length);
function showFact(){typeInto($('sa-dyk-text'),FACTS[fi],18);speak(FACTS[fi])}
if($('sa-dyk-text')){showFact();$('sa-dyk-btn').addEventListener('click',()=>{fi=(fi+1)%FACTS.length;beep(880);showFact()})}
})();


/* =========================================================
   Animations + backups for missing files
   ========================================================= */
(function(){
const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Scroll reveal: sections float in as you scroll */
const secs=[...document.querySelectorAll('main > section')].filter(s=>!s.classList.contains('hero'));
if('IntersectionObserver' in window&&!reduce){
  secs.forEach(s=>s.classList.add('sa-reveal'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('sa-in');io.unobserve(e.target)}}),{threshold:.08});
  secs.forEach(s=>io.observe(s));
}

/* Sparkle trail behind the mouse + star burst on click */
if(!reduce){
  let last=0;const cols=['#ffd447','#ff8fbf','#5ee7ff','#ffffff'];
  const dot=(x,y,big)=>{const s=document.createElement('span');s.className='sa-trail';s.textContent=Math.random()<.5?'✦':'✧';
    s.style.left=x+'px';s.style.top=y+'px';s.style.color=cols[Math.random()*cols.length|0];if(big)s.style.fontSize=(14+Math.random()*14)+'px';
    document.body.appendChild(s);setTimeout(()=>s.remove(),900)};
  window.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const n=performance.now();if(n-last<45)return;last=n;dot(e.clientX+6,e.clientY+6)});
  window.addEventListener('pointerdown',e=>{for(let i=0;i<6;i++)setTimeout(()=>dot(e.clientX+(Math.random()-.5)*50,e.clientY+(Math.random()-.5)*50,true),i*30)});
}

window.addEventListener('load',()=>{
  /* Menu button backup (only if js/navigation.js is missing) */
  if(window.saNoNav){
    const t=document.getElementById('menu-toggle'),n=document.getElementById('main-nav');
    if(t&&n)t.addEventListener('click',()=>{const o=n.classList.toggle('sa-open');t.setAttribute('aria-expanded',o)});
  }

  /* Astronaut picture backup (if assets/images/astronaut-realistic.png is missing) */
  const img=document.getElementById('hero-astronaut');
  const swap=()=>{if(!img||!img.parentNode||typeof miraSVG!=='function')return;const d=document.createElement('div');d.className='sa-astro-fallback';
    d.setAttribute('role','img');d.setAttribute('aria-label','Captain Mira, space explorer');d.innerHTML=miraSVG('happy');img.replaceWith(d)};
  if(img){if(img.complete&&img.naturalWidth===0)swap();else img.addEventListener('error',swap)}

  /* NASA gallery backup (only if js/nasa-api.js is missing) */
  const gal=document.getElementById('nasa-gallery');
  if(window.saNoNasa&&gal){
    const offline=[['🌕','Apollo Moon landing','#4b4f7a'],['🔴','Mars rover tracks','#c45a3a'],['🪐','Saturn\'s rings','#4b2fc9'],['🚀','Rocket launch','#2fa8ff'],['🌍','Earth from space','#127a45'],['✨','Stars and galaxies','#a3215d']];
    const showOffline=()=>{gal.innerHTML=offline.map(([e,t,c])=>`<a class="sa-gal-item" href="https://images.nasa.gov/" target="_blank" rel="noopener" style="background:linear-gradient(160deg,${c},#160b43)"><div class="sa-gal-art">${e}</div><span>${t}</span></a>`).join('')};
    fetch('https://images-api.nasa.gov/search?q=apollo%20moon%20mars%20rover&media_type=image&page_size=12')
      .then(r=>r.json()).then(d=>{
        const items=(d.collection&&d.collection.items||[]).filter(i=>i.links&&i.links[0]).slice(0,6);
        if(!items.length)return showOffline();
        gal.innerHTML=items.map(i=>{const t=(i.data&&i.data[0]&&i.data[0].title||'NASA image').replace(/[<>&"]/g,'');
          return `<a class="sa-gal-item" href="https://images.nasa.gov/details/${encodeURIComponent(i.data[0].nasa_id)}" target="_blank" rel="noopener"><img src="${i.links[0].href}" alt="${t}" loading="lazy"><span>${t}</span></a>`}).join('');
      }).catch(showOffline);
  }
});
})();
