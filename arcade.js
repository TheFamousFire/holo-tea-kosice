(()=>{
 const dialog=$('#arcade'),canvas=$('#game'),g=canvas.getContext('2d'),intro=$('#gameIntro'),pause=$('#pauseGame')
 g.scale(2,2)
 let held=new Set(),x=200,aim=200,score=0,elapsed=0,next=0,balls=[],sparks=[],frame,last,playing=false,paused=false,best=0
 try{best=Number(localStorage.holoRecord)||0}catch{}
 const limit=x=>Math.max(46,Math.min(x,354))
 function draw(){
 g.clearRect(0,0,400,460)
 g.fillStyle='#ffdeea66';g.font='1000 125px DM';g.textAlign='center';g.fillText('HOLO',200,237,390)
 for(const o of balls){
 g.save();g.translate(o.x,o.y)
 if(o.kind===2){
 g.rotate(o.y/90);g.fillStyle='#b9eeff';g.strokeStyle='#281021';g.lineWidth=2
 g.beginPath();g.roundRect(-13,-13,26,26,5);g.fill();g.stroke()
 g.strokeStyle='white';g.lineWidth=3;g.beginPath();g.moveTo(-8,2);g.lineTo(-8,-8);g.lineTo(1,-8);g.stroke()
 }else{
 let gold=o.kind===1
 const shine=g.createRadialGradient(-5,-6,1,1,1,15);shine.addColorStop(0,'#fff');shine.addColorStop(.24,gold?'#ffde48':'#78403c');shine.addColorStop(.84,gold?'#f68c00':'#1f0a1a');shine.addColorStop(1,gold?'#ffdb3d':'#57192a')
 g.fillStyle=shine;g.beginPath();g.arc(0,0,15,0,Math.PI*2);g.fill()
 if(gold){g.fillStyle='white';g.font='bold 17px DM';g.fillText('✦',0,6)}
 }
 g.restore()
 }
 for(let s of sparks){
 g.save();g.globalAlpha=Math.min(1,s.life*3);g.font='1000 24px DM';g.fillStyle=s.value<0?'#ab132c':'#291326'
 g.fillText((s.value>0?'+':'')+s.value,s.x,s.y);g.restore()
 }
 g.save();g.translate(x,378);g.rotate((aim-x)*.00085)
 g.fillStyle='#2c11242b';g.beginPath();g.ellipse(0,72,48,5,0,0,Math.PI*2);g.fill()
 g.strokeStyle='#281021';g.lineWidth=3;g.fillStyle='#fff7da'
 g.beginPath();g.moveTo(-43,0);g.lineTo(-33,63);g.lineTo(33,63);g.lineTo(43,0);g.closePath();g.fill();g.stroke()
 g.beginPath();g.ellipse(0,0,43,6,0,0,Math.PI*2);g.fillStyle='#d2ff54';g.fill();g.stroke()
 g.fillStyle='#281021';g.font='1000 22px DM';g.fillText('HOLO',0,36)
 for(let i=0;i<5;i++){g.beginPath();g.arc(12*i-24,53-(i%2)*4,5.5,0,Math.PI*2);g.fill()}
 g.restore()
 }
 function hud(){
 $('#points').textContent=score+' b.'
 $('#clock').textContent=Math.max(0,Math.ceil(30-elapsed))+' s'
 $('#best').textContent='Rekord · '+best
 }
 function run(now){
 if(!playing||paused)return
 let delta=Math.max(0,(now-last)/1000);last=now;while(delta>0&&elapsed<30){const dt=Math.min(.025,delta);delta-=dt;elapsed+=dt
 const direction=Number(held.has('ArrowRight'))-Number(held.has('ArrowLeft'))
 if(direction)aim=limit(aim+direction*dt*450)
 x+=(aim-x)*(1-Math.exp(-dt*22))
 if(elapsed>=next){
 const chance=Math.random()
 balls.push({x:20+rand(360),y:-16,v:134+rand(66)+elapsed*4,kind:chance<.18?2:chance<.32?1:0})
 next=elapsed+.62-.009*elapsed
 }
 balls=balls.filter(o=>{
 let prev=o.y;o.y+=dt*o.v;o.v+=dt*61
 if(prev<375&&o.y>=375&&Math.abs(o.x-x)<47){
 const value=[1,5,-2][o.kind];score=Math.max(0,score+value)
 sparks.push({x:o.x,y:350,value,life:.55});pop();return false
 }
 return o.y<490
 })
 sparks=sparks.filter(s=>{s.life-=dt;s.y-=dt*90;return s.life>0})
 }
 draw();hud()
 if(elapsed<30)frame=requestAnimationFrame(run)
 else{
 playing=false;best=Math.max(score,best);hud()
 try{localStorage.holoRecord=best}catch{}
 $('#gameTitle').textContent='Čas vypršal!'
 $('#endScore').textContent='Tvoje skóre · '+score
 $('#startGame').textContent='Hrať znova ↻';intro.hidden=false;pause.disabled=true
 $('#startGame').focus()
 }
 }
 function toggle(){
 if(!playing)return
 paused=!paused;pause.textContent=paused?'Pokračovať':'Pozastaviť'
 if(paused){cancelAnimationFrame(frame);held.clear();g.fillStyle='#281021bb';g.fillRect(0,0,400,460);g.font='900 48px DM';g.fillStyle='white';g.fillText('Pauza',200,242)}
 else{last=performance.now();canvas.focus();frame=requestAnimationFrame(run)}
 }
 $('#play').onclick=()=>{hud();dialog.showModal();$('#startGame').focus();pop()}
 dialog.onclose=()=>{$('#gameTitle').textContent='Chyť perly!';$('#endScore').textContent='';$('#startGame').textContent='Spustiť hru ▶';cancelAnimationFrame(frame);playing=false;paused=false;intro.hidden=false;pause.disabled=true;pause.textContent='Pozastaviť';held.clear();g.clearRect(0,0,400,460);elapsed=score=0}
 $('#startGame').onclick=()=>{
 if(playing)return
 elapsed=score=next=0;x=aim=200;balls=[];sparks=[];playing=true;paused=false;intro.hidden=true;pause.disabled=false
 canvas.focus();last=performance.now();frame=requestAnimationFrame(run)
 }
 pause.onclick=toggle
 function steer(e){if(!playing||paused)return;const rect=canvas.getBoundingClientRect();aim=limit((e.clientX-rect.left)*400/rect.width)}
 canvas.onpointermove=steer;canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);steer(e)}
 dialog.onkeydown=e=>{
 if(!playing)return
 if(['ArrowLeft','ArrowRight'].includes(e.key)){held.add(e.key);e.preventDefault()}
 if(e.code==='Space'&&e.target===canvas&&!e.repeat){e.preventDefault();toggle()}
 }
 dialog.onkeyup=e=>held.delete(e.key)
 addEventListener('blur',()=>{if(playing&&!paused)toggle()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing&&!paused)toggle()})
})()
