const rand=n=>Math.floor(Math.random()*n)
function burst(el,n=14){
 if(motion.matches)return
 const box=el.getBoundingClientRect(),root=el.closest('dialog')||document.body
 const off=root===document.body?{x:0,y:0}:root.getBoundingClientRect()
 for(let j=0;j<n;j++){
 const dot=document.createElement('i'),a=2*Math.PI*j/n,r=55+rand(60)+box.width*.36
 dot.className='confetti'
 dot.style.cssText='left:'+(box.left+box.width/2-off.x)+'px;top:'+(box.top+box.height/2-off.y)+'px;background:'+['#ff5185','#d7fe54','#fff9dc','#602acb'][j%4]
 root.append(dot)
 dot.animate([{transform:'scale(.3)'},{transform:'translate('+Math.sin(a)*r+'px,'+Math.cos(a)*r+'px) rotate(310deg)',opacity:1,offset:.7},{transform:'translate('+Math.sin(a)*r*1.12+'px,'+(Math.cos(a)*r+35)+'px) rotate(410deg)',opacity:0}],{duration:680+rand(300),easing:'ease-out'}).onfinish=()=>dot.remove()
 }
}
$('#items').addEventListener('click',e=>{
 const b=e.target.closest('.like');if(!b)return
 const id=dishes[b.dataset.save].id
 const on=!hearts.has(id)
 if(on){hearts.add(id);burst(b,8)}else hearts.delete(id)
 try{localStorage.holoLikes=JSON.stringify([...hearts])}catch{}
 b.setAttribute('aria-pressed',on);b.textContent=on?'♥':'♡'
 $('#heartFilter b').textContent=hearts.size;$('#saved').textContent=(hearts.size?'♥ ':'♡ ')+hearts.size;pop()
 if(mine)render()
})
function favorites(on){
 group=-1;mine=on;count=8;$('#query').value='';render()
}
$('#heartFilter').onclick=()=>favorites(!mine)
$('#saved').onclick=()=>{favorites(!!hearts.size);$('#menu').scrollIntoView()}
let mode=0,previous=[]
function pick(){
 const options=[dishes.filter(d=>d.img&&d.cat>0&&d.cat<4),dishes.filter(d=>d.cat>3)]
 const result=options.map((list,i)=>{let candidates=list.filter(d=>d!==previous[i]);return candidates[rand(candidates.length)]})
 previous=result
 const show=mode?[result[mode-1]]:result
 $('#pair').innerHTML=show.map(d=>'<a href="'+url(d)+'" target="_blank" rel="noopener"><img src="'+d.img+'" alt=""><strong>'+d.name+'</strong><b>'+price(d)+'</b></a>').join('')
 if(!motion.matches)all('#pair a').forEach((a,i)=>a.animate([{opacity:.25,transform:'rotate('+(i?10:-10)+'deg) scale(.8)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.15,.88,.42,1.3)'}))
 pop()
}
all('.pickers button').forEach((el,i)=>el.onclick=()=>{mode=i;all('.pickers button').forEach((b,j)=>b.classList.toggle('active',i===j));pick()})
$('#again').onclick=pick
$('.surprise').onclick=$('#roll').onclick=()=>{$('#random').showModal();pick()}
const dock=$('#dock')
new IntersectionObserver(([e])=>{dock.inert=e.isIntersecting;dock.classList.toggle('show',!e.isIntersecting)}).observe($('.hero'))
const focusObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)all('#dock a').forEach(a=>a.classList.toggle('here',a.hash==='#'+e.target.id))}),{rootMargin:'-35% 0px -35% 0px'})
all('main section').forEach(el=>focusObserver.observe(el))
if(!motion.matches){
 let swipe
 const art=$('.featureArt')
 art.ontouchstart=e=>swipe=e.touches[0].clientX
 art.ontouchend=e=>{const x=e.changedTouches[0].clientX-swipe;if(Math.abs(x)>55)feature(featured-Math.sign(x))}
 const halo=$('.orbit')
 let queued=false
 function update(){
 queued=false
 const box=halo.getBoundingClientRect(),progress=(innerHeight-box.top)/(innerHeight+box.height)
 if(progress>0&&progress<1)halo.style.rotate=progress*160+'deg'
 }
 addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true})
 update()
}
