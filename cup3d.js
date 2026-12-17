import * as T from './three.js'
const canvas=$('#modelCup')
if(!canvas.getContext('webgl2',{alpha:true,antialias:true})){
 await import('./fallback.js')
}else{
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
renderer.setSize(900,966,false)
const world=new T.Scene(),camera=new T.PerspectiveCamera(33,900/966,.1,60),root=new T.Group()
camera.position.set(0,2.1,10);camera.lookAt(0,0,0)
world.add(root,new T.HemisphereLight(0xfffaf0,0xffd5cd,1.85))
for(const [x,y,z,k] of [[-5,6,4,2],[5,4,-3,3],[2,1,6,.45]]){
 let l=new T.DirectionalLight(0xffffff,k);l.position.set(x,y,z);world.add(l)
}
function mesh(g,m,p=root,y=0){
 let o=new T.Mesh(g,m);p.add(o);o.position.y=y;return o
}
const mat=(color,opts)=>new T.MeshPhongMaterial({color,...opts}),cyl=(a,b,h,open=false)=>new T.CylinderGeometry(a,b,h,96,1,open)
const group=()=>{let g=new T.Group();root.add(g);return g}
const cover=group(),boba=group(),ice=group(),tea=group(),shell=group()
const clear=mat(0xffffff,{transparent:true,opacity:.22,shininess:85,specular:0xffffff,depthWrite:false,side:T.DoubleSide})
const rim=mat(0xffffff,{transparent:true,opacity:.66,specular:0xffffff,shininess:85})
const tube=mat(0x19121a,{shininess:48,specular:0x555555,side:T.DoubleSide})
mesh(cyl(1.37,1.03,3.39,true),clear,shell,-.51)
function ring(r,w,y,p){mesh(new T.TorusGeometry(r,w,16,96),rim,p,y).rotation.x=Math.PI/2}
ring(1.02,.04,-2.2,shell);ring(1.37,.05,1.2,shell)
ring(1.4,.045,1.23,cover);ring(1.32,.04,1.33,cover)
mesh(cyl(1.33,1.44,.13),clear,cover,1.27)
const straw=mesh(cyl(.145,.145,1.63,true),tube,cover,2.02);straw.position.x=.42;straw.rotation.z=-.12
mesh(cyl(.138,.138,.02),mat(0x050405),straw,.76)
const tex=document.createElement('canvas');tex.width=2048;tex.height=800
const brush=tex.getContext('2d'),map=new T.CanvasTexture(tex);map.colorSpace=T.SRGBColorSpace
const drink=mesh(cyl(1.33,1.08,2.56),mat(0xffffff,{map,shininess:60}),tea,-.24)
const pearl=mat(0x280e09,{specular:0xffffff,shininess:78}),ball=new T.SphereGeometry(.159,24,16)
for(let j=0;j<3;j++)for(let i=0;i<18;i++){
 let a=(i+j*.5)*Math.PI/9
 mesh(ball,pearl,boba,-2+j*.275+.035*Math.sin(i*53)).position.setX(.89*Math.sin(a)).setZ(.89*Math.cos(a))
}
mesh(cyl(.84,.84,.64),mat(0x341506),boba,-1.84)
for(let i=0;i<9;i++){
 let cube=mesh(new T.BoxGeometry(.49,.36,.48),mat(0xfffaff,{transparent:true,opacity:.62,specular:0xffffff}),ice,1.06)
 cube.position.x=.92*Math.cos(i*.698);cube.position.z=.92*Math.sin(i*.698);cube.rotation.set(.24*Math.cos(i),i,.2*Math.sin(i))
}
const origins=boba.children.slice(0,54).map(m=>m.position.clone())
 let shaken=-2000
 addEventListener('remix',()=>{shaken=performance.now();request()})
 let target=0,f=0,angle=0,drag=null,visible=false,raf=0,turn=0
function choose(i){
 all('#flavors button').forEach((b,k)=>b.setAttribute('aria-pressed',b.classList.toggle('active',k===i)))
 selectTea(i)
 $('#tea').style.background=['#f9dfbe','#d5ecae','#e1d3f7','#fff2ab','#e9c2a8','#ffe2d3'][i]
 let tone=['#a34308','#537121','#9261bb','#cf8c12','#733215','#aa501c'][i]
 let gradient=brush.createLinearGradient(0,0,0,800)
 gradient.addColorStop(0,tone);gradient.addColorStop(.24,'#fff0d9');gradient.addColorStop(.63,'#ffe8cd');gradient.addColorStop(1,tone)
 brush.fillStyle=gradient;brush.fillRect(0,0,2048,800)
 for(let n=0;n<170;n++){
  brush.fillStyle=tone+'32';brush.beginPath();brush.ellipse(12*n,n%3?0:800,4+12*Math.abs(Math.cos(n)),160+145*Math.sin(74*n),.1*Math.cos(n),0,7);brush.fill()
 }
 brush.textAlign='center';brush.fillStyle='#160c10';brush.font='1000 185px Arial';brush.fillText('HOLO',1024,452)
 brush.font='bold 34px Arial';brush.fillText('T E A  &  F O O D',1024,518)
 for(let x of [0,2048]){brush.font='bold 150px Arial';brush.fillText('✳',x,460)}
 map.needsUpdate=true;turn=0;angle=0;request()
}
$('#flavors').innerHTML=teas.map(n=>'<button>'+n+'</button>').join('')
all('#flavors button').forEach((b,i)=>b.onclick=()=>{choose(i);pop()})
$('#split').onclick=e=>{
 target=1-target;e.currentTarget.setAttribute('aria-pressed',!!target)
 e.currentTarget.textContent=target?'Zložiť pohár −':'Rozložiť pohár ＋';pop();request()
}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e.clientX}
canvas.onpointermove=e=>{if(drag!==null){angle+=(e.clientX-drag)*7/canvas.clientWidth;drag=e.clientX;request()}}
canvas.onlostpointercapture=()=>drag=null
canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.35:.35;request()}}
function request(){if(!raf&&visible)raf=requestAnimationFrame(draw)}
function draw(time){
 raf=0;if(!visible)return
 f+=(target-f)*(motion.matches?1:.095);turn+=(angle-turn)*.24
 let wave=motion.matches?0:Math.sin(time*.0015)
 root.rotation.set(.06,-.02+turn+wave*.08,-.14+.14*f,'ZXY')
 root.scale.setScalar(.92-.35*f);root.position.y=-.19+.07*wave
 cover.position.y=f*1.72;ice.position.y=f*.93;tea.position.y=.23*f;boba.position.y=-1.38*f;shell.position.y=-.62*f
 shell.position.x=-f*2.15;tea.position.x=boba.position.x=ice.position.x=cover.position.x=f*.82
 const mix=motion.matches?0:Math.sin(Math.PI*Math.min(1,Math.max(0,(time-shaken)/1250)))
 pearl.color.set(tones[topIndex])
 boba.children[54].material.color.set(tones[topIndex])
 origins.forEach((v,i)=>{
 const p=boba.children[i].position,phase=i*2.4+time*.007
 p.copy(v);p.x+=.145*mix*Math.cos(phase);p.z+=.145*mix*Math.sin(phase)
 p.y+=mix*(.2+.65*Math.abs(Math.sin(i*31)))
 const spread=mix*(.12+.05*Math.sin(phase))
 p.x*=1+spread;p.z*=1+spread
 })
 renderer.render(world,camera)
 if(!motion.matches||Math.abs(turn-angle)>.001)request()
}
choose(idx)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;request()}).observe(canvas)
}
