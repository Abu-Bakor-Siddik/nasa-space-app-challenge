/* =========================================================
   SPACE ARCHIVE — Inner page features
   Needs js/enhanced.js loaded first (robot art: ART, miraSVG)
   ========================================================= */
(function(){
const $=s=>document.querySelector(s);
let actx=null;
function beep(f=660,d=.1,t='triangle',v=.06){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,actx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+d);o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+d)}catch(e){}}
function chime(){[784,988,1319].forEach((f,i)=>setTimeout(()=>beep(f,.16),i*90))}
function confetti(n=40){const em=['✦','✧','⭐','💖','🚀','✨'];for(let i=0;i<n;i++){const s=document.createElement('span');s.className='sa-confetti';s.textContent=em[i%em.length];s.style.left=Math.random()*100+'vw';s.style.animationDuration=(2+Math.random()*2)+'s';s.style.animationDelay=Math.random()*.5+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),5000)}}
const art=(id,icon)=>(typeof ART!=='undefined'&&ART[id])?ART[id]():`<span class="pg-icon">${icon}</span>`;

/* ---------- robot data (real NASA mission facts) ---------- */
const ROBOTS=[
 {w:'moon',art:'',icon:'🛰️',name:'Surveyor 3',years:'Landed April 1967',live:false,what:'A robot lander that touched down in the Ocean of Storms and dug into the Moon\'s soil with a little scoop.',disc:'In 1969, Apollo 12 astronauts landed nearby, walked over to Surveyor 3 and brought its camera back to Earth!'},
 {w:'moon',art:'eagle',name:'Apollo 11 Lander "Eagle"',years:'Landed July 20, 1969',live:false,what:'Carried Neil Armstrong and Buzz Aldrin to the Sea of Tranquility, the first humans on the Moon. Its bottom half (the descent stage) stayed behind.',disc:'It has a plaque saying the astronauts "came in peace for all mankind."'},
 {w:'moon',art:'',icon:'🪞',name:'Laser Retroreflector',years:'Placed July 1969',live:true,what:'A special mirror panel set up by the Apollo 11 astronauts. Scientists on Earth still shoot lasers at it.',disc:'It showed that the Moon drifts away from Earth about 3.8 cm every year.'},
 {w:'moon',art:'lrv',name:'Lunar Roving Vehicle',years:'Apollo 15, 16 & 17 · 1971–1972',live:false,what:'A battery-powered Moon Buggy that folded up for the trip. Astronauts drove it to explore much farther from their lander.',disc:'On Apollo 15 it helped astronauts find the "Genesis Rock," a piece of the Moon\'s ancient crust.'},
 {w:'mars',art:'',icon:'🔬',name:'Viking 1 Lander',years:'Landed July 20, 1976',live:false,what:'The first NASA spacecraft to land safely on Mars. It took pictures and tested the soil for signs of life.',disc:'It sent back the first clear photos from the surface of Mars and worked until 1982.'},
 {w:'mars',art:'sojourner',name:'Sojourner',years:'Landed July 4, 1997',live:false,what:'The first rover ever to drive on Mars, about the size of a microwave oven. It arrived inside bouncy airbags with the Pathfinder lander.',disc:'Rounded rocks it studied showed that huge floods of water once rushed across Mars.'},
 {w:'mars',art:'oppy',name:'Spirit',years:'Landed January 4, 2004',live:false,what:'Opportunity\'s twin rover, exploring Gusev Crater. It got stuck in soft sand in 2009 and last called home in 2010.',disc:'It found soil full of silica, a clue that Mars once had hot springs or steam vents.'},
 {w:'mars',art:'oppy',name:'Opportunity',years:'Landed January 25, 2004',live:false,what:'Built for 90 Mars days, it explored for almost 15 years and drove more than 45 km. A giant dust storm ended its mission in 2018.',disc:'It found tiny "blueberries" of hematite that formed in water long ago.'},
 {w:'mars',art:'',icon:'❄️',name:'Phoenix Lander',years:'Landed May 25, 2008',live:false,what:'Landed near the icy north pole of Mars and dug into the ground with a robotic arm. The freezing Mars winter ended its mission.',disc:'It found real water ice hiding just under the Martian soil!'},
 {w:'mars',art:'',icon:'📈',name:'InSight Lander',years:'Landed November 26, 2018',live:false,what:'Listened to the inside of Mars with a super-sensitive seismometer. Dust slowly covered its solar panels, and it retired in 2022.',disc:'It recorded more than 1,300 "marsquakes," helping scientists map the inside of Mars.'},
 {w:'deep',art:'pioneer',name:'Pioneer 10',years:'Launched 1972',live:false,what:'The first spacecraft to fly through the asteroid belt and the first to fly past Jupiter, in 1973.',disc:'It carries a golden plaque with a map showing where Earth is. Its last signal came in 2003.'},
 {w:'deep',art:'pioneer',name:'Pioneer 11',years:'Launched 1973',live:false,what:'Flew past Jupiter and then became the first spacecraft to visit Saturn, in 1979.',disc:'It helped plan the safe path that the Voyager spacecraft later followed. Its last signal came in 1995.'},
 {w:'deep',art:'voyager',name:'Voyager 1',years:'Launched 1977',live:true,what:'Flew past Jupiter and Saturn, then sailed on. In 2012 it became the first human-made object to enter interstellar space.',disc:'It took the famous "Pale Blue Dot" photo of Earth in 1990, and carries a Golden Record of Earth\'s sounds.'},
 {w:'deep',art:'voyager',name:'Voyager 2',years:'Launched 1977',live:true,what:'The only spacecraft ever to visit Uranus (1986) and Neptune (1989). It entered interstellar space in 2018.',disc:'It is still sending messages home, though engineers have switched off some instruments to save power.'},
 {w:'deep',art:'',icon:'🛸',name:'New Horizons',years:'Launched 2006',live:true,what:'Flew past Pluto in 2015 and took the first close-up pictures of it, then visited a faraway space rock called Arrokoth.',disc:'It showed Pluto has a giant heart-shaped icy plain!'}
];
document.querySelectorAll('[data-robots]').forEach(el=>{
  const w=el.dataset.robots,list=w==='all'?ROBOTS:ROBOTS.filter(r=>r.w===w);
  el.innerHTML=list.map(r=>`<article class="pg-robot">
    <div class="pg-art ${r.w}">${art(r.art,r.icon)}</div>
    <div class="pg-body"><span class="pg-chip ${r.live?'live':'rest'}">${r.live?'🟢 Still working':'💤 Mission complete'}</span>
    <h3>${r.name}</h3><span class="pg-years">${r.years}</span><p>${r.what}</p><div class="pg-disc">✦ ${r.disc}</div></div></article>`).join('');
});

/* ---------- quizzes ---------- */
const QUIZ={
 moon:[
  ['Which lander carried the first humans to the Moon?',['Eagle','Viking 1','Phoenix'],0],
  ['What do scientists still bounce lasers off on the Moon?',['A rover\'s wheels','A mirror panel (retroreflector)','The American flag'],1],
  ['How many Moon Buggies were left on the Moon?',['One','Two','Three'],2],
  ['What did Apollo 12 astronauts bring back from the robot Surveyor 3?',['Its camera','A Moon rock collection','Its solar panels'],0]],
 mars:[
  ['Which was the first rover to drive on Mars?',['Opportunity','Sojourner','Spirit'],1],
  ['Opportunity\'s tiny "blueberries" showed that Mars once had...',['Liquid water','Trees','Oceans of lava'],0],
  ['What did the Phoenix lander find under the soil near the north pole?',['Gold','Water ice','Fossils'],1],
  ['What did InSight listen for on Mars?',['Wind songs','Marsquakes','Radio messages'],1]],
 deep:[
  ['Which spacecraft is the farthest human-made object?',['Pioneer 11','Voyager 1','New Horizons'],1],
  ['Which spacecraft is the only one to visit Uranus and Neptune?',['Voyager 2','Pioneer 10','Voyager 1'],0],
  ['What was the first spacecraft to fly past Jupiter?',['Voyager 1','Pioneer 10','New Horizons'],1],
  ['What is the "Pale Blue Dot"?',['A photo of Earth from very far away','A blue star','A crater on Mars'],0]]
};
QUIZ.mega=[...QUIZ.moon.slice(0,3),...QUIZ.mars.slice(0,4),...QUIZ.deep.slice(0,3)];
document.querySelectorAll('[data-quiz]').forEach(el=>{
  const qs=QUIZ[el.dataset.quiz];let i=0,score=0,tries=0;
  const render=()=>{
    if(i>=qs.length){const st=score>=qs.length*.9?3:score>=qs.length*.6?2:1;
      el.innerHTML=`<div class="pg-qdone"><h3>Quiz complete!</h3><div class="pg-stars">${'★'.repeat(st)}${'☆'.repeat(3-st)}</div>
      <p style="font-weight:900;font-size:1.15rem">You got ${score} out of ${qs.length} right on the first try!</p>
      <button class="sa-btn sa-yellow" data-again>↻ Play again</button></div>`;
      el.querySelector('[data-again]').onclick=()=>{i=0;score=0;render()};if(st>=2)confetti(40);chime();return}
    const [q,opts,a]=qs[i];tries=0;
    el.innerHTML=`<h3>✦ Memory Check ✦</h3><div class="pg-qprog">Question ${i+1} of ${qs.length} · Score ${score}</div>
      <p class="pg-qtext">${q}</p><div class="pg-opts">${opts.map((o,k)=>`<button class="pg-opt" data-k="${k}">${'ABC'[k]}. ${o}</button>`).join('')}</div><div class="pg-qfb" aria-live="polite"></div>`;
    el.querySelectorAll('.pg-opt').forEach(b=>b.onclick=()=>{
      const k=+b.dataset.k,fb=el.querySelector('.pg-qfb');
      if(k===a){b.classList.add('right');if(tries===0)score++;chime();fb.textContent=tries===0?'✦ Correct! Great memory! ✦':'✦ You got it! ✦';
        el.querySelectorAll('.pg-opt').forEach(x=>x.disabled=true);setTimeout(()=>{i++;render()},1100)}
      else{tries++;b.classList.add('wrong');b.disabled=true;beep(200,.2);fb.textContent='Not quite! Try another answer.'}
    });
  };
  render();
});

/* ---------- timeline ---------- */
const TL=[
 ['1967','🛰️','Surveyor 3 lands on the Moon','A robot lander digs into Moon soil with a scoop.','The Moon'],
 ['1969','👩‍🚀','Apollo 11: first humans on the Moon','Eagle lands on July 20. The astronauts leave a laser mirror behind.','The Moon'],
 ['1969','📸','Apollo 12 visits Surveyor 3','Astronauts walk to the old robot and bring its camera home.','The Moon'],
 ['1971','🚙','The first Moon Buggy','Apollo 15 astronauts drive the Lunar Roving Vehicle.','The Moon'],
 ['1972','🚀','Pioneer 10 launches','It becomes the first spacecraft through the asteroid belt.','Deep Space'],
 ['1973','🪐','First visit to Jupiter','Pioneer 10 flies past the giant planet in December.','Deep Space'],
 ['1976','🔬','Viking 1 lands on Mars','NASA\'s first safe Mars landing tests the soil for life.','Mars'],
 ['1977','📀','Voyager 1 and 2 launch','Both carry a Golden Record of sounds from Earth.','Deep Space'],
 ['1979','💫','First visit to Saturn','Pioneer 11 flies past Saturn and its rings.','Deep Space'],
 ['1986','🔵','Voyager 2 visits Uranus','The only spacecraft ever to fly past Uranus.','Deep Space'],
 ['1989','🌊','Voyager 2 visits Neptune','The only spacecraft ever to fly past Neptune.','Deep Space'],
 ['1990','🌍','The Pale Blue Dot','Voyager 1 photographs Earth from about 6 billion km away.','Deep Space'],
 ['1997','🤖','Sojourner drives on Mars','The first rover on Mars works for about 83 days.','Mars'],
 ['2003','📡','Pioneer 10\'s last signal','Its last faint message reaches Earth in January.','Deep Space'],
 ['2004','👯','Spirit and Opportunity land','Twin rovers start exploring opposite sides of Mars.','Mars'],
 ['2008','❄️','Phoenix finds water ice','The lander digs up ice near the north pole of Mars.','Mars'],
 ['2012','🌌','Voyager 1 reaches interstellar space','The first human-made object to leave the Sun\'s bubble.','Deep Space'],
 ['2015','💜','New Horizons visits Pluto','It finds a giant heart-shaped icy plain.','Deep Space'],
 ['2018','🌪️','A planet-wide dust storm','Opportunity goes silent. Voyager 2 enters interstellar space.','Mars & Deep Space'],
 ['2019','🏅','Opportunity\'s mission ends','After almost 15 years and more than 45 km of driving.','Mars'],
 ['2022','📈','InSight retires','After recording more than 1,300 marsquakes.','Mars']
];
const tl=$('#pg-timeline');
if(tl){
  tl.innerHTML=TL.map(([y,ic,t,d,w])=>`<div class="pg-tli sa-reveal" data-icon="${ic}"><div class="pg-tlc"><b>${y}</b><h4>${t}</h4><p>${d}</p><span class="pg-where">${w}</span></div></div>`).join('');
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('sa-in');io.unobserve(e.target)}}),{threshold:.15});tl.querySelectorAll('.pg-tli').forEach(x=>io.observe(x))}
  else tl.querySelectorAll('.pg-tli').forEach(x=>x.classList.add('sa-in'));
}

/* ---------- glossary flip cards ---------- */
const WORDS=[
 ['🤖','Rover','A robot that drives around','A robot with wheels that moves across a planet or moon to explore, like Sojourner and Opportunity.'],
 ['🛬','Lander','A spacecraft that lands and stays put','It touches down and does science from one spot, like Viking 1, Phoenix and InSight.'],
 ['⬇️','Descent stage','The bottom half of a lunar lander','It slowed the Apollo lander down for landing, then stayed on the Moon as a launch pad.'],
 ['🛰️','Probe','A robot explorer flying through space','It travels past planets and sends back pictures and measurements, like Voyager and Pioneer.'],
 ['🪞','Retroreflector','A special space mirror','It bounces laser light straight back to where it came from, so we can measure distances.'],
 ['☀️','Solar panel','Turns sunlight into electricity','Many Mars robots used them. When dust covered them, the robots ran out of power.'],
 ['☢️','RTG','A power source that makes heat into electricity','Voyager and Pioneer use RTGs because they fly too far from the Sun for solar panels.'],
 ['🌌','Interstellar space','The space between the stars','Beyond the giant bubble of the Sun\'s wind. Voyager 1 and 2 are there now!'],
 ['🌅','Sol','A day on Mars','One sol is about 24 hours and 40 minutes, a little longer than a day on Earth.'],
 ['📈','Seismometer','A quake detector','It feels tiny shakes in the ground. InSight used one to hear marsquakes.']
];
const gl=$('#pg-glossary');
if(gl){gl.innerHTML=WORDS.map(([e,w,s,b])=>`<button class="pg-flip" aria-label="${w}: tap to flip"><div class="pg-in"><div class="pg-f"><span>${e}</span><h3>${w}</h3><small>${s}</small><small style="margin-top:8px;opacity:.7">tap to flip ↻</small></div><div class="pg-b">${b}</div></div></button>`).join('');
  gl.querySelectorAll('.pg-flip').forEach(c=>c.onclick=()=>{c.classList.toggle('on');beep(c.classList.contains('on')?760:520,.06)})}

/* ---------- Mission Sort game ---------- */
const sortEl=$('#pg-sort');
if(sortEl){
  let deck=[],i=0,score=0;
  const start=()=>{deck=[...ROBOTS].sort(()=>Math.random()-.5).slice(0,10);i=0;score=0;show()};
  const W={moon:'🌕 The Moon',mars:'🔴 Mars',deep:'🌌 Deep Space'};
  const show=()=>{
    if(i>=deck.length){const st=score>=9?3:score>=6?2:1;
      sortEl.innerHTML=`<h3 style="font-family:Orbitron,sans-serif;color:#ffd447">Sorting complete!</h3><div style="font-size:2.6rem;color:#ffd447">${'★'.repeat(st)}${'☆'.repeat(3-st)}</div>
        <p style="font-weight:900">You sorted ${score} of ${deck.length} robots to the right home!</p><button class="sa-btn sa-yellow" id="pg-sort-again">↻ Play again</button>`;
      $('#pg-sort-again').onclick=start;if(st>=2)confetti(40);chime();return}
    const r=deck[i];
    sortEl.innerHTML=`<div style="font-weight:800;opacity:.85">Robot ${i+1} of ${deck.length} · Score ${score}</div>
      <div class="pg-item">${art(r.art,r.icon)}<h4>${r.name}</h4><small style="font-weight:800">${r.years}</small></div>
      <p style="font-weight:900;margin:0 0 12px">Where does this robot live?</p>
      <div class="pg-bins">${Object.keys(W).map(k=>`<button class="pg-bin ${k}" data-w="${k}"><span>${W[k].split(' ')[0]}</span>${W[k].split(' ').slice(1).join(' ')}</button>`).join('')}</div>
      <div class="pg-sortfb" aria-live="polite"></div>`;
    sortEl.querySelectorAll('.pg-bin').forEach(b=>b.onclick=()=>{
      sortEl.querySelectorAll('.pg-bin').forEach(x=>x.disabled=true);
      const ok=b.dataset.w===r.w,fb=sortEl.querySelector('.pg-sortfb');
      if(ok){score++;chime();fb.innerHTML=`✦ Yes! ${r.name} belongs to ${W[r.w]}. ${r.disc}`}
      else{beep(200,.2);fb.innerHTML=`Oops! ${r.name} belongs to ${W[r.w]}. ${r.disc}`}
      setTimeout(()=>{i++;show()},2600);
    });
  };
  start();
}

/* ---------- Space Buddy (answers from our fact library) ---------- */
const QA=[
 [['mars','red'],'Why is Mars red?','Mars is red because its dust and rocks have lots of iron oxide in them. That\'s the same thing as rust! The rusty dust blows all over the planet.'],
 [['old','spacecraft','happen','abandon','left'],'What happens to old spacecraft?','When a mission ends, the spacecraft usually stays where it is. Landers and rovers rest on the Moon or Mars, and probes like Voyager and Pioneer keep flying through space forever.'],
 [['rover','explore','drive','how'],'How do rovers explore other planets?','Rovers use cameras as eyes, wheels to drive, and science tools to study rocks and soil. Scientists on Earth send them instructions, and the rovers send back pictures and data by radio.'],
 [['why','end','stop','die','missions'],'Why do missions end?','Missions end for different reasons: dust covers solar panels (Opportunity, InSight), a robot gets stuck (Spirit), winter gets too cold (Phoenix), or a probe gets too far away and its power gets too weak to hear (Pioneer).'],
 [['first','moon','human','walk'],'Who first walked on the Moon?','Neil Armstrong and Buzz Aldrin, on July 20, 1969, during Apollo 11. Their lander was called Eagle, and its bottom half is still on the Moon!'],
 [['first','rover','mars'],'What was the first Mars rover?','Sojourner! It drove on Mars in 1997. It was about the size of a microwave oven and worked for about 83 days, even though it was only planned for 7.'],
 [['farthest','far','voyager'],'What is the farthest spacecraft?','Voyager 1! It launched in 1977 and is now in interstellar space, the space between the stars. Its radio messages take almost a whole day to reach Earth.'],
 [['golden','record'],'What is the Golden Record?','A golden disc carried by Voyager 1 and 2. It holds sounds and pictures of Earth: music, laughter, whale songs, and hellos in 55 languages, as a message for anyone who finds it.'],
 [['water','mars'],'Did Mars have water?','Yes! Opportunity found tiny "blueberries" that formed in water, Sojourner saw rocks rounded by ancient floods, and Phoenix found water ice under the soil.'],
 [['power','energy','battery','solar'],'How do space robots get power?','Robots near the Sun often use solar panels. Robots that go very far, like Voyager and Pioneer, use a power source called an RTG that turns heat into electricity. The Moon Buggies used batteries.'],
 [['mirror','laser','retroreflector'],'What is the mirror on the Moon?','Apollo astronauts left special mirror panels called retroreflectors. Scientists shoot lasers at them and time the bounce, which shows the Moon drifts away about 3.8 cm each year.'],
 [['opportunity','oppy','long'],'How long did Opportunity work?','Opportunity was built for 90 Mars days but worked for almost 15 years! It drove more than 45 km, which is longer than a marathon.'],
 [['pluto','new horizons'],'Has anything visited Pluto?','Yes! New Horizons flew past Pluto in 2015. It discovered a giant heart-shaped icy plain on Pluto\'s surface.'],
 [['sol','day'],'How long is a day on Mars?','A Mars day is called a sol. It lasts about 24 hours and 40 minutes, just a little longer than a day on Earth.'],
 [['uranus','neptune'],'Has anything visited Uranus and Neptune?','Only Voyager 2! It flew past Uranus in 1986 and Neptune in 1989. No other spacecraft has visited them.'],
 [['buggy','car','lrv'],'Was there a car on the Moon?','Yes! The Lunar Roving Vehicle, or Moon Buggy. Apollo 15, 16 and 17 astronauts drove it, and all three buggies are still parked on the Moon.']
];
const chat=$('#pg-chat');
if(chat){
  const msgs=$('#pg-msgs');
  const add=(who,html)=>{const d=document.createElement('div');d.className='pg-msg '+who;d.innerHTML=html;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight};
  const answer=q=>{
    const t=q.toLowerCase();let best=null,bs=0;
    QA.forEach(x=>{const s=x[0].filter(k=>t.includes(k)).length;if(s>bs){bs=s;best=x}});
    setTimeout(()=>{beep(990,.06,'square',.03);
      if(best)add('bot',`<b>SPACE BUDDY</b>${best[2]}`);
      else add('bot',`<b>SPACE BUDDY</b>Beep boop! I don't know that one yet. Try asking about the Moon, Mars, rovers, Voyager, or why missions end. Or tap a question below!`)},500);
  };
  add('bot','<b>SPACE BUDDY</b>Beep boop! Hi, Little Space Explorer! I\'m Bip, your Space Buddy. Ask me a space question, or tap one below! ✦');
  $('#pg-chips').innerHTML=QA.slice(0,8).map(x=>`<button>${x[1]}</button>`).join('');
  $('#pg-chips').querySelectorAll('button').forEach(b=>b.onclick=()=>{add('me',b.textContent);answer(b.textContent)});
  $('#pg-askform').addEventListener('submit',e=>{e.preventDefault();const v=$('#pg-input').value.trim();if(!v)return;add('me',v.replace(/[<>&]/g,''));$('#pg-input').value='';answer(v)});
  const head=$('#pg-buddy-face');if(head&&typeof ART!=='undefined')head.innerHTML=ART.bip();
}
})();
