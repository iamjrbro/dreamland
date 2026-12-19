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
    if(enabled && audio)note(76+count*2,.07);
    if(count<stars.length)saveGame();
    updateQuest();
    clearTimeout(timer);
    if(count===stars.length){
      running=false;
      checkpoint=null;
      try{localStorage.removeItem(saveKey)}catch{}
      ui('reward').hidden=false;
      ui('crown').checked=true;
      crown.visible=true;
      try{localStorage.setItem('dreamland-crown','on')}catch{}
      toast.classList.remove('show');
      document.querySelector('.card h1').textContent=ui('nameTag').textContent+', você conseguiu!';
      document.querySelector('.card p').textContent='Você encontrou as cinco estrelas e ganhou uma coroa! 👑';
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
 const label='⭐ '+count+'/'+stars.length+' '+arrows[(Math.round(angle*4/Math.PI)+8)%8];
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
 atlas.showModal();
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
 running=paused=false;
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
 guide();
 const {x,z}=player.position;
 camera.position.lerp(desired.set(x,7.5,z+10),1-Math.pow(.001,dt));
 camera.lookAt(x,.85,z);
 renderer.render(scene,camera);
}
animate();
