(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const STORE = 'space-observer-save-v1';
  const telescopeCosts = [0, 90, 280, 820, 2100, 6200];
  const dishCosts = [0, 65, 230, 720, 1900, 4800];
  const telescopeNames = ['Basic refractor','Improved reflector','Advanced reflector','Deep-sky instrument','Professional observatory','Orbital observatory'];
  const dishNames = ['MK I · SINGLE DISH','MK II · ARRAY','MK III · DEEP ARRAY','MK IV · LONG BASELINE','MK V · PLANETARY ARRAY','MK VI · QUANTUM ARRAY'];
  const scopeDescriptions = [
    'A sturdy starter refractor. Resolve lunar maria, craters and Earthshine.',
    'A precision reflector with improved light gathering. Nearby planets come into focus.',
    'Long focal length optics resolve every planet in the solar system.',
    'Adaptive optics reveal planetary moons and distant stellar systems.',
    'A cooled professional instrument for galaxies, nebulae, comets and asteroids.',
    'A permanent observatory-class telescope with spectrograph and adaptive optics.'
  ];
  const dishDescriptions = [
    'A simple receiver. Detects the strongest signals and seasonal sky events.',
    'Dual-band receiver. Finds nearby planets and periodic meteor activity.',
    'A wider array reveals moons and transient signals.',
    'Long-baseline dish array detects stellar radio sources.',
    'High gain receivers pick up deep-sky transients and comet signatures.',
    'Research-grade array maps faint signals and rare deep-space events.'
  ];
  const objects = [
    {id:'moon',name:'The Moon',short:'LUNA',type:'TERRESTRIAL SATELLITE',distance:'384,400 km',mag:'−12.7',exposure:'1/250 s',description:'Earth’s only natural satellite. Its cratered surface is a perfect first subject for your telescope.',scope:1,dish:1,coins:18,xp:22,icon:'◕',kind:'moon'},
    {id:'mercury',name:'Mercury',short:'MERCURY',type:'TERRESTRIAL PLANET',distance:'91.7 million km',mag:'−1.9',exposure:'1/80 s',description:'The smallest planet, racing close to the Sun. Look for its subtle phases against the twilight horizon.',scope:2,dish:1,coins:28,xp:32,icon:'●',kind:'planet'},
    {id:'venus',name:'Venus',short:'VENUS',type:'TERRESTRIAL PLANET',distance:'41.4 million km',mag:'−4.4',exposure:'1/500 s',description:'A bright cloud-wrapped world. Its brilliant crescent cuts through the atmospheric haze.',scope:2,dish:1,coins:32,xp:36,icon:'●',kind:'planet'},
    {id:'mars',name:'Mars',short:'MARS',type:'TERRESTRIAL PLANET',distance:'78.3 million km',mag:'−2.1',exposure:'1/160 s',description:'A rust-red desert world, streaked with ancient channels and polar ice.',scope:2,dish:1,coins:36,xp:40,icon:'●',kind:'planet'},
    {id:'jupiter',name:'Jupiter',short:'JUPITER',type:'GAS GIANT',distance:'628 million km',mag:'−2.7',exposure:'1/320 s',description:'The giant planet and its restless cloud bands. A patient exposure can resolve the Great Red Spot.',scope:3,dish:2,coins:55,xp:58,icon:'◉',kind:'planet'},
    {id:'saturn',name:'Saturn',short:'SATURN',type:'RINGED GAS GIANT',distance:'1.28 billion km',mag:'+0.7',exposure:'1/200 s',description:'A pale golden giant encircled by an intricate system of icy rings.',scope:3,dish:2,coins:60,xp:64,icon:'◉',kind:'planet'},
    {id:'uranus',name:'Uranus',short:'URANUS',type:'ICE GIANT',distance:'2.87 billion km',mag:'+5.7',exposure:'4 s',description:'A distant cyan ice giant rotating almost on its side, wrapped in a thin methane atmosphere.',scope:3,dish:2,coins:68,xp:70,icon:'●',kind:'planet'},
    {id:'neptune',name:'Neptune',short:'NEPTUNE',type:'ICE GIANT',distance:'4.35 billion km',mag:'+7.8',exposure:'12 s',description:'An ultramarine world at the edge of the planetary system. The winds here exceed 2,000 km/h.',scope:3,dish:2,coins:78,xp:82,icon:'●',kind:'planet'},
    {id:'io',name:'Io · Jupiter I',short:'IO',type:'VOLCANIC MOON',distance:'628 million km',mag:'+5.0',exposure:'6 s',description:'A volcanic moon painted in sulfur. A detail-rich observation of the Jovian system.',scope:4,dish:3,coins:95,xp:92,icon:'◉',kind:'moon'},
    {id:'titan',name:'Titan · Saturn VI',short:'TITAN',type:'PLANETARY MOON',distance:'1.28 billion km',mag:'+8.4',exposure:'18 s',description:'Saturn’s largest moon, with methane seas beneath a thick amber atmosphere.',scope:4,dish:3,coins:110,xp:108,icon:'◉',kind:'moon'},
    {id:'sirius',name:'Sirius',short:'SIRIUS A',type:'BINARY STAR SYSTEM',distance:'8.6 light-years',mag:'−1.46',exposure:'30 s',description:'The brightest star in Earth’s night sky. Sirius A and its faint white-dwarf companion.',scope:4,dish:4,coins:125,xp:118,icon:'✦',kind:'star'},
    {id:'pleiades',name:'The Pleiades',short:'M45 · SEVEN SISTERS',type:'OPEN STAR CLUSTER',distance:'444 light-years',mag:'+1.6',exposure:'90 s',description:'A young cluster of hot blue stars wrapped in delicate reflection nebulosity.',scope:4,dish:4,coins:145,xp:132,icon:'✧',kind:'star'},
    {id:'orion',name:'Orion Nebula',short:'M42 · ORION',type:'EMISSION NEBULA',distance:'1,344 light-years',mag:'+4.0',exposure:'180 s',description:'A stellar nursery glowing in hydrogen-alpha light, alive with newborn stars.',scope:5,dish:4,coins:210,xp:190,icon:'✺',kind:'nebula'},
    {id:'andromeda',name:'Andromeda Galaxy',short:'M31 · ANDROMEDA',type:'SPIRAL GALAXY',distance:'2.54 million light-years',mag:'+3.4',exposure:'240 s',description:'A neighboring island universe: a trillion stars in a graceful spiral, on course to meet the Milky Way.',scope:5,dish:4,coins:250,xp:220,icon:'◌',kind:'galaxy'},
    {id:'asteroid',name:'Asteroid Vesta',short:'4 VESTA',type:'MAIN-BELT ASTEROID',distance:'221 million km',mag:'+6.7',exposure:'45 s',description:'A protoplanet remnant from the early Solar System, slowly tumbling through the asteroid belt.',scope:5,dish:5,coins:195,xp:175,icon:'◈',kind:'asteroid'},
    {id:'comet',name:'Comet Encke',short:'2P / ENCKE',type:'SHORT-PERIOD COMET',distance:'42 million km',mag:'+5.2',exposure:'120 s',description:'A recurring visitor with a delicate dust tail. One of the shortest known cometary orbits.',scope:5,dish:5,coins:230,xp:198,icon:'☄',kind:'comet'},
    {id:'pulsar',name:'Crab Pulsar',short:'PSR B0531+21',type:'PULSAR · RADIO SOURCE',distance:'6,500 light-years',mag:'+16.5',exposure:'600 s',description:'A rapidly rotating neutron star, detected through its precisely timed radio pulses.',scope:6,dish:5,coins:360,xp:310,icon:'✳',kind:'star'},
    {id:'exoplanet',name:'Kepler-186f',short:'KEPLER-186F',type:'EXOPLANET CANDIDATE',distance:'582 light-years',mag:'+14.6',exposure:'900 s',description:'A small world in the habitable zone of a distant red dwarf, revealed by precision photometry.',scope:6,dish:6,coins:480,xp:400,icon:'◉',kind:'planet'}
  ];
  const milestones = [0,10,20,30,40,50];
  const milestoneLabels = ['Start observing','Thermal imaging','Radio observation','Space centre','Space telescope','Planet exploration'];
  const milestoneDetails = ['Your first observing session begins here.','Heat mode reveals infrared objects hidden from ordinary optics.','Build a radio stand and search the sky in long wavelengths.','A dedicated research campus brings your whole operation indoors.','Construct and launch a satellite with a space telescope.','Build a rocket and visit the worlds you have studied.'];
  let state = loadState();
  let activeMode='optical', activeObject='moon', shopTab='scope', captureTimer=0, timerLoop=null, scanCount=0, expedition=false, soundOn=false;
  const discovered=new Set(state.discovered||['moon']);
  const captured=state.captured||{};
  const eventIds=['moon','venus','jupiter','orion','comet','andromeda','saturn'];
  function loadState(){try{return {...{coins:0,xp:0,scope:1,dish:1,photos:0,spaceTelescope:false,rocket:false,expedition:false,discovered:['moon'],captured:{}},...JSON.parse(localStorage.getItem(STORE)||'{}')}}catch{return {coins:0,xp:0,scope:1,dish:1,photos:0,spaceTelescope:false,rocket:false,expedition:false,discovered:['moon'],captured:{}}}}
  function save(){state.discovered=[...discovered];localStorage.setItem(STORE,JSON.stringify(state))}
  function levelFor(xp=state.xp){let l=0,remaining=xp;while(remaining>=xpToNext(l)&&l<99){remaining-=xpToNext(l);l++}return l}
  function xpToNext(level){return Math.round(100+level*18)}
  function xpInLevel(){let remaining=state.xp,l=0;while(remaining>=xpToNext(l)&&l<99){remaining-=xpToNext(l);l++}return remaining}
  function rankName(l){return l>=50?'MISSION COMMANDER':l>=40?'ORBITAL SCIENTIST':l>=30?'FACILITY DIRECTOR':l>=20?'RADIO ASTRONOMER':l>=10?'SENIOR ASTRONOMER':l>=5?'ASTRONOMER':'TRAINEE'}
  function unlocked(o){return state.scope>=o.scope&&(state.dish>=o.dish||o.scope<=3||discovered.has(o.id))}
  function getObject(){return objects.find(o=>o.id===activeObject)||objects[0]}
  function discoveredObjects(){return objects.filter(o=>discovered.has(o.id)&&unlocked(o))}
  function num(v){return Math.floor(v).toLocaleString('en-US')}
  function refresh(){
    const level=levelFor();$('#coins').textContent=num(state.coins);$('#xp').textContent=num(state.xp);$('#level').textContent=String(level).padStart(2,'0');$('#rank').textContent=rankName(level);
    const progress=xpInLevel(),need=xpToNext(level);$('#xpProgress').style.width=`${Math.min(100,progress/need*100)}%`;$('#xpProgressText').textContent=`${num(progress)} / ${num(need)} XP`;$('#xpProgressLabel').textContent=`LEVEL ${level} PROGRESS`;
    const next=milestones.findIndex((m,i)=>i>0&&level<m);const idx=next<0?5:next;$('#nextUnlock').textContent=level>=50?'ALL MILESTONES ACHIEVED':`LEVEL ${milestones[idx]} MILESTONE`;$('#nextUnlockText').textContent=level>=50?'Your research frontier is limitless':`Reach level ${milestones[idx]} to unlock ${milestoneLabels[idx].toLowerCase()}`;
    $$('.milestone-dots span').forEach((el,i)=>el.classList.toggle('reached',level>=milestones[i]));
    $('#heatMode').classList.toggle('locked',level<10);$('#heatMode').innerHTML=level>=10?'<span class="mode-glyph">◌</span><span>HEAT</span>':'<span class="mode-glyph">◌</span><span>HEAT <i>LV 10</i></span>';
    $('#radioMode').classList.toggle('locked',level<20);$('#radioMode').innerHTML=level>=20?'<span class="mode-glyph">⌁</span><span>RADIO</span>':'<span class="mode-glyph">⌁</span><span>RADIO <i>LV 20</i></span>';
    $('#modeBadge').classList.toggle('hidden',activeMode==='optical');$('#modeBadge').textContent=activeMode==='heat'?'THERMAL IMAGING':'RADIO FREQUENCY';$('#skyStage').classList.toggle('heat-view',activeMode==='heat');$('#skyStage').classList.toggle('radio-view',activeMode==='radio');
    $('#dishName').textContent=`DISH ARRAY · MK ${['I','II','III','IV','V','VI'][state.dish-1]}`;$('#dishCopy').textContent=`${state.dish===1?'Scanning improves with dish upgrades':dishDescriptions[state.dish-1]}`;
    renderCatalog();renderObject();renderCanvasEquipment();save();
  }
  function renderCatalog(){
    let found=discoveredObjects();if(expedition)found=found.filter(o=>o.id==='moon'||o.scope<=state.scope);$('#catalogCount').textContent=String(found.length).padStart(2,'0');
    $('#catalogList').innerHTML=found.map(o=>`<div class="catalog-item ${o.id===activeObject?'selected':''}" data-id="${o.id}"><span class="catalog-thumb ${o.kind}">${o.icon}</span><span><span class="catalog-name">${o.name}</span><span class="catalog-sub">${o.short} · ${o.type.split(' ')[0]}</span></span><span class="catalog-lock">${captured[o.id]?'✓ ARCHIVED':'READY'}</span></div>`).join('')||'<div class="archive-empty">No signals in range.<br>Run a dish scan to search the sky.</div>';
    $$('.catalog-item').forEach(el=>el.addEventListener('click',()=>selectObject(el.dataset.id)));
  }
  function renderObject(){
    const o=getObject();$('#objectName').textContent=o.name;$('#objectType').textContent=o.type;$('#objectDescription').textContent=o.description;$('#objectDistance').textContent=o.distance;$('#objectMagnitude').textContent=o.mag;$('#objectExposure').textContent=o.exposure;$('#objectIndex').textContent=`${String(Math.max(1,discoveredObjects().findIndex(x=>x.id===o.id)+1)).padStart(2,'0')} / ${String(discoveredObjects().length).padStart(2,'0')}`;$('#skyLabelText').textContent=`${o.short} · ${o.distance.toUpperCase()}`;
    const visual=$('#objectVisual');visual.className=`object-visual visual-${o.kind}`;visual.innerHTML=`<div class="object-glow"></div><div class="object-disc ${o.kind}"></div><span class="visual-star star-a"></span><span class="visual-star star-b"></span><span class="visual-star star-c"></span><div class="object-orbit"></div>`;
    const remaining=Math.max(0,(captured[o.id]||0)-Date.now());const btn=$('#captureBtn');btn.disabled=remaining>0||(!expedition&&activeMode==='radio');btn.querySelector('.capture-label').innerHTML=remaining>0?`COOLDOWN ${Math.ceil(remaining/1000)}s<small>THIS OBJECT IS RECHARGING</small>`:activeMode==='radio'?'RADIO ARRAY ACTIVE<small>SWITCH TO OPTICAL TO PHOTOGRAPH</small>':'CAPTURE IMAGE<small>ARCHIVE TO RESEARCH LOG</small>';
    $('#cooldownText').textContent=remaining>0?'OBJECT EXPOSURE COOLING':'READY FOR EXPOSURE';$('#cooldownProgress').style.width=remaining>0?`${Math.max(3,remaining/20000*100)}%`:'100%';
    $('#skyStage').dataset.kind=o.kind;
  }
  function selectObject(id){if(!discovered.has(id))return;activeObject=id;renderObject();renderCatalog();}
  function toast(title,sub='',gold=false){const el=document.createElement('div');el.className=`toast${gold?' gold':''}`;el.innerHTML=`${title}${sub?`<small>${sub}</small>`:''}`;$('#toasts').appendChild(el);setTimeout(()=>el.remove(),3400)}
  function unlockNotice(level){if(milestones.includes(level)){const i=milestones.indexOf(level);toast(`MILESTONE · LEVEL ${level}`,`${milestoneLabels[i]} unlocked`,true);if(level===30)toast('SPACE CENTRE AVAILABLE','Build your research campus in Research.');if(level===40)toast('ORBITAL TELESCOPE AVAILABLE','Construct a space telescope in Research.');if(level===50)toast('PLANETARY EXPLORATION AVAILABLE','Build your rocket in Research.')}}
  function capture(){const o=getObject();const remaining=(captured[o.id]||0)-Date.now();if(remaining>0)return toast('IMAGE STILL COOLING',`Wait ${Math.ceil(remaining/1000)} seconds before capturing ${o.name}.`);if(activeMode==='radio')return toast('RADIO OBSERVATION ACTIVE','Switch to optical mode to expose a photograph.');
    const levelBefore=levelFor();const multiplier=expedition?50:state.spaceTelescope?10:1;const coin=Math.round(o.coins*multiplier),earnedXp=Math.round(o.xp*(expedition?2:1));state.coins+=coin;state.xp+=earnedXp;state.photos++;captured[o.id]=Date.now()+15000;renderObject();refresh();
    const levelAfter=levelFor();toast(`IMAGE ARCHIVED · ${o.name}`,`+${num(coin)} credits  /  +${num(earnedXp)} XP${multiplier>1?`  /  ×${multiplier} expedition` : ''}`,true);if(levelAfter>levelBefore)for(let l=levelBefore+1;l<=levelAfter;l++)unlockNotice(l);save();
  }
  function scan(){scanCount++;const candidates=objects.filter(o=>!discovered.has(o.id)&&state.scope>=o.scope&&state.dish>=o.dish);if(candidates.length){const target=candidates[(scanCount*7+state.dish*3)%candidates.length];discovered.add(target.id);refresh();selectObject(target.id);toast('NEW SIGNAL RESOLVED',`${target.name} added to the sky catalog.`,true)}else{const level=levelFor();if(level>=10&&!discovered.has('infrared')){discovered.add('infrared');toast('THERMAL SIGNATURE DETECTED','A hidden infrared source shimmers beyond the catalog.')}else toast('SKY SCAN COMPLETE',`No new objects. MK ${['I','II','III','IV','V','VI'][state.dish-1]} array: ${state.dish>=5?'deep space':'upgrade your receiver to extend range'}.`)} }
  function openModal(content){$('#modalContent').innerHTML=content;$('#modalBackdrop').classList.remove('hidden');$('#modal').scrollTop=0}
  function closeModal(){$('#modalBackdrop').classList.add('hidden')}
  function shop(){shopTab='scope';renderShop()}
  function renderShop(){
    const isScope=shopTab==='scope';const current=isScope?state.scope:state.dish;const names=isScope?telescopeNames:dishNames;const descriptions=isScope?scopeDescriptions:dishDescriptions;const costs=isScope?telescopeCosts:dishCosts;const level=levelFor();
    let cards=names.map((name,i)=>{const stage=i+1,owned=stage<=current,price=costs[i];let afford=state.coins>=price,prereq=isScope?stage<=current+1:true;let disabled=owned||!afford||!prereq;let button=owned?'INSTALLED':!prereq?'UPGRADE PREVIOUS':!afford?'INSUFFICIENT CREDITS':`PURCHASE · ◈ ${num(price)}`;return `<article class="shop-card ${owned?'owned':''}"><div class="shop-card-top"><h3>${name}</h3><span class="card-status">${owned?'✓ INSTALLED':`STAGE ${String(stage).padStart(2,'0')}`}</span></div><p>${descriptions[i]}</p><span class="price">${owned?'ACTIVE SYSTEM':`◈ ${num(price)} <span>credits</span>`}</span><button class="buy-button" data-buy="${isScope?'scope':'dish'}" data-stage="${stage}" ${disabled?'disabled':''}>${button}</button></article>`}).join('');
    openModal(`<div class="modal-kicker">EQUIPMENT PROCUREMENT / ${String(state.scope).padStart(2,'0')} OPTICS</div><h2 class="modal-title">The equipment shop</h2><p class="modal-intro">Invest in better instruments to resolve new objects. Captured light funds the next leap in your research.</p><div class="shop-tabs"><button class="shop-tab ${isScope?'active':''}" data-tab="scope">TELESCOPE SYSTEMS</button><button class="shop-tab ${!isScope?'active':''}" data-tab="dish">DISH ARRAY</button></div><div class="shop-grid">${cards}</div><div class="shop-footer">CREDITS AVAILABLE: <b style="color:#e2c47f">◈ ${num(state.coins)}</b> &nbsp;·&nbsp; ${isScope?`CURRENT OPTICS: ${telescopeNames[current-1]}`:`CURRENT ARRAY: ${dishNames[state.dish-1]}`}<br>Each astronomical object has its own 15 second exposure cooldown.</div>`);
    $$('.shop-tab').forEach(b=>b.onclick=()=>{shopTab=b.dataset.tab;renderShop()});$$('[data-buy]').forEach(b=>b.onclick=()=>purchase(b.dataset.buy,Number(b.dataset.stage)));
  }
  function purchase(type,stage){const isScope=type==='scope',current=isScope?state.scope:state.dish,cost=(isScope?telescopeCosts:dishCosts)[stage-1];if(stage!==current+1||state.coins<cost)return;state.coins-=cost;if(isScope)state.scope=stage;else state.dish=stage;toast(isScope?'OPTICS UPGRADED':'DISH ARRAY UPGRADED',isScope?`${telescopeNames[stage-1]} installed.`:`${dishNames[stage-1]} online. Scan the sky for new signals.`,true);refresh();renderShop()}
  function research(){const level=levelFor();const actions=[];
    if(level<30)actions.push(`<div class="research-tile"><span class="tile-icon">⌁</span><b>THERMAL IMAGING</b><small>Unlock at level 10. Infrared signatures reveal cold clouds and hidden objects.</small></div>`);else actions.push(`<div class="research-tile"><span class="tile-icon">⌁</span><b>SPACE CENTRE</b><small>Research campus operational · all ground equipment relocated indoors.</small></div>`);
    actions.push(`<div class="research-tile"><span class="tile-icon">◉</span><b>RADIO OBSERVATION</b><small>${level>=20?'Radio stand unlocked. Select RADIO mode and scan.':'Unlocks at level 20 · reveals radio-only objects.'}</small></div>`);
    let facility='';if(level>=30)facility+=`<div class="expedition-card"><div><h3>North Ridge Space Centre</h3><p>Observatory · research wing · launch complex</p></div><span class="card-status">● ACTIVE</span></div>`;else facility+=`<div class="expedition-card"><div><h3>Space Centre</h3><p>Unlock a full research facility at level 30.</p></div><button disabled>LEVEL 30</button></div>`;
    if(level>=40){facility+=`<div class="expedition-card"><div><h3>Orbital space telescope</h3><p>${state.spaceTelescope?'In orbit · photographs pay 10× credits':'Build and launch a telescope satellite.'}</p></div><button data-action="telescope" ${state.spaceTelescope?'disabled':''}>${state.spaceTelescope?'IN ORBIT':'BUILD · ◈ 3,500'}</button></div>`}else facility+=`<div class="expedition-card"><div><h3>Orbital space telescope</h3><p>Unlock at level 40 · 10× photo credit rewards.</p></div><button disabled>LEVEL 40</button></div>`;
    if(level>=50){facility+=`<div class="expedition-card"><div><h3>${state.expedition?'Planetary expedition · ACTIVE':'Planet exploration rocket'}</h3><p>${state.expedition?'Photographs from the field pay 50× normal rewards.':'Build your rocket, then depart for a planetary field mission.'}</p></div><button data-action="rocket" ${state.expedition?'disabled':''}>${state.expedition?'ON MISSION':state.rocket?'LAUNCH':'BUILD · ◈ 8,000'}</button></div>`}else facility+=`<div class="expedition-card"><div><h3>Planet exploration rocket</h3><p>Unlock at level 50 · field photographs pay 50× normal rewards.</p></div><button disabled>LEVEL 50</button></div>`;
    openModal(`<div class="modal-kicker">FIELD LAB / RESEARCH SYSTEMS</div><h2 class="modal-title">Research & development</h2><p class="modal-intro">Your career level unlocks new observation methods and larger facilities. Current level ${level} · ${rankName(level)}.</p><div class="research-grid">${actions.join('')}</div>${facility}<div class="shop-footer">A permanent night keeps operations running continuously. Dish scans and telescope captures both contribute to your research archive.</div>`);
    $$('[data-action]').forEach(b=>b.onclick=()=>{if(b.dataset.action==='telescope'){if(state.spaceTelescope||state.coins<3500)return;state.coins-=3500;state.spaceTelescope=true;toast('SPACE TELESCOPE IN ORBIT','Photographic credit yield multiplied by 10.',true)}else if(b.dataset.action==='rocket'){if(!state.rocket){if(state.coins<8000)return;state.coins-=8000;state.rocket=true;toast('LAUNCH VEHICLE ASSEMBLED','Mission systems are go. Prepare for planetary exploration.',true)}else{state.expedition=true;expedition=true;activeObject='moon';toast('PLANETARY FIELD MISSION','Expedition images are worth 50× normal photo credits.',true)}}refresh();research()});
  }

  function archive(){
    const rows=objects.filter(o=>captured[o.id]).map(o=>`<div class="archive-row"><div class="archive-thumb visual-${o.kind}">${o.icon}</div><div><b>${o.name}</b><small>${o.type} · ${o.distance}</small></div><span>${captured[o.id]?'✓ CAPTURED':'—'}</span></div>`).join('');
    openModal(`<div class="modal-kicker">OBSERVATION ARCHIVE / ${String(state.photos).padStart(2,'0')} FILES</div><h2 class="modal-title">Captured imagery</h2><p class="modal-intro">Every completed exposure is preserved in the research log.</p><div class="archive-list">${rows||'<div class="archive-empty">No archived images yet.<br>Capture a target to begin your record.</div>'}</div>`);
  }

  function calendar(){
    const events=objects.filter(o=>eventIds.includes(o.id));
    openModal(`<div class="modal-kicker">NIGHT SKY CALENDAR / PERMANENT NIGHT</div><h2 class="modal-title">Celestial events</h2><p class="modal-intro">Long-range observing windows and seasonal targets for North Ridge Station.</p><div class="event-grid">${events.map((o,i)=>`<article class="event-card"><div class="event-date"><b>${String(i+2).padStart(2,'0')}</b><small>JAN</small></div><div><b>${o.name}</b><small>${o.type} · ${o.distance}</small></div><span class="event-status">${discovered.has(o.id)?'DETECTED':'PENDING'}</span></article>`).join('')}</div>`);
  }

  function setMode(mode){
    if(mode==='heat'&&levelFor()<10){toast('THERMAL IMAGING LOCKED','Reach level 10 to unlock heat mode.');return}
    if(mode==='radio'&&levelFor()<20){toast('RADIO OBSERVATION LOCKED','Reach level 20 to unlock radio mode.');return}
    activeMode=mode;
    refresh();
  }

  function initCanvas(){
    const canvas=$('#skyCanvas');
    if(!canvas)return;
    const ctx=canvas.getContext('2d');
    let stars=[];
    function resize(){const r=canvas.getBoundingClientRect();canvas.width=Math.max(1,Math.floor(r.width*devicePixelRatio));canvas.height=Math.max(1,Math.floor(r.height*devicePixelRatio));ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);stars=Array.from({length:150},(_,i)=>({x:(i*73%997)/997*r.width,y:(i*191%991)/991*r.height,a:0.2+(i%7)*0.09,r:i%9===0?1.3:0.55+(i%3)*0.2}))}
    function draw(){
      const w=canvas.width/devicePixelRatio,h=canvas.height/devicePixelRatio;
      ctx.clearRect(0,0,w,h);
      const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#07131f');g.addColorStop(0.65,'#0b1a25');g.addColorStop(1,'#151d20');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
      stars.forEach(s=>{ctx.globalAlpha=s.a*(0.82+0.18*Math.sin(Date.now()/900+s.x));ctx.fillStyle='#dce8e8';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill()});ctx.globalAlpha=1;
      requestAnimationFrame(draw);
    }
    resize();window.addEventListener('resize',resize);draw();
  }

  function renderCanvasEquipment(){
    const stage=$('#skyStage');
    if(!stage)return;
    stage.dataset.scope=String(state.scope);
    stage.dataset.dish=String(state.dish);
  }

  expedition=state.expedition||false;
  if(expedition)activeObject='moon';
  $('#captureBtn').addEventListener('click',capture);
  $('#scanBtn').addEventListener('click',scan);
  $('#shopBtn').addEventListener('click',shop);
  $('#dishShopBtn').addEventListener('click',shop);
  $('#calendarBtn').addEventListener('click',calendar);
  $('#modalClose').addEventListener('click',closeModal);
  $('#modalBackdrop').addEventListener('click',e=>{if(e.target.id==='modalBackdrop')closeModal()});
  $('#opticalMode').addEventListener('click',()=>setMode('optical'));
  $('#heatMode').addEventListener('click',()=>setMode('heat'));
  $('#radioMode').addEventListener('click',()=>setMode('radio'));
  $('#fullscreenBtn').addEventListener('click',()=>{$('#skyStage').classList.toggle('fullscreen')});
  $('#soundBtn').addEventListener('click',()=>{soundOn=!soundOn;$('#soundBtn').classList.toggle('active',soundOn);toast(soundOn?'AMBIENT AUDIO ON':'AMBIENT AUDIO OFF')});
  $$('.rail-btn[data-view]').forEach(btn=>btn.addEventListener('click',()=>{$$('.rail-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');if(btn.dataset.view==='research')research();else if(btn.dataset.view==='archive')archive()}));

  initCanvas();
  refresh();
  timerLoop=setInterval(()=>{renderObject();const now=new Date();$('#utcClock').textContent=`${String(now.getUTCHours()).padStart(2,'0')}:${String(now.getUTCMinutes()).padStart(2,'0')}:${String(now.getUTCSeconds()).padStart(2,'0')} UTC`},250);
})();
