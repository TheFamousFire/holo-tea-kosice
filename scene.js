const scene=$('#scene'),motion=matchMedia('(prefers-reduced-motion: reduce)')
const parts=[[166,213,122,-.43,-.29,1,23],[644,406,129,.42,.04,.94,-31],[113,514,142,-.49,.12,.87,31],[182,334,47,-.31,-.025,1.15],[660,273,43,.42,-.34,1.25],[193,440,30,.28,.31,1.25],[544,575,52,-.33,.36,.9],[660,273,43,.68,-.08,1.5],[182,334,47,-.6,-.13,.72]]
parts.forEach(([x,y,w,u,v,s,angle],i)=>{
let b=document.createElement('div')
b.className='bit'
let p=t=>(t-w/2)/(800-w)*100+'%'
b.style.cssText='--t:'+(4+i*.4)+'s;--d:-'+i*1.3+'s;inset:auto;left:'+(50+100*u)+'%;top:'+(50+100*v)+'%;width:'+w*s/8+'%;aspect-ratio:1;background-size:'+80000/w+'%;background-position:'+p(x)+' '+p(y)+';clip-path:'+(angle?'polygon(29% 9%,37% 6%,46% 6%,90% 34%,95% 43%,68% 88%,60% 94%,48% 92%,8% 65%,5% 55%)':'circle(48%)')+';transform:translate(-50%,-50%)'
if(angle)b.style.clipPath=['polygon(7% 37%,51% 9%,63% 8%,94% 52%,94% 62%,46% 93%,34% 91%,6% 50%)','polygon(31% 6%,40% 6%,94% 40%,64% 91%,52% 93%,5% 60%,4% 52%)','polygon(4% 43%,49% 6%,65% 10%,96% 59%,93% 66%,37% 94%,28% 94%,4% 54%)'][i]
scene.append(b)
})
let audio,fx=false,idx=0
function pop(){if(!fx)return;let o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime;o.frequency.setValueAtTime(310,t);o.frequency.exponentialRampToValueAtTime(890,t+.085);v.gain.setValueAtTime(.09,t);v.gain.exponentialRampToValueAtTime(.0001,t+.16);o.connect(v).connect(audio.destination);o.start();o.stop(t+.18)}
$('#sound').onclick=()=>{audio??=new AudioContext();audio.resume();fx=!fx;$('#sound').setAttribute('aria-pressed',fx);$('#sound b').textContent=fx?'Zvuk zap.':'Zvuk vyp.';pop()}
function slide(k){
const dir=k>idx?1:-1;idx=(k+3)%3
document.documentElement.style.setProperty('--bg',['#ff84a9','#a8e065','#b59aff'][idx])
const cup=$('.drink')
if(!motion.matches){
 const out=cup.cloneNode()
 scene.append(out)
 out.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-dir*55)+'%) rotate('+(-dir*34)+'deg) scale(.5)'}],{duration:420,easing:'ease-in',fill:'forwards'}).onfinish=()=>out.remove()
 cup.animate([{opacity:0,transform:'translateX('+(dir*60)+'%) rotate('+(dir*25)+'deg) scale(.6)'},{opacity:1,transform:'none'}],{duration:650,easing:'cubic-bezier(.15,.83,.3,1.14)'})
}
cup.style.backgroundImage='url('+['splash','matcha','taro'][idx]+'.webp)'
$('.pen strong').textContent=teas[idx]; burst(scene,10)
all('.minis button').forEach((el,i)=>el.setAttribute('aria-pressed',idx===i))
$('#flavors button:nth-child('+(idx+1)+')')?.click()
}
all('.minis button').forEach((b,i)=>b.onclick=()=>{if(idx!==i)slide(i)})
all('.pager>button').forEach((b,i)=>b.onclick=()=>slide(idx+(i?1:-1)))
let tx=0,ty=0,X=0,Y=0,progress=0,run=false
function tick(){
X+=(tx-X)*.09;Y+=(ty-Y)*.09;progress+=(Math.min(scrollY/innerHeight,1)-progress)*.16
$('h1').style.scale=1+progress*.27;$('.sun').style.rotate=progress*24+'deg';scene.style.transform='rotateY('+X*10+'deg) rotateX('+(-Y*8)+'deg) rotateZ('+progress*28+'deg) scale('+(1-progress*.23)+')'
all('.bit').forEach((b,i)=>b.style.translate=((i%3+1)*X*12+parts[i][3]*progress*390)+'px '+((i%3+1)*Y*9+parts[i][4]*progress*540)+'px')
if(Math.abs(X-tx)+Math.abs(Y-ty)+Math.abs(progress-Math.min(scrollY/innerHeight,1))>.002)requestAnimationFrame(tick);else run=false
}
function start(){if(!run&&!motion.matches){run=true;tick()}}
addEventListener('pointermove',e=>{if(scrollY>innerHeight)return;tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;start()})
addEventListener('scroll',start)
let x0
$('.hero').ontouchstart=e=>x0=e.touches[0].clientX
$('.hero').ontouchend=e=>{let dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>65)slide(idx-Math.sign(dx))}
