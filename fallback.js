// Surface of revolution with a cylindrical texture, perspective projection and depth-sorted pearls.
(()=>{
const c=$('#modelCup'),g=c.getContext('2d'),tex=document.createElement('canvas'),t=tex.getContext('2d')
tex.width=1200;tex.height=440
const colors=['#b76521','#719545','#a879d2','#d39958','#844323','#c78648']
let mixing=0,anim=0;let angle=0,drag=null,split=false,f=0,frame=0
function choose(i){
all('#flavors button').forEach((b,j)=>{b.classList.toggle('active',j===i);b.setAttribute('aria-pressed',j===i)})
selectTea(i)
let fill=t.createLinearGradient(0,0,0,440);fill.addColorStop(0,colors[i]);fill.addColorStop(.64,'#fff2dc');fill.addColorStop(1,colors[i]);t.fillStyle=fill;t.fillRect(0,0,1200,440)
for(let j=0;j<90;j++){t.fillStyle=colors[i]+'45';t.beginPath();t.ellipse(j*14,0,7+6*Math.sin(j),100+90*Math.sin(j*31),.04,0,7);t.fill()}
t.fillStyle='#14110f';t.textAlign='center';t.font='1000 91px Arial';t.fillText('HOLO',600,230);t.font='bold 20px Arial';t.fillText('T E A  &  F O O D',600,269);t.font='900 110px Arial';t.fillText('✳',0,246);t.fillText('✳',1200,246)
draw()
}
function draw(){
g.clearRect(0,0,820,880);g.save();g.translate(410,485)
function oval(x,y,r,h,color){g.fillStyle=color;g.beginPath();g.ellipse(x,y,r,h,0,0,Math.PI*2);g.fill()}
g.save();g.filter='blur(18px)';oval(0,306,160,20,'#30241350');g.restore()
g.rotate(.13);g.scale(1-.28*f,1-.28*f);g.translate(0,-35*f)
const grad=(a,b,colors)=>{let l=g.createLinearGradient(a,0,b,0);colors.forEach((color,i)=>l.addColorStop(i/(colors.length-1),color));return l}
const project=(a,y,r)=>{let z=Math.cos(a)*r,k=1600/(1600-z);return [Math.sin(a)*r*k,(y*.99+z*.14)*k,z,k]}
for(let x=-189;x<=189;x++){
let a=Math.asin(x/190),[X,Y]=project(a,-218,190),[u,v]=project(a,228,151)
g.save();g.transform(1,0,(u-X)/(v-Y),1,X,Y);g.drawImage(tex,Math.floor(((a-angle)/(2*Math.PI)+.5+1000)%1*1200),0,1,440,0,0,2.6,v-Y+1);g.restore()
}
const beads=Array.from({length:50},(_,j)=>project(angle+j*2.4+mixing*Math.sin(j)*1.6,204-Math.floor(j/17)*30+6*Math.sin(j)-mixing*(80+240*Math.abs(Math.sin(j*31))),132)).filter(p=>p[2]>0).sort((a,b)=>a[2]-b[2])
for(let [x,y,z,k] of beads){y+=145*f;let shine=g.createRadialGradient(x-7,y-9,1,x,y,19*k);shine.addColorStop(0,'#fff7ef');shine.addColorStop(.34,tones[topIndex]);shine.addColorStop(1,topIndex?'#865148': '#0e0708');oval(x,y,18*k,18*k,shine)}
g.beginPath();g.moveTo(-190,-217);g.lineTo(-151,227);g.quadraticCurveTo(0,280,151,227);g.lineTo(190,-217);g.fillStyle=grad(-190,190,['#33160888','#ffffff99','#ffffff05','#fff0','#11080042','#ffffff80','#34180996']);g.fill()
if(f>0){
g.save();g.globalAlpha=f;g.translate(0,-80*f)
for(let j=0;j<7;j++){
 let a=angle+j*.897;g.save();g.translate(144*Math.cos(a),-212+22*Math.sin(a));g.rotate(a)
 g.fillStyle=grad(-21,21,['#ffffffad','#b4dee1','#ffffffaa']);g.strokeStyle='white';g.lineWidth=2;g.beginPath();g.roundRect(-22,-21,44,42,7);g.fill();g.stroke();g.restore()
}g.restore()}
g.translate(0,-155*f);oval(0,-217,201,36,'#eee8df');oval(0,-225,202,34,'#fff');oval(0,-224,187,27,'#c7beb5')
let [x,y]=project(angle+.7,-218,65);g.fillStyle=grad(x-20,x+20,['black','#464443','#101010','black']);g.fillRect(x-20,y-202,40,202);oval(x,y-202,20,5,'#161616');g.restore()
}
$('#flavors').innerHTML=teas.map(n=>'<button>'+n+'</button>').join('')
all('#flavors button').forEach((b,i)=>b.onclick=()=>{choose(i);pop()})
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag=e.clientX}
c.onpointermove=e=>{if(drag!==null){angle+=(e.clientX-drag)*7/c.clientWidth;drag=e.clientX;draw()}}
c.onlostpointercapture=()=>drag=null
c.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();angle+=e.key==='ArrowLeft'?-.3:.3;draw()}}
addEventListener('remix',()=>{
 cancelAnimationFrame(anim)
 const start=performance.now()
 function shake(now){
 const t=motion.matches?1:Math.min(1,Math.max(0,(now-start)/1250))
 mixing=Math.sin(t*Math.PI)*(1-.35*t);draw()
 if(t<1)anim=requestAnimationFrame(shake)
 }
 anim=requestAnimationFrame(shake)
})
function animate(){
f+=(Number(split)-f)*(motion.matches?1:.13);draw()
if(Math.abs(Number(split)-f)>.001)frame=requestAnimationFrame(animate)
}
$('#split').onclick=e=>{split=!split;e.currentTarget.setAttribute('aria-pressed',split);e.currentTarget.textContent=split?'Zložiť pohár −':'Rozložiť pohár ＋';cancelAnimationFrame(frame);animate();pop()};choose(idx)
})()
