const $=q=>document.querySelector(q), all=q=>document.querySelectorAll(q)
$('.strip').innerHTML=('<div>'+['BUBBLE TEA','BÚN BÒ NAM BỘ','MATCHA','UDON','BROWN SUGAR','TOM YUM','TARO','KUNG PAO'].map(x=>'<b>✳</b>'+x).join('')+'</div>').repeat(3)
all('.bolt').forEach(a=>{a.href='https://new-food.bolt.eu/en/401-kosice/restaurant/532734-holo-tea-food';a.target='_blank';a.rel='noopener'})
const order=()=>$('#delivery').showModal()
all('.order').forEach(b=>b.onclick=order)
all('dialog').forEach(d=>{d.querySelector('button').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()}})
function nav(open){$('nav').classList.toggle('open',open);$('#toggle').setAttribute('aria-expanded',open);$('#toggle').textContent=open?'×':'☰'}
$('#toggle').onclick=()=>nav(!$('nav').classList.contains('open'))
$('nav').onclick=()=>nav(false)
const teas=['Brown Sugar','Matcha','Taro','Jazmín','Čierny čaj','Brown Sugar s čerstvým mliekom']
const groups=['Menu s nápojom','Polievky','Hlavné jedlá','Špeciály','Ovocné čaje','Bubble tea']
const euro=p=>p.toFixed(2).replace('.',',')+' €'
const url=d=>'https://www.bistro.sk/restauracia/holo-tea-food?menuItemId='+d.id
const price=d=>(d.mods.includes(3)?'od ':'')+euro(d.price)+' ↗'
function link(el,d,txt=price(d)){
 el.href=url(d);el.textContent=txt;el.setAttribute('aria-label',d.name+' · '+txt+' · Bistro.sk')
}
let tea=0,size=0,topIndex=0
const tones=['#31121b','#fff7db','#ff385f','#8ac64b','#ff9761','#f5e1ef','#ffb911','#e787c4']
options('#mix',0)
$('#mix').onchange=()=>{
 topIndex=Number($('#mix').value)
 selectTea(tea);pop();window.dispatchEvent(new Event('remix'))
}
$('#shake').onclick=()=>{
 if($('#split').getAttribute('aria-pressed')==='true')$('#split').click()
 pop();window.dispatchEvent(new Event('remix'))
 if(!motion.matches){
 const model=$('#modelCup')
 model.animate([0,-11,11,-8,8,-4,4,0].map(a=>({transform:'rotate('+a+'deg) translateX('+a*.5+'%)'})),{duration:820,easing:'ease-in-out'})
 burst(model,20)
 }
}

function selectTea(i){
 tea=i
 const d=dishes[[[6,49],[5,26],[24,33],[44,57],[9,55],[29,0]][i][size]]
 $('#choice').textContent=d.name
 link($('#choicePrice'),d,'Bistro.sk · '+euro(d.price+extras[0][topIndex][1])+' ↗')
}
all('.size button').forEach((b,i)=>b.onclick=()=>{size=i;all('.size button').forEach((el,k)=>el.classList.toggle('active',i===k));selectTea(tea);pop()})
selectTea(0)
let featured=0
const picks=[4,11,40,7,42],descs=['Ryžové rezance, hovädzie s citrónovou trávou a cesnakom, čerstvý šalát a rybacia omáčka.','Jemne pikantný vývar s morskými plodmi, tofu, hovädzím mäsom a jarnou cibuľkou.','Tri čerstvé závitky. Pri objednávke si vyber kuracie, hovädzie, krevety alebo tofu.','Chrumkavá kačka so sladkou mangovou omáčkou. Pridaj si ryžu alebo restované rezance.','Grilované bravčové mäso s ryžovými rezancami, šalátom a rybacou omáčkou.']
$('#steps').innerHTML=picks.map(i=>'<button aria-label="'+dishes[i].name+'"></button>').join('')
function feature(i){
 featured=(i+picks.length)%picks.length
 const d=dishes[picks[featured]],pic=$('#featurePic')
 pic.src=d.img;pic.alt=$('#featureName').textContent=d.name
 $('#featureDesc').textContent=descs[featured]
 link($('#featureOrder'),d,'Objednať · '+price(d))
 all('#steps button').forEach((b,j)=>b.setAttribute('aria-pressed',j===featured))
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)pic.animate([{transform:'scale(.89) rotate(-6deg)',opacity:.45},{transform:'scale(1)',opacity:1}],{duration:480,easing:'ease-out'})
}
$('#backDish').onclick=()=>feature(featured-1);$('#nextDish').onclick=()=>feature(featured+1)
all('#steps button').forEach((b,i)=>b.onclick=()=>feature(i));feature(0)
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
let hearts=new Set(),mine=false
try{hearts=new Set(JSON.parse(localStorage.holoLikes||'[]'))}catch{}
let group=-1,count=8
const priority=[4,6,40,7,24,11,41,5,8,22,54,10]
const ids=[...new Set([...priority,...dishes.map((_,i)=>i)])]
$('#filters').innerHTML=['Všetko',...groups].map(g=>'<button>'+g+'</button>').join('')
function render(){
 $('#heartFilter').setAttribute('aria-pressed',mine)
 $('#heartFilter b').textContent=hearts.size
 $('#saved').textContent=(hearts.size?'♥ ':'♡ ')+hearts.size
 all('#filters button').forEach((b,i)=>b.setAttribute('aria-pressed',b.classList.toggle('active',group===i-1)))
 const matches=ids.filter(i=>{let d=dishes[i];return (!mine||hearts.has(d.id))&&(group<0||d.cat===group)&&norm(d.name+' '+groups[d.cat]+' '+d.weight).includes(norm($('#query').value.trim()))})
 $('#items').innerHTML=matches.slice(0,count).map(i=>{
 const d=dishes[i]
 return '<article><button class="like" aria-label="Obľúbené · '+d.name+'" aria-pressed="'+hearts.has(d.id)+'" data-save="'+i+'">'+(hearts.has(d.id)?'♥':'♡')+'</button><button class="inspect" data-id="'+i+'">'+(d.img?'<img loading="lazy" src="'+d.img+'" alt="">':'<div class="empty">HOLO</div>')+'<strong>'+d.name+'</strong></button><div><small>'+groups[d.cat]+(d.weight.trim()?' · '+d.weight:'')+'</small><a target="_blank" rel="noopener" href="'+url(d)+'" aria-label="Bistro.sk · '+d.name+' '+price(d)+'">'+price(d)+'</a></div></article>'
 }).join('')||'<p>Nič sa nenašlo. <button id="reset">Zrušiť filtre</button></p>'
 if($('#reset'))$('#reset').onclick=()=>{$('#query').value='';group=-1;mine=false;render()}
 all('.inspect').forEach(b=>b.onclick=()=>detail(dishes[b.dataset.id]))
 $('#more').hidden=count>=matches.length
}
function detail(d){
 $('#info').innerHTML=(d.img?'<img src="'+d.img+'" alt="">':'')+'<div><div class="tag">'+groups[d.cat]+' '+d.weight+'</div><h3>'+d.name+'</h3>'+(d.desc?'<p>'+d.desc+'</p>':'')+d.mods.map(m=>'<details><summary>'+['Topping','Čaj M','Prílohy','Druh na výber'][m]+'</summary>'+extras[m].map(([n,p])=>'<div class="option">'+n+'<b>'+(p?'+'+euro(p):'v cene')+'</b></div>').join('')+'</details>').join('')+'<a class="dark" target="_blank" rel="noopener" href="'+url(d)+'">Bistro.sk · '+price(d)+'</a></div>'
 $('#product').showModal();$('#product').scrollTop=0
}
all('#filters button').forEach((b,i)=>b.onclick=()=>{group=i-1;count=8;render()})
$('#query').oninput=()=>{count=8;render()}
$('#more').onclick=()=>{count+=8;render();all('.inspect')[count-8]?.focus({preventScroll:true})}
render()
const meals=[22,3,21,16,51]
$('#meal').innerHTML=meals.map(i=>'<option value="'+i+'">'+dishes[i].name+'</option>').join('')
function options(id,i){$(id).innerHTML=extras[i].map(([n,p],j)=>'<option value="'+j+'">'+n+(p?' +'+euro(p):'')+'</option>').join('')}
options('#drink',1);options('#topping',0);$('#drink').value=1;$('#topping').value=2
function combo(){
 const d=dishes[$('#meal').value]
 for(const [m,id] of [[1,'#drink'],[0,'#topping']])$(id).parentNode.hidden=!d.mods.includes(m)
 const total=d.price+(d.mods.includes(1)?extras[1][$('#drink').value][1]:0)+(d.mods.includes(0)?extras[0][$('#topping').value][1]:0)
 link($('#comboLink'),d,'Menu na Bistre · '+euro(total)+' ↗')
}
all('#combo select').forEach(e=>e.onchange=combo);combo()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){ob.unobserve(e.target);e.target.animate([{opacity:.1,transform:'translateY(45px)'},{opacity:1,transform:'none'}],{duration:680,easing:'ease-out'})}}))
 all('.featureText,.comboCopy,#faq details,#kontakt>div:first-child,#menu h2').forEach(el=>ob.observe(el))
}
const center=[48.735428,21.254192]
const map=L.map('map',{scrollWheelZoom:false,dragging:!L.Browser.mobile}).setView(center,17)
const pin=L.divIcon({className:'pin',html:'<b>HOLO</b>',iconSize:[84,46],iconAnchor:[42,54]})
L.marker(center,{icon:pin,title:'HOLO Tea & Food'}).addTo(map).bindPopup('<b>HOLO Tea & Food</b><br>Tomášikova 33, Košice',{offset:[0,-48]})
const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'})
new IntersectionObserver(([e],ob)=>{if(e.isIntersecting){tiles.addTo(map);ob.disconnect()}},{rootMargin:'500px'}).observe($('#map'))
