import * as THREE from './vendor/three.mjs';
const host=document.querySelector('#game');
const scene=new THREE.Scene();scene.background=new THREE.Color('#b9ddd5');scene.fog=new THREE.Fog('#b9ddd5',22,58);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,100);camera.position.set(0,8,12);

let renderer;
try {
 renderer=new THREE.WebGLRenderer({antialias:true});
} catch(error) {
 document.querySelector('.card p').textContent='Não foi possível iniciar o 3D. Confira se o WebGL está ativado no navegador.';
 document.querySelector('#start').hidden=true;
 throw error;
}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight('#fff7e6','#6c927e',2));const sun=new THREE.DirectionalLight('#fff2cf',2.5);sun.position.set(-8,15,8);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24});
sun.position.multiplyScalar(2);
sun.shadow.normalBias=.025;
scene.add(sun);
const trees=[];

const mat=(c,r=.85)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const grass=mat('#8fbd91'),path=mat('#e9d4ad'),white=mat('#fff5e9'),pink=mat('#eaaab6'),dark=mat('#435c59'),leaf=mat('#609b72'),wood=mat('#a87555');
function box(parent,x,y,z,sx,sy,sz,m){const o=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function ball(parent,x,y,z,sx,sy,sz,m,seg=20){const o=new THREE.Mesh(new THREE.SphereGeometry(1,seg,Math.max(8,Math.round(seg*.7))),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
box(scene,0,-.35,0,60,.6,60,grass);
const pathMesh=new THREE.Mesh(new THREE.PlaneGeometry(5,38),path);pathMesh.rotation.x=-Math.PI/2;pathMesh.position.set(0,-.035,0);pathMesh.receiveShadow=true;scene.add(pathMesh);
for(let i=0;i<16;i++){const x=(i%2?1:-1)*(3.8+(i%3)*1.2),z=-17+i*2.3;const trunk= new THREE.Mesh(new THREE.CylinderGeometry(.13,.2,1.5,7),wood);trunk.position.set(x,.65,z);trunk.castShadow=true;trees.push({x,z});scene.add(trunk);ball(scene,x,1.9,z,.95,1.15,.9,i%3?leaf:mat('#8fba9a'),7)}
// distant soft hills
for(let i=0;i<9;i++){ball(scene,-23+i*6,-1.5,-25,.0+5,3,3,mat(i%2?'#a5cdb0':'#9cc4ad'),12)}
// flowers and mushrooms
for(let i=0;i<46;i++){let x=(Math.random()-.5)*25,z=(Math.random()-.5)*30;if(Math.abs(x)<3)continue;const stem=box(scene,x,.22,z,.045,.44,.045,leaf);ball(scene,x,.48,z,.16,.14,.16,i%3?pink:white,10);for(let j=0;j<5;j++){let a=j*Math.PI*2/5;ball(scene,x+Math.cos(a)*.18,.48,z+Math.sin(a)*.18,.11,.08,.11,i%2?white:pink,10)}}
function makeCharacter(){const g=new THREE.Group();const skin=mat('#f0c5a9'),shirt=mat('#b5a4d8'),shoe=mat('#f8eee0');ball(g,0,1.08,0,.53,.52,.48,skin,24);ball(g,0,.48,0,.43,.48,.34,shirt,18);ball(g,-.38,.48,0,.15,.36,.16,shirt);ball(g,.38,.48,0,.15,.36,.16,shirt);for(let x of [-.18,.18]){ball(g,x,.02,.02,.16,.22,.16,shoe)}// hair cap
ball(g,0,1.42,-.015,.55,.27,.49,dark,18);for(let x of [-.42,.42])ball(g,x,1.28,0,.15,.22,.17,dark,12);
for(let x of [-.19,.19]){ball(g,x,1.11,.425,.055,.075,.025,white,12);ball(g,x,1.11,.45,.025,.04,.018,dark,10)}ball(g,0,.98,.47,.075,.025,.018,pink,10);return g}
const player=makeCharacter();player.position.set(0,0,4);scene.add(player);

const outline=new THREE.Shape();
for(let i=0;i<10;i++){
 const angle=i*Math.PI/5, r=i%2?.23:.51;
 outline[i?'lineTo':'moveTo'](Math.sin(angle)*r,Math.cos(angle)*r);
}
outline.closePath();
const starGeometry=new THREE.ExtrudeGeometry(outline,{depth:.12,bevelThickness:.035,bevelSize:.025,bevelSegments:2});
const stars=[];const starMat=mat('#ffe58a',.35);for(const [x,z] of [[-8,-8],[7,-13],[-10,5],[9,7],[0,-19]]){const group=new THREE.Group();const geo=starGeometry;const s=new THREE.Mesh(geo,starMat);s.castShadow=true;group.add(s);const halo=new THREE.Mesh(new THREE.TorusGeometry(.62,.035,8,24),mat('#fff4cb'));halo.rotation.x=Math.PI/2;group.add(halo);group.position.set(x,1,z);scene.add(group);stars.push({group})}
// bench
box(scene,5,.55,1,2,.18,.65,wood);for(let x of [4.25,5.75])box(scene,x,.25,1,.15,.5,.15,dark);for(let z of [.7])box(scene,5,.9,z,2,.65,.14,wood);
// small cottage
box(scene,-10,1,-13,4,2.3,3,mat('#f5e7d3'));const roof=new THREE.Mesh(new THREE.ConeGeometry(3.2,2,4),pink);roof.position.set(-10,3,-13);roof.rotation.y=Math.PI/4;roof.castShadow=true;scene.add(roof);box(scene,-10,.75,-11.45,.85,1.5,.12,wood);for(let x of [-11,-9]){box(scene,x,1.5,-11.43,.65,.65,.1,mat('#a8d1d5'))}
const intro=document.querySelector('#intro'), start=document.querySelector('#start');
const quest=document.querySelector('#quest'), toast=document.querySelector('#toast');
const keys=new Set(), touches=new Map();
let running=false, height=0, velocity=0, count=0, timer;
function clearInput(){
  keys.clear();
  touches.clear();
}
function press(code){
  if(running && code==='Space' && height===0 && velocity===0) velocity=6;
}
addEventListener('keydown',e=>{
  if(!running || paused || !/^(Arrow(Up|Down|Left|Right)|Space|Key[WASD])$/.test(e.code)) return;
  e.preventDefault();
  if(!e.repeat) press(e.code);
  keys.add(e.code);
});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',clearInput);
document.addEventListener('visibilitychange',clearInput);
for(const button of document.querySelectorAll('[data-k]')){
  button.onpointerdown=e=>{
    e.preventDefault();
    button.setPointerCapture(e.pointerId);
    touches.set(e.pointerId,button.dataset.k);
    press(button.dataset.k);
  };
  button.onpointerup=button.onpointercancel=button.onlostpointercapture=e=>touches.delete(e.pointerId);
}
const down=k=>keys.has(k)||[...touches.values()].includes(k);
function updateQuest(){
  quest.textContent='⭐ Estrelas · '+count+' / '+stars.length;
}
updateQuest();
start.onclick=()=>{ play(); host.appendChild(renderer.domElement); scene.add(player);
  clearInput();
  height=velocity=count=0;
  player.position.set(0,.16,4);
  player.rotation.y=0;
  camera.position.set(0,7.5,14);
  for(const s of stars) s.group.visible=true;
  updateQuest();
  if(checkpoint){
    const {x,z,found}=checkpoint;
    player.position.set(x,.16,z);
    camera.position.set(x,7.5,z+10);
    stars.forEach(({group},i)=>group.visible=!found.includes(i));
    count=found.length;
    updateQuest();
  }
  intro.style.display='none';
  running=true; resize();
  buddy.position.copy(player.position);buddy.position.x+=1.3;
  ui('hub').hidden=false;life(0);guide();
};
function blocked(x,z){
  return (Math.abs(x+10)<2.42 && Math.abs(z+13)<1.98) ||
    (Math.abs(x-5)<1.4 && Math.abs(z-1)<.75) ||
    trees.some(tree=>Math.hypot(tree.x-x,tree.z-z)<.65);
}
function update(dt,t){
  const dx=Number(down('KeyD')||down('ArrowRight'))-Number(down('KeyA')||down('ArrowLeft'));
  const dz=Number(down('KeyS')||down('ArrowDown'))-Number(down('KeyW')||down('ArrowUp'));
  const length=Math.hypot(dx,dz), p=player.position;
  if(length){
    const step=4*dt/length;
    const x=THREE.MathUtils.clamp(p.x+dx*step,-17,17);
    const z=THREE.MathUtils.clamp(p.z+dz*step,-22,17);
    if(!blocked(x,p.z)) p.x=x;
    if(!blocked(p.x,z)) p.z=z;
    player.rotation.y=Math.atan2(dx,dz);
  }
  height=Math.max(0,height+velocity*dt-7*dt*dt);
  velocity=height>0?velocity-14*dt:0;
  p.y=.16+height+(!height && length ? .065*Math.abs(Math.sin(t*11)):0);
  for(const {group} of stars){
    if(!group.visible) continue;
    const {x,z}=group.position;
    group.rotation.y=.55*Math.sin(t*2+x);
    group.position.y=1+.12*Math.sin(t*2+x);
    if(Math.hypot(x-p.x,z-p.z)>1) continue;
    group.visible=false;
    count++;
    state.coins+=2;
    toast.textContent=world.icon+' +2 moedas · '+count+'/5';
    if(count===5){
      state.done=[...new Set([...state.done,state.world])];
      if(state.trips)delete state.trips[state.world];
    }
    persist();
    if(enabled && audio)note(76+count*2,.07);
    if(count<stars.length)saveGame();
    updateQuest();
    clearTimeout(timer);
    if(count===stars.length){
      running=false;
      ui('hub').hidden=ui('talk').hidden=true;
      checkpoint=null;
      try{localStorage.removeItem(saveKey)}catch{}
      ui('reward').hidden=false;
      ui('crown').checked=true;
      crown.visible=true;
      try{localStorage.setItem('dreamland-crown','on')}catch{}
      toast.classList.remove('show');
      document.querySelector('.card h1').textContent=ui('nameTag').textContent+', você conseguiu!';
      document.querySelector('.card p').textContent=world.name+' completo! 👑 '+state.done.length+'/3 mundos. Entre de novo e use Menu → Viagens para explorar.';
      start.textContent='Jogar de novo';
      intro.style.display='grid';
      showAvatar(); intro.scrollTop=0;
      return;
    }
    toast.classList.add('show');
    timer=setTimeout(()=>toast.classList.remove('show'),1300);
  }
}
const clock=new THREE.Clock(), desired=new THREE.Vector3();
const ui=id=>document.getElementById(id);
const preview=ui('preview'), portrait=new THREE.Scene();
portrait.background=new THREE.Color('#c9eade');
portrait.add(new THREE.HemisphereLight(0xfff7ef,0xffdecc,2));
const light=new THREE.DirectionalLight(0xffffff,2);
light.position.set(3,5,5);
portrait.add(light);
const lens=new THREE.OrthographicCamera(-1,1,1,-1,.1,20);
lens.position.set(0,.78,5);
const extras=new THREE.Group();
player.add(extras);
const hairMaterial=mat('#433433');
for(const part of player.children.slice(6,9)) part.material=hairMaterial;
const controls=[...document.querySelectorAll('.fields input,.fields select')];
try{
 const saved=JSON.parse(localStorage.getItem('dreamland-avatar')||'{}');
 for(const el of controls) if(saved[el.id]) el.value=saved[el.id];
}catch{}
function dress(){
 const value=id=>ui(id).value;
 player.children[0].material.color.set(value('skin'));
 const cloth=player.children[1].material;
 cloth.color.set(value('fabric'));
 hairMaterial.color.set(value('color'));
 for(const part of player.children.slice(6,9)) part.visible=value('hair')!=='Raspado';
 for(const part of extras.children) part.geometry.dispose();
 extras.clear();
 for(const side of [-1,1]){
   if(value('hair')==='Longo') ball(extras,.47*side,.92,-.14,.19,.66,.32,hairMaterial);
   if(value('hair')==='Coques') ball(extras,.46*side,1.58,-.07,.26,.26,.26,hairMaterial);
   if(value('outfit')==='Jardineira'){
     box(extras,.17*side,.62,.29,.09,.37,.09,white);
     ball(extras,.17*side,.55,.35,.045,.045,.03,wood);
   }
 }
 if(value('hair')==='Cacheado'){
   for(let i=0;i<12;i++) ball(extras,.47*Math.cos(i*Math.PI/6),1.44+.05*Math.cos(i*3),.39*Math.sin(i*Math.PI/6),.19,.2,.19,hairMaterial);
 }
 if(value('outfit')==='Vestido'){
   const skirt=new THREE.Mesh(new THREE.CylinderGeometry(.34,.61,.46,24),cloth);
   skirt.position.y=.27;
   extras.add(skirt);
 }else if(value('outfit')==='Jardineira'){
   ball(extras,0,.26,0,.44,.27,.36,white);
 }else ball(extras,0,.34,.31,.22,.11,.06,white);
 ui('nameTag').textContent=value('nickname').trim()||'Lumi';
 try{localStorage.setItem('dreamland-avatar',JSON.stringify(Object.fromEntries(controls.map(el=>[el.id,el.value]))))}catch{}
}
controls.forEach(el=>el.oninput=dress);
dress();
let audio,beat=0,enabled=true;
const melody=[72,76,79,0,81,79,76,0,74,77,81,84,83,79,0,0,76,79,84,0,83,81,79,76,74,77,76,74,72,0,0,0];
function note(n,volume){
 const osc=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime;
 osc.frequency.value=440*2**((n-69)/12);
 gain.gain.setValueAtTime(0,t);
 gain.gain.linearRampToValueAtTime(volume,t+.035);
 gain.gain.exponentialRampToValueAtTime(.0001,t+1.2);
 osc.connect(gain).connect(audio.destination);
 osc.start();osc.stop(t+1.25);
}
function play(){
 if(!enabled||!window.AudioContext)return;
 try{
   if(!audio){
     audio=new AudioContext();
     setInterval(()=>{
       if(!enabled||document.hidden||audio.state!=='running')return;
       if(beat%4===0)note([48,53,50,55,48,53,55,48][beat/4],.035);
       if(melody[beat])note(melody[beat],.045);
       beat=(beat+1)%melody.length;
     },320);
   }
   audio.resume();
 }catch{}
}
ui('music').onclick=()=>{
 enabled=!enabled;
 ui('music').setAttribute('aria-pressed',String(enabled));
 ui('music').textContent=enabled?'♫ Música ✓':'♫ Sem som';
 if(enabled)play();else audio?.suspend();
 ui('music').blur();
};
function resize(){
 if(!running){
   const w=preview.clientWidth,h=preview.clientHeight;
   if(!w||!h)return;
   const scale=Math.max(1.29,1.04*h/w);
   Object.assign(lens,{left:-scale*w/h,right:scale*w/h,top:scale,bottom:-scale});
   lens.updateProjectionMatrix();
   renderer.setSize(w,h);
 }else{
   camera.aspect=innerWidth/innerHeight;
   camera.updateProjectionMatrix();
   renderer.setSize(innerWidth,innerHeight);
 }
}
function showAvatar(){
 preview.appendChild(renderer.domElement);
 portrait.add(player);
 player.position.set(0,0,0);
 player.rotation.y=0;
 resize();
}
showAvatar();
new ResizeObserver(()=>{if(!running)resize()}).observe(preview);
addEventListener('resize',resize);
const arrows=['→','↘','↓','↙','←','↖','↑','↗'];
function guide(){
 const p=player.position;
 let nearest=Infinity,angle=0;
 for(const {group} of stars){
   if(!group.visible)continue;
   const dx=group.position.x-p.x,dz=group.position.z-p.z;
   const distance=Math.hypot(dx,dz);
   if(distance<nearest){nearest=distance;angle=Math.atan2(dz,dx)}
 }
 const label=world.icon+' '+count+'/'+stars.length+' '+arrows[(Math.round(angle*4/Math.PI)+8)%8];
 if(quest.textContent!==label)quest.textContent=label;
}

const saveKey='dreamland-progress-v1';
let checkpoint=null, paused=false, saveTime=0;
const atlas=ui('atlas');
const crown=new THREE.Group();
const gold=mat('#ffc42b',.35);
const band=new THREE.Mesh(new THREE.TorusGeometry(.34,.045,8,24),gold);
band.rotation.x=Math.PI/2;
crown.add(band);
for(let i=0;i<6;i++){
 const a=i*Math.PI/3;
 const spike=new THREE.Mesh(new THREE.ConeGeometry(.105,.23,6),gold);
 spike.position.set(.34*Math.sin(a),.09,.34*Math.cos(a));
 crown.add(spike);
}
crown.position.set(0,1.65,.04);
player.add(crown);
crown.visible=false;
try{
 const reward=localStorage.getItem('dreamland-crown');
 ui('reward').hidden=!reward;
 crown.visible=ui('crown').checked=reward==='on';
 const data=JSON.parse(localStorage.getItem(saveKey));
 if(data && Number.isFinite(data.x)&&Number.isFinite(data.z)&&Math.abs(data.x)<=17&&
    data.z>=-22&&data.z<=17&&!blocked(data.x,data.z)&&Array.isArray(data.found)&&
    data.found.length<stars.length&&new Set(data.found).size===data.found.length&&
    data.found.every(i=>Number.isInteger(i)&&i>=0&&i<stars.length)){
   checkpoint=data;
   start.textContent='Continuar · '+data.found.length+'/5 ⭐';
 }
}catch{}
ui('crown').onchange=()=>{
 crown.visible=ui('crown').checked;
 try{localStorage.setItem('dreamland-crown',crown.visible?'on':'off')}catch{}
};
function saveGame(){
 if(!running)return;
 const {x,z}=player.position;
 checkpoint={x,z,found:stars.flatMap(({group},i)=>group.visible?[]:[i])};
 state.trips??={};state.trips[state.world]=checkpoint;persist();
 try{localStorage.setItem(saveKey,JSON.stringify(checkpoint))}catch{}
}
function pauseGame(){
 if(!running||paused)return;
 saveGame();
 paused=true;
 clearInput();
 audio?.suspend();
 const {x,z}=player.position;
 ui('map').innerHTML='<rect x="-2.5" y="-19" width="5" height="38" fill="#ead6af"/>'+
 '<path d="M-12 -11v-4l2 -1 2 1v4Z" fill="#b56068"/><rect x="4" y=".6" width="2" height=".8" fill="#85523d"/>'+
 trees.map(t=>'<circle cx="'+t.x+'" cy="'+t.z+'" r=".85" fill="#56946b"/>').join('')+
 stars.filter(s=>s.group.visible).map(({group:g})=>'<path transform="translate('+g.position.x+' '+g.position.z+')" d="M0 -1.6 .45 -.5 1.6 -.5 .7 .3 1 1.5 0 .8 -1 1.5 -.7 .3 -1.6 -.5 -.45 -.5Z" fill="#ffeb67" stroke="#996021" stroke-width=".16"/>').join('')+
 '<circle cx="'+x+'" cy="'+z+'" r=".95" fill="#2864cb" stroke="white" stroke-width=".3"/>';
 ui('map').nextElementSibling.textContent='🔵 Você · '+world.icon+' Objetivos restantes';atlas.showModal();
}
function resumeGame(){
 atlas.close();
 paused=false;
 clearInput();
 play();
 ui('pause').blur();
}
ui('pause').onclick=pauseGame;
ui('resume').onclick=resumeGame;
atlas.oncancel=e=>{e.preventDefault();resumeGame()};
ui('edit').onclick=()=>{
 atlas.close();
 running=paused=false;ui("hub").hidden=ui("talk").hidden=true;
 toast.classList.remove('show');
 document.querySelector('.card h1').textContent='Dreamland 🌷';
 document.querySelector('.card p').textContent='Mude seu visual e continue de onde parou.';
 start.textContent='Continuar · '+count+'/5 ⭐';
 intro.style.display='grid';
 intro.scrollTop=0;
 showAvatar();
};
addEventListener('keydown',e=>{
 if(e.code==='Escape'&&running&&!paused&&!e.repeat){e.preventDefault();pauseGame()}
});
addEventListener('pagehide',saveGame);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseGame()});
const worlds=[
 {name:'Jardim',goal:'Reúna as cinco estrelas para iluminar o jardim.',icon:'⭐',sky:0xb9ddd5,lawn:0x8fbd91,tree:0x609b72,gem:0xffda54,spots:stars.map(s=>[s.group.position.x,s.group.position.z])},
 {name:'Vale de Gelo',goal:'Recupere os cinco cristais azuis entre as montanhas.',icon:'💎',sky:0xc4dafa,lawn:0xe4f4ff,tree:0x5384a0,gem:0x37bcff,spots:[[-13,10],[13,-16],[2,13],[-12,-4],[1,-12]]},
 {name:'Bosque Lunar',goal:'Encontre as cinco luas perdidas entre os cogumelos.',icon:'🌙',sky:0xc4aceb,lawn:0xa795cb,tree:0x725ca7,gem:0xffb258,spots:[[12,11],[-14,-17],[14,-3],[-8,1],[-1,-6]]}
];
const state={coins:0,pet:0,world:0,owned:[],wear:-1,done:[],furniture:[true,false,true],wall:0,phase:0};
const storeKey='dreamland-life-v1';
try{Object.assign(state,JSON.parse(localStorage.getItem(storeKey)))}catch{}
const persist=()=>{try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{}};
let world=worlds[state.world], nearby=null;
const frost=new THREE.Group(), forest=new THREE.Group();
scene.add(frost,forest);
const snow=mat('#e6fbff'), ice=mat('#81b3d9'), violet=mat('#df91ec');
for(let i=0;i<16;i++){
 const x=(i%2?1:-1)*(18+i%3),z=-19+Math.floor(i/2)*5;
 const mountain=new THREE.Mesh(new THREE.ConeGeometry(3,5+i%4,6),ice);
 mountain.position.set(x,2,z);frost.add(mountain);
 const cap=new THREE.Mesh(new THREE.ConeGeometry(1.5,(5+i%4)/2,6),snow);
 cap.position.set(x,2+(5+i%4)/4+.04,z);frost.add(cap);
 const a=x*.54;
 box(forest,a,.6,z,.4,1.3,.4,white);
 ball(forest,a,1.32,z,1,.64,1,violet,10);
 for(let j=-1;j<=1;j++)ball(forest,a+j*.48,1.9-.1*Math.abs(j),z,.14,.08,.14,white,8);
}
const crescent=new THREE.Shape();
crescent.moveTo(.24,.48);crescent.bezierCurveTo(-.35,.21,-.18,-.52,.46,-.26);
crescent.bezierCurveTo(-.25,-1,-.97,.42,.24,.48);
const shapes=[starGeometry,new THREE.OctahedronGeometry(.56),new THREE.ExtrudeGeometry(crescent,{depth:.1,bevelSize:.02,bevelThickness:.02})];
function setWorld(){
 world=worlds[state.world];
 grass.color.set(world.lawn);leaf.color.set(world.tree);
 starMat.color.set(world.gem);starMat.emissive.set(world.gem).multiplyScalar(.4);
 frost.visible=state.world===1;forest.visible=state.world===2;
 stars.forEach(({group},i)=>{
   const [x,z]=world.spots[i];
   group.position.set(x,1,z);
   group.children[0].geometry=shapes[state.world];
 });
}
setWorld();
const buddy=new THREE.Group();
scene.add(buddy);
const fur=mat('#ffefdc');
ball(buddy,0,.32,0,.31,.31,.34,fur);
ball(buddy,0,.61,.09,.32,.3,.29,fur);
const ears=[];
for(const side of [-1,1]){
 ears.push(ball(buddy,side*.16,.93,.06,.09,.27,.09,fur));
 ball(buddy,side*.12,.63,.35,.035,.05,.032,dark);
}
ball(buddy,0,.55,.38,.055,.034,.035,pink);
ball(buddy,0,.39,-.31,.15,.15,.15,white);
const pets=['Coelho Nuvem','Gatinho Mel','Urso Cacau','Sem companhia'];
function stylePet(){
 buddy.visible=state.pet!==3;
 fur.color.set([0xffefdc,0xffb955,0xa3755e,0xffffff][state.pet]);
 for(const ear of ears){
   ear.scale.set(state.pet ? .13:.09,[.27,.16,.12,.1][state.pet],.1);
   ear.position.y=state.pet ? .86:.93;
   ear.position.x=Math.sign(ear.position.x)*(state.pet ? .22:.16);
 }
}
stylePet();
const friends=[['Flora',-1.6,2,'#dc6087'],['Bento',-10,-10,'#549ac9'],['Sol',8,5,'#eca230']].map(([name,x,z,color])=>{
 const g=makeCharacter();
 g.position.set(x,.16,z);g.children[1].material.color.set(color);
 ball(g,0,1.68,0,.36,.14,.36,mat(color));
 ball(g,0,2.04,0,.085,.085,.085,starMat);
 scene.add(g);
 return {name,g};
});
const outfits=['Capa de morango','Cachecol polar','Asas de lavanda'];
const gear=new THREE.Group();player.add(gear);
const red=mat('#d63f59'),blue=mat('#38a7ca');
box(gear,0,.48,-.36,.84,.86,.09,red);
ball(gear,0,.86,0,.53,.13,.49,blue);
for(const side of [-1,1]){
 const wing=ball(gear,side*.56,.68,-.32,.26,.54,.1,violet);
 wing.rotation.z=-side*.56;
}
function equip(){gear.children.forEach((o,i)=>o.visible=Math.min(i,2)===state.wear)}
equip();
const night=new THREE.Color(0x263159), daylight=new THREE.Color();
const hemi=scene.children.find(o=>o.isHemisphereLight);
function life(dt){
 state.phase=(state.phase+dt/180)%1;
 const light=(1+Math.cos(state.phase*2*Math.PI))/2;
 scene.background.copy(night).lerp(daylight.set(world.sky),light);
 scene.fog.color.copy(scene.background);
 sun.intensity=.32+2.18*light;hemi.intensity=1.1+.9*light;
 const p=player.position,b=buddy.position;
 const dx=p.x-b.x,dz=p.z-b.z,d=Math.hypot(dx,dz);
 if(d>1.16){
   const step=Math.min(d-1.16,dt*5);
   b.x+=step*dx/d;b.z+=step*dz/d;
   buddy.rotation.y=Math.atan2(dx,dz);
 }
 b.y=d>1.17?.16*Math.abs(Math.sin(clock.elapsedTime*9)):0;
 nearby=friends.find(f=>f.g.position.distanceTo(p)<3.3);
 ui('talk').hidden=!nearby;
 if(nearby){
   nearby.g.rotation.y=Math.atan2(p.x-nearby.g.position.x,p.z-nearby.g.position.z);
   ui('talk').textContent='💬 '+nearby.name;
 }
 const label=(light>.4?'☀️ ':'🌙 ')+world.name+' · 🪙 '+state.coins+' · Menu';
 if(ui('hub').textContent!==label)ui('hub').textContent=label;
}
const village=ui('village'),panel=ui('panel');
const pages=['Viagens','Pets','Casa','Loja'];
function button(parent,label,action,active=false){
 const el=document.createElement('button');
 el.textContent=label;el.onclick=action;
 if(active)el.className='active';
 parent.appendChild(el);return el;
}
function row(label,action,fn,active=false){
 const r=document.createElement('div');r.className='row';
 r.textContent=label;panel.appendChild(r);
 return button(r,action,fn,active);
}
function menu(tab){
 if(!village.open){
   clearInput();paused=true;saveGame();village.showModal();
 }
 ui('wallet').textContent='🪙 '+state.coins+' · '+state.done.length+'/3 mundos';
 ui('tabs').replaceChildren();
 pages.forEach((name,i)=>button(ui('tabs'),name,()=>menu(i),tab===i));
 panel.replaceChildren();
 if(tab===0){
   panel.innerHTML='<h2>Passaporte</h2><p>'+world.goal+' Cada coleta vale 2 moedas. Viaje quando quiser. Seu progresso fica salvo em cada mundo.</p>';
   worlds.forEach((w,i)=>row(w.icon+' '+w.name+(state.done.includes(i)?' ✓':''),i===state.world?'Aqui':'Viajar',()=>{
     if(i===state.world)return;
     saveGame();state.world=i;persist();setWorld();
     checkpoint=state.trips?.[i]||null;
     village.close();paused=false;start.onclick();saveGame();
   },i===state.world));
 }else if(tab===1){
   panel.innerHTML='<h2>Quem vem com você?</h2>';
   pets.forEach((name,i)=>row(name,i===state.pet?'Escolhido':'Escolher',()=>{
     state.pet=i;stylePet();persist();menu(1);
   },i===state.pet));
 }else if(tab===2){
   panel.innerHTML='<h2>Minha casinha</h2><div id="room"><div class="rug"></div><span class="window"></span></div>';
   const room=ui('room');
   room.style.setProperty('--wall',['#f8deb8','#b8dfd4','#dbc7f0'][state.wall]);
   ['🛋️ Sofá','🪴 Planta','🛏️ Cama'].forEach((item,i)=>{
     if(state.furniture[i]){
       const obj=document.createElement('span');
       obj.textContent=item.split(' ')[0];obj.style.left=[24,50,77][i]+'%';obj.style.bottom=[12,17,10][i]+'%';
       room.appendChild(obj);
     }
     row(item,state.furniture[i]?'Guardar':'Colocar',()=>{
       state.furniture[i]=!state.furniture[i];persist();menu(2);
     });
   });
   button(panel,'Mudar cor da parede',()=>{state.wall=(state.wall+1)%3;persist();menu(2)});
 }else if(tab===3){
   panel.innerHTML='<h2>Ateliê da Flora</h2><p>Use as moedas das missões para comprar peças que combinam com sua roupa.</p>';
   outfits.forEach((name,i)=>{
     const owned=state.owned.includes(i),wear=state.wear===i,price=4+2*i;
     row(name,wear?'Tirar':owned?'Vestir':'🪙 '+price,()=>{
       if(!owned){
         if(state.coins<price)return;
         state.coins-=price;state.owned.push(i);
       }
       state.wear=wear?-1:i;equip();persist();menu(3);
     },wear).disabled=!owned&&state.coins<price;
   });
 }else if(nearby){
   const i=friends.indexOf(nearby);
   panel.innerHTML='<h2>'+nearby.name+'</h2><p></p>';
   panel.querySelector('p').textContent=ui('nameTag').textContent+', '+[
     'que bom que você chegou! '+world.goal+' Já achou '+count+' de 5. Quer uma pista?',
     'eu cuido desta casinha. Quer experimentar uma nova decoração?',
     'os bichinhos adoram passear por aqui. Quer escolher um amigo?'
   ][i];
   button(panel,['Quero uma pista','Decorar a casa','Conhecer os pets'][i],()=>{
     if(i!==0)return menu(i===1?2:1);
     const target=stars.find(s=>s.group.visible).group.position;
     panel.querySelector('p').textContent='Olhe '+(target.x< -3?'à esquerda da trilha':target.x>3?'à direita da trilha':'na trilha')+', '+(target.z<player.position.z?'acima':'abaixo')+' de onde estamos no mapa.';
   });
   button(panel,'Até logo!',closeMenu);
 }
 panel.parentElement.scrollTop=0;
}
function closeMenu(){village.close();paused=false;clearInput();ui('hub').blur();ui('talk').blur()}
ui('hub').onclick=()=>menu(0);
ui('talk').onclick=()=>menu(4);
ui('back').onclick=closeMenu;
village.oncancel=e=>{e.preventDefault();closeMenu()};

function animate(){
 requestAnimationFrame(animate);
 const dt=Math.min(clock.getDelta(),.05);
 if(paused)return;
 if(running){
   update(dt,clock.elapsedTime);
   if(clock.elapsedTime-saveTime>2){saveGame();saveTime=clock.elapsedTime}
 }
 if(!running){
   player.rotation.y=.21*Math.sin(clock.elapsedTime*1.5);
   renderer.render(portrait,lens);
   return;
 }
 life(dt);guide();
 const {x,z}=player.position;
 camera.position.lerp(desired.set(x,7.5,z+10),1-Math.pow(.001,dt));
 camera.lookAt(x,.85,z);
 renderer.render(scene,camera);
}
animate();
