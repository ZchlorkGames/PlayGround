import * as THREE from 'three';

const viewport=document.querySelector('#viewport');
const scene=new THREE.Scene();scene.background=new THREE.Color('#08131f');scene.fog=new THREE.FogExp2('#08131f',.009);
const camera=new THREE.PerspectiveCamera(36,innerWidth/innerHeight,.1,180);camera.position.set(0,19,26);camera.lookAt(0,0,0);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;viewport.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0x9acfff,0x24313d,2.1));const key=new THREE.DirectionalLight(0xd0e9ff,3.2);key.position.set(-7,16,10);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);
const colors={cyan:0x63e1d4,blue:0x70bfff,amber:0xf0b96f,lime:0x9bd786,pink:0xe98eaf};
const mat=(color,roughness=.65,metalness=.1,extra={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...extra});
const M={floor:mat('#172936',.84,.32),wall:mat('#263b49',.58,.55),trim:mat('#658193',.4,.75),dark:mat('#0a1823',.48,.5),glass:mat('#7ac9ee',.15,.22,{transparent:true,opacity:.2,side:THREE.DoubleSide}),white:mat('#d6e5ec',.5,.25),sofa:mat('#348f91',.72),cushion:mat('#e0b683'),plant:mat('#4fbb80',.55),wood:mat('#8c654d',.64),purple:mat('#8c70cd',.5),screen:mat('#173e53',.25,.25,{emissive:'#14465a',emissiveIntensity:.7})};
const boxGeo=new THREE.BoxGeometry(1,1,1);
function box(parent,x,y,z,w,h,d,material,opts={}){const m=new THREE.Mesh(boxGeo,material);m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=opts.cast!==false;m.receiveShadow=true;parent.add(m);return m}
function cyl(parent,x,y,z,r,h,material,segments=16){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,segments),material);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m}
function sphere(parent,x,y,z,r,material,sx=16,sy=12){const m=new THREE.Mesh(new THREE.SphereGeometry(r,sx,sy),material);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m}
function line(parent,points,color=0x6ee5dc,opacity=.55){const g=new THREE.BufferGeometry().setFromPoints(points.map(p=>new THREE.Vector3(...p)));const l=new THREE.Line(g,new THREE.LineBasicMaterial({color,transparent:true,opacity}));parent.add(l);return l}
const ship=new THREE.Group();scene.add(ship);
const roomDefs=[
{id:'observatory',name:'Cockpit & Observatory',short:'COCKPIT',desc:'Take the pilot’s chair beneath the glass dome. The universe is waiting to be found.',x:6,z:-3,accent:colors.cyan},
{id:'chill',name:'The Chill Zone',short:'CHILL ZONE',desc:'Kick back between the stars. A familiar movie night feels a million light-years from home.',x:-6,z:-3,accent:colors.pink},
{id:'galley',name:'Galley & Kitchen',short:'GALLEY',desc:'The ship’s little kitchen turns stored supplies into warm meals and a taste of home.',x:0,z:-3,accent:colors.amber},
{id:'bedroom',name:'Crew Quarters',short:'BEDROOM',desc:'A quiet bunk, a porthole, and a few personal things from back on Earth.',x:-6,z:3,accent:colors.blue},
{id:'garden',name:'Hydroponics Bay',short:'GROW BAY',desc:'Living greens turn light, water, and care into fresh food and breathable air.',x:0,z:3,accent:colors.lime},
{id:'engineering',name:'Engineering',short:'ENGINEERING',desc:'The humming heart of the Odyssey. Keep the recycler clean and shields ready.',x:6,z:3,accent:colors.amber}
];
const roomMeshes={};
// Hull foundation and rooms
box(ship,0,-.45,0,18.3,.55,12.1,M.dark);box(ship,0,-.13,0,17.8,.12,11.6,M.trim);
box(ship,0,-.05,0,16.9,.12,10.8,M.floor);
// subtle deck lines
for(let x=-8;x<=8;x+=1)line(ship,[[x,.02,-5.3],[x,.02,5.3]],0x557183,.1);for(let z=-5;z<=5;z+=1)line(ship,[[-8.3,.021,z],[8.3,.021,z]],0x557183,.09);
// hull perimeter rail, intentionally open so every room remains visible
const rail=mat('#334e5d',.35,.8);box(ship,0,.63,-5.57,17.8,1.35,.18,rail);box(ship,0,.63,5.57,17.8,1.35,.18,rail);box(ship,-8.78,.63,0,.18,1.35,11.3,rail);box(ship,8.78,.63,0,.18,1.35,11.3,rail);
for(let x=-8.2;x<=8.2;x+=2.05){box(ship,x,.65,-5.48,.045,1.4,.035,M.trim);box(ship,x,.65,5.48,.045,1.4,.035,M.trim)}
for(const r of roomDefs){const g=new THREE.Group();g.position.set(r.x,0,r.z);ship.add(g);roomMeshes[r.id]=g;
 // low walls and rounded-corner industrial room frames; openings form a central passage
 const roomMat=mat(new THREE.Color(r.accent).multiplyScalar(.34),.6,.62);
 box(g,0,.05,0,5.25,.12,4.95,M.floor);
 box(g,0,.72,-2.43,5.25,1.42,.12,roomMat);box(g,-2.57,.72,0,.12,1.42,4.95,roomMat);box(g,2.57,.72,0,.12,1.42,4.95,roomMat);
 // divide rooms with wide walk-through gaps on the inward-facing edges
 if(r.z<0){box(g,-1.72,.72,2.43,1.85,1.42,.12,roomMat);box(g,1.72,.72,2.43,1.85,1.42,.12,roomMat)}else{box(g,-1.72,.72,-2.43,1.85,1.42,.12,roomMat);box(g,1.72,.72,-2.43,1.85,1.42,.12,roomMat)}
 // bright perimeter traces and floor-zone corner lights
 const points=[[-2.5,.13,-2.34],[2.5,.13,-2.34],[2.5,.13,2.34],[-2.5,.13,2.34],[-2.5,.13,-2.34]];line(g,points,r.accent,.28);
 for(const [a,b] of [[-2.25,-2.18],[2.25,-2.18],[-2.25,2.18],[2.25,2.18]]){const lamp=new THREE.Mesh(new THREE.BoxGeometry(.13,.035,.13),new THREE.MeshBasicMaterial({color:r.accent}));lamp.position.set(a,.14,b);g.add(lamp)}
}
// Central passage, connecting all six compartments
box(ship,0,.035,0,1.4,.11,10.5,mat('#203846',.72,.35));for(const z of [-4.6,-2.1,0,2.1,4.6]){box(ship,0,.1,z,.8,.025,.055,mat('#68cfc4',.4,.4,{emissive:'#22665e',emissiveIntensity:.25}))}
// console details for each room
function chair(parent,x,z,material=M.dark,rotation=0){const c=new THREE.Group();c.position.set(x,.12,z);c.rotation.y=rotation;parent.add(c);box(c,0,.22,0,.68,.16,.68,material);box(c,0,.62,-.28,.68,.8,.15,material);cyl(c,0,.07,0,.19,.12,M.trim);return c}
function console(parent,x,z,w=1.6){box(parent,x,.48,z,w,.16,.72,M.dark);box(parent,x,.58,z-.02,w*.88,.035,.48,M.screen);for(let i=-1;i<=1;i++)box(parent,x+i*w*.31,.59,z+.27,.12,.025,.08,mat('#76dfcf',.4,.2,{emissive:'#55bfae',emissiveIntensity:.6}))}
function tv(parent,x,z){box(parent,x,.98,z,1.45,.88,.12,M.dark);box(parent,x,.99,z-.07,1.29,.7,.02,mat('#172c40',.18,.2,{emissive:'#214f70',emissiveIntensity:.8}));line(parent,[[x-.48,1.12,z-.09],[x-.2,1.28,z-.09],[x+.08,1.03,z-.09],[x+.44,1.2,z-.09]],0x71dad0,.75)}
function plantPot(parent,x,z,scale=1){cyl(parent,x,.32*scale,z,.31*scale,.45*scale,M.dark);for(let i=0;i<5;i++){const a=i*Math.PI*2/5;const leaf=new THREE.Mesh(new THREE.SphereGeometry(.12*scale,8,6),M.plant);leaf.scale.set(.55,1.9,1);leaf.position.set(x+Math.cos(a)*.12*scale,.67*scale,z+Math.sin(a)*.12*scale);leaf.rotation.z=Math.cos(a)*-.65;leaf.rotation.x=Math.sin(a)*.65;parent.add(leaf)}sphere(parent,x,.73*scale,z,.11*scale,mat('#b4e773'))}
// observatory: panoramic glass dome, astronomer's telescope and star projection
{
 const g=roomMeshes.observatory;
 const dome=new THREE.Mesh(new THREE.SphereGeometry(3.0,32,18,0,Math.PI*2,0,Math.PI/2),M.glass);dome.position.set(0,1.22,0);dome.scale.set(.95,.56,1.12);g.add(dome);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(2.82,.065,8,48),M.trim);ring.rotation.x=Math.PI/2;ring.position.y=1.22;ring.scale.set(.95,1.12,1);g.add(ring);
 for(let i=0;i<7;i++){const a=i*Math.PI*2/7;const st=new THREE.Mesh(new THREE.SphereGeometry(.028,6,6),new THREE.MeshBasicMaterial({color:0xe3fbff}));st.position.set(Math.cos(a)*2.1,1.6+Math.sin(i*3)*.65,Math.sin(a)*2.3);g.add(st)}
 cyl(g,-1.35,.35,-.65,.32,.5,M.trim);const telescope=new THREE.Mesh(new THREE.CylinderGeometry(.13,.18,1.5,16),mat('#b9ccd4',.32,.78));telescope.position.set(-1.35,1.02,-.65);telescope.rotation.z=-.75;g.add(telescope);sphere(g,-1.88,1.55,-.65,.2,mat('#68d7e8',.15,.4,{emissive:'#269ab0',emissiveIntensity:.55}));console(g,.55,-1.25,1.6);chair(g,.5,-.35,M.white,.1);
}
// chill zone
{
 const g=roomMeshes.chill;tv(g,0,-2.05);box(g,0,.16,.1,2.8,.2,1.35,M.wood);
 // L-shaped sofa made from soft modular cushions
 box(g,-.9,.42,1.28,2.45,.48,.72,M.sofa);box(g,-1.76,.55,.37,.72,.72,2.35,M.sofa);
 for(let x=-1.75;x<.25;x+=.65)box(g,x,.7,1.19,.58,.17,.62,mat('#48b2ac'));
 for(let z=-.4;z<1.6;z+=.63)box(g,-1.76,.78,z,.53,.2,.56,mat('#48b2ac'));
 const bean=new THREE.Mesh(new THREE.SphereGeometry(.66,18,12),M.purple);bean.scale.set(1,.68,.82);bean.position.set(1.48,.53,.95);bean.castShadow=true;g.add(bean);sphere(g,1.05,.86,.63,.1,M.cushion);plantPot(g,2,-1.6,.82);
}
// galley
{
 const g=roomMeshes.galley;box(g,-.8,.38,-1.6,2.9,.68,.82,M.white);box(g,-.8,.75,-1.6,2.98,.09,.9,M.trim);for(let x=-1.7;x<.3;x+=.68)box(g,x,.22,-1.17,.54,.42,.09,M.dark);
 box(g,1.65,.39,-1.6,.92,.72,.88,M.dark);box(g,1.65,.78,-1.6,.98,.08,.92,M.trim);for(let i=0;i<3;i++)cyl(g,1.42+i*.23,.84,-1.6,.075,.025,mat('#f3b974'));
 box(g,-1,.89,-2.15,1.7,.58,.08,M.dark);for(let i=0;i<3;i++)box(g,-1.55+i*.54,.9,-2.21,.38,.38,.02,M.screen);
 box(g,.45,.28,.8,1.05,.38,.85,M.wood);cyl(g,.45,.56,.8,.39,.2,M.white);cyl(g,.45,.68,.8,.32,.08,mat('#74ddc9'));
}
// bedroom
{
 const g=roomMeshes.bedroom;box(g,.2,.34,.65,2.55,.55,2.3,M.dark);box(g,.2,.65,.55,2.45,.22,2.2,mat('#a7bbcc'));box(g,.2,.78,-.18,2.38,.22,.62,mat('#dde2df'));box(g,.2,1.05,-.53,2.65,.95,.15,M.wood);
 for(let x=-.6;x<=.6;x+=1.2)sphere(g,x,.76,-.38,.1,M.white);box(g,-1.8,.5,-1.35,.8,1,.65,M.wood);box(g,-1.8,1.04,-1.35,.85,.1,.7,M.trim);sphere(g,-1.8,1.14,-1.35,.12,mat('#f6d79c',.4,.1,{emissive:'#f6c580',emissiveIntensity:1.2}));
 // porthole
 cyl(g,1.45,1.32,-2.35,.68,.11,M.trim,32);const port=new THREE.Mesh(new THREE.CircleGeometry(.55,32),mat('#132e49',.2,.3,{emissive:'#13395a',emissiveIntensity:.8}));port.rotation.x=0;port.position.set(1.45,1.32,-2.285);g.add(port);plantPot(g,1.8,1.35,.75);
}
// hydroponics: stacked grow lights and crops
{
 const g=roomMeshes.garden;for(const x of [-1.65,1.65]){box(g,x,.56,0,.78,1.08,4.15,M.dark);for(let s=0;s<3;s++){const z=-1.3+s*1.3;box(g,x,.25+s*.3,z,.72,.08,1.08,M.trim);for(let p=-1;p<=1;p++)plantPot(g,x+p*.2,z,.49);box(g,x,.86+s*.3,z,.76,.045,1.1,mat('#d8fff1',.3,.1,{emissive:'#88ffd4',emissiveIntensity:1.3}))}}
 box(g,0,.25,-.2,1.45,.5,1.2,M.dark);for(let i=0;i<4;i++)plantPot(g,-.48+i*.32,-.18,.75);box(g,0,1.18,-2.1,2.7,.16,.24,M.trim);
}
// engineering
{
 const g=roomMeshes.engineering;for(let i=0;i<3;i++){const x=-1.6+i*1.6;cyl(g,x,.56,-.95,.58,1.05,M.dark,24);cyl(g,x,.57,-.95,.47,.86,mat(i===1?'#245868':'#34505b',.4,.65,{emissive:i===1?'#14889a':'#163b4b',emissiveIntensity:.8}),24);for(let j=0;j<4;j++){const a=j*Math.PI/2;const p=new THREE.Mesh(new THREE.BoxGeometry(.07,.08,.75),mat('#81e5d9',.35,.4,{emissive:'#4bc5ba',emissiveIntensity:.5}));p.position.set(x+Math.cos(a)*.45,.55,-.95+Math.sin(a)*.45);p.rotation.y=-a;g.add(p)}}
 console(g,0,1.55,1.55,2.6);for(let i=0;i<4;i++)box(g,-1.65+i*1.1,.55,2.08,.72,.68,.46,M.dark);for(let i=0;i<4;i++)box(g,-1.65+i*1.1,.58,1.83,.48,.26,.025,mat(i===2?'#b46e52':'#245264',.2,.2,{emissive:i===2?'#af5232':'#157288',emissiveIntensity:.7}));
}
// A deep starfield: tiny pinprick lights and far-off colored wonders
{
 const positions=[],tints=[];for(let i=0;i<1500;i++){const theta=Math.random()*Math.PI*2,phi=Math.acos(2*Math.random()-1),r=40+Math.random()*65;positions.push(r*Math.sin(phi)*Math.cos(theta),r*Math.cos(phi),r*Math.sin(phi)*Math.sin(theta));const c=new THREE.Color().setHSL(.52+Math.random()*.18,.28+Math.random()*.4,.65+Math.random()*.34);tints.push(c.r,c.g,c.b)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(tints,3));scene.add(new THREE.Points(geo,new THREE.PointsMaterial({size:.11,vertexColors:true,transparent:true,opacity:.88,sizeAttenuation:true})));
 // distant planet and nebula glow as landmarks in the panorama
 const planetMat=mat('#a76fbd',.75,.15,{emissive:'#512d83',emissiveIntensity:.55});sphere(scene,-19,8,-33,3.8,planetMat,40,28);sphere(scene,-19,8,-33,4.05,mat('#bd85d6',.4,.25,{transparent:true,opacity:.18}),32,24);
 const moon=sphere(scene,22,12,-40,2.2,mat('#4b89b3',.7,.1,{emissive:'#163c69',emissiveIntensity:.5}),32,20);moon.rotation.z=.3;
 const glow=sphere(scene,14,18,-57,5,mat('#8049a4',1,0,{transparent:true,opacity:.12,emissive:'#582c87',emissiveIntensity:.5}),24,16);
}
const state={room:'observatory',day:1,seconds:0,food:78,water:82,oxygen:91,discoveries:0,alert:false,alertTimer:0,alertDone:false,stardate:8*60+42,toastTimer:null,log:[],morale:72,sound:true};
const anomalies=[
 {name:'Verdant exoplanet',kind:'POSSIBLE HABITABLE WORLD',icon:'◉',distance:'0.8 AU',desc:'A blue-green world with a thin atmosphere. A promising new home.',reward:{oxygen:7,food:5}},
 {name:'Pulsar PSR-041',kind:'PULSAR · RADIO PULSE',icon:'✦',distance:'1.4 AU',desc:'A rapidly spinning neutron star sends a steady lighthouse beam across the void.',reward:{oxygen:2}},
 {name:'Veil Nebula',kind:'EMISSION NEBULA',icon:'☁',distance:'3.2 AU',desc:'A cloud of ionized gas glows softly in the dark. Your spectrometer is singing.',reward:{water:8}},
 {name:'Event Horizon',kind:'BLACK HOLE CANDIDATE',icon:'◉',distance:'5.7 AU',desc:'Starlight bends around a dark, hungry center. Keep a safe distance.',reward:{water:3,oxygen:3}},
 {name:'Kepler-186f',kind:'ROCKY EXOPLANET',icon:'◌',distance:'2.3 AU',desc:'A rocky super-Earth sits in the habitable zone of a distant red dwarf.',reward:{food:8}},
 {name:'Quasar J-91',kind:'QUASAR · ACTIVE GALAXY',icon:'✺',distance:'8.1 AU',desc:'An ancient galaxy blazes around a supermassive black hole.',reward:{oxygen:4,water:4}},
 {name:'Supernova Remnant',kind:'SUPERNOVA · AFTERGLOW',icon:'✹',distance:'6.4 AU',desc:'The expanding shell of a stellar explosion paints the dark in color.',reward:{food:4,water:4}},
 {name:'Andromeda Drift',kind:'SPIRAL GALAXY',icon:'❋',distance:'12.6 AU',desc:'A neighboring island of stars, impossibly vast and beautifully remote.',reward:{oxygen:6,food:3}},
 {name:'Kelp Star System',kind:'YELLOW DWARF STAR',icon:'☼',distance:'1.1 AU',desc:'A stable, sun-like star warms three orbiting worlds.',reward:{food:3,water:3}}
];
let anomalyIndex=Math.floor(Math.random()*anomalies.length);const discovered=[];
const resourceData=[['food','◉','Food stores','SUPPLY RESERVE'],['water','◒','Water reserve','RECYCLER TANK'],['oxygen','◌','Oxygen levels','LIFE SUPPORT']];
function logEvent(text,type=''){const time=String(Math.floor(state.stardate/60)%24).padStart(2,'0')+':'+String(state.stardate%60).padStart(2,'0');state.log.unshift({text,time,type});state.log=state.log.slice(0,4);renderLog()}
function showToast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('show');clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>el.classList.remove('show'),2500)}
function clampResources(){for(const k of ['food','water','oxygen'])state[k]=THREE.MathUtils.clamp(state[k],0,100)}
function changeResource(k,v){state[k]+=v;clampResources();renderResources()}
function renderResources(){document.querySelector('#resources').innerHTML=resourceData.map(([key,icon,label,sub])=>{const val=Math.round(state[key]);return `<div class="resource ${val<25?'low':''}"><span class="resource-icon">${icon}</span><div class="resource-copy">${label}<small>${sub}</small></div><span class="resource-value">${val}%</span><div class="resource-bar"><i style="width:${val}%"></i></div></div>`}).join('')}
function renderLog(){document.querySelector('#ship-log').innerHTML=state.log.map(e=>`<div class="log-entry ${e.type}"><time>${e.time}</time><span>${e.text}</span></div>`).join('')}
function addButton(label,action){const b=document.createElement('button');b.className='action-button';b.textContent=label;b.addEventListener('click',action);return b}
function setRoom(id){if(!roomDefs.some(r=>r.id===id))return;state.room=id;renderRooms();renderMinimap();renderActions();const r=roomDefs.find(v=>v.id===id);document.querySelector('#room-title').textContent=r.name;document.querySelector('#room-description').textContent=r.desc;document.querySelector('#room-index').innerHTML=String(roomDefs.indexOf(r)+1).padStart(2,'0')+' <span>/ 06</span>';showToast(`LOCATION UPDATED · ${r.short}`)}
function renderRooms(){const tabs=document.querySelector('#room-tabs');tabs.innerHTML='';for(const r of roomDefs){const b=document.createElement('button');b.className='room-tab'+(r.id===state.room?' active':'');b.textContent=r.short;b.addEventListener('click',()=>setRoom(r.id));tabs.appendChild(b)}}
function renderMinimap(){const map=document.querySelector('#minimap');map.innerHTML='';for(const r of roomDefs){const b=document.createElement('button');b.className='map-room'+(r.id===state.room?' active':'');b.style.left=(r.x===-6?'1%':r.x===0?'35%':'68%');b.style.top=r.z<0?'7%':'54%';b.style.width='30%';b.style.height='39%';b.textContent=r.short.slice(0,5);if(r.id===state.room)b.insertAdjacentHTML('beforeend','<i class="you"></i>');b.title=r.name;b.addEventListener('click',()=>setRoom(r.id));map.appendChild(b)}}
function cookMeal(){if(state.food<9){showToast('NOT ENOUGH STORED FOOD TO PREPARE A MEAL');return}changeResource('food',-9);state.morale=Math.min(100,state.morale+15);logEvent('A warm meal lifts crew spirits.','');showToast('MEAL PREPARED · CREW MORALE RESTORED')}
function harvest(){if(state.water<5){showToast('HYDROPONICS NEED MORE WATER');return}changeResource('water',-5);changeResource('food',16);changeResource('oxygen',9);logEvent('Fresh greens harvested in hydroponics.');showToast('HARVEST COMPLETE · FOOD +16 · O₂ +9')}
function recycle(){changeResource('water',18);changeResource('oxygen',7);logEvent('Water recycler flushed. Life support is steady.');showToast('RECYCLER CYCLE COMPLETE · WATER +18')}
function rest(){state.morale=Math.min(100,state.morale+22);changeResource('oxygen',2);logEvent('Quiet hours in the crew quarters.');showToast('REST COMPLETE · CREW MORALE RESTORED')}
function chill(){state.morale=Math.min(100,state.morale+12);logEvent('A movie night in the chill zone.','');showToast('MOVIE NIGHT · CREW MORALE +12')}
function renderActions(){const area=document.querySelector('#room-actions');area.innerHTML='';if(state.alert){if(state.room==='engineering')area.appendChild(addButton('SEAL THE HULL · 12 O₂',secureShip));else area.appendChild(addButton('⚠ ROUTE TO ENGINEERING',()=>setRoom('engineering')))}const add=(label,fn)=>area.appendChild(addButton(label,fn));switch(state.room){case'chill':add('▶  MOVIE NIGHT',chill);add('CHECK ON CREW',()=>showToast(`CREW MORALE · ${Math.round(state.morale)}%`));break;case'galley':add('PREPARE A MEAL',cookMeal);add('STOCK CHECK',()=>showToast(`FOOD STORES · ${Math.round(state.food)}%`));break;case'bedroom':add('TAKE A REST',rest);add('PERSONAL LOG',()=>{logEvent('Crew journal updated. Earth feels far away.');showToast('A MOMENT OF QUIET · MORALE +5');state.morale=Math.min(100,state.morale+5)});break;case'garden':add('HARVEST GREENS',harvest);add('TEND THE GROW BEDS',()=>{if(state.water<3)return showToast('WATER RESERVE TOO LOW');changeResource('water',-3);changeResource('food',4);logEvent('Seedlings tended beneath grow lights.');showToast('GROW BEDS TENDED · FOOD +4')});break;case'engineering':add('RECYCLE WATER',recycle);add('LIFE SUPPORT CHECK',()=>showToast(`LIFE SUPPORT · O₂ ${Math.round(state.oxygen)}%`));if(state.alert){}else add('SHIELD DIAGNOSTIC',()=>showToast('HULL SHIELDS · ALL SECTORS SECURE'));break;case'observatory':add('PLOT COURSE',()=>{logEvent('Course plotted through a clear stretch of space.');showToast('COURSE PLOTTED · LYRA-9')});add('CALIBRATE ARRAY',()=>{logEvent('Deep-space array calibrated. New signals detected.');showToast('ARRAY CALIBRATED · SCANNER ENHANCED')});break}}
function secureShip(){if(!state.alert)return;if(state.oxygen<12){showToast('INSUFFICIENT OXYGEN TO CYCLE THE AIRLOCK');return}changeResource('oxygen',-12);state.alert=false;state.alertDone=true;document.querySelector('.status-pill').innerHTML='<b></b> NOMINAL';document.querySelector('.status-pill').style.color='';logEvent('Unidentified lifeform repelled. Hull secure.','');showToast('HULL SEALED · INTRUDER EJECTED');renderActions()}
function scanAnomaly(){if(state.room!=='observatory'){showToast('THE DEEP-SPACE ARRAY IS IN THE COCKPIT');setRoom('observatory');return}const a=anomalies[anomalyIndex];if(state.found.has(anomalyIndex)){showToast('SIGNAL ALREADY LOGGED · SCANNING NEXT SECTOR');anomalyIndex=(anomalyIndex+1)%anomalies.length;return scanAnomaly()}state.found.add(anomalyIndex);state.discoveries++;discovered.push(a.name);if(a.reward.food)changeResource('food',a.reward.food);if(a.reward.water)changeResource('water',a.reward.water);if(a.reward.oxygen)changeResource('oxygen',a.reward.oxygen);logEvent(`DISCOVERY: ${a.name} added to star chart.`);document.querySelector('#target-kind').textContent='SIGNAL CONFIRMED · '+a.kind;document.querySelector('#target-name').textContent=a.name;document.querySelector('#target-icon').textContent=a.icon;document.querySelector('#target-distance').textContent='ADDED TO THE STAR CHART';document.querySelector('#target-card .scan-status').innerHTML='<b></b> LOGGED';document.querySelector('#target-card .scan-status').style.color='#84d9bd';document.querySelector('#scan-button').innerHTML='SIGNAL LOGGED <span>✓</span>';document.querySelector('#scan-button').disabled=true;document.querySelector('#scan-button').style.opacity='.68';const next=anomalies.findIndex((_,i)=>!state.found.has(i));if(next!==-1)anomalyIndex=next;renderMission();showToast(`NEW DISCOVERY · ${a.name.toUpperCase()}`);if(state.discoveries===3)logEvent('Three deep-space objects charted. Keep searching for a home.','')}
function renderMission(){const completed=Math.min(state.discoveries,3);document.querySelector('#progress-value').textContent=`${completed} / 3`;document.querySelector('#progress-bar').style.width=`${completed/3*100}%`;if(completed>=3){document.querySelector('#directive-title').innerHTML='A universe of<br>new possibilities.';document.querySelector('#directive-copy').textContent='Three wonders charted. Keep exploring, and keep the Odyssey alive.';document.querySelector('#progress-label').textContent='MISSION COMPLETE'}else{document.querySelector('#progress-label').textContent='DISCOVERIES';document.querySelector('#directive-copy').textContent=`Chart ${3-completed} more signal${3-completed===1?'':'s'} to complete your survey. Keep the ship supplied.`}}
function updateTarget(){const a=anomalies[anomalyIndex];document.querySelector('#target-kind').textContent=a.kind;document.querySelector('#target-name').textContent=a.name;document.querySelector('#target-icon').textContent=a.icon;document.querySelector('#target-distance').textContent=`SCANNER RANGE: ${a.distance}`;document.querySelector('#target-card .scan-status').innerHTML='<b></b> READY';document.querySelector('#target-card .scan-status').style.color='';document.querySelector('#scan-button').innerHTML='SCAN ANOMALY <span>↗</span>';document.querySelector('#scan-button').disabled=false;document.querySelector('#scan-button').style.opacity='1'}
const selection=new THREE.Mesh(new THREE.TorusGeometry(2.35,.028,6,64),new THREE.MeshBasicMaterial({color:colors.cyan,transparent:true,opacity:.8}));selection.rotation.x=Math.PI/2;selection.position.y=.18;ship.add(selection);
const clickPlane=new THREE.Mesh(new THREE.PlaneGeometry(19,13),new THREE.MeshBasicMaterial({side:THREE.DoubleSide,transparent:true,opacity:0,depthWrite:false}));clickPlane.rotation.x=-Math.PI/2;clickPlane.position.y=.16;ship.add(clickPlane);
let alien=null;function makeAlien(){const root=new THREE.Group();root.position.set(6,.13,3);roomMeshes.engineering.add(root);const shell=mat('#497e71',.4,.15,{emissive:'#235749',emissiveIntensity:.3});const body=sphere(root,0,.72,0,.37,shell);body.scale.set(.8,1.25,.78);sphere(root,0,1.27,0,.32,shell);for(const x of [-.14,.14])sphere(root,x,1.32,-.27,.075,mat('#d4fb91',.22,.1,{emissive:'#a9fa67',emissiveIntensity:2}));for(let i=0;i<4;i++){const side=i<2?-1:1,leg=i%2;const tent=new THREE.Mesh(new THREE.CylinderGeometry(.035,.09,.75,8),shell);tent.position.set(side*(.3+leg*.07),.28,(leg?-.2:.2));tent.rotation.z=side*-.42;root.add(tent)}root.userData.body=body;root.visible=false;return root}alien=makeAlien();
function startAlienEvent(){if(state.alert)return;state.alert=true;state.alertDone=false;state.alertTimer=35;alien.visible=true;document.querySelector('.status-pill').innerHTML='<b></b> HULL BREACH';document.querySelector('.status-pill').style.color='#ffad83';logEvent('⚠ MOTION DETECTED IN ENGINEERING. UNKNOWN LIFEFORM.','alert');document.querySelector('#directive-title').innerHTML='Something is<br>on the ship.';document.querySelector('#directive-copy').textContent='Get to Engineering and seal the hull before the intruder reaches life support.';showToast('⚠ ALERT · UNKNOWN LIFEFORM IN ENGINEERING');renderActions()}
function finishAlienEvent(){state.alert=false;alien.visible=false;changeResource('oxygen',-19);changeResource('food',-8);document.querySelector('.status-pill').innerHTML='<b></b> NOMINAL';document.querySelector('.status-pill').style.color='';logEvent('The intruder escaped. Life support took damage.','alert');showToast('LIFE SUPPORT DAMAGED · INTRUDER ESCAPED');document.querySelector('#directive-title').innerHTML='Find a new<br>world to call home.';document.querySelector('#directive-copy').textContent='Survey the unknown. Keep your crew and ship alive.';renderActions()}
function tick(){state.seconds++;state.stardate+=6;state.day=1+Math.floor(state.seconds/90);document.querySelector('#day-count').textContent='DAY '+String(state.day).padStart(2,'0');document.querySelector('#clock').textContent=String(Math.floor(state.stardate/60)%24).padStart(2,'0')+':'+String(state.stardate%60).padStart(2,'0')+' SHIP TIME';changeResource('food',-.025);changeResource('water',-.032);changeResource('oxygen',-.038);
 if(state.seconds===47||state.seconds===160||state.seconds===280||state.seconds===410)startAlienEvent();if(state.alert){state.alertTimer--;if(state.alertTimer<=0)finishAlienEvent()}
 const tip=state.alert?'An unknown lifeform is in Engineering. Seal the hull before the alert timer expires.':state.food<25||state.water<25||state.oxygen<25?'Life-support reserves are low. Visit Engineering and Hydroponics to resupply.':'Take a closer look. Every light in the dark could be a new discovery.';document.querySelector('#tip-text').textContent=tip;
}
let targetAzimuth=0,targetElevation=.62,targetRadius=31,dragging=false,downX=0,downY=0,lastX=0,lastY=0,dragged=false;const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
function updateCamera(){const t=new THREE.Vector3(0,0,0);camera.position.set(t.x+Math.sin(targetAzimuth)*Math.cos(targetElevation)*targetRadius,t.y+Math.sin(targetElevation)*targetRadius,t.z+Math.cos(targetAzimuth)*Math.cos(targetElevation)*targetRadius);camera.lookAt(t)}
viewport.addEventListener('pointerdown',e=>{dragging=true;dragged=false;downX=lastX=e.clientX;downY=lastY=e.clientY;viewport.setPointerCapture(e.pointerId)});
viewport.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;if(Math.abs(e.clientX-downX)+Math.abs(e.clientY-downY)>5)dragged=true;targetAzimuth-=dx*.006;targetElevation=THREE.MathUtils.clamp(targetElevation+dy*.004,.2,1.25);lastX=e.clientX;lastY=e.clientY;updateCamera()});
viewport.addEventListener('pointerup',e=>{if(dragging&&!dragged){const rect=renderer.domElement.getBoundingClientRect();pointer.x=(e.clientX-rect.left)/rect.width*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObject(clickPlane)[0];if(hit){const p=ship.worldToLocal(hit.point.clone());let nearest=Infinity,chosen=null;for(const r of roomDefs){const d=Math.hypot(p.x-r.x,p.z-r.z);if(d<nearest){nearest=d;chosen=r}}if(nearest<3.7&&chosen.id!==state.room)setRoom(chosen.id)}}dragging=false});
viewport.addEventListener('wheel',e=>{targetRadius=THREE.MathUtils.clamp(targetRadius+e.deltaY*.018,20,45);updateCamera()},{passive:true});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
document.querySelector('#scan-button').addEventListener('click',scanAnomaly);document.querySelector('#help-button').addEventListener('click',()=>document.querySelector('#help-modal').hidden=false);document.querySelector('#close-help').addEventListener('click',()=>document.querySelector('#help-modal').hidden=true);document.querySelector('#start-playing').addEventListener('click',()=>document.querySelector('#help-modal').hidden=true);document.querySelector('#help-modal').addEventListener('click',e=>{if(e.target.id==='help-modal')e.currentTarget.hidden=true});
document.querySelector('#sound-toggle').addEventListener('click',e=>{state.sound=!state.sound;e.currentTarget.innerHTML=(state.sound?'♫ <span>AMBIENCE ON</span>':'♫ <span>AMBIENCE OFF</span>')});
renderResources();renderLog();renderMission();renderRooms();renderMinimap();renderActions();updateTarget();updateCamera();setRoom('observatory');logEvent('Odyssey-07 is ready for its first survey.');
let prev=0;function animate(time){requestAnimationFrame(animate);const t=time*.001;if(alien?.visible){alien.rotation.y=Math.sin(t*1.7)*.12;alien.position.y=.13+Math.sin(t*2.5)*.045}selection.position.set(roomDefs.find(r=>r.id===state.room).x,.18,roomDefs.find(r=>r.id===state.room).z);selection.material.opacity=.55+Math.sin(t*2.8)*.2;ship.rotation.y=Math.sin(t*.12)*.008;renderer.render(scene,camera)}requestAnimationFrame(animate);setInterval(tick,1000);
